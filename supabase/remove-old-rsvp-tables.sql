-- Deletes the first version of the RSVP tables. This can't be undone.
-- Run it only after the new RSVP page is live and you've sent a test reply.
-- It stops without deleting anything if a reply hasn't been copied over.
begin;

do $$
begin
  if exists (
    select 1 from public.rsvp_attendees a
    where a.guest_id is not null and not exists (
      select 1 from public.rsvp_people p
      join public.rsvp_invitations i on i.id = p.invitation_id
      where p.name = a.name and i.replied_at is not null
    )
  ) then
    raise exception 'Nothing was deleted: an old reply is missing from the new tables. Run the guest list again first.';
  end if;
end;
$$;

drop function if exists public.submit_party_rsvp(uuid, jsonb, jsonb, text, text);
drop table public.rsvp_attendees, public.rsvp_responses, public.rsvp_guests, public.rsvp_parties;

commit;
