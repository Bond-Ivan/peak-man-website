import { useLocale } from "./locale";
import { useEffect, useRef, useState } from "react";
import { sections as getSections } from "./data";
import { Phone } from "./Phone";
import { Icon } from "./Icon";
import s from "./Site.module.css";
const slides = getSections((ru) => ru).flatMap((section, active) =>
  section[3].map((screen) => ({ active, screen })),
);
const wrap = (index: number) => (index + slides.length) % slides.length;
const waves = Array.from({ length: 37 }, (_, i) => (
  <path
    key={i}
    d={`M-60 ${350 + 5 * i} Q70 ${590 + i * 6} 350 ${390 + i * 3} T780 ${235 + i * 8}`}
    stroke="#b1ff5b"
    strokeOpacity={0.14 + i * 0.006}
    strokeWidth=".8"
    fill="none"
  />
));
export function AppPreview() {
  const { t, lang } = useLocale();
  const sections = getSections(t);
  const [index, setIndex] = useState(0);
  const { active, screen } = slides[index];

  const start = useRef<{ x: number; y: number } | null>(null);
  const step = (delta: number) => setIndex((i) => wrap(i + delta));
  useEffect(() => {
    if (lang === "en") return;
    for (const i of [index - 1, index + 1]) {
      const id = slides[wrap(i)].screen;
      if (typeof id === "number") new Image().src = `./assets/ui-${id}.webp`;
    }
  }, [index, lang]);
  function select(i: number) {
    setIndex(slides.findIndex((slide) => slide.active === i));
  }
  return (
    <section
      className={s.demo}
      id="app"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <div className={s.wrap + " " + s.layout}>
        <div className={s.dhead + " " + s.reveal}>
          <div className={s.label}>
            <em />
            {t("Внутри приложения", "Inside the app")}
          </div>
          <h2>{t("Открой свой день", "Explore your day")}</h2>
        </div>
        <div className={s.stage + " " + s.reveal}>
          <svg className={s.waves} viewBox="0 0 700 740" aria-hidden="true">
            {waves}
          </svg>
          <div className={s.device}>
            <div
              className={s.display}
              role="img"
              aria-label={sections[active][1] + ". " + sections[active][2]}
              onTouchStart={(e) => {
                const t = e.touches[0];
                start.current =
                  e.touches.length === 1
                    ? { x: t.clientX, y: t.clientY }
                    : null;
              }}
              onTouchCancel={() => {
                start.current = null;
              }}
              onTouchEnd={(e) => {
                if (!start.current) return;
                const t = e.changedTouches[0],
                  dx = t.clientX - start.current.x,
                  dy = t.clientY - start.current.y;
                start.current = null;
                if (Math.abs(dx) > 44 && Math.abs(dx) > 1.5 * Math.abs(dy))
                  step(dx < 0 ? 1 : -1);
              }}
            >
              <div id="view" className={s.view}>
                <div className={s.slide} key={screen}>
                  <Phone screen={screen} active={active} />
                </div>
              </div>
            </div>
          </div>
          <div className={s.stepper}>
            <button
              aria-label={t("Предыдущий экран", "Previous screen")}
              onClick={() => step(-1)}
            >
              <i>
                <Icon name="left" />
              </i>
            </button>
            <span className={s.counter} aria-live="polite" aria-atomic="true">
              <b>{String(index + 1).padStart(2, "0")}</b> / {slides.length}
            </span>
            <button
              aria-label={t("Следующий экран", "Next screen")}
              onClick={() => step(1)}
            >
              <i>
                <Icon name="right" />
              </i>
            </button>
          </div>
        </div>
        <div className={s.features + " " + s.reveal}>
          {sections.map(([icon, name, description], i) => (
            <button
              key={icon}
              className={s.feature}
              aria-expanded={i === active}
              aria-controls={`detail-${icon} view`}
              onClick={() => select(i)}
            >
              <i>
                <Icon name={icon} />
              </i>
              <span className={s.featureCopy}>
                <b>{name}</b>
                <span
                  id={`detail-${icon}`}
                  aria-hidden={i !== active}
                  className={s.detail}
                >
                  <span>
                    <span>{description}</span>
                  </span>
                </span>
              </span>
              <i>
                <Icon name="chevron" />
              </i>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
