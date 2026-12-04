# Notion CRM Setup — Aster Project Inquiries

The project inquiry form ([src/components/contact/contact-form.tsx](../src/components/contact/contact-form.tsx)) posts to `POST /api/contact` ([src/app/api/contact/route.ts](../src/app/api/contact/route.ts)). That route writes the inquiry to Postgres and then, **optionally**, mirrors it into Notion via [src/lib/notion.ts](../src/lib/notion.ts).

Two things to be clear about before you start:

- **Postgres is the source of truth.** The `Inquiry` table ([prisma/schema.prisma](../prisma/schema.prisma)) holds every submission, and the admin panel at `/admin/inquiries` reads from it. Notion is a convenience copy for the sales pipeline.
- **The mirror is best-effort.** If Notion is unconfigured, unreachable, or rejects the write, the submission still succeeds and the row is still saved. Failures are logged, never surfaced to the visitor.

## The target database

The mirror writes into the CRM the studio already operates, not a separate table:

- **Database:** `📋 CRM de Leads`, inside the `ASTER HQ` page
- **ID:** `4715ccd1f56a4c9ca2abd3c25ea62983`
- **Why this one:** `SOP - Vendas` already instructs the team to register leads there, the database already has a `Pipeline` board grouped by `Status`, and `Origem` already had a `Site` option. Website leads were always meant to land here.

That ID is already set as `NOTION_DATABASE_ID` in `.env`. It is an identifier, not a secret.

## How fields are mapped

The CRM's properties are in Portuguese and predate the form, so the code maps onto them rather than renaming anything:

| Notion property | Type         | Written from                                      |
| --------------- | ------------ | ------------------------------------------------- |
| `Nome`          | Title        | `name`                                             |
| `Email`         | Email        | `email`                                            |
| `Empresa`       | Text         | `company` (stored as `businessName`)               |
| `Telefone`      | Phone        | `phone`                                            |
| `Origem`        | Select       | always `Site` — an option that already existed     |
| `Status`        | Select       | always `Novo` — the pipeline's first column        |
| `Nicho`         | Select       | mapped from the project category (see below)       |
| `Observações`   | Text         | category, solution, country, budget, timeline, reference URL, then the message |

Properties the mirror deliberately leaves alone: `Instagram`, `Próxima Ação`, `Valor Potencial`, `Último Contato`. Those are for the team to fill in as a lead progresses. In particular `Valor Potencial` is a number and the form's budget is a range like `$5,000 – $15,000`, so writing it would mean inventing a figure.

### Category → `Nicho`

The mapping is deliberately conservative — it only maps clean matches and leaves `Nicho` empty otherwise, rather than creating new options and polluting a field the team filters on:

| Project category            | `Nicho`             |
| --------------------------- | ------------------- |
| Web & Digital Experience    | `Desenvolvimento Web` |
| Automation & AI             | `Automação IA`      |
| Business Software           | `SaaS`              |
| Custom Software Development | `SaaS`              |
| Other / unset               | *(left empty)*      |

The exact category is always written verbatim into `Observações`, so nothing is lost when the mapping is coarse. If you add categories in `/admin/categories`, either extend `NICHO_BY_CATEGORY` in [src/lib/notion.ts](../src/lib/notion.ts) or accept an empty `Nicho`.

## What is still needed: the API key

Everything above is wired. The only missing value is the integration secret, which can only be created from your Notion account:

1. Go to [notion.so/my-integrations](https://www.notion.so/my-integrations), logged into the **Asteropsco** workspace.
2. **New integration** → Name it e.g. `Aster Website Form`, type **Internal**, associated workspace `Asteropsco`.
3. Under **Capabilities**, enable **Insert content**. Read and update access are not needed — the mirror only creates pages.
4. Open the **Secrets** tab and copy the **Internal Integration Secret** (starts with `ntn_` on current integrations, `secret_` on older ones).
5. **Connect the database to the integration.** This step is the usual cause of `object_not_found` errors even with a valid key: open `📋 CRM de Leads` in Notion → `•••` (top right) → **Connections** → **Connect to** → select your integration.
6. Put the secret in `.env`:

   ```
   NOTION_API_KEY=ntn_your_real_secret_here
   ```

   There is a commented-out `NOTION_API_KEY=` line in `.env` ready for it.

7. Restart the dev server (or redeploy) so the new environment variable is picked up.

### Placeholder values are treated as unset

Do not leave the example value in place. [src/lib/env.ts](../src/lib/env.ts) treats a placeholder-shaped value (`secret_xxxx…`, `xxxx…`, `your-…`) as **not configured** and logs a warning. This exists because the example values were once copied in verbatim, which made `isNotionConfigured()` return true and produced a `401 unauthorized` on every single submission — silently, because the mirror is best-effort.

## Verifying it works

With the key in place:

1. Submit the form at `/contact` (or `POST /api/contact` directly).
2. Check `📋 CRM de Leads` — a new row should appear with `Origem: Site` and `Status: Novo`.
3. Check the server log. Any failure appears as `Failed to mirror inquiry to Notion:` followed by the Notion error. Common causes:
   - `unauthorized` → wrong or placeholder key
   - `object_not_found` → the database was not connected to the integration (step 5)
   - `validation_error` → a property name or select option no longer matches the table above

The inquiry will be in `/admin/inquiries` either way.

## Production

Set `NOTION_API_KEY` and `NOTION_DATABASE_ID` in the hosting platform's environment variables. Do not commit them — `.env` is gitignored, and only `.env.example` (placeholders) is tracked.
