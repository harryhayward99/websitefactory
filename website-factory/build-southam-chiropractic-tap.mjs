import { mkdirSync, writeFileSync, copyFileSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const slug = "southam-chiropractic-studio";
const root = `public/preview/${slug}`;
const assetsSrc = "public/factory-assets/clients/southam-chiropractic";
const phone = "07727 713545";
const tel = "tel:+447727713545";
const mobile = "07727 713545";
const mobileTel = "tel:+447727713545";
const whatsapp = "https://wa.me/447727713545";
const email = "info@southam-chiropractic.co.uk";
const book = "https://sites.leadconnectorhq.com/preview/WHkgQHLkvRmVwW4JhJPz?notrack=true";
const checked = "3 December 2026";
const address = "Arundel House, 50 Coventry Street, Southam, CV47 0EP";
const place = "Southam · Warwickshire";
const alt = "Illustrative treatment photograph. Not a photograph of Southam Chiropractic staff or premises.";

const treatments = [
  {
    slug: "back-pain",
    name: "Back pain",
    line: "A common reason people see a chiropractor. Southam Chiropractic has a specialist interest in back pain.",
    detail: "Back pain is one of the conditions this practice regularly sees. Chiropractic, as the clinic describes it, is concerned with mechanical disorders of the bones, joints and muscles, including the back.",
    price: "Initial appointment £65 · Continued treatment £45",
    points: "Listed by the clinic · Specialist interest in back pain · Part of a wider look at physical wellbeing",
    image: "service-tile.png"
  },
  {
    slug: "neck-pain",
    name: "Neck pain",
    line: "Neck pain is a common chiropractic concern, and this practice names it as a specialist interest.",
    detail: "The clinic has a specialist interest in neck pain as well as back pain, and lists neck pain among the conditions it regularly sees in practice.",
    price: "Initial appointment £65 · Continued treatment £45",
    points: "Listed by the clinic · Specialist interest in neck pain · Discussed at the initial consultation",
    image: "physio-landing.png"
  },
  {
    slug: "headaches",
    name: "Headaches and migraines",
    line: "Headaches and migraines are among the conditions chiropractors are often asked about, and this clinic lists them.",
    detail: "Headaches and migraines appear on the clinic's own list of conditions that have a significant effect on people's lives. What is suitable is discussed after the initial consultation.",
    price: "Initial appointment £65 · Continued treatment £45",
    points: "Listed by the clinic · Raised at the first visit · Clear plan before treatment",
    image: "service-tile.png"
  },
  {
    slug: "sciatica",
    name: "Sciatica",
    line: "Sciatica is a common reason to see a chiropractor, and it is on this clinic's condition list.",
    detail: "Sciatica is listed by Southam Chiropractic among the conditions regularly seen in practice. The first visit includes a case history and an examination of the spine, joints, nerves and muscles.",
    price: "Initial appointment £65 · Continued treatment £45",
    points: "Listed by the clinic · Examination of spine, joints, nerves and muscles · Report of findings",
    image: "review-shoulder.png"
  },
  {
    slug: "joint-pain",
    name: "Joint and muscle pain",
    line: "Joint pain, muscle pain and spasm are common chiropractic concerns, and this clinic lists all three.",
    detail: "The clinic lists joint pain, muscle pain and spasm, shoulder pain and pelvic pain. Treatment is tailored around your history, examination and goals.",
    price: "Initial appointment £65 · Continued treatment £45",
    points: "Joint pain · Muscle pain and spasm · Shoulder and pelvic pain also listed",
    image: "service-tile-2.png"
  }
];

const reviews = [
  {
    name: "Scott Ashenden",
    date: "12 April 2021",
    quote: "After seeing an ad on Facebook for Southam Chiropractic I was a little skeptical, however after suffering for a quite a while with stiff neck and other issues I was willing to give anything a go, I have had about 7 sessions now I do not regret it, I haven't felt this great in a long time the stiff neck is gone, and I feel stronger after each session Alun and Adam are passionate about what they are doing and will not only make the adjustments you need, they go the extra mile and will educate you on why they needed to do it and what to expect going forward. I cannot recommend these guys enough.",
    image: "review-shoulder.png"
  },
  {
    name: "Rhayleen Didierserre",
    date: "2 April 2021",
    quote: "Been to the chiropractor and they are fantastic, they will listen to you and treat you according to what you need help with, if you have back, shoulder, neck and muscle pain these guys are great, I would recommend this practice to everyone, I do feel better already.",
    image: "review-arm.png"
  },
  {
    name: "Jonathan",
    date: "9 January 2021",
    quote: "Found Southam Chiropractic and I was in a lot of pain, taking strong painkillers and on the verge of starting both sleeping tablets and possibly anti- depressants. After a few treatments the pain reduced significantly I stopped taking painkillers for the first time in 3 months. Alun was superb, very professional and absolutely my hero. I cannot recommend him highly enough.",
    image: "service-tile.png"
  },
  {
    name: "Lauren",
    date: "27 October 2020",
    quote: "Can't recommend enough. I've had terrible shoulder pain for years. Having seen an advert on Facebook in the summer I decided I had nothing to lose going for a consultation. Alun was so lovely, really talked through everything and made sure I understood exactly what was going on with my spine, posture and nervous system. I didn't feel pressured in anyway, I now go regularly and I've honestly never felt better.",
    image: "service-tile-2.png"
  }
];

const faqs = [
  ["What happens at the first appointment?", "Your initial appointment takes 30–40 minutes and includes a full case history and an examination of the spine, joints, nerves and muscles, followed by a clear report of findings."],
  ["What conditions do you see?", "Common conditions we encounter include back pain, neck pain, headaches and migraines, sciatica, joint pain, muscle pain and spasm, shoulder pain and pelvic pain."],
  ["How do I book?", `Use the Book buttons on this page, call the clinic on ${phone}, or email ${email}.`],
  ["Where is the clinic and is there parking?", `We are at ${address}. There is free parking behind the clinic and often spaces right at the front.`],
  ["What are the opening times?", "Monday, Tuesday and Thursday 10:00–20:00, and Friday 10:00–16:00. Wednesday, Saturday and Sunday are closed."]
];

function esc(value) {
  return String(value).replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[char]));
}

function img(file) {
  return `assets/images/${file}`;
}

function shell({ title, description, active, body }) {
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<meta name="description" content="${esc(description)}">
<title>${esc(title)}</title>
<link rel="icon" href="${img("logo.png")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Outfit:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/site.css?v=83">
</head>
<body>
<div class="fronds" aria-hidden="true">
  <div class="frond right a"><img src="assets/images/leaves/leaf-1.png" alt=""></div>
  <div class="frond left b"><img src="assets/images/leaves/leaf-2.png" alt=""></div>
  <div class="frond right c"><img src="assets/images/leaves/leaf-4.png" alt=""></div>
  <div class="frond left d"><img src="assets/images/leaves/leaf-3.png" alt=""></div>
  <div class="frond right e"><img src="assets/images/leaves/leaf-1.png" alt=""></div>
  <div class="frond left f"><img src="assets/images/leaves/leaf-2.png" alt=""></div>
</div>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <a class="brand" href="index.html"><img src="${img("logo-mark.svg")}" alt=""><span class="brand-words"><span>Southam</span><span>Chiropractic</span></span></a>
  ${nav(active)}
  <div class="header-actions">
    <a class="header-call" href="${tel}" aria-label="Call Southam Chiropractic"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <a class="button" href="${book}" target="_blank" rel="noopener">Book an appointment</a>
  </div>
</header>
<div class="topbar"><p class="topbar-places">${esc(place)}</p><p class="topbar-reviews"><a href="${book}" target="_blank" rel="noopener">Neck <span>·</span> Back &amp; Joints <span>·</span> Aches</a></p><p class="topbar-mobile">Neck <span>·</span> Back &amp; Joints <span>·</span> Aches</p></div>
<main id="main">
${body}
</main>
${footer()}
<div class="mobile-book"><a class="button" href="${book}" target="_blank" rel="noopener">Book</a><a class="button ghost" href="${whatsapp}" target="_blank" rel="noopener">WhatsApp</a></div>
<a class="whatsapp-fab" href="${whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp Southam Chiropractic"><svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg></a>
<script src="assets/js/site.js?v=3"></script>
</body>
</html>`;
}

function nav(active) {
  const item = (href, label, key) => `<a href="${href}"${active === key ? ' aria-current="page"' : ""}>${label}</a>`;
  return `<nav class="nav" id="site-nav" aria-label="Primary">
    <details${active === "treatments" ? ' class="is-current"' : ""}><summary>Treatments</summary><div class="menu">
      <a href="treatments.html">All treatments</a>
      ${treatments.map((t) => `<a href="${t.slug}.html">${esc(t.name)}</a>`).join("")}
    </div></details>
    ${item("about.html", "About", "about")}
    ${item("reviews.html", "Reviews", "reviews")}
    ${item("prices.html", "Prices", "prices")}
    ${item("faq.html", "FAQ", "faq")}
    ${item("contact.html", "Contact", "contact")}
  </nav>`;
}

function footer() {
  return `<footer class="site-footer">
  <div class="footer-leaf" aria-hidden="true"><img src="assets/images/leaves/leaf-white.png" alt=""></div>
  <div class="wrap footer-inner">
    <div class="footer-top">
      <div class="footer-brand">
        <a class="footer-lockup" href="index.html"><img src="${img("logo-mark.svg")}" alt=""><span class="brand-words"><span>Southam</span><span>Chiropractic</span></span></a>
        <p class="footer-tag">Chiropractic care at Arundel House on Coventry Street, Southam. Specialist interest in back and neck pain.</p>
        <div class="footer-brand-actions">
          <a class="button footer-cta" href="${book}" target="_blank" rel="noopener">Book an appointment</a>
          <a class="footer-phone" href="${tel}">${phone}</a>
        </div>
        <a class="footer-badge" href="https://www.gcc-uk.org/" target="_blank" rel="noopener">
          <img src="${img("gcc-registered.png")}" alt="General Chiropractic Council registered">
        </a>
      </div>
      <div class="footer-cols">
        <div>
          <h2>Clinic</h2>
          <ul class="footer-clinics">
            <li><a href="contact.html"><strong>Southam</strong><span>${esc(address)}</span></a></li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href="${tel}">${phone}</a></li>
            <li><a href="mailto:${email}">${email}</a></li>
            <li class="footer-muted">Mon, Tue, Thu 10:00–20:00</li>
            <li class="footer-muted">Fri 10:00–16:00 · Wed, Sat, Sun closed</li>
          </ul>
        </div>
        <div>
          <h2>More</h2>
          <ul class="footer-more">
            <li><a href="treatments.html">Treatments</a></li>
            <li><a href="prices.html">Prices</a></li>
            <li><a href="about.html">About us</a></li>
            <li><a href="reviews.html">Reviews</a></li>
            <li><a href="faq.html">FAQs</a></li>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="${book}" target="_blank" rel="noopener">Book online</a></li>
          </ul>
        </div>
      </div>
    </div>
    <div class="footer-base"><p>© 2026 Southam Chiropractic</p><p>Demo concept (TAP studio layout) · content checked ${checked}.</p></div>
  </div>
</footer>`;
}

function visitsSection() {
  const cards = [
    {
      id: "consult",
      label: "Initial Appointment",
      price: "£65",
      points: [
        "Full case history so we understand your symptoms, posture and day-to-day movement",
        "Hands-on examination of the spine, joints, nerves and muscles",
        "Clear report of findings — what we found and what treatment is suitable, with no pressure",
        "Usually 30–40 minutes for a thorough first visit"
      ],
      image: "review-arm.png?v=2",
      on: true
    },
    {
      id: "continued",
      label: "Continued Treatment",
      price: "£45",
      points: [
        "Follow-up visits after your first consultation and report of findings",
        "Targeted chiropractic adjustments shaped around your plan",
        "Guidance on posture, movement and what to expect between appointments",
        "Paced to your own needs rather than a fixed package"
      ],
      image: "physio-landing.png",
      on: false
    },
    {
      id: "package",
      label: "Package Deal",
      price: "£220",
      points: [
        "Six appointments for £220",
        "Save £70 compared with one initial appointment (£65) and five continued treatments (£45 each)",
        "A straightforward way to plan a short course of care",
        "Ask when you book how the six visits are scheduled"
      ],
      image: "service-tile.png",
      on: false
    }
  ];
  return `<section class="band sand" aria-label="Visit prices">
    <div class="wrap visits">
      <div class="visits-intro">
        <p class="kicker">Visits</p>
        <h2>Care that starts clearly</h2>
      </div>
      <div class="visit-board" data-stat="consult">
        <div class="visit-rails" role="tablist" aria-label="Visit prices">
          ${cards.map((card) => `<button class="visit-rail" type="button" role="tab" data-stat="${card.id}" aria-pressed="${card.on ? "true" : "false"}"><span class="rail-label">${esc(card.label)}</span></button>`).join("")}
        </div>
        <div class="visit-stage">
          ${cards.map((card) => `<div class="visit-show${card.on ? " is-on" : ""}" data-stat="${card.id}">
            <div class="visit-copy">
              <h3>${esc(card.label)}</h3>
              <p class="visit-price">${esc(card.price)}</p>
              <ul>${card.points.map((point) => `<li>${esc(point)}</li>`).join("")}</ul>
              <a class="button" href="${book}" target="_blank" rel="noopener">Book</a>
            </div>
            <figure class="visit-visual"><img src="${img(card.image)}" alt="${alt}"></figure>
          </div>`).join("")}
        </div>
      </div>
    </div>
  </section>`;
}

function reviewsSection(id = "reviews") {
  return `<section class="band paper" id="${id}">
    <div class="wrap">
      <p class="kicker">Testimonials</p>
      <h2>Patient reviews</h2>
      <a class="button review-leave-link" href="${book}" target="_blank" rel="noopener" style="margin-top:18px">Book appointment</a>
      <div class="review-board" data-active="0">
        <div class="review-list" role="tablist" aria-label="Google reviews">
          ${reviews.map((review, index) => `<button class="review-pick" type="button" role="tab" aria-selected="${index === 0 ? "true" : "false"}"><strong>${esc(review.name)}</strong><span class="stars" aria-label="5 stars">★★★★★</span></button>`).join("")}
        </div>
        <div class="review-photos">
          ${reviews.map((review, index) => `<figure class="review-photo${index === 0 ? " is-on" : ""}"${index ? ' aria-hidden="true"' : ""}><img src="${img(review.image)}" alt="${alt}"></figure>`).join("")}
        </div>
        <div class="review-quotes">
          ${reviews.map((review, index) => `<article class="review-quote${index === 0 ? " is-on" : ""}"${index ? ' aria-hidden="true"' : ""}><p class="flag">Google review · ${esc(review.date)}</p><h3>${esc(review.name)}</h3><p class="review-stars" aria-label="5 stars">★★★★★</p><p class="review-body">${esc(review.quote)}</p><button class="quote-more" type="button" hidden>Read more</button></article>`).join("")}
        </div>
        <div class="review-nav">
          <button class="review-prev" type="button" aria-label="Previous review"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M10 3.2 5.2 8 10 12.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
          <button class="review-next" type="button" aria-label="Next review"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M6 3.2 10.8 8 6 12.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        </div>
      </div>
    </div>
  </section>`;
}

function enquirySection({ compact = false } = {}) {
  const title = compact ? "Send an enquiry" : "Book your appointment";
  const note = compact
    ? `Prefer a message? Leave your details and the clinic will get back to you.`
    : `Book online, call <a href="${tel}">${phone}</a>, or send a short enquiry and we will confirm a time that suits you.`;
  const stage = compact
    ? `<div class="enquiry-stage">
        <figure class="enquiry-portrait"><img src="${img("book-portrait.png")}" alt="${alt}"></figure>
      </div>`
    : `<div class="enquiry-stage">
        <figure class="enquiry-portrait"><img src="${img("book-portrait.png")}" alt="${alt}"></figure>
        <aside class="enquiry-hours">
          <h3>Opening times</h3>
          <p class="hours-note">Arundel House, Southam. Evening appointments until 20:00 on Monday, Tuesday and Thursday.</p>
          <ul class="hours-list">
            <li><span>Monday</span><strong>10:00 – 20:00</strong></li>
            <li><span>Tuesday</span><strong>10:00 – 20:00</strong></li>
            <li><span>Wednesday</span><strong>Closed</strong></li>
            <li><span>Thursday</span><strong>10:00 – 20:00</strong></li>
            <li><span>Friday</span><strong>10:00 – 16:00</strong></li>
            <li><span>Saturday</span><strong>Closed</strong></li>
            <li><span>Sunday</span><strong>Closed</strong></li>
          </ul>
          <a class="button" href="${book}" target="_blank" rel="noopener">Book appointment</a>
        </aside>
      </div>`;
  return `<section class="band${compact ? " contact-book" : ""}" id="book">
    <div class="wrap enquiry${compact ? " is-compact" : ""}">
      <form class="enquiry-form" data-contact-form action="#book" method="post">
        <p class="kicker">Book</p>
        <h2>${title}</h2>
        <p class="enquiry-note">${note}</p>
        ${compact ? "" : `<div class="enquiry-paths" aria-label="Ways to get in touch">
          <div class="enquiry-path is-primary">
            <strong>Book online</strong>
            <p>Choose a time that works for you and we will confirm your appointment.</p>
            <a class="button" href="${book}" target="_blank" rel="noopener">Book appointment</a>
          </div>
          <div class="enquiry-path">
            <strong>Prefer to call?</strong>
            <p>Speak to the clinic on the Southam landline.</p>
            <a class="button ghost" href="${tel}">${phone}</a>
          </div>
        </div>`}
        <div class="enquiry-fields">
          <label>First name<input name="first" autocomplete="given-name" placeholder="Enter first name"></label>
          <label>Last name<input name="last" autocomplete="family-name" placeholder="Enter last name"></label>
          <label>Email<input name="email" type="email" autocomplete="email" placeholder="name@example.com"></label>
          <label>Phone<input name="phone" type="tel" autocomplete="tel" placeholder="Enter a phone number"></label>
          <label class="span">Message<textarea name="message" placeholder="e.g. I’ve had lower back pain for a few weeks and would like to book an initial appointment."></textarea></label>
        </div>
        <div class="enquiry-actions"><button class="enquiry-submit" type="submit">Send enquiry</button></div>
        <p class="form-note">This preview form does not submit.</p>
      </form>
      ${stage}
    </div>
  </section>`;
}

function home() {
  return shell({
    title: "Southam Chiropractic | Chiropractic Care in Southam, Warwickshire",
    description: "Southam Chiropractic at Arundel House, Coventry Street — back pain, neck pain, headaches, sciatica and joint care. Demo concept by Parley Systems.",
    active: "home",
    body: `
  <section class="wrap hero">
    <div class="frond wind" aria-hidden="true"><img src="assets/images/leaves/leaf-3.png" alt=""></div>
    <div class="hero-copy">
      <p class="kicker hero-place">Warwickshire</p>
      <h1><span>Chiropractic care</span><span class="accent">in Southam</span></h1>
      <p class="rating-note"><span class="stars rating-stars" aria-hidden="true">★★★★★</span> 4.5 on Google (20 reviews)</p>
      <div class="hero-rule"></div>
      <p class="lede">Chiropractic care at Arundel House on Coventry Street, with a specialist interest in back and neck pain.</p>
      <div class="hero-actions"><a class="button" href="${book}" target="_blank" rel="noopener">Book an appointment</a><a class="button ghost" href="${tel}">${phone}</a></div>
    </div>
    <figure class="hero-media" aria-label="Illustrative chiropractic treatment photograph, shown as brick photo tiles.">
      <div class="hero-collage" aria-hidden="true"><span class="hero-tile" style="--x:278;--y:0;--w:136;--h:110"></span><span class="hero-tile" style="--x:422;--y:0;--w:190;--h:110"></span><span class="hero-tile" style="--x:0;--y:118;--w:334;--h:122"></span><span class="hero-tile" style="--x:342;--y:118;--w:330;--h:122"></span><span class="hero-tile" style="--x:680;--y:118;--w:139;--h:122"></span><span class="hero-tile" style="--x:16;--y:248;--w:186;--h:114"></span><span class="hero-tile" style="--x:210;--y:248;--w:350;--h:114"></span><span class="hero-tile" style="--x:568;--y:248;--w:237;--h:114"></span><span class="hero-tile" style="--x:0;--y:370;--w:328;--h:120"></span><span class="hero-tile" style="--x:336;--y:370;--w:330;--h:120"></span><span class="hero-tile" style="--x:674;--y:370;--w:145;--h:120"></span><span class="hero-tile" style="--x:218;--y:498;--w:196;--h:116"></span><span class="hero-tile" style="--x:422;--y:498;--w:148;--h:116"></span></div>
    </figure>
  </section>
  ${visitsSection()}
  <section class="band paper">
    <div class="wrap method">
      <div class="method-intro">
        <p class="kicker">How care works</p>
        <h2>Listen. <br class="method-break">Examine. <br class="method-break">Adjust.</h2>
        <p class="lede" style="margin-top:14px">Clear explanations from the first visit, so you understand what is going on and what comes next.</p>
        <p class="method-book"><a class="button" href="${book}" target="_blank" rel="noopener">Book now</a></p>
      </div>
      <div class="steps">
        <article class="step"><b>01</b><div><h3>Assess</h3><p>Your first visit takes 30–40 minutes and covers a full case history plus an examination of your spine, joints, nerves and muscles.</p></div></article>
        <article class="step"><b>02</b><div><h3>Explain</h3><p>A clear report of findings talks you through what we found and what treatment is suitable, with no pressure.</p></div></article>
        <article class="step"><b>03</b><div><h3>Treat</h3><p>Targeted chiropractic adjustments and guidance tailored to your posture, movement and long-term comfort.</p></div></article>
      </div>
    </div>
  </section>
  <section class="band">
    <div class="wrap">
      <div class="section-head"><div><p class="kicker">Treatments</p><h2>What we can help with.</h2></div><a class="button ghost section-head-action" href="treatments.html">All treatments</a></div>
      <div class="treat-layout">
        <div class="treat-nav" role="group" aria-label="Treatment groups">
          ${treatments.map((t, i) => `<div class="treat-item">
            <button type="button" data-treat="${t.slug}" aria-pressed="${i === 0 ? "true" : "false"}" aria-expanded="${i === 0 ? "true" : "false"}">${esc(t.name)}</button>
            <div class="treat-panel" data-panel="${t.slug}"${i ? " hidden" : ""}><img src="${img(t.image)}" alt="${alt}"><p>${esc(t.line)}</p><a class="read-more" href="${t.slug}.html">Read more...</a></div>
          </div>`).join("")}
        </div>
        <div class="treat-stage">
          ${treatments.map((t, i) => `<img${i === 0 ? ' class="is-on"' : ""} data-treat="${t.slug}" src="${img(t.image)}" alt="${alt}">`).join("")}
          ${treatments.map((t, i) => `<div class="treat-caption" data-panel="${t.slug}"${i ? " hidden" : ""}><span><strong>${esc(t.name)}</strong><br><em>${esc(t.line)}</em></span><a class="read-more" href="${t.slug}.html">Read more...</a></div>`).join("")}
        </div>
      </div>
      <p class="treat-all"><a class="button ghost" href="treatments.html">All treatments</a></p>
    </div>
  </section>
  <section class="band sand">
    <div class="wrap why">
      <div class="why-intro">
        <p class="kicker">Why Southam Chiropractic</p>
        <h2>Thorough care, clearly explained.</h2>
        <p class="why-lead">Based at Arundel House on Coventry Street, Southam Chiropractic focuses on mechanical disorders of the bones, joints and muscles — taking time to educate you on why adjustments are made and what to expect going forward.</p>
      </div>
      <figure class="why-photo"><img src="${img("chiro-landing.jpg")}" alt="Southam Chiropractic treatment room at Arundel House, Coventry Street." style="object-position:center 40%"></figure>
      <div class="why-aside">
        <blockquote class="why-quote">
          <p>“They go the extra mile and will educate you on why they needed to do it and what to expect going forward.”</p>
          <cite>Scott Ashenden · Google review</cite>
        </blockquote>
        <p class="why-cta"><a class="button" href="about.html">Meet the team</a></p>
      </div>
    </div>
  </section>
  ${reviewsSection()}
  ${enquirySection()}
  <section class="band paper" id="faqs">
    <div class="wrap faq-split">
      <h2>Questions, answered.</h2>
      <div class="faq">
        ${faqs.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}
      </div>
    </div>
  </section>`
  });
}

function treatmentPage(t) {
  return shell({
    title: `${t.name} | Southam Chiropractic`,
    description: t.line,
    active: "treatments",
    body: `
  <section class="wrap page-hero">
    <p class="kicker">Treatment</p>
    <h1>${esc(t.name)}</h1>
  </section>
  <section class="band">
    <div class="wrap split-page">
      <div class="prose">
        <p>${esc(t.detail)}</p>
        <p><strong>${esc(t.points)}</strong></p>
        <p><strong>Fee.</strong> ${esc(t.price)}</p>
        <p><a class="button" href="${book}" target="_blank" rel="noopener">Book ${esc(t.name.toLowerCase())}</a></p>
      </div>
      <figure class="frame"><img src="${img(t.image)}" alt="${alt}"></figure>
    </div>
  </section>
  <section class="band deep"><div class="wrap book-band">
    <figure class="book-photo"><img src="${img("book-portrait.png")}" alt="${alt}"></figure>
    <div class="book-copy">
      <p class="kicker book-kicker">Book</p>
      <h2>Ready when you are.</h2>
      <p class="book-lede">Book online or call ${phone}. Evening appointments available Monday, Tuesday and Thursday until 20:00.</p>
      <div class="book-actions">
        <a class="button" href="${book}" target="_blank" rel="noopener">Book an appointment</a>
        <a class="button ghost" href="${tel}">Call ${phone}</a>
      </div>
      <ul class="book-hours">
        <li><strong>Mon, Tue, Thu</strong> · 10:00–20:00</li>
        <li><strong>Fri</strong> · 10:00–16:00 · <strong>Wed, Sat, Sun</strong> · Closed</li>
      </ul>
    </div>
  </div></section>`
  });
}

function treatmentsIndex() {
  return shell({
    title: "Treatments | Southam Chiropractic",
    description: "Back pain, neck pain, headaches and migraines, sciatica and joint and muscle pain at Southam Chiropractic.",
    active: "treatments",
    body: `
  <section class="wrap page-hero">
    <p class="kicker">Treatments</p>
    <h1>What we can help with.</h1>
    <p class="lede" style="margin-top:16px">Common conditions we encounter include joint pain, headaches and migraines, muscle pain and spasm, sciatica, back pain, neck pain, shoulder pain and pelvic pain.</p>
  </section>
  <section class="band">
    <div class="wrap">
      <div class="link-list">
        ${treatments.map((t) => `<a href="${t.slug}.html"><span>${esc(t.name)}<small>${esc(t.price)}</small></span><span>Read more</span></a>`).join("")}
      </div>
    </div>
  </section>`
  });
}

function aboutPage() {
  const personNote = "Adam works with patients at Southam Chiropractic in Arundel House. He takes time to listen, explain why an adjustment is needed, and set out what to expect next — thorough, no-pressure care for back pain, neck pain and related joint or muscle concerns.";
  return shell({
    title: "About | Southam Chiropractic",
    description: "About Southam Chiropractic at Arundel House, 50 Coventry Street, Southam.",
    active: "about",
    body: `
  <section class="band about-intro">
    <div class="wrap">
      <p class="kicker">About</p>
      <h1>Southam Chiropractic</h1>
      <div class="split-page about-split">
        <div class="prose">
          <p>Southam Chiropractic is based at Arundel House on Coventry Street in Southam, with free parking behind the clinic and often right at the front.</p>
          <p>Chiropractic is concerned with mechanical disorders of the bones, joints and muscles, with a specialist interest in back pain and neck pain. From your first consultation through continued care, everything is explained clearly.</p>
          <p><a class="button" href="${book}" target="_blank" rel="noopener">Book an appointment</a></p>
        </div>
        <figure class="frame"><img src="${img("chiro-landing.jpg")}" alt="Southam Chiropractic treatment room at Arundel House, Coventry Street."></figure>
      </div>
    </div>
  </section>
  <section class="band sand">
    <div class="wrap">
      <p class="kicker">Our specialists</p>
      <h2>Meet the team</h2>
      <div class="team-full" style="margin-top:28px;display:grid;gap:28px">
        <article>
          <img src="${img("portrait-b.png")}" alt="${alt}">
          <div>
            <h2>Adam</h2>
            <p class="leave">Chiropractor</p>
            <p style="margin-top:14px">${personNote}</p>
          </div>
        </article>
      </div>
    </div>
  </section>`
  });
}

function reviewsPage() {
  return shell({
    title: "Reviews | Southam Chiropractic",
    description: "Five-star Google reviews from patients of Southam Chiropractic.",
    active: "reviews",
    body: `
  <section class="wrap page-hero">
    <p class="kicker">Reviews</p>
    <h1>What patients say.</h1>
    <p class="lede" style="margin-top:16px">Published five-star Google reviews from patients visiting Southam Chiropractic.</p>
  </section>
  ${reviewsSection("page-reviews")}`
  });
}

function pricesPage() {
  return shell({
    title: "Prices | Southam Chiropractic",
    description: "Visit prices for Southam Chiropractic.",
    active: "prices",
    body: `
  <section class="wrap page-hero">
    <p class="kicker">Prices</p>
    <h1>Visit prices.</h1>
    <p class="lede" style="margin-top:16px">An initial appointment, continued treatment and a six-visit package deal. The clinic website says treatments start from £30; the itemised figures below were supplied for this preview.</p>
  </section>
  <section class="band">
    <div class="wrap">
      <table class="price-table">
        <thead><tr><th>Visit</th><th>Detail</th><th>Fee</th></tr></thead>
        <tbody>
          <tr><td>Initial Appointment</td><td>Case history, examination and report of findings · usually 30–40 minutes</td><td>£65</td></tr>
          <tr><td>Continued Treatment</td><td>Follow-up adjustments and guidance after the report of findings</td><td>£45</td></tr>
          <tr><td>Package Deal</td><td>Six appointments · save £70 versus one initial (£65) and five continued treatments (£45 each)</td><td>£220</td></tr>
        </tbody>
      </table>
      <p style="margin-top:24px"><a class="button" href="${book}" target="_blank" rel="noopener">Book an appointment</a></p>
    </div>
  </section>`
  });
}

function faqPage() {
  return shell({
    title: "FAQ | Southam Chiropractic",
    description: "Practical notes about booking with Southam Chiropractic and what to expect.",
    active: "faq",
    body: `
  <section class="wrap page-hero">
    <p class="kicker">FAQ</p>
    <h1>Questions, answered.</h1>
  </section>
  <section class="band">
    <div class="wrap faq-split">
      <p class="lede">A few practical notes about booking with Southam Chiropractic and what to expect at Arundel House.</p>
      <div class="faq">
        ${faqs.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}
      </div>
    </div>
  </section>`
  });
}

function contactPage() {
  return shell({
    title: "Contact | Southam Chiropractic",
    description: `Contact Southam Chiropractic at ${address}. Phone ${phone}.`,
    active: "contact",
    body: `
  <header class="wrap page-hero contact-hero">
    <p class="kicker">Contact</p>
    <h1>Talk to the clinic.</h1>
    <p class="lede">Book online or give us a call. Prefer to write? Send a short enquiry below and we will confirm a time that suits you.</p>
  </header>
  <div class="wrap contact-layout">
    <form class="contact-form" data-contact-form action="#book" method="post" id="book">
      <label>First name<input name="first" autocomplete="given-name" required></label>
      <label>Last name<input name="last" autocomplete="family-name" required></label>
      <label>Email<input name="email" type="email" autocomplete="email" required></label>
      <label>Phone<input name="phone" type="tel" autocomplete="tel"></label>
      <label class="span">Message<textarea name="message" required placeholder="e.g. I’ve had lower back pain for a few weeks and would like to book an initial appointment."></textarea></label>
      <button class="button" type="submit">Send enquiry</button>
      <p class="form-note">This preview form does not submit. Or call <a href="${tel}">${phone}</a>.</p>
    </form>
    <aside class="contact-side">
      <div class="contact-card">
        <p class="contact-phone"><a href="${tel}">${phone}</a></p>
        <p class="contact-address">${esc(address)}<br>Free parking behind the clinic and often at the front.</p>
        <a class="button" href="${book}" target="_blank" rel="noopener">Book an appointment</a>
      </div>
      <div class="contact-hours">
        <h2>Opening hours</h2>
        <ul class="hours-list">
          <li><span>Monday</span><strong>10:00 – 20:00</strong></li>
          <li><span>Tuesday</span><strong>10:00 – 20:00</strong></li>
          <li><span>Wednesday</span><strong>Closed</strong></li>
          <li><span>Thursday</span><strong>10:00 – 20:00</strong></li>
          <li><span>Friday</span><strong>10:00 – 16:00</strong></li>
          <li><span>Saturday &amp; Sunday</span><strong>Closed</strong></li>
        </ul>
      </div>
      <figure class="contact-photo">
        <img src="${img("about-exterior.png")}" alt="${alt}">
      </figure>
    </aside>
  </div>`
  });
}

// Copy assets
mkdirSync(join(root, "assets/css"), { recursive: true });
mkdirSync(join(root, "assets/js"), { recursive: true });
mkdirSync(join(root, "assets/images/leaves"), { recursive: true });

for (const file of readdirSync(assetsSrc)) {
  copyFileSync(join(assetsSrc, file), join(root, "assets/images", file));
}

const tapAssets = "public/preview/tap-clinics/assets/images";
copyFileSync(join(tapAssets, "hero.png"), join(root, "assets/images", "hero.png"));
for (const file of readdirSync(join(tapAssets, "leaves"))) {
  copyFileSync(join(tapAssets, "leaves", file), join(root, "assets/images/leaves", file));
}

// Adapt CSS from sophies-sports-massage TAP studio theme to Southam Chiropractic teal (#1c8494)
let css = readFileSync("public/preview/sophies-sports-massage/assets/css/site.css", "utf8");
css = css.replace(/:root\s*\{[\s\S]*?\}/, `:root {
  --sage: #1c8494;
  --sage-deep: #135d68;
  --ink: #102a2e;
  --body: #2c4347;
  --muted: #566e73;
  --cream: #f4f7f7;
  --paper: #f9fbfb;
  --sand: #e3f1f3;
  --accent: #1c8494;
  --on: #ffffff;
  --line: rgba(19, 93, 104, 0.14);
  --shadow: 0 18px 50px rgba(19, 93, 104, 0.08);
  --header: 76px;
  color-scheme: light;
}`);
css = css.replace(
  /\/\* Soft gold tint from accent #c08a3a \*\/\s*filter:[^;]+;\s*opacity:\s*0\.3;/,
  `/* Soft teal tint from brand #1c8494 */\n  filter: grayscale(1) sepia(1) hue-rotate(148deg) saturate(2.1) brightness(0.92);\n  opacity: 0.24;`
);
// Keep header logo natural (remove any dark-green mask if present) and put footer logo on clean white plate
css = css
  .replace(".button:hover { background: #2f0417; transform: translateY(-1px); }", ".button:hover { background: #0e4650; transform: translateY(-1px); }")
  .replace("background: #a87530; color: #fff;", "background: #0e4650; color: #fff;");
css += `
.site-header {
  background: rgba(255, 255, 255, 0.94);
  border-bottom: 1px solid rgba(19, 93, 104, 0.1);
}
h1, .display {
  font-family: "Cormorant Garamond", Georgia, serif;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: 0;
}
.page-hero h1 {
  font-size: clamp(34px, 4vw, 48px);
}
.about-intro {
  padding-top: 48px;
}
.about-intro h1 {
  font-family: "Cormorant Garamond", Georgia, serif;
  font-weight: 600;
  font-size: clamp(34px, 4vw, 48px);
  line-height: 1.15;
  letter-spacing: 0;
  max-width: 16em;
  margin: 0;
}
.about-split {
  margin-top: 18px;
}
.kicker,
.topbar .topbar-mobile,
.brand-words span:last-child {
  font-family: Outfit, "Segoe UI", sans-serif;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
main h2,
main h3,
main .visit-copy h3,
main .step h3,
main .enquiry-hours h3 {
  font-family: "Cormorant Garamond", Georgia, serif;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
  color: var(--ink);
  line-height: 1.15;
}
main h2 { font-size: clamp(30px, 3.4vw, 42px); }
.team-full h2,
.review-quote h3 {
  font-family: "Cormorant Garamond", Georgia, serif;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
  color: var(--ink);
  line-height: 1.15;
}
.team-full h2 { font-size: clamp(28px, 2.6vw, 36px); }
.review-quote h3 { font-size: clamp(22px, 2vw, 28px); }
@media (max-width: 980px) {
  .team-full article {
    justify-items: stretch;
    text-align: left;
  }
  .team-full article img {
    width: 100%;
    max-width: none;
    height: 220px;
    margin: 0;
    border-radius: 18px;
    object-fit: cover;
    object-position: center top;
  }
  .team-full article > div {
    display: block;
    text-align: left;
  }
}
@media (max-width: 640px) {
  .team-full article img {
    height: 200px;
  }
}
.hero h1 {
  font-family: "Cormorant Garamond", Georgia, serif;
  font-weight: 600;
  font-size: clamp(42px, 5vw, 64px);
  line-height: 1.0;
  letter-spacing: 0;
  gap: 2px;
  margin-top: 5px;
}
.hero h1 span { white-space: nowrap; }
.hero-copy .rating-note {
  margin: 6px 0 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.rating-note .rating-stars,
.hero-copy .rating-note .rating-stars {
  color: #ff8100;
}
.hero .kicker.hero-place { margin-bottom: 0; line-height: 1.1; }
.hero-rule { margin: 14px 0 18px; }
.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  width: auto;
  max-width: calc(100vw - 132px);
  height: 72px;
  background: none;
  -webkit-mask: none;
  mask: none;
  color: var(--ink);
  text-decoration: none;
}
.brand img,
.footer-lockup img {
  width: auto;
  height: 44px;
  max-width: none;
  opacity: 1;
  filter: none !important;
  object-fit: contain;
  object-position: left center;
  flex: none;
}
.brand-words {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  font-family: Outfit, "Segoe UI", sans-serif;
  color: var(--ink);
}
.brand-words span { display: block; }
.brand-words span:first-child {
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 26px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.01em;
}
.brand-words span:last-child {
  line-height: 1.05;
  color: var(--sage-deep);
}
.hero .lede {
  font-size: 15.5px;
  line-height: 1.55;
}
.hero .kicker.hero-place span { margin: 0 0.35em; letter-spacing: 0; }
.nav a, .nav summary { letter-spacing: 0.01em; }
.button { letter-spacing: 0.01em; }
.footer-lockup {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 18px;
  color: #f7f4ee;
  text-decoration: none;
}
.footer-lockup:hover { text-decoration: none; }
.footer-lockup img { height: 40px; }
.footer-lockup .brand-words { color: #f7f4ee; }
.footer-lockup .brand-words span:first-child { font-size: 23px; color: #f7f4ee; }
.footer-lockup .brand-words span:last-child { font-size: 12px; color: rgba(247, 244, 238, 0.78); }
a.button[href*="leadconnectorhq.com"],
.header-actions > a.button,
.mobile-book > a.button:not(.ghost),
.site-footer a.button.footer-cta,
.site-footer a.button.footer-cta[href*="leadconnectorhq.com"] {
  background: #ff8100;
  color: #fff;
}
a.button[href*="leadconnectorhq.com"]:hover,
.header-actions > a.button:hover,
.mobile-book > a.button:not(.ghost):hover,
.site-footer a.button.footer-cta:hover,
.site-footer a.button.footer-cta[href*="leadconnectorhq.com"]:hover {
  background: #e67400;
  color: #fff;
}
.whatsapp-fab {
  position: fixed;
  right: 18px;
  bottom: 18px;
  z-index: 40;
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #25d366;
  color: #fff;
  text-decoration: none;
  box-shadow: 0 10px 24px rgba(18, 140, 70, 0.35);
  transition: background .2s ease, transform .2s ease;
}
.whatsapp-fab:hover { background: #1ebe5d; transform: translateY(-1px); }
.whatsapp-fab svg { display: block; width: 32px; height: 32px; }
.header-call {
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border-radius: 50%;
  border: 1px solid color-mix(in srgb, var(--sage-deep) 28%, transparent);
  background: transparent;
  color: var(--sage-deep);
  text-decoration: none;
  flex: none;
  box-sizing: border-box;
}
.header-call svg { display: block; width: 19px; height: 19px; }
.header-call:hover {
  background: transparent;
  color: #0e4650;
  border-color: color-mix(in srgb, var(--sage-deep) 48%, transparent);
}
@media (max-width: 980px) {
  .whatsapp-fab { display: none; }
  .header-call { display: inline-flex; }
  .hero { text-align: center; justify-items: center; }
  .hero-copy { padding-left: 0; }
  .hero h1 { align-items: center; }
  .hero-copy .rating-note { order: 3; justify-content: center; text-align: center; margin: 4px auto 0; }
  .hero-rule { order: 4; margin: 14px auto 33px; }
  .hero-media { order: 5; }
  .hero .lede { order: 6; margin-left: auto; margin-right: auto; }
  .hero-actions { justify-content: center; }
}
.hero-collage {
  position: relative;
  isolation: isolate;
  overflow: visible;
}
.hero-collage::before,
.hero-collage::after {
  content: "";
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}
.hero-collage::before {
  width: 96%;
  height: 92%;
  top: -4%;
  left: -4%;
  background: var(--sage-deep);
  transform: rotate(-10deg);
}
.hero-collage::after {
  width: 68%;
  height: 64%;
  bottom: calc(-8% + 10px);
  right: calc(-6% + 10px);
  background: rgba(28, 132, 148, 0.45);
  transform: rotate(15deg);
}
.hero-tile {
  z-index: 1;
  border-radius: 5px;
  background-image: url("../images/hero-photo.jpg") !important;
  filter: contrast(1.16) saturate(1.06);
  animation: none !important;
  opacity: 1 !important;
  transform: none !important;
}
.reveal {
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}
.reveal.is-visible {
  opacity: 1;
  transform: none;
}
.frond img { opacity: 0.16; }
.site-footer {
  background: var(--sage-deep);
  color: #e7f2f4;
}
.footer-tag,
.footer-clinics span,
.footer-muted,
.footer-base {
  color: #b7d0d4;
}
.footer-badge {
  display: inline-block;
  margin-top: 22px;
  line-height: 0;
}
.footer-badge img {
  display: block;
  width: min(220px, 100%);
  height: auto;
}
.footer-badge:hover {
  opacity: 0.92;
  text-decoration: none;
}
.visit-show {
  padding: 0;
  gap: 0;
  overflow: hidden;
  border-radius: 22px;
  background: #fff;
}
.visit-copy {
  position: relative;
  z-index: 1;
  padding: 24px;
  background: #fff;
  box-shadow: 0 16px 28px rgba(16, 42, 46, 0.18);
}
.visit-price {
  margin: 8px 0 0;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: clamp(28px, 3vw, 34px);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: 0;
  color: var(--sage-deep);
}
.visit-rail .rail-label {
  font-size: 14px;
  font-weight: 600;
  opacity: 1;
  text-align: center;
  line-height: 1.25;
}
.visit-visual {
  margin: 0;
  border-radius: 0 22px 22px 0;
  overflow: hidden;
  min-height: 0;
  height: 100%;
  background: #fff !important;
  box-shadow: inset 0 22px 32px -10px rgba(16, 42, 46, 0.35);
}
.visit-visual img {
  display: block;
  border-radius: 0 22px 22px 0;
  min-height: 280px;
  height: 100%;
  background: #fff;
}
@media (max-width: 980px) {
  .visit-show.is-on {
    grid-template-rows: auto 1fr;
  }
  .visit-visual,
  .visit-visual img {
    min-height: 240px;
    border-radius: 0 0 22px 22px;
  }
}
@media (max-width: 640px) {
  .visit-copy {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .visit-copy ul {
    width: 100%;
    justify-items: center;
  }
  .visit-copy li {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    gap: 8px;
    padding-left: 0;
    text-align: left;
  }
  .visit-copy li::before {
    position: static;
    top: auto;
    flex: none;
    margin-top: 0.55em;
  }
  .visit-copy .button {
    margin-left: auto;
    margin-right: auto;
  }
}
@media (min-width: 981px) {
  .visit-copy {
    padding: 28px 24px 28px 28px;
  }
  .visit-visual,
  .visit-visual img {
    min-height: 100%;
  }
}
.step b {
  font-family: "Cormorant Garamond", Georgia, serif;
  font-weight: 600;
  letter-spacing: 0.02em;
}
.step h3 {
  font-size: 26px;
}
a.read-more {
  display: inline;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: none;
  box-shadow: none;
  min-height: 0;
  color: var(--sage-deep);
  font: 700 15px/1.4 Outfit, "Segoe UI", sans-serif;
  text-decoration: none;
}
a.read-more:hover {
  color: #0e4650;
  background: none;
  transform: none;
  text-decoration: underline;
}
.why {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  grid-template-areas:
    "intro photo"
    "aside photo";
  gap: 18px 48px;
  align-items: start;
}
.why-intro { grid-area: intro; }
.why-aside { grid-area: aside; align-self: end; }
.why-photo { grid-area: photo; }
.why-lead {
  margin: 14px 0 0;
  max-width: 38rem;
  font-size: 16.5px;
  line-height: 1.65;
}
.why-quote {
  margin: 0;
  padding: 18px 0 2px 18px;
  border-left: 3px solid var(--accent);
}
.why-quote p {
  margin: 0;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: clamp(22px, 2.6vw, 30px);
  font-weight: 600;
  line-height: 1.28;
  letter-spacing: 0;
  color: var(--ink);
}
.why-quote cite {
  display: block;
  margin-top: 12px;
  font-family: Outfit, "Segoe UI", sans-serif;
  font-size: 12px;
  font-weight: 600;
  font-style: normal;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}
.why-cta { margin: 22px 0 0; }
.why-photo {
  margin: 0;
  border-radius: 22px;
  overflow: hidden;
  min-height: 0;
  height: 100%;
  min-height: 420px;
  background: color-mix(in srgb, var(--sand) 70%, #fff);
}
.why-photo img {
  width: 100%;
  height: 100%;
  min-height: 420px;
  object-fit: cover;
}
@media (max-width: 980px) {
  .why {
    grid-template-columns: 1fr !important;
    grid-template-areas:
      "intro"
      "photo"
      "aside" !important;
    gap: 18px;
  }
  .why > div {
    display: block !important;
  }
  .why .kicker,
  .why h2,
  .why-lead,
  .why-photo,
  .why .pull,
  .why-quote,
  .why-meta,
  .why-cta,
  .why-intro,
  .why-aside {
    order: initial !important;
  }
  .why-meta { display: block !important; }
  .why-photo {
    margin: 2px 0;
    min-height: 0;
    height: auto;
    aspect-ratio: 16 / 10;
    border-radius: 18px;
  }
  .why-photo img {
    min-height: 0;
    height: 100%;
    aspect-ratio: 16 / 10;
  }
  .why-lead { margin-top: 12px; font-size: 15.5px; }
  .why-quote {
    margin-top: 4px;
    padding: 14px 0 0 14px;
  }
  .why-quote p {
    font-size: clamp(20px, 5.6vw, 26px);
    line-height: 1.3;
  }
  .why-cta { margin-top: 20px; }
}
@media (max-width: 980px) {
  .contact-layout {
    display: grid;
  }
  .contact-side {
    display: contents;
  }
  .contact-card { order: 1; }
  .contact-form { order: 2; }
  .contact-hours { order: 3; }
  .contact-photo { order: 4; }
  .method-intro {
    display: contents;
  }
  .method > .kicker { order: 1; }
  .method > h2 { order: 2; }
  .method > .lede { order: 3; }
  .method > .steps { order: 4; }
  .method > .method-book {
    order: 5;
    margin: 22px 0 0;
  }
  .review-photos {
    position: absolute !important;
    top: 20px !important;
    left: 18px !important;
    width: 52px;
    height: 52px;
    margin: 0;
  }
  .review-quote.is-on {
    padding-top: 2px !important;
  }
  .review-quote h3 {
    order: 1;
    display: block !important;
    min-height: 0 !important;
    margin: 0 0 6px 68px !important;
    padding-top: 2px;
    line-height: 1.2 !important;
  }
  .review-quote .review-stars,
  .review-quote > .stars {
    order: 2;
    display: block !important;
    margin: 0 0 18px 68px !important;
  }
  .review-quote > .review-body {
    order: 3;
    -webkit-line-clamp: 10;
  }
  .review-quote > .quote-more {
    order: 4;
    margin-top: 12px;
  }
  .review-quote .flag {
    order: 5;
  }
}
.review-quote > .review-body {
  flex: 1 1 auto;
  min-height: 0;
  margin: 0;
  overflow: hidden;
  color: var(--body);
  font-size: 16px;
  line-height: 1.55;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 8;
}
.review-quote.is-expanded > .review-body {
  display: block;
  -webkit-line-clamp: unset;
  overflow: visible;
}
.review-quotes:has(.review-quote.is-on.is-expanded) {
  height: auto;
}
.review-quote.is-on.is-expanded {
  position: relative;
  inset: auto;
  height: auto;
  overflow: visible;
}
button.quote-more {
  flex: none;
  align-self: flex-start;
  margin-top: 14px;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: none;
  box-shadow: none;
  color: var(--sage-deep);
  font: 700 13px/1.4 Outfit, "Segoe UI", sans-serif;
  letter-spacing: 0.02em;
  cursor: pointer;
  text-decoration: none;
}
button.quote-more:hover {
  color: #0e4650;
  text-decoration: underline;
}
@media (max-width: 640px) {
  .step h3 {
    font-size: 22px;
    line-height: 1.3;
  }
}
main .kicker:has(+ h1),
main .kicker:has(+ h2) {
  margin-bottom: 0;
}
main .kicker:has(+ h1)::after,
main .kicker:has(+ h2)::after {
  content: "";
  display: block;
  width: 72px;
  height: 3px;
  margin: 12px 0 14px;
  border-radius: 99px;
  background: linear-gradient(90deg, var(--accent), transparent);
  transform-origin: left;
}
main .kicker + h1,
main .kicker + h2 {
  margin-top: 0;
}
.hero .kicker:has(+ h1)::after {
  display: none;
}
main .kicker:has(+ h1)::after,
main .kicker:has(+ h2)::after {
  margin-left: 0;
  margin-right: auto;
}
body.nav-open { overflow: hidden; }
@media (max-width: 980px) {
  .menu-toggle {
    min-width: 72px;
    border-color: color-mix(in srgb, var(--sage-deep) 22%, transparent);
    background: #fff;
    transition: background .2s ease, color .2s ease, border-color .2s ease;
  }
  .site-header.is-open .menu-toggle {
    background: var(--sage-deep);
    border-color: var(--sage-deep);
    color: #fff;
  }
  .site-header.is-open .nav {
    display: grid;
    gap: 4px;
    top: calc(100% + 10px);
    left: 14px;
    right: 14px;
    padding: 12px;
    border: 1px solid var(--line);
    border-radius: 22px;
    background: #fff;
    box-shadow: 0 24px 56px rgba(19, 93, 104, 0.18);
    max-height: min(78svh, 620px);
    overflow: auto;
    overscroll-behavior: contain;
    animation: southam-nav-drop .22s ease both;
  }
  .site-header.is-open .nav > a,
  .site-header.is-open .nav > details > summary {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    min-height: 52px;
    padding: 0 16px;
    border-radius: 14px;
    font-size: 17px;
    font-weight: 500;
    color: var(--ink);
  }
  .site-header.is-open .nav > a:hover,
  .site-header.is-open .nav > details > summary:hover,
  .site-header.is-open .nav > a[aria-current="page"] {
    background: color-mix(in srgb, var(--sand) 72%, #fff);
    color: var(--sage-deep);
  }
  .site-header.is-open .nav details {
    border-radius: 14px;
  }
  .site-header.is-open .nav details[open] {
    background: color-mix(in srgb, var(--sand) 55%, #fff);
  }
  .site-header.is-open .nav details[open] > summary {
    font-weight: 600;
    color: var(--sage-deep);
  }
  .site-header.is-open .nav .menu {
    display: grid;
    gap: 2px;
    margin: 0 0 8px;
    padding: 0 8px 8px 12px;
    border-left: 0;
  }
  .site-header.is-open .nav .menu a {
    min-height: 44px;
    padding: 0 14px;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 500;
    color: var(--body);
  }
  .site-header.is-open .nav .menu a:hover {
    background: #fff;
    color: var(--sage-deep);
  }
}
@keyframes southam-nav-drop {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .site-header.is-open .nav { animation: none; }
}
`;
writeFileSync(join(root, "assets/css/site.css"), css);

// Adapt JS
let js = readFileSync("public/preview/sophies-sports-massage/assets/js/site.js", "utf8");
js = js.replace("call Sophie.", "call Southam Chiropractic.");
js = js.replace(
  `toggle.addEventListener("click", () => {
    const open = header.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Close" : "Menu";
  });`,
  `const setOpen = (open) => {
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Close" : "Menu";
    document.body.classList.toggle("nav-open", open);
  };
  toggle.addEventListener("click", () => setOpen(!header.classList.contains("is-open")));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("is-open")) setOpen(false);
  });
  document.addEventListener("click", (event) => {
    if (!header.classList.contains("is-open")) return;
    if (header.contains(event.target)) return;
    setOpen(false);
  });`
);
js += `
(() => {
  const targets = document.querySelectorAll(
    "main > section:not(.hero), main > header.page-hero, .site-footer .footer-inner"
  );
  if (!targets.length) return;
  if (!("IntersectionObserver" in window)) return;
  targets.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
  );
  targets.forEach((el) => io.observe(el));
})();

(() => {
  const syncMore = (quote) => {
    const body = quote.querySelector(".review-body");
    const btn = quote.querySelector(".quote-more");
    if (!body || !btn) return;
    const expanded = quote.classList.contains("is-expanded");
    if (expanded) {
      btn.hidden = false;
      btn.textContent = "Read less";
      btn.setAttribute("aria-expanded", "true");
      return;
    }
    btn.textContent = "Read more";
    btn.setAttribute("aria-expanded", "false");
    btn.hidden = body.scrollHeight <= body.clientHeight + 1;
  };
  document.querySelectorAll(".review-board").forEach((board) => {
    const quotes = [...board.querySelectorAll(".review-quote")];
    quotes.forEach((quote) => {
      const btn = quote.querySelector(".quote-more");
      btn?.addEventListener("click", () => {
        quote.classList.toggle("is-expanded");
        syncMore(quote);
      });
    });
    const refresh = () => {
      quotes.forEach((quote) => {
        if (!quote.classList.contains("is-on")) quote.classList.remove("is-expanded");
        syncMore(quote);
      });
    };
    board.addEventListener("click", (event) => {
      if (event.target.closest(".review-pick, .review-prev, .review-next")) {
        requestAnimationFrame(refresh);
      }
    });
    window.addEventListener("resize", refresh);
    refresh();
  });
})();
`;
writeFileSync(join(root, "assets/js/site.js"), js);

// Write HTML pages
const pages = {
  "index.html": home(),
  "treatments.html": treatmentsIndex(),
  "about.html": aboutPage(),
  "reviews.html": reviewsPage(),
  "prices.html": pricesPage(),
  "faq.html": faqPage(),
  "contact.html": contactPage()
};
for (const t of treatments) pages[`${t.slug}.html`] = treatmentPage(t);

for (const [name, html] of Object.entries(pages)) {
  writeFileSync(join(root, name), html);
}

const indexHtml = readFileSync(join(root, "index.html"));
const contentHash = createHash("sha256").update(indexHtml).digest("hex");
writeFileSync(join(root, "status.json"), `${JSON.stringify({
  slug,
  status: "PREVIEW_READY",
  sheetStatus: "Preview ready",
  previewPath: `/preview/${slug}/index.html`,
  template: {
    id: "tap-clinics-custom",
    version: "1.0.0"
  },
  instructionsVersion: "manual-adaptation-tap",
  contentHash,
  demo: true,
  message: "Second demo for Southam Chiropractic on TAP Clinics studio layout. Do not regenerate.",
  updatedAt: "2026-12-08"
}, null, 2)}\n`);

console.log(`Wrote ${Object.keys(pages).length} pages to ${root}`);
