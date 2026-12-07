# Punters' Lounge development branch

This is a **non-live, private-lounge prototype** on `feature/private-punters-lounge`. The public website on `main` is unchanged.

## Included

- `lounge.html`: mobile-first login, private feed, replies, JPG/PNG/WebP bet slips, author/admin delete.
- `lounge-config.js`: unconfigured **public** Supabase project URL and publishable/anon key (NEVER put service_role keys here).
- `supabase-lounge.sql`: database tables, RLS membership checks, and private photo storage.
- No member email addresses, credentials or private posts are stored in GitHub.

## Activate safely

1. Connect the club's Supabase project, run the SQL migration in its SQL editor.
2. Configure Supabase Auth email delivery and invite-only member creation; disable public sign-ups.
3. Invite the club organiser, and insert their auth UUID into `public.lounge_members` as approved admin from the trusted SQL editor. Invite 9 further members and approve their UUIDs with nicknames after verifying identity. Do not exceed 10 approved members.
4. Set project URL and **anon/publishable** key in `lounge-config.js`.
5. Verify that anonymous requests cannot read posts, comments or private images, that unapproved users are denied, and that approved users can post and reply. Verify storage file-size/mime restrictions and signed links.
6. Only after testing, merge/release into `main` and add a "Members' Lounge" navigation link to public `index.html`. Members should access `/lounge.html` and sign in.

**Security:** Never use a shared password or place service_role credentials in public files. SQL editing and invitations should be done through an authenticated admin, not through browser-side JavaScript. Public result pages stay public.
