import { courseTracks } from "../data/content";

export function TracksSection() {
  return (
    <section id="tracks">
      <div className="container">
        <span className="pill">Layered curriculum</span>
        <h2 className="section-title">Choose a guided path that matches your money micro-goals.</h2>
        <p className="section-subtitle">
          Wherever you are in your finance story, our tracks blend video lessons, live coaching labs, and hands-on
          templates so you make measurable moves every week.
        </p>
        <div className="grid grid-3">
          {courseTracks.map((track) => (
            <article className="card" key={track.title}>
              <div className="feature-icon">📘</div>
              <h3>{track.title}</h3>
              <p className="tag">{track.duration}</p>
              <ul>
                {track.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
