const logoPath =
  "/manus-storage/tomfloral-logo-transparent-1430x354_b18b7a52.png";
const desktopHeroPath =
  "/manus-storage/tomfloral-computer-screen-2_ea46d262.jpg";
const mobileHeroPath =
  "/manus-storage/tomfloral-mobile-screen-2_7cad0d0c.jpg";

export default function Home() {
  return (
    <div className="site-shell">
      <header className="brand-header" aria-label="Tom Floral">
        <img
          className="brand-logo"
          src={logoPath}
          alt="Tom Floral — natural, handcrafted"
        />
      </header>

      <main>
        <section className="title-section" aria-labelledby="page-title">
          <h1 id="page-title" className="page-title">
            Notice of Business Closure: Tom Floral, Inc.
          </h1>
        </section>

        <picture className="hero-picture">
          <source media="(max-width: 767px)" srcSet={mobileHeroPath} />
          <img
            className="hero-image"
            src={desktopHeroPath}
            alt="Tom Floral showroom filled with handmade natural crafts and seasonal decor"
            fetchPriority="high"
          />
        </picture>

        <section className="notice-section" aria-label="Business closure details">
          <article className="notice-content">
            <p className="lead">
              Tom Floral, Inc. officially concluded its business operations on
              September 30, 2026, as we transition into retirement.
            </p>

            <p>
              Since 1986, it has been an absolute privilege to serve as a wholesale
              importer of handmade natural crafts. We are sincerely grateful to our
              many customers, vendors, and business partners for your 40 years of
              trust and support.
            </p>

            <p>
              We are currently completing our final corporate paperwork ahead of our
              official corporate dissolution in December 2026.
            </p>

            <section className="inquiries" aria-labelledby="inquiries-title">
              <h2 id="inquiries-title">Final Administration</h2>
              <p>
                Our deadline for general business inquiry has passed. For outstanding
                corporate matters or critical administrative requests, Tommy Tam is
                reachable directly through Feb 28, 2027:
              </p>
              <address className="contact-details">
                <span>
                  <span className="contact-label">Email</span>
                  <a href="mailto:support@tomfloral.com">support@tomfloral.com</a>
                </span>
                <span className="contact-separator" aria-hidden="true" />
                <span>
                  <span className="contact-label">Phone</span>
                  <a href="tel:+19253606388">925-360-6388</a>
                </span>
              </address>
            </section>

            <p className="thanks">
              Thank you for your decades of partnership. We wish you and your business
              continued success.
            </p>

            <div className="signature">
              <p>Sincerely,</p>
              <p>
                <strong>Tommy Tam</strong>
                <span>Owner, Tom Floral, Inc.</span>
              </p>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}
