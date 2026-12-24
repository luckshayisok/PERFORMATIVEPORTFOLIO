import { useState } from 'react';
import type { Bench } from '../../data/site';
import styles from './Benchmark.module.css';

const fmt = (n: number) => n.toLocaleString('en-US');

/**
 * A benchmark, drawn from its numbers in site.ts.
 *
 * One line is the point and the rest are context, so only the project's own
 * line gets the accent. The lines are an SVG stretched over the plot; every
 * label is HTML placed by percentage, so text keeps its size on a phone.
 *
 * `compact` is the version on the project card: a still picture, because the
 * card is one big link. The project page adds the hover readout and a table.
 */
export function Benchmark({ bench, compact = false }: { bench: Bench; compact?: boolean }) {
  const [active, setActive] = useState<number | null>(null);

  const { x, series, ticks, max } = bench;
  const span = Math.log2(x[x.length - 1] / x[0]);
  const px = x.map((v) => (Math.log2(v / x[0]) / span) * 100);
  const py = (v: number) => (v / max) * 100;
  const last = x.length - 1;

  const main = series.find((s) => s.main) ?? series[0];
  const rest = series.filter((s) => s !== main);

  /* each hit area runs to the midpoint between its neighbours */
  const edge = (i: number) => (i < 0 ? 0 : i >= last ? 100 : (px[i] + px[i + 1]) / 2);

  const plot = (
    <div className={styles.plot}>
      {ticks.map((t) => (
        <span key={t} className={styles.gridline} style={{ bottom: `${py(t)}%` }}>
          <span className={styles.yTick}>{fmt(t)}</span>
        </span>
      ))}

      {active !== null && <span className={styles.crosshair} style={{ left: `${px[active]}%` }} />}

      <svg className={styles.lines} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[...rest, main].map((s) => (
          <polyline
            key={s.name}
            className={s === main ? styles.mainLine : styles.restLine}
            points={s.values.map((v, i) => `${px[i]},${100 - py(v)}`).join(' ')}
          />
        ))}
      </svg>

      {main.values.map((v, i) => (
        <span key={x[i]} className={styles.dot} style={{ left: `${px[i]}%`, bottom: `${py(v)}%` }} />
      ))}

      <span className={styles.mainLabel} style={{ bottom: `${py(main.values[last])}%` }}>
        {main.name} <strong>{fmt(main.values[last])}</strong>
      </span>
      <span className={styles.restLabel} style={{ bottom: `${py(Math.max(...rest.map((s) => s.values[last])))}%` }}>
        {rest.map((s) => (
          <span key={s.name}>
            {s.name} <strong>{fmt(s.values[last])}</strong>
          </span>
        ))}
      </span>

      {x.map((v, i) => (
        <span key={v} className={styles.xTick} style={{ left: `${px[i]}%` }}>
          {v}
        </span>
      ))}

      {!compact &&
        x.map((v, i) => (
          <button
            key={v}
            type="button"
            className={styles.hit}
            style={{
              /* the outer two reach past the plot, so they stay wide enough to tap */
              left: `calc(${edge(i - 1)}% - ${i === 0 ? 12 : 0}px)`,
              width: `calc(${edge(i) - edge(i - 1)}% + ${i === 0 || i === last ? 12 : 0}px)`,
            }}
            aria-label={`${v} at once: ${series.map((s) => `${s.name} ${fmt(s.values[i])}`).join(', ')}`}
            onPointerEnter={() => setActive(i)}
            /* a finger 'leaves' as it lifts; keep the readout up after a tap */
            onPointerLeave={(e) => e.pointerType === 'mouse' && setActive(null)}
            onClick={() => setActive(i)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
          />
        ))}

      {active !== null && (
        <div
          className={`${styles.tip} ${px[active] >= 50 ? styles.tipLeft : ''}`}
          style={{ left: `${px[active]}%` }}
          aria-hidden="true"
        >
          <span className={styles.tipHead}>
            {x[active]} {x[active] === 1 ? 'request' : 'requests'} at once
          </span>
          {[main, ...rest].map((s) => (
            <span key={s.name} className={styles.tipRow}>
              <i className={s === main ? styles.keyMain : styles.keyRest} />
              <strong>{fmt(s.values[active])}</strong> {s.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <figure className={`${styles.bench} ${compact ? styles.compact : ''}`}>
      <figcaption className={styles.head}>
        <strong className={styles.title}>{bench.title}</strong>
        <span className={styles.sub}>{bench.yLabel}</span>
      </figcaption>

      {compact ? (
        <div role="img" aria-label={bench.alt}>
          {plot}
        </div>
      ) : (
        plot
      )}

      <span className={styles.xLabel}>{bench.xLabel}</span>

      {!compact && (
        <>
          <p className={styles.note}>{bench.note}</p>
          <details className={styles.data}>
            <summary>Show the numbers</summary>
            <table>
              <thead>
                <tr>
                  <th scope="col">Requests at once</th>
                  {series.map((s) => (
                    <th key={s.name} scope="col">
                      {s.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {x.map((v, i) => (
                  <tr key={v}>
                    <th scope="row">{v}</th>
                    {series.map((s) => (
                      <td key={s.name}>{fmt(s.values[i])}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </>
      )}
    </figure>
  );
}
