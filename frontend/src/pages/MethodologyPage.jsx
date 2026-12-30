import Footer from '@/components/static/Footer';
import '@/styles/methodology.css';
import katex from 'katex';
import 'katex/dist/katex.min.css';

function MathExpression({ children, display = false }) {
  const Tag = display ? 'div' : 'span';
  return (
    <Tag
      className={display ? 'methodology-equation' : undefined}
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(children, {
          displayMode: display,
          output: 'htmlAndMathml',
          throwOnError: true,
          trust: false,
        }),
      }}
    />
  );
}

export default function MethodologyPage() {
  return (
    <>
      <main className="methodology">
        <article aria-labelledby="methodology-title">
            <h1 id="methodology-title">Gear progression methodology</h1>
            <p>
              The Ironman Gear Progression Chart aims to minimize the expected time
              required to obtain a selection of important endgame upgrades.
            </p>
            <p>
              This page defines what constitutes an improvement to progression
              efficiency and makes the underlying assumptions explicit. The
              formulation is intended to guide the development of the chart,
              rather than exhaustively account for every design decision.
            </p>

          <section aria-labelledby="milestone-selection">
            <h2 id="milestone-selection">Milestone selection</h2>
            <p>Milestones are divided into three categories:</p>
            <ul>
              <li>
                <strong>Fixed milestones (<MathExpression>H</MathExpression>):</strong>{' '}
                Selected milestones from BRUHSailer, forming the fixed starting
                sequence of the chart.
              </li>
              <li>
                <strong>Mandatory milestones (<MathExpression>B</MathExpression>):</strong>{' '}
                Selected best-in-slot equipment and other important endgame upgrades.
              </li>
              <li>
                <strong>Candidate milestones (<MathExpression>C</MathExpression>):</strong>{' '}
                Optional upgrades whose inclusion depends on their contribution to
                progression efficiency.
              </li>
            </ul>
            <p>The complete set of milestones is</p>
            <MathExpression display>{String.raw`x(S) = H \cup B \cup S, \qquad S \subseteq C.`}</MathExpression>
          </section>

          <section aria-labelledby="acquisition-time">
            <h2 id="acquisition-time">Expected acquisition time</h2>
            <p>
              The expected time to obtain a milestone is the expected number of
              content completions required, divided by the expected completions per hour:
            </p>
            <MathExpression display>{String.raw`t_i = \frac{\alpha_i}{\tau_i}.`}</MathExpression>
            <p>
              Completion rates are estimated using the best available setup from
              previously acquired milestones. Consequently, the order in which
              milestones are obtained affects the total progression time.
            </p>
          </section>

          <section aria-labelledby="optimization-objective">
            <h2 id="optimization-objective">Optimization objective</h2>
            <p>
              Let <MathExpression>{String.raw`\sigma`}</MathExpression> denote an
              ordered sequence of milestones. The total expected acquisition time
              beyond the fixed BRUHSailer sequence is
            </p>
            <MathExpression display>{String.raw`T(\sigma) = \sum_{i=|H|+1}^{N} t_i.`}</MathExpression>
            <p>The objective is to find the sequence that minimizes this time:</p>
            <MathExpression display>{String.raw`\sigma^* = \arg\min_{\sigma \in \Omega} T(\sigma),`}</MathExpression>
            <p>
              where <MathExpression>{String.raw`\Omega`}</MathExpression> contains
              all possible selections and orderings of milestones that preserve the
              fixed starting sequence and include all mandatory milestones.
            </p>
          </section>

          <section aria-labelledby="optional-upgrades">
            <h2 id="optional-upgrades">Optional upgrades</h2>
            <p>
              An optional upgrade is worth including if it saves more time in
              subsequent grinds than it takes to obtain.
            </p>
            <p>
              For example, an upgrade that takes 20 hours to acquire but saves 30
              hours across subsequent grinds reduces total progression time by 10 hours.
            </p>
          </section>
        </article>
      </main>
      <Footer showViewCount={false} />
    </>
  );
}
