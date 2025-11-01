import Link from "next/link";

const heroHighlights = [
  { label: "Learners served", value: "24,000+" },
  { label: "Average credit score lift", value: "63 pts" },
  { label: "Completion rate", value: "92%" }
] as const;

export function Hero() {
  return (
    <section>
      <div className="container hero">
        <div className="hero-copy">
          <span className="pill">Finance, demystified</span>
          <h1>Build money confidence with action-first learning.</h1>
          <p>
            Moneywise Academy blends self-paced lessons, live labs, and powerful planning tools so you can master
            budgeting, investing, and wealth-building—without the jargon or overwhelm.
          </p>
          <div className="hero-cta">
            <Link className="cta-button" href="#tracks">
              Explore the curriculum
            </Link>
            <Link className="cta-button cta-secondary" href="#tools">
              Try the tools
            </Link>
          </div>
          <div className="hero-metrics">
            {heroHighlights.map((item) => (
              <div className="metric" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
