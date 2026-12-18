import { useLocale } from "./locale";
import { EnglishScreen } from "./EnglishScreen";
import type { CSSProperties } from "react";
import { sections, metrics } from "./data";
import { Icon } from "./Icon";
import s from "./Site.module.css";
export type Screen = ReturnType<typeof sections>[number][3][number];
function Day() {
  const { t } = useLocale();
  return (
    <>
      <div className={s.focus}>
        <b>{t("Сегодняшний фокус", "Today’s focus")}</b>
        {t("Сон, прогулка", "Sleep, a walk")}
        <br />
        {t("и тренировка", "and a workout")}
      </div>
      <div className={s.caption}>{t("Задачи на сегодня", "Today’s tasks")}</div>
      <div className={s.tasks}>
        <div>{t("Пить достаточно воды", "Drink enough water")}</div>
        <div>{t("Прочитать материал дня", "Read today’s article")}</div>
        <div>{t("Выполнить тренировку", "Complete the workout")}</div>
      </div>
      <div className={s.caption}>
        {t("Ежедневный чек-ин", "Daily check-in")}
      </div>
      <div className={s.tiles}>
        {[0, 2, 3, 1, 4].map((j, i) => {
          const [icon, title, color] = metrics(t)[j];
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
  const { t } = useLocale();
  return (
    <>
      <div className={s.month}>{t("Июль 2026", "July 2026")}</div>
      <div className={s.calgrid}>
        {[
          t("Пн", "Mon"),
          t("Вт", "Tue"),
          t("Ср", "Wed"),
          t("Чт", "Thu"),
          t("Пт", "Fri"),
          t("Сб", "Sat"),
          t("Вс", "Sun"),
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
        <span>● {t("Выполнено", "Done")}</span>&emsp;◎{" "}
        {t("Текущий день", "Today")}
      </div>
    </>
  );
}
function Path() {
  const { t } = useLocale();
  return (
    <>
      <div className={s.pathbox}>
        <b>{t("Путь мужчины", "Your journey")}</b>
        <p>
          {t(
            "Фундамент · Ты выстраиваешь базу",
            "Foundation · You’re building a base",
          )}
        </p>
        <div className={s.rank}>
          {(["home", "bolt", "grid", "tips"] as const).map((icon, i) => (
            <span key={icon}>
              <Icon name={icon} />
              {
                [
                  t("Фундамент", "Foundation"),
                  t("Энергия", "Energy"),
                  t("Дисциплина", "Discipline"),
                  t("Новый уровень", "Next level"),
                ][i]
              }
            </span>
          ))}
        </div>
        <p>{t("Следующий этап — Энергия", "Up next — Energy")}</p>
      </div>
      <div className={s.coach}>
        <b>{t("Личный коуч", "Personal coach")}</b>
        <p>
          {t(
            "Хороший темп! Продолжай двигаться по пути каждый день.",
            "Great pace! Keep taking one step forward each day.",
          )}
        </p>
      </div>
    </>
  );
}
function Answers() {
  const { t } = useLocale();
  return (
    <>
      <div className={s.caption}>
        {t("Ответы и диагностика", "Your assessments")}
      </div>
      <div className={s.summary}>
        <b>{t("Начальные ответы", "Initial answers")}</b>
        <p>{t("Анкета заполнена", "Questionnaire complete")}</p>
      </div>
      <div className={s.summary}>
        <b>{t("Финальные ответы", "Final answers")}</b>
        <p>{t("Откроются на 30-й день программы", "Available on day 30")}</p>
      </div>
      <div className={s.caption}>{t("Полезная информация", "Resources")}</div>
      <div className={s.summary}>
        <b>{t("Сохранённое", "Saved items")}</b>
        <p>{t("Статьи и рекомендации", "Articles and tips")}</p>
      </div>
      <div className={s.answers}>
        <div>{t("Мои заметки · Достижения", "My notes · Achievements")}</div>
        <div>{t("Юридическая информация", "Legal information")}</div>
      </div>
    </>
  );
}
export function Phone({ screen, active }: { screen: Screen; active: number }) {
  const { t, lang } = useLocale();
  if (typeof screen === "number" && lang === "ru")
    return <img className={s.shot} alt="" src={`./assets/ui-${screen}.webp`} />;
  return (
    <div className={s.custom}>
      <div className={s.appbar}>
        × <b>PeakMan</b> <span>•••</span>
      </div>
      {typeof screen === "number" ? (
        <EnglishScreen screen={screen} title={sections(t)[active][1]} />
      ) : (
        <>
          {" "}
          <div className={s.appname}>
            {screen === "day"
              ? t("Твой день", "Your day")
              : sections(t)[active][1]}
            <img width="350" height="102" alt="" src="./assets/logo.webp" />
          </div>
          <div className={s.days}>
            {screen === "end" ? (
              <>
                {t("Твой", "Your")} <span>{t("прогресс", "progress")}</span>
              </>
            ) : (
              <>
                {t("День", "Day")} <span>3</span> {t("из 30", "of 30")}
              </>
            )}
          </div>
          <div className={s.pb} />
          <div className={s.passed}>
            {t("Пройдено 2 дня", "2 days completed")}{" "}
            <span>{t("Осталось 28 дней", "28 days left")}</span>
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
              {t("Твоя серия", "Your streak")}{" "}
              <b>2 {t("дня подряд", "days in a row")}</b>
            </div>
          )}
        </>
      )}
      <div className={s.appnav}>
        {sections(t).map(([icon, title], i) => (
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
