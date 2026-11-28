import { useRef } from 'react';
import { hero, profile } from '../../data/site';
import { gsap, useGSAP } from '../../lib/gsap';
import { Emoji } from '../../components/Emoji/Emoji';
import { Art } from '../../components/Art';
import styles from './Hero.module.css';

/**
 * The hero: the first name, enormous, with stickers slapped over it.
 *
 * Every sticker can be picked up and moved — with a pointer by dragging,
 * with a keyboard by focusing it and using the arrow keys. When dropped it
 * lands at a fresh tilt, the way a real sticker never goes down straight.
 * The one orchestrated motion on the page is here: the stickers get
 * slapped down one after another on load.
 */
export function Hero({
  reduced,
  onOpenResume,
}: {
  reduced: boolean;
  onOpenResume: () => void;
}) {
  const scope = useRef<HTMLElement>(null);
  const top = useRef(10);

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(`.${styles.sticker}`, {
        scale: 1.6,
        opacity: 0,
        duration: 0.45,
        ease: 'back.out(2.2)',
        stagger: 0.09,
        delay: 0.25,
        clearProps: 'scale,opacity',
      });
    },
    { scope, dependencies: [reduced] },
  );

  const tilt = () => `${(Math.random() * 24 - 12).toFixed(1)}deg`;

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    const sx = e.clientX;
    const sy = e.clientY;
    const ox = el.offsetLeft;
    const oy = el.offsetTop;
    el.style.zIndex = String(++top.current);
    el.dataset.grab = 'true';

    const move = (ev: PointerEvent) => {
      el.style.left = `${ox + ev.clientX - sx}px`;
      el.style.top = `${oy + ev.clientY - sy}px`;
    };
    const drop = () => {
      delete el.dataset.grab;
      el.style.setProperty('--rot', tilt());
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', drop);
      el.removeEventListener('pointercancel', drop);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', drop);
    el.addEventListener('pointercancel', drop);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    const step = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[
      e.key
    ];
    if (!step) return;
    e.preventDefault();
    const el = e.currentTarget;
    el.style.left = `${el.offsetLeft + step[0]}px`;
    el.style.top = `${el.offsetTop + step[1]}px`;
  };

  return (
    <header ref={scope} className={styles.hero} aria-labelledby="hero-name">
      <div className={`shell ${styles.inner}`}>
        <h1 id="hero-name" className={styles.name}>
          <span className="sr-only">{profile.name}, {hero.role.toLowerCase()}</span>
          <span aria-hidden="true">lakshya</span>
        </h1>

        <p className={styles.intro}>{hero.intro}</p>

        <div className={styles.actions}>
          <a className={styles.primary} href="#work">
            See my work
          </a>
          <button type="button" className={styles.secondary} onClick={onOpenResume} aria-haspopup="dialog">
            Read my résumé
          </button>
        </div>

        <p className={styles.hint}>Psst, the stickers move. Drag them around.</p>
      </div>

      <ul className={styles.board} aria-label="Stickers, drag to move">
        {hero.stickers.map((s) => (
          <li
            key={s.text}
            className={`${styles.sticker} ${styles[s.shape]} ${styles[s.tone]} ${s.big ? styles.big : ''}`}
            aria-label={s.iconOnly ? s.text : undefined}
            style={{ left: `${s.x}%`, top: `${s.y}%`, ['--rot' as string]: `${s.rot}deg` }}
            tabIndex={0}
            onPointerDown={onPointerDown}
            onKeyDown={onKeyDown}
          >
            <Art src={s.art} className={styles.icon}>
              {s.icon && <Emoji name={s.icon} className={styles.icon} />}
            </Art>
            {!s.iconOnly && <span>{s.text}</span>}
          </li>
        ))}
      </ul>
    </header>
  );
}
