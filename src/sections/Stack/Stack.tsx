import { useRef } from 'react';
import { chapters, stack } from '../../data/site';
import { gsap, useGSAP } from '../../lib/gsap';
import styles from './Stack.module.css';

/**
 * The toolkit: one row per area, each tool a patch stitched onto it.
 */
export function Stack({ reduced }: { reduced: boolean }) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(`.${styles.row}`, {
        y: 24,
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
        stagger: 0.07,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: scope.current, start: 'top 70%', once: true },
      });
    },
    { scope, dependencies: [reduced] },
  );

  return (
    <section id="stack" ref={scope} className={styles.section} aria-labelledby="stack-title">
      <div className="shell">
        <header className={styles.head}>
          <span className="chapter">{chapters.stack.no}</span>
          <h2 id="stack-title" className="title">
            {chapters.stack.title}
          </h2>
        </header>

        <ul className={styles.rows}>
          {stack.map((row) => (
            <li key={row.code} className={styles.row}>
              <h3 className={styles.rowTitle}>{row.title}</h3>
              <ul className={styles.tools}>
                {[...row.colA, ...row.colB].map((t) => (
                  <li key={t} className={styles.tool}>
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
