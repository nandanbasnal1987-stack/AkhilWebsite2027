export default function DemoSection() {
  return (
    <>
      <section className="mo-demo" id="demo" aria-labelledby="dm-h">
        <span className="mo-demo-bg" aria-hidden="true">
          <img src={"https://images.pexels.com/photos/7335565/pexels-photo-7335565.jpeg?auto=compress&cs=tinysrgb&w=2200"} alt="" loading="lazy" />
        </span>
        {" "}
        <div className="wrap mo-demo-in">
          <div className="mo-demo-c rv">
            <h2 id="dm-h">
              {"See Miracle One "}
              <span className="grad-c">
                in your hospital
              </span>
            </h2>
            {" "}
            <p>
              Trusted by 50+ hospitals on cloud.
            </p>
            {" "}
            <a className="mo-ct" href="tel:+918447846239">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
              +91 84478 46239
            </a>
            <a className="mo-ct" href="mailto:moc@akhilsystems.com">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              moc@akhilsystems.com
            </a>
          </div>
          {" "}
          <form className="mo-fm rv" style={{ "--d": ".1s" }} data-demo-form="" noValidate>
            <div className="mo-fm-body">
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
                  Hospital or clinic
                </span>
                <input name="org" required autoComplete="organization" placeholder="Facility name" />
              </label>
              {" "}
              <div className="mo-fm-2">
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
                  Facility type
                </span>
                <select name="type">
                  <option>
                    Hospital
                  </option>
                  <option>
                    Clinic
                  </option>
                  <option>
                    Diagnostic centre
                  </option>
                  <option>
                    Nursing home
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
            <div className="mo-fm-ok" hidden>
              <span className="mo-fm-ic">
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
