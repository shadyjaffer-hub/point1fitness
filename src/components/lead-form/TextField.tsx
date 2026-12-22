import { useId, type ComponentProps } from 'react';
import { AlertIcon } from '../icons';
import styles from './LeadForm.module.css';

interface TextFieldProps extends Omit<ComponentProps<'input'>, 'id' | 'className'> {
  label: string;
  /** Shown under the field and read with it by screen readers. */
  error?: string;
}

/** A required text input with its label and error. */
export function TextField({ label, error, ...input }: TextFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        {...input}
        id={id}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={styles.input}
      />
      {error && (
        <p id={errorId} className={styles.error}>
          <AlertIcon width="16" height="16" className={styles.errorIcon} />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
