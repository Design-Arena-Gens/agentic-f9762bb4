import { faqs } from "../data/content";

export function FAQSection() {
  return (
    <section>
      <div className="container">
        <span className="pill">FAQ</span>
        <h2 className="section-title">Practical answers before you enroll.</h2>
        <div className="grid grid-2">
          {faqs.map((faq) => (
            <article className="card" key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
