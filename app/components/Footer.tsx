export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3>Moneywise Academy</h3>
            <p>
              We help emerging wealth builders conquer money anxiety through structured learning, smart tools, and a
              generous community.
            </p>
          </div>
          <div>
            <strong>Curriculum</strong>
            <ul>
              <li>Budgeting &amp; cash flow</li>
              <li>Investing foundations</li>
              <li>Debt optimization</li>
              <li>Retirement readiness</li>
            </ul>
          </div>
          <div>
            <strong>Stay in the loop</strong>
            <p>Monthly newsletter with market explainers, workshop invites, and templates.</p>
            <form
              style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "12px" }}
              action="https://example.com/newsletter"
              method="post"
            >
              <input
                aria-label="Email address"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                style={{
                  padding: "12px 16px",
                  borderRadius: "999px",
                  border: "none",
                  flex: "1 1 220px"
                }}
              />
              <button
                type="submit"
                className="cta-button cta-accent"
              >
                Join
              </button>
            </form>
          </div>
        </div>
        <div style={{ marginTop: "40px" }}>
          <small>© {new Date().getFullYear()} Moneywise Academy. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}
