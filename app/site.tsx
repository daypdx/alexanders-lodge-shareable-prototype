import type { ReactNode } from "react";

const disclosure = "Independent website concept — not the current official website.";
const bookingUrl = "https://hotels.cloudbeds.com/reservation/GJKqRS";

type PageKey = "home" | "stay" | "grounds" | "plan" | "history" | "contact";

type PhotoProps = {
  prefix: string;
  file: string;
  alt: string;
  className?: string;
  caption?: string;
  eager?: boolean;
};

const navItems = [
  ["home", "", "Home"],
  ["stay", "stay-types/", "Stay types"],
  ["grounds", "lodge-grounds/", "Lodge & grounds"],
  ["plan", "plan-mount-rainier/", "Plan Mount Rainier"],
  ["history", "history/", "History"],
  ["contact", "availability-contact/", "Availability & contact"],
] as const;

function Photo({ prefix, file, alt, className = "", caption, eager }: PhotoProps) {
  return (
    <figure className={`photo ${className}`.trim()}>
      {/* Relative native images keep the approved files portable for the static Pages export. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${prefix}/images/${file}`}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function Header({ active, prefix }: { active: PageKey; prefix: string }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <div className="concept-bar">{disclosure}</div>
      <header className="site-header">
        <a className="wordmark" href={`${prefix}/`} aria-label="Alexander's Lodge concept home">
          <span className="tower-mark" aria-hidden="true">A</span>
          <span>Alexander&apos;s Lodge <small>at Mt. Rainier</small></span>
        </a>
        <nav aria-label="Primary navigation">
          {navItems.map(([key, path, label]) => (
            <a key={key} className={active === key ? "active" : ""} href={`${prefix}/${path}`}>
              {label}
            </a>
          ))}
        </nav>
        <a className="booking-link header-booking" href={bookingUrl} target="_blank" rel="noreferrer">
          Check availability <Arrow />
        </a>
      </header>
    </>
  );
}

function Footer({ prefix }: { prefix: string }) {
  return (
    <footer>
      <div className="footer-stamp">Independent concept / 2026</div>
      <div>
        <h2>Alexander&apos;s Lodge at Mt. Rainier</h2>
        <p>{disclosure}</p>
        <p className="rights-note">Photographs are included for this approved public customer-review prototype. No broader or production reuse.</p>
      </div>
      <div className="footer-links">
        <a href="tel:+13605692300">(360) 569-2300</a>
        <a href="mailto:info@alexanderslodge.com">info@alexanderslodge.com</a>
        <a href="https://www.google.com/maps/search/?api=1&query=37515%20State%20Route%20706%20E%2C%20Ashford%2C%20WA%2098304" target="_blank" rel="noreferrer">37515 State Route 706 E<br />Ashford, WA 98304 <Arrow /></a>
        <a href={`${prefix}/availability-contact/`}>Availability &amp; contact</a>
      </div>
    </footer>
  );
}

function Frame({ active, prefix, children }: { active: PageKey; prefix: string; children: ReactNode }) {
  return (
    <>
      <Header active={active} prefix={prefix} />
      <main id="main">{children}</main>
      <Footer prefix={prefix} />
    </>
  );
}

function SectionHead({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy ? <p>{copy}</p> : null}
    </div>
  );
}

function DecisionStrip() {
  const steps = ["Compare setting", "Note stairs / access questions", "Review current policies", "Continue to Cloudbeds"];
  return (
    <section className="decision-strip" aria-labelledby="decision-title">
      <p className="eyebrow" id="decision-title">A clear route to booking</p>
      <ol>
        {steps.map((step, index) => (
          <li key={step}><span>{String(index + 1).padStart(2, "0")}</span>{step}</li>
        ))}
      </ol>
      <a className="booking-link light" href={bookingUrl} target="_blank" rel="noreferrer">
        Check current availability on the lodge&apos;s booking system. <Arrow />
      </a>
      <small>Cloudbeds opens in a new tab. This concept does not show rates, dates, or inventory.</small>
    </section>
  );
}

function Home({ prefix }: { prefix: string }) {
  return (
    <Frame active="home" prefix={prefix}>
      <section className="hero home-hero">
        <div className="hero-copy">
          <p className="eyebrow">Ashford, Washington · Near the Nisqually / Paradise entrance</p>
          <h1>A historic lodge with more than one way to stay.</h1>
          <p className="lede">Start with the setting you want: an individual lodge room, a full-kitchen suite, or a rustic yurt in the forest. Then confirm the details that matter for your trip.</p>
          <div className="hero-actions">
            <a className="primary-action" href={`${prefix}/stay-types/`}>Choose your stay path <span aria-hidden="true">→</span></a>
            <a className="text-link" href={`${prefix}/plan-mount-rainier/`}>Plan the park side of your stay</a>
          </div>
        </div>
        <Photo prefix={prefix} file="04-tower-and-pond.jpg" alt="Historic Alexander's Lodge tower reflected beside the pond and gardens" className="hero-photo" eager />
        <aside className="arrival-board" aria-label="Arrival overview">
          <div className="board-heading"><span>Arrival board</span><strong>ALX / 1912</strong></div>
          <dl>
            <div><dt>Setting</dt><dd>Historic lodge &amp; forest grounds</dd></div>
            <div><dt>Stay paths</dt><dd>Rooms · kitchens · yurts</dd></div>
            <div><dt>Park side</dt><dd>Nisqually / Paradise</dd></div>
            <div><dt>Next step</dt><dd>Compare, confirm, Cloudbeds</dd></div>
          </dl>
        </aside>
      </section>

      <section className="stay-preview">
        <SectionHead eyebrow="Choose your stay path" title="Three settings. Different questions." copy="The current official site describes three broad ways to stay. This concept keeps the comparison useful without guessing at exact layouts, capacity, or availability." />
        <div className="preview-lanes">
          <article><span className="key-tag">01 / Lodge</span><h3>Historic lodge room</h3><p>Individual rooms with varied size, layout, and character inside the historic building.</p><a href={`${prefix}/stay-types/#lodge-rooms`}>Compare lodge rooms <span aria-hidden="true">→</span></a></article>
          <article><span className="key-tag">02 / Kitchen</span><h3>Full-kitchen suite</h3><p>Two cabin-suite stays described by the current site as having full kitchens.</p><a href={`${prefix}/stay-types/#full-kitchen`}>Compare full-kitchen stays <span aria-hidden="true">→</span></a></article>
          <article><span className="key-tag">03 / Forest</span><h3>Rustic yurt</h3><p>A distinct, rustic stay path set into the forest; exact amenities need confirmation.</p><a href={`${prefix}/stay-types/#yurts`}>Compare yurts <span aria-hidden="true">→</span></a></article>
        </div>
      </section>

      <section className="photo-chapter">
        <Photo prefix={prefix} file="12-hero-lodge-and-mountain.jpg" alt="Alexander's Lodge exterior with Mount Rainier visible beyond the property" className="chapter-wide" />
        <div className="chapter-copy">
          <p className="chapter-number">Chapter 02</p>
          <h2>Park days begin with the right side of the mountain.</h2>
          <p>The current official site positions the lodge near the Nisqually / Paradise entrance and notes that Sunrise / Crystal Mountain is on the other side. Use official park sources for current conditions.</p>
          <a className="text-link" href={`${prefix}/plan-mount-rainier/`}>Open the planning checklist <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="home-experience">
        <Photo prefix={prefix} file="22-great-room-fireplace.jpg" alt="Great room seating arranged around a stone fireplace" caption="Current-site common-space photograph" />
        <div><p className="eyebrow">The lodge experience</p><h2>Fireplace, pond, patio, trail.</h2><p>The official site currently describes a great room with fireplace, a pond, patio, on-property walking trail, complimentary Wi-Fi, and parking. Exact access and current availability should be confirmed for your stay.</p><a className="primary-action ember" href={`${prefix}/lodge-grounds/`}>Explore lodge &amp; grounds <span aria-hidden="true">→</span></a></div>
      </section>
      <DecisionStrip />
    </Frame>
  );
}

type StayLaneProps = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  current: string[];
  confirm: string[];
  prefix: string;
  photos: Array<{ file: string; alt: string }>;
  questions: string[];
};

function StayLane({ id, number, title, subtitle, current, confirm, prefix, photos, questions }: StayLaneProps) {
  return (
    <article className="stay-lane" id={id}>
      <header><span className="lane-number">{number}</span><div><p className="eyebrow">Stay path</p><h2>{title}</h2><p>{subtitle}</p></div></header>
      <div className="lane-facts">
        <div><h3>Current site says</h3><ul>{current.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div className="confirm"><h3>Confirm before booking</h3><ul>{confirm.map(item => <li key={item}>{item}</li>)}</ul></div>
      </div>
      <div className="lane-gallery">
        {photos.map(photo => <Photo key={photo.file} prefix={prefix} file={photo.file} alt={photo.alt} caption="Representative current-site photograph; exact unit not assigned." />)}
      </div>
      <details><summary>Questions to ask the lodge</summary><ul>{questions.map(item => <li key={item}>{item}</li>)}</ul></details>
    </article>
  );
}

function StayTypes({ prefix }: { prefix: string }) {
  return (
    <Frame active="stay" prefix={prefix}>
      <section className="page-intro stay-intro"><p className="eyebrow">Room atlas / 01—03</p><h1>Choose the setting.<br />Confirm the specifics.</h1><p className="lede">The rooms are not standardized, and the three stay paths differ in setting and breakfast eligibility. Treat every image as representative, not as a promise of a particular unit.</p></section>
      <div className="stay-lanes">
        <StayLane id="lodge-rooms" number="01" title="Historic lodge room" subtitle="Inside the individual historic building, where rooms vary." prefix={prefix}
          current={["The current site says lodge rooms vary in size, layout, and character.", "Rooms 1–9 are on the third floor and the current site says there is no lift.", "The current site describes grab-and-go breakfast for lodge guests."]}
          confirm={["Exact room, bed and bath arrangement, occupancy, and current availability.", "Ground-floor availability and any access needs.", "Breakfast contents, timing, dietary fit, and pet eligibility."]}
          photos={[
            { file: "03-room-dark-wood.jpg", alt: "Guest room with dark wood bed, bedside lamps, and window" },
            { file: "05-room-window-and-desk.jpg", alt: "Guest room with bed, window, desk, and wall mirror" },
            { file: "06-room-bright-double-bed.jpg", alt: "Bright guest room with bed and windows" },
            { file: "11-room-floral-bed.jpg", alt: "Guest room with floral bedding and bedside furniture" },
            { file: "16-room-two-bed-layout.jpg", alt: "Guest room with two visible beds and window" },
          ]}
          questions={["Which current room matches my party and access needs?", "Will stairs be part of my route to the room?", "What should I know about breakfast for my dates?"]} />
        <StayLane id="full-kitchen" number="02" title="Full-kitchen suite" subtitle="A larger-stay path with a kitchen; exact layouts vary." prefix={prefix}
          current={["The current homepage describes two cabin suites with full kitchens.", "The current site identifies the full-kitchen suites as excluded from grab-and-go breakfast.", "Current-site photographs show varied living and kitchen arrangements."]}
          confirm={["Exact suite assignment, bed and bath arrangement, occupancy, and access.", "Current kitchen equipment and what to bring for food planning.", "Current policies, pet eligibility, and availability."]}
          photos={[
            { file: "07-suite-loft-and-living.jpg", alt: "Larger lodging interior with stair or loft access and living area" },
            { file: "10-suite-living-room.jpg", alt: "Lodging interior with sofa, television, and separate sitting space" },
            { file: "14-full-kitchen.jpg", alt: "Full kitchen with wood cabinets, counters, sink, and appliances" },
          ]}
          questions={["Which current suite is available and what is its layout?", "What kitchen equipment is currently provided?", "Are there stairs or other access considerations?"]} />
        <StayLane id="yurts" number="03" title="Rustic yurt" subtitle="A forest-set stay path that calls for a few extra questions." prefix={prefix}
          current={["The current homepage describes unique, rustic yurts set into the forest.", "The yurt path is presented separately from lodge rooms and full-kitchen suites."]}
          confirm={["Exact sleeping, bathroom, heating, and electricity arrangements.", "Occupancy, access route, seasonality, breakfast, and pet eligibility.", "Current availability and the exact unit photographs in Cloudbeds."]}
          photos={[{ file: "18-forest-trail.jpg", alt: "Narrow wooded trail through dense green forest" }]}
          questions={["What facilities are inside the yurt versus elsewhere?", "What is the walking surface and distance from parking?", "What should I pack for the season?"]} />
      </div>
      <section className="breakfast-note">
        <div><p className="eyebrow">A useful difference</p><h2>Breakfast follows the stay type.</h2><p>The current site describes a complimentary grab-and-go basket for lodge guests and says it is not included for the two full-kitchen suites. Selections and operational details can change; confirm before arrival.</p></div>
        <Photo prefix={prefix} file="08-breakfast-basket.jpg" alt="Packaged grab-and-go breakfast basket with snacks and drinks" />
        <Photo prefix={prefix} file="09-breakfast-tray.jpg" alt="Breakfast tray with packaged food, fruit, drink, and coffee items" />
      </section>
      <DecisionStrip />
    </Frame>
  );
}

function LodgeGrounds({ prefix }: { prefix: string }) {
  return (
    <Frame active="grounds" prefix={prefix}>
      <section className="page-intro grounds-intro"><p className="eyebrow">Property atlas / outside the room</p><h1>The lodge is part of the stay.</h1><p className="lede">Common rooms, a pond, a patio, and a narrow forest trail give the property its own rhythm. Current use and access should be confirmed with the lodge.</p></section>
      <section className="editorial-grid">
        <Photo prefix={prefix} file="02-grounds-patio.jpg" alt="Wooden patio seating overlooking the green lodge grounds" className="span-7 tall" />
        <div className="editorial-note span-5"><span className="key-tag">Outside / 01</span><h2>Open air after a park day.</h2><p>The current site describes a spacious sun patio and pond as places to pause. The photographs show the setting, not a guarantee of current furniture, fire access, or seasonal conditions.</p></div>
        <Photo prefix={prefix} file="13-grounds-pond.jpg" alt="Calm pond surrounded by trees on the lodge grounds" className="span-5" />
        <Photo prefix={prefix} file="21-patio-firepit.jpg" alt="Patio seating and firepit area surrounded by lodge grounds" className="span-7" caption="Current-site photograph. Confirm firepit availability and guest use." />
      </section>
      <section className="grounds-rail">
        <div><span>Current site says</span><strong>Great room with fireplace</strong><p>A shared interior space for winding down. Exact access and availability may vary.</p></div>
        <div><span>Current site says</span><strong>Pond and patio</strong><p>Outdoor grounds are part of the property experience. Confirm seasonal conditions.</p></div>
        <div><span>Current site says</span><strong>Walking trail</strong><p>A narrow on-property forest trail is described. Do not assume accessibility or current trail condition.</p></div>
        <div><span>Current site says</span><strong>Wi-Fi and parking</strong><p>Both are currently described as complimentary; operational details remain mutable.</p></div>
      </section>
      <section className="split-chapter reverse-mobile">
        <Photo prefix={prefix} file="22-great-room-fireplace.jpg" alt="Great room seating arranged around a stone fireplace" caption="Current-site common-space photograph" />
        <div><p className="eyebrow">Inside / 02</p><h2>A parlor at the center.</h2><p>The current site describes the parlor or great room as a common space with a fireplace. This concept intentionally avoids event-capacity or guaranteed-use claims.</p></div>
      </section>
      <section className="split-chapter">
        <div><p className="eyebrow">Forest edge / 03</p><h2>A short route into the trees.</h2><p>The official site currently describes an on-property walking trail. The image shows a narrow forest path; call the lodge about surface, access, and current condition.</p></div>
        <Photo prefix={prefix} file="18-forest-trail.jpg" alt="Narrow wooded trail through dense green forest" />
      </section>
      <Photo prefix={prefix} file="01-hero-lodge-at-night.jpg" alt="Alexander's Lodge illuminated at night with the historic tower visible" className="night-banner" caption="The lodge at night · current-site photograph" />
    </Frame>
  );
}

function PlanRainier({ prefix }: { prefix: string }) {
  return (
    <Frame active="plan" prefix={prefix}>
      <section className="plan-hero">
        <div><p className="eyebrow">Nisqually / Paradise side</p><h1>Plan for the mountain you&apos;re actually visiting.</h1><p className="lede">The current official site positions Alexander&apos;s near the Nisqually / Paradise entrance and says it is not close to Sunrise / Crystal Mountain. Park conditions change; official NPS sources are the source of truth.</p></div>
        <Photo prefix={prefix} file="12-hero-lodge-and-mountain.jpg" alt="Alexander's Lodge exterior with Mount Rainier visible beyond the property" />
      </section>
      <section className="planning-board">
        <p className="eyebrow">Pre-arrival board</p>
        <h2>Four checks before you leave.</h2>
        <ol>
          <li><span>01</span><div><h3>Check current park conditions</h3><p>Roads, entry requirements, facilities, hours, and closures are time-sensitive.</p><a href="https://www.nps.gov/mora/planyourvisit/index.htm" target="_blank" rel="noreferrer">Official NPS planning <Arrow /></a></div></li>
          <li><span>02</span><div><h3>Review tire-chain guidance</h3><p>Requirements can depend on season and current conditions; read the official park FAQ.</p><a href="https://www.nps.gov/mora/planyourvisit/tire-chain-faq.htm" target="_blank" rel="noreferrer">Official NPS chain FAQ <Arrow /></a></div></li>
          <li><span>03</span><div><h3>Verify check-in details</h3><p>Operational hours and late-arrival instructions can change. Use the current policy page and reservation confirmation.</p><a href="https://alexanderslodge.com/payment-and-cancellation-policy/" target="_blank" rel="noreferrer">Current lodge policies <Arrow /></a></div></li>
          <li><span>04</span><div><h3>Confirm food plans</h3><p>Dining can be limited in a remote mountain area. Confirm breakfast eligibility and plan other meals before arrival.</p><a href={`${prefix}/stay-types/#full-kitchen`}>Compare stay types <span aria-hidden="true">→</span></a></div></li>
        </ol>
      </section>
      <section className="season-grid">
        <Photo prefix={prefix} file="15-winter-lodge-exterior.jpg" alt="Alexander's Lodge exterior and grounds in winter snow" caption="Seasonal illustration only — not current snow or road conditions." />
        <div><p className="eyebrow">Seasonal note</p><h2>A winter photograph is not a conditions report.</h2><p>Use this image for atmosphere only. For current snow, closures, tire-chain rules, and road access, check official NPS sources close to departure.</p></div>
        <Photo prefix={prefix} file="18-forest-trail.jpg" alt="Narrow wooded trail through dense green forest" caption="On-property trail photograph; confirm current access and condition." />
      </section>
    </Frame>
  );
}

function History({ prefix }: { prefix: string }) {
  return (
    <Frame active="history" prefix={prefix}>
      <section className="history-hero"><div><p className="eyebrow">Archive / the building</p><h1>Rooted in 1912.<br />Still full of character.</h1><p className="lede">The current first-party history describes a lodge built in 1912. Its tower, woodwork, and varied rooms carry the character of a building that was never meant to feel standardized.</p></div><Photo prefix={prefix} file="17-tower-interior.jpg" alt="Wood-paneled circular tower interior with windows and ceiling detail" caption="Current-site photograph of the tower interior" /></section>
      <section className="history-timeline" aria-labelledby="timeline-title">
        <div className="timeline-intro"><p className="eyebrow">Copy-safe timeline</p><h2 id="timeline-title">A few fixed points, cautiously told.</h2><p>Longer owner names, dates, registry status, and historic captions remain in the owner-confirmation queue before any public use.</p></div>
        <ol>
          <li><time>1912</time><div><h3>The lodge story begins</h3><p>The current official site describes the property as rooted in 1912.</p></div></li>
          <li><time>Mid-century</time><div><h3>A place remembered in photographs</h3><p>An archival image on the current site shows an earlier lodge exterior. Its exact date and caption should be owner-confirmed.</p></div></li>
          <li><time>Today</time><div><h3>Historic character, varied stays</h3><p>The current site presents lodge rooms, full-kitchen suites, and rustic yurts alongside common spaces and grounds.</p></div></li>
        </ol>
      </section>
      <section className="archive-pair">
        <Photo prefix={prefix} file="20-lodge-under-construction.jpg" alt="Historic image of the lodge structure under construction" caption="ARCHIVAL / current-site history image — not a current exterior condition" />
        <Photo prefix={prefix} file="19-historic-lodge-photo.jpg" alt="Historic framed photograph of the lodge building" caption="ARCHIVAL / current-site history image — exact date to be confirmed" />
      </section>
      <section className="history-close"><span className="key-tag">The through-line</span><h2>Quirks are part of the architecture—not details to hide.</h2><p>A clear site can help guests understand the building&apos;s individuality while keeping exact room fit, stairs, and access questions visible before booking.</p><a className="primary-action" href={`${prefix}/stay-types/`}>Compare the stay paths <span aria-hidden="true">→</span></a></section>
    </Frame>
  );
}

function AvailabilityContact({ prefix }: { prefix: string }) {
  return (
    <Frame active="contact" prefix={prefix}>
      <section className="contact-hero">
        <div className="contact-copy"><p className="eyebrow">Final handoff / live systems</p><h1>Ready to check dates?</h1><p className="lede">Current availability, rates, unit details, and booking happen only in the lodge&apos;s existing Cloudbeds system.</p><a className="booking-link large" href={bookingUrl} target="_blank" rel="noreferrer">Check current availability on the lodge&apos;s booking system. <Arrow /></a><p className="boundary-note">External handoff only. This concept has no calendar, form, reservation request, payment, or data collection.</p></div>
        <Photo prefix={prefix} file="01-hero-lodge-at-night.jpg" alt="Alexander's Lodge illuminated at night with the historic tower visible" />
      </section>
      <section className="contact-grid">
        <div><p className="eyebrow">Call</p><h2><a href="tel:+13605692300">(360) 569-2300</a></h2><p>Ask about room fit, stairs, ground-floor availability, yurt facilities, kitchen details, breakfast, pets, or arrival instructions.</p></div>
        <div><p className="eyebrow">Email</p><h2><a href="mailto:info@alexanderslodge.com">info@alexanderslodge.com</a></h2><p>Contact the lodge directly for questions that should be confirmed before booking.</p></div>
        <div><p className="eyebrow">Address</p><h2>37515 State Route 706 E<br />Ashford, WA 98304</h2><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=37515%20State%20Route%20706%20E%2C%20Ashford%2C%20WA%2098304" target="_blank" rel="noreferrer">Open in maps <Arrow /></a></div>
        <div><p className="eyebrow">Current policies</p><h2>Read before booking</h2><p>Operational details, deposits, cancellations, and arrival information can change.</p><a className="text-link" href="https://alexanderslodge.com/payment-and-cancellation-policy/" target="_blank" rel="noreferrer">View the official policy page <Arrow /></a></div>
      </section>
      <section className="confirm-board"><p className="eyebrow">Confirm before booking</p><h2>Details worth asking about.</h2><ul><li>Exact room or unit layout</li><li>Bed and bath arrangements</li><li>Occupancy and access needs</li><li>Current breakfast eligibility</li><li>Pet eligibility and current policies</li><li>Check-in and late-arrival details</li></ul></section>
    </Frame>
  );
}

export function SitePage({ page, prefix }: { page: PageKey; prefix: string }) {
  if (page === "stay") return <StayTypes prefix={prefix} />;
  if (page === "grounds") return <LodgeGrounds prefix={prefix} />;
  if (page === "plan") return <PlanRainier prefix={prefix} />;
  if (page === "history") return <History prefix={prefix} />;
  if (page === "contact") return <AvailabilityContact prefix={prefix} />;
  return <Home prefix={prefix} />;
}
