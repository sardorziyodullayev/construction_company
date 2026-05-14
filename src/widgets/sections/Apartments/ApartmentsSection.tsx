import { useEffect, useMemo, useState } from 'react';
import { IconX, IconArrowRight, IconBrandTelegram, IconRulerMeasure, IconMountain, IconKey } from '@tabler/icons-react';
import { APARTMENTS, AREA_RANGE, TOTAL_PRICE_RANGE } from '@entities/apartment/model/data';
import type { Apartment, ApartmentSort, ApartmentStatus } from '@entities/apartment/model/types';
import { Button } from '@shared/ui/Button/Button';
import { ArtPanel } from '@shared/ui/ArtPanel/ArtPanel';
import { RevealText } from '@shared/ui/RevealText/RevealText';
import { useLeadStore } from '@shared/lib/store/leadStore';
import s from './ApartmentsSection.module.scss';

const ROOM_FILTERS = [1, 2, 3, 4, 5] as const;
const STATUS_FILTERS: { value: ApartmentStatus; label: string }[] = [
  { value: 'available', label: 'Available' },
  { value: 'reserved', label: 'Reserved' },
  { value: 'sold', label: 'Sold' },
];

const SORTS: { value: ApartmentSort; label: string }[] = [
  { value: 'price-asc', label: 'Price · low → high' },
  { value: 'price-desc', label: 'Price · high → low' },
  { value: 'area-asc', label: 'Area · small → large' },
  { value: 'area-desc', label: 'Area · large → small' },
  { value: 'floor-desc', label: 'Floor · highest' },
];

const fmtMoney = (n: number) => '$' + n.toLocaleString('en-US');

export function ApartmentsSection() {
  const [rooms, setRooms] = useState<number[]>([]);
  const [statuses, setStatuses] = useState<ApartmentStatus[]>([]);
  const [priceMin, setPriceMin] = useState(Math.floor(TOTAL_PRICE_RANGE.min / 1000) * 1000);
  const [priceMax, setPriceMax] = useState(Math.ceil(TOTAL_PRICE_RANGE.max / 1000) * 1000);
  const [areaMin, setAreaMin] = useState(AREA_RANGE.min);
  const [areaMax, setAreaMax] = useState(AREA_RANGE.max);
  const [sort, setSort] = useState<ApartmentSort>('price-asc');
  const [active, setActive] = useState<Apartment | null>(null);
  const [gTab, setGTab] = useState<'view' | 'plan'>('view');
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

  const filtered = useMemo(() => {
    let list = APARTMENTS.filter((a) => {
      const total = a.area * a.pricePerSqm;
      if (rooms.length && !rooms.includes(a.rooms)) return false;
      if (statuses.length && !statuses.includes(a.status)) return false;
      if (total < priceMin || total > priceMax) return false;
      if (a.area < areaMin || a.area > areaMax) return false;
      return true;
    });

    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.area * a.pricePerSqm - b.area * b.pricePerSqm); break;
      case 'price-desc': list.sort((a, b) => b.area * b.pricePerSqm - a.area * a.pricePerSqm); break;
      case 'area-asc': list.sort((a, b) => a.area - b.area); break;
      case 'area-desc': list.sort((a, b) => b.area - a.area); break;
      case 'floor-desc': list.sort((a, b) => b.floor - a.floor); break;
    }
    return list;
  }, [rooms, statuses, priceMin, priceMax, areaMin, areaMax, sort]);

  const toggleRoom = (r: number) =>
    setRooms((prev) => (prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r]));
  const toggleStatus = (st: ApartmentStatus) =>
    setStatuses((prev) => (prev.includes(st) ? prev.filter((x) => x !== st) : [...prev, st]));

  const reset = () => {
    setRooms([]); setStatuses([]); setSort('price-asc');
    setPriceMin(Math.floor(TOTAL_PRICE_RANGE.min / 1000) * 1000);
    setPriceMax(Math.ceil(TOTAL_PRICE_RANGE.max / 1000) * 1000);
    setAreaMin(AREA_RANGE.min); setAreaMax(AREA_RANGE.max);
  };

  const visible = filtered.slice(0, 12);

  return (
    <section id="apartments" className={s.apartments}>
      <div className={s.container}>
        <div className={s.head}>
          <div>
            <span className="eyebrow">The residences</span>
            <h2 className={s.title}>
              <RevealText text="Find your " />
              <em><RevealText text="future address." stagger={70} /></em>
            </h2>
          </div>
          <p className={s.lead}>
            Sixty curated residences across our active projects. Filter by everything that matters —
            then book a private tour in two clicks.
          </p>
        </div>

        <div className={s.filters}>
          <div className={s.filterGroup}>
            <span className={s.filterLabel}>Rooms</span>
            {ROOM_FILTERS.map((r) => (
              <button
                key={r}
                className={`${s.chip} ${rooms.includes(r) ? s.on : ''}`}
                onClick={() => toggleRoom(r)}
              >
                {r === 5 ? '5+' : r}
              </button>
            ))}
            <span className={s.filterLabel} style={{ marginLeft: 12 }}>Status</span>
            {STATUS_FILTERS.map((st) => (
              <button
                key={st.value}
                className={`${s.chip} ${statuses.includes(st.value) ? s.on : ''}`}
                onClick={() => toggleStatus(st.value)}
              >
                {st.label}
              </button>
            ))}
          </div>

          <div className={s.rangeWrap}>
            <div className={s.range}>
              <div className={s.rangeHead}>
                <span>Total price · USD</span>
                <strong>{fmtMoney(priceMin)} — {fmtMoney(priceMax)}</strong>
              </div>
              <div className={s.rangeInputs}>
                <input
                  type="number"
                  min={0}
                  step={5000}
                  value={priceMin}
                  onChange={(e) => setPriceMin(Math.max(0, Number(e.target.value) || 0))}
                />
                <input
                  type="number"
                  min={0}
                  step={5000}
                  value={priceMax}
                  onChange={(e) => setPriceMax(Math.max(0, Number(e.target.value) || 0))}
                />
              </div>
            </div>
            <div className={s.range}>
              <div className={s.rangeHead}>
                <span>Area · m²</span>
                <strong>{areaMin} — {areaMax}</strong>
              </div>
              <div className={s.rangeInputs}>
                <input
                  type="number"
                  min={0}
                  value={areaMin}
                  onChange={(e) => setAreaMin(Math.max(0, Number(e.target.value) || 0))}
                />
                <input
                  type="number"
                  min={0}
                  value={areaMax}
                  onChange={(e) => setAreaMax(Math.max(0, Number(e.target.value) || 0))}
                />
              </div>
            </div>
          </div>

          <select
            className={s.sortSelect}
            value={sort}
            onChange={(e) => setSort(e.target.value as ApartmentSort)}
          >
            {SORTS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>

          <button className={s.reset} onClick={reset}>Reset</button>
        </div>

        <div className={s.summary}>
          <div>
            Showing <strong>{visible.length}</strong> of <strong>{filtered.length}</strong> residences
            {filtered.length !== APARTMENTS.length && ` · ${APARTMENTS.length} total`}
          </div>
          <div>Updated weekly</div>
        </div>

        {filtered.length === 0 ? (
          <div className={s.emptyState}>No residences match your criteria. Try widening the range.</div>
        ) : (
          <div className={s.grid}>
            {visible.map((a) => {
              const total = a.area * a.pricePerSqm;
              return (
                <article
                  key={a.id}
                  className={s.apt}
                  onClick={() => { setGTab('view'); setActive(a); }}
                  data-cursor="open"
                >
                  <div className={s.aptArt}>
                    <ArtPanel variant={a.rooms >= 4 ? 'penthouse' : 'lobby'} seed={a.artSeed} />
                    <span className={`${s.aptStatus} ${s[a.status]}`}>
                      <span className="dot" />
                      {a.status}
                    </span>
                    <span className={s.aptProject}>{a.projectName}</span>
                  </div>
                  <div className={s.aptBody}>
                    <div className={s.aptHead}>
                      <div className={s.aptRooms}>
                        {a.rooms === 5 ? '5+' : a.rooms}
                        <small>{a.rooms === 1 ? 'studio' : 'rooms'}</small>
                      </div>
                      <div className={s.aptPrice}>
                        {fmtMoney(total)}
                        <small>total</small>
                      </div>
                    </div>
                    <div className={s.aptMeta}>
                      <div className={s.aptMetaCell}>
                        Area
                        <strong>{a.area} m²</strong>
                      </div>
                      <div className={s.aptMetaCell}>
                        Floor
                        <strong>{a.floor}</strong>
                      </div>
                      <div className={s.aptMetaCell}>
                        View
                        <strong style={{ textTransform: 'capitalize' }}>{a.view}</strong>
                      </div>
                    </div>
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

            <div className={s.detailLeft}>
              <div className={s.gallery}>
                {gTab === 'view' ? (
                  <ArtPanel variant={active.rooms >= 4 ? 'penthouse' : 'lobby'} seed={active.artSeed} rounded={false} />
                ) : (
                  <ArtPanel variant="plan" seed={active.planSeed} rounded={false} showOverlay={false} />
                )}
              </div>
              <div className={s.galleryTabs}>
                <button
                  className={`${s.galleryTab} ${gTab === 'view' ? s.active : ''}`}
                  onClick={() => setGTab('view')}
                >Interior view</button>
                <button
                  className={`${s.galleryTab} ${gTab === 'plan' ? s.active : ''}`}
                  onClick={() => setGTab('plan')}
                >Floor plan</button>
              </div>
            </div>

            <div className={s.detailRight}>
              <div>
                <span className="eyebrow">{active.projectName}</span>
                <h3 className={s.detailTitle}>
                  {active.rooms === 1 ? 'Studio residence' : `${active.rooms}-room residence`}, floor {active.floor}
                </h3>
              </div>

              <div>
                <div className={s.detailPrice}>
                  {fmtMoney(active.area * active.pricePerSqm)}
                  <small>{fmtMoney(active.pricePerSqm)} / m²</small>
                </div>
              </div>

              <div className={s.detailRow}>
                <div className={s.detailRowCell}>
                  <span className={s.detailRowLabel}><IconRulerMeasure size={11} style={{ marginRight: 5 }} />Area</span>
                  <span className={s.detailRowValue}>{active.area} m²</span>
                </div>
                <div className={s.detailRowCell}>
                  <span className={s.detailRowLabel}><IconKey size={11} style={{ marginRight: 5 }} />Status</span>
                  <span className={s.detailRowValue} style={{ textTransform: 'capitalize' }}>{active.status}</span>
                </div>
                <div className={s.detailRowCell}>
                  <span className={s.detailRowLabel}><IconMountain size={11} style={{ marginRight: 5 }} />View</span>
                  <span className={s.detailRowValue} style={{ textTransform: 'capitalize' }}>{active.view}</span>
                </div>
              </div>

              <div className={s.features}>
                {active.features.map((f) => <div key={f} className={s.feature}>{f}</div>)}
              </div>

              <div className={s.detailActions}>
                <Button
                  rightIcon={<IconArrowRight size={16} />}
                  onClick={() => {
                    openLead({ source: 'apartment', context: `${active.rooms}-room · ${active.area}m² · ${active.projectName}` });
                    setActive(null);
                  }}
                >
                  {active.status === 'available' ? 'Reserve viewing' : 'Request alternative'}
                </Button>
                <Button variant="ghost" leftIcon={<IconBrandTelegram size={16} />}>
                  Brochure
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
