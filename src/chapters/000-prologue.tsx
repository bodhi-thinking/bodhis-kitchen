import type { ChapterComponentProps } from '../types/book';
import { StoryFigure } from '../components/StoryFigure';
/**
 * 000 — Prologue: A little curiosity can take you a long way
 */
export function PrologueChapter({ onSelectChapter, onOpenLightbox }: ChapterComponentProps) {
  return (
    <article className="chapter-article" aria-labelledby="prologue-title">
      <header className="chapter-header">
        <span className="pill">Prologue &middot; 000</span>
        <h1 className="chapter-title" id="prologue-title">
          000 &mdash; A little curiosity can take you a long way
        </h1>
      </header>

      <div className="story-section">
        <p>
          Bodhi has always had a lot of questions.
          <br />
          Some are simple. Some are rather unusual. And some have a habit of leading to even more
          questions!
        </p>

        <p>
          Why does the Moon seem to follow us wherever we go? Why does the sky change colour? How do
          birds know where to fly? And is it possible to make a little volcano right in your
          kitchen?
        </p>

        <StoryFigure
                  src="/images/ch00/01-intro.png"
                  caption="Introduction to Bodhi's kitchen lab"
                  filepath="public/images/ch00/01-intro.png"
                  onZoom={onOpenLightbox}
                />

        <p>
          He likes taking things apart, putting them together, trying things out and finding out
          what makes them work. Sometimes he gets the answer. Sometimes the experiment doesn't quite
          go as planned. And sometimes, the most interesting part is discovering that there is
          something else he hadn't thought about at all.
        </p>

        <p>This holiday, he had something special: time.</p>

        <p>
          Time to explore, to experiment and to follow a question wherever it took him. There was no
          hurry to finish a lesson or move on to the next chapter. There were things to observe,
          ingredients to mix, measurements to make and plenty of opportunities to get things a
          little messy.
        </p>

        <p>And what better place to begin than the kitchen?</p>

        <p>
          After all, the kitchen is full of science. There are mysterious powders, bubbling
          mixtures, changing colours, strange smells and ingredients that behave in ways you
          wouldn't quite expect.
        </p>

        <p>
          A little milk, some cornflour and sugar could lead to the world of starch molecules. A
          handful of flowers could reveal the secrets of acids and bases. A bowl of dosa batter
          could introduce an entire community of invisible living organisms. Even a simple spoonful
          of lemon juice could open up questions about chemistry, biology and the way we experience
          taste.
        </p>

        <p>
          Before long, Bodhi began to realise that the things happening in his kitchen were
          connected to much bigger ideas. Chemistry met biology. Mathematics found its way into
          measuring cups and spoons. Geometry appeared in the shapes of bubbles and molecules. And
          the stories of scientists from hundreds of years ago began to make sense in the most
          unexpected ways.
        </p>

        <p>
          There was always another question waiting around the corner. This little book is a record
          of some of those discoveries &mdash; experiments, observations, surprises and the
          occasional kitchen mishap. You don't need a fancy laboratory to begin. Just a few everyday
          ingredients, a curious mind, a notebook and an adult nearby when things get hot!
        </p>

        <p>
          So, shall we step into Bodhi's kitchen?
          <br />
          Our first mystery is waiting in a saucepan.
        </p>

        <div className="cta-wrap">
          <button
            type="button"
            className="primary-btn"
            onClick={() => onSelectChapter('001-custard-mystery')}
          >
            Start Chapter 1: The Custard Mystery &rarr;
          </button>
        </div>
      </div>
    </article>
  );
}
