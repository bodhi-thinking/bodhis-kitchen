import { useState } from 'react';
import type { ChapterComponentProps } from '../types/book';
import { BookReader } from '../components/BookReader';
import { BookPage } from '../components/BookPage';
import { StoryFigure } from '../components/StoryFigure';
import { PrintKitchenButton } from '../components/PrintKitchenButton';

/**
 * Chapter 3–specific helper styles (chemical equations, lab-only warning box,
 * observation table, and interactive Balcony Maths answer toggle).
 * Scoped inline so dropping this single file into src/chapters/ works
 * immediately without needing to edit src/styles/book.css.
 */
const CH03_STYLES = `
  .chem-equation {
    background: #FFFDF7;
    border: 2px solid var(--saffron, #F6C84C);
    border-radius: var(--radius-md, 14px);
    padding: 0.5rem 0.85rem;
    margin: 0.55rem 0 0.8rem;
    text-align: center;
    font-family: var(--font-sans, sans-serif);
    font-weight: 800;
    font-size: 1rem;
    color: var(--ink, #2B1D14);
    letter-spacing: 0.01em;
  }

  .lab-warning-box {
    background: #FFF3F1;
    border: 2px solid rgba(217, 100, 89, 0.45);
    border-left: 5px solid var(--gingham-red, #D96459);
    border-radius: var(--radius-md, 14px);
    padding: 0.72rem 0.92rem;
    margin-top: 0.65rem;
    font-size: 0.88rem;
    line-height: 1.5;
    color: var(--ink, #2B1D14);
  }

  .lab-warning-box strong {
    color: #A83A30;
  }

  .observation-table {
    width: 100%;
    border-collapse: collapse;
    margin: 0.45rem 0 0.85rem;
    font-size: 0.88rem;
    background: rgba(255, 253, 247, 0.88);
    border-radius: 10px;
    overflow: hidden;
    border: 1.5px solid rgba(110, 143, 61, 0.45);
  }

  .observation-table th,
  .observation-table td {
    text-align: left;
    padding: 0.38rem 0.55rem;
    border-bottom: 1px dashed rgba(110, 143, 61, 0.35);
  }

  .observation-table th {
    background: var(--sage-soft, #E9F0DC);
    color: #2E4213;
    font-weight: 800;
    font-size: 0.82rem;
    text-transform: uppercase;
    letter-spacing: 0.02em;
  }

  .observation-table tr:last-child td {
    border-bottom: none;
  }

  .maths-challenge-list {
    padding-left: 1.2rem;
    margin: 0.35rem 0 0.75rem;
    font-size: 0.92rem;
    line-height: 1.52;
  }

  .maths-challenge-list li {
    margin-bottom: 0.55rem;
  }

  .answer-toggle-btn {
    appearance: none;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    background: var(--saffron-soft, #FDE8A8);
    color: var(--ink, #2B1D14);
    border: 2px solid var(--terracotta, #D96B27);
    border-radius: var(--radius-pill, 999px);
    padding: 0.42rem 0.95rem;
    font-family: var(--font-sans, sans-serif);
    font-weight: 800;
    font-size: 0.85rem;
    cursor: pointer;
    transition: background-color 0.18s ease, transform 0.15s ease;
  }

  .answer-toggle-btn:hover {
    background: var(--saffron, #F6C84C);
    transform: translateY(-1px);
  }

  .answer-key-box {
    margin-top: 0.65rem;
    padding: 0.72rem 0.9rem;
    background: var(--sage-soft, #E9F0DC);
    border: 2px solid rgba(110, 143, 61, 0.55);
    border-radius: var(--radius-md, 14px);
    font-size: 0.85rem;
    line-height: 1.5;
    color: #263810;
  }

  .answer-key-box p {
    margin: 0 0 0.35rem;
  }

  .answer-key-box p:last-child {
    margin-bottom: 0;
  }

  @media print {
    .answer-toggle-btn {
      display: none !important;
    }
  }
`;

/**
 * 003 — Chapter 3: The Purple Cabbage
 * ---------------------------------------------------------------------------
 * 10 Spreads (20 Pages) in the shared BookReader format:
 *   - Spreads 1–4: Story (Balcony cabbage game, 7 samples, pH scale, solubility)
 *   - Spreads 5–7: Encyclopaedia Detour (H+/OH- ions, acids & bases in water, colour shifts)
 *   - Spread 8:    Bodhi's Observation Notebook (7-sample table & next investigation)
 *   - Spreads 9–10: The Kitchen Lab (Safety, Experiment Card, Interactive Balcony Maths)
 */
export function PurpleCabbageChapter({
  readingMode,
  onOpenLightbox,
  onSelectChapter
}: ChapterComponentProps) {
  // Toggle state for revealing/hiding the Balcony Maths Answer Key in Spread 10
  const [showAnswers, setShowAnswers] = useState(false);

  /** Safely navigates to another chapter when navigation callback is provided. */
  const handleNavigate = (slug: string) => {
    try {
      onSelectChapter?.(slug);
    } catch (error) {
      console.error('Failed to switch chapters:', error);
    }
  };

  return (
    <>
      <style>{CH03_STYLES}</style>

      <BookReader chapterTitle="Chapter 3 · The Purple Cabbage" readingMode={readingMode}>
        {/* ====================================================================
            SPREAD 1 — TITLE & A CABBAGE GAME ON THE BALCONY
            ==================================================================== */}
        <BookPage variant="story">
          <span className="pill">Chapter 3</span>
          <h1 className="chapter-title">The Purple Cabbage</h1>
          <p className="chapter-subtitle">How can one vegetable reveal a rainbow of clues?</p>

          <h2 className="section-heading">
            <span className="section-num">1</span>
            <span>A cabbage game on the balcony</span>
          </h2>

          <p>
            It was a sunny afternoon, and the balcony was anything but quiet. Bodhi and his friends
            were busy arguing about whose paper aeroplane could fly the farthest.
            <br />
            &ldquo;Mine went all the way to the neighbour&apos;s balcony!&rdquo; announced Aarav.
            <br />
            &ldquo;That&apos;s because you threw it into their balcony!&rdquo; protested Mira.
            Everyone burst out laughing.
          </p>

          <p>
            Just then, Amma stepped out carrying the purple cabbage Bodhi had spotted in the kitchen
            basket&mdash;also called red cabbage.
            <br />
            &ldquo;A cabbage game?&rdquo; Aarav looked suspicious. &ldquo;Are we supposed to eat
            it?&rdquo;
            <br />
            &ldquo;Not this time,&rdquo; Amma smiled. &ldquo;We&apos;re going to make a liquid with
            it that changes colour.&rdquo;
          </p>

          <p>
            Amma steeped chopped leaves in hot water until it turned a dramatic deep purple, let it
            cool, and poured it into small cups. A few drops of lemon juice turned one cup bright
            pink. Then a little baking soda solution shifted another cup into a cool blue-green!
            <br />
            &ldquo;Hold on!&rdquo; said Bodhi. &ldquo;How many colours does this cabbage know?&rdquo;
          </p>
        </BookPage>

        <BookPage variant="illustration">
          <StoryFigure
            src="/images/ch03/01-chapter-banner.png"
            caption="Bodhi, Mira, Aarav and Amma begin their purple cabbage investigation on the balcony"
            filepath="public/images/ch03/01-chapter-banner.png"
            onZoom={onOpenLightbox}
          />
          <p className="pull-quote">
            &ldquo;Changes colour? Like magic?&rdquo; &mdash; &ldquo;Better. Science.&rdquo;
          </p>
        </BookPage>

        {/* ====================================================================
            SPREAD 2 — SECTION 2: THE COLOUR DETECTIVES (7 SAMPLES)
            ==================================================================== */}
        <BookPage variant="story">
          <h2 className="section-heading">
            <span className="section-num">2</span>
            <span>The Colour Detectives</span>
          </h2>

          <p>
            &ldquo;We can&apos;t stop with just lemon and baking soda!&rdquo; said Mira.
            <br />
            &ldquo;Agreed!&rdquo; Bodhi declared. &ldquo;Everybody bring something interesting. And
            no sneaking in food colouring!&rdquo;
            <br />
            &ldquo;Who would do that?&rdquo; Aarav asked, looking offended.
            <br />
            &ldquo;Someone who wants to win,&rdquo; Bodhi grinned.
          </p>

          <p>
            Soon the table held a whole collection: Mira brought <strong>curd whey</strong>, Aarav
            found <strong>tamarind water</strong>, Bodhi mixed a <strong>baking soda solution</strong>{' '}
            and a bowl of crushed white <strong>chalk powder</strong> (calcium carbonate) in water,
            and Amma added <strong>vinegar</strong> and <strong>plain water</strong>.
          </p>

          <p>
            One by one, they added each sample to a cup of purple cabbage water. Some turned bright
            pink, some stayed purple, and others shifted towards blue and green!
            <br />
            &ldquo;Mine is pinker than yours!&rdquo; Mira declared.
            <br />
            &ldquo;Colours give us great clues,&rdquo; said Amma, &ldquo;but to compare just how
            acidic or basic two things are, we need a measuring ruler&mdash;the{' '}
            <strong>pH scale</strong>.&rdquo;
          </p>
        </BookPage>

        <BookPage variant="illustration">
          <StoryFigure
            src="/images/ch03/02-colour-detectives-cups.png"
            caption="Seven balcony samples turn purple cabbage water into a rainbow of kitchen clues"
            filepath="public/images/ch03/02-colour-detectives-cups.png"
            onZoom={onOpenLightbox}
          />
        </BookPage>

        {/* ====================================================================
            SPREAD 3 — SECTION 3: MEET THE pH SCALE (+ TIMES-10 MATHS BEAT)
            ==================================================================== */}
        <BookPage variant="story">
          <h2 className="section-heading">
            <span className="section-num">3</span>
            <span>Meet the pH Scale</span>
          </h2>

          <p>
            Amma drew a long number line from <strong>0 to 14</strong> and circled{' '}
            <strong>7</strong> right in the middle.
            <br />
            &ldquo;Seven is <strong>neutral</strong>&mdash;pure water sits right here. Numbers below
            7 are <strong>acidic</strong>, and numbers above 7 are <strong>basic</strong>, also
            called <strong>alkaline</strong>.&rdquo;
          </p>

          <p>
            Mira pointed at 6. &ldquo;So 6 is acidic, just not as acidic as 2?&rdquo;
            <br />
            &ldquo;Exactly! And here&apos;s the sneaky maths secret of the pH scale: every single
            step of 1 means <strong>ten times</strong> more acidic! So pH 5 is 10 times more acidic
            than pH 6, and pH 4 is 10 &times; 10 = 100 times more acidic.&rdquo;
          </p>

          <p>
            &ldquo;Can we tell the exact pH just by looking at the cabbage colour?&rdquo; Bodhi
            asked.
            <br />
            &ldquo;Not reliably,&rdquo; Amma replied. &ldquo;Purple cabbage is a{' '}
            <strong>natural indicator</strong> that gives us an approximate clue. For a precise
            number, scientists use <strong>pH paper</strong> or a <strong>pH meter</strong>.&rdquo;
          </p>

          <p style={{ marginBottom: 0 }}>
            Bodhi studied the number line. &ldquo;Fourteen numbers, lots of colours and one cabbage.
            This is turning out to be a very useful vegetable!&rdquo;
          </p>
        </BookPage>

        <BookPage variant="illustration">
          <StoryFigure
            src="/images/ch03/03-ph-scale-rainbow.png"
            caption="The 0 to 14 pH scale — acidic below 7, neutral at 7, and basic above 7"
            filepath="public/images/ch03/03-ph-scale-rainbow.png"
            onZoom={onOpenLightbox}
          />
        </BookPage>

        {/* ====================================================================
            SPREAD 4 — SECTION 4: CHALK VS. BAKING SODA & ENTER THE IONS
            ==================================================================== */}
        <BookPage variant="story">
          <h2 className="section-heading">
            <span className="section-num">4</span>
            <span>A little more than seven?</span>
          </h2>

          <p>
            Mira picked up the chalk bowl. &ldquo;Amma, chalk and baking soda are both basic,
            aren&apos;t they? Why didn&apos;t they give the exact same colour?&rdquo;
            <br />
            &ldquo;Sharp observation!&rdquo; said Amma. &ldquo;Chalk is mainly{' '}
            <strong>calcium carbonate</strong>, and it barely dissolves in water. Baking soda
            dissolves much more easily, so it creates a stronger shift in our cabbage cup.&rdquo;
          </p>

          <p>&ldquo;So not all bases behave the same way!&rdquo; Bodhi nodded.</p>

          <p>
            Just then, a breeze rattled their folded aeroplanes, and Aarav and Mira raced back to
            the railing for a rematch. Bodhi stayed beside Amma, still staring at the coloured cups.
            &ldquo;But what actually <em>makes</em> something acidic or basic?&rdquo;
          </p>

          <p style={{ marginBottom: 0 }}>
            Amma drew two tiny circles on the paper and wrote <strong>H<sup>+</sup></strong> beside
            one and <strong>OH<sup>&minus;</sup></strong> beside the other.
            <br />
            &ldquo;Acids and bases behave differently because of tiny charged particles called{' '}
            <strong>ions</strong> in water. Sometimes the tiniest changes create the biggest
            surprises.&rdquo;
          </p>
        </BookPage>

        <BookPage variant="illustration">
          <StoryFigure
            src="/images/ch03/04-chalk-vs-baking-soda.png"
            caption="Chalk dissolves very little in water, while baking soda dissolves easily"
            filepath="public/images/ch03/04-chalk-vs-baking-soda.png"
            onZoom={onOpenLightbox}
          />
        </BookPage>

        {/* ====================================================================
            SPREAD 5 — ENCYCLOPAEDIA DETOUR (PART A): WHAT ARE H+ AND OH-?
            ==================================================================== */}
        <BookPage variant="encyclopaedia" runningTitle="The Invisible World of Ions">
          <span className="pill">A Little Detour</span>
          <h2 className="section-heading" style={{ marginBottom: '0.45rem' }}>
            The Invisible World of Ions
          </h2>

          <p>
            Bodhi pointed at the little plus and minus signs on Amma&apos;s paper.
            <br />
            &ldquo;<strong>H<sup>+</sup></strong> and <strong>OH<sup>&minus;</sup></strong>&mdash;those
            signs mean electric charge, right? Protons are positive and electrons are
            negative!&rdquo;
          </p>

          <p>
            &ldquo;Spot on!&rdquo; Amma drew a neutral hydrogen atom: one proton (<strong>+1</strong>)
            and one electron (<strong>&minus;1</strong>).
          </p>

          <div className="chem-equation">(+1) + (&minus;1) = 0 &nbsp;(Neutral atom)</div>

          <p>
            &ldquo;Take away the electron, and the positive charge is left standing alone&mdash;that
            is <strong>H<sup>+</sup></strong>, a <strong>hydrogen ion</strong>.&rdquo;
          </p>

          <p style={{ marginBottom: 0 }}>
            &ldquo;And <strong>OH<sup>&minus;</sup></strong>?&rdquo;
            <br />
            &ldquo;That&apos;s a <strong>hydroxide ion</strong>: one oxygen atom and one hydrogen
            atom joined together, carrying an overall negative charge. Any single atom or group of
            atoms with an electric charge is called an <strong>ion</strong>!&rdquo;
          </p>
        </BookPage>

        <BookPage variant="encyclopaedia" runningTitle="The Invisible World of Ions">
          <div style={{ margin: 'auto 0' }}>
            <StoryFigure
              src="/images/ch03/05-ions-h-plus-oh-minus.png"
              caption="Neutral hydrogen loses an electron to become H+, while joined O and H carry a negative charge as OH-"
              filepath="public/images/ch03/05-ions-h-plus-oh-minus.png"
              onZoom={onOpenLightbox}
            />
          </div>
        </BookPage>

        {/* ====================================================================
            SPREAD 6 — ENCYCLOPAEDIA DETOUR (PART B): ACIDS & BASES IN WATER
            ==================================================================== */}
        <BookPage variant="encyclopaedia" runningTitle="The Invisible World of Ions">
          <h3 className="sub-heading" style={{ marginTop: 0 }}>
            What happens when acids &amp; bases meet water?
          </h3>

          <p>
            &ldquo;Water is made of <strong>H<sub>2</sub>O</strong> molecules,&rdquo; Amma
            explained. &ldquo;When an acid like hydrochloric acid (<strong>HCl</strong>) dissolves
            in water, it transfers an <strong>H<sup>+</sup></strong> onto a water molecule, turning
            it into a <strong>hydronium ion (H<sub>3</sub>O<sup>+</sup>)</strong>:&rdquo;
          </p>

          <div className="chem-equation">
            HCl + H<sub>2</sub>O &rarr; H<sub>3</sub>O<sup>+</sup> + Cl<sup>&minus;</sup>
          </div>

          <p>
            &ldquo;So the H<sup>+</sup> doesn&apos;t float alone&mdash;it rides on a water
            molecule!&rdquo; Bodhi realised.
          </p>

          <p>
            &ldquo;And when a strong base like sodium hydroxide (<strong>NaOH</strong>) dissolves in
            water, it separates into sodium ions and hydroxide ions:&rdquo;
          </p>

          <div className="chem-equation">
            NaOH &rarr; Na<sup>+</sup> + OH<sup>&minus;</sup>
          </div>

          <p style={{ marginBottom: 0 }}>
            &ldquo;Other bases, like ammonia (NH<sub>3</sub>), borrow an H<sup>+</sup> from a water
            molecule, leaving <strong>OH<sup>&minus;</sup></strong> behind. In short: acids increase{' '}
            <strong>H<sub>3</sub>O<sup>+</sup></strong> in water, while bases reduce it or increase{' '}
            <strong>OH<sup>&minus;</sup></strong>.&rdquo;
          </p>
        </BookPage>

        <BookPage variant="encyclopaedia" runningTitle="The Invisible World of Ions">
          <StoryFigure
            src="/images/ch03/06-acids-bases-water.png"
            caption="How acids increase hydronium ions (H3O+) and bases increase hydroxide ions (OH-) in water"
            filepath="public/images/ch03/06-acids-bases-water.png"
            onZoom={onOpenLightbox}
          />

          <div className="lab-warning-box">
            <strong>Lab-Only Chemicals:</strong> Hydrochloric acid (HCl), sodium hydroxide (NaOH)
            and ammonia are strong, corrosive laboratory substances. We study them here on paper to
            understand the chemistry&mdash;<strong>never</strong> test or handle them at home!
          </div>
        </BookPage>

        {/* ====================================================================
            SPREAD 7 — ENCYCLOPAEDIA DETOUR (PART C): HOW IONS SHIFT COLOURS
            ==================================================================== */}
        <BookPage variant="encyclopaedia" runningTitle="The Invisible World of Ions">
          <h3 className="sub-heading" style={{ marginTop: 0 }}>
            How do ions control the cabbage colours?
          </h3>

          <p>
            Bodhi tapped his notebook. &ldquo;Wait&mdash;I remember from our flower teas that{' '}
            <strong>anthocyanins</strong> change colour when their chemical form shifts. How do H
            <sup>+</sup> and OH<sup>&minus;</sup> actually make that happen?&rdquo;
          </p>

          <p>
            &ldquo;That&apos;s the exact connection!&rdquo; Amma beamed. &ldquo;In an acidic cup,
            extra <strong>H<sub>3</sub>O<sup>+</sup></strong> ions interact with the anthocyanin
            molecules. Their chemical structure and the way their electrons are arranged shift into
            a new form that absorbs different wavelengths of light&mdash;so our eyes see{' '}
            <strong>pink or red</strong>.&rdquo;
          </p>

          <p>
            &ldquo;When we add a base, <strong>OH<sup>&minus;</sup></strong> ions reduce the amount
            of H<sub>3</sub>O<sup>+</sup> in the water. The anthocyanin balance shifts again, and
            our eyes see <strong>blue or green</strong>!&rdquo;
          </p>

          <p className="pull-quote" style={{ marginTop: 'auto' }}>
            &ldquo;These tiny ions are controlling all the colours without being colourful
            themselves!&rdquo;
          </p>
        </BookPage>

        <BookPage variant="encyclopaedia" runningTitle="The Invisible World of Ions">
          <StoryFigure
            src="/images/ch03/07-ions-shift-anthocyanins.png"
            caption="Extra H3O+ ions shift anthocyanins towards pink/red, while OH- ions shift them towards blue/green"
            filepath="public/images/ch03/07-ions-shift-anthocyanins.png"
            onZoom={onOpenLightbox}
          />

          <div className="curious-note-box">
            <strong>A note for curious readers:</strong> Purple (red) cabbage (
            <em>Brassica oleracea</em>) is packed with anthocyanins that display distinct shades
            across a wide span of the pH scale&mdash;making it one of nature&apos;s best rainbow
            indicators.
          </div>
        </BookPage>

        {/* ====================================================================
            SPREAD 8 — BODHI'S OBSERVATION NOTEBOOK
            ==================================================================== */}
        <BookPage variant="notebook" runningTitle="Bodhi's Observation Notebook">
          <span className="pill pill-sage">Field Notes</span>
          <h2 className="notebook-heading">Bodhi&apos;s Observation Notebook</h2>

          <h3 className="notebook-sub" style={{ marginTop: '0.25rem' }}>
            What did I test?
          </h3>

          <table className="observation-table" aria-label="Purple cabbage observation log">
            <thead>
              <tr>
                <th>Sample</th>
                <th>Colour Observed</th>
                <th>Clue</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Plain water (control)</td>
                <td>Deep purple</td>
                <td>Neutral (~7)</td>
              </tr>
              <tr>
                <td>Lemon juice</td>
                <td>___________</td>
                <td>Acid / Base?</td>
              </tr>
              <tr>
                <td>Vinegar</td>
                <td>___________</td>
                <td>Acid / Base?</td>
              </tr>
              <tr>
                <td>Tamarind water</td>
                <td>___________</td>
                <td>Acid / Base?</td>
              </tr>
              <tr>
                <td>Curd whey</td>
                <td>___________</td>
                <td>Acid / Base?</td>
              </tr>
              <tr>
                <td>Baking soda solution</td>
                <td>___________</td>
                <td>Acid / Base?</td>
              </tr>
              <tr>
                <td>Chalk + water</td>
                <td>___________</td>
                <td>Acid / Base?</td>
              </tr>
            </tbody>
          </table>

          <h3 className="notebook-sub">What I noticed</h3>
          <ul style={{ marginBottom: 0, fontSize: '0.93rem' }}>
            <li>
              Which samples turned pink/red, which stayed purple and which turned blue/green?
            </li>
            <li>Did any sample surprise me compared to what I predicted?</li>
          </ul>
        </BookPage>

        <BookPage variant="notebook" runningTitle="Bodhi's Observation Notebook">
          <h3 className="notebook-sub" style={{ marginTop: '0.25rem' }}>
            What I learnt
          </h3>
          <p>
            Purple cabbage contains natural pigments called <strong>anthocyanins</strong>, making it
            a <strong>natural indicator</strong>. The <strong>pH scale</strong> (0&ndash;14)
            describes how acidic or basic a water solution is based on the balance of{' '}
            <strong>H<sub>3</sub>O<sup>+</sup></strong> and <strong>OH<sup>&minus;</sup></strong>{' '}
            ions.
          </p>

          <h3 className="notebook-sub">Something I&apos;m still wondering&hellip;</h3>
          <p>
            Can two substances produce a similar colour even if their pH values are different?
          </p>

          <h3 className="notebook-sub">My next investigation</h3>
          <p className="notebook-closing" style={{ marginTop: '0.3rem', paddingTop: '0.6rem' }}>
            I want to compare my purple cabbage colours with real <strong>pH paper</strong> and see
            how close my vegetable clues get to the actual pH!
          </p>

          <div className="teaser-card" style={{ marginTop: 'auto' }}>
            <span className="pill pill-sage">Coming Next in Bodhi&apos;s Kitchen</span>
            <p>
              Chapter 4 (Coming Soon): More kitchen mysteries&mdash;bubbling batters, crisp pickles
              and invisible living helpers!
            </p>
            <button
              type="button"
              className="primary-btn"
              onClick={() => handleNavigate('000-prologue')}
            >
              &larr; Back to Prologue
            </button>
          </div>
        </BookPage>

        {/* ====================================================================
            SPREAD 9 — THE KITCHEN LAB (SAFETY FIRST & EXPERIMENT CARD)
            ==================================================================== */}
        <BookPage variant="kitchen" isKitchenLabStart runningTitle="The Kitchen Lab · Safety">
          <span className="pill pill-kitchen">The Kitchen Lab</span>
          <div className="safety-box">
            <h3>1. Before You Begin (Safety First!)</h3>

            <h4>Hot water &amp; clean setup</h4>
            <ul>
              <li>
                Ask an adult to handle chopping cabbage, boiling water and straining hot liquid.
              </li>
              <li>Let the deep purple indicator cool completely before pouring into clear cups.</li>
              <li>
                Use separate, clean spoons or droppers for each sample so colours do not cross-mix.
              </li>
            </ul>

            <h4>Safe test samples only</h4>
            <ul>
              <li>
                <strong>Kitchen ingredients only:</strong> Test only safe edible kitchen samples
                (plus school chalk) with an adult.{' '}
                <strong>
                  Never test or mix household cleaners, bleach, drain cleaners, ammonia or
                  detergents.
                </strong>
              </li>
              <li>
                <strong>Do not taste</strong> any of the test cups or chalk mixtures, and wash hands
                thoroughly with soap afterwards.
              </li>
            </ul>

            <h4>Parent note on chalk</h4>
            <p style={{ marginBottom: 0 }}>
              Traditional <strong>calcium carbonate (CaCO<sub>3</sub>)</strong> chalk gives a gentle
              basic shift, while some &ldquo;dustless&rdquo; gypsum chalks stay neutral. Crush chalk
              gently in a small bowl to avoid breathing in dust.
            </p>
          </div>
        </BookPage>

        <BookPage variant="kitchen" runningTitle="The Kitchen Lab · Cabbage Indicator">
          <div className="kitchen-header-row">
            <div>
              <h2 style={{ marginBottom: '0.2rem', fontSize: '1.38rem' }}>
                2. The Purple Cabbage Test
              </h2>
              <span className="recipe-meta" style={{ marginBottom: 0 }}>
                Natural pH Indicator Lab
              </span>
            </div>
            <PrintKitchenButton />
          </div>

          <h3 className="sub-heading" style={{ marginTop: '0.25rem' }}>
            What you&apos;ll need
          </h3>
          <p style={{ fontSize: '0.93rem', marginBottom: '0.6rem' }}>
            A few purple cabbage leaves, hot water, strainer, 7 small clear cups, clean spoons, and
            samples: <strong>plain water</strong>, <strong>lemon juice</strong>,{' '}
            <strong>vinegar</strong>, <strong>tamarind water</strong>, <strong>curd whey</strong>,{' '}
            <strong>baking soda solution</strong>, and <strong>chalk powder + water</strong>.
          </p>

          <h3 className="sub-heading" style={{ marginTop: '0.45rem' }}>
            Make your colour indicator
          </h3>
          <ol style={{ fontSize: '0.93rem', marginBottom: '0.65rem' }}>
            <li>Tear purple cabbage leaves into small pieces inside a heat-safe bowl.</li>
            <li>Ask an adult to pour hot water over them and steep until deep purple.</li>
            <li>Strain out the leaves and allow the purple indicator to cool completely.</li>
          </ol>

          <h3 className="sub-heading" style={{ marginTop: '0.45rem' }}>
            Let&apos;s investigate!
          </h3>
          <ol style={{ fontSize: '0.93rem', marginBottom: 0 }}>
            <li>Pour the exact same amount of cooled purple indicator into all 7 cups.</li>
            <li>Keep cup #1 with plain water as your control for comparison.</li>
            <li>
              Add one test sample to each remaining cup using a clean spoon, stir gently and record!
            </li>
          </ol>
        </BookPage>

        {/* ====================================================================
            SPREAD 10 — THE KITCHEN LAB (BALCONY MATHS CHALLENGES & VISUAL GUIDE)
            ==================================================================== */}
        <BookPage variant="kitchen" runningTitle="The Kitchen Lab · Balcony Maths">
          <span className="pill">Kitchen Maths</span>
          <h2 style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>
            3. Bodhi&apos;s Balcony Maths Challenges
          </h2>

          <ol className="maths-challenge-list">
            <li>
              <strong>Mirror-Image pH:</strong> Pure water sits at neutral <strong>7</strong>. Lemon
              juice is around pH <strong>2</strong> (5 steps below 7). Which basic pH sits the exact
              same number of steps <em>above</em> 7?
            </li>
            <li>
              <strong>The &ldquo;Times 10&rdquo; Superpower:</strong> Each pH step multiplies
              acidity by <strong>10</strong>. Roughly how many times more acidic is vinegar
              (pH 3)&mdash;and lemon juice (pH 2)&mdash;than curd whey (pH 5)?
            </li>
            <li>
              <strong>Proton vs. Electron Scoreboard:</strong> Every proton scores{' '}
              <strong>+1</strong> and every electron scores <strong>&minus;1</strong>. Find the
              total charge of: Water (+10, &minus;10), OH<sup>&minus;</sup> (+9, &minus;10), and H
              <sub>3</sub>O<sup>+</sup> (+11, &minus;10). <em>Boss level:</em> What molecule forms
              when H<sup>+</sup> meets OH<sup>&minus;</sup>?
            </li>
            <li>
              <strong>Scaling Up for 3 Friends:</strong> Bodhi pours <strong>30 ml</strong> of
              cabbage water into each of <strong>7 cups</strong>. If Aarav and Mira each want 7 cups
              too, how many ml do all 3 need&mdash;and how many <strong>250 ml</strong> measuring
              cups should Amma brew?
            </li>
          </ol>

          <div>
            <button
              type="button"
              className="answer-toggle-btn"
              aria-expanded={showAnswers}
              onClick={() => setShowAnswers((prev) => !prev)}
            >
              {showAnswers ? 'Hide Answer Key' : 'Check Your Answers'}
            </button>

            {showAnswers && (
              <div className="answer-key-box">
                <p>
                  <strong>1.</strong> 7 &minus; 2 = 5 steps, so its mirror partner is 7 + 5 ={' '}
                  <strong>pH 12</strong>.
                </p>
                <p>
                  <strong>2.</strong> Vinegar (2 steps): 10 &times; 10 = <strong>100&times;</strong>{' '}
                  more acidic. Lemon (3 steps): 10 &times; 10 &times; 10 ={' '}
                  <strong>1,000&times;</strong> more acidic!
                </p>
                <p>
                  <strong>3.</strong> Water = <strong>0</strong>, OH<sup>&minus;</sup> ={' '}
                  <strong>&minus;1</strong>, H<sub>3</sub>O<sup>+</sup> = <strong>+1</strong>. Boss
                  level: (+1) + (&minus;1) = 0 &rarr; neutral water (
                  <strong>
                    H<sub>2</sub>O
                  </strong>
                  )!
                </p>
                <p>
                  <strong>4.</strong> 3 friends &times; 7 cups &times; 30 ml ={' '}
                  <strong>630 ml</strong>. Amma needs <strong>3 measuring cups (750 ml)</strong>,
                  leaving <strong>120 ml</strong> left over!
                </p>
              </div>
            )}
          </div>
        </BookPage>

        <BookPage variant="kitchen" runningTitle="The Kitchen Lab · Visual Guide">
          <div style={{ margin: 'auto 0' }}>
            <StoryFigure
              src="/images/ch03/08-cabbage-lab-steps.png"
              caption="Step-by-step visual guide to making and testing your purple cabbage indicator"
              filepath="public/images/ch03/08-cabbage-lab-steps.png"
              onZoom={onOpenLightbox}
            />
          </div>

          <div style={{ marginTop: '0.75rem', textAlign: 'center' }}>
            <button
              type="button"
              className="primary-btn"
              onClick={() => handleNavigate('000-prologue')}
            >
              &larr; Return to Prologue
            </button>
          </div>
        </BookPage>
      </BookReader>
    </>
  );
}