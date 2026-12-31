export default function FaqSection() {
  return (
    <>
      <section className="sec ct-faq" id="faq" aria-labelledby="cq-h">
        <div className="wrap ct-fg">
          <div className="dr-c rv">
            <h2 id="cq-h">
              {"Quick "}
              <span className="grad-a">
                answers
              </span>
            </h2>
            <p className="dr-lead">
              The questions we hear most.
            </p>
          </div>
          {" "}
          <div className="cfq-l">
            <details className="cfq" open>
              <summary>
                I am an existing customer. Where do I get help?
                <i aria-hidden="true" />
              </summary>
              <p>
                Write to support@akhilsystems.com or call +91 84478 46239. Choosing Support in the form above also sends your message to the support team.
              </p>
            </details>
            <details className="cfq">
              <summary>
                Can I see a demo before deciding?
                <i aria-hidden="true" />
              </summary>
              <p>
                Yes. Choose Sales and demo in the form, tell us about your hospital, and an expert will set up a demo around your workflow.
              </p>
            </details>
            <details className="cfq">
              <summary>
                Do you have a team in South India?
                <i aria-hidden="true" />
              </summary>
              <p>
                Yes. Our South India team covers Hyderabad, Chennai, Bengaluru and Kochi. Call +91 84487 99453.
              </p>
            </details>
            <details className="cfq">
              <summary>
                I am looking for a job.
                <i aria-hidden="true" />
              </summary>
              <p>
                See our open roles on the Careers page and apply there. It takes a few minutes.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
