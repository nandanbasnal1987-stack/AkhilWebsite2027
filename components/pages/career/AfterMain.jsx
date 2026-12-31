export default function AfterMain() {
  return (
    <>
      <div className="jd-scrim" data-dclose="" hidden />
      <aside className="jd" id="jd" role="dialog" aria-modal="true" aria-labelledby="jd-h" hidden>
        <header className="jd-hd">
          <button type="button" className="jd-x" data-dclose="" aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
          <span className="jd-team" data-d="team" />
          <h2 id="jd-h" data-d="title" />
          {" "}
          <ul className="jd-meta">
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              <span data-d="loc" />
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
              </svg>
              <span data-d="exp" />
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6" />
              </svg>
              <span data-d="open" />
            </li>
          </ul>
        </header>
        {" "}
        <div className="jd-bd" data-d="body" />
        {" "}
        <footer className="jd-ft">
          <button className="btn" type="button" data-apply-cur="">
            Apply for this role
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
          <button className="jd-share" type="button" data-share="">
            Copy link
          </button>
        </footer>
      </aside>
      <div className="ap-scrim" data-aclose="" hidden />
      <div className="apd" id="apd" role="dialog" aria-modal="true" aria-labelledby="apd-h" hidden>
        <form className="apf" noValidate data-apf="">
          <header className="apf-hd">
            <div>
              <small>
                Applying for
              </small>
              <h2 id="apd-h" data-a="title" />
            </div>
            <button type="button" className="jd-x" data-aclose="" aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </header>
          {" "}
          <ol className="apf-st" aria-label="Steps">
            <li className="on">
              You
            </li>
            <li>
              Experience
            </li>
            <li>
              Resume
            </li>
          </ol>
          {" "}
          <div className="apf-bd">
            <fieldset className="apf-p on" data-p="0">
              <legend className="ca-vh">
                About you
              </legend>
              {" "}
              <div className="apf-2">
                <label>
                  <span>
                    First name
                  </span>
                  <input name="firstName" required autoComplete="given-name" />
                </label>
                <label>
                  <span>
                    Last name
                  </span>
                  <input name="lastName" required autoComplete="family-name" />
                </label>
              </div>
              {" "}
              <label>
                <span>
                  Mobile number
                </span>
                <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="+91" />
              </label>
              {" "}
              <label>
                <span>
                  Email
                </span>
                <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
              </label>
              {" "}
              <label>
                <span>
                  Role
                </span>
                <select name="designation" required data-role="">
                  <option value="">
                    Choose a role
                  </option>
                  <option value="ai-solutions-architect">
                    AI Solutions Architect
                  </option>
                  <option value="tl-mern-full-stack">
                    Team Lead, MERN Full Stack
                  </option>
                  <option value="lead-scrum-master">
                    Lead Scrum Master
                  </option>
                  <option value="nodejs-api-developer">
                    Node.js API Developer
                  </option>
                  <option value="marketing-executive">
                    Marketing Executive
                  </option>
                  <option value="general">
                    General application
                  </option>
                </select>
              </label>
            </fieldset>
            {" "}
            <fieldset className="apf-p" data-p="1">
              <legend className="ca-vh">
                Experience
              </legend>
              {" "}
              <div className="apf-2">
                <label>
                  <span>
                    Total experience
                  </span>
                  <input name="totalExperience" required placeholder="e.g. 4 years" />
                </label>
                <label>
                  <span>
                    Notice period
                  </span>
                  <input name="noticePeriod" required placeholder="e.g. 30 days" />
                </label>
              </div>
              {" "}
              <div className="apf-2">
                <label>
                  <span>
                    Current package
                  </span>
                  <input name="currentPackage" required placeholder="e.g. 8 LPA" />
                </label>
                <label>
                  <span>
                    Expected package
                  </span>
                  <input name="expectedPackage" required placeholder="e.g. 10 LPA" />
                </label>
              </div>
            </fieldset>
            {" "}
            <fieldset className="apf-p" data-p="2">
              <legend className="ca-vh">
                Resume
              </legend>
              {" "}
              <label className="apf-up" data-drop="">
                <input type="file" name="resume" accept=".pdf,.doc,.docx" required />
                <span className="up-i">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 16V4M7 9l5-5 5 5" />
                    <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
                  </svg>
                </span>
                <b data-fname="">
                  Upload your resume
                </b>
                <small>
                  PDF, DOC or DOCX · drag and drop or click
                </small>
              </label>
              {" "}
              <label>
                <span>
                  {"Cover letter "}
                  <em>
                    optional
                  </em>
                </span>
                <textarea name="coverLetter" rows="4" placeholder="A few lines on why this role" />
              </label>
            </fieldset>
            {" "}
            <div className="apf-ok" hidden>
              <span className="apf-oki">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </span>
              <h3>
                Application sent
              </h3>
              <p>
                {"Thank you, "}
                <b data-nm="" />
                . Our team will review it and get in touch.
              </p>
              <button className="btn btn-o" type="button" data-aclose="">
                Back to roles
              </button>
            </div>
          </div>
          {" "}
          <footer className="apf-ft">
            <button className="apf-back" type="button" data-back="" hidden>
              Back
            </button>
            <span className="apf-n" data-stepn="">
              Step 1 of 3
            </span>
            <button className="btn" type="button" data-next="">
              Continue
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </footer>
        </form>
      </div>
    </>
  );
}
