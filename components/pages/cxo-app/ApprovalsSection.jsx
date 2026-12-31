export default function ApprovalsSection() {
  return (
    <>
      <section className="sec cx-sec cx-ap" id="approvals" aria-labelledby="ap-h">
        <div className="wrap ap-g">
          <div className="ap-c">
            <div className="dr-c rv">
              <h2 id="ap-h">
                {"Approvals that "}
                <span className="grad-a">
                  don't wait for you
                </span>
              </h2>
              <p className="dr-lead">
                Requests that used to sit until you were back at your desk now reach you wherever you are.
              </p>
            </div>
            {" "}
            <ol className="tc-l">
              <li className="tc" style={{ "--k": "0" }}>
                <span className="tc-n">
                  01
                </span>
                <span className="tc-i">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 4h16v12H8l-4 4z" />
                    <path d="M8 9h8M8 12h5" />
                  </svg>
                </span>
                <b>
                  Billing raises a request
                </b>
                <small>
                  A discount, refund or concession needs your sign-off.
                </small>
              </li>
              <li className="tc" style={{ "--k": "1" }}>
                <span className="tc-n">
                  02
                </span>
                <span className="tc-i">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" />
                    <path d="M10 20a2 2 0 0 0 4 0" />
                  </svg>
                </span>
                <b>
                  It lands on your phone
                </b>
                <small>
                  See the total, the discount and the payer at a glance.
                </small>
              </li>
              <li className="tc" style={{ "--k": "2" }}>
                <span className="tc-n">
                  03
                </span>
                <span className="tc-i">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 11V5a2 2 0 0 1 4 0v6" />
                    <path d="M13 9a2 2 0 0 1 4 0v3a7 7 0 0 1-7 7h-.5A5.5 5.5 0 0 1 4 13.5V12a2 2 0 0 1 4 0" />
                  </svg>
                </span>
                <b>
                  Approve or reject in one tap
                </b>
                <small>
                  Read the reason first, then decide. Billing carries on.
                </small>
              </li>
            </ol>
          </div>
          {" "}
          <div className="ap-v rv">
            <div className="cph cx-aphone">
              <div className="cph-s">
                <img className="ap-s on" src="/media/2f0fee2416.webp" alt="Approval request in Hospital Insight: total amount, discount amount and payer name with approve and reject buttons" loading="lazy" />
                <img className="ap-s" src="/media/ca0f9d19f9.webp" alt="The reason for the request, shown before approving" loading="lazy" />
                <span className="ap-tap" aria-hidden="true" />
              </div>
            </div>
            {" "}
            <div className="ap-ok" aria-hidden="true">
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </span>
              <b>
                Approved
              </b>
              <small>
                Billing notified
              </small>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
