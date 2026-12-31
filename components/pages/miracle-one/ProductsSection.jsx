export default function ProductsSection() {
  return (
    <>
      <section className="mo-prod2" id="products" aria-labelledby="pr-h">
        <span className="mo-prod2-bg" aria-hidden="true">
          <img src={"https://images.pexels.com/photos/37036967/pexels-photo-37036967.jpeg?auto=compress&cs=tinysrgb&w=2000"} alt="" loading="lazy" />
        </span>
        {" "}
        <div className="prod-stick">
          <div className="wrap mo-prod2-g">
            <div className="mo-prod2-c rv">
              <h2 id="pr-h">
                {"Six products. "}
                <span className="grad-c">
                  One cloud.
                </span>
              </h2>
              <p>
                Everything a hospital runs on, connected on Miracle One. Scroll to go through them, or tap one.
              </p>
              <div className="pd-w" aria-live="polite">
                <div className="pd on" data-k="0" style={{ "--c": "#7A5BD6" }}>
                  <span className="pd-k">
                    01 / 06
                  </span>
                  <b>
                    Miracle HIS
                  </b>
                  <p>
                    Runs the whole hospital: registration, OPD, IPD, OT, nursing, stores and billing, all on one patient record.
                  </p>
                </div>
                <div className="pd" data-k="1" style={{ "--c": "#E0306E" }}>
                  <span className="pd-k">
                    02 / 06
                  </span>
                  <b>
                    Miracle Clinics
                  </b>
                  <p>
                    For single and multi-doctor clinics: appointments, consultation notes, prescriptions and billing in a few clicks.
                  </p>
                </div>
                <div className="pd" data-k="2" style={{ "--c": "#F07A2A" }}>
                  <span className="pd-k">
                    03 / 06
                  </span>
                  <b>
                    Miracle PIS
                  </b>
                  <p>
                    Pharmacy management: stock, purchases, sales and expiry tracking, linked to the doctor's prescription.
                  </p>
                </div>
                <div className="pd" data-k="3" style={{ "--c": "#2E8BE0" }}>
                  <span className="pd-k">
                    04 / 06
                  </span>
                  <b>
                    Mobility
                  </b>
                  <p>
                    Patient, Doctor, CXO and Phlebotomy apps that work on the same data as the hospital system.
                  </p>
                </div>
                <div className="pd" data-k="4" style={{ "--c": "#3BA85A" }}>
                  <span className="pd-k">
                    05 / 06
                  </span>
                  <b>
                    Miracle RIS
                  </b>
                  <p>
                    Radiology from order to report: scheduling, imaging workflow and reports, linked to the patient record.
                  </p>
                </div>
                <div className="pd" data-k="5" style={{ "--c": "#1BA3C6" }}>
                  <span className="pd-k">
                    06 / 06
                  </span>
                  <b>
                    Miracle LIS
                  </b>
                  <p>
                    The lab from sample to report: barcodes, machine integration, validation and reports shared online.
                  </p>
                </div>
              </div>
            </div>
            {" "}
            <div className="po rv" data-po="">
              <svg className="po-ring" viewBox="0 0 600 600" aria-hidden="true">
                <circle cx="300" cy="300" r="230" />
                <circle cx="300" cy="300" r="160" />
              </svg>
              {" "}
              <div className="po-core">
                <div className="po-c on" data-k="0">
                  <img src={"https://images.pexels.com/photos/6010865/pexels-photo-6010865.jpeg?auto=compress&cs=tinysrgb&w=700"} alt="" loading="lazy" />
                </div>
                <div className="po-c" data-k="1">
                  <img src={"https://images.pexels.com/photos/5998448/pexels-photo-5998448.jpeg?auto=compress&cs=tinysrgb&w=700"} alt="" loading="lazy" />
                </div>
                <div className="po-c" data-k="2">
                  <img src={"https://images.pexels.com/photos/14797864/pexels-photo-14797864.jpeg?auto=compress&cs=tinysrgb&w=700"} alt="" loading="lazy" />
                </div>
                <div className="po-c" data-k="3">
                  <img src={"https://images.pexels.com/photos/6612358/pexels-photo-6612358.jpeg?auto=compress&cs=tinysrgb&w=700"} alt="" loading="lazy" />
                </div>
                <div className="po-c" data-k="4">
                  <img src={"https://images.pexels.com/photos/7089302/pexels-photo-7089302.jpeg?auto=compress&cs=tinysrgb&w=700"} alt="" loading="lazy" />
                </div>
                <div className="po-c" data-k="5">
                  <img src={"https://images.pexels.com/photos/9574482/pexels-photo-9574482.jpeg?auto=compress&cs=tinysrgb&w=700"} alt="" loading="lazy" />
                </div>
              </div>
              {" "}
              <div className="po-orb">
                <button type="button" className="po-n on" style={{ "--a": "0deg", "--c": "#7A5BD6" }} data-k="0">
                  <span>
                    Miracle
                    <br />
                    HIS
                  </span>
                </button>
                <button type="button" className="po-n" style={{ "--a": "60deg", "--c": "#E0306E" }} data-k="1">
                  <span>
                    Miracle
                    <br />
                    Clinics
                  </span>
                </button>
                <button type="button" className="po-n" style={{ "--a": "120deg", "--c": "#F07A2A" }} data-k="2">
                  <span>
                    Miracle
                    <br />
                    PIS
                  </span>
                </button>
                <button type="button" className="po-n" style={{ "--a": "180deg", "--c": "#2E8BE0" }} data-k="3">
                  <span>
                    Mobility
                  </span>
                </button>
                <button type="button" className="po-n" style={{ "--a": "240deg", "--c": "#3BA85A" }} data-k="4">
                  <span>
                    Miracle
                    <br />
                    RIS
                  </span>
                </button>
                <button type="button" className="po-n" style={{ "--a": "300deg", "--c": "#1BA3C6" }} data-k="5">
                  <span>
                    Miracle
                    <br />
                    LIS
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
