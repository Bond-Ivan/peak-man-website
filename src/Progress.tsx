import type { CSSProperties } from "react";
import { metrics } from "./data";
import { Icon } from "./Icon";
import s from "./Site.module.css";
export function Progress() {
  return (
    <section className={s.wrap + " " + s.progress} id="progress">
      <div className={s.copy + " " + s.reveal}>
        <div className={s.label}>
          <em></em>Дневник самочувствия
        </div>
        <h2>
          Как меняется <br />
          самочувствие?
        </h2>
        <p>
          Каждый день оценивай пять показателей по шкале от 1 до 10. В профиле
          можно сверить оценки с первым днём, перечитать заметки и посмотреть
          свои достижения.
        </p>
        <div className={s.hint}>
          <i>
            <Icon name="info" />
          </i>
          Пример данных из дневника. Оценки отражают личные ощущения.
        </div>
      </div>
      <div className={s.chart + " " + s.reveal}>
        <div className={s.row}>
          <strong>Мой результат</strong>
          <small>Было</small>
          <small>Сейчас</small>
        </div>
        <div className={s.metrics}>
          {metrics.map(([icon, name, color, before, now]) => (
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
