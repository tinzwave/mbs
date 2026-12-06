import { Arrow } from "./icons";
import { ADDRESS, PHONE } from "./data";

const q = encodeURIComponent(ADDRESS.mapQuery);

/** Google Map of the office (the free embed, no API key needed) with directions. */
export default function OfficeMap() {
  return (
    <section className="mapsec" id="visit">
      <div className="wrap mapgrid">
        <div className="mapinfo">
          <p className="eyebrow">Visit us</p>
          <h2>Our office</h2>
          <address>{ADDRESS.lines.map((l) => <span key={l}>{l}</span>)}</address>
          <dl>
            <div><dt>Call</dt><dd><a href={`tel:${PHONE.tel}`}>{PHONE.display}</a></dd></div>
          </dl>
          <div className="row">
            <a className="btn" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noreferrer">Get directions <Arrow /></a>
            <a className="btn ghost" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noreferrer">Open in Google Maps</a>
          </div>
        </div>
        <div className="mapframe">
          <iframe
            title={`Map showing MBS Group office: ${ADDRESS.oneLine}`}
            src={`https://www.google.com/maps?q=${q}&z=15&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
