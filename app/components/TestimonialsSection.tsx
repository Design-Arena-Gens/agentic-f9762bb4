import { testimonials } from "../data/content";

export function TestimonialsSection() {
  return (
    <section>
      <div className="container">
        <span className="pill">Proof it works</span>
        <h2 className="section-title">Learners who rewrote their money stories.</h2>
        <div className="grid grid-2">
          {testimonials.map((testimonial) => (
            <article className="card testimonial" key={testimonial.author}>
              <blockquote>&ldquo;{testimonial.quote}&rdquo;</blockquote>
              <cite>
                {testimonial.author} &mdash; {testimonial.role}
              </cite>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
