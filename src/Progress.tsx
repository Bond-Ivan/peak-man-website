import { useLocale } from "./locale";
import type { CSSProperties } from "react";
import { metrics } from "./data";
import { Icon } from "./Icon";
import s from "./Site.module.css";
export function Progress() {
  const { t } = useLocale();
  return (
    <section className={s.wrap + " " + s.progress} id="progress">
      <div className={s.copy + " " + s.reveal}>
        <div className={s.label}>
          <em></em>
          {t("Дневник самочувствия", "Well-being journal")}
        </div>
        <h2>
          {t("Как меняется", "How do you")} <br />
          {t("самочувствие?", "feel over time?")}
        </h2>
        <p>
          {t(
            "Каждый день оценивай пять показателей по шкале от 1 до 10. В профиле можно сверить оценки с первым днём, перечитать заметки и посмотреть свои достижения.",
            "Rate five aspects of your well-being from 1 to 10 each day. Visit your profile to compare your scores with day one, revisit your notes and see your achievements.",
          )}
        </p>
        <div className={s.hint}>
          <i>
            <Icon name="info" />
          </i>
          {t(
            "Пример данных из дневника. Оценки отражают личные ощущения.",
            "Sample journal entries. Scores reflect personal experience.",
          )}
        </div>
      </div>
      <div className={s.chart + " " + s.reveal}>
        <div className={s.row}>
          <strong>{t("Мой результат", "My results")}</strong>
          <small>{t("Было", "Before")}</small>
          <small>{t("Сейчас", "Now")}</small>
        </div>
        <div className={s.metrics}>
          {metrics(t).map(([icon, name, color, before, now]) => (
            <div
              key={icon}
              className={s.row}
              style={{ "--c": color } as CSSProperties}
            >
              <div>
                <i>
                  <Icon name={icon} />
                </i>
                {name}
                <svg className={s.line} viewBox="0 0 100 30" aria-hidden="true">
                  <path d="M0 15H100" stroke="#424940" strokeDasharray="2 4" />
                  <g
                    stroke={color}
                    fill={color}
                    transform={
                      icon === "stress"
                        ? "translate(0 30) scale(1 -1)"
                        : undefined
                    }
                  >
                    <path strokeWidth="2" d="M2 23 98 7" />
                    <circle cx="2" cy="23" r="2" />
                    <circle cx="98" cy="7" r="3" />
                  </g>
                </svg>
              </div>
              <span className={s.before}>{before}</span>
              <span className={s.now}>{now}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
