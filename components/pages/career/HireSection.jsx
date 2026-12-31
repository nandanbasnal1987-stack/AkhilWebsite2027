export default function HireSection() {
  return (
    <>
      <section className="sec ca-hire" id="hire" aria-labelledby="hr-h">
        <div className="wrap">
          <div className="dr-c dr-c-center rv">
            <h2 id="hr-h">
              {"How we hire, "}
              <span className="grad-a">
                step by step
              </span>
            </h2>
            <p className="dr-lead">
              A short, clear process. No surprises.
            </p>
          </div>
          {" "}
          <ol className="khw-l">
            <li className="khw" style={{ "--k": "0" }}>
              <span className="khw-n">
                01
              </span>
              <span className="khw-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 3 10 14M21 3l-7 18-4-7-7-4z" />
                </svg>
              </span>
              <h3>
                Apply online
              </h3>
              <p>
                Pick a role and send your details and resume. It takes a few minutes.
              </p>
            </li>
            <li className="khw" style={{ "--k": "1" }}>
              <span className="khw-n">
                02
              </span>
              <span className="khw-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                  <path d="M14 3v6h6" />
                </svg>
              </span>
              <h3>
                Profile review
              </h3>
              <p>
                Our team reads your application against the role.
              </p>
            </li>
            <li className="khw" style={{ "--k": "2" }}>
              <span className="khw-n">
                03
              </span>
              <span className="khw-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 5h16v11H9l-5 4z" />
                </svg>
              </span>
              <h3>
                Interviews
              </h3>
              <p>
                Shortlisted people meet the team for technical and HR rounds.
              </p>
            </li>
            <li className="khw" style={{ "--k": "3" }}>
              <span className="khw-n">
                04
              </span>
              <span className="khw-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </span>
              <h3>
                Offer
              </h3>
              <p>
                If it is a fit on both sides, we share an offer and a joining date.
              </p>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
