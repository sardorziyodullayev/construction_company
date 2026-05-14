import { useEffect, useState } from 'react';
import { IconSun, IconMoon, IconPhone } from '@tabler/icons-react';
import { scrollToSection } from '@shared/lib/hooks/useSmoothScroll';
import { useThemeStore } from '@shared/lib/store/themeStore';
import { useLeadStore } from '@shared/lib/store/leadStore';
import { useScrollProgress } from '@shared/lib/hooks/useScrollProgress';
import { Button } from '@shared/ui/Button/Button';
import s from './Header.module.scss';

const NAV = [
  { id: 'projects', label: 'Projects' },
  { id: 'apartments', label: 'Residences' },
  { id: 'progress', label: 'Progress' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'Studio' },
  { id: 'contact', label: 'Contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scheme, toggle } = useThemeStore();
  const openLead = useLeadStore((s) => s.openModal);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const handleNav = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToSection(id), open ? 280 : 0);
  };

  return (
    <>
      <header className={`${s.header} ${scrolled ? s.scrolled : ''}`}>
        <a className={s.logo} onClick={() => handleNav('hero')} data-cursor="home">
          <span className={s.logoMark}>Q</span>
          <span className={s.logoLabel}>
            QASR
            <small>Development · Tashkent</small>
          </span>
        </a>

        <nav className={s.nav}>
          {NAV.map((n) => (
            <span key={n.id} className={s.navItem} onClick={() => handleNav(n.id)}>
              {n.label}
            </span>
          ))}
        </nav>

        <div className={s.actions}>
          <button className={s.iconBtn} onClick={toggle} aria-label="Toggle theme">
            {scheme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
          </button>
          <Button
            variant="primary"
            size="sm"
            className={s.cta}
            leftIcon={<IconPhone size={16} />}
            onClick={() => openLead({ source: 'hero' })}
          >
            Consultation
          </Button>
          <button
            className={`${s.burger} ${open ? s.open : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <span />
            <span />
          </button>
        </div>

        <div className={s.progress} style={{ transform: `scaleX(${progress})` }} />
      </header>

      <div className={`${s.mobileWrap} ${open ? s.open : ''}`}>
        <div className={s.mobileBg} onClick={() => setOpen(false)} />
        <div className={s.mobilePanel}>
          {NAV.map((n, i) => (
            <div
              key={n.id}
              className={s.mobileItem}
              style={{ transitionDelay: open ? `${i * 60 + 200}ms` : '0ms' }}
              onClick={() => handleNav(n.id)}
            >
              {n.label}
            </div>
          ))}
          <div className={s.mobileMeta}>
            <div>+998 71 200 22 22</div>
            <div>Amir Temur St, 107A · Tashkent</div>
          </div>
        </div>
      </div>
    </>
  );
}
