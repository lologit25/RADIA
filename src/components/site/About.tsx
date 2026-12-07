import career from "@/data/career.json";
import { profile } from "@/lib/projects";
import { GhostButton, SectionHead, T, Words } from "./Bits";

interface CareerItem {
  period: { es: string; en: string };
  place: string;
  role: { es: string; en: string };
  location: string;
  badge?: { es: string; en: string };
}

function CareerList({ label, items }: { label: React.ReactNode; items: CareerItem[] }) {
  return (
    <div className="career-block">
      <p className="career-label rv">
        <i />
        {label}
      </p>
      <ol className="career-list">
        {items.map((item, i) => (
          <li key={item.place} className="rv" style={{ transitionDelay: `${i * 120}ms` }}>
            <span className="career-period">
              <T es={item.period.es} en={item.period.en} />
            </span>
            <span className="career-place">
              {item.place}
              {item.badge && (
                <span className="career-now">
                  <i />
                  <T es={item.badge.es} en={item.badge.en} />
                </span>
              )}
            </span>
            <span className="career-role">
              <b>
                <T es={item.role.es} en={item.role.en} />
              </b>
              <span>{item.location}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function About({ index, total }: { index: number; total: number }) {
  return (
    <section className="about" id="sobre-mi">
      <div className="about-panel">
        <SectionHead index={index} total={total} label={<T es="Sobre mí" en="About me" />} />
        <div className="about-grid">
          <div className="about-intro">
            <h2 className="about-title">
              <span className="mask rv">
                <span>
                  <T es="Sobre mí." en="About me." />
                </span>
              </span>
            </h2>
            <Words
              className="about-text"
              es="Estudié Comunicación en la Udelar y redacción creativa en Brother. Ahora estoy cursando un posgrado en Marketing y Dirección Comercial en ORT. Como redactor creativo en Publicis Ímpetu escribo campañas ATL y BTL para Tigo en Uruguay, Paraguay y Bolivia, y para marcas como Pilsen y Pepsi. Me gusta redactar campañas que le lleguen a la gente."
              en="I studied Communication at Udelar and creative writing at Brother. I'm currently doing a postgraduate program in Marketing and Commercial Management at ORT. As a creative copywriter at Publicis Ímpetu, I write ATL and BTL campaigns for Tigo in Uruguay, Paraguay and Bolivia, and for brands like Pilsen and Pepsi. I like writing campaigns that reach people."
            />
            <div className="rv">
              <GhostButton href={profile.linkedin}>LinkedIn</GhostButton>
            </div>
          </div>

          <div className="career">
            <CareerList label={<T es="Trayectoria" en="Experience" />} items={career.experience} />
          </div>
        </div>
      </div>
    </section>
  );
}
