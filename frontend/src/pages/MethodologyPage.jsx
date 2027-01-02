import BisItems from '@/components/BisItems';
import Footer from '@/components/static/Footer';
import '@/styles/methodology.css';

export default function MethodologyPage() {
  return (
    <>
      <main className="methodology">
        <article aria-labelledby="methodology-title">
          <h1 id="methodology-title">Gear progression methodology</h1>
          <p>
            The chart aims to find the fastest route from BRUHSailer to all of the
            best-in-slot (BIS) items selected for this chart. It assumes perfectly
            average luck throughout.
          </p>
          <p>
            A milestone is an item or unlock on that route. Here is how we choose
            which milestones belong and the order in which to get them.
          </p>

          <section aria-labelledby="milestone-selection">
            <h2 id="milestone-selection">Every milestone belongs to one of three categories</h2>
            <ul>
              <li>
                <strong>BRUHSailer: the starting route.</strong> These milestones
                are included because they appear in the BRUHSailer guide. They
                form the beginning of the chart, in a fixed order. Examples
                include the amulet of strength, Iban’s Blast, and Bow of Faerdhinen.
              </li>
              <li>
                <strong>BIS: the goals.</strong> These are best-in-slot items we
                consider important enough to include. That selection is a
                subjective choice: the chart does not aim to collect every
                best-in-slot item in the game. Every selected BIS milestone must
                be reached.
              </li>
              <li>
                <strong>Bridge: the time-saving steps between them.</strong> These
                milestones help you get from BRUHSailer to the selected BIS items.
                They belong only if including them makes the route to all of
                those BIS items as fast as possible, counting the time spent
                getting the bridge upgrades themselves.
              </li>
            </ul>
            <p>
              BRUHSailer sets the start, BIS sets the destination, and bridge
              upgrades earn their place by shortening the journey.
            </p>
          </section>

          <section aria-labelledby="bis-items-title">
            <h2 id="bis-items-title">BIS goals</h2>
            <p>
              The equipment and prayers below make up make up the set of gear that is both BIS and sufficiently relevant.
              Relevancy is ultimately an arbitrary judgement, but here it means a combination of broad and impactful bis.
              An example of bis equipment excluded is the inquisitor armor by merit of being a long grind and a niche and marginal bis.
              Torva also dominates oathplate in stab and crush, but not sufficiently so to make up for oathplate (usually) beating Oathplate, thus its excluded too.
            </p>
            <BisItems />
          </section>

          <section aria-labelledby="optional-upgrades">
            <h2 id="optional-upgrades">When is a bridge upgrade worth getting?</h2>
            <p>
              Being better than your current gear is not enough. A bridge upgrade
              has to save more time on the remaining route than it takes to get.
            </p>
            <p>
              For example, imagine an upgrade takes 20 hours to obtain and saves
              30 hours across the remaining grinds for your BIS items. Getting it
              makes the whole journey 10 hours shorter, so it is worth including.
              If it saves only 15 hours, it adds 5 hours to the journey and should
              be skipped.
            </p>
            <p>
              We compare the whole route, including other possible bridge
              upgrades. An upgrade can save time on one route and still be left
              out if another route gets you to all the BIS goals sooner.
            </p>
          </section>

          <section aria-labelledby="optimization-objective">
            <h2 id="optimization-objective">The fastest route to all BIS goals</h2>
            <p>
              After the fixed BRUHSailer sequence, milestones are ordered to
              minimize the total time to all selected BIS items. The quickest
              next upgrade is not always the best first step.
            </p>
            <p>
              For example, imagine a weapon takes 40 hours and armour takes 30.
              Getting the weapon first cuts the armour grind to 20 hours. That
              means finishing both in 60 hours instead of 70.
            </p>
          </section>

          <section aria-labelledby="acquisition-time">
            <h2 id="acquisition-time">Every time estimate assumes perfectly average luck</h2>
            <p>
              We budget the average number of kills or completions, using the
              best setup available at that point in the route. For example, a
              1-in-100 drop at 20 kills per hour is budgeted at 5 hours.
            </p>
          </section>
        </article>
      </main>
      <Footer showViewCount={false} />
    </>
  );
}
