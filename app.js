(() => {
  const STORAGE_KEY = 'fittrack_state_v1';

  const MEAL_META = [
    { id: 'breakfast', title: '🌅 Завтрак' },
    { id: 'lunch', title: '☀️ Обед' },
    { id: 'dinner', title: '🌙 Ужин' },
    { id: 'snack', title: '🍎 Перекусы' }
  ];

  const DEFAULT_PRESETS = [
    { id: 'p1', name: 'Полезный ролл (завтрак)', kcal: 500, p: 40, f: 13, c: 52 },
    { id: 'p2', name: 'Куриная отбивная (150 г)', kcal: 315, p: 31, f: 15, c: 12 },
    { id: 'p3', name: 'Макароны / Булгур / Пшеница (200 г)', kcal: 270, p: 9, f: 2, c: 55 },
    { id: 'p4', name: 'Зернистый творог 5% (150 г)', kcal: 160, p: 18, f: 7.5, c: 5 },
    { id: 'p5', name: 'Греческий йогурт (150 г)', kcal: 110, p: 12, f: 3, c: 6 },
    { id: 'p6', name: 'Банан (1 шт)', kcal: 105, p: 1.3, f: 0.4, c: 27 },
    { id: 'p7', name: 'Яблоко / 2 мандарина / Киви', kcal: 80, p: 1, f: 0.3, c: 20 },
    { id: 'p8', name: 'Овсяное печенье (2 шт)', kcal: 230, p: 3, f: 8, c: 36 },
    { id: 'p9', name: 'Шефролл Ростикс (1 шт)', kcal: 510, p: 23, f: 21, c: 56 },
    { id: 'p10', name: 'Свежие овощи / салат (150 г)', kcal: 35, p: 1.5, f: 0.3, c: 7 }
  ];

  const WORKOUTS = {
    A: {
      name: 'Тренировка A (Фуллбади — Зал)',
      desc: 'Ноги, ширина спины, верх груди, средние дельты, пресс • ~60 мин',
      exercises: [
        { id: 'a1', name: 'Жим ногами под углом 45°', target: '4 × 8–10 • Отдых 2.5 мин', muscles: 'Квадрицепсы, ягодицы' },
        { id: 'a2', name: 'Тяга верхнего блока широким хватом', target: '4 × 8–12 • Отдых 2 мин', muscles: 'Широчайшие спины' },
        { id: 'a3', name: 'Жим от груди в блочном тренажёре (сиденье ниже)', target: '3 × 8–10 • Отдых 2 мин', muscles: 'Верх груди' },
        { id: 'a4', name: 'Сгибания ног в тренажёре (сидя/лёжа)', target: '3 × 10–12 • Отдых 1.5 мин', muscles: 'Задняя поверхность бедра' },
        { id: 'a5', name: 'Отведение плеча в сторону в блочном тренажёре', target: '3 × 12–15 • Отдых 1 мин', muscles: 'Средние дельты' },
        { id: 'a6', name: 'Скручивания на пресс в тренажёре', target: '3 × 12–15 • Отдых 1 мин', muscles: 'Пресс' }
      ]
    },
    B: {
      name: 'Тренировка B (Фуллбади — Зал)',
      desc: 'Задняя поверхность ног, середина груди, толщина спины, трицепс, кор • ~55–60 мин',
      exercises: [
        { id: 'b1', name: 'Сгибания ног в тренажёре лёжа', target: '4 × 10–12 • Отдых 2 мин', muscles: 'Задняя поверхность бедра' },
        { id: 'b2', name: 'Жим от груди в блочном тренажёре (середина)', target: '3 × 8–10 • Отдых 2 мин', muscles: 'Грудь' },
        { id: 'b3', name: 'Тяга горизонтального блока к поясу', target: '3 × 8–12 • Отдых 2 мин', muscles: 'Толщина спины' },
        { id: 'b4', name: 'Разгибания ног сидя в тренажёре', target: '3 × 12–15 • Отдых 1.5 мин', muscles: 'Квадрицепсы' },
        { id: 'b5', name: 'Разгибания рук на трицепс в тренажёре сидя', target: '3 × 10–12 • Отдых 1 мин', muscles: 'Трицепс' },
        { id: 'b6', name: 'Боковая планка на коврике', target: '3 × 35–45 сек на сторону • Отдых 1 мин', muscles: 'Косые, глубокий кор' }
      ]
    },
    C: {
      name: 'Тренировка C (Фуллбади — Зал)',
      desc: 'Ягодицы/ноги, спина, плечи, бицепс, икры, планка • ~60 мин',
      exercises: [
        { id: 'c1', name: 'Жим ногами под углом 45° (стопы выше и шире)', target: '3 × 10–12 • Отдых 2 мин', muscles: 'Ягодицы, бёдра' },
        { id: 'c2', name: 'Тяга верхнего блока обратным узким хватом', target: '3 × 8–12 • Отдых 2 мин', muscles: 'Широчайшие, бицепс' },
        { id: 'c3', name: 'Жим от плеч в блочном тренажёре', target: '3 × 8–10 • Отдых 2 мин', muscles: 'Плечи, трицепс' },
        { id: 'c4', name: 'Тяга горизонтального блока широким хватом к груди', target: '3 × 12–15 • Отдых 1 мин', muscles: 'Задние дельты, осанка' },
        { id: 'c5', name: 'Сгибания рук на бицепс в тренажёре сидя', target: '3 × 10–12 • Отдых 1 мин', muscles: 'Бицепс' },
        { id: 'c6', name: 'Подъёмы на носки на полу (без кроссовок)', target: '3 × 20–25 (или 12–15 на ногу) • Отдых 1 мин', muscles: 'Икры, стопы' },
        { id: 'c7', name: 'Классическая планка на коврике', target: '3 × 45–60 сек • Отдых 1 мин', muscles: 'Пресс, кор' }
      ]
    },
    holiday: {
      name: '🎄 Праздничная Фуллбади (фиолетовая резинка)',
      desc: 'Домашняя тренировка в гостях • 3 раза в неделю • ~40–45 мин',
      exercises: [
        { id: 'h1', name: 'Приседания с резинкой (или выпады)', target: '4 × 12–15 • Отдых 2 мин', muscles: 'Квадрицепсы, ягодицы' },
        { id: 'h2', name: 'Тяга резинки к поясу сидя на полу', target: '4 × 12–15 • Отдых 1.5 мин', muscles: 'Спина' },
        { id: 'h3', name: 'Отжимания с резинкой (или с паузой внизу)', target: '3 × 10–15 • Отдых 1.5 мин', muscles: 'Грудь, трицепс' },
        { id: 'h4', name: 'Румынская тяга с резинкой', target: '3 × 12–15 • Отдых 1.5 мин', muscles: 'Задняя поверхность бедра' },
        { id: 'h5', name: 'Тяга резинки к подбородку (протяжка)', target: '3 × 12–15 • Отдых 1 мин', muscles: 'Средние дельты' },
        { id: 'h6', name: 'Суперсет: Бицепс + Трицепс с резинкой', target: '3 × 12–15 • Отдых 1 мин', muscles: 'Руки' },
        { id: 'h7', name: 'Планка / Боковая планка (чередовать)', target: '3 × 40–60 сек • Отдых 1 мин', muscles: 'Пресс, кор' }
      ]
    }
  };

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function defaultState() {
    return {
      theme: 'dark',
      goals: {
        calories: 2350,
        protein: 140,
        fat: 70,
        carb: 285,
        steps: 10000,
        water: 2500
      },
      presets: DEFAULT_PRESETS,
      days: {},
      workoutLogs: {}, // { exId: { weight: '', reps: '', done: false } }
      workoutHistory: [],
      measurements: [
        { id: 'm0', date: todayStr(), weight: 70.0, waist: null }
      ]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        goals: { ...defaultState().goals, ...(parsed.goals || {}) }
      };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let currentDate = todayStr();
  let currentWorkoutKey = 'A';

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getDay(date) {
    if (!state.days[date]) {
      state.days[date] = {
        steps: 0,
        water: 0,
        meals: { breakfast: [], lunch: [], dinner: [], snack: [] }
      };
    }
    return state.days[date];
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2300);
  }

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  // ---------- THEME ----------
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.getElementById('themeToggle').textContent = state.theme === 'dark' ? '☀️' : '🌙';
  }

  // ---------- RENDER DIARY ----------
  function renderDiary() {
    const day = getDay(currentDate);
    const g = state.goals;

    let totalKcal = 0, totalP = 0, totalF = 0, totalC = 0;
    MEAL_META.forEach(m => {
      (day.meals[m.id] || []).forEach(item => {
        totalKcal += Number(item.kcal) || 0;
        totalP += Number(item.p) || 0;
        totalF += Number(item.f) || 0;
        totalC += Number(item.c) || 0;
      });
    });

    totalKcal = Math.round(totalKcal);
    totalP = round1(totalP);
    totalF = round1(totalF);
    totalC = round1(totalC);

    // Calorie Ring
    const rem = g.calories - totalKcal;
    const pct = Math.min(totalKcal / Math.max(g.calories, 1), 1);
    const circumference = 2 * Math.PI * 76;
    const ring = document.getElementById('calorieRingFill');
    ring.style.strokeDashoffset = circumference * (1 - pct);
    ring.classList.toggle('over', totalKcal > g.calories);

    document.getElementById('calorieStatusLabel').textContent = rem >= 0 ? 'Осталось' : 'Перебор';
    document.getElementById('caloriesRemaining').textContent = Math.abs(rem);
    document.getElementById('caloriesConsumed').textContent = totalKcal;
    document.getElementById('caloriesGoalDisplay').textContent = g.calories;

    // Macros
    updateBar('protein', totalP, g.protein);
    updateBar('fat', totalF, g.fat);
    updateBar('carb', totalC, g.carb);

    // Steps & Water
    const stepsPct = Math.round((day.steps / Math.max(g.steps, 1)) * 100);
    document.getElementById('stepsVal').textContent = day.steps.toLocaleString('ru-RU');
    document.getElementById('stepsGoalDisplay').textContent = g.steps.toLocaleString('ru-RU');
    document.getElementById('stepsPercent').textContent = `${stepsPct}%`;
    document.getElementById('stepsBar').style.width = `${Math.min(stepsPct, 100)}%`;

    const waterPct = Math.round((day.water / Math.max(g.water, 1)) * 100);
    document.getElementById('waterVal').textContent = day.water;
    document.getElementById('waterGoalDisplay').textContent = g.water;
    document.getElementById('waterPercent').textContent = `${waterPct}%`;
    document.getElementById('waterBar').style.width = `${Math.min(waterPct, 100)}%`;

    // Quick food chips
    const chipsWrap = document.getElementById('quickFoodChips');
    chipsWrap.innerHTML = '';
    state.presets.forEach(p => {
      const btn = document.createElement('button');
      btn.className = 'food-chip';
      btn.innerHTML = `
        <span class="food-chip-title">+ ${escapeHtml(p.name)}</span>
        <span class="food-chip-meta">${p.kcal} ккал • Б ${p.p} / Ж ${p.f} / У ${p.c}</span>
      `;
      btn.addEventListener('click', () => {
        const mealId = document.getElementById('quickMealSelect').value;
        addFoodEntry(mealId, { name: p.name, kcal: p.kcal, p: p.p, f: p.f, c: p.c });
      });
      chipsWrap.appendChild(btn);
    });

    // Meals
    const mealsWrap = document.getElementById('mealsContainer');
    mealsWrap.innerHTML = '';
    MEAL_META.forEach(m => {
      const items = day.meals[m.id] || [];
      const mealKcal = Math.round(items.reduce((s, x) => s + (Number(x.kcal) || 0), 0));
      const card = document.createElement('div');
      card.className = 'meal-card';

      let itemsHtml = '';
      if (items.length === 0) {
        itemsHtml = `<div class="empty-state">Пока пусто — добавь блюдо сверху</div>`;
      } else {
        itemsHtml = items.map((item, idx) => `
          <div class="meal-item">
            <div>
              <div class="meal-item-name">${escapeHtml(item.name)}</div>
              <div class="meal-item-macros">${Math.round(item.kcal)} ккал • Б ${round1(item.p)} / Ж ${round1(item.f)} / У ${round1(item.c)}</div>
            </div>
            <button class="delete-btn" data-meal="${m.id}" data-idx="${idx}" title="Удалить">✕</button>
          </div>
        `).join('');
      }

      card.innerHTML = `
        <div class="meal-card-header">
          <span class="meal-title">${m.title}</span>
          <span class="meal-kcal">${mealKcal} ккал</span>
        </div>
        <div class="meal-items">${itemsHtml}</div>
      `;

      card.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const mealKey = btn.dataset.meal;
          const idx = Number(btn.dataset.idx);
          day.meals[mealKey].splice(idx, 1);
          saveState();
          renderDiary();
          renderProgress();
        });
      });

      mealsWrap.appendChild(card);
    });
  }

  function updateBar(key, val, goal) {
    document.getElementById(`${key}Val`).textContent = val;
    document.getElementById(`${key}Goal`).textContent = goal;
    const bar = document.getElementById(`${key}Bar`);
    const pct = Math.min((val / Math.max(goal, 1)) * 100, 100);
    bar.style.width = `${pct}%`;
    bar.classList.toggle('over', val > goal * 1.12);
  }

  function addFoodEntry(mealId, item) {
    const day = getDay(currentDate);
    day.meals[mealId].push({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      ...item
    });
    saveState();
    renderDiary();
    renderProgress();
    showToast(`Добавлено: ${item.name}`);
  }

  // ---------- RENDER WORKOUTS ----------
  function renderWorkouts() {
    const w = WORKOUTS[currentWorkoutKey];
    document.getElementById('workoutMeta').innerHTML = `<strong>${w.name}</strong><br/>${w.desc}`;

    const list = document.getElementById('exerciseList');
    list.innerHTML = '';

    w.exercises.forEach((ex, i) => {
      const log = state.workoutLogs[ex.id] || { weight: '', reps: '', done: false };
      const card = document.createElement('div');
      card.className = `exercise-card ${log.done ? 'done' : ''}`;
      card.innerHTML = `
        <input type="checkbox" class="ex-check" ${log.done ? 'checked' : ''} />
        <div>
          <div class="ex-title">${i + 1}. ${escapeHtml(ex.name)}</div>
          <div class="ex-sub">${ex.target} • <em>${ex.muscles}</em></div>
        </div>
        <div class="ex-inputs">
          <input type="text" class="ex-input ex-weight" placeholder="Вес (кг)" value="${escapeHtml(log.weight)}" />
          <input type="text" class="ex-input ex-reps" placeholder="Повт." value="${escapeHtml(log.reps)}" />
        </div>
      `;

      const check = card.querySelector('.ex-check');
      const wInput = card.querySelector('.ex-weight');
      const rInput = card.querySelector('.ex-reps');

      const sync = () => {
        state.workoutLogs[ex.id] = {
          weight: wInput.value,
          reps: rInput.value,
          done: check.checked
        };
        card.classList.toggle('done', check.checked);
        saveState();
      };

      check.addEventListener('change', sync);
      wInput.addEventListener('input', sync);
      rInput.addEventListener('input', sync);

      list.appendChild(card);
    });

    // History
    const histEl = document.getElementById('workoutHistoryList');
    if (!state.workoutHistory.length) {
      histEl.innerHTML = `<div class="empty-state">Завершённых тренировок пока нет. Нажми «Завершить и сохранить» после зала!</div>`;
    } else {
      histEl.innerHTML = state.workoutHistory.slice(0, 15).map((h, idx) => `
        <div class="history-item">
          <div>
            <strong>${escapeHtml(h.name)}</strong>
            <div class="muted">${h.date} • Выполнено упражнений: ${h.completed}/${h.total}</div>
          </div>
          <button class="delete-btn" data-hidx="${idx}" title="Удалить">✕</button>
        </div>
      `).join('');
      histEl.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.workoutHistory.splice(Number(btn.dataset.hidx), 1);
          saveState();
          renderWorkouts();
        });
      });
    }
  }

  // ---------- RENDER PROGRESS ----------
  function renderProgress() {
    // 7-day averages
    const dates = [];
    const base = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(base);
      d.setDate(d.getDate() - i);
      const str = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      dates.push(str);
    }

    let daysLogged = 0, sumKcal = 0, sumP = 0, sumSteps = 0;
    dates.forEach(dStr => {
      const day = state.days[dStr];
      if (!day) return;
      let k = 0, p = 0;
      MEAL_META.forEach(m => (day.meals[m.id] || []).forEach(it => { k += Number(it.kcal) || 0; p += Number(it.p) || 0; }));
      if (k > 0 || day.steps > 0) {
        daysLogged++;
        sumKcal += k;
        sumP += p;
        sumSteps += day.steps || 0;
      }
    });

    const avgKcal = daysLogged ? Math.round(sumKcal / daysLogged) : 0;
    const avgP = daysLogged ? Math.round(sumP / daysLogged) : 0;
    const avgSteps = daysLogged ? Math.round(sumSteps / daysLogged) : 0;

    document.getElementById('weeklyStatsRow').innerHTML = `
      <div class="stat-tile">
        <div class="stat-tile-val">${avgKcal}</div>
        <div class="stat-tile-lbl">Ср. ккал (7 дн.)</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-val">${avgP} г</div>
        <div class="stat-tile-lbl">Ср. белок (7 дн.)</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-val">${avgSteps.toLocaleString('ru-RU')}</div>
        <div class="stat-tile-lbl">Ср. шагов (7 дн.)</div>
      </div>
    `;

    // Measurements list
    const sorted = [...state.measurements].sort((a, b) => b.date.localeCompare(a.date));
    const listEl = document.getElementById('measurementsList');
    if (!sorted.length) {
      listEl.innerHTML = `<div class="empty-state">Добавь первый замер веса и талии</div>`;
    } else {
      listEl.innerHTML = sorted.map(m => `
        <div class="history-item">
          <div>
            <strong>${m.weight} кг</strong> ${m.waist ? `• Талия: <strong>${m.waist} см</strong>` : ''}
            <div class="muted">${m.date}</div>
          </div>
          <button class="delete-btn" data-mid="${m.id}" title="Удалить">✕</button>
        </div>
      `).join('');
      listEl.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.measurements = state.measurements.filter(x => x.id !== btn.dataset.mid);
          saveState();
          renderProgress();
        });
      });
    }

    renderChart([...state.measurements].sort((a, b) => a.date.localeCompare(b.date)));
  }

  function renderChart(points) {
    const wrap = document.getElementById('progressChartContainer');
    if (points.length < 2) {
      wrap.innerHTML = `<div class="muted" style="text-align:center;">Добавь минимум 2 замера за разные даты, чтобы увидеть график динамики веса и талии 📈</div>`;
      return;
    }

    const W = 500, H = 200, padL = 36, padR = 20, padT = 18, padB = 28;
    const weights = points.map(p => Number(p.weight));
    const minW = Math.min(...weights) - 1;
    const maxW = Math.max(...weights) + 1;
    const rangeW = Math.max(maxW - minW, 1);

    const xAt = i => padL + (i / (points.length - 1)) * (W - padL - padR);
    const yW = v => padT + (1 - (v - minW) / rangeW) * (H - padT - padB);

    const pathW = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i).toFixed(1)} ${yW(p.weight).toFixed(1)}`).join(' ');
    const circlesW = points.map((p, i) => `
      <circle cx="${xAt(i).toFixed(1)}" cy="${yW(p.weight).toFixed(1)}" r="4.5" fill="#3b82f6" />
      <text x="${xAt(i).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="#94a3b8">${p.date.slice(5)}</text>
    `).join('');

    // Waist line (if >= 2 waist measurements)
    const waistPts = points.map((p, i) => ({ ...p, i })).filter(p => p.waist != null && p.waist !== '');
    let waistSvg = '';
    if (waistPts.length >= 2) {
      const ws = waistPts.map(p => Number(p.waist));
      const minWa = Math.min(...ws) - 1;
      const maxWa = Math.max(...ws) + 1;
      const rangeWa = Math.max(maxWa - minWa, 1);
      const yWa = v => padT + (1 - (v - minWa) / rangeWa) * (H - padT - padB);
      const pathWa = waistPts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${xAt(p.i).toFixed(1)} ${yWa(p.waist).toFixed(1)}`).join(' ');
      waistSvg = `<path d="${pathWa}" fill="none" stroke="#22c55e" stroke-width="2.5" stroke-dasharray="5 4" />` +
        waistPts.map(p => `<circle cx="${xAt(p.i).toFixed(1)}" cy="${yWa(p.waist).toFixed(1)}" r="4" fill="#22c55e" />`).join('');
    }

    wrap.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%; height:auto; max-height:220px;">
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="rgba(148,163,184,0.25)" />
        <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="rgba(148,163,184,0.25)" />
        <text x="4" y="${padT + 8}" font-size="10" fill="#94a3b8">${maxW.toFixed(1)}</text>
        <text x="4" y="${H - padB}" font-size="10" fill="#94a3b8">${minW.toFixed(1)}</text>
        <path d="${pathW}" fill="none" stroke="#3b82f6" stroke-width="3" stroke-linecap="round" />
        ${circlesW}
        ${waistSvg}
      </svg>
    `;
  }

  // ---------- RENDER SETTINGS ----------
  function renderSettings() {
    const g = state.goals;
    document.getElementById('goalCalories').value = g.calories;
    document.getElementById('goalProtein').value = g.protein;
    document.getElementById('goalFat').value = g.fat;
    document.getElementById('goalCarb').value = g.carb;
    document.getElementById('goalSteps').value = g.steps;
    document.getElementById('goalWater').value = g.water;

    const list = document.getElementById('presetFoodList');
    list.innerHTML = state.presets.map((p, idx) => `
      <div class="meal-item">
        <div>
          <div class="meal-item-name">${escapeHtml(p.name)}</div>
          <div class="meal-item-macros">${p.kcal} ккал • Б ${p.p} / Ж ${p.f} / У ${p.c}</div>
        </div>
        <button class="delete-btn" data-pidx="${idx}" title="Удалить из базы">✕</button>
      </div>
    `).join('');

    list.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.presets.splice(Number(btn.dataset.pidx), 1);
        saveState();
        renderSettings();
        renderDiary();
      });
    });
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ---------- EVENT LISTENERS ----------
  function initEvents() {
    // Tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
      });
    });

    // Date switcher
    const dateInput = document.getElementById('dateInput');
    dateInput.value = currentDate;
    dateInput.addEventListener('change', () => {
      if (dateInput.value) {
        currentDate = dateInput.value;
        renderDiary();
      }
    });

    const shiftDay = (delta) => {
      const d = new Date(currentDate + 'T12:00:00');
      d.setDate(d.getDate() + delta);
      currentDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      dateInput.value = currentDate;
      renderDiary();
    };

    document.getElementById('prevDayBtn').addEventListener('click', () => shiftDay(-1));
    document.getElementById('nextDayBtn').addEventListener('click', () => shiftDay(1));
    document.getElementById('todayBtn').addEventListener('click', () => {
      currentDate = todayStr();
      dateInput.value = currentDate;
      renderDiary();
    });

    // Theme
    document.getElementById('themeToggle').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    });

    // Steps & Water buttons
    document.querySelectorAll('[data-steps]').forEach(btn => {
      btn.addEventListener('click', () => {
        const day = getDay(currentDate);
        day.steps = Math.max(0, day.steps + Number(btn.dataset.steps));
        saveState();
        renderDiary();
        renderProgress();
      });
    });

    document.getElementById('stepsSetBtn').addEventListener('click', () => {
      const val = Number(document.getElementById('stepsManualInput').value);
      if (!isNaN(val) && val >= 0) {
        const day = getDay(currentDate);
        day.steps = Math.round(val);
        document.getElementById('stepsManualInput').value = '';
        saveState();
        renderDiary();
        renderProgress();
      }
    });

    document.querySelectorAll('[data-water]').forEach(btn => {
      btn.addEventListener('click', () => {
        const day = getDay(currentDate);
        day.water = Math.max(0, day.water + Number(btn.dataset.water));
        saveState();
        renderDiary();
      });
    });

    // Modal
    const modal = document.getElementById('addFoodModal');
    const openModal = () => {
      document.getElementById('modalMealSelect').value = document.getElementById('quickMealSelect').value;
      modal.classList.add('open');
      document.getElementById('modalFoodName').focus();
    };
    const closeModal = () => modal.classList.remove('open');

    document.getElementById('openAddModalBtn').addEventListener('click', openModal);
    document.getElementById('closeAddModalBtn').addEventListener('click', closeModal);
    document.getElementById('cancelModalBtn').addEventListener('click', closeModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

    document.getElementById('customFoodForm').addEventListener('submit', e => {
      e.preventDefault();
      const mult = Math.max(0.1, Number(document.getElementById('modalMultiplier').value) || 1);
      const baseName = document.getElementById('modalFoodName').value.trim();
      const name = mult === 1 ? baseName : `${baseName} (×${mult})`;
      const kcal = Math.round((Number(document.getElementById('modalKcal').value) || 0) * mult);
      const p = round1((Number(document.getElementById('modalP').value) || 0) * mult);
      const f = round1((Number(document.getElementById('modalF').value) || 0) * mult);
      const c = round1((Number(document.getElementById('modalC').value) || 0) * mult);
      const mealId = document.getElementById('modalMealSelect').value;

      addFoodEntry(mealId, { name, kcal, p, f, c });

      if (document.getElementById('modalSaveToDb').checked) {
        state.presets.push({
          id: 'p_' + Date.now().toString(36),
          name: baseName,
          kcal: Number(document.getElementById('modalKcal').value) || 0,
          p: Number(document.getElementById('modalP').value) || 0,
          f: Number(document.getElementById('modalF').value) || 0,
          c: Number(document.getElementById('modalC').value) || 0
        });
        saveState();
        renderSettings();
        renderDiary();
      }

      e.target.reset();
      document.getElementById('modalMultiplier').value = '1';
      closeModal();
    });

    // Workouts
    document.querySelectorAll('#workoutSelector .pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#workoutSelector .pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentWorkoutKey = btn.dataset.workout;
        renderWorkouts();
      });
    });

    document.getElementById('resetWorkoutChecksBtn').addEventListener('click', () => {
      WORKOUTS[currentWorkoutKey].exercises.forEach(ex => {
        if (state.workoutLogs[ex.id]) state.workoutLogs[ex.id].done = false;
      });
      saveState();
      renderWorkouts();
      showToast('Галочки сброшены');
    });

    document.getElementById('completeWorkoutBtn').addEventListener('click', () => {
      const w = WORKOUTS[currentWorkoutKey];
      const completed = w.exercises.filter(ex => state.workoutLogs[ex.id]?.done).length;
      state.workoutHistory.unshift({
        date: todayStr(),
        key: currentWorkoutKey,
        name: w.name,
        completed,
        total: w.exercises.length
      });
      // Reset checkmarks for next session while keeping weights/reps!
      w.exercises.forEach(ex => {
        if (state.workoutLogs[ex.id]) state.workoutLogs[ex.id].done = false;
      });
      saveState();
      renderWorkouts();
      showToast(`Тренировка сохранена! (${completed}/${w.exercises.length})`);
    });

    // Measurements
    document.getElementById('measDate').value = todayStr();
    document.getElementById('measurementForm').addEventListener('submit', e => {
      e.preventDefault();
      const date = document.getElementById('measDate').value;
      const weight = Number(document.getElementById('measWeight').value);
      const waistRaw = document.getElementById('measWaist').value;
      const waist = waistRaw ? Number(waistRaw) : null;
      state.measurements.push({ id: 'm_' + Date.now().toString(36), date, weight, waist });
      saveState();
      renderProgress();
      document.getElementById('measWeight').value = '';
      document.getElementById('measWaist').value = '';
      showToast('Замер сохранён!');
    });

    // Goals form
    document.getElementById('goalsForm').addEventListener('submit', e => {
      e.preventDefault();
      state.goals = {
        calories: Number(document.getElementById('goalCalories').value),
        protein: Number(document.getElementById('goalProtein').value),
        fat: Number(document.getElementById('goalFat').value),
        carb: Number(document.getElementById('goalCarb').value),
        steps: Number(document.getElementById('goalSteps').value),
        water: Number(document.getElementById('goalWater').value)
      };
      saveState();
      renderDiary();
      showToast('Цели обновлены!');
    });

    // Auto-calculator
    document.getElementById('runCalcBtn').addEventListener('click', () => {
      const age = Number(document.getElementById('calcAge').value) || 19;
      const height = Number(document.getElementById('calcHeight').value) || 176;
      const weight = Number(document.getElementById('calcWeight').value) || 70;
      const type = document.getElementById('calcGoalType').value;

      const bmr = 10 * weight + 6.25 * height - 5 * age + 5;
      const tdee = bmr * 1.52; // 3x gym + 10k steps
      const deltaMap = { recomp: -250, cut: -450, maintain: 0, bulk: 250 };
      const kcal = Math.round((tdee + (deltaMap[type] || 0)) / 10) * 10;
      const protein = Math.round(weight * 2);
      const fat = Math.round(weight * 1);
      const carb = Math.max(80, Math.round((kcal - protein * 4 - fat * 9) / 4));

      document.getElementById('goalCalories').value = kcal;
      document.getElementById('goalProtein').value = protein;
      document.getElementById('goalFat').value = fat;
      document.getElementById('goalCarb').value = carb;
      showToast(`Рассчитано: ${kcal} ккал (нажми «Сохранить цели»)`);
    });

    // Preset DB add
    document.getElementById('addPresetForm').addEventListener('submit', e => {
      e.preventDefault();
      state.presets.push({
        id: 'p_' + Date.now().toString(36),
        name: document.getElementById('presetName').value.trim(),
        kcal: Number(document.getElementById('presetKcal').value) || 0,
        p: Number(document.getElementById('presetP').value) || 0,
        f: Number(document.getElementById('presetF').value) || 0,
        c: Number(document.getElementById('presetC').value) || 0
      });
      saveState();
      e.target.reset();
      renderSettings();
      renderDiary();
      showToast('Блюдо добавлено в базу!');
    });

    // Export / Import
    document.getElementById('exportDataBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `fittrack-backup-${todayStr()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Резервная копия скачана');
    });

    document.getElementById('importDataInput').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (parsed && parsed.goals && parsed.days) {
            state = { ...defaultState(), ...parsed };
            saveState();
            applyTheme();
            renderDiary();
            renderWorkouts();
            renderProgress();
            renderSettings();
            showToast('Данные успешно загружены!');
          } else {
            showToast('Неверный формат файла');
          }
        } catch {
          showToast('Ошибка чтения JSON');
        }
      };
      reader.readAsText(file);
    });
  }

  // ---------- BOOT ----------
  applyTheme();
  initEvents();
  renderDiary();
  renderWorkouts();
  renderProgress();
  renderSettings();
})();
