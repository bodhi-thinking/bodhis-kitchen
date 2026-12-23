import type { ChapterComponentProps } from '../types/book';
import { StoryFigure } from '../components/StoryFigure';
import { EncyclopaediaSpread } from '../components/EncyclopaediaSpread';
import { ObservationNotebook } from '../components/ObservationNotebook';
import { KitchenLab } from '../components/KitchenLab';

/**
 * 001 — Chapter 1: The Custard Mystery
 * Structured in the repeatable 5-part Bodhi's Kitchen architecture:
 *   1. Story (Sections 1–6)
 *   2. Encyclopaedia Spread (Optional Iodine Deep-Dive)
 *   3. Closing Beat (Bodhi's Observation Notebook)
 *   4. The Kitchen Lab (Safety First -> Recipe -> Measurement Maths)
 *   5. Next Mystery Teaser
 */
export function CustardMysteryChapter({ onOpenLightbox }: ChapterComponentProps) {
  return (
    <article className="chapter-article" aria-labelledby="ch1-title">
      <header className="chapter-header">
        <span className="pill">Chapter 1</span>
        <h1 className="chapter-title" id="ch1-title">
          The Custard Mystery
        </h1>
        <p className="chapter-subtitle">Why does milk turn into custard?</p>
      </header>

      <div className="cook-along-banner">
        <span>
          Want to cook along? Jump to the Kitchen Lab below first for safety rules and ingredients.
        </span>
        <a href="#kitchen-lab">Go to Kitchen Lab &darr;</a>
      </div>

      {/* ====================================================================
          PART 1 — THE STORY (SECTIONS 1 TO 6)
          ==================================================================== */}
      <section className="story-section">
        <h2 className="section-heading">
          <span className="section-num">1</span>
          <span>A craving and a little white powder</span>
        </h2>

        <p>
          It was a warm afternoon, and Bodhi was having one of those very serious cravings.
          <br />
          Ice cream! A nice, big scoop of something cold, creamy and delicious.
          <br />
          He went straight to Amma.
        </p>

        <p>
          Amma was at her desk, busy with her research work.
          <br />
          "Amma, can we make ice cream at home?"
        </p>

        <p>
          Amma looked up from her laptop.
          <br />
          "Ice cream? Now? I thought you were going to help me finish some work today!"
        </p>

        <p>
          Bodhi grinned. "But homemade ice cream would be much better, wouldn't it? We could make it
          with fresh fruit and milk."
          <br />
          "Of course, chef! And I suppose you'll be doing all the preparation and cleaning up too?"
          <br />
          Bodhi loved the first two boxes. The third one made him pause.
        </p>

        <StoryFigure
          src="/images/ch01/01-chefs-deal.png"
          caption="The Ice Cream Chef's Deal"
          filepath="public/images/ch01/01-chefs-deal.png"
          onZoom={onOpenLightbox}
        />

        <p>
          Amma laughed. "How about we start with something simpler? We have milk, cornflour, sugar
          and some fruit. We could make fruit custard."
          <br />
          Bodhi agreed. It wasn't quite ice cream, but it was a reasonable beginning.
        </p>

        <div className="scene-break" aria-hidden="true">
          &bull; &bull; &bull;
        </div>

        <p>
          They gathered the ingredients and placed them on the kitchen counter.
          <br />
          Amma asked Bodhi to measure the milk.
          <br />
          "One litre," she said, handing him the measuring jug.
          <br />
          Bodhi looked at the markings.
          <br />
          "That's four cups, isn't it?"
          <br />
          "Four standard measuring cups, yes. Each cup holds 250 millilitres."
        </p>

        <StoryFigure
          src="/images/ch01/02-measuring-milk.png"
          caption="Bodhi measures one litre of milk"
          filepath="public/images/ch01/02-measuring-milk.png"
          onZoom={onOpenLightbox}
        />

        <p>He poured the milk carefully, watching the level rise.</p>

        <p>
          Next came the cornflour.
          <br />
          "Five tablespoons," Amma said.
          <br />
          Bodhi picked up a tablespoon.
          <br />
          "How much do you think five tablespoons would be?"
          <br />
          "Seventy-five millilitres?"
          <br />
          "Good! A tablespoon holds about 15 millilitres. Let's measure and see."
        </p>

        <p>
          He carefully added the cornflour to the bowl.
          <br />
          Amma handed him a little cold milk for mixing.
          <br />
          "How much do you think we need to make a smooth paste?"
          <br />
          Bodhi poured a little, stirred, and added some more until the mixture became smooth.
        </p>

        <p>
          "Does it matter if I add a little more?"
          <br />
          "For the slurry, we have some flexibility. But the amount of cornflour matters because it
          affects how thick the custard becomes."
        </p>

        <p>
          "Why are we mixing it separately?" Bodhi asked.
          <br />
          "Let's see what happens when we add it to the hot milk," Amma replied.
        </p>

        <p>
          Amma warmed the remaining milk with sugar on the stove, keeping the saucepan handle safely
          turned away from the edge. Then she slowly poured in the cornflour mixture, stirring
          gently while Bodhi watched from beside her.
          <br />
          For a while, nothing much seemed to happen.
          <br />
          Then, gradually, the milk began to change.
          <br />
          It was no longer as runny as before. It started coating the back of the wooden spoon. Amma
          lifted the spoon so Bodhi could watch the thick mixture slide slowly back into the
          saucepan.
        </p>

        <StoryFigure
          src="/images/ch01/03-custard-thickening-safe.png"
          caption="Watching the milk turn thick enough to coat a spoon (with Amma handling the stove)"
          filepath="public/images/ch01/03-custard-thickening-safe.png"
          onZoom={onOpenLightbox}
        />

        <p>
          "Amma! What happened? It was just milk a minute ago!"
          <br />
          Amma smiled. "Good question. What do you think happened to the cornflour?"
          <br />
          "Maybe it melted?"
          <br />
          "Did it disappear?"
          <br />
          Bodhi peered into the saucepan. "I can't see it anymore."
          <br />
          "Does that mean it isn't there?"
        </p>

        <p>
          Bodhi looked at the thick custard again. He wasn't quite sure.
          <br />
          A few minutes ago, it was milk. Now it was thick enough to coat a spoon. There was no
          magic wand, no secret ingredient and certainly no complicated machine.
        </p>

        <p>Just a little white powder and some heat.</p>

        <p>
          What was happening inside that saucepan?
          <br />
          And why did a little powder make such a big difference?
        </p>

        <p>
          Bodhi had forgotten all about the ice cream for a moment. He had found something much more
          interesting to investigate.
        </p>
      </section>

      <section className="story-section">
        <h2 className="section-heading">
          <span className="section-num">2</span>
          <span>What's hiding inside that little white powder?</span>
        </h2>

        <p>
          Amma picked up the packet of cornflour.
          <br />
          "Let's start here. What do you think cornflour is made of?"
          <br />
          "Corn?" Bodhi replied.
        </p>

        <p>
          "Exactly. But the cornflour we use for custard is mostly starch extracted from maize. It's
          different from the flour we use to make makki roti."
          <br />
          Bodhi looked at the packet again.
          <br />
          "Starch? Is that what makes it thick?"
          <br />
          "Yes. And it's not found only in corn. Think about rice, potatoes, tapioca and wheat. They
          all contain starch."
          <br />
          "Why do plants have starch?"
          <br />
          "Plants make a simple sugar called glucose during photosynthesis. They use some of it for
          energy and store some as starch. It's a way of keeping energy for later."
        </p>

        <StoryFigure
          src="/images/ch01/04-photosynthesis.png"
          caption="How plants make glucose and store it as starch"
          filepath="public/images/ch01/04-photosynthesis.png"
          onZoom={onOpenLightbox}
        />

        <p>
          "So plants have their own food stores?"
          <br />
          "That's one way to think about it."
        </p>

        <h3 className="sub-heading">A closer look at starch</h3>
        <p>
          Starch is made up of many glucose units joined together. Imagine a very long necklace made
          of hundreds or thousands of tiny beads. Each bead represents one glucose unit.
          <br />
          But starch has more than one kind of chain:
        </p>

        <ul>
          <li>
            <strong>Amylose</strong> is mostly a long, unbranched chain. It can curl into a
            spiral-like shape.
          </li>
          <li>
            <strong>Amylopectin</strong> has many branches, rather like a tree with smaller branches
            growing from a main stem.
          </li>
        </ul>

        <p>
          Most ordinary maize starch contains both. The exact proportions vary, but amylopectin is
          usually the larger share.
        </p>

        <p>
          "All those tiny glucose units are joined together to make one big molecule?" Bodhi asked.
          <br />
          "Yes. That's why starch is called a polysaccharide. 'Poly' means many, and 'saccharide'
          refers to sugar."
          <br />
          Bodhi looked at the custard.
          <br />
          "So the white powder is actually made of enormous molecules?"
          <br />
          "That's right. And now comes the interesting part. What happens when those starch
          molecules meet water and heat?"
        </p>
      </section>

      <section className="story-section">
        <h2 className="section-heading">
          <span className="section-num">3</span>
          <span>What heat does to starch</span>
        </h2>

        <p>
          Before heating, starch is stored inside tiny structures called{' '}
          <strong>starch granules</strong>.
          <br />
          They are much too small to see with our eyes, but under a microscope they look like tiny
          grains. Different plants produce starch granules of different sizes and shapes.
        </p>

        <p>
          "When we mix cornflour with cold milk, the granules spread through the liquid. They don't
          dissolve in the way sugar does."
          <br />
          "Then why did the mixture become smooth?" Bodhi asked.
          <br />
          "The tiny granules are spread through the milk. They're still there, even though you can't
          see them individually."
        </p>

        <p>
          Now comes the important change.
          <br />
          At first, nothing much seems to happen because maize starch needs heat&mdash;around
          60&deg;C to 80&deg;C&mdash;before the granules begin to absorb water and swell. Their
          internal structure starts to loosen and change. Some of the amylose chains move out into
          the surrounding liquid.
          <br />
          This process is called <strong>gelatinisation</strong>.
        </p>

        <StoryFigure
          src="/images/ch01/06-gelatinisation.png"
          caption="Starch gelatinisation: from cold slurry to thick custard"
          filepath="public/images/ch01/06-gelatinisation.png"
          onZoom={onOpenLightbox}
        />

        <p>
          As the granules swell and the starch chains interact with water, the mixture becomes
          thicker. It becomes harder for the liquid to flow.
          <br />
          That's why the milk gradually turns into custard.
        </p>

        <p>
          "Does the starch melt?" Bodhi asked.
          <br />
          "Not quite. It absorbs water and changes its structure. Some of the starch chains move out
          of the granules, and together they make the mixture thicker."
          <br />
          Bodhi looked into the saucepan again.
          <br />
          "So the powder didn't disappear. It changed the way the milk flows!"
          <br />
          "Exactly."
        </p>
      </section>

      <section className="story-section">
        <h2 className="section-heading">
          <span className="section-num">4</span>
          <span>Why does custard become thicker as it cools?</span>
        </h2>

        <p>
          The custard was ready. Amma switched off the stove and moved the saucepan aside to cool.
          <br />
          Bodhi watched it for a while.
          <br />
          "Amma, it looks even thicker now."
          <br />
          "Good observation. Starch doesn't stop changing just because we switch off the heat."
        </p>

        <p>
          As the custard cools, some of the starch chains begin to come closer together and
          reassociate. This process is called <strong>retrogradation</strong>.
          <br />
          It can make the custard firmer. The changes continue during cooling and storage, although
          the extent depends on the starch, the amount of water and the other ingredients.
        </p>

        <StoryFigure
          src="/images/ch01/07-retrogradation.png"
          caption="Retrogradation: starch chains rearrange as custard cools"
          filepath="public/images/ch01/07-retrogradation.png"
          onZoom={onOpenLightbox}
        />

        <p>
          "You mean even after cooking, the starch is still doing something?"
          <br />
          "Yes. Food can keep changing even after we finish cooking it."
        </p>

        <p>
          This also helps explain why refrigerated rice can become firmer than freshly cooked rice.
          Some of its starch chains rearrange as the rice cools.
          <br />
          Bodhi looked at the saucepan again.
          <br />
          "That's a lot of activity for something that looks so quiet."
        </p>
      </section>

      <section className="story-section">
        <h2 className="section-heading">
          <span className="section-num">5</span>
          <span>A small kitchen investigation</span>
        </h2>

        <p>
          "Can we try something else?" Bodhi asked.
          <br />
          Amma set out two small bowls.
          <br />
          They prepared two little batches of cornflour mixture, using different amounts of
          cornflour. Amma heated them in the same way and let them cool.
          <br />
          Bodhi examined both.
          <br />
          One was noticeably thicker than the other.
        </p>

        <p>
          "More cornflour makes thicker custard!" he announced.
          <br />
          "Looks that way. But would adding twice as much cornflour make it exactly twice as thick?"
          <br />
          Bodhi thought for a moment.
          <br />
          "I don't know. We should try it!"
          <br />
          "That's a good experiment for another day."
        </p>

        <p>
          They also tried adding a little dry cornflour directly to hot milk. It formed lumps.
          <br />
          "Why did that happen?" Bodhi asked.
          <br />
          "When dry cornflour meets hot liquid, the outside of the powder can thicken quickly. That
          makes it harder for the dry powder inside to mix evenly."
          <br />
          "So mixing it with cold milk first helps?"
          <br />
          "Yes. The cold milk helps spread the starch granules before they are heated."
        </p>

        <p>
          Bodhi looked at the two bowls again.
          <br />
          "There's quite a lot happening in that little bowl!"
          <br />
          Amma smiled. "There is. And here's something else we can investigate. How can we find out
          whether a food contains starch?"
          <br />
          Bodhi looked curious.
          <br />
          "How?"
          <br />
          "Let's try a simple colour test."
        </p>
      </section>

      <section className="story-section">
        <h2 className="section-heading">
          <span className="section-num">6</span>
          <span>One more way to find starch</span>
        </h2>

        <p>
          Amma brought out a bottle of povidone-iodine antiseptic solution&mdash;or, if you only
          have Betadine ointment at home, a little of the brown ointment stirred well in warm water
          to make a diluted preparation.
          <br />
          "What's that for?" Bodhi asked.
          <br />
          "It contains povidone-iodine. The iodine in it can interact with starch and produce an
          interesting colour change. Remember, these test plates are strictly for science&mdash;never
          for tasting!"
        </p>

        <p>
          Amma placed a little of their cornflour mixture on a separate clean plate and added a few
          drops of the diluted preparation.
          <br />
          For a moment, nothing happened.
          <br />
          Then the pale mixture turned a deep blue-black.
          <br />
          Bodhi leaned closer.
          <br />
          "That's quite a change!"
        </p>

        <StoryFigure
          src="/images/ch01/08-starch-test.png"
          caption="Bodhi's blue-black starch test"
          filepath="public/images/ch01/08-starch-test.png"
          onZoom={onOpenLightbox}
        />

        <p>
          "Iodine can interact with starch and produce this dark blue-black colour. It's a useful
          clue that starch is present."
          <br />
          They tried the test with a little cooked potato too.
          <br />
          It turned dark as well.
          <br />
          Bodhi looked from one plate to the other.
          <br />
          "So cornflour and potato both have starch?"
          <br />
          "Exactly! And there are plenty of other foods we can investigate."
          <br />
          Bodhi looked at the two plates again.
          "So starch is in potatoes too!"
          <br />
          "Yes. And in rice, wheat and many other foods. We have plenty more to investigate!"
          <br />
          Bodhi grinned. His ice cream plan had turned into something much more interesting. The custard was waiting in the refrigerator, but his list of questions was growing.
        </p>
      </section>

      {/* ====================================================================
          PART 2 — THE KITCHEN LAB (SAFETY -> RECIPE -> MEASUREMENT MATHS)
          ==================================================================== */}
      <KitchenLab>
        <div className="safety-box">
          <h3>1. Before You Begin (Safety First!)</h3>

          <h4>Set up your kitchen</h4>
          <ul>
            <li>Wash your hands and clean the work surface.</li>
            <li>Use clean, dry bowls, spoons, measuring cups and a saucepan.</li>
            <li>Keep the ingredients measured and ready before switching on the stove.</li>
            <li>Use separate plates and utensils for experiments that are not part of the recipe.</li>
          </ul>

          <h4>Working safely</h4>
          <ul>
            <li>An adult should handle the stove, hot milk and saucepan.</li>
            <li>Keep saucepan handles turned away from the edge of the counter.</li>
            <li>Stir carefully to avoid splashing hot milk.</li>
            <li>Never leave a heated saucepan unattended.</li>
            <li>Do not taste experimental samples or mixtures containing Betadine.</li>
          </ul>

          <h4>Storing the custard</h4>
          <ul>
            <li>Transfer the custard to a clean, covered container.</li>
            <li>Refrigerate promptly, keeping the refrigerator at 4&deg;C or below.</li>
            <li>Do not leave milk-based custard at room temperature for more than 2 hours.</li>
            <li>If the surrounding temperature is above 32&deg;C, refrigerate within 1 hour.</li>
            <li>Keep it refrigerated until serving.</li>
          </ul>

          <h4>Why does this matter?</h4>
          <p style={{ marginBottom: 0 }}>
            Milk-based custard contains moisture and nutrients that can support bacterial growth.
            Warm conditions allow bacteria to multiply more quickly. Refrigeration slows their
            growth, but does not kill all bacteria. Clean preparation, safe cooking and proper
            storage are all part of a successful kitchen experiment.
          </p>
        </div>

        <div className="recipe-block">
          <h3>2. Fruit Custard</h3>
          <span className="recipe-meta">Makes: Approximately 6 servings</span>

          <h4 className="sub-heading" style={{ marginTop: '0.5rem' }}>
            Ingredients
          </h4>
          <ul>
            <li>1 litre milk</li>
            <li>5 tablespoons cornflour (corn starch)</li>
            <li>&frac34; cup sugar</li>
            <li>2 teaspoons vanilla essence</li>
            <li>A few strands of saffron (optional)</li>
            <li>Seasonal fruits such as banana, apple, grapes and pomegranate</li>
          </ul>

          <h4 className="sub-heading">Method</h4>
          <ol>
            <li>Set aside a little cold milk from the litre.</li>
            <li>Mix the cornflour with this cold milk until you get a smooth, lump-free mixture.</li>
            <li>Heat the remaining milk in a saucepan with the sugar and saffron.</li>
            <li>Slowly pour in the cornflour mixture, stirring continuously.</li>
            <li>Cook gently, stirring, until the custard thickens and coats the back of a spoon.</li>
            <li>Switch off the heat and stir in the vanilla essence.</li>
            <li>Allow the custard to cool, then refrigerate it in a covered container.</li>
            <li>Add chopped fruits just before serving.</li>
          </ol>
        </div>

        <div>
          <h3>3. A Little Measurement Maths</h3>

          <StoryFigure
            src="/images/ch01/10-measurement-maths.png"
            caption="A little measurement maths"
            filepath="public/images/ch01/10-measurement-maths.png"
            onZoom={onOpenLightbox}
          />

          <ul>
            <li>1 litre = 1,000 ml</li>
            <li>1 standard measuring cup = 250 ml</li>
            <li>&frac34; cup = 187.5 ml</li>
            <li>1 tablespoon = 15 ml</li>
            <li>5 tablespoons = 75 ml</li>
          </ul>

          <p>
            <em>
              Note: Standard measuring cups and spoons are different from ordinary household cups
              and spoons.
            </em>
          </p>

          <div className="puzzle-box">
            Quick kitchen puzzle: If &frac12; cup is 125 ml and &frac14; cup is 62.5 ml, can you see
            why &frac34; cup is 187.5 ml?
          </div>
        </div>
      </KitchenLab>


      {/* ====================================================================
          PART 3 — ENCYCLOPAEDIA SPREAD (IODINE DETOUR)
          ==================================================================== */}
      <EncyclopaediaSpread
        title="The Curious Case of Iodine"
        note="An optional deep-dive from Bodhi's encyclopaedia of the elements"
      >
        <p>
          Bodhi was still looking at the dark blue-black mixture.
          <br />
          "Amma, what exactly is iodine? Is it the same thing as the Betadine we used?"
          <br />
          "Betadine contains iodine, but iodine itself is an element. Let's find out a little more
          about it."
          <br />
          Amma brought out Bodhi's encyclopaedia of the elements.
        </p>

        <h3 className="sub-heading">Meet element number 53</h3>
        <p>
          Iodine has the chemical symbol <strong>I</strong> and atomic number <strong>53</strong>.
          It belongs to Group 17 of the periodic table, the halogen family.
          <br />
          "Halogens? That's a new word," Bodhi said.
          <br />
          "Yes. Fluorine, chlorine, bromine and iodine are all halogens. They are quite a reactive
          family of elements."
          <br />
          Bodhi scanned the page.
          <br />
          "So iodine is an element, just like oxygen and carbon?"
          <br />
          "Exactly."
        </p>

        <h3 className="sub-heading">A solid with a colourful surprise</h3>
        <p>
          At room temperature, iodine is a solid. It forms dark grey, almost black, shiny crystals.
          <br />
          But here's something unusual.
          <br />
          When iodine is heated, it can change directly from a solid into a violet-purple vapour.
          This change is called <strong>sublimation</strong>. The vapour can cool and form solid
          iodine again.
          <br />
          "Wait! It doesn't have to become a liquid first?"
          <br />
          "That's right. Some substances can go directly from solid to gas."
          <br />
          Bodhi looked at the picture of the violet vapour.
          <br />
          "That's a rather dramatic colour for an element!"
        </p>

        <h3 className="sub-heading">Why does iodine behave differently in different liquids?</h3>
        <p>
          Amma turned the page.
          <br />
          "Iodine has another interesting property. It does not dissolve equally well in every
          liquid."
        </p>

        <ul>
          <li>
            <strong>Distilled water (control):</strong> Contains no iodine and stays completely
            clear, giving us a baseline for comparison.
          </li>
          <li>
            <strong>Water:</strong> Iodine dissolves only sparingly, producing a faint yellow-brown
            colour.
          </li>
          <li>
            <strong>Ethanol (alcohol):</strong> Iodine dissolves much more readily, producing a rich
            brown solution.
          </li>
          <li>
            <strong>Potassium iodide (KI) in water:</strong> Adding potassium iodide helps iodine
            dissolve well in water, producing a deep orange-brown solution.
          </li>
          <li>
            <strong>Hexane:</strong> Iodine dissolves in this non-polar solvent and produces a
            violet-purple solution.
          </li>
        </ul>

        <StoryFigure
          src="/images/ch01/09-iodine-liquids.png"
          caption="Iodine changes colour depending on the liquid"
          filepath="public/images/ch01/09-iodine-liquids.png"
          onZoom={onOpenLightbox}
        />

        <p>
          "Hang on. The same iodine can look brown in one liquid and purple in another?"
          <br />
          "Yes! The molecules of iodine behave differently in different liquids. The way they
          interact with the surrounding liquid affects the colours we see."
          <br />
          Bodhi looked at the different samples again.
          <br />
          "So the liquid makes a difference to both how much iodine dissolves and what colour we
          see!"
          <br />
          "Exactly!"
        </p>

        <h3 className="sub-heading">Iodine and starch: the blue-black mystery</h3>
        <p>
          Now Amma returned to the experiment they had just performed.
          <br />
          "Remember the blue-black colour we saw?"
          <br />
          Bodhi nodded.
          <br />
          The iodine-containing species interact with the helical structure formed by amylose, one
          of the components of starch. This produces the characteristic deep blue-black colour.
          <br />
          This reaction is widely used as a test for starch. It is also used in some chemistry
          experiments, including redox titrations, where iodine helps chemists determine how much of
          another substance is present.
          <br />
          "So iodine has a way of helping us find starch?"
          <br />
          "Yes. And that's why our little colour-changing experiment was useful."
        </p>

        <h3 className="sub-heading">How was iodine discovered?</h3>
        <p>
          Bodhi turned another page.
          <br />
          "Who discovered it?"
          <br />
          "Iodine was discovered in 1811 by a French chemist called Bernard Courtois."
          <br />
          Courtois was working with seaweed ash, which was used in the manufacture of certain
          chemicals. During his work, he added sulphuric acid to the material and noticed unusual
          violet vapours. When the vapours cooled, dark, shiny crystals appeared.
          <br />
          Other chemists investigated the new substance, and Joseph Louis Gay-Lussac later gave it
          the name iodine, from the Greek word <em>iodes</em>, meaning violet-coloured.
          <br />
          "Imagine discovering a new element because something unexpectedly turned purple!"
          <br />
          Bodhi returned to the picture of the violet vapour.
          <br />
          "That must have been quite a surprise."
        </p>

        <h3 className="sub-heading">Why does our body need iodine?</h3>
        <p>
          Iodine isn't just interesting in a chemistry laboratory. Our bodies need it too.
          <br />
          The thyroid gland, located in the neck, uses iodine to make two important hormones:{' '}
          <strong>T3</strong> and <strong>T4</strong>. These hormones help regulate metabolism and
          support growth and development.
          <br />
          If the body does not get enough iodine, the thyroid gland can enlarge, causing a condition
          called <strong>goitre</strong>. Severe iodine deficiency can also affect brain
          development, particularly in babies and young children. This is why many countries,
          including India, promote the use of iodised salt.
          <br />
          "So even something we study in the periodic table is important for our bodies?"
          <br />
          "Absolutely. Chemistry doesn't stop at the kitchen or the laboratory."
        </p>

        <h3 className="sub-heading">Iodine has quite a history!</h3>
        <p>
          Iodine has also been used in photography, medicine and industry.
          <br />
          In early photography, iodine vapour was used to form a light-sensitive layer of silver
          iodide on silver plates. This was an important part of the daguerreotype photographic
          process.
          <br />
          Today, iodine compounds have many applications. Povidone-iodine is used as an antiseptic,
          while radioactive iodine-131 is used in certain medical treatments involving the thyroid.
        </p>

        <p>
          Bodhi closed the encyclopaedia.
          <br />
          "So iodine is a solid, can turn into violet vapour, changes colour in different liquids,
          helps us find starch and is needed by our thyroid!"
          <br />
          Amma smiled.
          <br />
          "That's quite a list for one element, isn't it?"
          <br />
          Bodhi glanced at the blue-black plate.
          <br />
          "And we found it because we wanted to make custard!"
          <br />
          Amma laughed. "Sometimes the most interesting discoveries begin with something very
          ordinary."
        </p>
      </EncyclopaediaSpread>

      {/* ====================================================================
          PART 4 - BODHI'S OBSERVATION NOTEBOOK
          ==================================================================== */}
      <ObservationNotebook>
        <h3>What I noticed</h3>
        <ul>
          <li>Cornflour mixed more easily with cold milk than with hot milk.</li>
          <li>The mixture became thicker as it heated.</li>
          <li>The custard became firmer as it cooled.</li>
          <li>Adding more cornflour made the custard thicker.</li>
          <li>Iodine turned the cornflour mixture and cooked potato blue-black.</li>
        </ul>

        <h3>What I learnt</h3>
        <p>
          Starch is made of many glucose units joined together. Heating starch in water causes{' '}
          <strong>gelatinisation</strong>, making the mixture thicker, and cooling causes{' '}
          <strong>retrogradation</strong>, making it firmer. Iodine is element 53&mdash;it helps us
          detect starch and even changes colour in different liquids.
        </p>

        <h3>Things I still wonder about</h3>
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
      </ObservationNotebook>


      {/* ====================================================================
          PART 5 — NEXT MYSTERY TEASER
          ==================================================================== */}
      <aside className="teaser-card" aria-label="Next chapter preview">
        <span className="pill pill-sage">Next in Bodhi's Kitchen</span>
        <p>
          Next in Bodhi's Kitchen &rarr; Chapter 2: Coming Soon &mdash; A handful of garden flowers
          is about to reveal the colourful secrets of acids and bases.
        </p>
      </aside>
    </article>
  );
}
