import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { chapters, work } from '../../data/site';
import { gsap, useGSAP } from '../../lib/gsap';
import { Emoji } from '../../components/Emoji/Emoji';
import { Art } from '../../components/Art';
import { Benchmark } from '../../components/Benchmark/Benchmark';
import styles from './Work.module.css';

/* a sheet is roughly half the measure, the full measure on small screens */
const SHOT_SIZES = '(max-width: 820px) 92vw, 50vw';

/* each sheet takes the next colour, so neighbours never match */
const TONES = ['paper', 'pink', 'mint', 'butter'] as const;

/**
 * The work, as a pile of sticker sheets.
 *
 * Sheets alternate wide and narrow so the grid reads as a pile rather than
 * a row of identical cards. The project name is the link to its detail
 * page and is stretched over the whole sheet; the live and source buttons
 * sit above that link so each stays separately clickable.
 */
export function Work({ reduced }: { reduced: boolean }) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(`.${styles.sheet}`, {
        y: 40,
        opacity: 0,
        duration: 0.6,
        ease: 'back.out(1.6)',
        stagger: 0.08,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: scope.current, start: 'top 72%', once: true },
      });
    },
    { scope, dependencies: [reduced] },
  );

  return (
    <section id="work" ref={scope} className={styles.section} aria-labelledby="work-title">
      <div className="shell">
        <header className={styles.head}>
          <span className="chapter">{chapters.work.no}</span>
          <h2 id="work-title" className="title">
            {chapters.work.title}
          </h2>
          <p className={styles.note}>
            LLM projects first, then the rest. Live where there's something to visit, code where it's mine to share.
          </p>
        </header>

        <ul className={styles.grid}>
          {work.map((item, i) => (
            <li
              key={item.slug}
              className={`${styles.sheet} ${styles[TONES[i % TONES.length]]} ${
                i % 4 === 0 || i % 4 === 3 ? styles.wide : styles.narrow
              }`}
            >
              <span className={styles.badge} aria-hidden="true">
                <Art src={item.art} size={70}>
                  {item.icon ? <Emoji name={item.icon} size={44} /> : item.emoji}
                </Art>
              </span>

              {item.shot && (
                <div className={styles.frame}>
                  <picture>
                    <source srcSet={item.shot.webpSet} sizes={SHOT_SIZES} type="image/webp" />
                    <img
                      className={styles.shot}
                      src={item.shot.src}
                      srcSet={item.shot.srcSet}
                      sizes={SHOT_SIZES}
                      width={item.shot.width}
                      height={item.shot.height}
                      alt={item.shot.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </div>
              )}

              {item.bench && <Benchmark bench={item.bench} compact />}

              {item.llm && <span className={styles.llm}>LLM inside</span>}

              <h3 className={styles.name}>
                <Link className={styles.nameLink} to={`/work/${item.slug}`}>
                  {item.name}
                </Link>
              </h3>

              <p className={styles.tagline}>{item.tagline}</p>
              {!item.shot && !item.bench && <p className={styles.summary}>{item.summary[0]}</p>}

              <span className={styles.tags}>
                {item.tags.slice(0, 4).map((t) => (
                  <span key={t} className={styles.tag}>
                    {t}
                  </span>
                ))}
              </span>

              <span className={styles.links}>
                <span className={styles.more} aria-hidden="true">
                  Read more
                </span>
                {item.demo && (
                  <a className={styles.linkBtn} href={item.demo} target="_blank" rel="noreferrer noopener">
                    {item.demoLabel ?? 'Live site'}
                    <span className="sr-only"> for {item.name}</span>
                  </a>
                )}
                {item.repo && (
                  <a className={styles.linkBtn} href={item.repo} target="_blank" rel="noreferrer noopener">
                    Code
                    <span className="sr-only"> for {item.name}</span>
                  </a>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
