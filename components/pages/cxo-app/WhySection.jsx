export default function WhySection() {
  return (
    <>
      <section className="sec cx-sec" id="why" aria-labelledby="why-h">
        <div className="wrap">
          <div className="dr-c dr-c-center rv">
            <h2 id="why-h">
              {"Leaders need answers, "}
              <span className="grad-a">
                fast.
              </span>
            </h2>
          </div>
          {" "}
          <div className="cx-qs" aria-hidden="true">
            <span className="cx-q q1">
              How much did we collect today?
            </span>
            <span className="cx-q q2">
              Which departments are growing?
            </span>
          </div>
          {" "}
          <ol className="stp-l">
            <li className="stp" style={{ "--s": "0" }}>
              <span className="stp-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </span>
              <b>
                Waiting on departments
              </b>
              <small>
                Every number needs a call or an email to someone else.
              </small>
            </li>
            <li className="stp" style={{ "--s": "1" }}>
              <span className="stp-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                  <path d="M14 3v6h6M8 13h8M8 17h5" />
                </svg>
              </span>
              <b>
                End-of-day reports
              </b>
              <small>
                By the time the report arrives, the day is already over.
              </small>
            </li>
            <li className="stp" style={{ "--s": "2" }}>
              <span className="stp-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="12" rx="2" />
                  <path d="M8 20h8M12 16v4" />
                </svg>
              </span>
              <b>
                Stuck at the desktop
              </b>
              <small>
                The figures live on a computer in the office, not with you.
              </small>
            </li>
            <li className="stp stp-a" style={{ "--s": "3" }}>
              <span className="stp-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
                  <path d="M11 18.5h2" />
                </svg>
              </span>
              <b>
                Hospital Insight
              </b>
              <small>
                Every key number, live, on your phone.
              </small>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
