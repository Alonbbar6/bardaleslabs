import { html, esc, page } from "./layout.mjs";
import { cta, sectionHead, workCard, serviceTile, appCard, productCard, contactForm, leadForm, contactBand, ctaBand } from "./components.mjs";
import { company } from "../data/company.js";
import { services, serviceById } from "../data/services.js";
import { work, workById, KINDS } from "../data/work.js";
import { apps, appsNote } from "../data/apps.js";
import { products, productById } from "../data/products.js";
import { bio, pillars, principles, timeline, capabilities } from "../data/about.js";

const officeStage = (cls, attr) => html`<div class="${cls}__stage" data-office-stage>
  <div class="${cls}__office" ${attr} aria-hidden="true"></div>
  <img class="${cls}__poster" src="/office-poster.jpg" alt="" width="1600" height="900" />
  <div class="${cls}__shade"></div>
</div>`;

// ---------------- home
export function home() {
  const featured = work.filter(w => w.featured || ["lead-radar", "miami-market", "ai-assistant"].includes(w.id));
  const story = [
    { t: "Take on the project.", d: "Bring the big, messy problem. The system maps what exists, what's missing, and where AI saves the most time.", cta: ["Start a project", "/contact/"] },
    { t: "Present the solution.", d: "A written plan with options, costs and the first milestone. Clear enough to approve, honest enough to say no to.", cta: ["See how we work", "/about/"] },
    { t: "Guide it through.", d: "Agents research, draft, test and report. A person approves each step. You watch it happen.", cta: ["Watch the agents", company.agentsUrl] },
    { t: "Leave it running.", d: "Logged, recoverable, handed to your team or operated by us. Software that keeps working when nobody is watching.", cta: ["See the systems", "/work/"] },
  ];
  const planes = [
    { draw: "leadgen", eyebrow: "Lead generation", t: "Meetings on your calendar, with a brief.", d: "Six agents go from your ideal-customer profile to a booked meeting. Every message says who we are and who we represent.", cta: ["How it works", "/services/#lead-generation"] },
    { draw: "socialsnap", eyebrow: "SocialSnap", t: "Your accounts, posting on schedule.", d: "A queue, a cadence, and AI reels made from your own calls. Instagram and YouTube, without logging in every other day.", cta: ["Request access", "/store/socialsnap/"] },
    { draw: "agents", eyebrow: "Agents at Work", t: "Show your users the AI team behind the product.", d: "The live 3D office on this site, as a component for yours. Drive it from your own agent events.", cta: ["Get the embed", "/store/agent-office/"] },
  ];
  const results = [
    { k: "Autonomy", v: "26", d: "tracks written, produced and published with nobody at the keyboard." },
    { k: "Shipping", v: "5", d: "iOS apps on the App Store in about seven months." },
    { k: "Pipeline", v: "6", d: "AI agents from customer profile to booked meeting." },
    { k: "Reliability", v: "0", d: "systems that depend on someone watching them run." },
  ];
  const body = html`
<section class="hero" id="top">
  ${officeStage("hero", "data-office")}
  <div class="wrap hero__copy">
    <p class="eyebrow" data-reveal>AI solutions · software · products · partnerships</p>
    <h1 data-reveal>${esc(company.tagline)}</h1>
    <p class="lede" data-reveal>${esc(company.positioning)}</p>
    <div class="actions" data-reveal>${cta()}${cta("See our work", "/work/", "btn btn--ghost")}</div>
    <p class="hero__live mono" data-reveal><span class="dot"></span><span data-live-line>Our lead-gen agents, at work</span></p>
  </div>
</section>

<section class="marquee" aria-label="Worked with">
  <div class="marquee__track">${[0, 1].map(() => company.partners.concat(["Azure AI Foundry", "Anthropic", "OpenAI", "Cloudflare", "Stripe"]).map(p => html`<span>${esc(p)}</span>`))}</div>
</section>

<section class="mission wrap">
  <p class="eyebrow" data-reveal>Mission</p>
  <h2 class="mission__text" data-words>Build innovative tech solutions and help your business run smoother with AI. Take on the big project. Present the solution. Guide it through.</h2>
</section>

<section class="story" id="story" data-story>
  <div class="story__pin" data-story-pin>
    <canvas class="story__canvas" data-network aria-hidden="true"></canvas>
    <div class="story__shade"></div>
    <div class="wrap story__steps">
      ${story.map((s, i) => html`<div class="story__step${i === 0 ? " is-on" : ""}" data-story-step="${i}">
        <p class="eyebrow">0${i + 1} · ${i === 0 ? "The system" : i === 3 ? "After launch" : "How it works"}</p>
        <h2>${esc(s.t)}</h2><p class="lede">${esc(s.d)}</p>${cta(s.cta[0], s.cta[1])}
      </div>`)}
    </div>
    <ol class="story__dots" aria-hidden="true">${story.map((_, i) => html`<li data-story-dot="${i}"${i === 0 ? ' class="is-on"' : ""}></li>`)}</ol>
  </div>
</section>

<section class="block wrap" id="what">
  ${sectionHead("What we do", "Six ways to work with BardalesLabs.", "Hire us to build, buy what we've built, or partner on something funded. Every engagement ends with software that runs.")}
  <div class="tiles" data-stagger>${services.map(serviceTile)}</div>
</section>

<section class="planes" id="products" data-planes>
  <div class="planes__pin" data-planes-pin>
    <div class="wrap planes__grid">
      <div class="planes__copy">
        <p class="eyebrow">Products</p>
        ${planes.map((p, i) => html`<div class="planes__step${i === 0 ? " is-on" : ""}" data-planes-step="${i}">
          <p class="planes__k">${esc(p.eyebrow)}</p><h2>${esc(p.t)}</h2><p class="lede">${esc(p.d)}</p>${cta(p.cta[0], p.cta[1])}
        </div>`)}
      </div>
      <canvas class="planes__canvas" data-planes-canvas aria-hidden="true"></canvas>
    </div>
  </div>
</section>

<section class="block wrap results" id="results">
  ${sectionHead("Real systems, real numbers", "What the work has done.")}
  <div class="results__grid" data-stagger>${results.map(r => html`<div class="result"><p class="result__k mono">${esc(r.k)}</p><b>${esc(r.v)}</b><p>${esc(r.d)}</p></div>`)}</div>
</section>

<section class="block wrap" id="agents">
  <div class="split">
    <div>
      ${sectionHead("Our lead-generation floor", "Six agents. One person in charge.", "This is the system behind our lead-generation service, shown live. Research, writing, checking, outreach, follow-up and booking each have an agent; a human approves the profile and reads every reply.")}
      <div class="actions" data-reveal>${cta("How lead generation works", "/services/#lead-generation")}${cta("Watch the agents", company.agentsUrl, "btn btn--ghost")}</div>
    </div>
    <div class="split__stage" data-reveal>
      <div class="mini-office" data-mini-office aria-hidden="true"></div>
      <ol class="feed" data-feed></ol>
    </div>
  </div>
</section>

<section class="block fan" id="work" data-fan>
  <div class="wrap">${sectionHead("Selected work", "Systems we built and run.")}</div>
  <div class="fan__stage">
    <button class="fan__btn fan__btn--prev" data-fan-prev aria-label="Previous">‹</button>
    <div class="fan__track" data-fan-track>${featured.map(w => html`<a class="fan__card" href="/work/${w.id}/"><p class="eyebrow">${esc(w.kind)}</p><h3>${esc(w.title)}</h3><p>${esc(w.tag)}</p><span class="fan__metric"><b>${esc(w.metric.value)}</b> ${esc(w.metric.label)}</span></a>`)}</div>
    <button class="fan__btn fan__btn--next" data-fan-next aria-label="Next">›</button>
  </div>
  <p class="more wrap" data-reveal><a href="/work/">All ${work.length} case studies →</a></p>
</section>

<section class="block wrap" id="founder">
  <div class="founder" data-reveal>
    <div class="founder__photo" aria-hidden="true"><span>AB</span></div>
    <div>
      <p class="eyebrow">Founder</p>
      <h2>${esc(company.founder.name)}, ${company.founder.age}. Software engineer, Miami.</h2>
      <p class="lede">${esc(bio[3])}</p>
      <p class="muted">Bring a big project, propose a partnership, or hire him for contract or remote work.</p>
      <div class="actions">${cta("About BardalesLabs", "/about/", "btn btn--ghost")}${cta("Work with Alonso")}</div>
    </div>
  </div>
</section>

${contactBand()}`;
  return page({ title: "BardalesLabs — AI systems, apps and software that do real work", description: company.positioning, body, active: "/", pageId: "home" });
}

// ---------------- services
export function servicesPage() {
  const lg = serviceById["lead-generation"];
  const body = html`
<section class="wrap page__hero">
  ${sectionHead("Services", "Build, automate, sell, partner.", "Six service lines, one engineer-led company. Pick the one you need; we'll tell you honestly if it's a fit.")}
  <nav class="subnav" data-reveal>${services.map(s => html`<a href="#${s.id}">${esc(s.title)}</a>`)}</nav>
</section>
${services.map(s => html`
<section class="service wrap" id="${s.id}">
  <div class="service__grid">
    <div>
      <p class="eyebrow" data-reveal>${s.n} · Service</p>
      <h2 data-reveal>${esc(s.title)}</h2>
      <p class="lede" data-reveal>${esc(s.short)}</p>
      <p data-reveal>${esc(s.body)}</p>
      <ul class="checks" data-reveal>${s.points.map(p => html`<li>${esc(p)}</li>`)}</ul>
      <div class="actions" data-reveal>${cta(s.cta, s.ctaHref ?? "/contact/")}</div>
    </div>
    <aside class="service__side" data-reveal>
      ${s.office ? html`
      <div class="how" data-how>
        <div class="how__stage"><div class="how__office" data-how-office aria-hidden="true"></div><div class="how__meter"><span data-how-meter></span></div></div>
        <ol class="steps" data-steps>${s.steps.map((st, i) => html`<li data-step="${i}" data-agent="${st.agent}"><h3>${esc(st.title)}</h3><p>${esc(st.body)}</p></li>`)}</ol>
      </div>` : ""}
      ${s.work.length ? html`<p class="eyebrow">Related work</p><ul class="related">${s.work.map(id => workById[id]).filter(Boolean).map(w => html`<li><a href="/work/${w.id}/"><b>${esc(w.title)}</b><span>${esc(w.tag)}</span></a></li>`)}</ul>` : ""}
    </aside>
  </div>
</section>`)}
${contactBand("Which of these is it?", "Tell us the problem; we'll say which service fits, or that none does.")}`;
  void lg;
  return page({ title: "Services — BardalesLabs", description: "AI solutions and agents, software and web platforms, iOS apps, lead generation, AI advisory and contract work, grant partnerships.", body, active: "/services/", pageId: "services", depth: 1 });
}

// ---------------- work
export function workIndex() {
  const body = html`
<section class="wrap page__hero">
  ${sectionHead("Work", `${work.length} systems, built and run.`, "Platforms, AI pipelines, products, iOS apps and client sites. Each one shipped and operated by BardalesLabs.")}
  <nav class="subnav filters" data-reveal>
    <a href="#" class="is-on" data-filter="all">All</a>${KINDS.map(k => html`<a href="#" data-filter="${esc(k)}">${esc(k)}</a>`)}
  </nav>
</section>
<section class="wrap">
  <div class="cards cards--2" data-work-grid>${work.map(w => html`<div data-kind="${esc(w.kind)}">${workCard(w)}</div>`)}</div>
</section>
${ctaBand("Have something like this in mind?")}`;
  return page({ title: "Work — BardalesLabs", description: "Case studies: platforms, AI pipelines, products, iOS apps and client sites built by BardalesLabs.", body, active: "/work/", pageId: "work", depth: 1 });
}

export function workPage(w) {
  const i = work.indexOf(w), next = work[(i + 1) % work.length];
  const svc = services.filter(s => s.work.includes(w.id));
  const body = html`
<section class="wrap page__hero case">
  <p class="eyebrow" data-reveal><a href="/work/">Work</a> · ${esc(w.kind)} · ${esc(w.year)}</p>
  <h1 data-reveal>${esc(w.title)}</h1>
  <p class="lede" data-reveal>${esc(w.summary)}</p>
  <p class="metric metric--big" data-reveal><b>${esc(w.metric.value)}</b><span>${esc(w.metric.label)}</span></p>
</section>
<section class="wrap case__grid">
  <div>
    <h2 data-reveal>What it does</h2>
    <p data-reveal>${esc(w.detail)}</p>
    <h2 data-reveal>Highlights</h2>
    <ul class="checks" data-reveal>${w.points.map(p => html`<li>${esc(p)}</li>`)}</ul>
  </div>
  <aside class="case__side" data-reveal>
    <p class="eyebrow">Stack</p><ul class="chips">${w.stack.map(s => html`<li>${esc(s)}</li>`)}</ul>
    ${svc.length ? html`<p class="eyebrow">Service</p><ul class="related">${svc.map(s => html`<li><a href="/services/#${s.id}"><b>${esc(s.title)}</b></a></li>`)}</ul>` : ""}
    ${w.product ? html`<p class="eyebrow">Buy it</p><p><a class="btn" href="/store/${w.product}/">${esc(productById[w.product].name)} →</a></p>` : ""}
    ${w.app ? html`<p class="eyebrow">App</p><p><a class="btn btn--ghost" href="/apps/">See the iOS apps</a></p>` : ""}
  </aside>
</section>
<section class="wrap next" data-reveal><span class="muted">Next</span><a href="/work/${next.id}/">${esc(next.title)} →</a></section>
${ctaBand("Want something like this built for you?")}`;
  return page({ title: `${w.title} — BardalesLabs`, description: w.summary, body, active: "/work/", pageId: "case", depth: 2 });
}

// ---------------- apps
export function appsPage() {
  const body = html`
<section class="wrap page__hero">
  ${sectionHead("iOS apps", "Native apps, on the App Store.", appsNote)}
</section>
<section class="wrap"><div class="cards cards--3">${apps.map(appCard)}</div></section>
<section class="wrap block">
  ${sectionHead("Need an app?", "We take iOS apps from sketch to App Store review.", "SwiftUI, iCloud sync, natural-language input, companion dashboards. See the iOS service for how we work.")}
  <div class="actions" data-reveal>${cta("iOS app development", "/services/#ios", "btn btn--ghost")}${cta()}</div>
</section>`;
  return page({ title: "iOS apps — BardalesLabs", description: appsNote, body, active: "/apps/", pageId: "apps", depth: 1 });
}

// ---------------- store
export function storeIndex() {
  const body = html`
<section class="wrap page__hero">
  ${sectionHead("Store", "Products you can buy today.", "Software we built for ourselves and now sell: a social media scheduler, the live agent office, and the characters inside it.")}
</section>
<section class="wrap"><div class="cards cards--3">${products.map(productCard)}</div></section>
${ctaBand("Want a custom version of any of these?", "Talk to us")}`;
  return page({ title: "Store — BardalesLabs", description: "SocialSnap, the Agents at Work embed and the office worker character pack.", body, active: "/store/", pageId: "store", depth: 1 });
}

export function productPage(p) {
  const w = p.work ? workById[p.work] : null;
  const buy = p.buy ? html`<a class="btn btn--buy" href="${p.buy === "STRIPE_LINK" ? "%%STRIPE_LINK%%" : p.buy}" data-buy target="_blank" rel="noopener">${esc(p.cta)}</a>`
                    : html`<a class="btn btn--buy" href="/contact/?interest=${encodeURIComponent(p.ctaInterest)}">${esc(p.cta)}</a>`;
  const link = p.link ? html`<a class="btn btn--ghost" href="${p.link === "AGENTS_URL" ? company.agentsUrl : p.link}"${p.link === "AGENTS_URL" ? " data-agents-link" : ""}>${esc(p.linkLabel)}</a>` : "";
  const body = html`
<section class="wrap page__hero product__hero">
  <div>
    <p class="eyebrow" data-reveal><a href="/store/">Store</a> · ${esc(p.kind)}</p>
    <h1 data-reveal>${esc(p.name)}</h1>
    <p class="lede" data-reveal>${esc(p.short)}</p>
    <div class="actions" data-reveal>${buy}${link}</div>
  </div>
  <aside class="pricebox" data-reveal>
    <p class="price price--big"><b>${esc(p.price)}</b><span>${esc(p.per)}</span></p>
    <p class="muted small">${esc(p.priceNote)}</p>
    ${buy}
  </aside>
</section>
<section class="wrap">
  <p data-reveal class="lede">${esc(p.body)}</p>
  <div class="features">${p.features.map(([t, d]) => html`<div data-reveal><b>${esc(t)}</b><p>${esc(d)}</p></div>`)}</div>
  ${w ? html`<p class="more" data-reveal><a href="/work/${w.id}/">How ${esc(w.title)} was built →</a></p>` : ""}
</section>
${p.id === "socialsnap" ? html`<section class="wrap block"><div class="split"><div>${sectionHead("How it works", "Three steps, then it runs.", "")}<ol class="steps steps--static">
  <li class="is-on"><h3>Connect your accounts</h3><p>Instagram Business and YouTube, through their official APIs. We never see your password.</p></li>
  <li class="is-on"><h3>Fill the queue</h3><p>Headline, caption, images or a video. Or drop in a call recording and let Call Cartoons make the reel.</p></li>
  <li class="is-on"><h3>Pick a cadence</h3><p>Every day, every other day, weekdays. SocialSnap posts, checks limits, and shows you what went out.</p></li>
</ol></div><div class="split__stage queue" aria-hidden="true">
  <div class="queue__head"><span>posts.csv</span><span class="queue__pill">next run: Thu 9:00</span></div>
  ${[["Nov 05", "New: same-day delivery in Wynwood", "posted"], ["Nov 07", "Behind the counter: how we pack an order", "posted"], ["Nov 09", "Reel · cold call #14 (Call Cartoons)", "queued"], ["Nov 11", "Three stylists, one question", "queued"], ["Nov 13", "Client story: Miami Market", "draft"]].map(([d, t, s]) => html`<div class="queue__row"><span class="mono">${d}</span><span>${esc(t)}</span><em class="queue__${s}">${s}</em></div>`)}
</div></div></section>` : ""}
<section class="contact" id="contact"><div class="wrap contact__grid">
  <div data-reveal><p class="eyebrow">${p.buy ? "Questions" : "Get access"}</p><h2>${p.buy ? "Need a different license?" : `Request ${esc(p.name)}`}</h2><p class="lede">${p.buy ? "Team, studio or redistribution licenses on request." : "Tell us about your accounts and what you post. We'll set you up and confirm pricing."}</p></div>
  ${contactForm({ interest: p.ctaInterest ?? "Something else", prompt: "What would you use it for?", options: false })}
</div></section>`;
  return page({ title: `${p.name} — BardalesLabs Store`, description: p.short, body, active: "/store/", pageId: "product", depth: 2 });
}

// ---------------- lab
export function labPage() {
  const building = work.filter(w => ["socialsnap", "vibeleads", "lead-radar", "laptop-store"].includes(w.id));
  const body = html`
<section class="wrap page__hero">
  ${sectionHead("Lab", "What's running right now.", "Our own systems, live. The lead-generation floor below is the real thing: six agents, each with a job, and a person in the loop.")}
</section>
<section class="wrap">
  <div class="lab__stage" data-reveal>
    <div class="lab__office" data-lab-office aria-hidden="true"></div>
    <ol class="feed" data-feed></ol>
    <ul class="roster" data-roster></ul>
  </div>
  <p class="muted small" data-reveal>Drag to orbit · scroll to zoom. Want this for your own agents? <a href="/store/agent-office/">It's in the store.</a></p>
</section>
<section class="wrap block">
  ${sectionHead("In progress", "Being built and operated now.")}
  <div class="cards cards--2">${building.map(workCard)}</div>
</section>
<section class="wrap block">
  ${sectionHead("How we build", "Four rules every system follows.")}
  <div class="features">${principles.map(p => html`<div data-reveal><b>${p.k} · ${esc(p.t)}</b><p>${esc(p.d)}</p></div>`)}</div>
</section>
${ctaBand("Want to partner on an experiment?", "Propose a partnership")}`;
  return page({ title: "Lab — BardalesLabs", description: "Watch BardalesLabs' AI agents at work and see what's being built right now.", body, active: "/lab/", pageId: "lab", depth: 1 });
}

// ---------------- about
export function aboutPage() {
  const f = company.founder;
  const body = html`
<section class="wrap page__hero">
  ${sectionHead("About", "Innovative tech solutions. A business that runs smoother with AI.", bio[0])}
</section>
<section class="wrap">
  <div class="features features--4">${pillars.map((p, i) => html`<div data-reveal><b>0${i + 1} · ${esc(p.t)}</b><p>${esc(p.d)}</p></div>`)}</div>
</section>
<section class="wrap about__grid">
  <div>
    ${bio.slice(1).map(p => html`<p class="lede" data-reveal>${esc(p)}</p>`)}
    <h2 data-reveal>Work with BardalesLabs</h2>
    <ul class="checks" data-reveal>
      <li>Bring a project: we scope it, present the solution, and build it</li>
      <li>Partner: grants, challenges, pilots and revenue-share products</li>
      <li>Hire Alonso: contract engagements or a remote engineering role</li>
    </ul>
    <div class="actions" data-reveal>${cta("Book a call")}<a class="btn btn--ghost" href="${f.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a class="btn btn--ghost" href="${f.github}" target="_blank" rel="noopener">GitHub</a></div>
  </div>
  <aside data-reveal>
    <div class="founder__photo founder__photo--lg" aria-hidden="true"><span>AB</span></div>
    <p><b>${esc(f.name)}</b><br /><span class="muted">${esc(f.title)} · ${f.age} · ${esc(f.location)}</span></p>
    <p class="eyebrow">Capabilities</p><ul class="chips">${capabilities.map(c => html`<li>${esc(c)}</li>`)}</ul>
  </aside>
</section>
<section class="wrap block">
  ${sectionHead("Principles", "How we build.")}
  <div class="features">${principles.map(p => html`<div data-reveal><b>${p.k} · ${esc(p.t)}</b><p>${esc(p.d)}</p></div>`)}</div>
</section>
<section class="wrap block">
  ${sectionHead("Timeline", "Where the work has been.")}
  <ol class="timeline">${timeline.map(t => html`<li data-reveal><span class="mono">${esc(t.when)}</span><div><b>${esc(t.title)}</b><p>${esc(t.body)}</p></div><em>${esc(t.tag)}</em></li>`)}</ol>
</section>
${contactBand("Work with Alonso.", "Contract, remote role or partnership. One email is enough to start.")}`;
  return page({ title: "About — BardalesLabs", description: bio[0], body, active: "/about/", pageId: "about", depth: 1 });
}

// ---------------- contact
export function contactPage() {
  const body = html`
<section class="contact contact--page" id="contact"><div class="wrap contact__grid">
  <div data-reveal>
    <p class="eyebrow">Contact</p>
    <h1>Book a call.</h1>
    <p class="lede">Tell us what you sell, what you want built, or what you'd like to partner on. We reply within one business day.</p>
    <address><b>${esc(company.founder.name)}</b>, ${esc(company.founder.title)}<br /><a href="mailto:${company.founder.email}">${company.founder.email}</a><br />${esc(company.founder.location)}</address>
  </div>
  ${contactForm()}
</div></section>`;
  return page({ title: "Contact — BardalesLabs", description: "Book a call with BardalesLabs.", body, active: "/contact/", pageId: "contact", depth: 1 });
}

// ---------------- free landing page offer: headline on top, images on the left, sign-up on the right
export function freePage() {
  const bars = html`<b class="l l--xl"></b><b class="l l--lg"></b><b class="l l--sm"></b>`;
  // step-by-step guide: small drawn pictures, one per step (ink #1d1c1a, grey #d9d5cc, blue #2456b8, orange #f2a63b)
  const person = (x, fill) => `<circle cx="${x}" cy="52" r="11" fill="${fill}"/><path d="M${x - 18} 90c2-16 34-16 36 0z" fill="${fill}"/>`;
  const env = (x, y) => `<rect x="${x}" y="${y}" width="72" height="46" rx="5" fill="#fff" stroke="#1d1c1a" stroke-width="3"/><path d="M${x + 3} ${y + 5}l33 22 33-22" fill="none" stroke="#1d1c1a" stroke-width="3" stroke-linejoin="round"/>`;
  const art = {
    research: `${person(52, "#d9d5cc")}${person(100, "#2456b8")}${person(148, "#d9d5cc")}<circle cx="100" cy="64" r="36" fill="none" stroke="#1d1c1a" stroke-width="5"/><path d="M126 90l22 22" stroke="#1d1c1a" stroke-width="8" stroke-linecap="round"/>`,
    value: `<path d="M100 20l34 30-34 48-34-48z" fill="#2456b8"/><path d="M66 50h68M84 50l16-30 16 30-16 48z" fill="none" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 30l6 6M160 30l-6 6M34 62h9M157 62h9" stroke="#f2a63b" stroke-width="4" stroke-linecap="round"/><rect x="62" y="108" width="76" height="7" rx="3.5" fill="#d9d5cc"/>`,
    offer: `<g transform="rotate(-6 100 65)"><rect x="38" y="34" width="124" height="62" rx="10" fill="#f2a63b"/><rect x="45" y="41" width="110" height="48" rx="6" fill="none" stroke="#1d1c1a" stroke-width="2" stroke-dasharray="5 5"/><text x="100" y="75" text-anchor="middle" font-size="28" font-weight="800" fill="#1d1c1a">FREE</text></g><path d="M30 26l5 9 9 5-9 5-5 9-5-9-9-5 9-5zM168 92l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#2456b8"/>`,
    social: `<rect x="70" y="10" width="60" height="110" rx="10" fill="#fff" stroke="#1d1c1a" stroke-width="4"/><rect x="79" y="24" width="42" height="36" rx="4" fill="#2456b8"/><rect x="79" y="68" width="42" height="6" rx="3" fill="#d9d5cc"/><rect x="79" y="80" width="28" height="6" rx="3" fill="#d9d5cc"/><rect x="79" y="96" width="42" height="12" rx="4" fill="#1d1c1a"/><circle cx="154" cy="38" r="16" fill="#f2a63b"/><path d="M154 46c-9-6-9-14-4-14 2 0 3 1 4 3 1-2 2-3 4-3 5 0 5 8-4 14z" fill="#1d1c1a"/><circle cx="44" cy="76" r="14" fill="#d9d5cc"/><path d="M38 76h12M44 70v12" stroke="#1d1c1a" stroke-width="3" stroke-linecap="round"/>`,
    visit: `<rect x="20" y="30" width="40" height="72" rx="7" fill="#fff" stroke="#1d1c1a" stroke-width="4"/><rect x="27" y="40" width="26" height="22" rx="3" fill="#2456b8"/><rect x="27" y="68" width="26" height="5" rx="2.5" fill="#d9d5cc"/><path d="M70 66h34M94 54l12 12-12 12" fill="none" stroke="#f2a63b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="116" y="26" width="68" height="80" rx="6" fill="#fff" stroke="#1d1c1a" stroke-width="4"/><path d="M116 42h68" stroke="#1d1c1a" stroke-width="3"/><rect x="125" y="52" width="50" height="9" rx="3" fill="#1d1c1a"/><rect x="125" y="67" width="36" height="5" rx="2.5" fill="#d9d5cc"/><rect x="125" y="82" width="30" height="14" rx="4" fill="#2456b8"/>`,
    signup: `<rect x="28" y="26" width="144" height="32" rx="7" fill="#fff" stroke="#1d1c1a" stroke-width="3"/><text x="40" y="47" font-size="13" fill="#8c8579">you@email.com</text><rect x="28" y="68" width="144" height="34" rx="7" fill="#f2a63b"/><text x="100" y="90" text-anchor="middle" font-size="15" font-weight="800" fill="#1d1c1a">Start here</text><path d="M150 96l4 22 6-8 10-2z" fill="#1d1c1a" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`,
    emails: `${env(26, 22)}${env(62, 42)}${env(98, 62)}<circle cx="170" cy="62" r="14" fill="#2456b8"/><text x="170" y="68" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">3</text>`,
  };
  const before = [
    ["research", "Target market research", "I find out who your best customers are and where they spend their time."],
    ["value", "Understand your value proposition", "I pin down why they should pick you over everyone else."],
    ["offer", "Make an undeniable offer", "I turn that into an offer that is hard to say no to."],
  ];
  const after = [
    ["social", "Social media outreach", "You reach those people with social media posts and ads."],
    ["visit", "They get sent to your website", "Everyone who clicks lands on your new page."],
    ["signup", "Email sign-up", "Your page asks for one thing: their email."],
    ["emails", "Retarget them with emails", "You follow up by email until they are ready to buy."],
  ];
  const stepCard = ([k, t, d], n) => html`<li class="gstep"><svg viewBox="0 0 200 130" role="img" aria-label="${esc(t)}">${art[k]}</svg><p class="gstep__n">Step ${n}</p><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`;
  const body = html`
<section class="offer wrap">
  <header class="offer__head">
    <h1><span class="h-sm">Stop wasting your time.</span> <span class="h-xl">Get your landing page, no&nbsp;money&nbsp;down.</span> <span class="h-md">First draft within <b>24 hours</b>, with <b>2&nbsp;free&nbsp;revisions</b>.</span></h1>
  </header>
  <div class="offer__grid">
    <div class="offer__visual">
      <p class="hand offer__scribble">Free for our first 10 clients</p>
      <div class="sheets" role="img" aria-label="Three sheets of paper: your landing page first draft, revision 1 and revision 2.">
        <div class="sheet sheet--3"><p class="hand">Revision 2</p>${bars}<div class="sheet__row"><i></i><i></i></div><p class="hand sheet__ok">Live ✓</p></div>
        <div class="sheet sheet--2"><p class="hand">Revision 1</p>${bars}<div class="sheet__row"><i></i><i></i><i></i></div><b class="l l--lg"></b></div>
        <div class="sheet sheet--1"><p class="hand sheet__title">Your landing page</p><p class="hand sheet__sub">first draft · 24 hours</p>${bars}<em class="sheet__btn"></em><div class="sheet__img"></div></div>
      </div>
    </div>
    ${leadForm({ interest: "Free landing page", button: "Start here", note: "No card needed. By clicking Start here you agree to get emails from BardalesLabs. Unsubscribe any time.", ok: "You're in. Check your inbox: we'll email you to get your page started." })}
  </div>
</section>

<section class="offer-how">
  <div class="wrap"><h2>This is how I build your website to get you more leads for your business.</h2></div>
</section>

<section class="guide wrap">
  <p class="hand guide__label">How I set up your website</p>
  <ol class="ggrid ggrid--3">${before.map((b, i) => stepCard(b, i + 1))}</ol>
  <p class="hand guide__label">A preview of what you can do after I build your site</p>
  <ol class="ggrid ggrid--4">${after.map((a, i) => stepCard(a, i + 4))}</ol>
</section>`;
  return page({ title: "Free landing page, no money down — BardalesLabs", description: "Get a landing page for your business with no money down. First draft within 24 hours and 2 free revisions. Free for our first 10 clients.", body, pageId: "free", bare: { note: "" },
    head: '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin /><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Roboto+Slab:wght@600;700&display=swap" />' });
}

// ---------------- admin (standalone SPA; no public chrome, no indexing)
export function adminPage() {
  return html`<!doctype html>
<html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<title>BardalesLabs admin</title><meta name="robots" content="noindex, nofollow" />
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%23141821'/%3E%3Cpath d='M9 23V9h7a4 4 0 0 1 2.2 7.3A4 4 0 0 1 17 23z' fill='%236ea0ff'/%3E%3C/svg%3E" />
</head><body><div id="app"></div><script type="module" src="/src/admin/admin.js"></script></body></html>`;
}

export function allPages() {
  const out = { "admin/index.html": adminPage(), "index.html": home(), "services/index.html": servicesPage(), "work/index.html": workIndex(), "apps/index.html": appsPage(), "store/index.html": storeIndex(), "lab/index.html": labPage(), "about/index.html": aboutPage(), "contact/index.html": contactPage(), "free/index.html": freePage() };
  for (const w of work) out[`work/${w.id}/index.html`] = workPage(w);
  for (const p of products) out[`store/${p.id}/index.html`] = productPage(p);
  return out;
}
