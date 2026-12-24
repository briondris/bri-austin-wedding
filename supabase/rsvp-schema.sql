-- RSVP tables. Paste into the Supabase SQL Editor and run once.
-- Safe to run again: it never deletes guests or responses.

-- One row per invitation (a person, couple or family that replies together)
create table if not exists public.rsvp_parties (
  id uuid primary key default gen_random_uuid(),
  label text not null unique,                  -- private note for you, never shown to guests
  extra_guests int not null default 0 check (extra_guests between 0 and 10),
  extra_label text not null default 'guest' check (extra_label in ('guest', 'child')),
  created_at timestamptz not null default now()
);

-- One row per person invited by name
create table if not exists public.rsvp_guests (
  id uuid primary key default gen_random_uuid(),
  party_id uuid not null references public.rsvp_parties (id) on delete cascade,
  name text not null,                          -- shown to guests on the RSVP page
  first_names text[] not null,                 -- first name plus nicknames and other spellings
  last_name text,                              -- leave empty until you know it
  sort_order int not null default 0,
  unique (party_id, name)
);

-- One row per invitation that has replied
create table if not exists public.rsvp_responses (
  party_id uuid primary key references public.rsvp_parties (id) on delete cascade,
  song_request text,
  message text,
  submitted_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- One row per person in a reply. guest_id is empty for plus-ones and kids.
create table if not exists public.rsvp_attendees (
  id uuid primary key default gen_random_uuid(),
  party_id uuid not null references public.rsvp_responses (party_id) on delete cascade,
  guest_id uuid references public.rsvp_guests (id) on delete cascade,
  name text not null,
  attending boolean not null,
  dietary_restrictions text,
  unique (party_id, guest_id)
);

create index if not exists rsvp_guests_party_idx on public.rsvp_guests (party_id);

-- Only the website's server can read or write these
alter table public.rsvp_parties enable row level security;
alter table public.rsvp_guests enable row level security;
alter table public.rsvp_responses enable row level security;
alter table public.rsvp_attendees enable row level security;
revoke all on public.rsvp_parties, public.rsvp_guests, public.rsvp_responses, public.rsvp_attendees
  from anon, authenticated;
grant select, insert, update, delete
  on public.rsvp_parties, public.rsvp_guests, public.rsvp_responses, public.rsvp_attendees
  to service_role;

-- Saves a whole reply at once: either everything is stored or nothing is.
-- Replying again replaces that invitation's earlier answers.
create or replace function public.submit_party_rsvp(
  p_party_id uuid,
  p_guests jsonb,   -- [{ "guest_id": "...", "attending": true, "dietary": "..." }]
  p_extras jsonb,   -- [{ "name": "...", "dietary": "..." }]
  p_song text,
  p_message text
) returns void
language plpgsql
set search_path = ''
as $$
declare
  v_extra_limit int;
begin
  select extra_guests into v_extra_limit
    from public.rsvp_parties where id = p_party_id for update;
  if not found then
    raise exception 'Unknown invitation';
  end if;

  if jsonb_array_length(p_extras) > v_extra_limit then
    raise exception 'Too many extra guests';
  end if;

  if exists (
    select 1 from public.rsvp_guests g
    where g.party_id = p_party_id
      and not exists (
        select 1 from jsonb_array_elements(p_guests) a
        where (a ->> 'guest_id')::uuid = g.id and (a ->> 'attending') is not null
      )
  ) or jsonb_array_length(p_guests)
       <> (select count(*) from public.rsvp_guests where party_id = p_party_id) then
    raise exception 'Every invited guest needs one answer';
  end if;

  insert into public.rsvp_responses (party_id, song_request, message)
  values (p_party_id, nullif(trim(p_song), ''), nullif(trim(p_message), ''))
  on conflict (party_id) do update
    set song_request = excluded.song_request,
        message = excluded.message,
        updated_at = now();

  delete from public.rsvp_attendees where party_id = p_party_id;

  insert into public.rsvp_attendees (party_id, guest_id, name, attending, dietary_restrictions)
  select p_party_id, g.id, g.name, (a ->> 'attending')::boolean, nullif(trim(a ->> 'dietary'), '')
  from jsonb_array_elements(p_guests) a
  join public.rsvp_guests g on g.id = (a ->> 'guest_id')::uuid and g.party_id = p_party_id;

  insert into public.rsvp_attendees (party_id, name, attending, dietary_restrictions)
  select p_party_id, trim(e ->> 'name'), true, nullif(trim(e ->> 'dietary'), '')
  from jsonb_array_elements(p_extras) e;
end;
$$;

revoke all on function public.submit_party_rsvp(uuid, jsonb, jsonb, text, text)
  from public, anon, authenticated;
grant execute on function public.submit_party_rsvp(uuid, jsonb, jsonb, text, text) to service_role;

-- Your headcount list: open "rsvp_overview" in the Table Editor
create or replace view public.rsvp_overview with (security_invoker = true) as
select
  p.label as invitation,
  case when r.party_id is null then 'No reply yet' else 'Replied' end as status,
  count(a.id) filter (where a.attending) as coming,
  string_agg(a.name, ', ' order by a.name) filter (where a.attending) as who_is_coming,
  string_agg(a.name, ', ' order by a.name) filter (where not a.attending) as who_is_not,
  string_agg(a.name || ': ' || a.dietary_restrictions, '; ')
    filter (where a.attending and a.dietary_restrictions is not null) as dietary,
  r.song_request,
  r.message,
  r.updated_at as last_reply
from public.rsvp_parties p
left join public.rsvp_responses r on r.party_id = p.id
left join public.rsvp_attendees a on a.party_id = p.id
group by p.id, p.label, r.party_id, r.song_request, r.message, r.updated_at
order by p.label;
revoke all on public.rsvp_overview from anon, authenticated;
grant select on public.rsvp_overview to service_role;
