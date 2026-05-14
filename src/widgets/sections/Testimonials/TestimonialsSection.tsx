import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import 'swiper/css/effect-fade';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { RevealText } from '@shared/ui/RevealText/RevealText';
import s from './TestimonialsSection.module.scss';

interface Item {
  quote: string;
  name: string;
  role: string;
  project: string;
  type: string;
  signedOn: string;
}

const ITEMS: Item[] = [
  {
    quote:
      'We compared every premium developer in Tashkent. QASR was the only one whose finished work matched their renderings. We bought a second residence the year after we moved in.',
    name: 'Aziza Karimova',
    role: 'Founder, Karimova & Partners',
    project: 'QASR Chilanzar Court',
    type: '4-room residence',
    signedOn: 'March 2023',
  },
  {
    quote:
      'The architecture is uncompromising — but it is the service that turned us into clients for life. Our manager has known us, and our preferences, since the first viewing.',
    name: 'Bobur Sultanov',
    role: 'CEO, Sultanov Holdings',
    project: 'QASR Mirzo Ulugbek',
    type: 'Sky penthouse · L36',
    signedOn: 'November 2024',
  },
  {
    quote:
      'I have lived in Geneva, Dubai and London. The QASR penthouse is the first home in Tashkent that meets the standard I expect — and exceeds it on craftsmanship.',
    name: 'Dr. Elnora Yusupova',
    role: 'Cardiologist · Geneva, Tashkent',
    project: 'QASR Villa Bostonliq',
    type: 'Estate · 920 m²',
    signedOn: 'August 2024',
  },
  {
    quote:
      'As a fund, we underwrite developers carefully. QASR is the only one in Uzbekistan we are comfortable backing at scale — their delivery record is genuinely audit-grade.',
    name: 'James Whitfield',
    role: 'Partner, Sand & Stone Capital · London',
    project: 'QASR Business Bay',
    type: 'Institutional partner',
    signedOn: 'February 2025',
  },
  {
    quote:
      'They listened. The brief was to design a home that would still feel modern in twenty years — and that is what we received. Three years in, it has only become more so.',
    name: 'Otabek Rakhimov',
    role: 'Family office principal',
    project: 'QASR Chilanzar Court',
    type: '5-room residence',
    signedOn: 'May 2022',
  },
];

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section id="testimonials" className={s.testimonials}>
      <div className={s.container}>
        <div className={s.head}>
          <div>
            <span className={s.headEyebrow}>Clients</span>
            <h2 className={s.title}>
              <RevealText text="What we hear, " />
              <em><RevealText text="quietly, " stagger={70} /></em>
              <RevealText text="years later." stagger={70} />
            </h2>
          </div>
          <p className={s.lead}>
            Our most meaningful endorsement is repeat business. Sixty-two percent of QASR residents
            return for a second residence or refer a peer. These are five of their stories.
          </p>
        </div>

        <div className={s.slider}>
          <Swiper
            modules={[Autoplay, EffectFade]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            autoplay={{ delay: 7000, disableOnInteraction: false }}
            loop
            onSlideChange={(sw) => setIndex(sw.realIndex)}
            onSwiper={(sw) => { swiperRef.current = sw; }}
          >
            {ITEMS.map((t) => (
              <SwiperSlide key={t.name}>
                <div className={s.card}>
                  <div>
                    <div className={s.quoteIcon}>“</div>
                    <p className={s.quote}>{t.quote}</p>
                    <div className={s.author}>
                      <div className={s.avatar}>{t.name.split(' ')[0][0]}</div>
                      <div className={s.authorMeta}>
                        <span className={s.authorName}>{t.name}</span>
                        <span className={s.authorRole}>{t.role}</span>
                      </div>
                    </div>
                  </div>
                  <div className={s.side}>
                    <div className={s.sideRow}>
                      <span className={s.sideLabel}>Residence</span>
                      <span className={s.sideValue}>{t.project}</span>
                    </div>
                    <div className={s.sideRow}>
                      <span className={s.sideLabel}>Type</span>
                      <span className={s.sideValue}>{t.type}</span>
                    </div>
                    <div className={s.sideRow}>
                      <span className={s.sideLabel}>Signed</span>
                      <span className={s.sideValue}>{t.signedOn}</span>
                    </div>
                    <div className={s.sideRow}>
                      <span className={s.sideLabel}>Rating</span>
                      <div className={s.stars}>
                        {[1, 2, 3, 4, 5].map((i) => <span key={i} className={s.starDot} />)}
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className={s.controls}>
            <div className={s.dots}>
              {ITEMS.map((_, i) => (
                <span
                  key={i}
                  className={`${s.dot} ${i === index ? s.active : ''}`}
                  onClick={() => swiperRef.current?.slideToLoop(i)}
                />
              ))}
            </div>
            <div className={s.nav}>
              <button className={s.navBtn} onClick={() => swiperRef.current?.slidePrev()} aria-label="Previous">
                <IconChevronLeft size={20} />
              </button>
              <button className={s.navBtn} onClick={() => swiperRef.current?.slideNext()} aria-label="Next">
                <IconChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
