export default function FormSection() {
  return (
    <>
      <section className="sec ct-main" id="form" aria-labelledby="fm-h">
        <div className="wrap ct-mg">
          <form className="ctf rv" noValidate data-ctf="">
            <div className="ctf-body">
              <h2 id="fm-h">
                {"Send us "}
                <span className="grad-a">
                  a message
                </span>
              </h2>
              {" "}
              <fieldset className="tp-g">
                <legend>
                  What is this about?
                </legend>
                <label className="tp">
                  <input type="radio" name="topic" value="sales" defaultChecked />
                  <span>
                    Sales and demo
                  </span>
                </label>
                <label className="tp">
                  <input type="radio" name="topic" value="support" />
                  <span>
                    Support
                  </span>
                </label>
                <label className="tp">
                  <input type="radio" name="topic" value="partner" />
                  <span>
                    Partnership
                  </span>
                </label>
                <label className="tp">
                  <input type="radio" name="topic" value="other" />
                  <span>
                    Something else
                  </span>
                </label>
              </fieldset>
              {" "}
              <div className="ctf-note" data-sup="" hidden>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="3.5" />
                  <path d="m5.6 5.6 3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9" />
                </svg>
                <p>
                  {"For urgent issues with a live system, call support on "}
                  <a href="tel:+918447846239">
                    +91 84478 46239
                  </a>
                  {" or write to "}
                  <a href="mailto:support@akhilsystems.com">
                    support@akhilsystems.com
                  </a>
                  .
                </p>
              </div>
              {" "}
              <div className="ctf-2">
                <label>
                  <span>
                    Full name
                  </span>
                  <input name="name" required autoComplete="name" placeholder="Your name" />
                </label>
                {" "}
                <label>
                  <span>
                    Hospital or clinic
                  </span>
                  <input name="hospitalName" required autoComplete="organization" placeholder="Organisation name" />
                </label>
              </div>
              {" "}
              <div className="ctf-2">
                <label>
                  <span>
                    Work email
                  </span>
                  <input name="email" type="email" required autoComplete="email" placeholder="name@hospital.com" />
                </label>
                {" "}
                <label>
                  <span>
                    Phone
                  </span>
                  <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="+91" />
                </label>
              </div>
              {" "}
              <fieldset className="pc-g" data-int="">
                <legend>
                  {"Interested in "}
                  <em>
                    optional
                  </em>
                </legend>
                <label className="cpc">
                  <input type="checkbox" name="interest" value="Miracle HIS" />
                  <span>
                    Miracle HIS
                  </span>
                </label>
                <label className="cpc">
                  <input type="checkbox" name="interest" value="Miracle One (cloud)" />
                  <span>
                    Miracle One (cloud)
                  </span>
                </label>
                <label className="cpc">
                  <input type="checkbox" name="interest" value="Augastam HIS" />
                  <span>
                    Augastam HIS
                  </span>
                </label>
                <label className="cpc">
                  <input type="checkbox" name="interest" value="Augastam Clinic" />
                  <span>
                    Augastam Clinic
                  </span>
                </label>
                <label className="cpc">
                  <input type="checkbox" name="interest" value="Miracle LIS / RIS" />
                  <span>
                    Miracle LIS / RIS
                  </span>
                </label>
                <label className="cpc">
                  <input type="checkbox" name="interest" value="Mobile apps" />
                  <span>
                    Mobile apps
                  </span>
                </label>
                <label className="cpc">
                  <input type="checkbox" name="interest" value="AUGNITY AI" />
                  <span>
                    AUGNITY AI
                  </span>
                </label>
              </fieldset>
              {" "}
              <label>
                <span>
                  What are you looking for?
                </span>
                <textarea name="message" required rows="4" placeholder="Tell us about your hospital and what you need" />
              </label>
              {" "}
              <div className="ctf-ft">
                <button className="btn" type="submit">
                  Send message
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
                <small>
                  By sending, you agree to be contacted by Akhil Systems about your enquiry.
                </small>
              </div>
            </div>
            {" "}
            <div className="ctf-ok" hidden>
              <span className="ok-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </span>
              <h3>
                {"Thank you, "}
                <span data-nm="" />
              </h3>
              <p>
                {"Your message has reached our "}
                <b data-team="">
                  sales
                </b>
                {" team. An expert will contact you soon."}
              </p>
              <button className="btn btn-o" type="button" data-again="">
                Send another message
              </button>
            </div>
          </form>
          {" "}
          <aside className="ct-side">
            <div className="ccs cs-s rv" style={{ "--d": ".1s" }}>
              <h3>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 17l6-6 4 4 8-8" />
                  <path d="M14 7h7v7" />
                </svg>
                Sales
              </h3>
              {" "}
              <a className="cs-m" href="mailto:sales@akhilsystems.com">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                sales@akhilsystems.com
              </a>
              <button className="cs-cp" type="button" data-copy="sales@akhilsystems.com" aria-label="Copy sales email">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="12" height="12" rx="2" />
                  <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                </svg>
              </button>
              {" "}
              <ul className="cs-l">
                <li>
                  <a href="tel:+919968464439">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                    </svg>
                    +91 99684 64439
                  </a>
                </li>
                <li>
                  <a href="tel:+918791798751">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                    </svg>
                    +91 87917 98751
                  </a>
                </li>
                <li>
                  <a href="tel:+918448535001">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                    </svg>
                    +91 84485 35001
                  </a>
                </li>
                <li>
                  <a href="tel:+919953188908">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                    </svg>
                    +91 99531 88908
                  </a>
                </li>
              </ul>
              {" "}
              <p className="cs-south">
                {"South India "}
                <a href="tel:+918448799453">
                  +91 84487 99453
                </a>
              </p>
            </div>
            {" "}
            <div className="ccs cs-h rv" style={{ "--d": ".2s" }}>
              <h3>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="3.5" />
                  <path d="m5.6 5.6 3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9" />
                </svg>
                Customer support
              </h3>
              {" "}
              <a className="cs-m" href="mailto:support@akhilsystems.com">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                support@akhilsystems.com
              </a>
              <button className="cs-cp" type="button" data-copy="support@akhilsystems.com" aria-label="Copy support email">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="12" height="12" rx="2" />
                  <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                </svg>
              </button>
              {" "}
              <ul className="cs-l">
                <li>
                  <a href="tel:+918447846239">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                    </svg>
                    +91 84478 46239
                  </a>
                </li>
              </ul>
            </div>
            {" "}
            <div className="ccs cs-n rv" style={{ "--d": ".3s" }}>
              <h3>
                What happens next
              </h3>
              <ol className="nx">
                <li>
                  <span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                      <path d="M14 3v6h6" />
                    </svg>
                  </span>
                  <div>
                    <b>
                      We read your message
                    </b>
                    <small>
                      It goes straight to the right team.
                    </small>
                  </div>
                </li>
                <li>
                  <span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                    </svg>
                  </span>
                  <div>
                    <b>
                      An expert calls you
                    </b>
                    <small>
                      To understand your hospital and what you need.
                    </small>
                  </div>
                </li>
                <li>
                  <span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="12" rx="2" />
                      <path d="M8 20h8M12 16v4" />
                    </svg>
                  </span>
                  <div>
                    <b>
                      We show you the product
                    </b>
                    <small>
                      A demo built around your workflow.
                    </small>
                  </div>
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
