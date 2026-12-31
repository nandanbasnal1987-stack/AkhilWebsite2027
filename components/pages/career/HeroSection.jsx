export default function HeroSection() {
  return (
    <>
      <section className="ca-hero" id="hero" aria-labelledby="ca-h">
        <span className="ca-hbg" aria-hidden="true">
          <img src={"https://images.pexels.com/photos/39342696/pexels-photo-39342696.jpeg?auto=compress&cs=tinysrgb&w=2200"} alt="" />
        </span>
        {" "}
        <div className="wrap ca-hg">
          <div className="ca-hc">
            <span className="ca-kick rv">
              <i />
              We are hiring · 10 openings
            </span>
            {" "}
            <h1 id="ca-h">
              {"Build the software "}
              <span className="grad-a">
                that runs hospitals
              </span>
            </h1>
            {" "}
            <p className="rv" style={{ "--d": ".15s" }}>
              Join the team behind Miracle HIS, Augastam and AUGNITY AI. Find your role, read what it involves, and apply in a few minutes.
            </p>
            {" "}
            <form className="ca-search rv" style={{ "--d": ".25s" }} role="search" data-hsearch="">
              <label className="ksf">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <span className="ca-vh">
                  Search roles
                </span>
                <input name="q" type="search" placeholder="Role or skill, like React or sales" autoComplete="off" />
              </label>
              {" "}
              <label className="ksl">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <span className="ca-vh">
                  Location
                </span>
                <select name="loc">
                  <option value="">
                    All locations
                  </option>
                  <option>
                    Gurugram
                  </option>
                </select>
              </label>
              {" "}
              <button className="btn" type="submit">
                Search jobs
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
