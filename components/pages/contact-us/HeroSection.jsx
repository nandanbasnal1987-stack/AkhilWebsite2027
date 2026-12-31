export default function HeroSection() {
  return (
    <>
      <section className="ct-hero" id="hero" aria-labelledby="ct-h">
        <div className="ct-top">
          <span className="ct-hbg" aria-hidden="true">
            <img src={"https://images.pexels.com/photos/8866740/pexels-photo-8866740.jpeg?auto=compress&cs=tinysrgb&w=2200"} alt="" />
          </span>
          {" "}
          <div className="wrap">
            <div className="ct-hc">
              <span className="ct-kick rv">
                <i />
                Sales · Support · Careers · Partners
              </span>
              {" "}
              <h1 id="ct-h">
                {"How can we "}
                <span className="grad-a">
                  help you?
                </span>
              </h1>
              {" "}
              <p className="rv" style={{ "--d": ".15s" }}>
                Pick what you need. The right team gets back to you, whether you are planning a new system or need help with the one you run.
              </p>
            </div>
          </div>
        </div>
        {" "}
        <div className="wrap">
          <div className="rt-g">
            <article className="rt rt-sales" style={{ "--k": "0" }}>
              <span className="rt-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 17l6-6 4 4 8-8" />
                  <path d="M14 7h7v7" />
                </svg>
              </span>
              <h2>
                Talk to sales
              </h2>
              <p>
                Plan a new HIS, clinic, lab or app rollout and book a demo.
              </p>
              <div className="rt-c">
                <a href="mailto:sales@akhilsystems.com">
                  sales@akhilsystems.com
                </a>
              </div>
              <a className="rt-go" href="#form" data-topic="sales">
                Book a demo
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </article>
            <article className="rt rt-support" style={{ "--k": "1" }}>
              <span className="rt-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="3.5" />
                  <path d="m5.6 5.6 3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9" />
                </svg>
              </span>
              <h2>
                Get support
              </h2>
              <p>
                Already a customer? Reach our support team for help with your system.
              </p>
              <div className="rt-c">
                <a href="mailto:support@akhilsystems.com">
                  support@akhilsystems.com
                </a>
                <a href="tel:+918447846239">
                  +91 84478 46239
                </a>
              </div>
              <a className="rt-go" href="#form" data-topic="support">
                Raise a request
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </article>
            <article className="rt rt-careers" style={{ "--k": "2" }}>
              <span className="rt-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="7" width="18" height="13" rx="2" />
                  <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
                </svg>
              </span>
              <h2>
                Join the team
              </h2>
              <p>
                Explore open roles in engineering, AI, product and sales.
              </p>
              <div className="rt-c">
                <span>
                  5 open roles in Gurugram
                </span>
              </div>
              <a className="rt-go" href="/career">
                See open roles
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </article>
            <article className="rt rt-partner" style={{ "--k": "3" }}>
              <span className="rt-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m11 17 2 2a1.4 1.4 0 0 0 2-2" />
                  <path d="m14 14 2.5 2.5a1.4 1.4 0 0 0 2-2l-3.9-3.9a2 2 0 0 0-2.8 0l-.9.9a1.4 1.4 0 0 1-2-2l2.8-2.8a5 5 0 0 1 6.1-.7l.5.3a3 3 0 0 0 2 .4L22 6" />
                  <path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1.4 1.4 0 0 0 2-2M3 4h8" />
                </svg>
              </span>
              <h2>
                Partner with us
              </h2>
              <p>
                Resell, implement or integrate with Akhil products in your region.
              </p>
              <div className="rt-c">
                <span>
                  For resellers and integrators
                </span>
              </div>
              <a className="rt-go" href="partner.html">
                Become a partner
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
