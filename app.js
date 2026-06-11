const RAW_MATCHES = `
1|11-Jun-26|15:00|Group Stage|A|Mexico|South Africa|Estadio Azteca|Mexico City
2|11-Jun-26|22:00|Group Stage|A|South Korea|Czechia|Estadio Akron|Guadalajara
3|12-Jun-26|15:00|Group Stage|B|Canada|Bosnia and Herzegovina|BMO Field|Toronto
4|12-Jun-26|21:00|Group Stage|D|USA|Paraguay|SoFi Stadium|Los Angeles
5|13-Jun-26|21:00|Group Stage|C|Haiti|Scotland|Gillette Stadium|Boston
6|13-Jun-26|00:00|Group Stage|D|Australia|Turkiye|BC Place|Vancouver
7|13-Jun-26|18:00|Group Stage|C|Brazil|Morocco|MetLife Stadium|New York/New Jersey
8|13-Jun-26|15:00|Group Stage|B|Qatar|Switzerland|Levi's Stadium|San Francisco Bay Area
9|14-Jun-26|19:00|Group Stage|E|Cote d'Ivoire|Ecuador|Lincoln Financial Field|Philadelphia
10|14-Jun-26|13:00|Group Stage|E|Germany|Curacao|NRG Stadium|Houston
11|14-Jun-26|16:00|Group Stage|F|Netherlands|Japan|AT&T Stadium|Dallas
12|14-Jun-26|22:00|Group Stage|F|Sweden|Tunisia|Estadio BBVA|Monterrey
13|15-Jun-26|18:00|Group Stage|H|Saudi Arabia|Uruguay|Hard Rock Stadium|Miami
14|15-Jun-26|12:00|Group Stage|H|Spain|Cabo Verde|Mercedes-Benz Stadium|Atlanta
15|15-Jun-26|21:00|Group Stage|G|Iran|New Zealand|SoFi Stadium|Los Angeles
16|15-Jun-26|15:00|Group Stage|G|Belgium|Egypt|Lumen Field|Seattle
17|16-Jun-26|15:00|Group Stage|I|France|Senegal|MetLife Stadium|New York/New Jersey
18|16-Jun-26|18:00|Group Stage|I|Iraq|Norway|Gillette Stadium|Boston
19|16-Jun-26|21:00|Group Stage|J|Argentina|Algeria|Arrowhead Stadium|Kansas City
20|16-Jun-26|00:00|Group Stage|J|Austria|Jordan|Levi's Stadium|San Francisco Bay Area
21|17-Jun-26|19:00|Group Stage|L|Ghana|Panama|BMO Field|Toronto
22|17-Jun-26|16:00|Group Stage|L|England|Croatia|AT&T Stadium|Dallas
23|17-Jun-26|13:00|Group Stage|K|Portugal|Congo DR|NRG Stadium|Houston
24|17-Jun-26|22:00|Group Stage|K|Uzbekistan|Colombia|Estadio Azteca|Mexico City
25|18-Jun-26|12:00|Group Stage|A|Czechia|South Africa|Mercedes-Benz Stadium|Atlanta
26|18-Jun-26|15:00|Group Stage|B|Switzerland|Bosnia and Herzegovina|SoFi Stadium|Los Angeles
27|18-Jun-26|18:00|Group Stage|B|Canada|Qatar|BC Place|Vancouver
28|18-Jun-26|21:00|Group Stage|A|Mexico|South Korea|Estadio Akron|Guadalajara
29|19-Jun-26|21:00|Group Stage|C|Brazil|Haiti|Lincoln Financial Field|Philadelphia
30|19-Jun-26|18:00|Group Stage|C|Scotland|Morocco|Gillette Stadium|Boston
31|19-Jun-26|23:00|Group Stage|D|Turkiye|Paraguay|Levi's Stadium|San Francisco Bay Area
32|19-Jun-26|15:00|Group Stage|D|USA|Australia|Lumen Field|Seattle
33|20-Jun-26|16:00|Group Stage|E|Germany|Cote d'Ivoire|BMO Field|Toronto
34|20-Jun-26|20:00|Group Stage|E|Ecuador|Curacao|Arrowhead Stadium|Kansas City
35|20-Jun-26|13:00|Group Stage|F|Netherlands|Sweden|NRG Stadium|Houston
36|20-Jun-26|00:00|Group Stage|F|Tunisia|Japan|Estadio BBVA|Monterrey
37|21-Jun-26|18:00|Group Stage|H|Uruguay|Cabo Verde|Hard Rock Stadium|Miami
38|21-Jun-26|12:00|Group Stage|H|Spain|Saudi Arabia|Mercedes-Benz Stadium|Atlanta
39|21-Jun-26|15:00|Group Stage|G|Belgium|Iran|SoFi Stadium|Los Angeles
40|21-Jun-26|21:00|Group Stage|G|New Zealand|Egypt|BC Place|Vancouver
41|22-Jun-26|20:00|Group Stage|I|Norway|Senegal|MetLife Stadium|New York/New Jersey
42|22-Jun-26|17:00|Group Stage|I|France|Iraq|Lincoln Financial Field|Philadelphia
43|22-Jun-26|13:00|Group Stage|J|Argentina|Austria|AT&T Stadium|Dallas
44|22-Jun-26|23:00|Group Stage|J|Jordan|Algeria|Levi's Stadium|San Francisco Bay Area
45|23-Jun-26|16:00|Group Stage|L|England|Ghana|Gillette Stadium|Boston
46|23-Jun-26|19:00|Group Stage|L|Panama|Croatia|BMO Field|Toronto
47|23-Jun-26|13:00|Group Stage|K|Portugal|Uzbekistan|NRG Stadium|Houston
48|23-Jun-26|22:00|Group Stage|K|Colombia|Congo DR|Estadio Akron|Guadalajara
49|24-Jun-26|18:00|Group Stage|C|Scotland|Brazil|Hard Rock Stadium|Miami
50|24-Jun-26|18:00|Group Stage|C|Morocco|Haiti|Mercedes-Benz Stadium|Atlanta
51|24-Jun-26|15:00|Group Stage|B|Switzerland|Canada|BC Place|Vancouver
52|24-Jun-26|15:00|Group Stage|B|Bosnia and Herzegovina|Qatar|Lumen Field|Seattle
53|24-Jun-26|21:00|Group Stage|A|Czechia|Mexico|Estadio Azteca|Mexico City
54|24-Jun-26|21:00|Group Stage|A|South Africa|South Korea|Estadio BBVA|Monterrey
55|25-Jun-26|16:00|Group Stage|E|Curacao|Cote d'Ivoire|Lincoln Financial Field|Philadelphia
56|25-Jun-26|16:00|Group Stage|E|Ecuador|Germany|MetLife Stadium|New York/New Jersey
57|25-Jun-26|19:00|Group Stage|F|Japan|Sweden|AT&T Stadium|Dallas
58|25-Jun-26|19:00|Group Stage|F|Tunisia|Netherlands|Arrowhead Stadium|Kansas City
59|25-Jun-26|22:00|Group Stage|D|Turkiye|USA|SoFi Stadium|Los Angeles
60|25-Jun-26|22:00|Group Stage|D|Paraguay|Australia|Levi's Stadium|San Francisco Bay Area
61|26-Jun-26|15:00|Group Stage|I|Norway|France|Gillette Stadium|Boston
62|26-Jun-26|15:00|Group Stage|I|Senegal|Iraq|BMO Field|Toronto
63|26-Jun-26|23:00|Group Stage|G|Egypt|Iran|Lumen Field|Seattle
64|26-Jun-26|23:00|Group Stage|G|New Zealand|Belgium|BC Place|Vancouver
65|26-Jun-26|20:00|Group Stage|H|Cabo Verde|Saudi Arabia|NRG Stadium|Houston
66|26-Jun-26|20:00|Group Stage|H|Uruguay|Spain|Estadio Akron|Guadalajara
67|27-Jun-26|17:00|Group Stage|L|Panama|England|MetLife Stadium|New York/New Jersey
68|27-Jun-26|17:00|Group Stage|L|Croatia|Ghana|Lincoln Financial Field|Philadelphia
69|27-Jun-26|22:00|Group Stage|J|Algeria|Austria|Arrowhead Stadium|Kansas City
70|27-Jun-26|22:00|Group Stage|J|Jordan|Argentina|AT&T Stadium|Dallas
71|27-Jun-26|19:30|Group Stage|K|Colombia|Portugal|Hard Rock Stadium|Miami
72|27-Jun-26|19:30|Group Stage|K|Congo DR|Uzbekistan|Mercedes-Benz Stadium|Atlanta
73|28-Jun-26|15:00|Round of 32||Group A Runners Up|Group B Runners Up|SoFi Stadium|Los Angeles
74|29-Jun-26|16:30|Round of 32||Group E Winners|Group A/B/C/D/F 3rd Place|Gillette Stadium|Boston
75|29-Jun-26|21:00|Round of 32||Group F Winners|Group C Runners Up|Estadio BBVA|Monterrey
76|29-Jun-26|13:00|Round of 32||Group C Winners|Group F Runners Up|NRG Stadium|Houston
77|30-Jun-26|17:00|Round of 32||Group I Winners|Group C/D/F/G/H 3rd Place|MetLife Stadium|New York/New Jersey
78|30-Jun-26|13:00|Round of 32||Group E Runners Up|Group I Runners Up|AT&T Stadium|Dallas
79|30-Jun-26|21:00|Round of 32||Group A Winners|Group C/E/F/H/I 3rd Place|Estadio Azteca|Mexico City
80|1-Jul-26|12:00|Round of 32||Group L Winners|Group E/H/I/J/K 3rd Place|Mercedes-Benz Stadium|Atlanta
81|1-Jul-26|20:00|Round of 32||Group D Winners|Group B/E/F/I/J 3rd Place|Levi's Stadium|San Francisco Bay Area
82|1-Jul-26|16:00|Round of 32||Group G Winners|Group A/E/H/I/J 3rd Place|Lumen Field|Seattle
83|2-Jul-26|19:00|Round of 32||Group K Runners Up|Group L Runners Up|BMO Field|Toronto
84|2-Jul-26|15:00|Round of 32||Group H Winners|Group J Runners Up|SoFi Stadium|Los Angeles
85|2-Jul-26|23:00|Round of 32||Group B Winners|Group E/F/G/I/J 3rd Place|BC Place|Vancouver
86|3-Jul-26|18:00|Round of 32||Group J Winners|Group H Runners Up|Hard Rock Stadium|Miami
87|3-Jul-26|21:30|Round of 32||Group K Winners|Group D/E/I/J/L 3rd Place|Arrowhead Stadium|Kansas City
88|3-Jul-26|14:00|Round of 32||Group D Runners Up|Group G Runners Up|AT&T Stadium|Dallas
89|4-Jul-26|17:00|Round of 16||Match 74 Winner|Match 77 Winner|Lincoln Financial Field|Philadelphia
90|4-Jul-26|13:00|Round of 16||Match 73 Winner|Match 75 Winner|NRG Stadium|Houston
91|5-Jul-26|16:00|Round of 16||Match 76 Winner|Match 78 Winner|MetLife Stadium|New York/New Jersey
92|5-Jul-26|20:00|Round of 16||Match 79 Winner|Match 80 Winner|Estadio Azteca|Mexico City
93|6-Jul-26|15:00|Round of 16||Match 83 Winner|Match 84 Winner|AT&T Stadium|Dallas
94|6-Jul-26|20:00|Round of 16||Match 81 Winner|Match 82 Winner|Lumen Field|Seattle
95|7-Jul-26|12:00|Round of 16||Match 86 Winner|Match 88 Winner|Mercedes-Benz Stadium|Atlanta
96|7-Jul-26|16:00|Round of 16||Match 85 Winner|Match 87 Winner|BC Place|Vancouver
97|9-Jul-26|16:00|Quarter-finals||Match 89 Winner|Match 90 Winner|Gillette Stadium|Boston
98|10-Jul-26|15:00|Quarter-finals||Match 93 Winner|Match 94 Winner|SoFi Stadium|Los Angeles
99|11-Jul-26|17:00|Quarter-finals||Match 91 Winner|Match 92 Winner|Hard Rock Stadium|Miami
100|11-Jul-26|21:00|Quarter-finals||Match 95 Winner|Match 96 Winner|Arrowhead Stadium|Kansas City
101|14-Jul-26|15:00|Semi-finals||Match 97 Winner|Match 98 Winner|AT&T Stadium|Dallas
102|15-Jul-26|15:00|Semi-finals||Match 99 Winner|Match 100 Winner|Mercedes-Benz Stadium|Atlanta
103|18-Jul-26|17:00|Third Place||Match 101 Loser|Match 102 Loser|Hard Rock Stadium|Miami
104|19-Jul-26|15:00|Final||Match 101 Winner|Match 102 Winner|MetLife Stadium|New York/New Jersey
`;

const stageNames = {
  "Group Stage": "小組賽",
  "Round of 32": "32 強",
  "Round of 16": "16 強",
  "Quarter-finals": "半準決賽",
  "Semi-finals": "準決賽",
  "Third Place": "季軍戰",
  Final: "決賽",
};

const dateFormatter = new Intl.DateTimeFormat("zh-TW", {
  timeZone: "Asia/Taipei",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  weekday: "short",
});

const timeFormatter = new Intl.DateTimeFormat("zh-TW", {
  timeZone: "Asia/Taipei",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const fullFormatter = new Intl.DateTimeFormat("zh-TW", {
  timeZone: "Asia/Taipei",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

const parseEtDate = (dateText, timeText) => {
  const [dayText, monText, yearText] = dateText.split("-");
  const month = {
    Jan: "01",
    Feb: "02",
    Mar: "03",
    Apr: "04",
    May: "05",
    Jun: "06",
    Jul: "07",
  }[monText];
  return new Date(`20${yearText}-${month}-${dayText.padStart(2, "0")}T${timeText}:00-04:00`);
};

const matches = RAW_MATCHES.trim()
  .split("\n")
  .map((line) => {
    const [id, etDate, etTime, stage, group, home, away, venue, city] = line.split("|");
    const kickoff = parseEtDate(etDate, etTime);
    return {
      id: Number(id),
      etDate,
      etTime,
      stage,
      group,
      home,
      away,
      venue,
      city,
      kickoff,
      taiwanDate: dateFormatter.format(kickoff),
      taiwanDateKey: new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Taipei",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(kickoff),
      taiwanTime: timeFormatter.format(kickoff),
    };
  })
  .sort((a, b) => a.kickoff - b.kickoff || a.id - b.id);

const scheduleEl = document.querySelector("#schedule");
const searchInput = document.querySelector("#searchInput");
const stageFilter = document.querySelector("#stageFilter");
const dateFilter = document.querySelector("#dateFilter");
const todayButton = document.querySelector("#todayButton");
const taiwanClock = document.querySelector("#taiwanClock");
const nextTitle = document.querySelector("#nextTitle");
const nextMeta = document.querySelector("#nextMeta");
const countdown = document.querySelector("#countdown");
const scoreSource = document.querySelector("#scoreSource");
let liveScores = new Map();

const populateDateFilter = () => {
  const dates = [...new Map(matches.map((match) => [match.taiwanDateKey, match.taiwanDate])).entries()];
  for (const [key, label] of dates) {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = label;
    dateFilter.append(option);
  }
};

const matchText = (match) =>
  [
    match.id,
    match.stage,
    match.group,
    match.home,
    match.away,
    match.venue,
    match.city,
    match.etDate,
    match.etTime,
    match.taiwanDate,
    match.taiwanTime,
  ]
    .join(" ")
    .toLowerCase();

const getFilteredMatches = () => {
  const query = searchInput.value.trim().toLowerCase();
  return matches.filter((match) => {
    const matchesStage = stageFilter.value === "all" || match.stage === stageFilter.value;
    const matchesDate = dateFilter.value === "all" || match.taiwanDateKey === dateFilter.value;
    const matchesSearch = !query || matchText(match).includes(query);
    return matchesStage && matchesDate && matchesSearch;
  });
};

const getNextMatch = () => {
  const now = new Date();
  return matches.find((match) => match.kickoff > now) ?? matches.at(-1);
};

const getTodayKey = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Taipei",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

const isTodayInTaiwan = (date) => {
  const matchDay = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Taipei",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
  return getTodayKey() === matchDay;
};

const formatElapsed = (value) => {
  if (/^\d+$/.test(value)) return `${value}'`;
  if (value === "halftime" || value === "ht") return "中場";
  if (value === "notstarted") return "未開賽";
  return value.toUpperCase();
};

const renderStatus = (score) => {
  if (!score) return '<span class="match-status">比分待更新</span>';
  if (score.finished) return '<span class="match-status">完場</span>';
  if (score.timeElapsed === "notstarted") return '<span class="match-status">未開賽</span>';
  return `<span class="match-status is-live">${formatElapsed(score.timeElapsed)}</span>`;
};

const renderScoreline = (match, score) => {
  if (!score || score.homeScore === null || score.awayScore === null) {
    return "";
  }

  const hasStarted = score.finished || score.timeElapsed !== "notstarted";
  if (!hasStarted && !isTodayInTaiwan(match.kickoff)) {
    return "";
  }

  return `
    <div class="scoreline" aria-label="比分">
      <span>${match.home}</span>
      <strong class="scoreline__score">${score.homeScore} - ${score.awayScore}</strong>
      <span>${match.away}</span>
    </div>
  `;
};

const renderSchedule = () => {
  const filtered = getFilteredMatches();
  const nextMatch = getNextMatch();
  scheduleEl.innerHTML = "";

  if (!filtered.length) {
    scheduleEl.innerHTML = '<p class="empty">找不到符合條件的比賽。</p>';
    return;
  }

  const grouped = filtered.reduce((days, match) => {
    if (!days.has(match.taiwanDate)) {
      days.set(match.taiwanDate, []);
    }
    days.get(match.taiwanDate).push(match);
    return days;
  }, new Map());
  for (const [date, dayMatches] of grouped) {
    const section = document.createElement("section");
    section.className = "day";
    section.innerHTML = `<h2>${date}</h2><div class="match-grid"></div>`;
    const grid = section.querySelector(".match-grid");

    for (const match of dayMatches) {
      const article = document.createElement("article");
      article.className = `match${match.id === nextMatch.id ? " is-next" : ""}`;
      const groupText = match.group ? `Group ${match.group}` : stageNames[match.stage];
      const score = liveScores.get(match.id);
      article.innerHTML = `
        <div class="match__top">
          <span class="badge">Match ${match.id}</span>
          <span class="time">${match.taiwanTime}</span>
        </div>
        <h3 class="teams">${match.home} <span aria-label="對">v</span> ${match.away}</h3>
        ${renderScoreline(match, score)}
        <p class="meta">${stageNames[match.stage]}${match.group ? ` / ${groupText}` : ""}</p>
        <p class="meta">${match.venue}<br>${match.city}</p>
        <div class="match__bottom">
          <span class="source-time">ET ${match.etDate} ${match.etTime}</span>
          ${renderStatus(score)}
        </div>
      `;
      grid.append(article);
    }

    scheduleEl.append(section);
  }
};

const updateClock = () => {
  const now = new Date();
  taiwanClock.textContent = fullFormatter.format(now);

  const nextMatch = getNextMatch();
  const nextScore = liveScores.get(nextMatch.id);
  const scoreText =
    nextScore && nextScore.timeElapsed !== "notstarted"
      ? ` / 比分 ${nextScore.homeScore} - ${nextScore.awayScore}`
      : "";
  nextTitle.textContent = `Match ${nextMatch.id}: ${nextMatch.home} v ${nextMatch.away}`;
  nextMeta.textContent = `${dateFormatter.format(nextMatch.kickoff)} ${nextMatch.taiwanTime}${scoreText} / ${nextMatch.venue}, ${nextMatch.city}`;

  const distance = nextMatch.kickoff - now;
  if (distance <= 0) {
    countdown.textContent = "賽程已結束";
    return;
  }

  const totalMinutes = Math.floor(distance / 60000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;
  countdown.textContent = `${days} 天 ${hours} 小時 ${minutes} 分`;
};

const loadScores = async () => {
  try {
    const response = await fetch(`/api/scores?ts=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = await response.json();
    liveScores = new Map(payload.scores.map((score) => [score.id, score]));
    scoreSource.textContent = `即時比分來源：${payload.source}，更新：${fullFormatter.format(
      new Date(payload.updatedAt),
    )}`;
  } catch (error) {
    scoreSource.textContent = "即時比分暫時無法更新，保留賽程時間顯示。";
  } finally {
    renderSchedule();
    updateClock();
  }
};

const selectToday = () => {
  const today = getTodayKey();
  dateFilter.value = [...dateFilter.options].some((option) => option.value === today) ? today : "all";
  renderSchedule();
};

populateDateFilter();
renderSchedule();
updateClock();
loadScores();
setInterval(updateClock, 1000);
setInterval(loadScores, 30000);

[searchInput, stageFilter, dateFilter].forEach((control) => {
  control.addEventListener("input", renderSchedule);
  control.addEventListener("change", renderSchedule);
});

todayButton.addEventListener("click", selectToday);
