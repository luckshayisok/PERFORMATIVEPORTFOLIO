import { useRef } from 'react';
import { about, chapters, job, mascot, profile } from '../../data/site';
import { gsap, useGSAP } from '../../lib/gsap';
import { Emoji } from '../../components/Emoji/Emoji';
import { Art } from '../../components/Art';
import styles from './About.module.css';

/**
 * About: the prose on the left, and beside it where I work and a sticker
 * for each part of an LLM system I spend my time on.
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
          <div className={styles.hello}>
            <Art src={mascot.about} size={96} className={styles.face}>
              <Emoji name="me" size={96} className={styles.face} />
            </Art>
            <h2 id="about-title" className="title">
              {chapters.about.title}
            </h2>
          </div>
          <p className={styles.lead}>{profile.bio[0]}</p>
          <p className="prose">{profile.bio[1]}</p>
          <p className="prose">{profile.bioTail}</p>
        </div>

        <div className={styles.side}>
          <div className={styles.job}>
            <p className={styles.jobLabel}>{job.title}</p>
            <h3 className={styles.company}>{job.company}</h3>
            <p className={styles.place}>{job.place}</p>
            <ul className={styles.roles}>
              {job.roles.map((role) => (
                <li key={role.title} className={styles.role}>
                  <span className={styles.roleTitle}>{role.title}</span>
                  <span className={styles.dates}>{role.dates}</span>
                </li>
              ))}
            </ul>
            <a className={styles.linkedin} href={profile.linkedin} target="_blank" rel="noreferrer noopener">
              LinkedIn
            </a>
          </div>

          <div className={styles.aside}>
            <p className={styles.asideTitle}>The parts of an LLM app I obsess over</p>
            <ul className={styles.tags}>
              {about.tags.map((tag) => (
                <li key={tag} className={styles.tag}>
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
