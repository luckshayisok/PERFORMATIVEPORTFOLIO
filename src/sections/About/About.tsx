import { useRef } from 'react';
import { about, chapters, profile } from '../../data/site';
import { gsap, useGSAP } from '../../lib/gsap';
import styles from './About.module.css';

/**
 * About: the prose on the left, and beside it a sticker for each thing
 * that actually breaks on a managed Windows endpoint. That list is the
 * job description.
 */
export function About({ reduced }: { reduced: boolean }) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(`.${styles.tag}`, {
        scale: 1.5,
        opacity: 0,
        duration: 0.4,
        ease: 'back.out(2)',
        stagger: 0.06,
        clearProps: 'scale,opacity',
        scrollTrigger: { trigger: `.${styles.tags}`, start: 'top 80%', once: true },
      });
    },
    { scope, dependencies: [reduced] },
  );

  return (
    <section id="about" ref={scope} className={styles.section} aria-labelledby="about-title">
      <div className={`shell ${styles.grid}`}>
        <div className={styles.body}>
          <span className="chapter">{chapters.about.no}</span>
          <h2 id="about-title" className="title">
            {chapters.about.title}
          </h2>
          <p className={styles.lead}>{profile.bio[0]}</p>
          <p className="prose">{profile.bio[1]}</p>
          <p className="prose">{profile.bioTail}</p>
        </div>

        <div className={styles.aside}>
          <p className={styles.asideTitle}>Things I debug for fun (and for work)</p>
          <ul className={styles.tags}>
            {about.tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
