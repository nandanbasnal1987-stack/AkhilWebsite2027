export default function GoliveSection() {
  return (
    <>
      <section className="mo-dial" id="golive" aria-labelledby="gl-h">
        <div className="dl-stick">
          <div className="dl-card">
            <div className="dl-bgs" aria-hidden="true">
              <img className="dl-bg on" src={"https://images.pexels.com/photos/7108325/pexels-photo-7108325.jpeg?auto=compress&cs=tinysrgb&w=1800"} alt="" loading="lazy" />
              <img className="dl-bg" src={"https://images.pexels.com/photos/6010865/pexels-photo-6010865.jpeg?auto=compress&cs=tinysrgb&w=1800"} alt="" loading="lazy" />
              <img className="dl-bg" src={"https://images.pexels.com/photos/5998448/pexels-photo-5998448.jpeg?auto=compress&cs=tinysrgb&w=1800"} alt="" loading="lazy" />
              <img className="dl-bg" src={"https://images.pexels.com/photos/5738735/pexels-photo-5738735.jpeg?auto=compress&cs=tinysrgb&w=1800"} alt="" loading="lazy" />
            </div>
            {" "}
            <div className="dl-hd">
              <h2 id="gl-h">
                {"Live in days, "}
                <span className="grad-c">
                  not months
                </span>
              </h2>
              <p>
                Ready to use soon after you sign up.
              </p>
            </div>
            {" "}
            <div className="dl-dial">
              <svg className="dl-ring" viewBox="0 0 200 200" aria-hidden="true">
                <circle className="dl-tr" cx="100" cy="100" r="88" />
                <circle className="dl-pr" cx="100" cy="100" r="88" pathLength="100" />
              </svg>
              {" "}
              <div className="dl-nodes">
                <span className="dl-n on" style={{ "--a": "0deg" }}>
                  <i>
                    1
                  </i>
                  <em>
                    Sign up
                  </em>
                </span>
                <span className="dl-n" style={{ "--a": "90deg" }}>
                  <i>
                    2
                  </i>
                  <em>
                    We set you up
                  </em>
                </span>
                <span className="dl-n" style={{ "--a": "180deg" }}>
                  <i>
                    3
                  </i>
                  <em>
                    Train your team
                  </em>
                </span>
                <span className="dl-n" style={{ "--a": "270deg" }}>
                  <i>
                    4
                  </i>
                  <em>
                    Go live
                  </em>
                </span>
              </div>
              {" "}
              <div className="dl-ts" aria-live="polite">
                <div className="dl-t on">
                  <span>
                    Step 1 of 4
                  </span>
                  <b>
                    Sign up
                  </b>
                  <small>
                    Pick the modules you need. No lump-sum investment.
                  </small>
                </div>
                <div className="dl-t">
                  <span>
                    Step 2 of 4
                  </span>
                  <b>
                    We set you up
                  </b>
                  <small>
                    Your hospital on a ready, standard database.
                  </small>
                </div>
                <div className="dl-t">
                  <span>
                    Step 3 of 4
                  </span>
                  <b>
                    Train your team
                  </b>
                  <small>
                    Short, hands-on sessions for each role.
                  </small>
                </div>
                <div className="dl-t">
                  <span>
                    Step 4 of 4
                  </span>
                  <b>
                    Go live
                  </b>
                  <small>
                    Open Miracle One in a browser and start.
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
