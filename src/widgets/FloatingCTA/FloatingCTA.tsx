import { useEffect, useState } from 'react';
import { IconPhone } from '@tabler/icons-react';
import { useLeadStore } from '@shared/lib/store/leadStore';
import s from './FloatingCTA.module.scss';

export function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const openLead = useLeadStore((s) => s.openModal);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      className={`${s.fab} ${visible ? s.visible : ''}`}
      onClick={() => openLead({ source: 'floating' })}
      data-cursor="call"
    >
      <span className={s.icon}>
        <IconPhone size={18} />
      </span>
      <span className={s.label}>Talk to advisor</span>
    </button>
  );
}
