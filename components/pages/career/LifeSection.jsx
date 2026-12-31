export default function LifeSection() {
  return (
    <>
      <section className="sec ca-life" id="life" aria-labelledby="lf-h">
        <div className="wrap">
          <div className="dr-c dr-c-center rv">
            <h2 id="lf-h">
              {"Why build "}
              <span className="grad-a">
                your career here
              </span>
            </h2>
            <p className="dr-lead">
              Real products, real hospitals, and the room to grow with them.
            </p>
          </div>
          {" "}
          <div className="lf-g">
            <article className="lf lf-big">
              <figure>
                <img src={"https://images.pexels.com/photos/6805155/pexels-photo-6805155.jpeg?auto=compress&cs=tinysrgb&w=1300"} alt="Akhil-style product team discussing ideas around a table" loading="lazy" />
              </figure>
              <div className="lf-t">
                <span className="lf-i">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
                  </svg>
                </span>
                <h3>
                  Work that reaches patients
                </h3>
                <p>
                  What you build runs inside hospitals, clinics and labs, from registration to the discharge summary.
                </p>
              </div>
            </article>
            {" "}
            <article className="lf lf-ai">
              <img className="lf-bg" src={"https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1000"} alt="" loading="lazy" />
              <span className="lf-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
                </svg>
              </span>
              <h3>
                Build with AI
              </h3>
              <p>
                Work on AUGNITY: Scribe, OCR, visit summaries and ambient AI inside our HIS.
              </p>
              <ul className="lf-tags">
                <li>
                  LLMs
                </li>
                <li>
                  Agents
                </li>
                <li>
                  OCR
                </li>
                <li>
                  Speech
                </li>
              </ul>
            </article>
            {" "}
            <article className="lf lf-yr">
              <b className="lf-num">
                1994
              </b>
              <h3>
                Learn from three decades
              </h3>
              <p>
                Healthcare IT is all we do. You learn the domain from people who have built it since 1994.
              </p>
            </article>
            {" "}
            <article className="lf lf-ph">
              <figure>
                <img src={"https://images.pexels.com/photos/6804073/pexels-photo-6804073.jpeg?auto=compress&cs=tinysrgb&w=1000"} alt="Developers working together at their desks" loading="lazy" />
              </figure>
              <div className="lf-t">
                <span className="lf-i">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 17l6-6 4 4 8-8" />
                    <path d="M14 7h7v7" />
                  </svg>
                </span>
                <h3>
                  Grow with the company
                </h3>
                <p>
                  Growth opportunities across products, from web to mobile to cloud.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
