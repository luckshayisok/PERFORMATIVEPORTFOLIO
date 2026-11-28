import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode, Ref } from 'react';
import { profile } from '../../data/site';
import styles from './EmailMenu.module.css';

const SUBJECT = 'Hi Lakshya';

/**
 * An email button that works without a mail app.
 *
 * A bare mailto: link does nothing on machines with no mail app set up,
 * which is most people who use email in the browser. So the button opens a
 * small menu instead: write in Gmail, write in Outlook, open the mail app,
 * or copy the address.
 */
export function EmailMenu({
  className,
  children,
  label,
  align = 'center',
  buttonRef,
}: {
  className?: string;
  children: ReactNode;
  /** the button's accessible name, when `children` is not plain text */
  label?: string;
  align?: 'center' | 'right';
  buttonRef?: Ref<HTMLButtonElement>;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrap = useRef<HTMLSpanElement>(null);
  const menuId = useId();

  // close on a click outside, or on Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const to = encodeURIComponent(profile.email);
  const su = encodeURIComponent(SUBJECT);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // older browsers: select a hidden field and copy that
      const field = document.createElement('textarea');
      field.value = profile.email;
      document.body.appendChild(field);
      field.select();
      document.execCommand('copy');
      field.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <span ref={wrap} className={styles.wrap}>
      <button
        ref={buttonRef}
        type="button"
        className={className}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((v) => !v)}
      >
        {children}
      </button>

      {open && (
        <span id={menuId} role="menu" className={`${styles.menu} ${align === 'right' ? styles.right : ''}`}>
          <a
            role="menuitem"
            className={styles.item}
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}`}
            target="_blank"
            rel="noreferrer noopener"
            onClick={() => setOpen(false)}
          >
            Write in Gmail
          </a>
          <a
            role="menuitem"
            className={styles.item}
            href={`https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${su}`}
            target="_blank"
            rel="noreferrer noopener"
            onClick={() => setOpen(false)}
          >
            Write in Outlook
          </a>
          <a
            role="menuitem"
            className={styles.item}
            href={`mailto:${profile.email}?subject=${su}`}
            onClick={() => setOpen(false)}
          >
            Open my mail app
          </a>
          <button role="menuitem" type="button" className={`${styles.item} ${styles.copy}`} onClick={copy}>
            {copied ? 'Copied!' : 'Copy email address'}
          </button>
          <span className={styles.address}>{profile.email}</span>
        </span>
      )}
    </span>
  );
}
