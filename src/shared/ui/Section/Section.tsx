import { ReactNode, CSSProperties } from 'react';
import s from './Section.module.scss';

interface Props {
  id?: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function Section({ id, children, className, style }: Props) {
  return (
    <section id={id} className={`${s.section} ${className ?? ''}`} style={style}>
      <div className={s.container}>{children}</div>
    </section>
  );
}

interface HeaderProps {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
}

export function SectionHeader({ eyebrow, title, lead, action }: HeaderProps) {
  return (
    <header className={s.header}>
      <div>
        {eyebrow && <span className={s.eyebrow}>{eyebrow}</span>}
        <h2 className={s.title}>{title}</h2>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
        {lead && <p className={s.lead}>{lead}</p>}
        {action}
      </div>
    </header>
  );
}
