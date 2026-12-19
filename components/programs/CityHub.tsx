import Link from "next/link";
import { CITIES, TRACKS, cityPath } from "@/config/city-pages";

/** Hub linking every course × city live-online landing page. */
export function CityHub() {
  return (
    <section className="section" id="courses-by-city" aria-labelledby="city-hub-title">
      <div className="container">
        <p className="eyebrow">Live online, wherever you are</p>
        <h2 id="city-hub-title" className="section-title">Courses by city</h2>
        <p className="section-copy">Our live online programs for learners in {CITIES.map((c) => c.name).join(", ")}. Every class is live online; pick your city for timings, syllabus and placement support.</p>
        <div style={{ display: "grid", gap: 18, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", marginTop: 20 }}>
          {TRACKS.map((t) => (
            <div key={t.slug} style={{ padding: 18, border: "1px solid #E6ECF7", borderRadius: 16, background: "#fff" }}>
              <h3 style={{ margin: "0 0 10px", fontSize: "1rem" }}><Link href={t.coursePath}>{t.name}</Link></h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 6 }}>
                {CITIES.map((c) => <li key={c.slug}><Link href={cityPath(t.slug, c.slug)}>{t.name} for {c.name} learners</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
