import { IconArrowRight, IconPlayerPlay, IconChevronDown, IconAward } from '@tabler/icons-react';
import { Button } from '@shared/ui/Button/Button';
import { RevealText } from '@shared/ui/RevealText/RevealText';
import { ArtPanel } from '@shared/ui/ArtPanel/ArtPanel';
import { Counter } from '@shared/ui/Counter/Counter';
import { Magnetic } from '@shared/ui/Magnetic/Magnetic';
import { useLeadStore } from '@shared/lib/store/leadStore';
import { scrollToSection } from '@shared/lib/hooks/useSmoothScroll';
import s from './HeroSection.module.scss';

export function HeroSection() {
  const openLead = useLeadStore((st) => st.openModal);

  return (
    <section id="hero" className={s.hero}>
      <div className={s.bg}>
        <div className={s.glow1} />
        <div className={s.glow2} />
        <div className={s.skylineWrap}>
          <ArtPanel variant="skyline" seed={9} showOverlay={false} rounded={false} />
        </div>
        <div className={s.grid} />
        <div className="noise" />
      </div>

      <div className={s.container}>
        <div className={s.eyebrow}>
          <span className="dot" />
          <span>QASR Development · est. 2007</span>
          <span className="bar" />
          <span>Tashkent · Samarkand · Bukhara</span>
        </div>

        <h1 className={s.title}>
          <RevealText text="Residences" />
          <br />
          <RevealText text="reimagined" stagger={80} />{' '}
          <RevealText text="for" stagger={80} />{' '}
          <em><RevealText text="those" stagger={80} /></em>
          <br />
          <em><RevealText text="who demand more." stagger={70} /></em>
        </h1>

        <p className={s.lead}>
          We design and build limited collections of premium residences across Uzbekistan —
          where architecture, craftsmanship and service converge into a single, considered standard of living.
        </p>

        <div className={s.actions}>
          <Magnetic strength={14}>
            <Button
              size="lg"
              rightIcon={<IconArrowRight size={18} />}
              onClick={() => openLead({ source: 'hero' })}
              data-cursor="reserve"
            >
              Reserve a private tour
            </Button>
          </Magnetic>
          <Magnetic strength={14}>
            <Button
              size="lg"
              variant="glass"
              leftIcon={<IconPlayerPlay size={16} />}
              onClick={() => scrollToSection('projects')}
              data-cursor="explore"
            >
              Explore the collection
            </Button>
          </Magnetic>
        </div>

        <div className={s.trust}>
          <div className={s.trustItem}>
            <div className={s.trustNum}>
              <Counter to={18} />
              <small>+</small>
            </div>
            <div className={s.trustLabel}>Years building landmarks</div>
          </div>
          <div className={s.trustItem}>
            <div className={s.trustNum}>
              <Counter to={42} />
            </div>
            <div className={s.trustLabel}>Completed projects</div>
          </div>
          <div className={s.trustItem}>
            <div className={s.trustNum}>
              <Counter to={4280} />
              <small>+</small>
            </div>
            <div className={s.trustLabel}>Keys handed to clients</div>
          </div>
          <div className={s.trustItem}>
            <div className={s.trustNum}>
              <Counter to={96} suffix="%" />
            </div>
            <div className={s.trustLabel}>On-time delivery</div>
          </div>
        </div>
      </div>

      <div className={s.scrollDown} onClick={() => scrollToSection('about')}>
        <IconChevronDown size={14} />
        <span>Scroll to discover</span>
      </div>

      <div className={s.ratings}>
        <span className={s.award}><IconAward size={12} style={{ marginRight: 8 }} />Best Developer · Uzbekistan 2024</span>
        <span className={s.award}>Top-rated · Forbes UZ</span>
      </div>
    </section>
  );
}
