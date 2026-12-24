import type { ChapterEntry } from '../types/book';
import { PrologueChapter } from './000-prologue';
import { CustardMysteryChapter } from './001-custard-mystery';
import { ColourChangingTeaChapter } from './002-colour-changing-tea';

/**
 * Central Chapter Registry
 * --------------------------------------------------------------------------
 * To add Chapter 3 later, import it above and add one entry to CHAPTERS.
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
  }
];
