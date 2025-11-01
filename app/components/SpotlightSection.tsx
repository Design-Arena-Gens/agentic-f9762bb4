import { spotlightLessons } from "../data/content";

export function SpotlightSection() {
  return (
    <section>
      <div className="container">
        <span className="pill">Spotlight lessons</span>
        <h2 className="section-title">Workshops engineered for real financial inflection points.</h2>
        <p className="section-subtitle">
          Dive into immersive sessions that pair evidence-based frameworks with templates, simulations, and community
          debates to reinforce the habit of taking action.
        </p>
        <div className="grid grid-3">
          {spotlightLessons.map((lesson) => (
            <article className="card" key={lesson.title}>
              <div className="feature-icon">🎯</div>
              <h3>{lesson.title}</h3>
              <p>{lesson.description}</p>
              <p className="tag">
                {lesson.lessonType} • {lesson.duration}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
