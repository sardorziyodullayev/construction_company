import { FormEvent, useState } from 'react';
import {
  IconPhone,
  IconBrandTelegram,
  IconMail,
  IconMapPin,
  IconCheck,
  IconArrowRight,
} from '@tabler/icons-react';
import { ArtPanel } from '@shared/ui/ArtPanel/ArtPanel';
import { Button } from '@shared/ui/Button/Button';
import { RevealText } from '@shared/ui/RevealText/RevealText';
import s from './ContactSection.module.scss';

interface Form { name: string; phone: string; email: string; interest: string; consent: boolean; }
const initial: Form = { name: '', phone: '', email: '', interest: '', consent: false };

const INTERESTS = ['Penthouse', 'Family residence', 'Studio', 'Villa', 'Investment', 'Other'];

export function ContactSection() {
  const [form, setForm] = useState<Form>(initial);
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string; consent?: string }>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (form.name.trim().length < 2) errs.name = 'Please enter your full name.';
    if (!form.phone.match(/^[+\d\s()-]{7,}$/)) errs.phone = 'Please enter a valid phone.';
    if (form.email && !form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Please enter a valid email.';
    if (!form.consent) errs.consent = 'Required.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSending(true);
    setTimeout(() => { setSending(false); setDone(true); }, 1200);
  };

  return (
    <section id="contact" className={s.contact}>
      <div className={s.container}>
        <div className={s.layout}>
          <div className={s.left}>
            <div>
              <span className="eyebrow">Reach the studio</span>
              <h2 className={s.title}>
                <RevealText text="Two clicks " />
                <em><RevealText text="from " stagger={70} /></em>
                <RevealText text="a private tour." stagger={70} />
              </h2>
            </div>
            <p className={s.lead}>
              Reach our senior advisor directly — by phone, Telegram, or by completing the form.
              We respond within 30 minutes during business hours.
            </p>

            <div className={s.contactGrid}>
              <a className={s.contactCard} href="tel:+998712002222" data-cursor="call">
                <div className={s.contactIcon}><IconPhone size={20} /></div>
                <div>
                  <div className={s.contactLabel}>Direct line</div>
                  <div className={s.contactValue}>+998 71 200 22 22</div>
                </div>
              </a>
              <a className={s.contactCard} href="https://t.me/qasr_uz" target="_blank" rel="noreferrer" data-cursor="chat">
                <div className={s.contactIcon}><IconBrandTelegram size={20} /></div>
                <div>
                  <div className={s.contactLabel}>Telegram concierge</div>
                  <div className={s.contactValue}>@qasr_uz</div>
                </div>
              </a>
              <a className={s.contactCard} href="mailto:hello@qasr.uz" data-cursor="email">
                <div className={s.contactIcon}><IconMail size={20} /></div>
                <div>
                  <div className={s.contactLabel}>Email</div>
                  <div className={s.contactValue}>hello@qasr.uz</div>
                </div>
              </a>
              <a className={s.contactCard} data-cursor="visit">
                <div className={s.contactIcon}><IconMapPin size={20} /></div>
                <div>
                  <div className={s.contactLabel}>Sales gallery</div>
                  <div className={s.contactValue}>Amir Temur St, 107A</div>
                </div>
              </a>
            </div>

            <div className={s.hours}>
              <div className={s.hourRow}><span>Mon – Fri</span><strong>09:00 — 20:00</strong></div>
              <div className={s.hourRow}><span>Saturday</span><strong>10:00 — 18:00</strong></div>
              <div className={s.hourRow}><span>Sunday</span><strong>By appointment</strong></div>
            </div>

            <div className={s.mapCard}>
              <div className={s.mapBg}>
                <ArtPanel variant="aerial" seed={88} rounded={false} showOverlay={false} />
              </div>
              <div className={s.mapPin}>
                <div className={s.mapPinDot} />
                <div className={s.mapPinLabel}>QASR Sales Gallery</div>
              </div>
            </div>
          </div>

          <div className={s.formCard}>
            <div className={s.formArt}>
              <ArtPanel variant="penthouse" seed={3} rounded={false} showOverlay={false} />
            </div>
            <div className={s.formInner}>
              {!done ? (
                <>
                  <h3 className={s.formTitle}>Request a private consultation.</h3>
                  <p className={s.formSub}>
                    Tell us a little about what you are looking for. Our senior advisor will reach out
                    within 30 minutes.
                  </p>

                  <form onSubmit={submit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div className={s.grid}>
                      <div className={s.field}>
                        <span className={s.label}>Full name</span>
                        <input
                          className={s.input}
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Aziza Karimova"
                        />
                        {errors.name && <span className={s.error}>{errors.name}</span>}
                      </div>
                      <div className={s.field}>
                        <span className={s.label}>Phone</span>
                        <input
                          className={s.input}
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+998 90 000 00 00"
                        />
                        {errors.phone && <span className={s.error}>{errors.phone}</span>}
                      </div>
                      <div className={s.field} style={{ gridColumn: '1 / -1' }}>
                        <span className={s.label}>Email (optional)</span>
                        <input
                          className={s.input}
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                        />
                        {errors.email && <span className={s.error}>{errors.email}</span>}
                      </div>
                      <div className={s.field} style={{ gridColumn: '1 / -1' }}>
                        <span className={s.label}>I'm interested in</span>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                          {INTERESTS.map((i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setForm({ ...form, interest: i })}
                              style={{
                                padding: '8px 14px',
                                fontFamily: 'var(--font-mono)',
                                fontSize: 11,
                                letterSpacing: '0.12em',
                                textTransform: 'uppercase',
                                borderRadius: 999,
                                border: '1px solid',
                                borderColor: form.interest === i ? 'var(--accent)' : 'rgba(255,255,255,0.1)',
                                background: form.interest === i ? 'var(--accent)' : 'transparent',
                                color: form.interest === i ? 'var(--ink-950)' : 'var(--fg-muted)',
                                cursor: 'pointer',
                                transition: 'all 220ms ease',
                              }}
                            >
                              {i}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className={s.row}>
                      <label className={s.consent}>
                        <input
                          type="checkbox"
                          checked={form.consent}
                          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                        />
                        <span>
                          I agree to QASR storing my data for this request.
                          {errors.consent && <span style={{ color: 'var(--danger)', marginLeft: 4 }}>· required</span>}
                        </span>
                      </label>
                      <Button
                        type="submit"
                        rightIcon={sending ? null : <IconArrowRight size={16} />}
                        disabled={sending}
                      >
                        {sending ? 'Sending…' : 'Send request'}
                      </Button>
                    </div>
                  </form>
                </>
              ) : (
                <div className={s.success}>
                  <div className={s.successIcon}>
                    <IconCheck size={28} stroke={2.5} />
                  </div>
                  <h3 className={s.formTitle}>Thank you, {form.name.split(' ')[0] || 'we received it'}.</h3>
                  <p className={s.formSub}>
                    Your request has been forwarded to our senior advisor. We will be in touch within 30 minutes.
                  </p>
                  <Button
                    variant="ghost"
                    leftIcon={<IconBrandTelegram size={16} />}
                    onClick={() => window.open('https://t.me/qasr_uz', '_blank')}
                  >
                    Continue on Telegram
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
