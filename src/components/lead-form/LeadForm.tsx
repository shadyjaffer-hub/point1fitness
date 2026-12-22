import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useSubmitLead } from '../../hooks/useSubmitLead';
import { DEFAULT_LANGUAGE, isLanguage } from '../../i18n/languages';
import { formatEgyptianMobile } from '../../lib/phone';
import {
  LEAD_NAME_MAX,
  leadContactSchema,
  type LeadContact,
  type LeadInterest,
} from '../../lib/schemas/lead';
import type { Service } from '../../lib/schemas/service';
import { LeadSent } from './LeadSent';
import { TextField } from './TextField';
import { WhatsAppLine } from './WhatsAppLine';
import styles from './LeadForm.module.css';

/** Only bots fill this in. An unusual name, so browser autofill leaves it alone. */
const TRAP_FIELD = 'p1f_leave_empty';

interface LeadFormProps {
  interest: LeadInterest;
  /** The service the WhatsApp message names. */
  whatsAppService: Service;
  /** Wording of this form, already translated. Everything else is shared (`leadForm.*`). */
  copy: {
    title: string;
    intro: string;
    submit: string;
    privacy: string;
    /** Gets the number as "010 1234 5678". */
    sent: (number: string) => string;
  };
  /** Extra fields, between the phone and the button (010's interest choice). */
  children?: ReactNode;
}

/**
 * The card that asks for a name and a phone number and hands them over as a lead. Shared by online
 * coaching (012) and the call-back form (010); see specs/012-online-coaching/contracts/lead-form.md.
 */
export function LeadForm({ interest, whatsAppService, copy, children }: LeadFormProps) {
  const { t, i18n } = useTranslation();
  const titleId = useId();
  const submitLead = useSubmitLead();
  const [sent, setSent] = useState<LeadContact | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(leadContactSchema),
    defaultValues: { name: '', phone: '' },
  });
  /** Set from the tap itself, so a second tap before the next render is ignored too. */
  const busy = useRef(false);
  const focusName = useRef(false);

  useEffect(() => {
    if (sent || !focusName.current) return;
    focusName.current = false;
    setFocus('name');
  }, [sent, setFocus]);

  async function send(contact: LeadContact, isBot: boolean) {
    if (!isBot) {
      const locale = isLanguage(i18n.resolvedLanguage) ? i18n.resolvedLanguage : DEFAULT_LANGUAGE;
      try {
        await submitLead.mutateAsync({ ...contact, interest, locale });
      } catch {
        return; // submitLead.isError shows the message; the fields keep their values
      }
    }
    setSent(contact);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    busy.current = true;
    const isBot = Boolean(new FormData(event.currentTarget).get(TRAP_FIELD));
    if (submitLead.isError) submitLead.reset();
    try {
      await handleSubmit((contact) => send(contact, isBot))(event);
    } finally {
      busy.current = false;
    }
  }

  function sendAnother() {
    reset();
    submitLead.reset();
    focusName.current = true;
    setSent(null);
  }

  if (sent) {
    return (
      <LeadSent
        name={sent.name}
        message={copy.sent(formatEgyptianMobile(sent.phone))}
        whatsAppService={whatsAppService}
        onSendAnother={sendAnother}
      />
    );
  }

  return (
    <form noValidate aria-labelledby={titleId} className={styles.card} onSubmit={onSubmit}>
      <div>
        <h3 id={titleId} className={styles.title}>
          {copy.title}
        </h3>
        <p className={styles.intro}>{copy.intro}</p>
      </div>
      <TextField
        {...register('name')}
        type="text"
        autoComplete="name"
        maxLength={LEAD_NAME_MAX}
        label={t('leadForm.name')}
        error={errors.name && t('leadForm.errors.name')}
      />
      <TextField
        {...register('phone')}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        dir="ltr"
        placeholder={t('leadForm.phonePlaceholder')}
        label={t('leadForm.phone')}
        error={errors.phone && t('leadForm.errors.phone')}
      />
      <div aria-hidden="true" className={styles.trap}>
        <input type="text" name={TRAP_FIELD} tabIndex={-1} autoComplete="off" />
      </div>
      {children}
      {submitLead.isError && (
        <div>
          <p role="alert" className={styles.failed}>
            {t('leadForm.failed')}
          </p>
          <WhatsAppLine service={whatsAppService} />
        </div>
      )}
      {/* aria-disabled, not disabled: a disabled button would drop keyboard focus. */}
      <button
        type="submit"
        aria-disabled={submitLead.isPending || undefined}
        className={styles.submit}
      >
        {submitLead.isPending ? t('leadForm.sending') : copy.submit}
      </button>
      <p className={styles.privacy}>{copy.privacy}</p>
    </form>
  );
}
