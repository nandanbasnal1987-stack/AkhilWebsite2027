export default function LdJoinSection() {
  return (
    <>
      <section className="ld-join" aria-labelledby="jn-h">
        <div className="wrap">
          <div className="ljn">
            <div>
              <h2 id="jn-h">
                Build healthcare software with us
              </h2>
              <p>
                We are hiring in engineering, AI, product and sales in Gurugram.
              </p>
            </div>
            {" "}
            <div className="ljn-b">
              <a className="btn" href="/career">
                See open roles
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a className="btn btn-o" href="/contact-us">
                Contact us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
