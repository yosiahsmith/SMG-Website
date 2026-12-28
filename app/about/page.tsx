import type { Metadata } from 'next';
import { CallActions, FinalBand, PageHero } from '../../components/marketing';

import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description: 'Solomon Media Group, based in Wichita, Kansas, builds Sarah, an AI receptionist for local businesses, and lead acquisition on monthly retainers.',
  path: '/about',
});

export default function About() {
  return (
    <main className="page">
      <div className="shell">
        <PageHero
          eyebrow="About"
          title={<>A small company for the <em>front door</em> of a local business.</>}
          lead="Solomon Media Group helps local businesses answer the calls they miss and, when they need it, bring in more of the right ones. The work is Sarah, an AI receptionist, and lead acquisition. Both are monthly retainers."
        >
          <CallActions />
        </PageHero>

        <section className="split" aria-labelledby="company">
          <div>
            <p className="eyebrow">The company</p>
            <h2 id="company">Small by design. Based in Wichita.</h2>
          </div>
          <div className="stack">
            <p>SMG is a solo-founder company led by Yosiah Smith in Wichita, Kansas. This is the first year the company is pushing toward real revenue, and the focus is narrow on purpose.</p>
            <p>The offerings are Lead Acquisition and Sarah. The technology only matters if it answers a phone, qualifies a caller, or books the next step.</p>
          </div>
        </section>

        <section className="section" aria-labelledby="view">
          <div className="section-head">
            <div>
              <p className="eyebrow">Point of view</p>
              <h2 id="view">Do not confuse activity with a booked job.</h2>
            </div>
            <p>A campaign can be busy, and a dashboard can look impressive, without producing a customer. We care about the distance between that activity and a real opportunity.</p>
          </div>
          <ul className="include-grid">
            <li><h3>Commercial</h3><p>The economics of the offer have to make sense for the business behind it.</p></li>
            <li><h3>Connected</h3><p>Acquisition, qualification, booking, and the way the phone is answered should not live in separate boxes.</p></li>
            <li><h3>Practical</h3><p>Build what the business can actually run today, then make it stronger.</p></li>
            <li><h3>Measurable</h3><p>Look at qualified opportunities, not vanity numbers.</p></li>
          </ul>
        </section>
      </div>
      <FinalBand title="If the front door is the problem, start with a call." />
    </main>
  );
}
