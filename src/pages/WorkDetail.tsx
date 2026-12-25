import { useEffect, useLayoutEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { work, type WorkLabel } from '../data/site';
import { gsap, useGSAP, ScrollTrigger } from '../lib/gsap';
import { RevealText } from '../components/RevealText';
import { usePageTransition } from '../components/Transition/Transition';
import { useSmoothScroll } from '../lib/SmoothScroll';
import { Emoji } from '../components/Emoji/Emoji';
import { Art } from '../components/Art';
import { Benchmark } from '../components/Benchmark/Benchmark';
import { NotFound } from './NotFound';
import styles from './WorkDetail.module.css';

const SHOT_SIZES = '(max-width: 860px) 92vw, 760px';

/** what each project's label is called on its page */
const KIND: Record<WorkLabel, string> = {
  CLIENT: 'Client',
  PERSONAL: 'Personal',
  'TAKE-HOME': 'Take-home',
};

export function WorkDetail({ reduced }: { reduced: boolean }) {
  const { slug } = useParams();
  const scope = useRef<HTMLElement>(null);
  const { go } = usePageTransition();

  const index = work.findIndex((w) => w.slug === slug);
  const item = index >= 0 ? work[index] : undefined;
  const { toTop } = useSmoothScroll();

  // a project always opens at its top, however far down the page you clicked
  useLayoutEffect(() => {
    toTop();
  }, [slug, toTop]);

  useEffect(() => {
    if (item) document.title = `${item.name} — Lakshya Maheshwari`;
    return () => {
      document.title = 'Lakshya Maheshwari — Software Engineer';
    };
  }, [item]);

  useGSAP(
    () => {
      if (!item || reduced) return;

      gsap.from(`.${styles.metaCell}`, {
        opacity: 0,
        yPercent: 40,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.06,
        delay: 0.25,
      });

      gsap.from(`.${styles.chip}`, {
        opacity: 0,
        yPercent: 90,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.04,
        scrollTrigger: { trigger: `.${styles.chips}`, start: 'top 90%', once: true },
      });

      gsap.from(`.${styles.hlRow}`, {
        opacity: 0,
        yPercent: 30,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.07,
        scrollTrigger: { trigger: `.${styles.hl}`, start: 'top 85%', once: true },
      });

      ScrollTrigger.refresh();
    },
    { scope, dependencies: [slug, reduced] },
  );

  if (!item) return <NotFound />;

  return (
    <main id="main" ref={scope} className={styles.page}>
      <div className="shell">
        <a
          href="/#work"
          className={styles.back}
          onClick={(e) => {
            e.preventDefault();
            go('/#work');
          }}
        >
          <span aria-hidden="true">←</span> All projects
        </a>

        <div className={styles.head}>
          <span className={styles.code} aria-hidden="true">
            <Art src={item.art} size={56}>
              {item.icon ? <Emoji name={item.icon} size={40} /> : item.emoji}
            </Art>
          </span>
          <span className={styles.id}>
            {KIND[item.label]} project, {item.year}
          </span>
        </div>

        {/* the same image or chart the index card carries, so the project is
            recognisable on arrival */}
        {item.bench ? (
          <Benchmark bench={item.bench} />
        ) : item.shot ? (
          <picture className={styles.shotWrap}>
            <source
              srcSet={item.shot.webpSet}
              sizes={SHOT_SIZES}
              type="image/webp"
            />
            <img
              className={styles.shot}
              src={item.shot.src}
              srcSet={item.shot.srcSet}
              sizes={SHOT_SIZES}
              width={item.shot.width}
              height={item.shot.height}
              alt={item.shot.alt}
              decoding="async"
              fetchPriority="high"
            />
          </picture>
        ) : (
          <div className={styles.plate} aria-hidden="true">
            <span>
              <Art src={item.art} size="86%">
                {item.icon ? <Emoji name={item.icon} size="64%" /> : item.emoji}
              </Art>
            </span>
          </div>
        )}

        <RevealText
          as="h1"
          className={styles.title}
          immediate
          delay={0.1}
          stagger={0.08}
          reduced={reduced}
        >
          {item.name}
        </RevealText>

        <p className={styles.tagline}>{item.tagline}</p>

        <dl className={styles.meta}>
          <div className={styles.metaCell}>
            <dt>Type</dt>
            <dd>{KIND[item.label]}</dd>
          </div>
          <div className={styles.metaCell}>
            <dt>Year</dt>
            <dd>{item.year}</dd>
          </div>
          <div className={styles.metaCell}>
            <dt>Role</dt>
            <dd>{item.role}</dd>
          </div>
        </dl>

        <div className={styles.body}>
          <div className={styles.summary}>
            {item.summary.map((p, i) => (
              <RevealText
                key={i}
                as="p"
                className={styles.para}
                stagger={0.04}
                reduced={reduced}
              >
                {p}
              </RevealText>
            ))}
          </div>

          <div className={styles.chipsCol}>
            <span className={styles.colLabel}>Stack</span>
            <div className={styles.chips}>
              {item.stack.map((s) => (
                <span key={s} className={styles.chip}>
                  {s}
                </span>
              ))}
            </div>

            {/* only ever rendered when the project actually has the link */}
            {(item.repo || item.demo) && (
              <div className={styles.links}>
                {item.demo && (
                  <a
                    className={`${styles.linkBtn} ${styles.linkPrimary}`}
                    href={item.demo}
                    target="_blank"
                    rel="noreferrer noopener"
                    data-cursor="hover"
                  >
                    <span>{item.demoLabel ?? 'Live site'}</span>
                  </a>
                )}
                {item.repo && (
                  <a
                    className={styles.linkBtn}
                    href={item.repo}
                    target="_blank"
                    rel="noreferrer noopener"
                    data-cursor="hover"
                  >
                    <span>Code</span>
                  </a>
                )}
              </div>
            )}

            {item.label === 'CLIENT' && (
              <p className={styles.clientNote}>
                Client work — the source is not mine to publish.
              </p>
            )}
          </div>
        </div>

        <section className={styles.hl} aria-labelledby="hl-title">
          <h2 id="hl-title" className={styles.hlTitle}>
            What it involved
          </h2>
          <ul>
            {item.highlights.map((h, i) => (
              <li key={i} className={styles.hlRow}>
                <span className={styles.hlIndex} aria-hidden="true">
                  ✦
                </span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
