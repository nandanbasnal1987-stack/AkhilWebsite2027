export default function DemoSection() {
  return (
    <>
      <section className="cx-demo" id="demo" aria-labelledby="dm-h">
        <span className="cx-demo-bg" aria-hidden="true">
          <img src={"https://images.pexels.com/photos/8847211/pexels-photo-8847211.jpeg?auto=compress&cs=tinysrgb&w=2200"} alt="" loading="lazy" />
        </span>
        {" "}
        <div className="wrap cx-demo-in">
          <div className="cx-demo-c rv">
            <h2 id="dm-h">
              {"Put your hospital "}
              <span className="grad-c">
                in your pocket
              </span>
            </h2>
            {" "}
            <p>
              See Hospital Insight with your own facilities and numbers.
            </p>
            {" "}
            <a className="cx-ct" href="tel:+919968464439">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
              +91 99684 64439
            </a>
            <a className="cx-ct" href="mailto:sales@akhilsystems.com">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              sales@akhilsystems.com
            </a>
          </div>
          {" "}
          <form className="cx-fm rv" style={{ "--d": ".1s" }} data-demo-form="" noValidate>
            <div className="cx-fm-body">
              <h3>
                Book a demo
              </h3>
              {" "}
              <label>
                <span>
                  Full name
                </span>
                <input name="name" required autoComplete="name" placeholder="Your name" />
              </label>
              {" "}
              <label>
                <span>
                  Hospital or group
                </span>
                <input name="org" required autoComplete="organization" placeholder="Organisation name" />
              </label>
              {" "}
              <div className="cx-fm-2">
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
                  <input name="phone" type="tel" required autoComplete="tel" placeholder="+91" />
                </label>
              </div>
              {" "}
              <label>
                <span>
                  Your role
                </span>
                <select name="role">
                  <option>
                    Chairman or owner
                  </option>
                  <option>
                    CEO or MD
                  </option>
                  <option>
                    CFO or finance
                  </option>
                  <option>
                    COO or operations
                  </option>
                  <option>
                    Other
                  </option>
                </select>
              </label>
              {" "}
              <button className="btn" type="submit">
                Book a demo
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>
            {" "}
            <div className="cx-fm-ok" hidden>
              <span className="cx-fm-ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </span>
              <h3>
                {"Thank you, "}
                <span data-nm="" />
              </h3>
              <p>
                Our team will call you to fix a time.
              </p>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
