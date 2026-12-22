import type { ComponentType, SVGProps } from 'react';
import { ChatIcon, ClipboardIcon, CutleryIcon, DumbbellIcon } from '../../../components/icons';
import type { Language } from '../../../i18n/languages';
import { localize } from '../../../lib/schemas/localized';
import type { Benefit, BenefitIcon } from '../../../lib/schemas/onlineCoaching';
import styles from './OnlineCoaching.module.css';

const ICONS: Record<BenefitIcon, ComponentType<Omit<SVGProps<SVGSVGElement>, 'children'>>> = {
  training: DumbbellIcon,
  nutrition: CutleryIcon,
  checkIn: ClipboardIcon,
  chat: ChatIcon,
};

interface BenefitsProps {
  benefits: readonly Benefit[];
  language: Language;
}

/** What the client gets: icon, title and one line each. */
export function Benefits({ benefits, language }: BenefitsProps) {
  return (
    <ul role="list" className={styles.benefits}>
      {benefits.map((benefit) => {
        const Icon = ICONS[benefit.icon];
        return (
          <li key={benefit.id} className={styles.benefit}>
            <span className={styles.benefitIcon}>
              <Icon width="22" height="22" />
            </span>
            <div>
              <p className={styles.benefitTitle}>{localize(benefit.title, language)}</p>
              <p className={styles.benefitText}>{localize(benefit.text, language)}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
