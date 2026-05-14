import { useState } from 'react';
import { IconCheck } from '@tabler/icons-react';
import { PROJECTS } from '@entities/project/model/data';
import { ArtPanel } from '@shared/ui/ArtPanel/ArtPanel';
import { RevealText } from '@shared/ui/RevealText/RevealText';
import s from './ProgressSection.module.scss';

const milestonesFor = (progress: number) => [
  { label: 'Site preparation & foundation', date: 'Q2 2024', done: progress >= 15 },
  { label: 'Structural frame · L1–L15', date: 'Q4 2024', done: progress >= 40 },
  { label: 'Façade installation', date: 'Q2 2025', done: progress >= 60 },
  { label: 'MEP & interior finishing', date: 'Q4 2025', done: progress >= 80 },
  { label: 'Landscaping & commissioning', date: 'Q3 2026', done: progress >= 95 },
  { label: 'Handover to residents', date: 'Q4 2026', done: progress >= 100 },
];

export function ProgressSection() {
  const inProgress = PROJECTS.filter((p) => p.status === 'construction');
  const [active, setActive] = useState(inProgress[0]);

  return (
    <section id="progress" className={s.progress}>
      <div className={s.container}>
        <div className={s.head}>
          <div>
            <span className="eyebrow">Construction · live</span>
            <h2 className={s.title}>
              <RevealText text="Every floor, " />
              <em><RevealText text="documented." stagger={70} /></em>
              <br />
              <RevealText text="Updated " stagger={70} />
              <em><RevealText text="monthly." stagger={70} /></em>
            </h2>
          </div>
          <p className={s.lead}>
            Total transparency, by design. We publish photogrammetry, drone surveys and milestone reports
            every month — for every active project. Click any project to view its live status.
          </p>
        </div>

        <div className={s.layout}>
          <div className={s.list}>
            {inProgress.map((p, i) => (
              <div
                key={p.id}
                className={`${s.item} ${active.id === p.id ? s.active : ''}`}
                onClick={() => setActive(p)}
              >
                <div className={s.itemBadge}>{String(i + 1).padStart(2, '0')}</div>
                <div className={s.itemBody}>
                  <h3 className={s.itemName}>{p.name}</h3>
                  <p className={s.itemSub}>
                    <span>{p.district}</span>
                    <span>·</span>
                    <span>Delivery {p.delivery}</span>
                    <span>·</span>
                    <span>{p.floors} floors</span>
                  </p>
                </div>
                <div className={s.itemPct}>{p.progress}<small>%</small></div>
                <div className={s.itemBar}>
                  <div className={s.itemFill} style={{ transform: `scaleX(${p.progress / 100})` }} />
                </div>
              </div>
            ))}
          </div>

          <div className={s.feature}>
            <div className={s.featureArt}>
              <ArtPanel variant={active.artVariant} seed={active.artSeed} rounded={false} />
              <span className={s.featureBadge}>
                <span className="dot" />
                Live · {active.district}
              </span>
              <div className={s.featureProgress}>
                <strong>{active.progress}%</strong>
                <span>Complete</span>
              </div>
            </div>
            <div className={s.featureBody}>
              <h4 className={s.featureTitle}>{active.name}</h4>
              <div className={s.featureMeta}>
                <span>Delivery · {active.delivery}</span>
                <span>{active.floors} floors</span>
                <span>{active.apartmentsTotal} residences</span>
              </div>
              <ul className={s.milestones}>
                {milestonesFor(active.progress).map((m) => (
                  <li key={m.label} className={`${s.milestone} ${m.done ? s.done : ''}`}>
                    <span className={s.milestoneDot}>
                      {m.done ? <IconCheck size={12} stroke={3} /> : null}
                    </span>
                    <span className={s.milestoneText}>{m.label}</span>
                    <span className={s.milestoneDate}>{m.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
