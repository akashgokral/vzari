import { createFileRoute, notFound } from "@tanstack/react-router";
import { articles, type BlogSection } from "../../lib/blog-content";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const article = articles.find((item) => item.slug === params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    const article = loaderData?.article;
    if (!article) return {};
    const canonical = "https://vzarisarees.com/blog/" + article.slug + "/";
    return {
      meta: [
        { title: article.title + " | VZARI Sarees Journal" },
        { name: "description", content: article.description },
        { name: "robots", content: "index, follow" },
        { property: "og:title", content: article.title },
        { property: "og:description", content: article.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: canonical },
        { property: "og:site_name", content: "VZARI Sarees" },
        { property: "og:image", content: "https://vzarisarees.com/og-vzari.svg" },
        { property: "article:published_time", content: article.date },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: article.title + " | VZARI Sarees Journal" },
        { name: "twitter:description", content: article.description },
        { name: "twitter:image", content: "https://vzarisarees.com/og-vzari.svg" },
      ],
      links: [{ rel: "canonical", href: canonical }],
    };
  },
  component: BlogArticlePage,
});

function BlogArticlePage() {
  const { article } = Route.useLoaderData();
  const canonical = "https://vzarisarees.com/blog/" + article.slug + "/";
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.date,
    author: { "@type": "Organization", name: "VZARI Sarees" },
    publisher: { "@type": "Organization", name: "VZARI Sarees", url: "https://vzarisarees.com/" },
    mainEntityOfPage: canonical,
    keywords: article.keywords.join(", "),
  };
  return (
    <main className="vzari-site editorial-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="site-header">
        <a className="wordmark" href="/" aria-label="VZARI Sarees home"><span className="wordmark-mark">V</span><span>VZARI<span className="wordmark-sub">SAREES</span></span></a>
        <nav className="primary-nav editorial-nav" aria-label="Main navigation"><a href="/">Home</a><a href="/blog/">Journal</a><a className="nav-cta" href="/#enquire">Enquire with us ↗</a></nav>
      </header>
      <article className="article-layout">
        <header className="article-header">
          <a className="underlined-link" href="/blog/">← All journal guides</a>
          <p className="eyebrow">{article.category} · {article.readTime}</p>
          <h1>{article.title}</h1>
          <p className="article-intro">{article.intro}</p>
          <p className="article-byline">VZARI Sarees Journal · Bengaluru</p>
        </header>
        <div className="article-body">
          {article.sections.map((section: BlogSection) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph: string) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && <ul>{section.bullets.map((item: string) => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
          <aside className="article-note"><strong>About this guide</strong><p>This article is general information, not an authentication, conservation or price guarantee. For fragile or valuable textiles, consult an appropriately qualified specialist.</p></aside>
          <div className="article-cta"><p className="eyebrow">BASED IN BENGALURU?</p><h2>Have a saree<br /><em>you’d like us to review?</em></h2><p>Share photos and details with VZARI. Every enquiry is assessed individually and an offer is not guaranteed.</p><a className="button button-dark" href="/#enquire">Start an enquiry ↗</a></div>
          <p className="article-back"><a className="underlined-link" href="/blog/">Explore more saree guides ↗</a></p>
        </div>
      </article>
      <footer className="site-footer"><a className="wordmark footer-wordmark" href="/"><span className="wordmark-mark">V</span><span>VZARI<span className="wordmark-sub">SAREES</span></span></a><p>A thoughtful next chapter<br />for sarees in Bengaluru.</p><div className="footer-links"><a href="/">Home</a><a href="/blog/">Journal</a><a href="/#enquire">Enquire</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} VZARI Sarees</span><span>Bengaluru, Karnataka, India</span><a href="#top">Back to top ↑</a></div></footer>
    </main>
  );
}
