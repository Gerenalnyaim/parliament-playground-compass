<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Simulator logic (seat allocation, compass scoring, layouts, voting) lives as pure functions in `src/lib/parliament/` with tests in `parliament.test.ts`; components only render. Why: rules stay testable and UI-free.
- State is a single `Parliament` object in `useParliament` persisted to localStorage (and shareable via `#p=` URL hash); no backend. Why: a single-player toy needs no accounts.
- Seat coordinates are rounded in `chamberLayout`. Why: server and browser trig differ slightly and cause hydration mismatches.
- Template descriptors are supplemented by `templates/ideology-profiles.ts`, and factual snapshot enrichment belongs in `templates/details.ts`. Why: preserve ordered ideology inputs and isolate election/government facts from rendering.
- Never synthesize catch-all parties for missing template seats; explicit rows are the source of party identity. Why: a fabricated aggregate hides incomplete electoral data.
