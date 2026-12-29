import { test, expect } from 'bun:test';
import { watchlistPage } from '../src/library/watchlist';
import { appData } from '../src/apps/results';
import { mediaResult } from '../src/apps/contract';

test('navigation order applies before pagination', () => {
  const items = { shows: [{}], movies: [{}], anime: [{}] };
  for (const [index, expected] of ['sam','sma','asm','ams','msa','mas'].entries()) {
    expect(watchlistPage(items, {}, index).rows.map(r => r.mediaType[0]).join('')).toBe(expected);
  }
});

test('detail retains all franchises and special count', () => {
  const franchises = Array.from({length: 11}, (_, i) => ({id: i+1, name: 'Series', top_items: [{title:'Preview', release_date:'2026-01-01'}]}));
  const ext_ids = { tmdb: [{ext_id: '74321', seasons: [[9,11]], ext_seasons: [[1,3]], episodes: null, ext_episodes: null}] };
  const result = mediaResult.parse(appData('simkl_get_show_by_id', {title:'Show', total_specials: 0, ext_ids, franchises}, {id: '42'}));
  expect(result.items[0]).toMatchObject({total_specials: 0, ext_ids, franchises});
});
