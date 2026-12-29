# Estatly

A back-office app for a real estate agency in Dubai. Agents, managers and the
admin use it to look after listings, clients and viewings in one place.

**[Open the live demo](https://estatly-three.vercel.app)**. No sign-up: on the
sign-in page, choose Admin, Manager or Agent under "Look around without a
password".

![The Today page: the next viewing with a big photo, the viewings after it, and three homes waiting for approval](.github/assets/today.jpg)

|                                                                                        |                                                                                    |
| -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| ![Properties, with filters, search and sorting](.github/assets/properties.jpg)         | ![One property: photos, price, details and the agent](.github/assets/property.jpg) |
| **Properties.** Filter, search and sort. The choices stay in the URL.                  | **One property.** Photos, details, the expected commission and the next steps.     |
| ![Clients, each with the home from their latest viewing](.github/assets/clients.jpg)   | ![Viewings, grouped by day](.github/assets/viewings.jpg)                           |
| **Clients.** What each one wants, their budget and the home from their latest viewing. | **Viewings.** Grouped by day, always in Dubai time.                                |
| ![Team: each agent with their three newest listings](.github/assets/team.jpg)          | ![Today, one property and the viewings on a phone](.github/assets/phone.jpg)       |
| **Team.** Each agent with their work and newest listings.                              | **Phones.** The menu becomes tabs at the bottom.                                   |

## Who can do what

|                      | Agent     | Manager    | Admin |
| -------------------- | --------- | ---------- | ----- |
| See all listings     | Yes       | Yes        | Yes   |
| Add a listing        | Yes       | Yes        | Yes   |
| Edit a listing       | Their own | All        | All   |
| Approve a listing    | No        | Yes        | Yes   |
| Delete a listing     | No        | No         | Yes   |
| Clients and viewings | Their own | All        | All   |
| Team                 | No        | See agents | Yes   |
| Agency settings      | No        | No         | Yes   |

Every new listing waits for approval first.

These rules are checked in three places:

1. **Routes:** `RoleProtected` in `App.tsx` keeps people out of pages.
2. **Buttons:** `lib/permissions.ts` hides what a role can't do.
3. **Database:** Row Level Security and triggers in PostgreSQL. This is the one
   that protects the data, because anyone can skip the first two by calling the
   API directly.

## Tech stack

| Part    | Tools                                                           |
| ------- | --------------------------------------------------------------- |
| App     | React 19, TypeScript, Vite, React Router 7                      |
| Data    | TanStack Query for server data, Supabase client                 |
| Forms   | React Hook Form with Zod                                        |
| Styling | Tailwind CSS 4, shadcn/ui, light and dark                       |
| Dates   | date-fns, with Dubai time for every visitor                     |
| Backend | Supabase: PostgreSQL, Auth and Storage                          |
| Checks  | GitHub Actions runs lint, types and build on every pull request |

## How the code is organised

```
src/
  api/          all the requests to Supabase, one file per topic
  features/     one folder per page: its components and its hooks
  components/   shared parts: layout, form fields, shadcn/ui
  hooks/        hooks that more than one feature needs
  lib/          helpers, validation, permissions, errors
  lib/sql/      security rules, indexes and the demo data
  pages/        thin files that the router loads one by one
```

Data always moves the same way:

```
component  ->  React Query hook  ->  api function  ->  Supabase
```

A feature never imports from another feature. When two of them need the same
thing, it moves to `hooks/`, `lib/` or `components/`.

## Decisions worth reading

- **The approval step is a trigger.** Row Level Security checks which rows a
  person can change, but it can't compare the old status with the new one. So a
  trigger stops agents from publishing their own listings.
  See [`04-access-rules.sql`](src/lib/sql/04-access-rules.sql).
- **Dubai time everywhere.** A viewing at 18:30 is 18:30 in Dubai, also when you
  open the app from Baku. The helpers in [`helpers.ts`](src/lib/helpers.ts) do
  this once for the whole app.
- **Photos get smaller before the upload.** The browser resizes them, so a big
  phone photo becomes a small WebP file.
  See [`resizeImage.ts`](src/lib/resizeImage.ts).
- **A public demo that stays usable.** The demo accounts are open to everyone,
  so the database locks their password, role and email. One SQL file puts the
  demo data back. See [`05-demo-data.sql`](src/lib/sql/05-demo-data.sql).

## Run it on your computer

You need Node 20.19 or newer, pnpm and a Supabase project.

```bash
git clone https://github.com/molamikedevs/estatly.git
cd estatly
pnpm install
cp .env.example .env.local
pnpm dev
```

Put your own values in `.env.local`:

| Name                            | What it is                                     |
| ------------------------------- | ---------------------------------------------- |
| `VITE_SUPABASE_URL`             | The URL of your Supabase project               |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Its publishable key                            |
| `VITE_DEMO_PASSWORD`            | The shared password of the three demo accounts |

The files in `src/lib/sql` change the rules of an existing database. They don't
create the tables, so a new Supabase project needs the tables first.

## What could come next

- More than one agency in the same app
- A message when a listing is approved
- Notes after each viewing
- A page for each client

## Author

Lamin Foday, [molamikedevs](https://github.com/molamikedevs)
