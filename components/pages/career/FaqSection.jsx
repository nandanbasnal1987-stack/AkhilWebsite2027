export default function FaqSection() {
  return (
    <>
      <section className="sec ca-faq" id="faq" aria-labelledby="fq-h">
        <div className="wrap kfq-g">
          <div className="kfq-c">
            <div className="dr-c rv">
              <h2 id="fq-h">
                {"Questions, "}
                <span className="grad-a">
                  answered
                </span>
              </h2>
            </div>
            <div className="kfq-l">
              <details className="kfq" open>
                <summary>
                  Where are the roles based?
                  <i aria-hidden="true" />
                </summary>
                <p>
                  All current openings are at our office in Gurugram, Haryana.
                </p>
              </details>
              <details className="kfq">
                <summary>
                  What will the application ask for?
                  <i aria-hidden="true" />
                </summary>
                <p>
                  Your name, mobile number and email, current and expected package, total experience, notice period and your resume. A cover letter is optional.
                </p>
              </details>
              <details className="kfq">
                <summary>
                  Which resume formats can I upload?
                  <i aria-hidden="true" />
                </summary>
                <p>
                  PDF, DOC or DOCX.
                </p>
              </details>
              <details className="kfq">
                <summary>
                  I don’t see a role that fits me.
                  <i aria-hidden="true" />
                </summary>
                <p>
                  Send a general application with your resume. We will reach out when a matching role opens.
                </p>
              </details>
            </div>
          </div>
          {" "}
          <aside className="kfq-cta rv">
            <figure>
              <img src={"https://images.pexels.com/photos/32866724/pexels-photo-32866724.jpeg?auto=compress&cs=tinysrgb&w=900"} alt="" loading="lazy" />
            </figure>
            <div>
              <h3>
                Didn’t find your role?
              </h3>
              <p>
                Tell us what you do best. We keep your resume and call when something fits.
              </p>
              <button className="btn" type="button" data-apply="general">
                Send your resume
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
