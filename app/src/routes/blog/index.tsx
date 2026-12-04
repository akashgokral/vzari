import { createFileRoute } from "@tanstack/react-router";
import { articles } from "../../lib/blog-content";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Saree Care & Silk Guides | VZARI Sarees Bengaluru" },
      { name: "description", content: "Practical guides to silk saree care, zari, heirloom sarees and preparing old sarees for an individual resale or exchange enquiry in Bengaluru." },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Saree Care & Silk Guides | VZARI Sarees" },
      { property: "og:description", content: "Thoughtful guides to silk, zari, saree care and heirloom sarees." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://vzarisarees.com/blog/" },
      { property: "og:site_name", content: "VZARI Sarees" },
      { property: "og:image", content: "https://vzarisarees.com/og-vzari.svg" },
      { name: "twitter:title", content: "Saree Care & Silk Guides | VZARI Sarees Bengaluru" },
      { name: "twitter:description", content: "Practical guides to silk saree care, zari, heirloom sarees and preparing old sarees for an individual enquiry in Bengaluru." },
      { name: "twitter:image", content: "https://vzarisarees.com/og-vzari.svg" },
    ],
    links: [{ rel: "canonical", href: "https://vzarisarees.com/blog/" }],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  const schema = { "@context": "https://schema.org", "@type": "Blog", name: "VZARI Sarees Journal", url: "https://vzarisarees.com/blog/", description: "Guides to silk sarees, zari, heirloom care and saree resale enquiries.", publisher: { "@type": "Organization", name: "VZARI Sarees", url: "https://vzarisarees.com/" } };
  return (
    <main className="vzari-site editorial-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="site-header">
        <a className="wordmark" href="/" aria-label="VZARI Sarees home"><span className="wordmark-mark">V</span><span>VZARI<span className="wordmark-sub">SAREES</span></span></a>
        <nav className="primary-nav editorial-nav" aria-label="Main navigation"><a href="/">Home</a><a href="/#process">How it works</a><a className="nav-cta" href="/#enquire">Enquire with us ↗</a></nav>
      </header>
      <section className="editorial-hero section-wrap">
        <p className="eyebrow"><span className="eyebrow-line" /> THE VZARI JOURNAL · BENGALURU</p>
        <h1>Care for the weave.<br /><em>Know the story.</em></h1>
        <p className="editorial-lede">Practical notes on silk, zari, heirloom sarees and making thoughtful decisions about the pieces you own.</p>
      </section>
      <section className="editorial-list section-wrap" aria-label="Saree guides">
        {articles.map((article, i) => (
          <article className="editorial-card" key={article.slug}>
            <span className="editorial-number">{String(i + 1).padStart(2, "0")}</span>
            <div className="editorial-card-copy"><p className="eyebrow">{article.category} · {article.readTime}</p><h2><a href={"/blog/" + article.slug + "/"}>{article.title}</a></h2><p>{article.description}</p><a className="underlined-link" href={"/blog/" + article.slug + "/"}>Read the guide ↗</a></div>
          </article>
        ))}
      </section>
      <section className="editorial-cta section-wrap"><p className="eyebrow">HAVE A SAREE TO DISCUSS?</p><h2>Begin with a<br /><em>conversation.</em></h2><p>Share a few details and photographs. VZARI reviews each enquiry individually in Bengaluru.</p><a className="button button-dark" href="/#enquire">Enquire with VZARI ↗</a></section>
      <footer className="site-footer"><a className="wordmark footer-wordmark" href="/"><span className="wordmark-mark">V</span><span>VZARI<span className="wordmark-sub">SAREES</span></span></a><p>A thoughtful next chapter<br />for sarees in Bengaluru.</p><div className="footer-links"><a href="/">Home</a><a href="/#process">How it works</a><a href="/#enquire">Enquire</a><a href="/blog/">Journal</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} VZARI Sarees</span><span>Bengaluru, Karnataka, India</span><a href="#top">Back to top ↑</a></div></footer>
    </main>
  );
}
