import { useEffect } from "react";

import { AppPreview } from "./AppPreview";
import { Progress } from "./Progress";
import { Icon } from "./Icon";
import { MINI_APP_URL, weeks } from "./data";
import s from "./Site.module.css";
function Header() {
  return (
    <header>
      <div className={s.wrap + " " + s.bar}>
        <a className={s.logo} href="#top">
          <img
            width="550"
            height="160"
            src="./assets/logo.webp"
            alt="PeakMan"
          />
        </a>
        <nav>
          <a href="#plan">Программа</a>
          <a href="#app">Приложение</a>
          <a href="#progress">Прогресс</a>
        </nav>
        <TelegramLink small />
      </div>
    </header>
  );
}
function Hero() {
  return (
    <section className={s.hero}>
      <div className={s.runner}>
        <picture>
          <source
            media="(max-width:760px)"
            srcSet="./assets/sprint-mobile.webp"
          />
          <img src="./assets/sprint.webp" fetchPriority="high" alt="" />
        </picture>
      </div>
      <div className={s.wrap + " " + s.heroInner}>
        <div className={s.intro}>
          <div className={s.label}>
            <em></em>Программа для мужчин
          </div>
          <h1>
            Твой ритм.
            <br />
            <span>Твои 30 дней.</span>
          </h1>
          <p>
            PeakMan — мини-приложение в Telegram. Планируй тренировки, следи за
            сном и отмечай, как меняется самочувствие день за днём.
          </p>
          <div className={s.actions}>
            <TelegramLink />
            <a className={s.more} href="#app">
              Что внутри{" "}
              <i>
                <Icon name="down" />
              </i>
            </a>
          </div>
        </div>
        <div className={s.energy} aria-label="Пример показателя энергии">
          <div>
            <small>
              <i>
                <Icon name="bolt" />
              </i>{" "}
              Энергия
            </small>
            <strong>
              8,13<sub> / 10</sub>
            </strong>
          </div>
          <div className={s.spark}>
            <span>+0,13</span>
            <svg viewBox="0 0 123 48" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="lg" x2="0" y2="1">
                  <stop stopColor="#b5fe49" stopOpacity=".36" />
                  <stop offset="1" stopColor="#b5fe49" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M1 38Q10 38 16 31T32 29T50 22T68 18T87 14T101 10T117 4V48H1Z"
                fill="url(#lg)"
              />
              <path
                className={s.trace}
                d="M1 38Q10 38 16 31T32 29T50 22T68 18T87 14T101 10T117 4"
                stroke="currentColor"
                strokeWidth="2.1"
              />
              <circle cx="117" cy="4" r="3" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
function WeeklyPlan() {
  return (
    <section className={s.wrap + " " + s.plan} id="plan">
      <div className={s.sectionHead + " " + s.reveal}>
        <div>
          <div className={s.label}>
            <em></em>Программа
          </div>
          <h2>
            Четыре недели <span>PeakMan</span>
          </h2>
        </div>
        <p>
          Сначала выстраиваешь режим, затем добавляешь нагрузку и выбираешь
          привычки, которые оставишь после программы.
        </p>
      </div>
      <div className={s.weeks + " " + s.reveal}>
        {weeks.map(([image, alt, days, title, description], i) => (
          <article key={image}>
            <img loading="lazy" src={`./assets/${image}.jpg`} alt={alt} />
            <b>0{i + 1}</b>
            <div>
              <small>{days}</small>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function Closing() {
  return (
    <section className={s.closing}>
      <img
        className={s.backdrop}
        loading="lazy"
        src="./assets/walk.jpg"
        alt=""
      />
      <div className={s.wrap + " " + s.reveal}>
        <h2>
          Начни <span>сегодня.</span>
        </h2>
        <p>
          Открой PeakMan в Telegram, ответь на первые вопросы и получи задание
          на день.
        </p>
        <TelegramLink />
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer>
      <div className={s.wrap + " " + s.bar}>
        <a className={s.logo} href="#top">
          <img
            width="550"
            height="160"
            src="./assets/logo.webp"
            alt="PeakMan"
          />
        </a>
        <p>
          © 2026 PeakMan. Материалы программы не заменяют консультацию врача.
        </p>
        <a className={s.up} href="#top">
          Наверх{" "}
          <i>
            <Icon name="up" />
          </i>
        </a>
      </div>
    </footer>
  );
}
function TelegramLink({ small = false }: { small?: boolean }) {
  return (
    <a className={small ? s.mini : s.cta} href={MINI_APP_URL}>
      {!small && (
        <i>
          <Icon name="tg" />
        </i>
      )}
      Перейти в Telegram
      {small && (
        <i>
          <Icon name="ne" />
        </i>
      )}
    </a>
  );
}
export function App() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.remove(s.pending);
            entry.target.classList.add(s.seen);
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.06 },
    );
    document.querySelectorAll("." + s.reveal).forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight)
        el.classList.add(s.pending);
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WeeklyPlan />
        <AppPreview />
        <Progress />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
