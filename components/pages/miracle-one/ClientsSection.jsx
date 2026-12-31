export default function ClientsSection() {
  return (
    <>
      <section className="sec mo-sec mo-cl" id="clients" aria-labelledby="cl-h">
        <div className="wrap">
          <div className="dr-c dr-c-center rv">
            <h2 id="cl-h">
              {"Trusted by hospitals "}
              <span className="grad-a">
                we are proud to serve
              </span>
            </h2>
          </div>
        </div>
        {" "}
        <div className="wrap">
          <ul className="tc-g" aria-label="Client hospitals">
            <li>
              <img src="https://akhilsystems.com/images/clientLogo/BhartiHospitalLogo.png" alt="Bharati Hospital and Research Centre, Pune" loading="lazy" draggable="false" />
            </li>
            <li>
              <img src="https://akhilsystems.com/images/clientLogo/EvercareLogo.png" alt="Evercare" loading="lazy" draggable="false" />
            </li>
            <li>
              <img src="https://akhilsystems.com/images/clientLogo/Eye7Logo.png" alt="Eye 7 Hospital" loading="lazy" draggable="false" />
            </li>
            <li>
              <img src="https://akhilsystems.com/images/clientLogo/MarengoAsiaLogo.png" alt="Marengo Asia Hospitals" loading="lazy" draggable="false" />
            </li>
            <li>
              <img src="https://akhilsystems.com/images/clientLogo/NemcareLogo.png" alt="Nemcare Hospital" loading="lazy" draggable="false" />
            </li>
            <li>
              <img src="https://akhilsystems.com/images/clientLogo/YashodaLogo.png" alt="Yashoda Hospitals" loading="lazy" draggable="false" />
            </li>
            <li>
              <img src="https://akhilsystems.com/images/clientLogo/AsterLogo.png" alt="Aster" loading="lazy" draggable="false" />
            </li>
            <li className="tc-x">
              <b>
                50+
              </b>
              <span>
                hospitals on cloud
              </span>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
