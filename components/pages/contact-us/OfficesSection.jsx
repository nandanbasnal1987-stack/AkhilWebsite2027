export default function OfficesSection() {
  return (
    <>
      <section className="sec ct-off" id="offices" aria-labelledby="of-h">
        <div className="wrap">
          <div className="dr-c dr-c-center rv">
            <h2 id="of-h">
              {"Visit us, "}
              <span className="grad-a">
                in three countries
              </span>
            </h2>
            <p className="dr-lead">
              India, the UAE and Myanmar. Pick an office to see it on the map.
            </p>
          </div>
          {" "}
          <div className="of-g">
            <ul className="of-l">
              <li className="of on" data-map="Incuspaze+Building%2C+Plot+17%2C+Sector+18%2C+Udyog+Vihar+Phase+4%2C+Gurugram+122015">
                <button type="button" className="of-b" aria-pressed="true">
                  <span className="of-lb">
                    Development office
                    <i className="cy-india">
                      India
                    </i>
                  </span>
                  <b>
                    Gurugram
                  </b>
                </button>
                <p>
                  Incuspaze Building, 5th Floor, Plot No. 17, Sector 18, Udyog Vihar Phase 4, Gurugram, Haryana 122015
                </p>
                <a className="of-a" href={"https://www.google.com/maps/search/?api=1&query=Incuspaze+Building%2C+Plot+17%2C+Sector+18%2C+Udyog+Vihar+Phase+4%2C+Gurugram+122015"} target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m3 11 18-8-8 18-2-8z" />
                  </svg>
                  Get directions
                </a>
              </li>
              <li className="of" data-map="Vardhman+Times+Plaza%2C+Road+No.+44%2C+Pitampura%2C+New+Delhi+110034">
                <button type="button" className="of-b" aria-pressed="false">
                  <span className="of-lb">
                    Registered office
                    <i className="cy-india">
                      India
                    </i>
                  </span>
                  <b>
                    New Delhi
                  </b>
                </button>
                <p>
                  #205-206, Vardhman Times Plaza, Plot No. 13, Road No. 44, Pitampura Commercial Complex, Pitampura, New Delhi 110034
                </p>
                <a className="of-a" href={"https://www.google.com/maps/search/?api=1&query=Vardhman+Times+Plaza%2C+Road+No.+44%2C+Pitampura%2C+New+Delhi+110034"} target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m3 11 18-8-8 18-2-8z" />
                  </svg>
                  Get directions
                </a>
              </li>
              <li className="of" data-map="Hyderabad%2C+India">
                <button type="button" className="of-b" aria-pressed="false">
                  <span className="of-lb">
                    South India office
                    <i className="cy-india">
                      India
                    </i>
                  </span>
                  <b>
                    Hyderabad · Chennai · Bengaluru · Kochi
                  </b>
                </button>
                <p>
                  Contact person: Mr. Debangshu Sengupta, Business Head, South
                </p>
                <a className="of-a" href="tel:+918448799453">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                  </svg>
                  +91 84487 99453
                </a>
              </li>
              <li className="of" data-map="Rostamani+Twin+Tower+A%2C+Al+Barsha%2C+Dubai">
                <button type="button" className="of-b" aria-pressed="false">
                  <span className="of-lb">
                    Dubai office
                    <i className="cy-uae">
                      UAE
                    </i>
                  </span>
                  <b>
                    Dubai
                  </b>
                </button>
                <p>
                  Rostamani Twin Tower A, 22 St, Al Barsha 2, Dubai, United Arab Emirates
                </p>
                <a className="of-a" href={"https://www.google.com/maps/search/?api=1&query=Rostamani+Twin+Tower+A%2C+Al+Barsha%2C+Dubai"} target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m3 11 18-8-8 18-2-8z" />
                  </svg>
                  Get directions
                </a>
              </li>
              <li className="of" data-map="Universities+Hlaing+Campus%2C+Hlaing+Township%2C+Yangon">
                <button type="button" className="of-b" aria-pressed="false">
                  <span className="of-lb">
                    Myanmar office
                    <i className="cy-myanmar">
                      Myanmar
                    </i>
                  </span>
                  <b>
                    Yangon
                  </b>
                </button>
                <p>
                  Concordia International Co. Ltd, Building 11, Universities’ Hlaing Campus, Hlaing Township 11052, Yangon, Myanmar
                </p>
                <a className="of-a" href={"https://www.google.com/maps/search/?api=1&query=Universities+Hlaing+Campus%2C+Hlaing+Township%2C+Yangon"} target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m3 11 18-8-8 18-2-8z" />
                  </svg>
                  Get directions
                </a>
              </li>
            </ul>
            {" "}
            <div className="of-map rv">
              <iframe title="Office location map" data-mapf="" src={"https://www.google.com/maps?q=Incuspaze+Building%2C+Plot+17%2C+Sector+18%2C+Udyog+Vihar+Phase+4%2C+Gurugram+122015&output=embed"} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              <span className="of-tag" data-maptag="">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <b>
                  Gurugram
                </b>
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
