export default function WhoSection() {
  return (
    <>
      <section className="sec mo-sec" id="who" aria-labelledby="wf-h">
        <div className="wrap">
          <div className="dr-c dr-c-center rv">
            <h2 id="wf-h">
              {"Built for "}
              <span className="grad-a">
                growing care centres
              </span>
            </h2>
            <p className="dr-lead">
              Whether you run a clinic, a lab, a nursing home or a growing hospital, Miracle One fits the way you work.
            </p>
          </div>
          {" "}
          <ul className="sk-l">
            <li className="sk" style={{ "--k": "0", "--bg": "#EEF0FF" }}>
              <div className="sk-t">
                <span className="sk-n">
                  01
                </span>
                <h3>
                  Small and mid-size hospitals
                </h3>
                <p>
                  Run registration, OPD, wards, OT, stores and billing on one system, without a server room or an IT team.
                </p>
              </div>
              <figure className="sk-ph">
                <img src={"https://images.pexels.com/photos/6129680/pexels-photo-6129680.jpeg?auto=compress&cs=tinysrgb&w=1300"} alt="" loading="lazy" />
              </figure>
            </li>
            <li className="sk" style={{ "--k": "1", "--bg": "#FFF1EA" }}>
              <div className="sk-t">
                <span className="sk-n">
                  02
                </span>
                <h3>
                  Clinics
                </h3>
                <p>
                  Book appointments, write notes and prescriptions, and bill patients in a few clicks, from any computer.
                </p>
              </div>
              <figure className="sk-ph">
                <img src={"https://images.pexels.com/photos/5998443/pexels-photo-5998443.jpeg?auto=compress&cs=tinysrgb&w=1300"} alt="" loading="lazy" />
              </figure>
            </li>
            <li className="sk" style={{ "--k": "2", "--bg": "#E9F6EE" }}>
              <div className="sk-t">
                <span className="sk-n">
                  03
                </span>
                <h3>
                  Diagnostic centres
                </h3>
                <p>
                  Track every sample from collection to report, and share lab and imaging results online.
                </p>
              </div>
              <figure className="sk-ph">
                <img src={"https://images.pexels.com/photos/8539446/pexels-photo-8539446.jpeg?auto=compress&cs=tinysrgb&w=1300"} alt="" loading="lazy" />
              </figure>
            </li>
            <li className="sk" style={{ "--k": "3", "--bg": "#EAF4FF" }}>
              <div className="sk-t">
                <span className="sk-n">
                  04
                </span>
                <h3>
                  Nursing homes
                </h3>
                <p>
                  Keep admissions, daily care notes, medicines and bills together for every resident.
                </p>
              </div>
              <figure className="sk-ph">
                <img src={"https://images.pexels.com/photos/7345476/pexels-photo-7345476.jpeg?auto=compress&cs=tinysrgb&w=1300"} alt="" loading="lazy" />
              </figure>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
