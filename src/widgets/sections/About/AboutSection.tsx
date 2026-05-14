import { IconBuildingCommunity, IconCertificate, IconShieldCheck, IconUsersGroup } from '@tabler/icons-react';
import { RevealText } from '@shared/ui/RevealText/RevealText';
import { useReveal } from '@shared/lib/hooks/useReveal';
import s from './AboutSection.module.scss';

const PILLARS = [
  {
    icon: IconBuildingCommunity,
    title: 'Architectural rigour',
    text: 'Every project begins with a master architect. We commission internationally, build locally, and never compromise on detail.',
  },
  {
    icon: IconShieldCheck,
    title: 'Guaranteed delivery',
    text: 'Fixed-date completion contracts and quarterly progress audits. 96% on-time delivery across the last decade.',
  },
  {
    icon: IconCertificate,
    title: 'Investment-grade',
    text: 'Independently rated by JLL and Knight Frank. QASR residences appreciate 8–12% per annum on average post-handover.',
  },
  {
    icon: IconUsersGroup,
    title: 'Concierge for life',
    text: 'A dedicated client manager from selection to handover — and beyond. Most clients return for a second residence.',
  },
];

const TIMELINE = [
  { year: '2007', title: 'Foundation', text: 'QASR is founded by Rustam Karimov with a focus on premium urban residences.' },
  { year: '2013', title: 'First landmark', text: 'QASR Chilanzar Heights — our first 18-storey tower — sells out before completion.' },
  { year: '2018', title: 'International atelier', text: 'Partnership with Studio FK (Milan) and Marc Renoir Atelier (Geneva).' },
  { year: '2022', title: 'Beyond Tashkent', text: 'Master-planned communities launched in Samarkand and Bostonliq.' },
  { year: '2025', title: 'A new chapter', text: 'Six concurrent flagship projects · 4,280+ residences delivered to date.' },
];

export function AboutSection() {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.15 });
  return (
    <section id="about" className={s.about}>
      <div className={s.container}>
        <div className={s.intro}>
          <div>
            <span className="eyebrow">The studio</span>
            <h2 className={s.title}>
              <RevealText text="Eighteen years of " />
              <em><RevealText text="building " stagger={70} /></em>
              <RevealText text="what cannot be " stagger={70} />
              <em><RevealText text="bought elsewhere." stagger={70} /></em>
            </h2>
          </div>
          <div>
            <p className={s.lead}>
              QASR was founded on a single conviction — that a residence is not a unit of housing,
              but a private architecture for a life. We work with a small number of clients, on a small
              number of projects, with an outsized devotion to detail.
            </p>
            <p className={s.lead}>
              Our studio collaborates with leading ateliers in Milan, Geneva and London — and an in-house
              team of 220 architects, engineers and craftsmen. Together, they have delivered 42 projects
              across Tashkent, Samarkand and Bukhara.
            </p>
            <div className={s.signature}>
              <div className={s.avatar}>R</div>
              <div>
                <div className={s.sigName}>Rustam Karimov</div>
                <div className={s.sigRole}>Founder & CEO · QASR Development</div>
              </div>
            </div>
          </div>
        </div>

        <div className={s.pillars}>
          {PILLARS.map((p) => (
            <div key={p.title} className={s.pillar}>
              <div className={s.pillarIcon}><p.icon size={22} stroke={1.6} /></div>
              <h3 className={s.pillarTitle}>{p.title}</h3>
              <p className={s.pillarText}>{p.text}</p>
            </div>
          ))}
        </div>

        <div className={s.timeline} ref={ref}>
          <div className={s.timelineHead}>
            <div>
              <span className={s.timelineEyebrow}>Our story</span>
              <h3 className={s.timelineTitle}>From a single tower<br />to a new standard for the region.</h3>
            </div>
            <p className={s.lead}>
              Eighteen years, six cities, forty-two projects. Each one chosen, designed and built with
              the same convictions we held on the first day.
            </p>
          </div>

          <div className={s.rail}>
            {TIMELINE.map((t, i) => (
              <div
                key={t.year}
                className={s.tick}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(24px)',
                  transition: `opacity 600ms ease ${i * 120}ms, transform 700ms var(--ease-out) ${i * 120}ms`,
                }}
              >
                <div className={s.tickYear}>{t.year}</div>
                <h4 className={s.tickTitle}>{t.title}</h4>
                <p className={s.tickText}>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
