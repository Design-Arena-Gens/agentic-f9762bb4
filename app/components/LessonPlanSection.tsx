const lessonPlan = [
  {
    title: "Orientation Sprint",
    detail:
      "Pinpoint your money milestones, capture current spending, and calibrate the right pace using our diagnostic quiz."
  },
  {
    title: "Weekly Labs",
    detail:
      "Practice inside guided labs with peer breakouts, mini-challenges, and office-hour coaching for accountability."
  },
  {
    title: "Action Reviews",
    detail:
      "Track wins in your Money Journal, iterate on your plan, and celebrate progress with cohort shout-outs and badges."
  }
] as const;

export function LessonPlanSection() {
  return (
    <section>
      <div className="container">
        <span className="pill">Learning rhythm</span>
        <h2 className="section-title">A supportive cadence that respects your schedule.</h2>
        <p className="section-subtitle">
          Move through sprints with a predictable rhythm designed to keep you motivated without adding overwhelm.
        </p>
        <div className="grid grid-3">
          {lessonPlan.map((step, index) => (
            <article className="lesson-plan-step" key={step.title}>
              <strong>
                {index + 1}. {step.title}
              </strong>
              <p>{step.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
