export default function VoiceSection() {
  return (
    <>
      <section className="sec mo-sec" id="voice" aria-labelledby="vq-h">
        <div className="wrap">
          <h2 id="vq-h" className="msr">
            {"What "}
            <span className="grad-a">
              doctors say
            </span>
          </h2>
          {" "}
          <figure className="mo-q rv">
            <div className="mo-q-ph">
              <img src={"https://images.pexels.com/photos/27298085/pexels-photo-27298085.jpeg?auto=compress&cs=tinysrgb&w=900"} alt="Portrait of a doctor" loading="lazy" />
              <span className="mo-q-tag">
                Sample quote
              </span>
            </div>
            {" "}
            <blockquote>
              <svg className="mo-q-m" viewBox="0 0 48 36" aria-hidden="true">
                <path d="M0 36V20C0 8 7 1 18 0v7c-6 1-9 5-9 11h9v18zm27 0V20c0-12 7-19 18-20v7c-6 1-9 5-9 11h9v18z" fill="currentColor" />
              </svg>
              {" "}
              <p className="q-words" id="q-words">
                We moved our hospital to Miracle One without buying a single server. My OPD notes, lab reports and bills are on one screen, and I can check them from home.
              </p>
              {" "}
              <figcaption>
                <b>
                  Dr. Name Surname
                </b>
                <span>
                  Medical Director, Hospital name
                </span>
              </figcaption>
            </blockquote>
          </figure>
        </div>
      </section>
    </>
  );
}
