const ROOT_KEY = "today-first-do";

    const labels = {
      wsj: "WSJ 阅读",
      fitness: "健身 / 运动",
      cs50: "CS50",
      linearAlgebra: "线性代数",
      crossBorder: "跨境电商",
      pchDrawing: "pch 绘图",
      pchGame: "pch 抽抽乐",
      portfolio: "个人作品集"
    };

    const routeFor = {
      wsj: "wsj",
      fitness: "fitness",
      cs50: "cs50",
      linearAlgebra: "linear",
      crossBorder: "crossborder",
      pchDrawing: "projects#pch-drawing",
      pchGame: "pch-game",
      portfolio: "projects#portfolio"
    };

    const todayISO = () => {
      const d = new Date();
      d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
      return d.toISOString().slice(0, 10);
    };

    const formatDateCN = (date = new Date()) => {
      const days = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
      return `${todayISO()} ${days[date.getDay()]}`;
    };

    const dayMs = 24 * 60 * 60 * 1000;

    function daysBetween(a, b) {
      const start = new Date(a + "T00:00:00");
      const end = new Date(b + "T00:00:00");
      return Math.round((end - start) / dayMs);
    }

    function daysLeft(date) {
      return daysBetween(todayISO(), date);
    }

    function weekRange(date = new Date()) {
      const d = new Date(date);
      const day = d.getDay() || 7;
      const monday = new Date(d);
      monday.setDate(d.getDate() - day + 1);
      const sunday = new Date(monday);
      sunday.setDate(monday.getDate() + 6);
      const toISO = (x) => {
        const y = new Date(x);
        y.setMinutes(y.getMinutes() - y.getTimezoneOffset());
        return y.toISOString().slice(0, 10);
      };
      return { start: toISO(monday), end: toISO(sunday), daysRemaining: (sunday.getDay() || 7) - (d.getDay() || 7) + 1 };
    }

    function inThisWeek(record) {
      const w = weekRange();
      return record.date >= w.start && record.date <= w.end;
    }

    function defaultState() {
      const now = Date.now();
      return {
        meta: { version: 1, createdAt: now, lastOpenedAt: now, reviewPopupDate: "" },
        todayRecommendation: { date: todayISO(), items: [] },
        habits: {
          wsj: {
            weekGoal: 3,
            records: [
              { date: "2026-06-11", title: "Fed rate decision", link: "", words: "guidance, inflation", pronunciation: "", logic: "政策信号先于市场反应。", reflection: "I noticed how one sentence can change expectations.", aiSuggestion: "", completed: true },
              { date: "2026-06-13", title: "How AI changed work", link: "", words: "workflow, adoption", pronunciation: "", logic: "从案例进入，再转向企业成本。", reflection: "The article made me think about small teams.", aiSuggestion: "", completed: true }
            ]
          },
          fitness: {
            weekGoal: 2,
            records: [
              { date: "2026-06-12", type: "跑步", durationMin: 30, feeling: "腿酸但开心", completed: true }
            ]
          }
        },
        studies: {
          cs50: {
            title: "CS50 · 哈佛计算机入门",
            totalMin: 872,
            lecturesCompleted: [true, true, true, false, false, false, false, false, false, false, false, false, false],
            currentPosition: "Lecture 3: Arrays",
            nextStep: "完成 pset 3",
            conceptSummary: "把数组想成连续的抽屉，重点是 index 和内存位置。",
            vocab: "array, pointer, compile, debug",
            problemSet: "pset 3 先拆成伪代码。",
            questions: "什么时候应该自己写 helper function？",
            weeklyReview: "用自己的话复述一次排序算法。",
            formula: "",
            sessions: [{ date: "2026-06-10", durationMin: 74 }]
          },
          linearAlgebra: {
            title: "线性代数 · 3B1B + MIT 18.06",
            totalMin: 210,
            lecturesCompleted: [true, true, false, false, false, false, false, false, false, false, false, false, false, false, false],
            currentPosition: "向量与线性组合",
            nextStep: "复述矩阵乘法的几何意义",
            conceptSummary: "线性变换不是公式先行，而是空间如何被移动。",
            vocab: "span, basis, transformation",
            problemSet: "MIT 18.06 第 1 讲练习。",
            questions: "基向量变化时，坐标为什么会跟着变？",
            weeklyReview: "用图解释行列式。",
            formula: "Ax = b；det(A) 表示面积/体积缩放。",
            sessions: [{ date: "2026-06-09", durationMin: 48 }]
          },
          crossBorder: {
            title: "跨境电商",
            totalMin: 150,
            conceptHearts: 5,
            currentPosition: "物流与选品框架",
            nextStep: "整理 3 个可验证选品方向",
            messageIntegration: "把平台规则、物流限制、目标用户问题放在同一张表里。",
            directionSummary: "优先看低售后、轻体积、有稳定场景需求的品类。",
            process: "选品 - 验证 - 上架 - 履约 - 复盘。",
            productSelection: "先从小配件、收纳、桌面用品中筛。",
            logistics: "对比时效、成本、退换货可控性。",
            questions: "如何判断一个品类不是短期热度？",
            weeklyReview: "每天 15 分钟整理一条供应链观察。",
            sessions: []
          }
        },
        projects: {
          pchDrawing: { deadline: "2026-06-19", milestones: ["确定构图", "完成线稿"], status: "今天推进上色和细节统一。", completed: false },
          pchGame: { deadline: "2026-06-30", currentProgress: "抽卡流程已确定，待补动画和奖励结算。", waitingFor: "等待最终奖品文案。", nextCodingTask: "完成抽卡结果弹窗和本地记录。", codingFlowers: 7, status: "核心体验已成型。", completed: false },
          portfolio: { deadline: "2026-07-20", milestones: ["收集项目截图"], status: "先整理 3 个最能代表能力的项目。", completed: false }
        },
        reviews: { daily: [], weekly: [] }
      };
    }

    let state = loadState();
    let saveTimer = null;
    let toastTimer = null;
    let reviewSelections = [];

    function loadState() {
      try {
        const raw = localStorage.getItem(ROOT_KEY);
        if (!raw) return ensureToday(defaultState());
        return ensureToday(mergeDeep(defaultState(), JSON.parse(raw)));
      } catch (error) {
        return ensureToday(defaultState());
      }
    }

    function mergeDeep(base, patch) {
      if (!patch || typeof patch !== "object") return base;
      const output = Array.isArray(base) ? [...base] : { ...base };
      Object.keys(patch).forEach((key) => {
        if (patch[key] && typeof patch[key] === "object" && !Array.isArray(patch[key]) && base[key]) {
          output[key] = mergeDeep(base[key], patch[key]);
        } else {
          output[key] = patch[key];
        }
      });
      return output;
    }

    function ensureToday(data) {
      data.meta.lastOpenedAt = Date.now();
      ensureTodayRecord(data, "wsj");
      ensureTodayRecord(data, "fitness");
      if (data.todayRecommendation.date !== todayISO()) {
        data.todayRecommendation = { date: todayISO(), items: buildRecommendations(data) };
      }
      if (!data.todayRecommendation.items.length) {
        data.todayRecommendation.items = buildRecommendations(data);
      }
      localStorage.setItem(ROOT_KEY, JSON.stringify(data));
      return data;
    }

    function ensureTodayRecord(data, kind) {
      const date = todayISO();
      const records = data.habits[kind].records;
      let record = records.find((item) => item.date === date);
      if (!record) {
        record = kind === "wsj"
          ? { date, title: "", link: "", words: "", pronunciation: "", logic: "", reflection: "", aiSuggestion: "", completed: false }
          : { date, type: "", durationMin: "", feeling: "", completed: false };
        records.unshift(record);
      }
      return record;
    }

    function saveNow(show = true) {
      localStorage.setItem(ROOT_KEY, JSON.stringify(state));
      if (show) showSaved("已保存 · 刚刚");
    }

    function scheduleSave() {
      showSaved("正在保存");
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        saveNow(true);
      }, 700);
    }

    function showSaved(text) {
      const el = document.getElementById("saveStatus");
      el.textContent = text;
      el.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.remove("show"), 1500);
    }

    function getPath(path) {
      return path.split(".").reduce((acc, key) => acc && acc[key], state);
    }

    function setPath(path, value) {
      const parts = path.split(".");
      let target = state;
      for (let i = 0; i < parts.length - 1; i += 1) target = target[parts[i]];
      target[parts[parts.length - 1]] = value;
    }

    function countHabit(kind) {
      return state.habits[kind].records.filter((r) => r.completed && inThisWeek(r)).length;
    }

    function lastStudyDate(key) {
      const sessions = state.studies[key].sessions || [];
      if (!sessions.length) return "";
      return sessions.map((s) => s.date).sort().at(-1);
    }

    function studyDoneCount(key) {
      if (key === "crossBorder") return state.studies.crossBorder.conceptHearts || 0;
      return state.studies[key].lecturesCompleted.filter(Boolean).length;
    }

    function buildRecommendations(data, withShuffle = false) {
      const items = [];
      const previous = data.todayRecommendation?.items || [];
      const skipped = new Set(previous.filter((x) => x.status === "skipped").map((x) => x.id));
      const completed = new Set(previous.filter((x) => x.status === "done").map((x) => x.id));
      const add = (item) => {
        if (completed.has(item.id)) return;
        if (skipped.has(item.id)) item.score -= 30;
        if (withShuffle) item.score += Math.random() * 16;
        item.status = skipped.has(item.id) ? "skipped" : "pending";
        items.push(item);
      };

      Object.entries(data.projects).forEach(([key, project]) => {
        if (project.completed) return;
        const left = daysBetween(todayISO(), project.deadline);
        let score = 20;
        if (left <= 3) score = 100;
        else if (left <= 7) score = 60;
        add({ id: key, type: "project", refId: key, reason: `距离 deadline 还有 ${Math.max(left, 0)} 天`, estimatedMin: 90, score });
      });

      [["wsj", "habit", 25], ["fitness", "habit", 35]].forEach(([key, type, min]) => {
        const goal = data.habits[key].weekGoal;
        const done = data.habits[key].records.filter((r) => r.completed && inThisWeek(r)).length;
        if (done >= goal) return;
        const gap = goal - done;
        const urgency = gap / Math.max(weekRange().daysRemaining, 1);
        add({ id: key, type, refId: key, reason: `本周目标 ${goal} 次，目前完成 ${done} 次`, estimatedMin: min, score: urgency * 50 });
      });

      [["cs50", "CS50"], ["linearAlgebra", "线性代数"], ["crossBorder", "跨境电商"]].forEach(([key, name]) => {
        const last = (data.studies[key].sessions || []).map((s) => s.date).sort().at(-1);
        const since = last ? daysBetween(last, todayISO()) : 7;
        const score = since >= 3 ? 40 + since * 5 : 16 + since * 4;
        add({ id: key, type: "study", refId: key, reason: since >= 3 ? `你已经 ${since} 天没学 ${name} 了` : `${name} 可以轻轻往前推一点`, estimatedMin: 60, score });
      });

      return items
        .sort((a, b) => b.score - a.score)
        .slice(0, withShuffle ? 5 : 3)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map(({ score, ...item }) => item);
    }

    function refreshRecommendations() {
      state.todayRecommendation = { date: todayISO(), items: buildRecommendations(state, true) };
      saveNow();
      render();
    }

    function completeRecommendation(id) {
      const item = state.todayRecommendation.items.find((x) => x.id === id);
      if (!item) return;
      item.status = "done";
      if (item.type === "habit") completeHabit(item.refId);
      if (item.type === "study") {
        if (item.refId === "crossBorder") state.studies.crossBorder.conceptHearts += 1;
        else {
          const idx = state.studies[item.refId].lecturesCompleted.findIndex((x) => !x);
          if (idx >= 0) state.studies[item.refId].lecturesCompleted[idx] = true;
        }
        state.studies[item.refId].sessions.push({ date: todayISO(), durationMin: item.estimatedMin });
      }
      if (item.type === "project") {
        if (item.refId === "pchGame") state.projects.pchGame.codingFlowers += 1;
        else state.projects[item.refId].status = "今天已经推进了一步。";
      }
      saveNow();
      render();
    }

    function completeHabit(kind) {
      const record = ensureTodayRecord(state, kind);
      record.completed = true;
      const existing = state.todayRecommendation.items.find((x) => x.id === kind);
      if (existing) existing.status = "done";
    }

    function startTask(id) {
      const item = state.todayRecommendation.items.find((x) => x.id === id);
      if (!item) return;
      go(routeFor[item.refId]);
    }

    function skipTask(id) {
      const item = state.todayRecommendation.items.find((x) => x.id === id);
      if (item) item.status = "skipped";
      saveNow();
      render();
    }

    function go(route) {
      const [page, anchor] = route.split("#");
      location.hash = page || "home";
      setTimeout(() => {
        if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }

    function routeName() {
      return (location.hash.replace("#", "") || "home").split("#")[0] || "home";
    }

    function iconFor(id) {
      return {
        wsj: "⭐",
        fitness: "◎",
        cs50: "💛",
        linearAlgebra: "♡",
        crossBorder: "◇",
        pchDrawing: "🌸",
        pchGame: "✦",
        portfolio: "□"
      }[id] || "○";
    }

    function navHtml() {
      const r = routeName();
      const routeItems = state.todayRecommendation.items.map((item) => {
        const mark = item.status === "done" ? "✓" : "";
        return `<button class="route-item ${item.status}" data-route="${routeFor[item.refId]}">
          <span class="route-checkbox">${mark}</span><span class="route-label">${labels[item.refId]}</span>
        </button>`;
      }).join("");

      const nav = (id, icon, text) => `<button class="nav-item ${r === id ? "active" : ""}" data-route="${id}"><span class="nav-icon">${icon}</span><span class="nav-label">${text}</span></button>`;
      return `
        <div class="brand">
          <div class="brand-title">今天先做什么</div>
          <div class="brand-dots">· · ·</div>
        </div>
        ${nav("home", "◉", "首页")}
        <div class="nav-section">
          <div class="nav-heading">今日路线</div>
          ${routeItems || `<div class="empty">今天没有待推荐</div>`}
        </div>
        <div class="nav-section">
          <div class="nav-heading">每日习惯</div>
          ${nav("habits", "○", "每日习惯")}
          ${nav("wsj", "○", "WSJ 阅读")}
          ${nav("fitness", "○", "健身 / 运动")}
        </div>
        <div class="nav-section">
          <div class="nav-heading">学习曲线</div>
          ${nav("study", "○", "学习总览")}
          ${nav("cs50", "○", "CS50")}
          ${nav("linear", "○", "线性代数")}
          ${nav("crossborder", "○", "跨境电商")}
        </div>
        <div class="nav-section">
          <div class="nav-heading">项目交付</div>
          ${nav("projects", "○", "项目交付")}
          ${nav("pch-game", "○", "pch 抽抽乐")}
        </div>
        <div class="nav-section">
          <div class="nav-heading">复盘</div>
          <button class="nav-item" data-action="open-review"><span class="nav-icon">○</span><span class="nav-label">今日 30 秒复盘 ↗</span></button>
          ${nav("weekly", "○", "周复盘 →")}
        </div>
      `;
    }

    function pageShell(title, subtitle, content, eyebrow = "") {
      return `
        <section class="page-head">
          ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ""}
          <h1>${title}</h1>
          ${subtitle ? `<p class="subtitle">${subtitle}</p>` : ""}
        </section>
        <div class="card-stack">${content}</div>
      `;
    }

    function progress(value, max, accent = "var(--lavender-400)") {
      const pct = max ? Math.min(100, Math.round(value / max * 100)) : 0;
      return `<div class="progress-line" style="--value:${pct}%;--accent:${accent}"></div><p class="meta num">${pct}%</p>`;
    }

    function marks(done, goal, type = "star", action = "") {
      const on = type === "star" ? "⭐" : type === "flower" ? "🌸" : "💛";
      const off = type === "star" ? "☆" : type === "flower" ? "✿" : "♡";
      return `<div class="mark-row">${Array.from({ length: goal }, (_, i) => `<button class="mark ${type} ${i < done ? "on" : ""}" ${action ? `${action} data-index="${i}"` : ""}>${i < done ? on : off}</button>`).join("")}</div>`;
    }

    function deadlinePill(date) {
      const left = daysLeft(date);
      return `<span class="pill ${left <= 3 ? "clay" : ""}"><span class="num">${left <= 0 ? "今天" : `还有 ${left} 天`}</span></span>`;
    }

    function field(label, path, multiline = false, extra = "") {
      const value = getPath(path) ?? "";
      const tag = multiline ? "textarea" : "input";
      const close = multiline ? `</textarea>` : "";
      const attrs = multiline ? "" : `value="${escapeHtml(value)}"`;
      return `<div class="field">
        <label><span>${label}</span>${extra ? `<span>${extra}</span>` : ""}</label>
        <${tag} data-path="${path}" ${attrs}>${multiline ? escapeHtml(value) : ""}${close}
      </div>`;
    }

    function escapeHtml(value) {
      return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#039;" }[char]));
    }

    function homePage() {
      const now = new Date();
      const left = Math.max(0, 24 - now.getHours());
      const allDone = state.todayRecommendation.items.length && state.todayRecommendation.items.every((x) => x.status === "done");
      const cards = allDone
        ? `<div class="card empty">今天的三件事完成了，剩下的时间是你的。</div>`
        : state.todayRecommendation.items.map((item) => `
          <article class="card ${item.status !== "pending" ? "muted" : ""}">
            <div class="card-row">
              <div>
                <h2 class="card-title">${iconFor(item.refId)} ${labels[item.refId]}</h2>
                <p class="meta">推荐理由：${item.reason}</p>
                <p class="meta">预计 <span class="num">${item.estimatedMin}</span> 分钟</p>
              </div>
              <span class="pill">${item.status === "done" ? "已完成" : item.status === "skipped" ? "已跳过" : "待开始"}</span>
            </div>
            <div class="actions">
              <button class="btn primary" data-action="start-task" data-id="${item.id}">开始</button>
              <button class="btn" data-action="skip-task" data-id="${item.id}">跳过</button>
              <button class="btn soft" data-action="done-task" data-id="${item.id}">✓ 完成</button>
            </div>
          </article>
        `).join("");

      return `
        <section class="page-head">
          <h1 class="home-title">现在该做什么？</h1>
          <p class="subtitle">${now.getHours() < 12 ? "上午" : now.getHours() < 18 ? "下午" : "晚上"} ${now.getHours()} 点 · 今天还剩 ${left} 小时</p>
        </section>
        <div class="home-toolbar">
          <span class="meta">只看接下来这一小步。</span>
          <button class="btn text" data-action="refresh">刷新推荐 ↻</button>
        </div>
        <div class="card-stack">
          ${cards}
          <button class="btn soft" data-action="open-review">今日 30 秒复盘</button>
        </div>
      `;
    }

    function habitsPage() {
      const wsjDone = countHabit("wsj");
      const fitDone = countHabit("fitness");
      return pageShell("每日习惯", "保持节奏，不追求完美", `
        <article class="card">
          <div class="card-row"><h2 class="card-title">📰 华尔街日报 WSJ</h2><button class="btn" data-route="wsj">进入 →</button></div>
          <p class="meta">本周 <span class="num">${wsjDone}</span> / ${state.habits.wsj.weekGoal}</p>
          ${marks(wsjDone, state.habits.wsj.weekGoal, "star")}
          ${progress(wsjDone, state.habits.wsj.weekGoal, "var(--gold-400)")}
        </article>
        <article class="card">
          <div class="card-row"><h2 class="card-title">🏃 健身 / 运动</h2><button class="btn" data-route="fitness">进入 →</button></div>
          <p class="meta">本周 <span class="num">${fitDone}</span> / ${state.habits.fitness.weekGoal}</p>
          ${marks(fitDone, state.habits.fitness.weekGoal, "star")}
          ${progress(fitDone, state.habits.fitness.weekGoal, "var(--gold-400)")}
        </article>
      `);
    }

    function wsjPage() {
      const record = ensureTodayRecord(state, "wsj");
      const index = state.habits.wsj.records.indexOf(record);
      const done = countHabit("wsj");
      const base = `habits.wsj.records.${index}`;
      const words = (record.reflection || "").trim().split(/\s+/).filter(Boolean).length;
      return pageShell(`WSJ 阅读 · ${todayISO()}`, `本周进度 ${"⭐".repeat(done)}${"☆".repeat(Math.max(0, state.habits.wsj.weekGoal - done))}  (${done}/${state.habits.wsj.weekGoal})`, `
        <article class="card">
          <h2 class="section-title">今日阅读</h2>
          <div class="fields two-col">
            ${field("文章标题", `${base}.title`)}
            ${field("文章链接", `${base}.link`)}
          </div>
        </article>
        <article class="card">
          <h2 class="section-title">学习内容</h2>
          <div class="fields">
            ${field("不会的单词", `${base}.words`, true)}
            ${field("发音练习记录", `${base}.pronunciation`, true)}
            ${field("文章思维逻辑拆解", `${base}.logic`, true)}
            ${field("英文 50-100 字感想", `${base}.reflection`, true, `<span class="num">${words}</span> words`)}
          </div>
        </article>
        <article class="card">
          <h2 class="section-title">AI 修改建议</h2>
          <button class="btn sky" data-action="ai-placeholder" data-path="${base}.aiSuggestion">获取 AI 建议</button>
          <p class="meta">${record.aiSuggestion || "这里未来会显示语法、结构、思维逻辑修改建议。"}</p>
        </article>
        <button class="btn primary" data-action="complete-habit" data-kind="wsj">✓ 完成今天的 WSJ 打卡</button>
        <article class="card">
          <h2 class="section-title">历史阅读</h2>
          <ul class="history-list">${state.habits.wsj.records.filter((r) => r.completed).slice(0, 5).map((r) => `<li>· ${r.date.slice(5)}　${escapeHtml(r.title || "未命名阅读")}　${escapeHtml(r.reflection || "")}</li>`).join("")}</ul>
        </article>
      `);
    }

    function fitnessPage() {
      const record = ensureTodayRecord(state, "fitness");
      const index = state.habits.fitness.records.indexOf(record);
      const done = countHabit("fitness");
      const base = `habits.fitness.records.${index}`;
      return pageShell(`健身 / 运动 · ${todayISO()}`, `本周进度 ${"⭐".repeat(done)}${"☆".repeat(Math.max(0, state.habits.fitness.weekGoal - done))}  (${done}/${state.habits.fitness.weekGoal})`, `
        <article class="card">
          <h2 class="section-title">今日记录</h2>
          <div class="fields">
            ${field("运动类型", `${base}.type`)}
            ${field("时长（分钟）", `${base}.durationMin`)}
            ${field("今日感受", `${base}.feeling`)}
          </div>
        </article>
        <button class="btn primary" data-action="complete-habit" data-kind="fitness">✓ 完成今天的运动打卡</button>
        <article class="card">
          <h2 class="section-title">历史记录</h2>
          <ul class="history-list">${state.habits.fitness.records.filter((r) => r.completed).slice(0, 5).map((r) => `<li>· ${r.date.slice(5)}　${escapeHtml(r.type || "运动")} ${r.durationMin || 0}min　${escapeHtml(r.feeling || "")}</li>`).join("")}</ul>
        </article>
      `);
    }

    function studyOverviewPage() {
      return pageShell("学习曲线", "慢一点，但不要停", ["cs50", "linearAlgebra", "crossBorder"].map((key) => {
        const s = state.studies[key];
        const goal = key === "crossBorder" ? 20 : s.lecturesCompleted.length;
        const done = studyDoneCount(key);
        return `<article class="card">
          <div class="card-row">
            <div>
              <h2 class="card-title">${s.title}</h2>
              <p class="meta">${"●".repeat(Math.min(done, goal))}${"○".repeat(Math.max(0, goal - done))} <span class="num">${done}/${goal}</span></p>
              <p>当前位置　${escapeHtml(s.currentPosition)}</p>
              <p>下一步　${escapeHtml(s.nextStep)}</p>
            </div>
            <button class="btn" data-route="${routeFor[key]}">进入 →</button>
          </div>
        </article>`;
      }).join(""));
    }

    function studyPage(key) {
      const s = state.studies[key];
      const isCross = key === "crossBorder";
      const done = studyDoneCount(key);
      const goal = isCross ? Math.max(20, done + 3) : s.lecturesCompleted.length;
      const resource = key === "cs50"
        ? `<p>🔗 <a href="https://www.bilibili.com/video/BV1XQ6mBWEoS/" target="_blank" rel="noreferrer">bilibili 课程链接 ↗</a></p><p class="meta">13 节 lecture · 约 26 小时</p>`
        : key === "linearAlgebra"
          ? `<p>🔗 3B1B Essence · 15 集</p><p>🔗 MIT 18.06</p>`
          : `<p>研究资料、平台观察、选品和物流笔记集中在这里。</p>`;

      const fields = isCross
        ? [
          ["消息整合", "messageIntegration"],
          ["方向总结", "directionSummary"],
          ["流程", "process"],
          ["选品", "productSelection"],
          ["物流", "logistics"],
          ["问题", "questions"],
          ["周总复盘", "weeklyReview"]
        ]
        : [
          ["概念总结", "conceptSummary"],
          ["词汇复盘", "vocab"],
          ["Problem Set", "problemSet"],
          ["我的问题", "questions"],
          ...(key === "linearAlgebra" ? [["对应公式", "formula"]] : []),
          ["周总复盘：做题 / 模拟授课", "weeklyReview"]
        ];

      return pageShell(s.title, "", `
        <article class="card">
          <h2 class="section-title">学习资源</h2>
          ${resource}
        </article>
        <article class="card">
          <h2 class="section-title">${isCross ? "概念打卡" : "Lecture 打卡"}</h2>
          ${marks(done, goal, "heart", isCross ? `data-action="cross-heart"` : `data-action="lecture-toggle" data-study="${key}"`)}
          <p class="meta"><span class="num">${done}</span> / ${goal}</p>
        </article>
        <article class="card">
          <h2 class="section-title">学习时长</h2>
          <div class="actions" style="margin-top:0">
            <input class="btn" style="width:150px;background:rgba(250,247,242,.58)" placeholder="本次学习 分钟" data-temp="study-min" />
            <button class="btn soft" data-action="record-study" data-study="${key}">记录</button>
          </div>
          <p class="meta">累计 <span class="num">${Math.floor((s.totalMin || 0) / 60)}</span> 小时 <span class="num">${(s.totalMin || 0) % 60}</span> 分钟</p>
        </article>
        ${fields.map(([labelText, fieldKey]) => `<article class="card"><h2 class="section-title">${labelText}</h2>${field(labelText, `studies.${key}.${fieldKey}`, true)}</article>`).join("")}
      `);
    }

    function projectsPage() {
      const p = state.projects;
      const item = (key, title, route) => `<article class="card" id="${key === "pchDrawing" ? "pch-drawing" : key === "portfolio" ? "portfolio" : ""}">
        <div class="card-row">
          <div>
            <h2 class="section-title">${title}</h2>
            <p>deadline　<span class="num">${p[key].deadline}</span></p>
            <p>倒计时　${deadlinePill(p[key].deadline)}</p>
          </div>
          ${route ? `<button class="btn" data-route="${route}">进入 →</button>` : ""}
        </div>
        <div class="fields">
          ${key === "pchGame" ? field("Milestone", `projects.${key}.nextCodingTask`) : field("Milestone", `projects.${key}.milestones.0`)}
          ${field("当前状态", `projects.${key}.status`, true)}
        </div>
      </article>`;
      return pageShell("项目交付", "把事情交付出去，而不是堆在心里", `
        ${item("pchDrawing", "项目 1 · pch 绘图")}
        ${item("pchGame", "项目 2 · pch 抽抽乐小游戏", "pch-game")}
        ${item("portfolio", "项目 3 · 个人作品集")}
      `);
    }

    function pchGamePage() {
      const p = state.projects.pchGame;
      return pageShell("pch 抽抽乐小游戏", `deadline ${p.deadline} · ${deadlinePill(p.deadline)}`, `
        <article class="card"><h2 class="section-title">当前进度</h2>${field("当前进度", "projects.pchGame.currentProgress", true)}</article>
        <article class="card"><h2 class="section-title">现在在等待什么</h2>${field("等待事项", "projects.pchGame.waitingFor")}</article>
        <article class="card"><h2 class="section-title">下一步 coding 任务</h2>${field("下一步", "projects.pchGame.nextCodingTask")}</article>
        <article class="card">
          <h2 class="section-title">Coding 打卡</h2>
          ${marks(p.codingFlowers, Math.max(7, p.codingFlowers), "flower")}
          <p class="meta">已完成 <span class="num">${p.codingFlowers}</span> 次 coding</p>
          <button class="btn soft" data-action="add-flower">+ 今天又写代码了</button>
        </article>
      `);
    }

    function weeklyPage() {
      const w = weekRange();
      const wsj = countHabit("wsj");
      const fit = countHabit("fitness");
      const cs50Min = state.studies.cs50.sessions.filter(inThisWeek).reduce((sum, s) => sum + Number(s.durationMin || 0), 0);
      const good = [
        wsj / state.habits.wsj.weekGoal >= .8 ? `⭐ WSJ：${wsj}/${state.habits.wsj.weekGoal} 完成` : "",
        cs50Min >= 180 ? `💛 CS50：累计 ${Math.round(cs50Min / 60)} 小时` : ""
      ].filter(Boolean);
      const dropped = [
        fit / state.habits.fitness.weekGoal <= .3 ? `健身只完成 ${fit}/${state.habits.fitness.weekGoal}` : "",
        !state.studies.crossBorder.sessions.filter(inThisWeek).length ? "跨境电商本周没碰" : ""
      ].filter(Boolean);
      const urgent = Object.entries(state.projects).sort((a, b) => daysLeft(a[1].deadline) - daysLeft(b[1].deadline)).slice(0, 3);
      return pageShell(`本周复盘 · ${w.start} 至 ${w.end}`, "自动生成，不需要填写", `
        <article class="card"><h2 class="section-title">本周坚持得最好的</h2><p>${good.length ? good.join("<br>") : "没有特别完美也没关系，本周还在路上。"}</p></article>
        <article class="card"><h2 class="section-title">本周掉链子的</h2><p>${dropped.length ? dropped.map((x) => `· ${x}`).join("<br>") : "没有明显掉队项。"}</p></article>
        <article class="card"><h2 class="section-title">项目进度 vs Deadline</h2>${urgent.map(([key, p]) => `<p>${labels[key]}　${deadlinePill(p.deadline)}</p>`).join("")}</article>
        <article class="card"><h2 class="section-title">下周建议</h2><p>1. 优先推进 ${labels[urgent[0][0]]}<br>2. 把健身补回来，至少 2 次<br>3. 跨境电商每天 15 分钟也行</p></article>
      `);
    }

    function reviewModalHtml() {
      const options = ["wsj", "fitness", "cs50", "linearAlgebra", "crossBorder", "pchDrawing", "pchGame", "portfolio"];
      return `<div class="modal">
        <div class="modal-head">
          <div>
            <h1>今日 30 秒复盘</h1>
            <p class="subtitle">${formatDateCN()}</p>
          </div>
          <button class="close" data-action="close-review">×</button>
        </div>
        <div class="fields">
          <div class="field">
            <label>今天完成了什么？（可多选）</label>
            <div class="tag-grid">${options.map((key) => `<button class="tag ${reviewSelections.includes(key) ? "selected" : ""}" data-action="toggle-review-item" data-id="${key}">${labels[key]}</button>`).join("")}</div>
          </div>
          <div class="field"><label>今天最大障碍？</label><input data-temp="review-blocker" placeholder="一句话即可"></div>
          <div class="field"><label>明天最想做的一件事？</label><input data-temp="review-focus" placeholder="一句话即可"></div>
          <button class="btn primary" data-action="save-review">保存今天的复盘 →</button>
        </div>
      </div>`;
    }

    function openReview(auto = false) {
      if (auto && state.meta.reviewPopupDate === todayISO()) return;
      document.getElementById("reviewModal").innerHTML = reviewModalHtml();
      document.getElementById("reviewModal").classList.add("open");
      if (auto) {
        state.meta.reviewPopupDate = todayISO();
        saveNow(false);
      }
    }

    function closeReview() {
      document.getElementById("reviewModal").classList.remove("open");
    }

    function saveReview() {
      const blocker = document.querySelector("[data-temp='review-blocker']")?.value || "";
      const tomorrowFocus = document.querySelector("[data-temp='review-focus']")?.value || "";
      const entry = { date: todayISO(), completed: [...reviewSelections], blocker, tomorrowFocus };
      state.reviews.daily = state.reviews.daily.filter((x) => x.date !== todayISO());
      state.reviews.daily.unshift(entry);
      reviewSelections = [];
      closeReview();
      saveNow();
      showSaved("今天辛苦了 ☕");
    }

    function render() {
      document.getElementById("sidebar").innerHTML = navHtml();
      document.getElementById("drawerContent").innerHTML = navHtml();
      const route = routeName();
      const pages = {
        home: homePage,
        habits: habitsPage,
        wsj: wsjPage,
        fitness: fitnessPage,
        study: studyOverviewPage,
        cs50: () => studyPage("cs50"),
        linear: () => studyPage("linearAlgebra"),
        crossborder: () => studyPage("crossBorder"),
        projects: projectsPage,
        "pch-game": pchGamePage,
        weekly: weeklyPage
      };
      document.getElementById("app").innerHTML = (pages[route] || pages.home)();
    }

    document.addEventListener("click", (event) => {
      const routeBtn = event.target.closest("[data-route]");
      if (routeBtn) {
        go(routeBtn.dataset.route);
        document.getElementById("drawer").classList.remove("open");
        return;
      }

      const btn = event.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.dataset.action;

      if (action === "open-drawer") document.getElementById("drawer").classList.add("open");
      if (action === "open-review") openReview(false);
      if (action === "close-review") closeReview();
      if (action === "refresh") refreshRecommendations();
      if (action === "start-task") startTask(btn.dataset.id);
      if (action === "skip-task") skipTask(btn.dataset.id);
      if (action === "done-task") completeRecommendation(btn.dataset.id);
      if (action === "complete-habit") {
        completeHabit(btn.dataset.kind);
        saveNow();
        render();
      }
      if (action === "ai-placeholder") {
        setPath(btn.dataset.path, "先把感想拆成：主题句、一个例子、一个反思句。语法上注意时态一致，逻辑上可以补一句 why it matters。");
        saveNow();
        render();
      }
      if (action === "lecture-toggle") {
        const study = state.studies[btn.dataset.study];
        const idx = Number(btn.dataset.index);
        study.lecturesCompleted[idx] = !study.lecturesCompleted[idx];
        saveNow();
        render();
      }
      if (action === "cross-heart") {
        state.studies.crossBorder.conceptHearts = Number(btn.dataset.index) + 1;
        saveNow();
        render();
      }
      if (action === "record-study") {
        const input = document.querySelector("[data-temp='study-min']");
        const min = Number(input?.value || 0);
        if (min > 0) {
          state.studies[btn.dataset.study].totalMin += min;
          state.studies[btn.dataset.study].sessions.push({ date: todayISO(), durationMin: min });
          saveNow();
          render();
        }
      }
      if (action === "add-flower") {
        state.projects.pchGame.codingFlowers += 1;
        saveNow();
        render();
      }
      if (action === "toggle-review-item") {
        const id = btn.dataset.id;
        reviewSelections = reviewSelections.includes(id) ? reviewSelections.filter((x) => x !== id) : [...reviewSelections, id];
        document.getElementById("reviewModal").innerHTML = reviewModalHtml();
      }
      if (action === "save-review") saveReview();
    });

    document.getElementById("drawer").addEventListener("click", (event) => {
      if (event.target.id === "drawer") event.currentTarget.classList.remove("open");
    });

    document.addEventListener("input", (event) => {
      const input = event.target.closest("[data-path]");
      if (!input) return;
      const value = input.type === "number" ? Number(input.value) : input.value;
      setPath(input.dataset.path, value);
      scheduleSave();
    });

    window.addEventListener("hashchange", render);

    render();
    if (new Date().getHours() >= 20) setTimeout(() => openReview(true), 650);
