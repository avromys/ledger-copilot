-- seed.sql: lightweight local data for development.

insert into public.organizations (slug, name) values
  ('acme', 'Acme Treasury Co'),
  ('northstar', 'Northstar Holdings')
on conflict do nothing;
