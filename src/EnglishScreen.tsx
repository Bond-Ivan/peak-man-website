import { metrics } from "./data";
import { Icon } from "./Icon";
import type { Screen } from "./Phone";
import s from "./Site.module.css";

const pages = {
  51: [
    "Today’s focus",
    "Sleep, a walk and a workout",
    ["Drink enough water", "Read today’s article", "Complete the workout"],
  ],
  52: [
    "Daily check-in",
    "How do you feel today?",
    [
      "Energy · 7 / 10",
      "Mood · 6 / 10",
      "Libido · 6 / 10",
      "Sleep · 8 / 10",
      "Stress · 4 / 10",
    ],
  ],
  54: [
    "Day 3 of 30",
    "Week 1 · Reset",
    [
      "Day 1 · Start and assessment",
      "Day 2 · Recovery",
      "Day 3 · Your inner compass",
      "Day 4 · Finding your voice",
    ],
  ],
  58: [
    "Today’s mission",
    "Your inner compass",
    [
      "Read the lesson",
      "Plan your priorities",
      "Complete your workout",
      "Check in with yourself",
    ],
  ],
  55: [
    "Browse tips",
    "Find a topic",
    ["Poor sleep", "Low libido", "Low energy", "Stress and anxiety"],
  ],
  59: [
    "Low libido",
    "What you can do",
    [
      "Give yourself time to rest",
      "Aim for 7–9 hours of sleep",
      "Move regularly",
      "Talk to a doctor if you’re concerned",
    ],
  ],
  56: [
    "Browse articles",
    "Sleep · Body · Energy",
    [
      "How to sleep better",
      "Building a strong, healthy body",
      "How to feel more energetic",
    ],
  ],
  60: [
    "Body · 6 min read",
    "Building a strong, healthy body",
    [
      "Start with a manageable routine",
      "Choose exercises you enjoy",
      "Make time for recovery",
    ],
  ],
  61: ["Well-being", "How your scores changed", []],
  62: ["My results", "Day 1 vs. today", []],
  63: [
    "Your streak",
    "2 days in a row",
    ["July 6 · Complete", "July 7 · Complete", "July 8 · Today"],
  ],
} as const;
export function EnglishScreen({
  screen,
  title,
}: {
  screen: Extract<Screen, number>;
  title: string;
}) {
  const [label, heading, rows] = pages[screen];
  const photo =
    screen === 60
      ? "body"
      : screen === 56
        ? "energy"
        : screen === 51
          ? "walk"
          : screen === 58
            ? "brain"
            : null;
  return (
    <div className={s.sample}>
      <div className={s.appname}>
        {title}
        <img alt="" src="./assets/logo.webp" />
      </div>
      <div className={s.caption}>{label}</div>
      <strong>{heading}</strong>
      {photo && (
        <img className={s.cover} src={`./assets/${photo}.jpg`} alt="" />
      )}
      {screen === 54 && <div className={s.pb} />}
      {screen === 55 && (
        <div className={s.series}>
          All&emsp; Sleep&emsp; Libido&emsp; Energy
        </div>
      )}
      {rows.map((row, i) => (
        <div className={s.entry} key={row}>
          <i>
            <Icon
              name={
                screen === 55
                  ? (["moon", "heart", "bolt", "stress"] as const)[i]
                  : screen === 56
                    ? "book"
                    : screen === 63
                      ? "cal"
                      : "chevron"
              }
            />
          </i>
          {row}
        </div>
      ))}
      {(screen === 61 || screen === 62) &&
        metrics((_, en) => en).map(([icon, name, color, before, now]) => (
          <div key={icon} className={s.entry}>
            <i style={{ color }}>
              <Icon name={icon} />
            </i>
            {name}
            <span>
              {before} → {now}
            </span>
            <svg width="48" height="22" aria-hidden="true">
              <path
                stroke={color}
                strokeWidth="2"
                d={icon === "stress" ? "M0 4L46 18" : "M0 18L46 4"}
              />
            </svg>
          </div>
        ))}
      {screen === 52 && (
        <div className={s.series}>Add a note about your day</div>
      )}
      {screen === 63 && (
        <>
          <div className={s.caption}>Achievements</div>
          <div className={s.rank}>
            {(["bolt", "tips", "heart", "moon"] as const).map((icon) => (
              <span key={icon}>
                <Icon name={icon} />
              </span>
            ))}
          </div>
        </>
      )}
      {(screen === 56 || screen === 60 || screen === 59) && (
        <div className={s.series}>Saved to your profile</div>
      )}
    </div>
  );
}
