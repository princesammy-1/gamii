const stats = [
  { number: "2.4M", label: "ACTIVE_PLAYERS" },
  { number: "89K", label: "DISCORD_MEMBERS" },
  { number: "14.7K", label: "TWITCH_STREAMERS" },
  { number: "4.9/5", label: "USER_RATING" },
];

const CommunitySection = () => {
  return (
    <section id="community" className="section">
      <h2 className="section-title">// COMMUNITY_NEXUS</h2>
      <div className="community-grid">
        {stats.map((s) => (
          <div key={s.label} className="stat-card">
            <div className="stat-number">{s.number}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="community-cta">
        <p>Join thousands of players already hacking the system.</p>
        <button className="cyber-btn"><span>JOIN THE NETWORK</span></button>
      </div>
    </section>
  );
};

export default CommunitySection;
