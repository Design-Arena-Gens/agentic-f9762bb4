import { tools } from "../data/content";

export function ToolsSection() {
  return (
    <section id="tools">
      <div className="container">
        <span className="pill">Hands-on tools</span>
        <h2 className="section-title">Powerful dashboards and planners that do the math for you.</h2>
        <p className="section-subtitle">
          Every membership unlocks a growing vault of calculators, templates, and guided workflows crafted with CFPs and
          money coaches.
        </p>
        <div className="grid grid-3">
          {tools.map((tool) => (
            <article className="card tool-card" key={tool.title}>
              <div className="feature-icon">🧮</div>
              <h3>{tool.title}</h3>
              {tool.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <ul>
                {tool.inclusions.map((inclusion) => (
                  <li key={inclusion}>{inclusion}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
