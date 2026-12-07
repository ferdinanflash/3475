# State 3475 — Transfer Portal

A Progressive Web App (PWA) for managing player transfer applications for **State 3475** in Whiteout Survival.

The portal is built with vanilla HTML, CSS, and JavaScript. Supabase provides authentication, database storage, and realtime synchronization. The interface supports guests and authorized President/State Manager users.

## Main features

### Guest portal
- Submit a transfer application with state, nickname, Game ID, desired alliance, Furnace level, Power, Hero Power, Total Hero Power, and optional referrer.
- Validate form fields and format large numeric values for easier reading.
- Display current transfer availability and state information.
- Check an application's status using its application details.
- Optionally subscribe to status-change notifications without creating an account.

### President / State Manager
- Sign in through Supabase Auth.
- View, search, and filter applicants by status.
- Review application details and manage application status.
- Select multiple applicants for supported bulk actions.
- Edit state information, President details, and private admin notes.
- Manage transfer capacity and other system settings.

### Notifications and recovery
- Supabase Realtime keeps application updates synchronized.
- In-page notifications work without browser notification permission.
- Optional native browser/OS notifications are delivered through the Service Worker.
- Guests can recover notification tracking with their **Application ID + Recovery Code**.
- This device tracks up to 20 applications; tracking records expire after 10 days.

### Language and seasonal interface
- Interface languages: English, Indonesian, Chinese, Italian, and Filipino.
- State information can be translated for display while preserving the original content.
- Christmas theme is controlled by the shared system setting, so it can be enabled for portal visitors.
- The Christmas intro is a single static HTML overlay with one JavaScript-controlled lifecycle. Retired intro selectors are explicitly hidden to prevent the old intro flashing before the current one.
- The banner and seasonal decorations are responsive and respect reduced-motion preferences.

### PWA and caching
- Installable web app with a web manifest and app icons.
- Service Worker provides offline asset fallback, cache versioning, and notification handling.
- HTML navigations use network-first loading; same-origin static assets use cache-first loading.
- Video files are streamed by the browser and are not cached by the Service Worker.

## Project structure

| File | Purpose |
|---|---|
| `index.html` | Portal markup, forms, dialogs, and application layout |
| `portal.css` | Main layout, responsive styling, admin UI, and Christmas theme |
| `common.js` | Shared Supabase client and common utilities |
| `script.js` | Application logic, data access, admin actions, state information, and realtime updates |
| `notifications.js` | Guest notification subscriptions and recovery tracking |
| `lang.js` | Interface translations |
| `portal.js` | UI event wiring, Service Worker registration, modal behavior, and banner effects |
| `opening-animation.js` | Single intro lifecycle and dismissal |
| `sw.js` | PWA cache lifecycle and notification click handling |
| `migration_2026-09-14.sql` | Recovery-code support and atomic transfer RPC functions |
| `migration_2026-09-14b_power_to_text.sql` | Changes Power fields and submission RPC parameters to text |
| `fix_overloaded_functions.sql` | Rebuilds the transfer RPC functions after legacy overload conflicts |

## Supabase requirements

The portal expects the Supabase project to contain the application's existing tables and configuration, including:

- `player_transfers` — transfer application records.
- `system_settings` — transfer capacity, state information, and shared theme settings.
- `footer_settings` — President, alliance, and Game ID display information.
- Supabase Auth users and permissions for authorized staff.
- Realtime enabled for `player_transfers`.

The frontend uses the following RPC functions:

- `submit_transfer_application()` — creates a guest application with atomic quota protection.
- `accept_transfer_application()` — accepts an application while protecting the available quota.
- `recover_transfer_application()` — verifies an Application ID and Recovery Code before restoring notification tracking.

### Database migrations

Only run migrations that match the current database state. Back up the database before applying schema changes.

1. Run `migration_2026-09-14.sql` if the database has not yet received the recovery-code and atomic-submission upgrade.
2. Run `migration_2026-09-14b_power_to_text.sql` when upgrading a database that still stores Power, Hero Power, and Total Hero Power as numeric columns.
3. Run `fix_overloaded_functions.sql` if old overloaded RPC definitions remain or the frontend is resolving an outdated function signature.

Do not blindly rerun historical migrations on a production database. Review each SQL file and confirm the current column types and function signatures first.

## Local development and hosting

This is a static frontend; no Node.js build step is required.

1. Clone or download the repository.
2. Configure the Supabase URL and public anon key in the shared Supabase client configuration. Never place a service-role key in frontend code.
3. Serve the project from a local HTTP server or upload the site files to the configured web host.
4. Confirm the Supabase tables, RPC functions, Auth permissions, RLS policies, and Realtime configuration are ready.
5. Test guest submission, staff login, application updates, notification permission, recovery, and PWA installation.

The production site is associated with **transfer.3475.web.id**.

## Cache updates

When changing frontend assets:

1. Update the relevant asset query string in `index.html`.
2. Keep the corresponding precache paths in `sw.js` synchronized.
3. Increment `CACHE_VERSION` in `sw.js`.
4. Update the Service Worker registration query string in `portal.js`.

Current source cache identifiers:
- Stylesheet: `portal.css?v=29`
- Intro script: `opening-animation.js?v=8`
- Service Worker cache: `2026-12-07-12`
- Service Worker registration: `sw.js?v=2026-12-07-12`

If an installed PWA continues showing old assets, close all open portal/PWA windows and reopen the site after the updated Service Worker has been received.

## Security notes

- Use only the Supabase **anon/public** key in browser code. Never commit service-role keys, database passwords, or private credentials.
- Protect staff actions with Supabase Auth and appropriate database-side authorization.
- Review RLS and Realtime policies for `player_transfers`; guest notification tracking must not unintentionally expose private application data.
- Recovery codes are private credentials. Do not expose them in public application listings or logs.
- Validate authorization inside database functions and policies; hiding admin controls in the browser is not a security boundary.

## Deployment policy

Publish the static site through the project's configured hosting workflow. **Do not deploy this repository to Vercel unless the repository owner explicitly changes this instruction.**


## Sitemap and search indexing

- XML sitemap: [https://transfer.3475.web.id/sitemap.xml](https://transfer.3475.web.id/sitemap.xml)
- The sitemap currently lists the public portal homepage only. Admin panels, dialogs, and application records are not separate indexable URLs.
- `robots.txt` allows public crawling and advertises the sitemap location.
- The homepage declares `https://transfer.3475.web.id/` as its canonical URL.
