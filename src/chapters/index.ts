import type { ChapterEntry } from '../types/book';
import { PrologueChapter } from './000-prologue';
import { CustardMysteryChapter } from './001-custard-mystery';

/**
 * Central Chapter Registry
 * --------------------------------------------------------------------------
 * To add Chapter 2 later, import it above and add one object to this list.
 * The top navigation bar and direct URL links update automatically!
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
  }
];
