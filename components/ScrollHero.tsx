'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './ScrollHero.module.css';

type Slide = { src: string; alt: string; concept?: boolean };

export function ScrollHero({
  slides,
  children,
  variant,
  next,
}: {
  slides: Slide[];
  children: ReactNode;
  variant: 'mochi' | 'honoka';
  next: string;
}) {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState<number[]>([]);
  const [started, setStarted] = useState(false);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const root = track.current!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const network = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } })
      .connection;
    let frame = 0;
    let step = -1;
    // Scroll normally. Read geometry at most once per frame and only change React state at a boundary.
    const update = () => {
      frame = 0;
      const { top, height } = root.getBoundingClientRect();
      if (top < -height || top > innerHeight) return;
      // 固定区間を写真枚数で等分。高さの小さい端末では通常スクロールの前半で切り替える。
      const pinned = height - (stage.current?.offsetHeight ?? height);
      const progress = Math.max(0, -top / (pinned > 1 ? pinned : height * 0.4));
      const position = Math.min(slides.length - 1, Math.floor(progress * slides.length));
      if (position !== step) {
        step = position;
        if (position > 0) setStarted(true);
        setIndex(position);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const reset = () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      frame = 0;
      step = -1;
      if (reduce.matches || network?.saveData) {
        setInteractive(!network?.saveData);
        setIndex(0);
        return;
      }
      setInteractive(true);
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      schedule();
    };
    reset();
    reduce.addEventListener('change', reset);
    network?.addEventListener('change', reset);
    return () => {
      reduce.removeEventListener('change', reset);
      network?.removeEventListener('change', reset);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [slides.length]);

  // Keep the first image underneath until the selected image has decoded.
  const visible = loaded.includes(index) ? index : 0;
  return (
    <section
      ref={track}
      className={styles[variant]}
      aria-label={variant === 'mochi' ? '飛騨高山の切り餅' : '穂ノ菓のお菓子'}
    >
      <div ref={stage} className={styles.stage}>
        <div className={styles.art}>
          {slides.map(({ src, alt, concept }, i) =>
            i === 0 || started ? (
              <figure
                key={src}
                aria-hidden={visible !== i}
                className={styles.photo}
                data-visible={visible === i}
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  priority={i === 0}
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  sizes={
                    variant === 'mochi'
                      ? '(min-width: 768px) 81vw, 100vw'
                      : '(min-width: 768px) 55vw, 90vw'
                  }
                  onLoad={
                    i === 0
                      ? undefined
                      : () => setLoaded((prev) => (prev.includes(i) ? prev : [...prev, i]))
                  }
                />
                {concept && <figcaption>商品イメージ（AI生成）</figcaption>}
              </figure>
            ) : null,
          )}
          {interactive && (
            <div className={styles.dots} aria-label="写真の切り替え" role="group">
              {slides.map((s, i) => (
                <button
                  key={s.src}
                  aria-pressed={visible === i}
                  aria-label={s.alt + 'を表示'}
                  type="button"
                  onClick={() => {
                    setStarted(true);
                    setIndex(i);
                  }}
                >
                  0{i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
        {children}
        <a href={next} className={styles.scroll} aria-label="ヒーローの次へ">
          SCROLL <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
