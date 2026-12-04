import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

const WHATSAPP_NUMBER = "918310390044";
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sell Old Silk & Zari Sarees in Bengaluru | VZARI" },
      { name: "description", content: "Enquire about selling pre-owned silk, zari, Kanchipuram, Banarasi, Mysore silk and heirloom sarees in Bengaluru. Share photos and details for an individual review; no purchase or valuation is guaranteed." },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:site_name", content: "VZARI Sarees" },
      { property: "og:title", content: "Sell Old Silk & Zari Sarees in Bengaluru | VZARI" },
      { property: "og:description", content: "Enquire about selling pre-owned silk, zari and heirloom sarees in Bengaluru. Share photos for an individual review." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://vzarisarees.com/" },
      { property: "og:image", content: "https://vzarisarees.com/og-vzari.svg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Sell Old Silk & Zari Sarees in Bengaluru | VZARI" },
      { name: "twitter:description", content: "Enquire about selling pre-owned silk, zari and heirloom sarees in Bengaluru." },
      { name: "twitter:image", content: "https://vzarisarees.com/og-vzari.svg" },
    ],
    links: [{ rel: "canonical", href: "https://vzarisarees.com/" }],
  }),
  component: Index,
});

const categories = [
  { number: "01", title: "Silk sarees", note: "Traditional silk, woven heirlooms and occasion wear.", className: "silk" },
  { number: "02", title: "Zari sarees", note: "Sarees with gold-tone or silver-tone zari work.", className: "zari" },
  { number: "03", title: "Heirloom sarees", note: "Pieces passed down through generations, with stories to match.", className: "heirloom" },
  { number: "04", title: "Damaged sarees", note: "Older pieces with wear or damage can still be worth discussing.", className: "worn" },
];

const steps = [
  { number: "01", title: "Share a few details", body: "Tell us what you have, how many pieces, and where you are in Bengaluru. Photos help us understand the sarees." },
  { number: "02", title: "We review", body: "Our team looks at the weave, zari, condition and other details. We may ask for a closer look." },
  { number: "03", title: "Receive an offer", body: "If the sarees are suitable, we discuss an offer with you. There is no automatic or guaranteed valuation." },
  { number: "04", title: "Arrange the handover", body: "If you choose to proceed, we coordinate the next steps with you." },
];

const faqs = [
  { q: "Which sarees can I enquire about?", a: "You can share details of pre-owned silk sarees, zari sarees, heirloom pieces and damaged sarees. Suitability is assessed individually." },
  { q: "Do you accept damaged or very old sarees?", a: "You are welcome to send details and clear photos. Age or visible wear alone does not determine suitability; the saree is reviewed on its own merits." },
  { q: "Can you tell me the price from a photograph?", a: "Photos help us make an initial assessment, but they do not guarantee a price. We may need more information or a closer inspection before discussing an offer." },
  { q: "Where do you currently provide service?", a: "Our current service coverage is Bengaluru, Karnataka. Share your locality when you enquire so the team can confirm the next step." },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const businessSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://vzarisarees.com/#website",
        url: "https://vzarisarees.com/",
        name: "VZARI Sarees",
        inLanguage: "en-IN",
      },
      {
        "@type": "Organization",
        "@id": "https://vzarisarees.com/#organization",
        name: "VZARI Sarees",
        url: "https://vzarisarees.com/",
        telephone: "+91 83103 90044",
        areaServed: { "@type": "City", name: "Bengaluru" },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91 83103 90044",
          contactType: "customer enquiries",
          availableLanguage: ["English", "Kannada", "Hindi"],
        },
      },
      {
        "@type": "Service",
        "@id": "https://vzarisarees.com/#saree-enquiry-service",
        name: "Old silk and zari saree evaluation enquiries",
        serviceType: "Pre-owned silk and zari saree evaluation and purchase enquiries",
        provider: { "@id": "https://vzarisarees.com/#organization" },
        areaServed: { "@type": "City", name: "Bengaluru" },
      },
      {
        "@type": "WebPage",
        "@id": "https://vzarisarees.com/#webpage",
        url: "https://vzarisarees.com/",
        name: "Sell Old Silk & Zari Sarees in Bengaluru | VZARI",
        isPartOf: { "@id": "https://vzarisarees.com/#website" },
        about: { "@id": "https://vzarisarees.com/#organization" },
        inLanguage: "en-IN",
      },
    ],
  };

  function handleEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      "Hello VZARI Sarees, I would like to enquire about my sarees.",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Bengaluru locality: ${data.get("locality")}`,
      `Saree type: ${data.get("category")}`,
      `Quantity: ${data.get("quantity")}`,
      `Condition: ${data.get("condition")}`,
      data.get("notes") ? `Additional details: ${data.get("notes")}` : "",
    ].filter(Boolean).join("\n");
    setSubmitted(true);
    window.open(`${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="vzari-site">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }} />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="VZARI Sarees home"><span className="wordmark-mark">V</span><span>VZARI<span className="wordmark-sub">SAREES</span></span></a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "Close" : "Menu"}<span className="menu-lines" aria-hidden="true" /></button>
        <nav id="primary-nav" className={menuOpen ? "primary-nav is-open" : "primary-nav"} aria-label="Main navigation">
          <a href="#story" onClick={() => setMenuOpen(false)}>Our approach</a>
          <a href="#sarees" onClick={() => setMenuOpen(false)}>Sarees we consider</a>
          <a href="#process" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="/blog/">Journal</a>
          <a className="nav-cta" href="#enquire" onClick={() => setMenuOpen(false)}>Enquire with us <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> A thoughtful saree exchange · Bengaluru</p>
          <h1 id="hero-title">A saree holds<br /><em>more than silk.</em></h1>
          <p className="hero-intro">Some pieces deserve a considered next chapter. We help Bengaluru families explore the value and possibilities of pre-owned, heirloom and damaged silk sarees.</p>
          <div className="hero-actions"><a className="button button-dark" href="#enquire">Share your saree <span aria-hidden="true">↗</span></a><a className="text-link" href="#process">Discover our process <span aria-hidden="true">↓</span></a></div>
          <p className="hero-footnote">A personal review. A clear conversation. Your choice at every step.</p>
        </div>
        <div className="hero-art" aria-label="Abstract illustration of a silk saree and zari weave" role="img">
          <div className="art-orbit art-orbit-one" /><div className="art-orbit art-orbit-two" />
          <div className="saree-fold saree-fold-back" /><div className="saree-fold saree-fold-front" />
          <div className="zari-edge"><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
          <div className="art-caption"><span>THE LIVING ARCHIVE</span><span>01 / 04</span></div>
          <div className="art-seal">V<span>✳</span></div>
        </div>
        <div className="hero-bottom"><span>EST. IN CARE</span><span className="hero-bottom-rule" /><span>FOR THE NEXT CHAPTER</span></div>
      </section>

      <section className="manifesto section-wrap" id="story">
        <div className="section-index"><span>01</span><span>OUR APPROACH</span></div>
        <div className="manifesto-main"><p className="eyebrow">A different way to look at what you own</p><h2>Not just a garment.<br /><em>A piece of a life.</em></h2></div>
        <div className="manifesto-aside"><p>A saree can carry a celebration, a family memory or the quiet work of generations. When it is time to part with one, the decision should feel thoughtful—not rushed.</p><p>VZARI brings a personal, considered approach to evaluating sarees, with clarity about what happens next.</p><a className="underlined-link" href="#enquire">Start a conversation <span aria-hidden="true">↗</span></a></div>
        <div className="manifesto-rule" />
      </section>

      <section className="consider-section" id="sarees">
        <div className="section-wrap">
          <div className="section-heading"><div><p className="eyebrow">The pieces we consider</p><h2>Every weave has<br /><em>its own story.</em></h2></div><p className="section-heading-note">Share what you have. We’ll review each saree on its own merits, including its material, craftsmanship and condition.</p></div>
          <div className="category-list">
            {categories.map((item) => <article className={`category-row ${item.className}`} key={item.number}><span className="category-number">{item.number}</span><div className="category-art" aria-hidden="true"><span className="category-art-thread" /></div><div className="category-copy"><h3>{item.title}</h3><p>{item.note}</p></div><span className="category-arrow" aria-hidden="true">↗</span></article>)}
          </div>
          <p className="consider-note">Not sure what your saree is made of? That’s alright. Share a few photographs and we can take the conversation from there.</p>
        </div>
      </section>

      <section className="evaluation section-wrap">
        <div className="evaluation-visual"><div className="evaluation-mark">01</div><div className="evaluation-weave"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div><p>DETAILS MATTER</p></div>
        <div className="evaluation-copy"><p className="eyebrow">A closer look</p><h2>We look beyond<br /><em>the wear.</em></h2><p>There is more to a saree than its age or appearance. Our review considers the details that make each piece distinct.</p><ul><li>Silk and fabric type</li><li>Zari work and weave</li><li>Craftsmanship and design</li><li>Overall condition and quantity</li></ul><p className="small-note">A review is not a promise to purchase. Any offer is discussed with you before you decide.</p></div>
      </section>

      <section className="process-section" id="process">
        <div className="section-wrap process-wrap"><div className="process-heading"><p className="eyebrow">Simple, personal, considered</p><h2>A clear process.<br /><em>Your decision.</em></h2><p>From the first message to a possible handover, we keep the next step clear.</p></div><div className="process-steps">{steps.map((step) => <article className="process-step" key={step.number}><span className="step-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.body}</p></div><span className="step-cross" aria-hidden="true">＋</span></article>)}</div></div>
      </section>

      <section className="enquiry-section" id="enquire">
        <div className="enquiry-intro"><p className="eyebrow"><span className="eyebrow-line" /> BEGIN WITH A CONVERSATION</p><h2>Your saree’s next<br /><em>chapter starts here.</em></h2><p>Tell us a little about your sarees. Our team will take it from there.</p><div className="enquiry-contact"><span>Prefer WhatsApp?</span><a href={`${WHATSAPP_BASE}?text=${encodeURIComponent("Hello VZARI Sarees, I would like to enquire about my sarees.")}`} target="_blank" rel="noreferrer">Message VZARI directly ↗</a></div></div>
        <form className="enquiry-form" onSubmit={handleEnquiry}>
          <div className="form-heading"><span>YOUR ENQUIRY</span><span>01 — 07</span></div>
          <label>Your name<input name="name" autoComplete="name" placeholder="Name" required /></label>
          <div className="form-grid"><label>Phone number<input name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern="[0-9+() .-]{8,18}" placeholder="Your contact number" required /></label><label>Bengaluru locality<input name="locality" placeholder="e.g. Jayanagar" required /></label></div>
          <div className="form-grid"><label>Saree type<select name="category" defaultValue="" required><option value="" disabled>Select a type</option><option>Silk sarees</option><option>Zari sarees</option><option>Heirloom sarees</option><option>Damaged sarees</option><option>Not sure / Mixed</option></select></label><label>Approx. quantity<select name="quantity" defaultValue="" required><option value="" disabled>Select quantity</option><option>1 saree</option><option>2–5 sarees</option><option>6–10 sarees</option><option>More than 10</option></select></label></div>
          <label>Current condition<select name="condition" defaultValue="" required><option value="" disabled>Select condition</option><option>Good / gently used</option><option>Older / stored for years</option><option>Some visible damage</option><option>Mixed condition</option><option>Not sure</option></select></label>
          <label>Anything else we should know? <span className="optional">OPTIONAL</span><textarea name="notes" rows={3} placeholder="A little about the sarees…" /></label>
          <label className="consent"><input type="checkbox" required /><span>I agree to share these details with VZARI Sarees so the team can respond to my enquiry.</span></label>
          <button className="button button-dark form-submit" type="submit">Continue to WhatsApp <span aria-hidden="true">↗</span></button>
          <p className="form-privacy">Your details are used to respond to this enquiry. Submitting opens WhatsApp with your message for you to review and send.</p>
          {submitted && <p className="form-status" role="status">WhatsApp should open in a new tab. Review your message and tap send to complete the enquiry.</p>}
        </form>
      </section>

      <section className="faq-section section-wrap" id="faq"><div className="faq-heading"><p className="eyebrow">A few things you may be wondering</p><h2>Good to <em>know.</em></h2></div><div className="faq-list">{faqs.map((faq) => <details key={faq.q}><summary>{faq.q}<span aria-hidden="true">＋</span></summary><p>{faq.a}</p></details>)}</div></section>

      <footer className="site-footer"><a className="wordmark footer-wordmark" href="#top"><span className="wordmark-mark">V</span><span>VZARI<span className="wordmark-sub">SAREES</span></span></a><p>A thoughtful next chapter<br />for sarees in Bengaluru.</p><div className="footer-links"><a href="#story">Our approach</a><a href="#process">How it works</a><a href="#enquire">Enquire</a><a href="/blog/">Journal</a><a href={`${WHATSAPP_BASE}?text=${encodeURIComponent("Hello VZARI Sarees, I would like to enquire.")}`} target="_blank" rel="noreferrer">WhatsApp ↗</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} VZARI Sarees</span><span>Bengaluru, Karnataka, India</span><a href="#top">Back to top ↑</a></div></footer>
    </main>
  );
}
