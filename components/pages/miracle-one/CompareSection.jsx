export default function CompareSection() {
  return (
    <>
      <section className="sec mo-sec mo-cmp" id="compare" aria-labelledby="cp-h">
        <div className="cmp-stick">
          <div className="wrap">
            <div className="dr-c dr-c-center rv">
              <h2 id="cp-h">
                {"Drop the server room. "}
                <span className="grad-a">
                  Keep the care.
                </span>
              </h2>
              <p className="dr-lead">
                Scroll to clear the server room away, or drag the handle.
              </p>
            </div>
            {" "}
            <div className="mba rv" data-ba="" style={{ "--x": "50%" }}>
              <figure className="mba-side mba-new">
                <img src={"https://images.pexels.com/photos/8376306/pexels-photo-8376306.jpeg?auto=compress&cs=tinysrgb&w=1600"} alt="A doctor working on Miracle One from a laptop" loading="lazy" />
                <div className="mba-tag">
                  <b>
                    <svg className="mo-mark sm" viewBox="0 0 64 44" aria-hidden="true">
                      <circle cx="38" cy="16" r="13" fill="#4CB050" />
                      <circle cx="21" cy="26" r="17" fill="#5B57C9" opacity=".95" />
                      <circle cx="46" cy="28" r="14" fill="#E0505A" opacity=".92" />
                    </svg>
                    Miracle One
                  </b>
                  <ul>
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m5 12 5 5L20 7" />
                      </svg>
                      No server hardware
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m5 12 5 5L20 7" />
                      </svg>
                      Low maintenance
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m5 12 5 5L20 7" />
                      </svg>
                      Scales as you grow
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m5 12 5 5L20 7" />
                      </svg>
                      Open anywhere, 24x7
                    </li>
                  </ul>
                </div>
              </figure>
              {" "}
              <figure className="mba-side mba-old">
                <img src={"https://images.pexels.com/photos/5408005/pexels-photo-5408005.jpeg?auto=compress&cs=tinysrgb&w=1600"} alt="A server room with rows of racks" loading="lazy" />
                <div className="mba-tag">
                  <b>
                    On-site servers
                  </b>
                  <ul>
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                        <path d="M7 7l10 10M17 7 7 17" />
                      </svg>
                      Servers to buy
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                        <path d="M7 7l10 10M17 7 7 17" />
                      </svg>
                      An IT team to run them
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                        <path d="M7 7l10 10M17 7 7 17" />
                      </svg>
                      Upgrades and downtime
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                        <path d="M7 7l10 10M17 7 7 17" />
                      </svg>
                      Works only on site
                    </li>
                  </ul>
                </div>
              </figure>
              {" "}
              <div className="mba-h" role="slider" tabIndex="0" aria-label="Compare on-site servers with Miracle One" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
                <span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
