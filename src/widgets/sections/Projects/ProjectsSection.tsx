import { useEffect, useMemo, useState } from 'react';
import { IconArrowUpRight, IconX, IconBuildingSkyscraper, IconCalendar, IconMapPin, IconArrowRight, IconBrandTelegram, IconKey } from '@tabler/icons-react';
import { PROJECTS } from '@entities/project/model/data';
import { Project, ProjectCategory, ProjectStatus } from '@entities/project/model/types';
import { Button } from '@shared/ui/Button/Button';
import { ArtPanel } from '@shared/ui/ArtPanel/ArtPanel';
import { RevealText } from '@shared/ui/RevealText/RevealText';
import { useLeadStore } from '@shared/lib/store/leadStore';
import s from './ProjectsSection.module.scss';

type CategoryFilter = 'all' | ProjectCategory;
type StatusFilter = 'all' | ProjectStatus;

const CATEGORY_FILTERS: { value: CategoryFilter; label: string }[] = [
  { value: 'all', label: 'All projects' },
  { value: 'residential', label: 'Residential' },
  { value: 'mixed-use', label: 'Mixed-use' },
  { value: 'business', label: 'Business' },
  { value: 'villa', label: 'Villas' },
];

const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All stages' },
  { value: 'announced', label: 'Announced' },
  { value: 'construction', label: 'Construction' },
  { value: 'completed', label: 'Delivered' },
];

const STATUS_LABEL: Record<ProjectStatus, string> = {
  construction: 'Under construction',
  completed: 'Delivered',
  announced: 'Coming soon',
};

const LAYOUT = ['featured', 'tall', 'standard', 'standard', 'wide', 'wide'] as const;

export function ProjectsSection() {
  const [cat, setCat] = useState<CategoryFilter>('all');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [active, setActive] = useState<Project | null>(null);
  const openLead = useLeadStore((s) => s.openModal);

  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActive(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  const filtered = useMemo(
    () =>
      PROJECTS.filter(
        (p) => (cat === 'all' || p.category === cat) && (status === 'all' || p.status === status)
      ),
    [cat, status]
  );

  return (
    <section id="projects" className={s.projects}>
      <div className={s.container}>
        <div className={s.head}>
          <div>
            <span className="eyebrow">Selected projects</span>
            <h2 className={s.title}>
              <RevealText text="Six landmark " />
              <em><RevealText text="addresses, " stagger={70} /></em>
              <RevealText text="six distinct chapters." stagger={70} />
            </h2>
          </div>
          <p className={s.lead}>
            We work on a small number of projects with conviction. Each is conceived as a singular
            architectural statement — and engineered to outlast a generation.
          </p>
        </div>

        <div className={s.filters}>
          {CATEGORY_FILTERS.map((f) => (
            <button
              key={f.value}
              className={`${s.filter} ${cat === f.value ? s.active : ''}`}
              onClick={() => setCat(f.value)}
            >
              {f.label}
            </button>
          ))}
          <div style={{ width: 24 }} />
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              className={`${s.filter} ${status === f.value ? s.active : ''}`}
              onClick={() => setStatus(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className={s.empty}>No projects match the selected filters.</div>
        ) : (
          <div className={s.grid}>
            {filtered.map((p, i) => {
              const layout = LAYOUT[i % LAYOUT.length];
              return (
                <article
                  key={p.id}
                  className={`${s.card} ${s[layout] ?? ''}`}
                  onClick={() => setActive(p)}
                  data-cursor="view"
                >
                  <div className={s.cardArt}>
                    <ArtPanel variant={p.artVariant} seed={p.artSeed} showOverlay={false} />
                  </div>
                  <div className={s.cardOverlay} />
                  <div className={s.cardArrow}>
                    <IconArrowUpRight size={18} />
                  </div>
                  <div className={s.cardBody}>
                    <div className={s.cardMeta}>
                      <span className={s.tag}>
                        <span className={`${s.statusDot} ${s[p.status]}`} />
                        {STATUS_LABEL[p.status]}
                      </span>
                      <span className={s.tag}>{p.district}</span>
                    </div>
                    <div className={s.cardBottom}>
                      <div>
                        <h3 className={s.cardTitle}>{p.name}</h3>
                        <p className={s.cardTagline}>{p.tagline}</p>
                      </div>
                      <div className={s.cardStats}>
                        <div>
                          Delivery
                          <strong>{p.delivery}</strong>
                        </div>
                        <div>
                          Floors
                          <strong>{p.floors}</strong>
                        </div>
                        {p.apartmentsAvailable > 0 && (
                          <div>
                            Available
                            <strong>{p.apartmentsAvailable}</strong>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className={s.progressBar}>
                    <div className={s.progressFill} style={{ transform: `scaleX(${p.progress / 100})` }} />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <div
        className={`${s.detailOverlay} ${active ? s.open : ''}`}
        onClick={(e) => { if (e.target === e.currentTarget) setActive(null); }}
      >
        {active && (
          <div className={s.detailDialog}>
            <button className={s.detailClose} onClick={() => setActive(null)} aria-label="Close">
              <IconX size={16} />
            </button>
            <div className={s.detailArt}>
              <ArtPanel variant={active.artVariant} seed={active.artSeed} rounded={false} />
            </div>
            <div className={s.detailBody}>
              <div>
                <span className="eyebrow">{STATUS_LABEL[active.status]} · {active.district}</span>
                <h3 className={s.detailTitle}>{active.name}</h3>
                <p className={s.detailTagline} style={{ marginTop: 12 }}>{active.description}</p>
              </div>

              <div className={s.detailMeta}>
                <div className={s.detailMetaItem}>
                  <span className={s.detailMetaLabel}><IconBuildingSkyscraper size={12} style={{ marginRight: 6 }} />Architect</span>
                  <span className={s.detailMetaValue}>{active.architect}</span>
                </div>
                <div className={s.detailMetaItem}>
                  <span className={s.detailMetaLabel}><IconCalendar size={12} style={{ marginRight: 6 }} />Delivery</span>
                  <span className={s.detailMetaValue}>{active.delivery}</span>
                </div>
                <div className={s.detailMetaItem}>
                  <span className={s.detailMetaLabel}><IconMapPin size={12} style={{ marginRight: 6 }} />Location</span>
                  <span className={s.detailMetaValue}>{active.district}, {active.city}</span>
                </div>
                <div className={s.detailMetaItem}>
                  <span className={s.detailMetaLabel}><IconKey size={12} style={{ marginRight: 6 }} />Inventory</span>
                  <span className={s.detailMetaValue}>
                    {active.apartmentsAvailable > 0 ? `${active.apartmentsAvailable} of ${active.apartmentsTotal}` : '—'}
                  </span>
                </div>
              </div>

              {active.status === 'construction' && (
                <div className={s.progressBlock}>
                  <div className={s.progressLine}>
                    <span>Construction progress</span>
                    <strong>{active.progress}%</strong>
                  </div>
                  <div className={s.progressTrack}>
                    <div className={s.progressFillBar} style={{ transform: `scaleX(${active.progress / 100})` }} />
                  </div>
                </div>
              )}

              <div className={s.detailHighlights}>
                {active.highlights.map((h) => <div key={h} className={s.highlight}>{h}</div>)}
              </div>

              <div className={s.detailActions}>
                <Button
                  rightIcon={<IconArrowRight size={16} />}
                  onClick={() => {
                    openLead({ source: 'project', context: active.name });
                    setActive(null);
                  }}
                >
                  Reserve viewing
                </Button>
                <Button variant="ghost" leftIcon={<IconBrandTelegram size={16} />}>
                  Brochure on Telegram
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
