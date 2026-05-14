import { useEffect, useMemo, useState } from 'react';
import { IconX, IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { ArtPanel } from '@shared/ui/ArtPanel/ArtPanel';
import { RevealText } from '@shared/ui/RevealText/RevealText';
import s from './GallerySection.module.scss';

type Category = 'all' | 'exteriors' | 'interiors' | 'amenities' | 'aerial' | 'plans';

interface Tile {
  id: string;
  category: Exclude<Category, 'all'>;
  label: string;
  variant: 'tower' | 'skyline' | 'court' | 'penthouse' | 'plan' | 'aerial' | 'lobby';
  seed: number;
  ratio: number;
}

const ALL: Tile[] = [
  { id: 't1', category: 'exteriors', label: 'QASR Mirzo Ulugbek · East elevation', variant: 'tower', seed: 17, ratio: 0.75 },
  { id: 't2', category: 'aerial',    label: 'Yunusabad masterplan · drone',       variant: 'aerial', seed: 23, ratio: 1.4 },
  { id: 't3', category: 'interiors', label: 'Penthouse · panoramic salon',         variant: 'penthouse', seed: 31, ratio: 1.6 },
  { id: 't4', category: 'amenities', label: 'Grand lobby · QASR Chilanzar',        variant: 'lobby', seed: 12, ratio: 1.2 },
  { id: 't5', category: 'exteriors', label: 'Bostonliq villa · aerial twilight',   variant: 'aerial', seed: 41, ratio: 0.9 },
  { id: 't6', category: 'plans',     label: '3-room residence · Type B',           variant: 'plan', seed: 53, ratio: 1.3 },
  { id: 't7', category: 'interiors', label: 'Master suite · west wing',            variant: 'penthouse', seed: 65, ratio: 0.78 },
  { id: 't8', category: 'amenities', label: 'Sky-deck infinity pool',              variant: 'court', seed: 77, ratio: 1.5 },
  { id: 't9', category: 'exteriors', label: 'Samarkand Grand · façade study',      variant: 'tower', seed: 89, ratio: 0.7 },
  { id: 't10', category: 'aerial',   label: 'Tashkent City · masterplan',          variant: 'skyline', seed: 95, ratio: 1.7 },
  { id: 't11', category: 'plans',    label: 'Penthouse · level 36, Type A',        variant: 'plan', seed: 109, ratio: 1.2 },
  { id: 't12', category: 'interiors', label: 'Library · QASR Chilanzar Court',     variant: 'lobby', seed: 121, ratio: 1.4 },
  { id: 't13', category: 'amenities', label: 'Private spa · cold plunge',          variant: 'penthouse', seed: 133, ratio: 0.9 },
  { id: 't14', category: 'exteriors', label: 'Yunusabad evening · pool court',     variant: 'court', seed: 145, ratio: 1.3 },
  { id: 't15', category: 'aerial',   label: 'Bostonliq estates · acre lots',       variant: 'aerial', seed: 157, ratio: 1.0 },
];

const FILTERS: { value: Category; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'exteriors', label: 'Exteriors' },
  { value: 'interiors', label: 'Interiors' },
  { value: 'amenities', label: 'Amenities' },
  { value: 'aerial', label: 'Aerial' },
  { value: 'plans', label: 'Floor plans' },
];

export function GallerySection() {
  const [cat, setCat] = useState<Category>('all');
  const [active, setActive] = useState<number | null>(null);

  const tiles = useMemo(() => (cat === 'all' ? ALL : ALL.filter((t) => t.category === cat)), [cat]);

  useEffect(() => {
    document.body.style.overflow = active !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [active]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') setActive((i) => (i === null ? 0 : (i + 1) % tiles.length));
      if (e.key === 'ArrowLeft') setActive((i) => (i === null ? 0 : (i - 1 + tiles.length) % tiles.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, tiles.length]);

  return (
    <section id="gallery" className={s.gallery}>
      <div className={s.container}>
        <div className={s.head}>
          <div>
            <span className="eyebrow">Gallery</span>
            <h2 className={s.title}>
              <RevealText text="A closer look " />
              <em><RevealText text="at the work." stagger={70} /></em>
            </h2>
          </div>
          <p className={s.lead}>
            Photography from completed residences and active sites. Use the filters to focus on what
            interests you — open any frame for a closer view.
          </p>
        </div>

        <div className={s.filters}>
          {FILTERS.map((f) => (
            <button
              key={f.value}
              className={`${s.filter} ${cat === f.value ? s.active : ''}`}
              onClick={() => setCat(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className={s.masonry}>
          {tiles.map((t, i) => (
            <div
              key={t.id}
              className={s.tile}
              style={{ aspectRatio: String(t.ratio) }}
              onClick={() => setActive(i)}
              data-cursor="expand"
            >
              <ArtPanel variant={t.variant} seed={t.seed} ratio={t.ratio} />
              <span className={s.tileLabel}>{t.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        className={`${s.lightbox} ${active !== null ? s.open : ''}`}
        onClick={(e) => { if (e.target === e.currentTarget) setActive(null); }}
      >
        {active !== null && (
          <>
            <button className={s.lightboxClose} onClick={() => setActive(null)} aria-label="Close">
              <IconX size={18} />
            </button>
            <button
              className={`${s.lightboxNav} ${s.prev}`}
              onClick={() => setActive((i) => (i === null ? 0 : (i - 1 + tiles.length) % tiles.length))}
              aria-label="Previous"
            >
              <IconChevronLeft size={22} />
            </button>
            <div className={s.lightboxInner}>
              <ArtPanel
                variant={tiles[active].variant}
                seed={tiles[active].seed}
                rounded={false}
                showOverlay={false}
              />
            </div>
            <button
              className={`${s.lightboxNav} ${s.next}`}
              onClick={() => setActive((i) => (i === null ? 0 : (i + 1) % tiles.length))}
              aria-label="Next"
            >
              <IconChevronRight size={22} />
            </button>
            <div className={s.lightboxCaption}>
              {active + 1} · {tiles.length} — {tiles[active].label}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
