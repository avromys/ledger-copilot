# RLS

Tables live in `public` and are accessed via Supabase using the user's JWT. The
membership table is the spine:

- `org_ids_for(uid)` returns the orgs a user belongs to.
- `has_org_role(uid, org, role)` checks role.
- Every business-data table has policies derived from these helpers.

Migration `0002_rls_policies.sql` installs them in one pass.
