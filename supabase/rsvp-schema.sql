-- RSVP setup: two tables, one function, and two lists to read.
-- Paste into the Supabase SQL Editor and run, then run the guest list.
-- Safe to run again: it never deletes guests or replies.

begin;

-- One row per invitation (a person, couple or family that replies together).
-- Everything below replied_at stays empty until they reply.
create table if not exists public.rsvp_invitations (
  id uuid primary key default gen_random_uuid(),
  label text not null unique,                  -- who it's for, never shown to guests
  is_family boolean not null default false,    -- family gets a photo reminder
  plus_one boolean not null default false,     -- can they bring someone?
  ask_kids boolean not null default false,     -- ask how many kids are coming?
  replied_at timestamptz,
  song_request text,
  message text
);

-- One row per person. Plus-ones and kids who aren't listed by name are added
-- here when someone brings them.
create table if not exists public.rsvp_people (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.rsvp_invitations (id) on delete cascade,
  name text not null,                          -- shown to guests on the RSVP page
  first_names text[] not null default '{}',    -- first name plus nicknames and other spellings
  last_name text,
  sort_order int not null default 0,
  is_plus_one boolean not null default false,  -- added by a reply, not on the guest list
  is_kid boolean not null default false,
  coming boolean,                              -- to the wedding; empty until they reply
  welcome_dinner text check (welcome_dinner in ('yes', 'maybe', 'no')),
  farewell_breakfast text check (farewell_breakfast in ('yes', 'maybe', 'no')),
  dietary text
);
create index if not exists rsvp_people_invitation_idx on public.rsvp_people (invitation_id);

-- The first setup kept dinner and breakfast answers on the invitation. These
-- lines move them to each person, and do nothing once that's done.
-- (The two lists store nothing themselves, so replacing them is always safe.)
drop view if exists public.rsvp_overview;
drop view if exists public.rsvp_headcount;
drop function if exists public.submit_rsvp(uuid, jsonb, jsonb, text, text, text, text);
drop function if exists public.submit_rsvp(uuid, jsonb, jsonb, text, text);
alter table public.rsvp_invitations
  drop column if exists welcome_dinner,
  drop column if exists farewell_breakfast,
  add column if not exists ask_kids boolean not null default false;
alter table public.rsvp_people
  add column if not exists is_kid boolean not null default false,
  add column if not exists welcome_dinner text
    check (welcome_dinner in ('yes', 'maybe', 'no')),
  add column if not exists farewell_breakfast text
    check (farewell_breakfast in ('yes', 'maybe', 'no'));

-- Anyone who can't come to the wedding counts as a no for the other events too
update public.rsvp_people
  set welcome_dinner = 'no', farewell_breakfast = 'no'
  where not coming;

-- Only the website's server can read or write these
alter table public.rsvp_invitations enable row level security;
alter table public.rsvp_people enable row level security;
revoke all on public.rsvp_invitations, public.rsvp_people from anon, authenticated;
grant select, insert, update, delete
  on public.rsvp_invitations, public.rsvp_people to service_role;

-- Saves a whole reply at once: either everything is stored or nothing is.
-- Replying again replaces the earlier answers. Returns true for family.
create or replace function public.submit_rsvp(
  p_invitation_id uuid,
  -- [{ "id", "coming", "welcome_dinner", "farewell_breakfast", "dietary" }]
  p_guests jsonb,
  -- { "name", "welcome_dinner", "farewell_breakfast", "dietary" } or null
  p_plus_one jsonb,
  -- { "count", "welcome_dinner", "farewell_breakfast", "dietary" } or null
  p_kids jsonb,
  p_song text,
  p_message text
) returns boolean
language plpgsql
set search_path = ''
as $$
declare
  v_invitation public.rsvp_invitations;
  v_has_plus_one boolean := coalesce(jsonb_typeof(p_plus_one), 'null') <> 'null';
  v_kids int := coalesce((p_kids ->> 'count')::int, 0);
begin
  select * into v_invitation
    from public.rsvp_invitations where id = p_invitation_id for update;
  if not found then
    raise exception 'Unknown invitation';
  end if;

  if v_has_plus_one and not v_invitation.plus_one then
    raise exception 'This invitation has no plus-one';
  end if;

  if v_kids < 0 or v_kids > 5 or (v_kids > 0 and not v_invitation.ask_kids) then
    raise exception 'This number of kids is not allowed';
  end if;

  if exists (
    select 1 from public.rsvp_people p
    where p.invitation_id = p_invitation_id
      and not p.is_plus_one
      and not exists (
        select 1 from jsonb_array_elements(p_guests) a
        where (a ->> 'id')::uuid = p.id and (a ->> 'coming') is not null
      )
  ) or jsonb_array_length(p_guests) <> (
    select count(*) from public.rsvp_people
    where invitation_id = p_invitation_id and not is_plus_one
  ) then
    raise exception 'Every invited guest needs one answer';
  end if;

  update public.rsvp_invitations
    set replied_at = now(),
        song_request = nullif(trim(p_song), ''),
        message = nullif(trim(p_message), '')
    where id = p_invitation_id;

  update public.rsvp_people p
    set coming = (a ->> 'coming')::boolean,
        -- Not coming to the wedding means no to the other events too
        welcome_dinner = case when (a ->> 'coming')::boolean
          then a ->> 'welcome_dinner' else 'no' end,
        farewell_breakfast = case when (a ->> 'coming')::boolean
          then a ->> 'farewell_breakfast' else 'no' end,
        dietary = nullif(trim(a ->> 'dietary'), '')
    from jsonb_array_elements(p_guests) a
    where p.id = (a ->> 'id')::uuid and p.invitation_id = p_invitation_id;

  delete from public.rsvp_people
    where invitation_id = p_invitation_id and is_plus_one;
  if v_has_plus_one then
    insert into public.rsvp_people
      (invitation_id, name, sort_order, is_plus_one, coming,
       welcome_dinner, farewell_breakfast, dietary)
    values (
      p_invitation_id, trim(p_plus_one ->> 'name'), 100, true, true,
      p_plus_one ->> 'welcome_dinner', p_plus_one ->> 'farewell_breakfast',
      nullif(trim(p_plus_one ->> 'dietary'), '')
    );
  end if;

  -- One row per kid, so they count toward the food. Any allergies are one note
  -- for all of them, kept with the first.
  insert into public.rsvp_people
    (invitation_id, name, sort_order, is_plus_one, is_kid, coming,
     welcome_dinner, farewell_breakfast, dietary)
  select
    p_invitation_id, 'Kid ' || n, 200 + n, true, true, true,
    p_kids ->> 'welcome_dinner', p_kids ->> 'farewell_breakfast',
    case when n = 1 then nullif(trim(p_kids ->> 'dietary'), '') end
  from generate_series(1, v_kids) n;

  return v_invitation.is_family;
end;
$$;

revoke all on function public.submit_rsvp(uuid, jsonb, jsonb, jsonb, text, text)
  from public, anon, authenticated;
grant execute on function public.submit_rsvp(uuid, jsonb, jsonb, jsonb, text, text)
  to service_role;

-- Every invitation and its answers: open "rsvp_overview" in the Table Editor.
create view public.rsvp_overview with (security_invoker = true) as
select
  i.label as invitation,
  i.is_family as family,
  case when i.replied_at is null then 'No reply yet' else 'Replied' end as status,
  count(p.id) filter (where p.coming) as coming,
  string_agg(p.name, ', ' order by p.sort_order) filter (where p.coming) as who_is_coming,
  string_agg(p.name, ', ' order by p.sort_order) filter (where not p.coming) as who_is_not,
  string_agg(p.name || ': ' || p.welcome_dinner, ', ' order by p.sort_order)
    as welcome_dinner,
  string_agg(p.name || ': ' || p.farewell_breakfast, ', ' order by p.sort_order)
    as farewell_breakfast,
  string_agg(p.name || ': ' || p.dietary, '; ' order by p.sort_order)
    filter (where p.coming and p.dietary is not null) as dietary,
  i.song_request,
  i.message,
  i.replied_at
from public.rsvp_invitations i
left join public.rsvp_people p on p.invitation_id = i.id
group by i.id
order by i.label;

-- Number of people for each event, for planning food: open "rsvp_headcount".
-- "kids" is how many of the yes answers are kids.
create view public.rsvp_headcount with (security_invoker = true) as
with replies as (
  select p.coming, p.is_kid, p.welcome_dinner, p.farewell_breakfast
  from public.rsvp_people p
  join public.rsvp_invitations i on i.id = p.invitation_id
  where i.replied_at is not null
)
select
  'Friday: Welcome dinner' as event,
  count(*) filter (where welcome_dinner = 'yes') as yes,
  count(*) filter (where welcome_dinner = 'maybe') as maybe,
  count(*) filter (where welcome_dinner = 'no') as no,
  count(*) filter (where welcome_dinner is null) as not_answered,
  count(*) filter (where is_kid and welcome_dinner = 'yes') as kids
from replies
union all
select
  'Saturday: Wedding',
  count(*) filter (where coming),
  0,
  count(*) filter (where not coming),
  (select count(*) from public.rsvp_people p
    join public.rsvp_invitations i on i.id = p.invitation_id
    where i.replied_at is null),
  count(*) filter (where is_kid and coming)
from replies
union all
select
  'Sunday: Farewell breakfast',
  count(*) filter (where farewell_breakfast = 'yes'),
  count(*) filter (where farewell_breakfast = 'maybe'),
  count(*) filter (where farewell_breakfast = 'no'),
  count(*) filter (where farewell_breakfast is null),
  count(*) filter (where is_kid and farewell_breakfast = 'yes')
from replies;

revoke all on public.rsvp_overview, public.rsvp_headcount from anon, authenticated;
grant select on public.rsvp_overview, public.rsvp_headcount to service_role;

commit;
