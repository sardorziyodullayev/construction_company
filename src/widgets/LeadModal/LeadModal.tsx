import { FormEvent, useEffect, useState } from 'react';
import { IconX, IconCheck, IconBrandTelegram, IconArrowRight } from '@tabler/icons-react';
import { useLeadStore } from '@shared/lib/store/leadStore';
import { Button } from '@shared/ui/Button/Button';
import { ArtPanel } from '@shared/ui/ArtPanel/ArtPanel';
import s from './LeadModal.module.scss';

interface FormState {
  name: string;
  phone: string;
  email: string;
  message: string;
  consent: boolean;
}

interface Errors {
  name?: string;
  phone?: string;
  email?: string;
  consent?: string;
}

const initial: FormState = { name: '', phone: '', email: '', message: '', consent: false };

export function LeadModal() {
  const { open, payload, submitting, submitted, closeModal, setSubmitting, setSubmitted } = useLeadStore();
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setForm(initial);
        setErrors({});
      }, 320);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, closeModal]);

  const validate = (): Errors => {
    const errs: Errors = {};
    if (form.name.trim().length < 2) errs.name = 'Please enter your full name.';
    if (!form.phone.match(/^[+\d\s()-]{7,}$/)) errs.phone = 'Please enter a valid phone.';
    if (form.email && !form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Please enter a valid email.';
    if (!form.consent) errs.consent = 'Required';
    return errs;
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSubmitting(true);
    // Simulate network — premium UX with intentional delay
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1100);
  };

  const subjectLabel = payload?.source === 'apartment'
    ? 'Reserve viewing'
    : payload?.source === 'project'
      ? 'Project enquiry'
      : 'Private consultation';

  return (
    <div
      className={`${s.overlay} ${open ? s.open : ''}`}
      onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
      aria-hidden={!open}
    >
      <div className={s.dialog} role="dialog" aria-modal="true">
        <button className={s.close} onClick={closeModal} aria-label="Close">
          <IconX size={16} />
        </button>

        <div className={s.side}>
          <ArtPanel variant="lobby" seed={11} showOverlay={false} rounded={false} />
          <div className={s.sideContent}>
            <div>
              <span className={s.sideEyebrow}>{subjectLabel}</span>
              <h3 className={s.sideTitle}>A private conversation, on your terms.</h3>
            </div>
            <div className={s.sideMeta}>
              <div className={s.sideMetaRow}>
                <span>Response time</span>
                <span>Within 30 minutes, Mon–Sat</span>
              </div>
              <div className={s.sideMetaRow}>
                <span>What to expect</span>
                <span>Discovery call · private tour · floor plan brief</span>
              </div>
              <div className={s.sideMetaRow}>
                <span>Confidentiality</span>
                <span>NDA available on request</span>
              </div>
            </div>
          </div>
        </div>

        <div className={s.body}>
          {!submitted ? (
            <>
              <div>
                <h2 className={s.heading}>Request a private consultation</h2>
                <p className={s.sub}>
                  Share your contact and our senior advisor will reach out personally
                  {payload?.context ? <> — referencing <strong>{payload.context}</strong>.</> : '.'}
                </p>
              </div>

              <form onSubmit={submit} noValidate>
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
                    <span className={s.label}>What are you looking for?</span>
                    <textarea
                      className={s.textarea}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="A 3-bedroom penthouse with panoramic views, completion within 18 months…"
                    />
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
                      I agree to QASR storing my data for the purpose of this request.
                      {errors.consent && <span style={{ color: 'var(--danger)', marginLeft: 6 }}>·  required</span>}
                    </span>
                  </label>
                  <Button
                    type="submit"
                    size="md"
                    rightIcon={submitting ? null : <IconArrowRight size={16} />}
                    disabled={submitting}
                  >
                    {submitting ? 'Sending…' : 'Submit request'}
                  </Button>
                </div>
              </form>
            </>
          ) : (
            <div className={s.success}>
              <div className={s.successIcon}><IconCheck size={28} stroke={2.5} /></div>
              <h2 className={s.heading}>Thank you, {form.name.split(' ')[0] || 'we received it'}.</h2>
              <p className={s.sub} style={{ maxWidth: 380, margin: '0 auto' }}>
                Your request is on its way to our senior advisor. We will contact you within 30 minutes.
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
  );
}
