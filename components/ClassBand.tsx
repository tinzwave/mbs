import Link from "next/link";
import Pic from "./Pic";
import { Arrow } from "./icons";

/** Homepage call to action for the real estate class. */
export default function ClassBand() {
  return (
    <section className="classband" id="real-estate-class">
      <div className="wrap cbgrid">
        <div className="cbimg"><Pic src="/images/plans.jpg" alt="Architect drawing building plans" sizes="(max-width: 900px) 100vw, 45vw" /></div>
        <div>
          <p className="eyebrow">MBS Real Estate Academy</p>
          <h2>Learn real estate <em>the right way</em></h2>
          <p>Join the MBS real estate class and learn from people who buy, build, sell and manage property every day. Land checks, documentation, investing and how to start earning in the business.</p>
          <div className="row">
            <Link className="btn" href="/real-estate-class">Register for real estate class <Arrow /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
