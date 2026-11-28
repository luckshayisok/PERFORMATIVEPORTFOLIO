import { useRef } from 'react';
import { memes } from '../../data/site';
import { gsap, useGSAP } from '../../lib/gsap';
import styles from './Memes.module.css';

/* each polaroid takes the next backing colour for text memes */
const TONES = ['ink', 'pink', 'mint', 'butter'] as const;

/**
 * The meme wall: polaroids taped to the desk. A meme is either an image
 * from public/memes or, until one is added, a text meme drawn in CSS.
 */
export function Memes({ reduced }: { reduced: boolean }) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(`.${styles.polaroid}`, {
        y: -60,
        opacity: 0,
        duration: 0.45,
        ease: 'back.out(1.8)',
        stagger: 0.06,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: scope.current, start: 'top 95%', once: true },
      });
    },
    { scope, dependencies: [reduced] },
  );

  if (memes.length === 0) return null;

  return (
    <section id="memes" ref={scope} className={styles.section} aria-labelledby="memes-title">
      <div className="shell">
        <header className={styles.head}>
          <span className="chapter">Memes</span>
          <h2 id="memes-title" className="title">
            Meme break
          </h2>
          <p className={styles.note}>Building with LLMs, as told by memes.</p>
        </header>

        <ul className={styles.wall}>
          {memes.map((m, i) => (
            <li key={m.src ?? m.top ?? i} className={styles.polaroid}>
              <figure>
                <span className={styles.tape} aria-hidden="true" />
                {m.src ? (
                  <img
                    className={styles.img}
                    src={m.src}
                    alt={m.alt ?? ''}
                    width={m.width}
                    height={m.height}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className={`${styles.text} ${styles[TONES[i % TONES.length]]}`}>
                    <span className={styles.line}>{m.top}</span>
                    <span className={styles.line}>{m.bottom}</span>
                  </div>
                )}
                <figcaption className={styles.caption}>{m.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
