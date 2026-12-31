export default function TourSection() {
  return (
    <>
      <section className="cx-flow" id="tour" aria-labelledby="tour-h">
        <div className="fl-stick">
          <div className="wrap fl-w">
            <div className="dr-c dr-c-center rv">
              <h2 id="tour-h">
                {"Every key number, "}
                <span className="grad-a">
                  one tap away
                </span>
              </h2>
            </div>
            {" "}
            <div className="fl-g">
              <div className="fl-side">
                <div className="fl-tabs" role="tablist" aria-label="App screens" aria-orientation="vertical">
                  <button className="fl-tb on" type="button" data-k="0">
                    <b>
                      01
                    </b>
                    <span>
                      Trends
                    </span>
                    <i aria-hidden="true" />
                  </button>
                  <button className="fl-tb" type="button" data-k="1">
                    <b>
                      02
                    </b>
                    <span>
                      Breakup
                    </span>
                    <i aria-hidden="true" />
                  </button>
                  <button className="fl-tb" type="button" data-k="2">
                    <b>
                      03
                    </b>
                    <span>
                      Filters
                    </span>
                    <i aria-hidden="true" />
                  </button>
                  <button className="fl-tb" type="button" data-k="3">
                    <b>
                      04
                    </b>
                    <span>
                      Top 10 · Bottom 10
                    </span>
                    <i aria-hidden="true" />
                  </button>
                  <button className="fl-tb" type="button" data-k="4">
                    <b>
                      05
                    </b>
                    <span>
                      Graph view
                    </span>
                    <i aria-hidden="true" />
                  </button>
                  <button className="fl-tb" type="button" data-k="5">
                    <b>
                      06
                    </b>
                    <span>
                      Analytics
                    </span>
                    <i aria-hidden="true" />
                  </button>
                </div>
                {" "}
                <div className="fl-cap" aria-live="polite">
                  <div className="fl-tx on">
                    <h3>
                      Trends
                    </h3>
                    <p>
                      Pick facilities and a date range, then switch between Financial, Operational and SCM. Collection, revenue, refunds, discounts, outstanding and unbilled revenue on one screen.
                    </p>
                  </div>
                  <div className="fl-tx">
                    <h3>
                      Breakup
                    </h3>
                    <p>
                      Tap any card, such as Collection, to see its full breakup: card, cash, UPI, online and more, with the total at the bottom.
                    </p>
                  </div>
                  <div className="fl-tx">
                    <h3>
                      Filters
                    </h3>
                    <p>
                      Choose a parameter like collection, revenue, outstanding, discount or refund, a sub-parameter like payment mode, and any time from today to this year.
                    </p>
                  </div>
                  <div className="fl-tx">
                    <h3>
                      Top 10 · Bottom 10
                    </h3>
                    <p>
                      See which departments and services bring in the most, and which bring in the least, with one toggle.
                    </p>
                  </div>
                  <div className="fl-tx">
                    <h3>
                      Graph view
                    </h3>
                    <p>
                      The same data as a chart. Switch between day, week, month and year to read the trend at a glance.
                    </p>
                  </div>
                  <div className="fl-tx">
                    <h3>
                      Analytics
                    </h3>
                    <p>
                      Compare any day with month-to-date and year-to-date: revenue, OPD consultations, admissions, discharges, occupancy and more.
                    </p>
                  </div>
                </div>
              </div>
              {" "}
              <div className="fl-main">
                <div className="fl-stage" aria-hidden="true">
                  <span className="fl-glow" />
                  <div className="fl-it" data-k="0">
                    <div className="cph ">
                      <div className="cph-s">
                        <img src="/media/57da51df05.webp" alt="Hospital Insight Trends screen" loading="lazy" />
                      </div>
                    </div>
                  </div>
                  <div className="fl-it" data-k="1">
                    <div className="cph ">
                      <div className="cph-s">
                        <img src="/media/c957e92f13.webp" alt="Hospital Insight Breakup screen" loading="lazy" />
                      </div>
                    </div>
                  </div>
                  <div className="fl-it" data-k="2">
                    <div className="cph ">
                      <div className="cph-s">
                        <img src="/media/0f4e207e98.webp" alt="Hospital Insight Filters screen" loading="lazy" />
                      </div>
                    </div>
                  </div>
                  <div className="fl-it" data-k="3">
                    <div className="cph ">
                      <div className="cph-s">
                        <img src="/media/bed0c1831d.webp" alt="Hospital Insight Top 10 · Bottom 10 screen" loading="lazy" />
                      </div>
                    </div>
                  </div>
                  <div className="fl-it" data-k="4">
                    <div className="cph ">
                      <div className="cph-s">
                        <img src="/media/024fb9734d.webp" alt="Hospital Insight Graph view screen" loading="lazy" />
                      </div>
                    </div>
                  </div>
                  <div className="fl-it" data-k="5">
                    <div className="cph ">
                      <div className="cph-s">
                        <img src="/media/df3d705b68.webp" alt="Hospital Insight Analytics screen" loading="lazy" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
