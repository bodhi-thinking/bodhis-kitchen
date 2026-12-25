import type { ChapterEntry } from '../types/book';
import { PrologueChapter } from './000-prologue';
import { CustardMysteryChapter } from './001-custard-mystery';
import { ColourChangingTeaChapter } from './002-colour-changing-tea';
import { PurpleCabbageChapter } from './003-purple-cabbage';

/**
 * Central Chapter Registry
 * --------------------------------------------------------------------------
 * App.tsx reads this list to build the top navigation bar and direct URL
 * links (e.g. ?chapter=003-purple-cabbage) automatically.
 *
 * To add future chapters (Chapter 4, 5, ...):
 *   1. Save the new chapter file in src/chapters/
 *   2. Import its chapter component at the top of this file
 *   3. Add one new entry to the CHAPTERS array below
 */
export const CHAPTERS: ChapterEntry[] = [
  {
    slug: '000-prologue',
    navLabel: '000 · Prologue',
    component: PrologueChapter
  },
  {
    slug: '001-custard-mystery',
    navLabel: '001 · The Custard Mystery',
    component: CustardMysteryChapter
  },
  {
    slug: '002-colour-changing-tea',
    navLabel: '002 · The Colour-Changing Tea',
    component: ColourChangingTeaChapter
  },
  {
    slug: '003-purple-cabbage',
    navLabel: '003 · The Purple Cabbage',
    component: PurpleCabbageChapter
  }
];