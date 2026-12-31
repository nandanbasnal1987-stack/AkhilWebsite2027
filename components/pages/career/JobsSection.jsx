export default function JobsSection() {
  return (
    <>
      <section className="sec ca-board" id="jobs" aria-labelledby="jb-h">
        <div className="wrap">
          <div className="jb-top rv">
            <div>
              <h2 id="jb-h">
                {"Open roles "}
                <span className="grad-a">
                  at Akhil
                </span>
              </h2>
              <p className="dr-lead">
                <b data-count="">
                  5
                </b>
                {" roles · 10 openings · updated as we hire"}
              </p>
            </div>
            {" "}
            <div className="jb-tools">
              <label className="jb-s">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <span className="ca-vh">
                  Search roles
                </span>
                <input type="search" name="q" placeholder="Search roles or skills" data-q="" autoComplete="off" />
              </label>
              {" "}
              <button className="jb-fbtn" type="button" data-fopen="" aria-controls="jb-f">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 6h16M7 12h10M10 18h4" />
                </svg>
                Filters
                <b data-fn="" hidden />
              </button>
            </div>
          </div>
          {" "}
          <div className="jb-g">
            <aside className="jb-f" id="jb-f" aria-label="Filter roles">
              <div className="jb-fh">
                <b>
                  Filters
                </b>
                <button type="button" className="jb-clr" data-clear="">
                  Clear all
                </button>
                <button type="button" className="jb-fx" data-fclose="" aria-label="Close filters">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
              {" "}
              <fieldset>
                <legend>
                  Team
                </legend>
                <label className="kfc">
                  <input type="checkbox" name="team" value="Engineering" />
                  <span className="kfc-b">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  <span className="kfc-t">
                    Engineering
                  </span>
                  <b className="kfc-n">
                    2
                  </b>
                </label>
                <label className="kfc">
                  <input type="checkbox" name="team" value="AI and data" />
                  <span className="kfc-b">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  <span className="kfc-t">
                    AI and data
                  </span>
                  <b className="kfc-n">
                    1
                  </b>
                </label>
                <label className="kfc">
                  <input type="checkbox" name="team" value="Product and delivery" />
                  <span className="kfc-b">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  <span className="kfc-t">
                    Product and delivery
                  </span>
                  <b className="kfc-n">
                    1
                  </b>
                </label>
                <label className="kfc">
                  <input type="checkbox" name="team" value="Sales and marketing" />
                  <span className="kfc-b">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  <span className="kfc-t">
                    Sales and marketing
                  </span>
                  <b className="kfc-n">
                    1
                  </b>
                </label>
              </fieldset>
              {" "}
              <fieldset>
                <legend>
                  Experience
                </legend>
                <label className="kfc">
                  <input type="checkbox" name="level" value="Mid level" />
                  <span className="kfc-b">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  <span className="kfc-t">
                    Mid level
                    <em>
                      2–4 yrs
                    </em>
                  </span>
                  <b className="kfc-n">
                    2
                  </b>
                </label>
                <label className="kfc">
                  <input type="checkbox" name="level" value="Senior" />
                  <span className="kfc-b">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  <span className="kfc-t">
                    Senior
                    <em>
                      5–8 yrs
                    </em>
                  </span>
                  <b className="kfc-n">
                    1
                  </b>
                </label>
                <label className="kfc">
                  <input type="checkbox" name="level" value="Lead" />
                  <span className="kfc-b">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  <span className="kfc-t">
                    Lead
                    <em>
                      7+ yrs
                    </em>
                  </span>
                  <b className="kfc-n">
                    2
                  </b>
                </label>
              </fieldset>
              {" "}
              <fieldset>
                <legend>
                  Location
                </legend>
                <label className="kfc">
                  <input type="checkbox" name="loc" value="Gurugram" />
                  <span className="kfc-b">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  <span className="kfc-t">
                    Gurugram
                  </span>
                  <b className="kfc-n">
                    5
                  </b>
                </label>
              </fieldset>
              {" "}
              <button className="btn jb-done" type="button" data-fclose="">
                {"Show "}
                <span data-count="">
                  5
                </span>
                {" roles"}
              </button>
            </aside>
            {" "}
            <div className="jb-main">
              <div className="jb-chips" data-chips="" aria-live="polite" />
              {" "}
              <ul className="jb-l" data-list="" />
              {" "}
              <div className="jb-empty" data-empty="" hidden>
                <span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                  </svg>
                </span>
                <h3>
                  No roles match these filters
                </h3>
                <p>
                  Try fewer filters, or send us your resume and we will reach out when something fits.
                </p>
                <div>
                  <button className="btn btn-o" type="button" data-clear="">
                    Clear filters
                  </button>
                  <button className="btn" type="button" data-apply="general">
                    Send your resume
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
