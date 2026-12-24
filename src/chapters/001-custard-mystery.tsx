import type { ChapterComponentProps } from '../types/book';
import { BookReader } from '../components/BookReader';
import { BookPage } from '../components/BookPage';
import { StoryFigure } from '../components/StoryFigure';
import { PrintKitchenButton } from '../components/PrintKitchenButton';

/**
 * 001 — Chapter 1: The Custard Mystery
 * 15 Spreads (30 Pages) featuring all 12 Chapter 1 illustrations.
 */
export function CustardMysteryChapter({
  readingMode,
  onOpenLightbox,
  onSelectChapter
}: ChapterComponentProps) {
  return (
    <BookReader chapterTitle="Chapter 1 · The Custard Mystery" readingMode={readingMode}>
      {/* ====================================================================
          SPREAD 1 — TITLE & THE ICE CREAM CHEF'S DEAL
          ==================================================================== */}
      <BookPage variant="story">
        <span className="pill">Chapter 1</span>
        <h1 className="chapter-title">The Custard Mystery</h1>
        <p className="chapter-subtitle">Why does milk turn into custard?</p>

        <h2 className="section-heading">
          <span className="section-num">1</span>
          <span>A craving and a little white powder</span>
        </h2>

        <p>
          It was a warm afternoon, and Bodhi was having one of those very serious cravings.
          <br />
          Ice cream! A nice, big scoop of something cold, creamy and delicious. He went straight to
          Amma.
        </p>

        <p>
          Amma was at her desk, busy with her research work.
          <br />
          &ldquo;Amma, can we make ice cream at home?&rdquo;
          <br />
          &ldquo;Ice cream? Now? I thought you were going to help me finish some work today!&rdquo;
        </p>

        <p>
          Bodhi grinned. &ldquo;But homemade ice cream would be much better, wouldn&apos;t it? We
          could make it with fresh fruit and milk.&rdquo;
          <br />
          &ldquo;Of course, chef! And I suppose you&apos;ll be doing all the preparation and
          cleaning up too?&rdquo;
          <br />
          Bodhi loved the first two boxes. The third one made him pause.
        </p>
      </BookPage>

      <BookPage variant="illustration">
        <StoryFigure
          src="/images/ch01/01-chefs-deal.png"
          caption="The Ice Cream Chef's Deal"
          filepath="public/images/ch01/01-chefs-deal.png"
          onZoom={onOpenLightbox}
        />
        <p style={{ marginTop: '0.75rem', marginBottom: 0 }}>
          Amma laughed. &ldquo;How about we start with something simpler? We have milk, cornflour,
          sugar and some fruit. We could make fruit custard.&rdquo; Bodhi agreed. It wasn&apos;t
          quite ice cream, but it was a reasonable beginning.
        </p>
      </BookPage>

      {/* ====================================================================
          SPREAD 2 — MEASURING MILK & MIXING THE COLD SLURRY
          ==================================================================== */}
      <BookPage variant="story">
        <p>
          They gathered the ingredients on the kitchen counter. Amma handed Bodhi the measuring jug.
          <br />
          &ldquo;One litre,&rdquo; she said.
          <br />
          Bodhi studied the markings. &ldquo;That&apos;s four cups, isn&apos;t it?&rdquo;
          <br />
          &ldquo;Four standard measuring cups, yes. Each cup holds 250 millilitres.&rdquo;
        </p>

        <p>
          Next came the cornflour. &ldquo;Five tablespoons,&rdquo; Amma said.
          <br />
          &ldquo;How much do you think five tablespoons would be?&rdquo;
          <br />
          &ldquo;Seventy-five millilitres?&rdquo;
          <br />
          &ldquo;Good! A tablespoon holds about 15 millilitres. Let&apos;s measure and see.&rdquo;
        </p>

        <p>
          Amma handed him a little cold milk to mix with the cornflour into a smooth paste.
          <br />
          &ldquo;Does it matter if I add a little more milk?&rdquo;
          <br />
          &ldquo;For the slurry, we have some flexibility. But the amount of cornflour matters
          because it affects how thick the custard becomes.&rdquo;
        </p>

        <p>
          &ldquo;Why are we mixing it separately?&rdquo; Bodhi asked.
          <br />
          &ldquo;Let&apos;s see what happens when we add it to the hot milk,&rdquo; Amma replied.
        </p>
      </BookPage>

      <BookPage variant="illustration">
        <StoryFigure
          src="/images/ch01/02-measuring-milk.png"
          caption="Bodhi measures one litre of milk (four 250 ml cups)"
          filepath="public/images/ch01/02-measuring-milk.png"
          onZoom={onOpenLightbox}
        />
      </BookPage>

      {/* ====================================================================
          SPREAD 3 — CUSTARD THICKENING AT THE STOVE
          ==================================================================== */}
      <BookPage variant="story">
        <p>
          Amma warmed the remaining milk with sugar on the stove, keeping the saucepan handle safely
          turned away from the edge. Then she slowly poured in the cornflour slurry, stirring gently
          while Bodhi watched from beside her.
        </p>

        <p>
          For a while, nothing much seemed to happen. Then, gradually, the milk began to change. It
          was no longer runny—it started coating the back of the wooden spoon. Amma lifted the spoon
          so Bodhi could watch the thick custard slide slowly back into the saucepan.
        </p>

        <p>
          &ldquo;Amma! What happened? It was just milk a minute ago!&rdquo;
          <br />
          &ldquo;Good question. What do you think happened to the cornflour?&rdquo;
          <br />
          &ldquo;Maybe it melted? I can&apos;t see it anymore.&rdquo;
          <br />
          &ldquo;Does that mean it isn&apos;t there?&rdquo;
        </p>

        <p>
          There was no magic wand and no secret machine&mdash;just a little white powder and some
          heat. Bodhi had forgotten all about ice cream for a moment. He had found something much
          more interesting to investigate.
        </p>
      </BookPage>

      <BookPage variant="illustration">
        <StoryFigure
          src="/images/ch01/03-custard-thickening-safe.png"
          caption="Watching the milk turn thick enough to coat a spoon (with Amma handling the stove)"
          filepath="public/images/ch01/03-custard-thickening-safe.png"
          onZoom={onOpenLightbox}
        />
      </BookPage>

      {/* ====================================================================
          SPREAD 4 — SECTION 2: WHAT'S HIDING IN THAT LITTLE WHITE POWDER?
          ==================================================================== */}
      <BookPage variant="story">
        <h2 className="section-heading">
          <span className="section-num">2</span>
          <span>What&apos;s hiding inside that little white powder?</span>
        </h2>

        <p>
          Amma picked up the packet of cornflour. &ldquo;What do you think cornflour is made
          of?&rdquo;
          <br />
          &ldquo;Corn?&rdquo; Bodhi replied.
          <br />
          &ldquo;Exactly. The cornflour we use for custard is mostly <strong>starch</strong>{' '}
          extracted from maize&mdash;different from the flour we use for <em>makki roti</em>.&rdquo;
        </p>

        <p>
          &ldquo;Starch? Is that what makes it thick?&rdquo;
          <br />
          &ldquo;Yes. And it&apos;s not found only in corn. Rice, potatoes, tapioca and wheat all
          contain starch.&rdquo;
        </p>

        <p>
          &ldquo;Why do plants have starch?&rdquo;
          <br />
          &ldquo;Plants make a simple sugar called <strong>glucose</strong> during{' '}
          <strong>photosynthesis</strong>. They use some right away for energy and store the rest as
          starch for later.&rdquo;
          <br />
          &ldquo;So plants have their own food stores?&rdquo;
          <br />
          &ldquo;That&apos;s a great way to think about it.&rdquo;
        </p>
      </BookPage>

      <BookPage variant="illustration">
        <StoryFigure
          src="/images/ch01/04-photosynthesis.png"
          caption="How plants make glucose during photosynthesis and store it as starch"
          filepath="public/images/ch01/04-photosynthesis.png"
          onZoom={onOpenLightbox}
        />
      </BookPage>

      {/* ====================================================================
          SPREAD 5 — AMYLOSE & AMYLOPECTIN (POLYSACCHARIDES)
          ==================================================================== */}
      <BookPage variant="story">
        <h3 className="sub-heading" style={{ marginTop: 0 }}>
          A closer look at starch
        </h3>

        <p>
          Starch is made of many glucose units joined together&mdash;like a very long necklace made
          of hundreds or thousands of tiny beads, where each bead is one glucose unit.
        </p>

        <p>Starch has two main kinds of chains:</p>
        <ul>
          <li>
            <strong>Amylose</strong> is mostly a long, unbranched chain that can curl into a neat
            spiral shape.
          </li>
          <li>
            <strong>Amylopectin</strong> has many branches, rather like a tree with smaller branches
            growing off a main stem.
          </li>
        </ul>

        <p>
          Most ordinary maize starch contains both, with amylopectin usually making up the larger
          share.
        </p>

        <p>
          &ldquo;All those tiny glucose units join to make one enormous molecule?&rdquo; Bodhi
          asked.
          <br />
          &ldquo;Yes! That&apos;s why starch is called a <strong>polysaccharide</strong>&mdash;
          <em>poly</em> means many, and <em>saccharide</em> means sugar. Now let&apos;s see what
          happens when those molecules meet water and heat!&rdquo;
        </p>
      </BookPage>

      <BookPage variant="illustration">
        <StoryFigure
          src="/images/ch01/05-starch-structures.png"
          caption="From maize to starch: amylose (spiral chain) and amylopectin (branched tree)"
          filepath="public/images/ch01/05-starch-structures.png"
          onZoom={onOpenLightbox}
        />
      </BookPage>

      {/* ====================================================================
          SPREAD 6 — SECTION 3: GELATINISATION (HEAT + WATER)
          ==================================================================== */}
      <BookPage variant="story">
        <h2 className="section-heading">
          <span className="section-num">3</span>
          <span>What heat does to starch</span>
        </h2>

        <p>
          Before heating, starch is packed inside tiny <strong>starch granules</strong>&mdash;far
          too small to see with our eyes. When we mix cornflour into cold milk, the granules simply
          spread out evenly without dissolving like sugar does.
        </p>

        <p>
          Once the milk heats up to around <strong>60&deg;C to 80&deg;C</strong>, the granules begin
          to absorb water and swell. Their neat internal structure loosens, and some amylose chains
          slip out into the liquid. Scientists call this <strong>gelatinisation</strong>.
        </p>

        <p>
          As the swollen granules and released starch chains tangle with water, it becomes much
          harder for the liquid to flow&mdash;so runny milk transforms into creamy custard!
        </p>

        <p>
          &ldquo;So the powder didn&apos;t disappear or melt,&rdquo; Bodhi realised. &ldquo;It
          soaked up water and changed the way the milk flows!&rdquo;
          <br />
          &ldquo;Exactly.&rdquo;
        </p>
      </BookPage>

      <BookPage variant="illustration">
        <StoryFigure
          src="/images/ch01/06-gelatinisation.png"
          caption="Starch gelatinisation: from cold slurry to swollen granules and thick custard"
          filepath="public/images/ch01/06-gelatinisation.png"
          onZoom={onOpenLightbox}
        />
      </BookPage>

      {/* ====================================================================
          SPREAD 7 — SECTION 4: RETROGRADATION (COOLING CUSTARD)
          ==================================================================== */}
      <BookPage variant="story">
        <h2 className="section-heading">
          <span className="section-num">4</span>
          <span>Why does custard become thicker as it cools?</span>
        </h2>

        <p>
          Amma switched off the stove and moved the saucepan aside to cool. Bodhi watched closely.
          <br />
          &ldquo;Amma, it looks even thicker now!&rdquo;
          <br />
          &ldquo;Good observation. Starch doesn&apos;t stop changing just because we switch off the
          heat.&rdquo;
        </p>

        <p>
          As custard cools, some of the loosened starch chains drift closer together again and
          reassociate into a firmer network. This process is called <strong>retrogradation</strong>.
        </p>

        <p>
          The same rearrangement explains why refrigerated rice feels firmer than freshly steamed
          rice!
        </p>

        <p>
          Bodhi peered into the saucepan again. &ldquo;That&apos;s a lot of activity for something
          that looks so quiet.&rdquo;
        </p>
      </BookPage>

      <BookPage variant="illustration">
        <StoryFigure
          src="/images/ch01/07-retrogradation.png"
          caption="Retrogradation: starch chains rearrange into a firmer network as custard cools"
          filepath="public/images/ch01/07-retrogradation.png"
          onZoom={onOpenLightbox}
        />
      </BookPage>

      {/* ====================================================================
          SPREAD 8 — SECTION 5: COLD MILK SLURRY VS. HOT MILK LUMPS
          ==================================================================== */}
      <BookPage variant="story">
        <h2 className="section-heading">
          <span className="section-num">5</span>
          <span>A small kitchen investigation</span>
        </h2>

        <p>
          &ldquo;Can we try something else?&rdquo; Bodhi asked. Amma set out two small bowls and
          heated two mini batches with different amounts of cornflour. One turned out noticeably
          thicker.
          <br />
          &ldquo;More cornflour makes thicker custard!&rdquo; Bodhi announced.
        </p>

        <p>
          Next, they tried dropping a spoonful of dry cornflour straight into hot milk. Immediately,
          it formed sticky lumps!
          <br />
          &ldquo;Why did that happen?&rdquo; Bodhi asked.
          <br />
          &ldquo;When dry cornflour hits hot liquid, the outside thickens so fast that it traps dry
          powder inside. Mixing with cold milk first spreads every granule apart before heating.&rdquo;
        </p>

        <p>
          Amma smiled. &ldquo;Now here&apos;s one more clue we can test: how can we tell whether a
          food contains starch at all? Let&apos;s try a simple colour test.&rdquo;
        </p>
      </BookPage>

      <BookPage variant="illustration">
        <StoryFigure
          src="/images/ch01/11-cold-vs-hot-milk-lumps.png"
          caption="Left: cold milk slurry spreads granules smoothly. Right: dry powder in hot milk traps lumps!"
          filepath="public/images/ch01/11-cold-vs-hot-milk-lumps.png"
          onZoom={onOpenLightbox}
        />
      </BookPage>

      {/* ====================================================================
          SPREAD 9 — SECTION 6: ONE MORE WAY TO FIND STARCH (BLUE-BLACK TEST)
          ==================================================================== */}
      <BookPage variant="story">
        <h2 className="section-heading">
          <span className="section-num">6</span>
          <span>One more way to find starch</span>
        </h2>

        <p>
          Amma brought out a bottle of povidone-iodine antiseptic solution&mdash;or, if you only
          have Betadine ointment at home, a dab of the brown ointment stirred well in warm water to
          make a diluted preparation.
        </p>

        <p>
          &ldquo;What&apos;s that for?&rdquo; Bodhi asked.
          <br />
          &ldquo;It contains povidone-iodine. The iodine in it interacts with starch and creates a
          dramatic colour change. Remember, these test plates are strictly for science&mdash;never
          for tasting!&rdquo;
        </p>

        <p>
          Amma placed a little cornflour mixture on a separate clean plate and added a few drops of
          the diluted iodine. For a moment, nothing happened. Then the pale mixture turned a deep
          blue-black!
        </p>

        <p>
          They tested a piece of cooked potato next. It turned dark blue-black as well.
          <br />
          &ldquo;So cornflour and potato both have starch?&rdquo;
          <br />
          &ldquo;Exactly! And there are plenty of other foods we can investigate.&rdquo;
        </p>
      </BookPage>

      <BookPage variant="illustration">
        <StoryFigure
          src="/images/ch01/08-starch-test.png"
          caption="Bodhi's blue-black starch test with cornflour and cooked potato"
          filepath="public/images/ch01/08-starch-test.png"
          onZoom={onOpenLightbox}
        />
      </BookPage>

      {/* ====================================================================
          SPREAD 10 — ENCYCLOPAEDIA DETOUR (PART A): MEET ELEMENT 53
          ==================================================================== */}
      <BookPage variant="encyclopaedia" runningTitle="Encyclopaedia Detour · Iodine">
        <span className="pill">A Little Detour</span>
        <h2 className="section-heading" style={{ marginBottom: '0.45rem' }}>
          The Curious Case of Iodine
        </h2>

        <p>
          Bodhi was still looking at the dark blue-black plate.
          <br />
          &ldquo;Amma, what exactly is iodine? Is it the same thing as the Betadine we used?&rdquo;
          <br />
          &ldquo;Betadine contains iodine, but iodine itself is an element.&rdquo; Amma opened
          Bodhi&apos;s encyclopaedia of the elements.
        </p>

        <h3 className="sub-heading">Meet element number 53</h3>
        <p>
          Iodine has the chemical symbol <strong>I</strong> and atomic number <strong>53</strong>.
          It belongs to Group 17 of the periodic table&mdash;the reactive <strong>halogen</strong>{' '}
          family alongside fluorine, chlorine and bromine.
        </p>

        <h3 className="sub-heading">A solid with a colourful surprise</h3>
        <p style={{ marginBottom: 0 }}>
          At room temperature, iodine forms dark grey, shiny crystals. When heated, it changes
          directly from a solid into a vivid violet-purple vapour without melting first&mdash;a
          change called <strong>sublimation</strong>.
        </p>
      </BookPage>

      <BookPage variant="encyclopaedia" runningTitle="Encyclopaedia Detour · Iodine">
        <span className="pill">Element File</span>

        <div className="element-card" aria-label="Periodic table card for Iodine, Element 53">
          <div className="element-tile">
            <span className="element-number">53</span>
            <span className="element-symbol">I</span>
            <span className="element-name">Iodine</span>
          </div>
          <ul className="element-facts">
            <li>
              <strong>Family:</strong> Group 17 (Halogens)
            </li>
            <li>
              <strong>At room temp:</strong> Dark, shiny solid crystals
            </li>
            <li>
              <strong>Special trick:</strong> Sublimes into violet-purple vapour
            </li>
            <li>
              <strong>Name origin:</strong> Greek <em>iodes</em> (violet-coloured)
            </li>
          </ul>
        </div>

        <div className="curious-note-box">
          <strong>The blue-black secret:</strong> Why did our cornflour turn blue-black?
          Iodine-containing species slip neatly inside the helical spiral formed by{' '}
          <strong>amylose</strong> chains in starch. That dramatic colour change is used both in
          simple kitchen starch tests and in chemistry redox titrations!
        </div>

        <p className="pull-quote" style={{ marginTop: 'auto' }}>
          &ldquo;Wait&mdash;it goes straight from solid to purple gas? That&apos;s a rather dramatic
          colour for an element!&rdquo;
        </p>
      </BookPage>

      {/* ====================================================================
          SPREAD 11 — ENCYCLOPAEDIA DETOUR (PART B): IODINE IN DIFFERENT LIQUIDS
          ==================================================================== */}
      <BookPage variant="encyclopaedia" runningTitle="Encyclopaedia Detour · Iodine">
        <h3 className="sub-heading" style={{ marginTop: 0 }}>
          Why does iodine change colour in different liquids?
        </h3>

        <p>
          Amma turned the page. &ldquo;Iodine does not dissolve equally well in every liquid&mdash;
          and the surrounding liquid even changes the colour we see!&rdquo;
        </p>

        <ul>
          <li>
            <strong>Distilled water (control):</strong> No iodine&mdash;stays completely clear as a
            baseline for comparison.
          </li>
          <li>
            <strong>Water:</strong> Dissolves only sparingly (faint yellow-brown).
          </li>
          <li>
            <strong>Ethanol (alcohol):</strong> Dissolves readily (rich brown solution).
          </li>
          <li>
            <strong>Potassium iodide (KI) in water:</strong> Deep orange-brown solution.
          </li>
          <li>
            <strong>Hexane (non-polar):</strong> Vivid violet-purple solution.
          </li>
        </ul>

        <p style={{ marginBottom: 0 }}>
          &ldquo;Hang on. The same iodine looks brown in one liquid and purple in another?&rdquo;
          <br />
          &ldquo;Yes! How iodine molecules interact with the surrounding liquid changes both how
          much dissolves and what colour reaches our eyes.&rdquo;
        </p>
      </BookPage>

      <BookPage variant="encyclopaedia" runningTitle="Encyclopaedia Detour · Iodine">
        <div style={{ margin: 'auto 0' }}>
          <StoryFigure
            src="/images/ch01/09-iodine-liquids.png"
            caption="Iodine produces different colours depending on the surrounding liquid"
            filepath="public/images/ch01/09-iodine-liquids.png"
            onZoom={onOpenLightbox}
          />
        </div>
      </BookPage>

      {/* ====================================================================
          SPREAD 12 — ENCYCLOPAEDIA DETOUR (PART C): HISTORY & THYROID
          ==================================================================== */}
      <BookPage variant="encyclopaedia" runningTitle="Encyclopaedia Detour · Iodine">
        <h3 className="sub-heading" style={{ marginTop: 0 }}>
          How was iodine discovered?
        </h3>
        <p>
          In <strong>1811</strong>, French chemist <strong>Bernard Courtois</strong> added sulphuric
          acid to seaweed ash and noticed unexpected clouds of violet vapour that cooled into dark,
          shiny crystals. Chemist Joseph Louis Gay-Lussac later named the new element{' '}
          <em>iodine</em>, from the Greek word <em>iodes</em>, meaning violet-coloured.
        </p>

        <h3 className="sub-heading">Why does our body need iodine?</h3>
        <p>
          The <strong>thyroid gland</strong> in the neck uses iodine to make two vital hormones,{' '}
          <strong>T3</strong> and <strong>T4</strong>, which guide metabolism, growth and brain
          development. Without enough iodine, the thyroid can enlarge (<em>goitre</em>)&mdash;which
          is why countries including India promote <strong>iodised salt</strong>.
        </p>

        <h3 className="sub-heading">Photography &amp; medicine</h3>
        <p style={{ marginBottom: 0 }}>
          Iodine vapour once created light-sensitive silver iodide plates in early daguerreotype
          photography. Today, povidone-iodine serves as a gentle antiseptic, while radioactive
          iodine-131 helps treat thyroid conditions.
        </p>
      </BookPage>

      <BookPage variant="encyclopaedia" runningTitle="Encyclopaedia Detour · Iodine">
        <StoryFigure
          src="/images/ch01/12-iodine-history-thyroid.png"
          caption="From Bernard Courtois's 1811 violet seaweed vapour to iodised salt and thyroid hormones (T3 & T4)"
          filepath="public/images/ch01/12-iodine-history-thyroid.png"
          onZoom={onOpenLightbox}
        />

        <p style={{ marginTop: '0.65rem', marginBottom: 0 }}>
          Bodhi closed the encyclopaedia and glanced at the blue-black plate.
          <br />
          &ldquo;And we found all of that because we wanted to make custard!&rdquo;
          <br />
          Amma laughed. &ldquo;Sometimes the most interesting discoveries begin with something very
          ordinary.&rdquo;
        </p>
      </BookPage>

      {/* ====================================================================
          SPREAD 13 — BODHI'S OBSERVATION NOTEBOOK
          ==================================================================== */}
      <BookPage variant="notebook" runningTitle="Bodhi's Observation Notebook">
        <span className="pill pill-sage">Field Notes</span>
        <h2 className="notebook-heading">Bodhi&apos;s Observation Notebook</h2>

        <h3 className="notebook-sub">What I noticed</h3>
        <ul>
          <li>Cornflour mixed more easily with cold milk than with hot milk.</li>
          <li>The mixture became thicker as it heated.</li>
          <li>The custard became firmer as it cooled.</li>
          <li>Adding more cornflour made the custard thicker.</li>
          <li>Iodine turned the cornflour mixture and cooked potato blue-black.</li>
        </ul>

        <h3 className="notebook-sub">What I learnt</h3>
        <p style={{ marginBottom: 0 }}>
          Starch is made of many glucose units joined together. Heating starch in water causes{' '}
          <strong>gelatinisation</strong>, making the mixture thicker, and cooling causes{' '}
          <strong>retrogradation</strong>, making it firmer. Iodine is element 53&mdash;it detects
          starch and even changes colour in different liquids.
        </p>
      </BookPage>

      <BookPage variant="notebook" runningTitle="Bodhi's Observation Notebook">
        <h3 className="notebook-sub" style={{ marginTop: '0.25rem' }}>
          Things I still wonder about
        </h3>
        <ul>
          <li>Does rice starch behave like corn starch?</li>
          <li>Why does refrigerated rice become firmer?</li>
          <li>What happens to starch when we eat it?</li>
          <li>Can we make custard using potato starch or tapioca starch instead?</li>
        </ul>

        <p className="notebook-closing">
          Bodhi shut his notebook. The ice cream craving had not entirely disappeared. But now he
          had a few more things to investigate before the next kitchen experiment.
        </p>

        <div className="teaser-card" style={{ marginTop: 'auto' }}>
          <span className="pill pill-sage">Next Mystery</span>
          <p>
            Ready for Chapter 2? A handful of garden flowers is about to reveal the colourful
            secrets of acids and bases!
          </p>
          <button
            type="button"
            className="primary-btn"
            onClick={() => onSelectChapter('002-colour-changing-tea')}
          >
            Jump to Chapter 2 &rarr;
          </button>
        </div>
      </BookPage>

      {/* ====================================================================
          SPREAD 14 — THE KITCHEN LAB (SAFETY FIRST & RECIPE)
          ==================================================================== */}
      <BookPage variant="kitchen" isKitchenLabStart runningTitle="The Kitchen Lab · Safety">
        <span className="pill pill-kitchen">The Kitchen Lab</span>
        <div className="safety-box">
          <h3>1. Before You Begin (Safety First!)</h3>

          <h4>Set up your kitchen</h4>
          <ul>
            <li>Wash your hands and clean the work surface.</li>
            <li>Keep measured ingredients ready before switching on the stove.</li>
            <li>Use separate plates and utensils for non-edible science tests.</li>
          </ul>

          <h4>Working safely</h4>
          <ul>
            <li>An adult should handle the stove, hot milk and saucepan.</li>
            <li>Keep saucepan handles turned away from the edge of the counter.</li>
            <li>Never leave a heated saucepan unattended or taste Betadine samples.</li>
            <li>
              Check for iodine allergies, avoid eye/skin contact, and wash hands and test plates
              thoroughly with soap afterwards. <em>(Parent tip: iodine stains&mdash;place a steel
              tray or newspaper underneath!)</em>
            </li>
          </ul>

          <h4>Storing the custard</h4>
          <ul>
            <li>Refrigerate promptly at 4&deg;C or below in a clean, covered container.</li>
            <li>Do not leave custard out for over 2 hours (1 hour if above 32&deg;C).</li>
          </ul>
          <p style={{ marginBottom: 0, fontSize: '0.92rem' }}>
            <strong>Why?</strong> Warm milk custard supports fast bacterial growth; refrigeration
            slows it down.
          </p>
        </div>
      </BookPage>

      <BookPage variant="kitchen" runningTitle="The Kitchen Lab · Fruit Custard">
        <div className="kitchen-header-row">
          <div>
            <h2 style={{ marginBottom: '0.2rem', fontSize: '1.45rem' }}>2. Fruit Custard</h2>
            <span className="recipe-meta" style={{ marginBottom: 0 }}>
              Makes: ~6 servings &middot; Contains milk (dairy)
            </span>
          </div>
          <PrintKitchenButton />
        </div>

        <h3 className="sub-heading" style={{ marginTop: '0.5rem' }}>
          Ingredients
        </h3>
        <ul>
          <li>1 litre milk &middot; 5 tablespoons cornflour (corn starch)</li>
          <li>&frac34; cup sugar &middot; 2 teaspoons vanilla essence</li>
          <li>A few strands of saffron (optional)</li>
          <li>Chopped seasonal fruits (banana, apple, grapes, pomegranate)</li>
        </ul>

        <h3 className="sub-heading">Method</h3>
        <ol style={{ marginBottom: 0 }}>
          <li>Set aside a little cold milk and mix the cornflour into a smooth, lump-free slurry.</li>
          <li>Have an adult heat the remaining milk with sugar and saffron.</li>
          <li>Slowly pour in the cornflour slurry while stirring continuously.</li>
          <li>Cook gently until the custard thickens and coats the back of a spoon.</li>
          <li>Switch off the heat, stir in vanilla essence, cool and refrigerate covered.</li>
          <li>Fold in fresh chopped fruits just before serving.</li>
        </ol>
      </BookPage>

      {/* ====================================================================
          SPREAD 15 — THE KITCHEN LAB (MEASUREMENT MATHS)
          ==================================================================== */}
      <BookPage variant="kitchen" runningTitle="The Kitchen Lab · Measurement Maths">
        <span className="pill">Kitchen Maths</span>
        <h2 style={{ fontSize: '1.45rem', marginBottom: '0.75rem' }}>
          3. A Little Measurement Maths
        </h2>

        <ul>
          <li>1 litre = 1,000 ml</li>
          <li>1 standard measuring cup = 250 ml</li>
          <li>&frac34; cup = 187.5 ml</li>
          <li>1 tablespoon = 15 ml</li>
          <li>5 tablespoons = 75 ml</li>
        </ul>

        <p>
          <em>
            Note: Standard measuring cups and spoons are different from ordinary household cups and
            spoons.
          </em>
        </p>

        <div className="puzzle-box">
          Quick kitchen puzzle: If &frac12; cup is 125 ml and &frac14; cup is 62.5 ml, can you see
          why &frac34; cup is 187.5 ml?
        </div>

        <div style={{ marginTop: 'auto', paddingTop: '1.25rem', textAlign: 'center' }}>
          <button
            type="button"
            className="primary-btn"
            onClick={() => onSelectChapter('002-colour-changing-tea')}
          >
            Continue to Chapter 2: The Colour-Changing Tea &rarr;
          </button>
        </div>
      </BookPage>

      <BookPage variant="kitchen" runningTitle="The Kitchen Lab · Measurement Maths">
        <StoryFigure
          src="/images/ch01/10-measurement-maths.png"
          caption="A little measurement maths: litres, cups, tablespoons and teaspoons"
          filepath="public/images/ch01/10-measurement-maths.png"
          onZoom={onOpenLightbox}
        />
      </BookPage>
    </BookReader>
  );
}
