import career from "@/data/career.json";
import { pad } from "@/lib/projects";
import { SectionHead, T } from "./Bits";

/**
 * Education as a compact list: the current programme is set a little larger,
 * the rest follow in a smaller size, and each entry's detail sits on a second
 * line. Rows brighten as they cross the middle of the screen.
 */
export function Education({ index, total }: { index: number; total: number }) {
  return (
    <section className="education" id="formacion">
      <SectionHead index={index} total={total} label={<T es="Formación" en="Education" />} />

      <div className="education-grid">
        <h2 className="education-title">
          <span className="mask rv">
            <span>
              <T es="Dónde estudié." en="Where I studied." />
            </span>
          </span>
        </h2>

        <ol className="edu-list" data-focus>
          {career.education.map((item, i) => (
            <li key={item.place} className={`rv${i === 0 ? " is-lead" : ""}`} style={{ transitionDelay: `${i * 110}ms` }}>
              <h3>
                <sup>{pad(i + 1)}</sup>
                {item.place}
              </h3>
              <p>
                <T es={item.role.es} en={item.role.en} />
                <span className="edu-sep">·</span>
                <span className="edu-period">
                  <T es={item.period.es} en={item.period.en} />
                </span>
                <span className="edu-sep">·</span>
                {item.location}
                {"badge" in item && item.badge ? (
                  <>
                    <span className="edu-sep">·</span>
                    <span className="edu-now">
                      <T es={item.badge.es} en={item.badge.en} />
                    </span>
                  </>
                ) : null}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
