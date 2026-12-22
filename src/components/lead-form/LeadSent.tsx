import { useEffect, useId, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import type { Service } from '../../lib/schemas/service';
import { CheckIcon } from '../icons';
import { WhatsAppLine } from './WhatsAppLine';
import styles from './LeadForm.module.css';

interface LeadSentProps {
  name: string;
  /** "One of our coaches will call you soon on …", ready to show. */
  message: string;
  whatsAppService: Service;
  onSendAnother: () => void;
}

/**
 * The thank-you that replaces the form. The submit button is gone by now, so focus moves to the
 * heading, which also makes screen readers read the result.
 */
export function LeadSent({ name, message, whatsAppService, onSendAnother }: LeadSentProps) {
  const { t } = useTranslation();
  const messageId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => headingRef.current?.focus(), []);

  return (
    <div className={styles.card}>
      <span className={styles.tick}>
        <CheckIcon width="26" height="26" />
      </span>
      <h3 ref={headingRef} tabIndex={-1} aria-describedby={messageId} className={styles.title}>
        {t('leadForm.thanks', { name })}
      </h3>
      <p id={messageId} className={styles.sentMessage}>
        {message}
      </p>
      <div>
        <WhatsAppLine service={whatsAppService} />
        <button type="button" className={styles.another} onClick={onSendAnother}>
          {t('leadForm.sendAnother')}
        </button>
      </div>
    </div>
  );
}
