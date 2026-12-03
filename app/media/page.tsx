import Pic from "@/components/Pic";
import type { Metadata } from "next";
import MediaGallery, { type Clip } from "@/components/MediaGallery";
import { PageHero, Cta } from "@/components/sections";
import { COMPANIES, clipOf, posterOf } from "@/components/data";

export const metadata: Metadata = {
  title: "Media",
  description: "Films and photographs from across the MBS Group of Companies.",
};

const FILMS: Clip[] = [
  { src: "/videos/hero.mp4", poster: "/images/hero-poster.jpg", title: "One vision. Many solutions.", wide: true },
  { src: "/videos/dusk.mp4", poster: "/images/dusk-poster.jpg", title: "From Port Harcourt to the rest of Africa" },
  { src: "/videos/ecommerce.mp4", poster: "/images/ecommerce-poster.jpg", title: "MBS E-Commerce" },
  { src: "/videos/entertainment.mp4", poster: "/images/entertainment-poster.jpg", title: "MBS Entertainment", wide: true },
];

const CLIPS: Clip[] = COMPANIES.map((c, i, all) => ({ src: clipOf(c.id), poster: posterOf(c.id), title: c.name, wide: i === 0 || i === all.length - 1 }));

const PHOTOS: [string, string][] = [
  ["/images/house-pool.jpg", "Modern white villa with a pool"],
  ["/images/lagos.jpg", "Aerial view of a Nigerian waterfront city"],
  ["/images/house-dusk.jpg", "Contemporary home lit at dusk"],
  ["/images/port-aerial.jpg", "Container port seen from above"],
  ["/images/solar.jpg", "Rows of solar panels"],
  ["/images/site.jpg", "Builders on a large construction site"],
  ["/images/team.jpg", "A team working together"],
  ["/images/plans.jpg", "Architect drawing building plans"],
  ["/images/children.jpg", "Smiling children gathered together"],
];

export default function MediaPage() {
  return (
    <main id="main">
      <PageHero
        crumbs={[["Home", "/"], ["Media"]]}
        title={<>The group <em>in motion</em></>}
        text="Films and photographs from across our seven companies."
        image="/images/dusk-poster.jpg"
        video="/videos/dusk.mp4"
      />
      <section className="msec">
        <div className="wrap">
          <div className="head"><div><p className="eyebrow">Films</p><h2>Watch</h2></div><p>Hover to preview. Select to play.</p></div>
          <MediaGallery clips={FILMS} />
        </div>
      </section>
      <section className="msec">
        <div className="wrap">
          <div className="head"><div><p className="eyebrow">Our companies</p><h2>Seven companies, seven stories</h2></div></div>
          <MediaGallery clips={CLIPS} />
        </div>
      </section>
      <section className="msec">
        <div className="wrap">
          <div className="head"><div><p className="eyebrow">Photography</p><h2>Gallery</h2></div></div>
          <div className="mgrid">
            {PHOTOS.map(([src, alt], i) => (
              <figure key={src} className={`mtile${i === 0 ? " big" : ""}`}><Pic src={src} alt={alt} sizes={i === 0 ? "(max-width: 700px) 100vw, 66vw" : "(max-width: 700px) 100vw, 33vw"} /></figure>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </main>
  );
}
