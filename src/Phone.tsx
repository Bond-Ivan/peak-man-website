import type { CSSProperties } from "react";
import { sections, metrics } from "./data";
import { Icon } from "./Icon";
import s from "./Site.module.css";
export type Screen = (typeof sections)[number][3][number];
function Day() {
  return (
    <>
      <div className={s.focus}>
        <b>Сегодняшний фокус</b>Сон, прогулка
        <br />и тренировка
      </div>
      <div className={s.caption}>Задачи на сегодня</div>
      <div className={s.tasks}>
        <div>Пить достаточно воды</div>
        <div>Прочитать материал дня</div>
        <div>Выполнить тренировку</div>
      </div>
      <div className={s.caption}>Ежедневный чек-ин</div>
      <div className={s.tiles}>
        {[0, 2, 3, 1, 4].map((j, i) => {
          const [icon, title, color] = metrics[j];
          return (
            <div key={icon} style={{ "--cl": color } as CSSProperties}>
              <Icon name={icon} />
              <b>{[7, 6, 6, 8, 4][i]}</b>
              {title}
            </div>
          );
        })}
      </div>
    </>
  );
}
function Calendar() {
  return (
    <>
      <div className={s.month}>Июль 2026</div>
      <div className={s.calgrid}>
        {[
          "Пн",
          "Вт",
          "Ср",
          "Чт",
          "Пт",
          "Сб",
          "Вс",
          "",
          "",
          ...Array.from({ length: 31 }, (_, i) => i + 1),
        ].map((d, i) => (
          <span
            key={i}
            className={
              d === 6 || d === 7
                ? s.done
                : d === 8
                  ? s.today
                  : Number(d) > 8
                    ? s.future
                    : undefined
            }
          >
            {d}
          </span>
        ))}
      </div>
      <div className={s.legend}>
        <span>● Выполнено</span>&emsp;◎ Текущий день
      </div>
    </>
  );
}
function Path() {
  return (
    <>
      <div className={s.pathbox}>
        <b>Путь мужчины</b>
        <p>Фундамент · Ты выстраиваешь базу</p>
        <div className={s.rank}>
          {(["home", "bolt", "grid", "tips"] as const).map((icon, i) => (
            <span key={icon}>
              <Icon name={icon} />
              {["Фундамент", "Энергия", "Дисциплина", "Новый уровень"][i]}
            </span>
          ))}
        </div>
        <p>Следующий этап — Энергия</p>
      </div>
      <div className={s.coach}>
        <b>Личный коуч</b>
        <p>Хороший темп! Продолжай двигаться по пути каждый день.</p>
      </div>
    </>
  );
}
function Answers() {
  return (
    <>
      <div className={s.caption}>Ответы и диагностика</div>
      <div className={s.summary}>
        <b>Начальные ответы</b>
        <p>Анкета заполнена</p>
      </div>
      <div className={s.summary}>
        <b>Финальные ответы</b>
        <p>Откроются на 30-й день программы</p>
      </div>
      <div className={s.caption}>Полезная информация</div>
      <div className={s.summary}>
        <b>Сохранённое</b>
        <p>Статьи и рекомендации</p>
      </div>
      <div className={s.answers}>
        <div>Мои заметки · Достижения</div>
        <div>Юридическая информация</div>
      </div>
    </>
  );
}
export function Phone({ screen, active }: { screen: Screen; active: number }) {
  if (typeof screen === "number")
    return <img className={s.shot} alt="" src={`./assets/ui-${screen}.webp`} />;
  return (
    <div className={s.custom}>
      <div className={s.appbar}>
        × <b>PeakMan</b> <span>•••</span>
      </div>
      <div className={s.appname}>
        {screen === "day" ? "Твой день" : sections[active][1]}
        <img width="350" height="102" alt="" src="./assets/logo.webp" />
      </div>
      <div className={s.days}>
        {screen === "end" ? (
          <>
            Твой <span>прогресс</span>
          </>
        ) : (
          <>
            День <span>3</span> из 30
          </>
        )}
      </div>
      <div className={s.pb} />
      <div className={s.passed}>
        Пройдено 2 дня <span>Осталось 28 дней</span>
      </div>
      {screen === "cal" ? (
        <Calendar />
      ) : screen === "day" ? (
        <Day />
      ) : screen === "path" ? (
        <Path />
      ) : (
        <Answers />
      )}
      {(screen === "cal" || screen === "path") && (
        <div className={s.series}>
          Твоя серия <b>2 дня подряд</b>
        </div>
      )}
      <div className={s.appnav}>
        {sections.map(([icon, title], i) => (
          <div
            key={icon}
            style={{ color: i === active ? "#47de59" : "#98a193" }}
          >
            <Icon name={icon} />
            {title}
          </div>
        ))}
      </div>
    </div>
  );
}
