import type { ChapterComponentProps } from '../types/book';
import { BookReader } from '../components/BookReader';
import { BookPage } from '../components/BookPage';
import { StoryFigure } from '../components/StoryFigure';
import { PrintKitchenButton } from '../components/PrintKitchenButton';

/**
 * 002 — Chapter 2: The Colour-Changing Tea
 * 10 Spreads (20 Pages) featuring all 8 Chapter 2 illustrations.
 */
export function ColourChangingTeaChapter({
  readingMode,
  onOpenLightbox,
  onSelectChapter
}: ChapterComponentProps) {
  return (
    <BookReader chapterTitle="Chapter 2 · The Colour-Changing Tea" readingMode={readingMode}>
      {/* ====================================================================
          SPREAD 1 — TITLE & BUTTERFLY PEA TEA TURNS PURPLE
          ==================================================================== */}
      <BookPage variant="story">
        <span className="pill">Chapter 2</span>
        <h1 className="chapter-title">The Colour-Changing Tea</h1>
        <p className="chapter-subtitle">Why do some flowers change the colour of water?</p>

        <h2 className="section-heading">
          <span className="section-num">1</span>
          <span>Two flowers, four colours</span>
        </h2>

        <p>
          Bodhi was watching the glass on the kitchen counter. The water inside had turned a
          beautiful deep blue, with a few blue petals still floating near the surface.
          <br />
          &ldquo;Amma, is this tea?&rdquo;
          <br />
          &ldquo;Yes. It&apos;s butterfly pea tea&mdash;commonly called{' '}
          <em>Shankhpushpam</em>.&rdquo;
        </p>

        <p>
          &ldquo;These tiny flowers made all that blue colour?&rdquo;
          <br />
          &ldquo;They did. They release their colour into the water when we steep them. Let&apos;s
          see what happens when we add a little lemon juice.&rdquo;
        </p>

        <p>
          Once the tea cooled slightly, Amma poured it into two clear glasses and squeezed a few
          drops of lemon juice into one. Slowly, the deep blue shifted into a glowing purple!
          <br />
          &ldquo;Wait! What happened to the blue?&rdquo;
          <br />
          Amma smiled towards the garden. &ldquo;Come, Bodhi. I have something else to show
          you.&rdquo;
        </p>
      </BookPage>

      <BookPage variant="illustration">
        <StoryFigure
          src="/images/ch02/01-chapter-banner.png"
          caption="Bodhi and Amma explore butterfly pea and hibiscus teas"
          filepath="public/images/ch02/01-chapter-banner.png"
          onZoom={onOpenLightbox}
        />
      </BookPage>

      {/* ====================================================================
          SPREAD 2 — HIBISCUS WALK, FOUR GLASSES & ANTHOCYANINS
          ==================================================================== */}
      <BookPage variant="story">
        <p>
          In the garden, Amma stopped beside a bright red hibiscus bush. &ldquo;We can make tea from
          clean, unsprayed, edible hibiscus petals too!&rdquo; Back inside, she rinsed the petals
          and steeped them in hot water until it turned a rich red.
        </p>

        <p>
          When Amma poured the cooled hibiscus tea into two glasses and added lemon juice to one,
          the deep red brightened into pink! She lined all four glasses up: deep blue, glowing
          purple, rich red and bright pink.
        </p>

        <p>
          &ldquo;Both flower teas changed with lemon, but into different colours!&rdquo; Bodhi said.
          <br />
          &ldquo;Flowers contain natural colour-giving substances called <strong>pigments</strong>
          ,&rdquo; Amma explained. &ldquo;Both of these flowers contain a special pigment family
          called <strong>anthocyanins</strong>.&rdquo;
        </p>

        <p>
          &ldquo;An-tho-cya-nins?&rdquo; Bodhi straightened the four glasses in a neat row.
          &ldquo;Amma, I think our kitchen is turning into a science lab!&rdquo;
          <br />
          Amma smiled. &ldquo;It always was, Bodhi. We just have to look a little closer.&rdquo;
        </p>
      </BookPage>

      <BookPage variant="illustration">
        <StoryFigure
          src="/images/ch02/07-four-glasses-garden-teas.png"
          caption="Four glowing glasses: Plain Blue, Purple (+ Lemon), Plain Red and Pink (+ Lemon)"
          filepath="public/images/ch02/07-four-glasses-garden-teas.png"
          onZoom={onOpenLightbox}
        />
        <p className="pull-quote">Blue. Purple. Red. Pink.</p>
      </BookPage>

      {/* ====================================================================
          SPREAD 3 — SECTION 2: ACIDS, BASES & COLOUR DETECTIVES
          ==================================================================== */}
      <BookPage variant="story">
        <h2 className="section-heading">
          <span className="section-num">2</span>
          <span>What else can change the colour?</span>
        </h2>

        <p>
          &ldquo;What if we test something other than lemon?&rdquo; Bodhi scanned the shelves.
          &ldquo;Vinegar!&rdquo; He added a few drops of vinegar to a fresh glass of butterfly pea
          tea&mdash;and it turned purple, just like the lemon!
        </p>

        <p>
          Next, Bodhi stirred a tiny pinch of baking soda into another glass of blue tea. Instead of
          purple, it shifted into a lovely greenish-blue.
          <br />
          &ldquo;Whoa! Plain tea, lemon tea, vinegar tea and baking soda tea! Why did some turn
          purple while another turned greenish-blue?&rdquo;
        </p>

        <p>
          Amma placed the lemon, vinegar and baking soda side by side.
          <br />
          &ldquo;Some kitchen ingredients are <strong>acids</strong>, like lemon juice and vinegar,
          while others are <strong>bases</strong>, like baking soda. Our flower tea is acting like a
          colour-changing detective&mdash;scientists call that an <strong>indicator</strong>.&rdquo;
        </p>

        <p>
          Bodhi grinned. &ldquo;I want to test everything in the kitchen now!&rdquo;
          <br />
          &ldquo;One experiment at a time,&rdquo; Amma laughed.
        </p>
      </BookPage>

      <BookPage variant="illustration">
        <StoryFigure
          src="/images/ch02/06-colour-detective-lineup.webp"
          caption="The kitchen colour detective lineup: plain, lemon, vinegar and baking soda"
          filepath="public/images/ch02/06-colour-detective-lineup.webp"
          onZoom={onOpenLightbox}
        />
      </BookPage>

      {/* ====================================================================
          SPREAD 4 — ENCYCLOPAEDIA: THE VEGETABLE CHAMELEON & ATOMS
          ==================================================================== */}
      <BookPage variant="encyclopaedia" runningTitle="The Vegetable Chameleon">
        <span className="pill">A Little Detour</span>
        <h2 className="section-heading" style={{ marginBottom: '0.45rem' }}>
          The Vegetable Chameleon
        </h2>

        <p>
          &ldquo;Why are they called anthocyanins?&rdquo; Bodhi asked.
          <br />
          &ldquo;From two Greek words,&rdquo; Amma laughed. &ldquo;<em>Anthos</em> means flower and{' '}
          <em>kyanos</em> means blue&mdash;though they colour red hibiscus, grapes, blueberries and
          red cabbage too!&rdquo;
        </p>

        <h3 className="sub-heading">What is everything made of?</h3>
        <p>
          Amma picked up a handful of Bodhi&apos;s toy building blocks. &ldquo;Everything around us
          is made of tiny building blocks called <strong>atoms</strong>. A substance made of one
          kind of atom is an <strong>element</strong>, like carbon, hydrogen or oxygen.&rdquo;
        </p>

        <p>
          She snapped blocks together. &ldquo;When atoms join through chemical bonds, they form{' '}
          <strong>molecules</strong>. When two or more different elements join&mdash;like hydrogen
          and oxygen in water (H<sub>2</sub>O)&mdash;we call it a <strong>compound</strong>.&rdquo;
        </p>

        <p style={{ marginBottom: 0 }}>
          Anthocyanins are large, intricate molecules built mainly from carbon, hydrogen and oxygen
          atoms.
        </p>
      </BookPage>

      <BookPage variant="encyclopaedia" runningTitle="The Vegetable Chameleon">
        <StoryFigure
          src="/images/ch02/02-building-blocks-of-matter.png"
          caption="From atoms and elements to molecules and compounds"
          filepath="public/images/ch02/02-building-blocks-of-matter.png"
          onZoom={onOpenLightbox}
        />
      </BookPage>

      {/* ====================================================================
          SPREAD 5 — ENCYCLOPAEDIA: WHERE DOES COLOUR COME FROM?
          ==================================================================== */}
      <BookPage variant="encyclopaedia" runningTitle="The Vegetable Chameleon">
        <h3 className="sub-heading" style={{ marginTop: 0 }}>
          Where does colour come from?
        </h3>

        <p>
          &ldquo;If tiny molecules give things their colour, where does the colour actually come
          from?&rdquo; Bodhi asked.
          <br />
          &ldquo;Think of a rainbow,&rdquo; Amma said. &ldquo;Sunlight looks white, yet it carries a
          whole spectrum of colours mixed together.&rdquo;
        </p>

        <p>
          &ldquo;When sunlight falls on an object, some colours are absorbed and others are
          reflected. A red hibiscus petal reflects red light towards our eyes and absorbs most of
          the other colours.&rdquo;
        </p>

        <p>
          &ldquo;What about our blue tea?&rdquo;
          <br />
          &ldquo;Because the tea is transparent, light passes right through it. Its pigments absorb
          other colours and allow blue light to pass through towards our eyes.&rdquo;
        </p>

        <p>
          Bodhi held his glass up to the sunny window. &ldquo;So light, pigments and our eyes are
          all part of the story!&rdquo;
        </p>
      </BookPage>

      <BookPage variant="encyclopaedia" runningTitle="The Vegetable Chameleon">
        <StoryFigure
          src="/images/ch02/03-colourful-light.png"
          caption="How white light splits in a prism, reflects off red petals and passes through blue tea"
          filepath="public/images/ch02/03-colourful-light.png"
          onZoom={onOpenLightbox}
        />
      </BookPage>

      {/* ====================================================================
          SPREAD 6 — ENCYCLOPAEDIA: MEET THE VEGETABLE CHAMELEON
          ==================================================================== */}
      <BookPage variant="encyclopaedia" runningTitle="The Vegetable Chameleon">
        <h3 className="sub-heading" style={{ marginTop: 0 }}>
          Meet the vegetable chameleon
        </h3>

        <p>
          &ldquo;Why did our blue tea turn purple when we added lemon?&rdquo; Bodhi asked.
          <br />
          &ldquo;That&apos;s the special trick of anthocyanins&mdash;they act a little like
          chameleons!&rdquo;
        </p>

        <p>
          &ldquo;Anthocyanins can take slightly different chemical forms depending on how acidic or
          basic their surroundings are. When the acidity changes, the molecule rearranges slightly.
          Each new form absorbs and transmits light differently, so our eyes see a brand-new
          colour.&rdquo;
        </p>

        <p>
          &ldquo;So the same pigment is still there, just wearing a different shape?&rdquo;
          <br />
          &ldquo;Yes! We didn&apos;t pour in purple paint&mdash;the molecule itself changed its
          chemical form.&rdquo;
        </p>

        <p>
          Bodhi grinned. &ldquo;Can we build one with my toy blocks?&rdquo;
          <br />
          &ldquo;We could make a simple model, though we&apos;d need a very large box of
          blocks!&rdquo;
        </p>
      </BookPage>

      <BookPage variant="encyclopaedia" runningTitle="The Vegetable Chameleon">
        <StoryFigure
          src="/images/ch02/04-anthocyanins-molecules.png"
          caption="Anthocyanins: natural colour-shifting molecules found in flowers, berries and red cabbage"
          filepath="public/images/ch02/04-anthocyanins-molecules.png"
          onZoom={onOpenLightbox}
        />
      </BookPage>

      {/* ====================================================================
          SPREAD 7 — ENCYCLOPAEDIA: ROBERT BOYLE & SCIENTISTS
          ==================================================================== */}
      <BookPage variant="encyclopaedia" runningTitle="The Vegetable Chameleon">
        <h3 className="sub-heading" style={{ marginTop: 0 }}>
          A mystery that puzzled scientists
        </h3>

        <p>
          &ldquo;Who discovered this?&rdquo; Bodhi asked. Amma opened a science history book to an
          engraving of <strong>Robert Boyle</strong> (1627&ndash;1691). In his laboratory, Boyle
          brewed a purple extract called <em>syrup of violets</em> and tested it with dozens of
          liquids.
        </p>

        <p>
          Boyle noticed that acids turned his violet extract pinkish, while an{' '}
          <em>alkali</em>&mdash;an older name for a water-soluble base&mdash;shifted it towards blue
          or green. Long before anyone knew about anthocyanins, flowers were already helping
          chemists tell substances apart!
        </p>

        <p>
          In <strong>1835</strong>, German chemist <strong>Ludwig Clamor Marquart</strong> coined
          the name <em>Anthokyan</em> (later <em>anthocyanin</em>). Later,{' '}
          <strong>Richard Willst&auml;tter</strong> uncovered their chemical structures, explaining
          how one pigment family creates so many shades.
        </p>

        <p style={{ marginBottom: 0 }}>
          Bodhi laughed. &ldquo;Vegetable chameleons is still a much better name than
          anthocyanins!&rdquo;
        </p>
      </BookPage>

      <BookPage variant="encyclopaedia" runningTitle="The Vegetable Chameleon">
        <StoryFigure
          src="/images/ch02/05-robert-boyle-violets.png"
          caption="Robert Boyle testing syrup of violets with acids and alkalis in the 1600s"
          filepath="public/images/ch02/05-robert-boyle-violets.png"
          onZoom={onOpenLightbox}
        />
      </BookPage>

      {/* ====================================================================
          SPREAD 8 — ENCYCLOPAEDIA: SPOTTING THE RED CABBAGE
          ==================================================================== */}
      <BookPage variant="encyclopaedia" runningTitle="The Vegetable Chameleon">
        <h3 className="sub-heading" style={{ marginTop: 0 }}>
          A little more to discover
        </h3>

        <p>
          &ldquo;Why don&apos;t all flowers change colour in exactly the same way?&rdquo; Bodhi
          asked.
          <br />
          &ldquo;Different plants make slightly different anthocyanins, and other natural substances
          inside their cells affect the final shades too,&rdquo; Amma replied. &ldquo;Nature
          doesn&apos;t follow just one recipe.&rdquo;
        </p>

        <p>
          Bodhi looked around the kitchen. &ldquo;Can we find more vegetable chameleons?&rdquo;
          <br />
          His eyes landed straight on the deep purple head of red cabbage sitting in the vegetable
          basket. &ldquo;Wait! What about that cabbage? Can we test it?&rdquo;
          <br />
          &ldquo;Now that,&rdquo; smiled Amma, &ldquo;is an experiment worth planning!&rdquo;
        </p>

        <div className="curious-note-box">
          <strong>A note for curious readers:</strong> Anthocyanins are water-soluble pigments in
          the wider <strong>flavonoid</strong> family. Butterfly pea flowers contain special
          anthocyanins called <strong>ternatins</strong>, while hibiscus petals hold a different
          blend&mdash;making both wonderful natural pH indicators.
        </div>
      </BookPage>

      <BookPage variant="encyclopaedia" runningTitle="The Vegetable Chameleon">
        <StoryFigure
          src="/images/ch02/08-red-cabbage-mystery.png"
          caption="Another vegetable chameleon hiding in the vegetable basket — red cabbage!"
          filepath="public/images/ch02/08-red-cabbage-mystery.png"
          onZoom={onOpenLightbox}
        />
      </BookPage>

      {/* ====================================================================
          SPREAD 9 — BODHI'S OBSERVATION NOTEBOOK
          ==================================================================== */}
      <BookPage variant="notebook" runningTitle="Bodhi's Observation Notebook">
        <span className="pill pill-sage">Field Notes</span>
        <h2 className="notebook-heading">Bodhi&apos;s Observation Notebook</h2>

        <h3 className="notebook-sub">What I noticed</h3>
        <ul>
          <li>Butterfly pea flowers turned hot water a deep blue.</li>
          <li>Hibiscus petals turned hot water a rich red.</li>
          <li>Lemon juice turned butterfly pea tea purple and hibiscus tea pink.</li>
          <li>Vinegar also turned butterfly pea tea purple&mdash;just like lemon juice.</li>
          <li>A tiny pinch of baking soda turned butterfly pea tea greenish-blue.</li>
        </ul>

        <h3 className="notebook-sub">What I learnt</h3>
        <p style={{ marginBottom: 0 }}>
          Natural plant pigments called <strong>anthocyanins</strong> change their chemical form
          when mixed with <strong>acids</strong> (lemon, vinegar) or <strong>bases</strong> (baking
          soda), changing how light passes through the liquid and giving us a new colour.
        </p>
      </BookPage>

      <BookPage variant="notebook" runningTitle="Bodhi's Observation Notebook">
        <h3 className="notebook-sub" style={{ marginTop: '0.25rem' }}>
          Things I still wonder about
        </h3>
        <ul>
          <li>
            If I add lemon juice to the greenish-blue baking soda tea, can I turn it back to blue or
            purple?
          </li>
          <li>How many different colours can red cabbage water make?</li>
          <li>What other everyday ingredients in our kitchen are acids or bases?</li>
        </ul>

        <p className="notebook-closing">
          Bodhi shut his notebook and looked once more at the purple cabbage in the vegetable
          basket. His kitchen was definitely turning into a colour-detective laboratory.
        </p>

        <div className="teaser-card" style={{ marginTop: 'auto' }}>
          <span className="pill pill-sage">Coming Next in Bodhi&apos;s Kitchen</span>
          <p>
            Chapter 3 (Coming Soon): Can red cabbage help Bodhi build a full rainbow detective chart
            to tell acids from bases?
          </p>
          <button
            type="button"
            className="primary-btn"
            onClick={() => onSelectChapter('000-prologue')}
          >
            &larr; Back to Prologue
          </button>
        </div>
      </BookPage>

      {/* ====================================================================
          SPREAD 10 — THE KITCHEN LAB (SAFETY FIRST & FLOWER TEA RECIPES)
          ==================================================================== */}
      <BookPage variant="kitchen" isKitchenLabStart runningTitle="The Kitchen Lab · Safety">
        <span className="pill pill-kitchen">The Kitchen Lab</span>
        <div className="safety-box">
          <h3>1. Before You Begin (Safety First!)</h3>

          <h4>Choose the right flowers</h4>
          <ul>
            <li>
              Use only fresh garden flowers or food-grade dried flowers confirmed to be edible and
              free of pesticides: <strong>Butterfly Pea</strong> (<em>Clitoria ternatea</em>) and{' '}
              <strong>Hibiscus</strong> (<em>Hibiscus rosa-sinensis</em>).
            </li>
            <li>
              For fresh hibiscus, remove the green base and central stamen so you use only clean
              petals. Never taste an unknown flower.
            </li>
          </ul>

          <h4>Wash &amp; handle hot water safely</h4>
          <ul>
            <li>Rinse fresh flowers and petals gently in clean water before steeping.</li>
            <li>Ask an adult to handle boiling, pouring and straining hot water.</li>
            <li>Allow tea to cool before experimenting or tasting.</li>
          </ul>

          <h4>Experiment safely</h4>
          <ul style={{ marginBottom: 0 }}>
            <li>
              <strong>Kitchen ingredients only:</strong> Test only safe, edible kitchen ingredients
              (like lemon juice, vinegar, baking soda or curd) with an adult.{' '}
              <strong>Never test or mix household cleaners, bleach, drain cleaners or detergents.</strong>
            </li>
            <li>
              Add lemon juice or vinegar a few drops at a time, keep tasting cups separate from
              science glasses and check for allergies.
            </li>
          </ul>
        </div>
      </BookPage>

      <BookPage variant="kitchen" runningTitle="The Kitchen Lab · Flower Tea Recipes">
        <div className="kitchen-header-row">
          <div>
            <h2 style={{ marginBottom: '0.2rem', fontSize: '1.38rem' }}>
              2. Two Colour-Changing Teas
            </h2>
            <span className="recipe-meta" style={{ marginBottom: 0 }}>
              Makes: 2 cups (500 ml) of each tea
            </span>
          </div>
          <PrintKitchenButton />
        </div>

        <h3 className="sub-heading" style={{ marginTop: '0.35rem' }}>
          Butterfly Pea Tea (<em>Clitoria ternatea</em> &middot; Shankhpushpam)
        </h3>
        <p style={{ marginBottom: '0.5rem' }}>
          <strong>Need:</strong> 2 cups water (500 ml) + 8&ndash;10 dried or fresh edible butterfly
          pea flowers.
          <br />
          <strong>Method:</strong> Have an adult boil the water, switch off the heat, add flowers,
          cover 5&ndash;10 minutes, strain and cool.
        </p>

        <h3 className="sub-heading" style={{ marginTop: '0.6rem' }}>
          Hibiscus Tea (<em>Hibiscus rosa-sinensis</em>)
        </h3>
        <p style={{ marginBottom: '0.6rem' }}>
          <strong>Need:</strong> 2 cups water (500 ml) + 5&ndash;6 fresh edible hibiscus flowers
          (rinsed petals only).
          <br />
          <strong>Method:</strong> Steep rinsed petals in just-boiled water (heat off) for 5&ndash;10
          minutes, strain and cool.
        </p>

        <h3 className="sub-heading" style={{ marginTop: '0.6rem' }}>
          3. Let&apos;s Experiment!
        </h3>
        <p style={{ marginBottom: '0.55rem' }}>
          Pour cooled butterfly pea tea into 4 clear glasses (plain, + lemon, + vinegar, + a pinch
          of baking soda) and hibiscus tea into 2 glasses (plain, + lemon). Compare in daylight!
        </p>

        <div className="puzzle-box" style={{ marginTop: '0.5rem' }}>
          Quick kitchen maths: Each tea uses 2 cups (500 ml) of water. If you brew both, how many
          millilitres&mdash;and how many litres&mdash;do you use altogether?
        </div>
      </BookPage>
    </BookReader>
  );
}
