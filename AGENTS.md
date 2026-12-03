<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture
- Site content (services, news, events, info pages, navigation) lives in typed data modules under `src/data/`; routes render from them so menus, search and pages stay in sync.
- Internal links from data use the `Href` union + `AppLink` component so every menu target is a type-checked route.
- Bilingual chrome uses `src/lib/i18n.tsx` (`{ sr, en }` labels); page content is Serbian Cyrillic only for now.
