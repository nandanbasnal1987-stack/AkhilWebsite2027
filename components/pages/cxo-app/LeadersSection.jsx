export default function LeadersSection() {
  return (
    <>
      <section className="sec cx-sec" id="leaders" aria-labelledby="ld-h">
        <div className="wrap">
          <div className="dr-c dr-c-center rv">
            <h2 id="ld-h">
              {"Made for the people "}
              <span className="grad-a">
                who run the hospital
              </span>
            </h2>
            <p className="dr-lead">
              One app, the view each leader needs.
            </p>
          </div>
          {" "}
          <ul className="csk-l">
            <li className="csk" style={{ "--k": "0", "--bg": "#E8F3F1" }}>
              <div className="csk-t">
                <span className="csk-n">
                  For the
                </span>
                <h3>
                  Chairman and owners
                </h3>
                <p>
                  See the whole group at a glance, facility by facility, from anywhere. Know how the day is going without asking for a report.
                </p>
              </div>
              <figure className="csk-ph">
                <img src={"https://images.pexels.com/photos/8428101/pexels-photo-8428101.jpeg?auto=compress&cs=tinysrgb&w=1300"} alt="" loading="lazy" />
              </figure>
            </li>
            <li className="csk" style={{ "--k": "1", "--bg": "#EEF0FF" }}>
              <div className="csk-t">
                <span className="csk-n">
                  For the
                </span>
                <h3>
                  CEO and managing director
                </h3>
                <p>
                  Follow trends across facilities, compare today with the month and the year, and spot the top and bottom 10 departments in seconds.
                </p>
              </div>
              <figure className="csk-ph">
                <img src={"https://images.pexels.com/photos/8847194/pexels-photo-8847194.jpeg?auto=compress&cs=tinysrgb&w=1300"} alt="" loading="lazy" />
              </figure>
            </li>
            <li className="csk" style={{ "--k": "2", "--bg": "#FFF1EA" }}>
              <div className="csk-t">
                <span className="csk-n">
                  For the
                </span>
                <h3>
                  CFO and finance heads
                </h3>
                <p>
                  Collection, revenue, discounts, refunds, credit notes, outstanding and unbilled revenue, each with its full breakup.
                </p>
              </div>
              <figure className="csk-ph">
                <img src={"https://images.pexels.com/photos/8837758/pexels-photo-8837758.jpeg?auto=compress&cs=tinysrgb&w=1300"} alt="" loading="lazy" />
              </figure>
            </li>
            <li className="csk" style={{ "--k": "3", "--bg": "#EAF4FF" }}>
              <div className="csk-t">
                <span className="csk-n">
                  For the
                </span>
                <h3>
                  COO and operations heads
                </h3>
                <p>
                  OPD consultations, admissions, discharges, occupancy and supply chain, live, so you can act before small issues grow.
                </p>
              </div>
              <figure className="csk-ph">
                <img src={"https://images.pexels.com/photos/7580778/pexels-photo-7580778.jpeg?auto=compress&cs=tinysrgb&w=1300"} alt="" loading="lazy" />
              </figure>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
