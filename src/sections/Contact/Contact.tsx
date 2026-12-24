import { useRef } from 'react';
import { chapters, mascot, profile } from '../../data/site';
import { gsap, useGSAP } from '../../lib/gsap';
import { Emoji } from '../../components/Emoji/Emoji';
import { Art } from '../../components/Art';
import { EmailMenu } from '../../components/EmailMenu/EmailMenu';
import styles from './Contact.module.css';

const YEAR = new Date().getFullYear();

/**
 * Contact: one big button to email me, and the other ways to reach me
 * as smaller stickers under it.
 */
export function Contact({ reduced, onOpenResume }: { reduced: boolean; onOpenResume: () => void }) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(`.${styles.big}`, {
        scale: 0.6,
        rotate: -12,
        opacity: 0,
        duration: 0.6,
        ease: 'back.out(2)',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: scope.current, start: 'top 70%', once: true },
      });
    },
    { scope, dependencies: [reduced] },
  );

  return (
    <section id="contact" ref={scope} className={styles.section} aria-labelledby="contact-title">
      <div className={`shell ${styles.inner}`}>
        <Art src={mascot.contact} size={120} className={styles.face}>
          <Emoji name="me-hmm" size={120} className={styles.face} />
        </Art>
        <span className="chapter">{chapters.contact.no}</span>
        <h2 id="contact-title" className={styles.title}>
          {chapters.contact.title}
        </h2>
        <p className={styles.lead}>
          Got a role, an LLM project, or a model that keeps making things up? I reply fast.
        </p>

        <EmailMenu className={styles.big}>Email me</EmailMenu>

        <ul className={styles.links}>
          <li>
            <a className={styles.link} href={profile.github} target="_blank" rel="noreferrer noopener">
              GitHub
            </a>
          </li>
          <li>
            <a className={styles.link} href={profile.linkedin} target="_blank" rel="noreferrer noopener">
              LinkedIn
            </a>
          </li>
          <li>
            <a className={styles.link} href={`tel:${profile.phone}`}>
              Call {profile.phoneDisplay}
            </a>
          </li>
          <li>
            <button type="button" className={styles.link} onClick={onOpenResume} aria-haspopup="dialog">
              Read my résumé
            </button>
          </li>
        </ul>

        <p className={styles.mail}>{profile.email}</p>
      </div>

      <footer className={`shell ${styles.foot}`}>
        <span>
          {profile.name}, {profile.location}
        </span>
        <span>Made with too many stickers, {YEAR}</span>
      </footer>
    </section>
  );
}
