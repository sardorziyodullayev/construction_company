import { FormEvent, useState } from 'react';
import { IconBrandInstagram, IconBrandTelegram, IconBrandYoutube, IconBrandLinkedin, IconCheck } from '@tabler/icons-react';
import { scrollToSection } from '@shared/lib/hooks/useSmoothScroll';
import s from './Footer.module.scss';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className={s.footer}>
      <div className={s.bigMark}>QASR</div>

      <div className={s.container}>
        <div className={s.top}>
          <div className={s.brand}>
            <div className={s.title}>Crafted&nbsp;for those who demand more.</div>
            <p className={s.tagline}>
              QASR is a premium development studio creating residences where architecture,
              craftsmanship and timeless design converge.
            </p>
            <div className={s.subscribe}>
              <form className={s.subscribeForm} onSubmit={submit}>
                <input
                  className={s.subscribeInput}
                  placeholder="Your email for the brochure"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  required
                />
                <button className={s.subscribeBtn} type="submit">
                  {subscribed ? <IconCheck size={16} /> : 'Subscribe'}
                </button>
              </form>
              <span className={s.subscribeHint}>
                {subscribed ? 'Welcome — check your inbox.' : 'Quarterly updates. No spam. Unsubscribe anytime.'}
              </span>
            </div>
          </div>

          <div>
            <div className={s.colTitle}>Discover</div>
            <ul className={s.colList}>
              <li className={s.colItem} onClick={() => scrollToSection('projects')}>Projects</li>
              <li className={s.colItem} onClick={() => scrollToSection('apartments')}>Residences</li>
              <li className={s.colItem} onClick={() => scrollToSection('progress')}>Progress</li>
              <li className={s.colItem} onClick={() => scrollToSection('gallery')}>Gallery</li>
            </ul>
          </div>

          <div>
            <div className={s.colTitle}>Studio</div>
            <ul className={s.colList}>
              <li className={s.colItem} onClick={() => scrollToSection('about')}>About</li>
              <li className={s.colItem} onClick={() => scrollToSection('testimonials')}>Clients</li>
              <li className={s.colItem}>Press</li>
              <li className={s.colItem}>Careers</li>
            </ul>
          </div>

          <div>
            <div className={s.colTitle}>Contact</div>
            <ul className={s.colList}>
              <li className={s.colItem}>+998 71 200 22 22</li>
              <li className={s.colItem}>hello@qasr.uz</li>
              <li className={s.colItem}>Amir Temur St, 107A</li>
              <li className={s.colItem}>Tashkent, Uzbekistan</li>
            </ul>
          </div>
        </div>

        <div className={s.bottom}>
          <div>© {new Date().getFullYear()} QASR Development LLC. All rights reserved.</div>
          <div className={s.legal}>
            <span>Privacy</span>
            <span>Terms</span>
            <span>Cookies</span>
          </div>
          <div className={s.socials}>
            <a className={s.social} aria-label="Instagram"><IconBrandInstagram size={16} /></a>
            <a className={s.social} aria-label="Telegram"><IconBrandTelegram size={16} /></a>
            <a className={s.social} aria-label="YouTube"><IconBrandYoutube size={16} /></a>
            <a className={s.social} aria-label="LinkedIn"><IconBrandLinkedin size={16} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
