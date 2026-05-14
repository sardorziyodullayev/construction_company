import { Counter } from '@shared/ui/Counter/Counter';
import { RevealText } from '@shared/ui/RevealText/RevealText';
import { useReveal } from '@shared/lib/hooks/useReveal';
import s from './StatsSection.module.scss';

const CELLS = [
  { value: 4280, suffix: '+', label: 'Keys handed over', sub: 'Residences delivered across 6 cities' },
  { value: 42, suffix: '', label: 'Projects completed', sub: 'On-time, on-budget — fully audited' },
  { value: 18, suffix: '+', label: 'Years building', sub: 'Founded 2007 · privately owned' },
  { value: 96, suffix: '%', label: 'On-time delivery', sub: 'Audited by JLL & Knight Frank' },
];

const YEARS = [
  { y: '2019', v: 240 },
  { y: '2020', v: 320 },
  { y: '2021', v: 480 },
  { y: '2022', v: 560 },
  { y: '2023', v: 720 },
  { y: '2024', v: 860 },
  { y: '2025', v: 1100 },
];

const MAX = Math.max(...YEARS.map((r) => r.v));

export function StatsSection() {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section id="stats" className={s.stats}>
      <div className={s.container}>
        <div className={s.head}>
          <div>
            <span className="eyebrow">By the numbers</span>
            <h2 className={s.title}>
              <RevealText text="A track record " />
              <em><RevealText text="audited by " stagger={70} /></em>
              <em><RevealText text="the best." stagger={70} /></em>
            </h2>
          </div>
          <p className={s.lead}>
            Independent investment ratings from JLL and Knight Frank. Quarterly site audits.
            Every claim verifiable.
          </p>
        </div>

        <div className={s.grid}>
          {CELLS.map((c) => (
            <div key={c.label} className={s.cell}>
              <div className={s.cellNumber}>
                <Counter to={c.value} />
                <small>{c.suffix}</small>
              </div>
              <div className={s.cellLabel}>{c.label}</div>
              <div className={s.cellSub}>{c.sub}</div>
            </div>
          ))}
        </div>

        <div className={s.chart} ref={ref}>
          <div className={s.chartHead}>
            <span className="eyebrow">Residences delivered</span>
            <h3 className={s.chartTitle}>A studio that compounds.</h3>
            <p className={s.chartSub}>
              Annual residence handovers since 2019. 2025 will be our largest year on record —
              with three flagship projects entering occupancy.
            </p>
          </div>
          <div className={s.bars}>
            {YEARS.map((r, i) => {
              const h = (r.v / MAX) * 100;
              const isLast = i === YEARS.length - 1;
              return (
                <div
                  key={r.y}
                  className={`${s.bar} ${isLast ? '' : ''}`}
                  style={{
                    height: visible ? `${h}%` : '0%',
                    transition: `height 1.1s var(--ease-out) ${i * 90}ms`,
                  }}
                >
                  <div className={s.barValue}>{r.v}</div>
                  <span>{r.y}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
