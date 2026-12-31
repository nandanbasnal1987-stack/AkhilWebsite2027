export default function HeroSection() {
  return (
    <>
      <section className="mo-hero" id="hero" aria-labelledby="mo-h">
        <span className="mo-aur" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {" "}
        <div className="wrap mo-hg">
          <div className="mo-hc">
            <h1 id="mo-h" className="rv" style={{ "--d": ".05s" }}>
              {"Your whole hospital, "}
              <span className="grad-a">
                on the cloud.
              </span>
            </h1>
            {" "}
            <p className="rv" style={{ "--d": ".1s" }}>
              Run OPD, IPD, lab, radiology, pharmacy and billing from any browser. No servers to buy.
            </p>
            {" "}
            <div className="mo-cta rv" style={{ "--d": ".15s" }}>
              <a className="btn" href="#demo">
                Book a demo
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a className="btn btn-o" href="#products">
                See the products
              </a>
            </div>
          </div>
          {" "}
          <div className="mo-hv rv" style={{ "--d": ".15s" }}>
            <figure className="mo-ph">
              <img src={"https://images.pexels.com/photos/5738735/pexels-photo-5738735.jpeg?auto=compress&cs=tinysrgb&w=1400"} alt="A doctor in a modern hospital with computers running Miracle One" />
            </figure>
            {" "}
            <div className="mo-cloud" aria-hidden="true">
              <span className="mo-cloud-r" />
              <svg className="mo-mark lg" viewBox="0 0 64 44" aria-hidden="true">
                <circle cx="38" cy="16" r="13" fill="#4CB050" />
                <circle cx="21" cy="26" r="17" fill="#5B57C9" opacity=".95" />
                <circle cx="46" cy="28" r="14" fill="#E0505A" opacity=".92" />
              </svg>
              <b>
                Synced
              </b>
            </div>
            {" "}
            <svg className="mo-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M30 56 C46 40 60 30 78 18" />
              <path d="M30 72 C50 58 64 40 78 18" />
              <path d="M30 88 C54 74 70 50 78 18" />
            </svg>
            {" "}
            <div className="mo-feed" aria-label="Live activity syncing to Miracle One">
              <div className="mo-ev mo-ev-b" style={{ "--k": "0" }}>
                <span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21a8 8 0 0 1 16 0" />
                  </svg>
                </span>
                <span>
                  <b>
                    OPD
                  </b>
                  <small>
                    Token A-24 registered
                  </small>
                </span>
                <i className="mo-sync">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5L20 7" />
                  </svg>
                </i>
              </div>
              <div className="mo-ev mo-ev-g" style={{ "--k": "1" }}>
                <span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3" />
                    <path d="M7.5 15h9" />
                  </svg>
                </span>
                <span>
                  <b>
                    Lab
                  </b>
                  <small>
                    CBC report ready
                  </small>
                </span>
                <i className="mo-sync">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5L20 7" />
                  </svg>
                </i>
              </div>
              <div className="mo-ev mo-ev-r" style={{ "--k": "2" }}>
                <span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
                    <path d="M9 8h6M9 12h6" />
                  </svg>
                </span>
                <span>
                  <b>
                    Billing
                  </b>
                  <small>
                    ₹1,240 paid
                  </small>
                </span>
                <i className="mo-sync">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5L20 7" />
                  </svg>
                </i>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
