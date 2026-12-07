# The Club Lounge — development setup

Status: Supabase project **Punters Club Lounge** created in Sydney (ap-southeast-2). Database tables and private storage created and RLS enabled on 7 December 2026. Development code is on `feature/private-punters-lounge`; public website on `main` is unchanged.

## Supabase project
- Project ref: `wwxzzxztmqvneyfmypzn`
- Browser settings in `lounge-config.js` use the **public publishable** key only, never a secret key.
- Tables: `public.lounge_members`, `public.lounge_posts`, `public.lounge_comments`
- Private storage: `lounge-slips`
- Access check functions: `lounge_private.is_member()`, `lounge_private.is_admin()`
- Row-level security (RLS) protects all member data and storage.
- No private member credentials are in GitHub.

## Next steps before public launch
1. In the Supabase dashboard > Authentication > Providers, disable open self-signup, and configure email invitations / suitable email delivery.
2. Invite the organiser using Supabase Authentication > Users > Invite user. Do not share the password or invite link publicly.
3. Once their user exists in `auth.users`, add an approved admin membership using an administrator-only SQL editor:
   `INSERT INTO public.lounge_members(user_id,nickname,role,approved) VALUES ('AUTH_USER_UUID','Fab','admin',true);`
   Replace AUTH_USER_UUID with the UUID from Supabase's Auth Users view. Never run the above with placeholder values.
4. Invite and approve exactly nine other members, giving each an individual nickname; do not publish email addresses.
5. Test sign-in, signed photo URLs, rejection for anonymous and unapproved accounts, posts and comments, and mobile browser experience. Check security advisor again.
6. Only once verified, merge/release the private Lounge into `main` and add a navigation link to `/lounge.html`.

## Security notes
- Supabase SQL migration source in this branch is a **draft** and not the authoritative live schema. Verify against live project before reusing.
- The `public` schema tables have RLS policies enforcing approved membership. Authentication alone does not grant access.
- Keep admin actions in the Supabase dashboard or authenticated admin backend; the browser cannot invite or approve new members.
- Avoid reusing members' passwords and never commit secret or service_role API keys.
