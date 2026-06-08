const articles = [
  {
    date: "2026.06.05",
    title: "Cyberpunk 2.0 Update Live",
    excerpt: "Massive overhaul of the neural interface system. New cyberware slots, rebalanced combat, and enhanced ray-tracing support.",
  },
  {
    date: "2026.05.28",
    title: "Community Tournament Finals",
    excerpt: "The $50K Netrunner Championship concludes this weekend. Watch top players battle for the crown on the official stream.",
  },
  {
    date: "2026.05.20",
    title: "Soundtrack Vol.3 Released",
    excerpt: "Featuring 18 new synth-wave tracks from artists around the globe. Available now on all streaming platforms.",
  },
];

const NewsSection = () => {
  return (
    <section id="news" className="section">
      <h2 className="section-title">// LATEST_NEWS_FEED</h2>
      <div className="news-list">
        {articles.map((a) => (
          <article key={a.title} className="news-card">
            <div className="news-date">{a.date}</div>
            <h3>{a.title}</h3>
            <p>{a.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default NewsSection;
