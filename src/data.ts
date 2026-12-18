type Translate = (ru: string, en: string) => string;
export const MINI_APP_URL = "https://t.me/peakman_app_bot/peakman";
export const paths = {
  ne: "M5 19 19 5M5 5h14v14",
  down: "M12 3v18m-7-7 7 7 7-7",
  up: "M12 21V3m-7 7 7-7 7 7",
  left: "M21 12H3m7-7-7 7 7 7",
  right: "M3 12h18m-7-7 7 7-7 7",
  chevron: "m9 5 7 7-7 7",
  bolt: "M14 2 4 14h7l-1 8 10-12h-7z",
  home: "m2 11 10-9 10 9M5 9v12h14V9M10 21v-7h4v7",
  cal: "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M8 3v4m8-4v4",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  tips: "m9 2 2 6 6 2-6 2-2 6-2-6-5-2 5-2zM18 14l1.2 3.2L22 18l-2.8 1.2L18 22l-1-2.8-3-1.2 3-.8z",
  book: "M12 6Q9 3 2 4v15q7-1 10 2 3-3 10-2V4q-7-1-10 2v15",
  user: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21q1-7 8-7t8 7",
  moon: "M20 15A9 9 0 1 1 9 3a9 9 0 0 0 11 12z",
  heart: "M12 21 3.5 12.5C-2 5 7 0 12 7c5-7 14-2 8.5 5.5Z",
  smile: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 14q4 5 8 0M8 9h.1M16 9h.1",
  stress: "M2 12h5l3-9 4 18 3-9h5",
  info: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.3",
  tg: "M2 10.6 20.7 3c1.4-.55 2.2.14 1.9 1.8L19.5 20c-.25 1.3-1.1 1.55-2.12.82l-5.7-4.25c-.94-.68-.87-1.1-.16-1.81l6.16-6.03c.51-.53.12-.69-.39-.36l-8.5 5.4q-.9.6-2.12.18L2 12.47q-2.5-.85 0-1.87Z",
} as const;
export const sections = (t: Translate) =>
  [
    [
      "home",
      t("Главная", "Home"),
      t(
        "Посмотри фокус дня, отметь выполненные задачи и запиши, как себя чувствуешь.",
        "See today\u2019s focus, check off your tasks and log how you feel.",
      ),
      ["day", "path", 51, 52],
    ],
    [
      "cal",
      t("Календарь", "Calendar"),
      t(
        "Проверь, в какие дни ты занимался и сколько дней осталось до конца программы.",
        "See which days you completed and how many you have left.",
      ),
      ["cal"],
    ],
    [
      "grid",
      t("Программа", "Program"),
      t(
        "Открой миссию дня. В ней есть теория, тренировка, задание и короткий чек-ин.",
        "Open today\u2019s mission for a short lesson, a workout, a task and a quick check-in.",
      ),
      [54, 58],
    ],
    [
      "tips",
      t("Советы", "Tips"),
      t(
        "Выбери тему, которая тебя волнует, и сохрани подходящие рекомендации.",
        "Explore a topic you care about and save tips to try later.",
      ),
      [55, 59],
    ],
    [
      "book",
      t("Статьи", "Articles"),
      t(
        "Найди материал о сне, питании или тренировках. Добавь его в закладки, чтобы вернуться позже.",
        "Read about sleep, nutrition or exercise. Bookmark articles to come back to later.",
      ),
      [56, 60],
    ],
    [
      "user",
      t("Профиль", "Profile"),
      t(
        "Сравни показатели, посмотри серию занятий и достижения. На 30-й день вернись к стартовой анкете.",
        "Compare scores, see your streak and review your achievements. On day 30, revisit your first check-in.",
      ),
      [61, 62, 63, "end"],
    ],
  ] as const;
export const metrics = (t: Translate) =>
  [
    ["bolt", t("Энергия", "Energy"), "#ffc247", 8, t("8,13", "8.13")],
    ["moon", t("Сон", "Sleep"), "#b489ff", 7, t("7,20", "7.20")],
    ["smile", t("Настроение", "Mood"), "#6ba3ff", 7, t("7,20", "7.20")],
    ["heart", t("Либидо", "Libido"), "#ff657e", 7, t("7,20", "7.20")],
    ["stress", t("Стресс", "Stress"), "#fa9856", 8, t("6,71", "6.71")],
  ] as const;
export const weeks = (t: Translate) =>
  [
    [
      "energy",
      t(
        "Мужчина завязывает кроссовки перед выходом",
        "A man tying his running shoes",
      ),
      t("Дни 1–7", "Days 1\u20137"),
      t("Перезагрузка", "Reset"),
      t(
        "Оцени своё состояние и настрой режим сна.",
        "Check in with yourself and set a regular sleep schedule.",
      ),
    ],
    [
      "body",
      t("Тренировка с гантелью", "Dumbbell workout"),
      t("Дни 8–14", "Days 8\u201314"),
      t("Тело", "Body"),
      t(
        "Добавь силовые тренировки и время на восстановление.",
        "Add strength training and make time for recovery.",
      ),
    ],
    [
      "psychology",
      t("Отдых между раундами в зале", "Resting between rounds in the gym"),
      t("Дни 15–21", "Days 15\u201321"),
      t("Либидо и гормоны", "Libido and hormones"),
      t(
        "Понаблюдай за желанием, сном и уровнем стресса.",
        "Notice how your sex drive, sleep and stress levels change.",
      ),
    ],
    [
      "brain",
      t("Мужчина записывает свои наблюдения", "A man writing in his journal"),
      t("Дни 22–30", "Days 22\u201330"),
      t("Закрепление", "Make it stick"),
      t(
        "Сравни ответы с началом месяца и составь свой план.",
        "Compare your answers with day one and make a plan of your own.",
      ),
    ],
  ] as const;
