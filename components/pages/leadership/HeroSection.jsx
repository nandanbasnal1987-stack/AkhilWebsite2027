export default function HeroSection() {
  return (
    <>
      <section className="ld-hero" id="hero" aria-labelledby="ld-h">
        <span className="ld-hbg" aria-hidden="true">
          <img src={"https://images.pexels.com/photos/14527417/pexels-photo-14527417.jpeg?auto=compress&cs=tinysrgb&w=2400"} alt="" />
        </span>
        {" "}
        <div className="wrap ld-hg">
          <div className="ld-hc">
            <span className="ld-kick rv">
              Our leadership
            </span>
            {" "}
            <h1 id="ld-h">
              {"Our strength lies "}
              <span className="grad-a">
                in our people
              </span>
            </h1>
            {" "}
            <p className="rv" style={{ "--d": ".15s" }}>
              Driven by expertise, united by purpose. Meet the people building smarter healthcare, together.
            </p>
            {" "}
            <div className="ld-cta rv" style={{ "--d": ".25s" }}>
              <a className="btn" href="#leaders">
                Meet the team
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a className="btn btn-o" href="/career">
                Explore careers
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
