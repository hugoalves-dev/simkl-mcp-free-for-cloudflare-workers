# Simkl API updates

**Goal** One PR for #117, #118, #119, #120 and #122. Reuse existing API clients, generated tools and MCP Apps. The list badge and TMDB guidance already exist.

For each step add the focused regression first, run it with bun test <file>, record the failure or existing coverage, then implement and rerun the same case.

- [ ] Review bun run refresh:openapi changes in api/simkl-openapi.json, update src/tools-config.ts guidance and run bun run codegen. Review generated/tools.ts. Check nullable ext_ids, episode tmdb, total_specials excluding season zero from ordinary totals, franchise top_items.release_date and nav_order 0–5.
- [ ] In tests/generated-history-tools.test.ts cover adding and removing TMDB show 74321 S3E18 with use_tmdb_seasons true. Verify both generated paths preserve that ID and numbering. Preserve Simkl numbering by default. Cover null mappings, MAL specials and full_seasons_tmdb in sync responses.
- [ ] Extend src/apps/contract.ts, src/apps/results.ts mediaItem/appData and src/apps/browser/index.ts detail view. Cover absent, empty and 11 franchises, arbitrary order, five previews, direct and external lookups, spoiler filters and independent anime relations. Open simkl_get_custom_list only on user action, handling HTTP 200 premium_only. Verify public previews generate zero extra calls.
- [ ] In tests/calendar.test.ts and tests/calendar-contract.test.ts cover false, true and absent has_time. In src/api/calendar.ts and browser display use New York for TV/movie day and Tokyo for anime day when false, keep through that day and suppress clock/countdown. Otherwise use user time including real midnight.
- [ ] In tests/custom-lists.test.ts cover create and update with pinned true/false, repeat writes and recommendation pin only. Extend src/tools/custom-lists.ts and src/api/custom-lists.ts. Read personal order from own lists, refresh on custom_lists activities even if updated_at stays fixed. Preserve permissions and handle rejected mixed writes.
- [ ] In tests/rewatch-settings-cache.test.ts cover nav_order permutations TV/anime/movie, TV/movie/anime, anime/TV/movie, anime/movie/TV, movie/TV/anime, movie/anime/TV. Apply in category navigation after settings lookup, default zero, filter hide_anime after ordering. Reuse settings.all invalidation.
- [ ] Refresh README and capability catalog. Run bun run codegen:check, bun run typecheck, bun run build:apps, bun run capabilities:check and focused tests. Review diff and link each issue with Closes in one PR.
