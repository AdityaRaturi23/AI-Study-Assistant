window.StudyMate = window.StudyMate || {};

/**
 * StudyMate AI — Standalone Browser Application (`file://` compatible).
 * Connects UI views (Dashboard, Mathematics, Physics, German A1–A2, Smart Practice,
 * AI Tutor, My Progress, Settings) directly to IndexedDB and the Gemini Fetch API client.
 */
(function () {
  const { storage, ai, engine, ui } = window.StudyMate;
  const { escapeHtml, renderMath, showToast, statusBadgeClass, speakGerman, ICONS, renderWeeklyActivityChart, renderSubjectComparisonChart, mountPhysicsVisual } = ui;

  const state = {
    user: null,
    currentSubjectSlug: null,
    currentTopicSlug: null,
    currentContextLabel: 'General Study Context'
  };

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Dashboard', subtitle: 'Overview & personalized insights', icon: ICONS.dashboard },
    { id: 'mathematics', label: 'Mathematics', subtitle: 'Algebra, Trigonometry, Calculus & Geometry', icon: ICONS.mathematics },
    { id: 'physics', label: 'Physics', subtitle: 'Mechanics, Waves, Thermodynamics, E&M & Optics', icon: ICONS.physics },
    { id: 'german', label: 'German', subtitle: 'CEFR A1–A2 Vocabulary, Grammar & Conversation', icon: ICONS.german },
    { id: 'practice', label: 'Smart Practice', subtitle: 'Adaptive practice targeting weak areas', icon: ICONS.practice },
    { id: 'tutor', label: 'AI Tutor', subtitle: 'Step-by-step study assistant', icon: ICONS.tutor },
    { id: 'progress', label: 'My Progress', subtitle: 'Analytics, topic mastery & mistake history', icon: ICONS.progress },
    { id: 'settings', label: 'Settings', subtitle: 'Profile, daily goals & Gemini test config', icon: ICONS.settings }
  ];

  const QUICK_PROMPTS = [
    'Explain this concept',
    'Give me an example',
    'Make this easier to understand',
    'Generate practice questions',
    'Give me a hint',
    'Explain my previous mistake',
    'Test my understanding'
  ];

  const tutorSessionHistory = [];
  let timerInterval = null;
  let elapsedSeconds = 0;
  let unsyncedSeconds = 0;

  function updateAiStatusPill() {
    const pill = document.getElementById('ai-status-pill');
    if (!pill) return;
    const configured = ai.isConfigured();
    const online = ai.isOnline();
    if (configured && online) {
      pill.innerHTML = '<span class="status-dot"></span><span>Gemini Tutor Ready</span>';
    } else if (!online) {
      pill.innerHTML = '<span class="status-dot offline"></span><span>Offline Mode (Local DB)</span>';
    } else {
      pill.innerHTML = '<span class="status-dot offline"></span><span>AI Key Needed (Settings)</span>';
    }
  }

  function updateUserHeader(user) {
    const nameEl = document.getElementById('user-display-name');
    const avatarEl = document.getElementById('user-avatar');
    if (nameEl) nameEl.textContent = user.name || 'Student';
    if (avatarEl) avatarEl.textContent = (user.name || 'S').charAt(0).toUpperCase();
  }

  function setContext(subjectSlug, topicSlug, label) {
    state.currentSubjectSlug = subjectSlug;
    state.currentTopicSlug = topicSlug;
    state.currentContextLabel = label || 'General Study Context';
  }

  // ==================== STUDY TIMER ====================
  async function flushStudyTime() {
    if (unsyncedSeconds < 10 || !state.user) return;
    const sec = unsyncedSeconds;
    unsyncedSeconds = 0;
    try {
      await engine.logStudySession(state.user.id, state.currentSubjectSlug || 'mathematics', state.currentTopicSlug, sec);
    } catch (_) {
      unsyncedSeconds += sec;
    }
  }

  function startStudyTimer() {
    stopStudyTimer();
    const display = document.getElementById('session-timer-display');
    timerInterval = setInterval(() => {
      if (document.hidden) return;
      elapsedSeconds += 1;
      unsyncedSeconds += 1;
      if (display) {
        display.textContent = `${String(Math.floor(elapsedSeconds / 60)).padStart(2, '0')}:${String(elapsedSeconds % 60).padStart(2, '0')}`;
      }
      if (unsyncedSeconds >= 30) {
        flushStudyTime();
      }
    }, 1000);
  }

  function stopStudyTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  // ==================== NAVIGATION ====================
  function renderSidebar() {
    const navEl = document.getElementById('sidebar-nav');
    if (!navEl) return;
    navEl.innerHTML = NAV_ITEMS.map((item) => `
      <button type="button" class="nav-item" data-route="${item.id}">
        ${item.icon}
        <span>${item.label}</span>
      </button>
    `).join('');

    navEl.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigate(btn.dataset.route);
        closeMobileSidebar();
      });
    });
  }

  function openMobileSidebar() {
    document.getElementById('sidebar')?.classList.add('open');
    document.getElementById('sidebar-backdrop')?.classList.remove('hidden');
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('sidebar-backdrop')?.classList.add('hidden');
  }

  function navigate(routeId, params = {}) {
    const valid = NAV_ITEMS.find((n) => n.id === routeId) || NAV_ITEMS[0];
    localStorage.setItem(storage.PREF_KEYS.LAST_ROUTE, valid.id);

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.route === valid.id);
    });

    const titleEl = document.getElementById('topbar-title');
    const subEl = document.getElementById('topbar-subtitle');
    if (titleEl) titleEl.textContent = valid.label;
    if (subEl) subEl.textContent = valid.subtitle;

    if (['mathematics', 'physics', 'german'].includes(valid.id)) {
      setContext(valid.id, params.topicSlug || null, valid.label);
    }

    updateAiStatusPill();
    const mainEl = document.getElementById('main-content');
    const handlers = {
      dashboard: renderDashboard,
      mathematics: renderMathematics,
      physics: renderPhysics,
      german: renderGerman,
      practice: renderPractice,
      tutor: renderTutorPage,
      progress: renderAnalytics,
      settings: renderSettings
    };
    if (mainEl && handlers[valid.id]) {
      handlers[valid.id](mainEl, params);
    }
  }

  // ==================== QUESTION RUNNER ====================
  function renderQuestionRunner(container, questions, options = {}) {
    if (!questions || questions.length === 0) {
      container.innerHTML = '<div class="empty-state">No questions available for this filter yet.</div>';
      return;
    }
    container.innerHTML = '';

    questions.forEach((q, idx) => {
      const card = document.createElement('div');
      card.className = 'question-card';
      const qStart = Date.now();
      let selectedMcq = '';
      let submitted = false;
      const clientSubmissionId = `${Date.now()}-${q.id}-${Math.random().toString(36).slice(2, 8)}`;

      card.innerHTML = `
        <div class="question-meta">
          <span class="badge">Question ${idx + 1} · ${escapeHtml(q.difficulty)}</span>
          <div style="display:flex;gap:6px;align-items:center;">
            ${q.source === 'gemini' ? '<span class="badge badge-sage">AI Generated</span>' : ''}
            <button type="button" class="btn btn-soft btn-sm hint-btn">Hint</button>
          </div>
        </div>
        <div class="question-stem">${escapeHtml(q.question_text)}</div>
        <div class="hint-box hidden" style="padding:10px 12px;background:#FAF8F4;border-radius:8px;border:1px solid #E7E4DD;font-size:0.86rem;"></div>
        <div class="answer-area"></div>
        ${options.allowWorkingSteps !== false ? `
          <div class="field">
            <label style="font-size:0.8rem;color:#777777;">Optional working steps (helps diagnose your exact mistake if incorrect)</label>
            <textarea class="working-input" rows="2" placeholder="Show your steps or reasoning..."></textarea>
          </div>
        ` : ''}
        <div><button type="button" class="btn btn-primary submit-btn">Check Answer</button></div>
        <div class="feedback-area hidden"></div>
      `;

      const answerArea = card.querySelector('.answer-area');
      const hintBox = card.querySelector('.hint-box');
      const hintBtn = card.querySelector('.hint-btn');
      const submitBtn = card.querySelector('.submit-btn');
      const feedbackArea = card.querySelector('.feedback-area');
      const workingInput = card.querySelector('.working-input');

      if (q.question_type === 'mcq' && Array.isArray(q.options)) {
        const grid = document.createElement('div');
        grid.className = 'mcq-options';
        q.options.forEach((opt) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'mcq-option';
          btn.textContent = opt;
          btn.addEventListener('click', () => {
            if (submitted) return;
            selectedMcq = opt;
            grid.querySelectorAll('.mcq-option').forEach((b) => b.classList.remove('selected'));
            btn.classList.add('selected');
          });
          grid.appendChild(btn);
        });
        answerArea.appendChild(grid);
      } else {
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'text-answer-input';
        input.placeholder = q.question_type === 'numerical' ? 'Enter numerical answer (e.g. 5 or -24)...' : 'Enter your answer...';
        answerArea.appendChild(input);
      }

      hintBtn.addEventListener('click', () => {
        hintBox.textContent = q.hint || 'Break the problem down step by step.';
        hintBox.classList.remove('hidden');
        renderMath(hintBox);
      });

      submitBtn.addEventListener('click', async () => {
        if (submitted) return;
        const textInput = card.querySelector('.text-answer-input');
        const submittedAnswer = q.question_type === 'mcq' ? selectedMcq : (textInput ? textInput.value.trim() : '');
        const workingSteps = workingInput ? workingInput.value.trim() : '';

        if (!submittedAnswer && !workingSteps) {
          showToast('Please choose or type an answer first.');
          return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Checking...';
        const timeTaken = Math.max(1, Math.round((Date.now() - qStart) / 1000));

        try {
          const result = await engine.evaluateAndRecordAttempt({
            userId: state.user.id,
            question: q,
            submittedAnswer,
            workingSteps,
            timeTaken,
            clientSubmissionId
          });

          submitted = true;
          submitBtn.textContent = result.isCorrect ? 'Correct' : 'Recorded';

          const ma = result.mistakeAnalysis;
          feedbackArea.className = `feedback-panel ${result.isCorrect ? 'correct' : 'incorrect'}`;
          feedbackArea.classList.remove('hidden');

          if (result.isCorrect) {
            feedbackArea.innerHTML = `
              <strong>Correct!</strong>
              <p style="margin-top:4px;">${escapeHtml(result.explanation || 'Well done!')}</p>
              <p class="muted" style="font-size:0.8rem;margin-top:6px;">Topic accuracy: ${Math.round(result.topicProgress.accuracy)}% · Adaptive level: ${escapeHtml(result.topicProgress.currentDifficulty)}</p>`;
          } else {
            feedbackArea.innerHTML = `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <strong>Not quite — Correct Answer: ${escapeHtml(result.correctAnswer)}</strong>
                ${ma ? `<span class="badge badge-danger">${escapeHtml(ma.mistakeCategory)}</span>` : ''}
              </div>
              ${ma ? `
                <p style="margin-top:6px;"><strong>Diagnosis:</strong> ${escapeHtml(ma.explanation)}</p>
                <p style="margin-top:4px;"><strong>Recommended Next Step:</strong> ${escapeHtml(ma.recommendedAction)}</p>
              ` : ''}
              ${result.explanation ? `<p style="margin-top:6px;" class="muted"><strong>Solution:</strong> ${escapeHtml(result.explanation)}</p>` : ''}
              <p class="muted" style="font-size:0.8rem;margin-top:6px;">Topic accuracy: ${Math.round(result.topicProgress.accuracy)}%</p>`;
          }
          renderMath(feedbackArea);
        } catch (err) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Check Answer';
          showToast(err.message);
        }
      });

      container.appendChild(card);
    });

    renderMath(container);
  }

  // ==================== DASHBOARD ====================
  function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  }

  async function renderDashboard(container, forceRefresh = false) {
    container.innerHTML = '<div class="card"><p class="muted">Loading your study dashboard from IndexedDB...</p></div>';
    try {
      const profile = await engine.buildStudentLearningProfile(state.user.id);
      const insights = await engine.getPersonalizedInsights(state.user.id, Boolean(forceRefresh));
      const { user, streak, today, subjectStats, lastStudied } = profile;
      const goalPct = today.goal > 0 ? Math.min(100, Math.round((today.solved / today.goal) * 100)) : 0;

      container.innerHTML = `
        <div class="dashboard-grid">
          <section class="welcome-banner">
            <div>
              <h1 class="welcome-title">${getGreeting()}, ${escapeHtml(user.name)}</h1>
              <p class="welcome-message">${escapeHtml(insights.motivationalMessage || '')}</p>
            </div>
            <div class="streak-box">
              <div class="streak-icon">${ICONS.flame}</div>
              <div>
                <div class="streak-value">${streak} ${streak === 1 ? 'Day' : 'Days'}</div>
                <div class="streak-label">Learning Streak</div>
              </div>
            </div>
          </section>

          <section class="subject-cards-grid">
            ${subjectStats.map((s) => `
              <div class="card subject-card">
                <div class="subject-card-top">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <span class="subject-icon-wrap">${ICONS[s.slug] || ICONS.dashboard}</span>
                    <div>
                      <h3 style="font-size:1rem;font-weight:600;">${escapeHtml(s.subject_name)}</h3>
                      <span class="muted" style="font-size:0.78rem;">${escapeHtml(s.proficiency)}</span>
                    </div>
                  </div>
                  <span class="badge badge-sage">${s.progress_percent}%</span>
                </div>
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:5px;">
                    <span class="muted">Curriculum coverage</span>
                    <span>${s.studied_topics} / ${s.total_topics} topics</span>
                  </div>
                  <div class="progress-track"><div class="progress-fill ${s.slug === 'physics' ? 'sand' : ''}" style="width:${s.progress_percent}%"></div></div>
                </div>
                <div class="subject-meta-row">
                  <div class="meta-stat"><div class="meta-stat-value">${s.completed_lessons}</div><div class="meta-stat-label">Lessons completed</div></div>
                  <div class="meta-stat"><div class="meta-stat-value">${s.exercises_completed}</div><div class="meta-stat-label">Exercises done</div></div>
                </div>
                <button type="button" class="btn btn-secondary btn-full continue-subject-btn" data-subject="${escapeHtml(s.slug)}">Continue Learning</button>
              </div>
            `).join('')}
          </section>

          <section class="dashboard-lower-grid">
            <div class="card">
              <div class="card-header">
                <h3 class="card-title">Daily Learning Overview</h3>
                <span class="badge">${today.solved} / ${today.goal} goal</span>
              </div>
              <div class="daily-metrics-grid">
                <div class="daily-metric"><div class="daily-metric-num">${today.solved}</div><div class="daily-metric-label">Questions solved today</div></div>
                <div class="daily-metric"><div class="daily-metric-num">${today.correct}</div><div class="daily-metric-label">Correct answers</div></div>
                <div class="daily-metric"><div class="daily-metric-num">${today.incorrect}</div><div class="daily-metric-label">Incorrect answers</div></div>
                <div class="daily-metric"><div class="daily-metric-num">${today.studyMinutes} min</div><div class="daily-metric-label">Study time today</div></div>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:6px;">
                <span class="muted">Daily learning goal</span><strong>${goalPct}%</strong>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${goalPct}%"></div></div>
            </div>

            <div class="card">
              <div class="card-header">
                <h3 class="card-title">Your Learning Insights</h3>
                <button type="button" id="refresh-insights-btn" class="btn btn-soft btn-sm">Refresh Insights</button>
              </div>
              <div class="insights-list">
                ${(insights.insights || []).map((ins) => `
                  <div class="insight-item ${escapeHtml(ins.priority)}">
                    <div class="insight-item-header">
                      <span class="insight-item-title">${escapeHtml(ins.title)}</span>
                      <span class="badge">${escapeHtml(ins.subject)}</span>
                    </div>
                    <p class="insight-item-body">${escapeHtml(ins.message)}</p>
                  </div>
                `).join('')}
              </div>
              ${Array.isArray(insights.nextSteps) && insights.nextSteps.length > 0 ? `
                <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:8px;">
                  ${insights.nextSteps.map((step) => `
                    <button type="button" class="btn btn-soft btn-sm insight-step-btn"
                      data-subject="${escapeHtml(step.subjectSlug)}"
                      data-topic="${escapeHtml(step.topicSlug || '')}">
                      ${escapeHtml(step.action)} →
                    </button>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          </section>

          <section class="card resume-card">
            <div>
              <span class="badge" style="margin-bottom:6px;">Continue Learning</span>
              ${lastStudied ? `
                <h3 style="font-size:1.05rem;">${escapeHtml(lastStudied.subject_name)} — ${escapeHtml(lastStudied.topic_name)}</h3>
                <p class="muted" style="font-size:0.86rem;">Chapter: ${escapeHtml(lastStudied.chapter)} · Current Accuracy: ${Math.round(lastStudied.accuracy)}%</p>
              ` : `
                <h3 style="font-size:1.05rem;">Begin with Smart Practice or pick a subject</h3>
                <p class="muted" style="font-size:0.86rem;">Your most recently studied topic will appear here for one-click resume.</p>
              `}
            </div>
            <button type="button" id="resume-learning-btn" class="btn btn-primary">${lastStudied ? 'Resume Topic' : 'Launch Smart Practice'}</button>
          </section>
        </div>`;

      container.querySelectorAll('.continue-subject-btn').forEach((b) => b.addEventListener('click', () => navigate(b.dataset.subject)));
      container.querySelectorAll('.insight-step-btn').forEach((b) => b.addEventListener('click', () => navigate(b.dataset.subject || 'practice', b.dataset.topic ? { topicSlug: b.dataset.topic } : {})));
      container.querySelector('#refresh-insights-btn')?.addEventListener('click', () => {
        showToast('Refreshing learning insights...');
        renderDashboard(container, true);
      });
      container.querySelector('#resume-learning-btn')?.addEventListener('click', () => {
        if (lastStudied) navigate(lastStudied.subject_slug, { topicSlug: lastStudied.topic_slug });
        else navigate('practice');
      });
    } catch (err) {
      container.innerHTML = `<div class="card"><p class="form-error">${escapeHtml(err.message)}</p></div>`;
    }
  }

  // ==================== MATHEMATICS ====================
  async function renderMathematics(container, params = {}) {
    const profile = await engine.buildStudentLearningProfile(state.user.id);
    const mathTopics = profile.topicBreakdown.filter((t) => t.subject_slug === 'mathematics');
    const activeSlug = params.topicSlug || mathTopics[0].topic_slug;
    const chapters = {};
    mathTopics.forEach((t) => {
      if (!chapters[t.chapter]) chapters[t.chapter] = [];
      chapters[t.chapter].push(t);
    });

    container.innerHTML = `
      <div class="subject-workspace">
        <aside class="card topic-sidebar-card">
          <div class="card-header" style="margin-bottom:10px;"><h3 class="card-title">Math Chapters</h3></div>
          ${Object.entries(chapters).map(([chapter, topics]) => `
            <div class="chapter-group">
              <div class="chapter-heading">${escapeHtml(chapter)}</div>
              ${topics.map((t) => `
                <button type="button" class="topic-list-btn ${t.topic_slug === activeSlug ? 'active' : ''}" data-topic="${escapeHtml(t.topic_slug)}">
                  <span>${escapeHtml(t.topic_name)}</span>
                  <span class="topic-accuracy-mini">${t.questions_attempted > 0 ? `${Math.round(t.accuracy)}%` : escapeHtml(t.current_difficulty)}</span>
                </button>
              `).join('')}
            </div>
          `).join('')}
        </aside>
        <section id="math-topic-panel" class="card topic-main-card"></section>
      </div>`;

    container.querySelectorAll('.topic-list-btn').forEach((b) => {
      b.addEventListener('click', () => renderMathematics(container, { topicSlug: b.dataset.topic, tab: 'concept' }));
    });

    const panel = container.querySelector('#math-topic-panel');
    const topicMeta = engine.findTopicMeta('mathematics', activeSlug);
    const topicProg = mathTopics.find((t) => t.topic_slug === activeSlug);
    const questions = await engine.getTopicQuestions(topicMeta);
    setContext('mathematics', activeSlug, `Mathematics · ${topicMeta.topic_name}`);

    let currentTab = params.tab || 'concept';
    let diffFilter = 'All';

    function draw() {
      panel.innerHTML = `
        <div class="card-header" style="margin-bottom:0;flex-wrap:wrap;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
              <span class="badge">${escapeHtml(topicMeta.chapter)}</span>
              <span class="badge ${statusBadgeClass(topicProg.status)}">${escapeHtml(topicProg.status)}</span>
              ${topicProg.questions_attempted > 0 ? `<span class="badge">Accuracy: ${Math.round(topicProg.accuracy)}%</span>` : ''}
            </div>
            <h2 style="font-size:1.3rem;font-weight:600;">${escapeHtml(topicMeta.topic_name)}</h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="math-complete-btn" class="btn btn-soft btn-sm">${topicProg.lessons_completed > 0 ? 'Lesson Completed' : 'Mark Lesson Complete'}</button>
            <button type="button" id="math-ask-ai-btn" class="btn btn-accent btn-sm">Ask AI Tutor</button>
          </div>
        </div>
        <div class="subtabs">
          <button type="button" class="subtab-btn ${currentTab === 'concept' ? 'active' : ''}" data-tab="concept">Concept & Formulas</button>
          <button type="button" class="subtab-btn ${currentTab === 'examples' ? 'active' : ''}" data-tab="examples">Solved Examples</button>
          <button type="button" class="subtab-btn ${currentTab === 'practice' ? 'active' : ''}" data-tab="practice">Practice & Mini Quiz</button>
          <button type="button" class="subtab-btn ${currentTab === 'revision' ? 'active' : ''}" data-tab="revision">Topic Revision</button>
        </div>
        <div id="math-tab-body"></div>`;

      panel.querySelectorAll('.subtab-btn').forEach((b) => b.addEventListener('click', () => { currentTab = b.dataset.tab; draw(); }));
      panel.querySelector('#math-ask-ai-btn').addEventListener('click', () => tutorDrawer.open('mathematics', activeSlug, `Mathematics · ${topicMeta.topic_name}`));
      panel.querySelector('#math-complete-btn').addEventListener('click', async () => {
        await engine.markLessonComplete(state.user.id, 'mathematics', activeSlug);
        topicProg.lessons_completed = 1;
        showToast('Lesson marked complete!');
        draw();
      });

      const body = panel.querySelector('#math-tab-body');
      if (currentTab === 'concept') {
        body.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:16px;">
            <p>${escapeHtml(topicMeta.explanation || topicMeta.summary)}</p>
            <div>
              <h4 style="margin-bottom:10px;font-size:0.95rem;">Important Formulas</h4>
              <ul class="formula-list">${(topicMeta.formulas || []).map((f) => `<li class="formula-item">${escapeHtml(f)}</li>`).join('')}</ul>
            </div>
            <div style="padding:14px;background:#FAF8F4;border:1px solid #E7E4DD;border-radius:10px;">
              <strong style="font-size:0.9rem;">Ask Gemini for a tailored explanation</strong>
              <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">
                <input type="text" id="math-quick-explain-in" placeholder="e.g. Explain why we use the discriminant here..." style="flex:1;min-width:220px;">
                <button type="button" id="math-quick-explain-btn" class="btn btn-primary btn-sm">Ask Gemini</button>
              </div>
              <div id="math-quick-explain-out" class="hidden" style="margin-top:10px;white-space:pre-wrap;font-size:0.9rem;"></div>
            </div>
          </div>`;
        body.querySelector('#math-quick-explain-btn').addEventListener('click', async (e) => {
          const btn = e.currentTarget;
          const qText = body.querySelector('#math-quick-explain-in').value.trim() || `Explain ${topicMeta.topic_name} from the beginning with a simple example.`;
          const out = body.querySelector('#math-quick-explain-out');
          btn.disabled = true; btn.textContent = 'Thinking...';
          try {
            const ctx = await engine.getTopicLearningContext(state.user.id, 'mathematics', activeSlug);
            const res = await ai.explainConcept('Mathematics', topicMeta.topic_name, qText, ctx);
            out.textContent = res.explanation;
            out.classList.remove('hidden');
            renderMath(out);
          } catch (err) { showToast(err.message); }
          finally { btn.disabled = false; btn.textContent = 'Ask Gemini'; }
        });
      } else if (currentTab === 'examples') {
        body.innerHTML = (topicMeta.examples || []).map((ex) => `
          <div class="example-box" style="margin-bottom:12px;">
            <strong>${escapeHtml(ex.title)}</strong>
            <p style="margin-top:6px;">${escapeHtml(ex.problem)}</p>
            <ol class="example-steps">${(ex.steps || []).map((st) => `<li>${escapeHtml(st)}</li>`).join('')}</ol>
            <p><strong>Final Answer:</strong> ${escapeHtml(ex.answer)}</p>
          </div>`).join('') || '<div class="empty-state">No solved examples for this topic yet.</div>';
      } else if (currentTab === 'practice') {
        const filtered = diffFilter === 'All' ? questions : questions.filter((q) => q.difficulty === diffFilter);
        body.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
            <div style="display:flex;gap:6px;">
              ${['All', 'Easy', 'Medium', 'Hard'].map((d) => `<button type="button" class="btn btn-sm ${diffFilter === d ? 'btn-primary' : 'btn-soft'} math-diff-btn" data-diff="${d}">${d}</button>`).join('')}
            </div>
            <button type="button" id="math-gen-ai-btn" class="btn btn-accent btn-sm">Generate AI Practice Set</button>
          </div>
          <div id="math-questions-host" style="display:flex;flex-direction:column;gap:14px;"></div>`;
        body.querySelectorAll('.math-diff-btn').forEach((b) => b.addEventListener('click', () => { diffFilter = b.dataset.diff; draw(); }));
        const qHost = body.querySelector('#math-questions-host');
        renderQuestionRunner(qHost, filtered);
        body.querySelector('#math-gen-ai-btn').addEventListener('click', async (e) => {
          const btn = e.currentTarget;
          btn.disabled = true; btn.textContent = 'Generating...';
          try {
            const res = await engine.preparePracticeSession({
              userId: state.user.id,
              mode: 'standard',
              subjectSlug: 'mathematics',
              topicSlug: activeSlug,
              difficulty: diffFilter === 'All' ? topicProg.current_difficulty : diffFilter,
              count: 3,
              preferAi: true
            });
            renderQuestionRunner(qHost, res.questions);
            showToast(res.aiGeneratedUsed ? 'Generated fresh AI questions & saved offline!' : 'Loaded local questions (AI offline or unconfigured).');
          } catch (err) { showToast(err.message); }
          finally { btn.disabled = false; btn.textContent = 'Generate AI Practice Set'; }
        });
      } else if (currentTab === 'revision') {
        body.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="example-box">
              <strong>Key Revision Checklist</strong>
              <ul style="margin:8px 0 0;padding-left:20px;">
                ${(topicMeta.revisionChecklist || ['Review formulas and practise two questions at your current level.']).map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
              </ul>
            </div>
            <div>
              <button type="button" id="math-ai-revision-btn" class="btn btn-primary btn-sm">Generate AI Revision Plan</button>
              <div id="math-ai-revision-out" style="margin-top:12px;"></div>
            </div>
          </div>`;
        body.querySelector('#math-ai-revision-btn').addEventListener('click', async (e) => {
          const btn = e.currentTarget, out = body.querySelector('#math-ai-revision-out');
          btn.disabled = true; btn.textContent = 'Building plan...';
          try {
            const p = await engine.buildStudentLearningProfile(state.user.id);
            const weak = p.weakTopics.filter((t) => t.subject_slug === 'mathematics').slice(0, 4).map((t) => ({ subject: t.subject_name, topic: t.topic_name, accuracy: Math.round(t.accuracy) }));
            const targets = weak.length ? weak : [{ subject: 'Mathematics', topic: topicMeta.topic_name, accuracy: topicProg.accuracy }];
            const mistakes = p.recurringMistakes.filter((m) => m.subject_name === 'Mathematics').slice(0, 5);
            let plan;
            try { plan = await ai.generateTopicRevision(targets, mistakes); }
            catch (_) {
              plan = {
                summary: 'Offline revision guide based on your stored topic progress.',
                revisionModules: targets.map((t) => ({ topic: t.topic, keyRule: `Review formulas and worked examples in ${t.topic}.`, commonPitfall: 'Skipping sign or step verification.', miniExercise: `Attempt 2 Easy questions in ${t.topic}.`, miniAnswer: 'Check against the topic solution guide.' }))
              };
            }
            out.innerHTML = `<p style="margin-bottom:10px;">${escapeHtml(plan.summary)}</p>` + (plan.revisionModules || []).map((m) => `
              <div class="example-box" style="margin-bottom:10px;">
                <strong>${escapeHtml(m.topic)}</strong>
                <p style="margin-top:4px;"><strong>Rule:</strong> ${escapeHtml(m.keyRule)}</p>
                <p style="margin-top:4px;"><strong>Watch out:</strong> ${escapeHtml(m.commonPitfall)}</p>
                <p style="margin-top:4px;"><strong>Quick Check:</strong> ${escapeHtml(m.miniExercise)} <span class="muted">(${escapeHtml(m.miniAnswer)})</span></p>
              </div>`).join('');
            renderMath(out);
          } finally { btn.disabled = false; btn.textContent = 'Generate AI Revision Plan'; }
        });
      }
      renderMath(panel);
    }
    draw();
  }

  // ==================== PHYSICS ====================
  async function renderPhysics(container, params = {}) {
    const profile = await engine.buildStudentLearningProfile(state.user.id);
    const physTopics = profile.topicBreakdown.filter((t) => t.subject_slug === 'physics');
    const activeSlug = params.topicSlug || physTopics[0].topic_slug;
    const chapters = {};
    physTopics.forEach((t) => {
      if (!chapters[t.chapter]) chapters[t.chapter] = [];
      chapters[t.chapter].push(t);
    });

    container.innerHTML = `
      <div class="subject-workspace">
        <aside class="card topic-sidebar-card">
          <div class="card-header" style="margin-bottom:10px;"><h3 class="card-title">Physics Chapters</h3></div>
          ${Object.entries(chapters).map(([chapter, topics]) => `
            <div class="chapter-group">
              <div class="chapter-heading">${escapeHtml(chapter)}</div>
              ${topics.map((t) => `
                <button type="button" class="topic-list-btn ${t.topic_slug === activeSlug ? 'active' : ''}" data-topic="${escapeHtml(t.topic_slug)}">
                  <span>${escapeHtml(t.topic_name)}</span>
                  <span class="topic-accuracy-mini">${t.questions_attempted > 0 ? `${Math.round(t.accuracy)}%` : escapeHtml(t.current_difficulty)}</span>
                </button>
              `).join('')}
            </div>
          `).join('')}
        </aside>
        <section id="physics-topic-panel" class="card topic-main-card"></section>
      </div>`;

    container.querySelectorAll('.topic-list-btn').forEach((b) => {
      b.addEventListener('click', () => renderPhysics(container, { topicSlug: b.dataset.topic }));
    });

    const panel = container.querySelector('#physics-topic-panel');
    const topicMeta = engine.findTopicMeta('physics', activeSlug);
    const topicProg = physTopics.find((t) => t.topic_slug === activeSlug);
    const questions = await engine.getTopicQuestions(topicMeta);
    setContext('physics', activeSlug, `Physics · ${topicMeta.topic_name}`);

    let currentTab = params.tab || 'concept';

    function draw() {
      panel.innerHTML = `
        <div class="card-header" style="margin-bottom:0;flex-wrap:wrap;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
              <span class="badge">${escapeHtml(topicMeta.chapter)}</span>
              <span class="badge ${statusBadgeClass(topicProg.status)}">${escapeHtml(topicProg.status)}</span>
              ${topicProg.questions_attempted > 0 ? `<span class="badge">Accuracy: ${Math.round(topicProg.accuracy)}%</span>` : ''}
            </div>
            <h2 style="font-size:1.3rem;font-weight:600;">${escapeHtml(topicMeta.topic_name)}</h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="phys-complete-btn" class="btn btn-soft btn-sm">${topicProg.lessons_completed > 0 ? 'Lesson Completed' : 'Mark Lesson Complete'}</button>
            <button type="button" id="phys-ask-ai-btn" class="btn btn-accent btn-sm">Ask AI Physics Tutor</button>
          </div>
        </div>
        <div class="subtabs">
          <button type="button" class="subtab-btn ${currentTab === 'concept' ? 'active' : ''}" data-tab="concept">Concepts, SI Units & Formulas</button>
          ${topicMeta.visualKey ? `<button type="button" class="subtab-btn ${currentTab === 'visual' ? 'active' : ''}" data-tab="visual">Interactive SVG Lab</button>` : ''}
          <button type="button" class="subtab-btn ${currentTab === 'examples' ? 'active' : ''}" data-tab="examples">Applications & Solved Problems</button>
          <button type="button" class="subtab-btn ${currentTab === 'practice' ? 'active' : ''}" data-tab="practice">Practice & Quiz</button>
        </div>
        <div id="phys-tab-body"></div>`;

      panel.querySelectorAll('.subtab-btn').forEach((b) => b.addEventListener('click', () => { currentTab = b.dataset.tab; draw(); }));
      panel.querySelector('#phys-ask-ai-btn').addEventListener('click', () => tutorDrawer.open('physics', activeSlug, `Physics · ${topicMeta.topic_name}`));
      panel.querySelector('#phys-complete-btn').addEventListener('click', async () => {
        await engine.markLessonComplete(state.user.id, 'physics', activeSlug);
        topicProg.lessons_completed = 1;
        showToast('Physics lesson marked complete!');
        draw();
      });

      const body = panel.querySelector('#phys-tab-body');
      if (currentTab === 'concept') {
        body.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:16px;">
            <p>${escapeHtml(topicMeta.explanation || topicMeta.summary)}</p>
            <div><h4 style="margin-bottom:8px;font-size:0.95rem;">Key Formulas</h4>
              <ul class="formula-list">${(topicMeta.formulas || []).map((f) => `<li class="formula-item">${escapeHtml(f)}</li>`).join('')}</ul>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;">
              <div class="example-box"><strong>SI Units</strong><ul style="margin:8px 0 0;padding-left:18px;font-size:0.88rem;">${(topicMeta.siUnits || []).map((u) => `<li>${escapeHtml(u)}</li>`).join('')}</ul></div>
              <div class="example-box"><strong>Key Definitions</strong><ul style="margin:8px 0 0;padding-left:18px;font-size:0.88rem;">${(topicMeta.definitions || []).map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul></div>
            </div>
          </div>`;
      } else if (currentTab === 'visual' && topicMeta.visualKey) {
        body.innerHTML = '<div id="phys-visual-mount"></div>';
        mountPhysicsVisual(body.querySelector('#phys-visual-mount'), topicMeta.visualKey);
      } else if (currentTab === 'examples') {
        body.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:14px;">
            ${(topicMeta.applications || []).length ? `<div class="example-box"><strong>Real-World Applications</strong><ul style="margin:8px 0 0;padding-left:20px;">${topicMeta.applications.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}</ul></div>` : ''}
            ${(topicMeta.examples || []).map((ex) => `
              <div class="example-box">
                <strong>Solved Problem: ${escapeHtml(ex.title)}</strong>
                <p style="margin-top:6px;">${escapeHtml(ex.problem)}</p>
                <ol class="example-steps">${(ex.steps || []).map((st) => `<li>${escapeHtml(st)}</li>`).join('')}</ol>
                <p><strong>Answer:</strong> ${escapeHtml(ex.answer)}</p>
              </div>`).join('')}
          </div>`;
      } else if (currentTab === 'practice') {
        body.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:8px;flex-wrap:wrap;">
            <span class="muted" style="font-size:0.86rem;">Check SI unit conversions carefully before submitting.</span>
            <button type="button" id="phys-gen-ai-btn" class="btn btn-accent btn-sm">Generate AI Physics Problems</button>
          </div>
          <div id="phys-questions-host" style="display:flex;flex-direction:column;gap:14px;"></div>`;
        const qHost = body.querySelector('#phys-questions-host');
        renderQuestionRunner(qHost, questions);
        body.querySelector('#phys-gen-ai-btn').addEventListener('click', async (e) => {
          const btn = e.currentTarget;
          btn.disabled = true; btn.textContent = 'Generating...';
          try {
            const res = await engine.preparePracticeSession({
              userId: state.user.id, mode: 'standard', subjectSlug: 'physics', topicSlug: activeSlug,
              difficulty: topicProg.current_difficulty || 'Medium', count: 3, preferAi: true
            });
            renderQuestionRunner(qHost, res.questions);
            showToast(res.aiGeneratedUsed ? 'Generated fresh physics problems!' : 'Loaded local physics bank.');
          } catch (err) { showToast(err.message); }
          finally { btn.disabled = false; btn.textContent = 'Generate AI Physics Problems'; }
        });
      }
      renderMath(panel);
    }
    draw();
  }

  // ==================== GERMAN (A1–A2) ====================
  async function renderGerman(container, params = {}) {
    const profile = await engine.buildStudentLearningProfile(state.user.id);
    const gerTopics = profile.topicBreakdown.filter((t) => t.subject_slug === 'german');
    const requested = params.topicSlug ? gerTopics.find((t) => t.topic_slug === params.topicSlug) : null;
    let activeLevel = params.level || requested?.cefr_level || state.user?.germanLevel || 'A1';
    if (activeLevel !== 'A1' && activeLevel !== 'A2') activeLevel = 'A1';

    const levelTopics = gerTopics.filter((t) => t.cefr_level === activeLevel);
    const activeSlug = (requested && requested.cefr_level === activeLevel) ? requested.topic_slug : levelTopics[0].topic_slug;

    const chapters = {};
    levelTopics.forEach((t) => {
      if (!chapters[t.chapter]) chapters[t.chapter] = [];
      chapters[t.chapter].push(t);
    });

    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;flex-wrap:wrap;gap:12px;">
        <div class="cefr-switcher">
          <button type="button" class="cefr-btn ${activeLevel === 'A1' ? 'active' : ''}" data-level="A1">A1 Beginner Path</button>
          <button type="button" class="cefr-btn ${activeLevel === 'A2' ? 'active' : ''}" data-level="A2">A2 Elementary Path</button>
        </div>
        <span class="muted" style="font-size:0.86rem;">CEFR-aligned Vocabulary (saved to IndexedDB), Grammar, Reading, Writing & Conversation</span>
      </div>
      <div class="subject-workspace">
        <aside class="card topic-sidebar-card">
          <div class="card-header" style="margin-bottom:10px;"><h3 class="card-title">German ${escapeHtml(activeLevel)} Topics</h3></div>
          ${Object.entries(chapters).map(([chapter, topics]) => `
            <div class="chapter-group">
              <div class="chapter-heading">${escapeHtml(chapter)}</div>
              ${topics.map((t) => `
                <button type="button" class="topic-list-btn ${t.topic_slug === activeSlug ? 'active' : ''}" data-topic="${escapeHtml(t.topic_slug)}">
                  <span>${escapeHtml(t.topic_name)}</span>
                  <span class="topic-accuracy-mini">${t.questions_attempted > 0 ? `${Math.round(t.accuracy)}%` : activeLevel}</span>
                </button>
              `).join('')}
            </div>
          `).join('')}
        </aside>
        <section id="german-topic-panel" class="card topic-main-card"></section>
      </div>`;

    container.querySelectorAll('.cefr-btn').forEach((b) => b.addEventListener('click', () => renderGerman(container, { level: b.dataset.level })));
    container.querySelectorAll('.topic-list-btn').forEach((b) => b.addEventListener('click', () => renderGerman(container, { level: activeLevel, topicSlug: b.dataset.topic })));

    const panel = container.querySelector('#german-topic-panel');
    const topicMeta = engine.findTopicMeta('german', activeSlug);
    const topicProg = gerTopics.find((t) => t.topic_slug === activeSlug);
    const questions = await engine.getTopicQuestions(topicMeta);
    const vocabMap = await engine.getGermanVocabMap(state.user.id);
    setContext('german', activeSlug, `German ${activeLevel} · ${topicMeta.topic_name}`);

    let currentTab = params.tab || 'vocab';
    const convoHistory = [];

    function draw() {
      panel.innerHTML = `
        <div class="card-header" style="margin-bottom:0;flex-wrap:wrap;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
              <span class="badge">${escapeHtml(activeLevel)} · ${escapeHtml(topicMeta.chapter)}</span>
              <span class="badge ${statusBadgeClass(topicProg.status)}">${escapeHtml(topicProg.status)}</span>
            </div>
            <h2 style="font-size:1.3rem;font-weight:600;">${escapeHtml(topicMeta.topic_name)}</h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="de-complete-btn" class="btn btn-soft btn-sm">${topicProg.lessons_completed > 0 ? 'Lesson Completed' : 'Mark Lesson Complete'}</button>
            <button type="button" id="de-ask-ai-btn" class="btn btn-accent btn-sm">Ask German Tutor</button>
          </div>
        </div>
        <div class="subtabs">
          <button type="button" class="subtab-btn ${currentTab === 'vocab' ? 'active' : ''}" data-tab="vocab">Vocabulary Trainer</button>
          <button type="button" class="subtab-btn ${currentTab === 'grammar' ? 'active' : ''}" data-tab="grammar">Grammar & Practice</button>
          <button type="button" class="subtab-btn ${currentTab === 'reading' ? 'active' : ''}" data-tab="reading">Reading Practice</button>
          <button type="button" class="subtab-btn ${currentTab === 'writing' ? 'active' : ''}" data-tab="writing">Writing Practice</button>
          <button type="button" class="subtab-btn ${currentTab === 'conversation' ? 'active' : ''}" data-tab="conversation">AI Conversation Partner</button>
        </div>
        <div id="de-tab-body"></div>`;

      panel.querySelectorAll('.subtab-btn').forEach((b) => b.addEventListener('click', () => { currentTab = b.dataset.tab; draw(); }));
      panel.querySelector('#de-ask-ai-btn').addEventListener('click', () => tutorDrawer.open('german', activeSlug, `German ${activeLevel} · ${topicMeta.topic_name}`));
      panel.querySelector('#de-complete-btn').addEventListener('click', async () => {
        await engine.markLessonComplete(state.user.id, 'german', activeSlug);
        topicProg.lessons_completed = 1;
        showToast('German lesson marked complete!');
        draw();
      });

      const body = panel.querySelector('#de-tab-body');
      if (currentTab === 'vocab') {
        const vocab = topicMeta.vocabulary || [];
        const masteredCount = vocab.filter((v) => vocabMap.get(`${activeSlug}:${v.word}`)?.familiarity === 'mastered').length;
        body.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap;">
            <p>${escapeHtml(topicMeta.explanation || topicMeta.summary)}</p>
            ${vocab.length ? `<span class="badge badge-sage">${masteredCount} / ${vocab.length} Mastered</span>` : ''}
          </div>
          <div class="vocab-grid">
            ${vocab.map((v) => {
              const artClass = v.article === 'der' ? 'article-der' : v.article === 'die' ? 'article-die' : v.article === 'das' ? 'article-das' : '';
              const saved = vocabMap.get(`${activeSlug}:${v.word}`);
              const fam = saved?.familiarity || 'learning';
              return `
                <div class="vocab-card">
                  <div class="vocab-word-row">
                    <span class="vocab-word">${escapeHtml(v.word)}</span>
                    <div style="display:flex;gap:6px;align-items:center;">
                      ${v.article ? `<span class="article-tag ${artClass}">${escapeHtml(v.article)}</span>` : ''}
                      <button type="button" class="icon-btn speak-de-btn" style="width:28px;height:28px;" data-say="${escapeHtml(v.word)}" title="Listen">${ICONS.speaker}</button>
                    </div>
                  </div>
                  <div><strong>${escapeHtml(v.english)}</strong></div>
                  ${v.plural && v.plural !== '-' ? `<div class="muted" style="font-size:0.78rem;">Plural: ${escapeHtml(v.plural)}</div>` : ''}
                  ${v.phonetic ? `<div class="muted" style="font-size:0.76rem;">Pronunciation: [${escapeHtml(v.phonetic)}]</div>` : ''}
                  <div style="font-size:0.82rem;margin-top:4px;padding-top:6px;border-top:1px solid #E7E4DD;display:flex;justify-content:space-between;gap:6px;align-items:center;">
                    <span>${escapeHtml(v.example)}</span>
                    <button type="button" class="icon-btn speak-de-btn" style="width:26px;height:26px;flex-shrink:0;" data-say="${escapeHtml(v.example)}" title="Hear sentence">${ICONS.speaker}</button>
                  </div>
                  <div style="display:flex;gap:6px;margin-top:6px;">
                    <button type="button" class="btn btn-sm ${fam === 'familiar' ? 'btn-accent' : 'btn-soft'} vocab-fam-btn" data-word="${escapeHtml(v.word)}" data-fam="familiar">Familiar</button>
                    <button type="button" class="btn btn-sm ${fam === 'mastered' ? 'btn-primary' : 'btn-soft'} vocab-fam-btn" data-word="${escapeHtml(v.word)}" data-fam="mastered">Mastered</button>
                  </div>
                </div>`;
            }).join('') || '<div class="empty-state">Switch to Grammar & Practice for exercises on this topic.</div>'}
          </div>`;
        body.querySelectorAll('.speak-de-btn').forEach((b) => b.addEventListener('click', () => speakGerman(b.dataset.say)));
        body.querySelectorAll('.vocab-fam-btn').forEach((b) => {
          b.addEventListener('click', async () => {
            const updated = await engine.setGermanVocabFamiliarity(state.user.id, activeSlug, b.dataset.word, b.dataset.fam);
            vocabMap.set(`${activeSlug}:${b.dataset.word}`, updated);
            draw();
          });
        });
      } else if (currentTab === 'grammar') {
        body.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="example-box">
              <strong>Key Grammar Rules (${escapeHtml(activeLevel)})</strong>
              <ul style="margin:8px 0 0;padding-left:20px;">${(topicMeta.grammarPoints || [topicMeta.explanation]).map((g) => `<li>${escapeHtml(g)}</li>`).join('')}</ul>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:0.95rem;">Grammar & Article Exercises</strong>
              <button type="button" id="de-gen-q-btn" class="btn btn-accent btn-sm">Generate More ${escapeHtml(activeLevel)} Exercises</button>
            </div>
            <div id="de-questions-host" style="display:flex;flex-direction:column;gap:12px;"></div>
          </div>`;
        const qHost = body.querySelector('#de-questions-host');
        renderQuestionRunner(qHost, questions, { allowWorkingSteps: false });
        body.querySelector('#de-gen-q-btn').addEventListener('click', async (e) => {
          const btn = e.currentTarget;
          btn.disabled = true; btn.textContent = 'Generating...';
          try {
            const res = await engine.preparePracticeSession({
              userId: state.user.id, mode: 'standard', subjectSlug: 'german', topicSlug: activeSlug,
              difficulty: topicProg.current_difficulty || 'Easy', count: 3, preferAi: true
            });
            renderQuestionRunner(qHost, res.questions, { allowWorkingSteps: false });
            showToast(res.aiGeneratedUsed ? 'Generated fresh German exercises!' : 'Loaded local exercises.');
          } catch (err) { showToast(err.message); }
          finally { btn.disabled = false; btn.textContent = `Generate More ${activeLevel} Exercises`; }
        });
      } else if (currentTab === 'reading') {
        const pass = topicMeta.readingPassage || {
          title: `${activeLevel} Lesetext: Alltag`,
          german: activeLevel === 'A1'
            ? 'Am Morgen stehe ich um sieben Uhr auf. Ich trinke einen Kaffee und esse ein Brot mit Käse. Um acht Uhr gehe ich zur Schule.'
            : 'Letztes Wochenende bin ich mit dem Zug nach München gefahren, weil ich meine Großeltern besuchen wollte. Obwohl der Zug zehn Minuten Verspätung hatte, war die Reise sehr angenehm.',
          questions: activeLevel === 'A1'
            ? [{ q: 'Wann steht die Person auf?', a: 'Um sieben Uhr' }, { q: 'Was isst sie zum Frühstück?', a: 'Ein Brot mit Käse' }]
            : [{ q: 'Warum ist die Person nach München gefahren?', a: 'Weil sie ihre Großeltern besuchen wollte' }, { q: 'Wie viel Verspätung hatte der Zug?', a: 'Zehn Minuten' }]
        };
        body.innerHTML = `
          <div class="reading-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <strong>${escapeHtml(pass.title)}</strong>
              <button type="button" id="de-read-aloud-btn" class="btn btn-soft btn-sm">${ICONS.speaker} Listen</button>
            </div>
            <p style="font-size:1.02rem;">${escapeHtml(pass.german)}</p>
          </div>
          <div style="margin-top:14px;display:flex;flex-direction:column;gap:10px;">
            <strong style="font-size:0.95rem;">Comprehension Check</strong>
            ${pass.questions.map((rq, i) => `
              <div class="example-box">
                <p><strong>${i + 1}. ${escapeHtml(rq.q)}</strong></p>
                <div style="display:flex;gap:8px;margin-top:8px;align-items:center;flex-wrap:wrap;">
                  <input type="text" placeholder="Type your answer in German or English..." style="flex:1;min-width:200px;">
                  <button type="button" class="btn btn-soft btn-sm reveal-reading-ans">Show Model Answer</button>
                </div>
                <p class="hidden reading-model-ans muted" style="margin-top:6px;font-size:0.86rem;"><strong>Model Answer:</strong> ${escapeHtml(rq.a)}</p>
              </div>`).join('')}
          </div>`;
        body.querySelector('#de-read-aloud-btn').addEventListener('click', () => speakGerman(pass.german));
        body.querySelectorAll('.reveal-reading-ans').forEach((b) => b.addEventListener('click', () => b.closest('.example-box').querySelector('.reading-model-ans').classList.remove('hidden')));
      } else if (currentTab === 'writing') {
        body.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:12px;">
            <p class="muted">Write a short German paragraph at <strong>${escapeHtml(activeLevel)}</strong> level. Gemini will check grammar, sentence structure, vocabulary, article usage, spelling, and word order.</p>
            <textarea id="de-writing-input" rows="5" placeholder="${activeLevel === 'A1' ? 'Beispiel: Hallo! Ich heiße Lukas und wohne in Berlin...' : 'Beispiel: Gestern bin ich mit dem Bus gefahren, weil...'}"></textarea>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="muted" style="font-size:0.8rem;">Target level: CEFR ${escapeHtml(activeLevel)}</span>
              <button type="button" id="de-writing-check-btn" class="btn btn-primary">Analyse My German Writing</button>
            </div>
            <div id="de-writing-result"></div>
          </div>`;
        body.querySelector('#de-writing-check-btn').addEventListener('click', async (e) => {
          const btn = e.currentTarget, studentText = body.querySelector('#de-writing-input').value.trim(), out = body.querySelector('#de-writing-result');
          if (studentText.length < 5) { showToast('Please write at least a short sentence in German.'); return; }
          btn.disabled = true; btn.textContent = 'Analysing...';
          try {
            const ctx = await engine.getTopicLearningContext(state.user.id, 'german', activeSlug);
            const analysis = await ai.analyseGermanWriting(studentText, activeLevel, ctx);
            const cats = analysis.categories || {};
            out.innerHTML = `
              <div class="example-box">
                <span class="badge badge-sage" style="margin-bottom:8px;">Corrected Version (${escapeHtml(activeLevel)})</span>
                <p style="font-size:1rem;font-weight:500;">${escapeHtml(analysis.correctedText)}</p>
                <p class="muted" style="margin-top:8px;">${escapeHtml(analysis.overallFeedback || '')}</p>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-top:12px;font-size:0.84rem;">
                  <div><strong>Grammar:</strong> ${escapeHtml(cats.grammar || '—')}</div>
                  <div><strong>Word Order:</strong> ${escapeHtml(cats.sentenceStructure || '—')}</div>
                  <div><strong>Articles:</strong> ${escapeHtml(cats.articleUsage || '—')}</div>
                  <div><strong>Vocabulary:</strong> ${escapeHtml(cats.vocabulary || '—')}</div>
                  <div><strong>Spelling:</strong> ${escapeHtml(cats.spelling || '—')}</div>
                </div>
                ${(analysis.corrections || []).map((c) => `
                  <div class="correction-item">
                    <div><span class="badge badge-danger">${escapeHtml(c.category)}</span> <s>${escapeHtml(c.original)}</s> → <strong>${escapeHtml(c.corrected)}</strong></div>
                    <p class="muted" style="font-size:0.84rem;margin-top:4px;">${escapeHtml(c.explanation)}</p>
                  </div>`).join('')}
              </div>`;
          } catch (err) {
            out.innerHTML = `<div class="form-error">${escapeHtml(err.message)}</div>`;
          } finally { btn.disabled = false; btn.textContent = 'Analyse My German Writing'; }
        });
      } else if (currentTab === 'conversation') {
        const scenarios = ['Introducing yourself', 'Ordering food at a café', 'Asking for directions', 'Talking about hobbies', 'Shopping for groceries', 'Discussing daily routines'];
        body.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
              <label style="font-size:0.86rem;font-weight:500;">Scenario:</label>
              <select id="de-scenario-select" style="max-width:280px;">${scenarios.map((sc) => `<option value="${escapeHtml(sc)}">${escapeHtml(sc)}</option>`).join('')}</select>
              <button type="button" id="de-start-convo-btn" class="btn btn-soft btn-sm">Start / Reset Dialogue</button>
            </div>
            <div id="de-convo-log" class="card" style="min-height:240px;max-height:360px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;background:#FAF8F4;"></div>
            <div style="display:flex;gap:8px;">
              <input type="text" id="de-convo-input" placeholder="Reply in German (${escapeHtml(activeLevel)})...">
              <button type="button" id="de-convo-send-btn" class="btn btn-primary">Send</button>
            </div>
          </div>`;
        const logEl = body.querySelector('#de-convo-log'), inputEl = body.querySelector('#de-convo-input'), scenarioSel = body.querySelector('#de-scenario-select');
        function renderLog() {
          if (convoHistory.length === 0) {
            logEl.innerHTML = '<div class="muted" style="text-align:center;margin:auto;">Click "Start / Reset Dialogue" or send a German greeting to begin!</div>';
            return;
          }
          logEl.innerHTML = convoHistory.map((m) => `
            <div class="chat-bubble ${m.role === 'user' ? 'user' : 'assistant'}">
              <div>${escapeHtml(m.text)}</div>
              ${m.translation ? `<div style="font-size:0.78rem;opacity:0.75;margin-top:4px;">${escapeHtml(m.translation)}</div>` : ''}
              ${m.correction ? `<div style="font-size:0.8rem;margin-top:6px;padding-top:6px;border-top:1px solid #E7E4DD;color:#7C3346;"><strong>Tip:</strong> ${escapeHtml(m.correction)} — ${escapeHtml(m.correctionExplanation || '')}</div>` : ''}
            </div>`).join('');
          logEl.scrollTop = logEl.scrollHeight;
        }
        async function sendTurn(txt) {
          if (txt) { convoHistory.push({ role: 'user', text: txt }); renderLog(); }
          try {
            const res = await ai.generateGermanConversation(activeLevel, convoHistory.map((m) => ({ role: m.role, text: m.text })), scenarioSel.value);
            convoHistory.push({ role: 'assistant', text: res.replyGerman, translation: res.englishTranslation, correction: res.gentleCorrection, correctionExplanation: res.correctionExplanation });
            renderLog();
          } catch (err) { showToast(err.message); }
        }
        body.querySelector('#de-start-convo-btn').addEventListener('click', () => { convoHistory.length = 0; renderLog(); sendTurn(''); });
        body.querySelector('#de-convo-send-btn').addEventListener('click', () => { const t = inputEl.value.trim(); if (!t) return; inputEl.value = ''; sendTurn(t); });
        inputEl.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); body.querySelector('#de-convo-send-btn').click(); } });
        renderLog();
      }
    }
    draw();
  }

  // ==================== SMART PRACTICE ====================
  function renderPractice(container, params = {}) {
    const subjects = window.StudyMateData.subjects;
    let mode = params.mode || 'smart';

    container.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:18px;">
        <div class="card">
          <div class="card-header" style="flex-wrap:wrap;">
            <div>
              <h3 class="card-title">Practice Studio</h3>
              <p class="muted" style="font-size:0.86rem;">Smart Practice adapts automatically to your weak topics in IndexedDB; Standard Practice lets you pick any topic.</p>
            </div>
            <div class="cefr-switcher">
              <button type="button" class="cefr-btn ${mode === 'smart' ? 'active' : ''}" data-mode="smart">Smart Practice (Adaptive)</button>
              <button type="button" class="cefr-btn ${mode === 'standard' ? 'active' : ''}" data-mode="standard">Standard Practice</button>
            </div>
          </div>
          <div id="practice-controls" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;align-items:end;"></div>
        </div>
        <div id="practice-banner" class="card hidden" style="background:#FAF8F4;"></div>
        <div id="practice-questions-host" style="display:flex;flex-direction:column;gap:14px;">
          <div class="empty-state">Configure your session above and click <strong>Start Practice</strong>.</div>
        </div>
      </div>`;

    const controls = container.querySelector('#practice-controls');
    const banner = container.querySelector('#practice-banner');
    const qHost = container.querySelector('#practice-questions-host');

    function drawControls() {
      if (mode === 'smart') {
        controls.innerHTML = `
          <div class="field"><label for="smart-subject">Subject Focus</label>
            <select id="smart-subject"><option value="all">All Subjects (Weakest Topic Overall)</option>${subjects.map((s) => `<option value="${escapeHtml(s.slug)}">${escapeHtml(s.subject_name)}</option>`).join('')}</select>
          </div>
          <div class="field"><label for="smart-count">Number of Questions</label>
            <select id="smart-count"><option value="3">3 questions</option><option value="4" selected>4 questions</option><option value="6">6 questions</option></select>
          </div>
          <div><button type="button" id="start-practice-btn" class="btn btn-primary btn-full">Start Smart Practice</button></div>`;
      } else {
        controls.innerHTML = `
          <div class="field"><label for="std-subject">Subject</label><select id="std-subject">${subjects.map((s) => `<option value="${escapeHtml(s.slug)}">${escapeHtml(s.subject_name)}</option>`).join('')}</select></div>
          <div class="field"><label for="std-chapter">Chapter</label><select id="std-chapter"></select></div>
          <div class="field"><label for="std-topic">Topic</label><select id="std-topic"></select></div>
          <div class="field"><label for="std-diff">Difficulty</label><select id="std-diff"><option value="Easy">Easy</option><option value="Medium" selected>Medium</option><option value="Hard">Hard</option></select></div>
          <div class="field"><label for="std-count">Questions</label><select id="std-count"><option value="3" selected>3</option><option value="5">5</option><option value="8">8</option></select></div>
          <div><button type="button" id="start-practice-btn" class="btn btn-primary btn-full">Start Practice</button></div>`;
        const subjSel = controls.querySelector('#std-subject'), chapSel = controls.querySelector('#std-chapter'), topicSel = controls.querySelector('#std-topic');
        function popChapters() {
          const list = window.StudyMateData.topicsBySubject[subjSel.value] || [];
          chapSel.innerHTML = [...new Set(list.map((t) => t.chapter))].map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
          popTopics();
        }
        function popTopics() {
          const list = (window.StudyMateData.topicsBySubject[subjSel.value] || []).filter((t) => t.chapter === chapSel.value);
          topicSel.innerHTML = list.map((t) => `<option value="${escapeHtml(t.slug)}">${escapeHtml(t.topic_name)}</option>`).join('');
        }
        subjSel.addEventListener('change', popChapters);
        chapSel.addEventListener('change', popTopics);
        popChapters();
      }
      controls.querySelector('#start-practice-btn').addEventListener('click', launchPractice);
    }

    async function launchPractice() {
      const btn = controls.querySelector('#start-practice-btn');
      btn.disabled = true; btn.textContent = 'Preparing...';
      try {
        const res = await engine.preparePracticeSession(mode === 'smart' ? {
          userId: state.user.id, mode: 'smart',
          subjectSlug: controls.querySelector('#smart-subject').value,
          count: Number(controls.querySelector('#smart-count').value), preferAi: true
        } : {
          userId: state.user.id, mode: 'standard',
          subjectSlug: controls.querySelector('#std-subject').value,
          topicSlug: controls.querySelector('#std-topic').value,
          difficulty: controls.querySelector('#std-diff').value,
          count: Number(controls.querySelector('#std-count').value), preferAi: true
        });
        setContext(res.targetTopic.subject_slug, res.targetTopic.slug, `${res.targetTopic.subject_name} · ${res.targetTopic.topic_name}`);
        banner.classList.remove('hidden');
        banner.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div>
              <div style="display:flex;gap:8px;align-items:center;margin-bottom:4px;">
                <span class="badge badge-sage">${mode === 'smart' ? 'Smart Practice' : 'Standard Practice'}</span>
                <span class="badge">${escapeHtml(res.targetTopic.subject_name)} · ${escapeHtml(res.targetTopic.topic_name)}</span>
                <span class="badge">${escapeHtml(res.targetTopic.difficulty)}</span>
              </div>
              <p style="font-size:0.9rem;">${escapeHtml(res.adaptationReason)}</p>
            </div>
            <span class="muted" style="font-size:0.8rem;">${res.aiGeneratedUsed ? 'Personalised via Gemini AI' : 'Loaded from local question bank'}</span>
          </div>`;
        renderQuestionRunner(qHost, res.questions);
      } catch (err) {
        qHost.innerHTML = `<div class="card"><p class="form-error">${escapeHtml(err.message)}</p></div>`;
      } finally {
        btn.disabled = false; btn.textContent = mode === 'smart' ? 'Start Smart Practice' : 'Start Practice';
      }
    }

    container.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {
      mode = b.dataset.mode;
      container.querySelectorAll('[data-mode]').forEach((x) => x.classList.toggle('active', x.dataset.mode === mode));
      drawControls();
    }));
    drawControls();
  }

  // ==================== MY PROGRESS ====================
  async function renderAnalytics(container) {
    container.innerHTML = '<div class="card"><p class="muted">Loading your analytics from IndexedDB...</p></div>';
    try {
      const data = await engine.buildStudentLearningProfile(state.user.id);
      const { totals, streak, subjectStats, topicBreakdown, recurringMistakes, mistakeHistory, weeklyActivity } = data;
      const studiedTopics = topicBreakdown.filter((t) => t.questions_attempted > 0 || t.lessons_completed > 0);

      container.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:18px;">
          <section class="stats-summary-grid">
            <div class="card"><div class="daily-metric-num">${totals.accuracy}%</div><div class="daily-metric-label">Overall Accuracy</div></div>
            <div class="card"><div class="daily-metric-num">${totals.correct} / ${totals.attempted}</div><div class="daily-metric-label">Questions Correct / Attempted</div></div>
            <div class="card"><div class="daily-metric-num">${totals.topicsMastered} / ${totals.topicsNeedingRevision}</div><div class="daily-metric-label">Topics Mastered / Need Revision</div></div>
            <div class="card"><div class="daily-metric-num">${totals.studyMinutes} min · ${streak}d</div><div class="daily-metric-label">Total Study Time · Streak</div></div>
          </section>

          <section class="analytics-charts-grid">
            <div class="card"><div class="card-header"><h3 class="card-title">Weekly Learning Activity</h3><span class="muted" style="font-size:0.8rem;">Last 7 days</span></div>${renderWeeklyActivityChart(weeklyActivity)}</div>
            <div class="card"><div class="card-header"><h3 class="card-title">Subject-Wise Performance</h3></div>${renderSubjectComparisonChart(subjectStats)}</div>
          </section>

          <section class="card">
            <div class="card-header"><h3 class="card-title">Weak Topic Detection & Topic Accuracy</h3><span class="muted" style="font-size:0.8rem;">Persisted in IndexedDB</span></div>
            ${studiedTopics.length === 0 ? '<div class="empty-state">No topics attempted yet. Solve questions to populate your topic accuracy table.</div>' : `
              <div class="table-wrap"><table class="data-table"><thead><tr><th>Topic</th><th>Subject</th><th>Attempted</th><th>Accuracy</th><th>Status</th><th>Action</th></tr></thead><tbody>
                ${studiedTopics.map((t) => `
                  <tr>
                    <td><strong>${escapeHtml(t.topic_name)}</strong></td><td>${escapeHtml(t.subject_name)}</td>
                    <td>${t.correct_answers} / ${t.questions_attempted}</td><td>${Math.round(t.accuracy)}%</td>
                    <td><span class="badge ${statusBadgeClass(t.status)}">${escapeHtml(t.status)}</span></td>
                    <td><button type="button" class="btn btn-soft btn-sm practise-topic-btn" data-subject="${escapeHtml(t.subject_slug)}" data-topic="${escapeHtml(t.topic_slug)}">Practise</button></td>
                  </tr>`).join('')}
              </tbody></table></div>`}
          </section>

          <section class="card">
            <div class="card-header"><h3 class="card-title">Recurring Mistake Patterns & History</h3><span class="badge">${mistakeHistory.length} logged</span></div>
            ${recurringMistakes.length ? `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">${recurringMistakes.map((m) => `<span class="badge badge-sand">${escapeHtml(m.subject_name)} · ${escapeHtml(m.mistake_category)} (${m.occurrences}x)</span>`).join('')}</div>` : ''}
            ${mistakeHistory.length === 0 ? '<div class="empty-state">No mistakes recorded yet.</div>' : `
              <div style="display:flex;flex-direction:column;gap:10px;">
                ${mistakeHistory.map((m) => `
                  <div class="example-box">
                    <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
                      <strong>${escapeHtml(m.subjectName)} — ${escapeHtml(m.topicName)}</strong>
                      <div style="display:flex;gap:6px;"><span class="badge badge-danger">${escapeHtml(m.mistakeCategory)}</span><span class="badge">${escapeHtml(m.difficulty)}</span></div>
                    </div>
                    <p style="font-size:0.9rem;">${escapeHtml(m.questionText)}</p>
                    <p class="muted" style="font-size:0.84rem;margin-top:4px;">Your answer: <strong>${escapeHtml(m.submittedAnswer)}</strong> · Correct: <strong>${escapeHtml(m.correctAnswer)}</strong></p>
                    <p style="font-size:0.86rem;margin-top:6px;"><strong>Diagnosis:</strong> ${escapeHtml(m.explanation)}</p>
                    <p style="font-size:0.84rem;margin-top:3px;color:#5D8254;"><strong>Next Step:</strong> ${escapeHtml(m.recommendedAction)}</p>
                  </div>`).join('')}
              </div>`}
          </section>
        </div>`;

      container.querySelectorAll('.practise-topic-btn').forEach((b) => b.addEventListener('click', () => navigate(b.dataset.subject, { topicSlug: b.dataset.topic, tab: 'practice' })));
      renderMath(container);
    } catch (err) {
      container.innerHTML = `<div class="card"><p class="form-error">${escapeHtml(err.message)}</p></div>`;
    }
  }

  // ==================== AI TUTOR & DRAWER ====================
  function mountChatWidget(container, context = {}) {
    let activeSubject = context.subjectSlug || null;
    let activeTopic = context.topicSlug || null;

    container.innerHTML = `
      <div class="chat-shell">
        ${context.showContextBar ? `
          <div style="padding:12px 16px;border-bottom:1px solid #E7E4DD;display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:#FAF8F4;">
            <strong style="font-size:0.86rem;">Study Context:</strong>
            <select id="tutor-subject-sel" style="max-width:190px;padding:6px 10px;">
              <option value="">General Study</option>
              <option value="mathematics" ${activeSubject === 'mathematics' ? 'selected' : ''}>Mathematics</option>
              <option value="physics" ${activeSubject === 'physics' ? 'selected' : ''}>Physics</option>
              <option value="german" ${activeSubject === 'german' ? 'selected' : ''}>German (A1–A2)</option>
            </select>
            <input id="tutor-topic-in" type="text" value="${escapeHtml(activeTopic || '')}" placeholder="Optional topic slug" style="max-width:220px;padding:6px 10px;">
          </div>
        ` : ''}
        <div id="chat-messages" class="chat-messages"></div>
        <div class="chat-prompts">${QUICK_PROMPTS.map((p) => `<button type="button" class="prompt-chip">${escapeHtml(p)}</button>`).join('')}</div>
        <form id="chat-form" class="chat-input-bar">
          <input id="chat-input" type="text" placeholder="Ask StudyMate AI anything step by step..." autocomplete="off">
          <button type="submit" id="chat-send-btn" class="btn btn-primary">Send</button>
        </form>
      </div>`;

    const msgBox = container.querySelector('#chat-messages');
    const form = container.querySelector('#chat-form');
    const input = container.querySelector('#chat-input');
    const sendBtn = container.querySelector('#chat-send-btn');

    if (context.showContextBar) {
      container.querySelector('#tutor-subject-sel').addEventListener('change', (e) => { activeSubject = e.target.value || null; });
      container.querySelector('#tutor-topic-in').addEventListener('input', (e) => { activeTopic = e.target.value.trim() || null; });
    }

    function drawMessages() {
      if (tutorSessionHistory.length === 0) {
        msgBox.innerHTML = `<div class="chat-bubble assistant">Hello! I am StudyMate AI. ${ai.isConfigured() ? 'Ask me to explain a concept step-by-step or walk through a problem.' : 'To enable live Gemini tutoring, add a development test API key in Settings -> AI Configuration.'}</div>`;
        return;
      }
      msgBox.innerHTML = tutorSessionHistory.map((m) => `<div class="chat-bubble ${m.role === 'user' ? 'user' : 'assistant'}">${escapeHtml(m.content)}</div>`).join('');
      renderMath(msgBox);
      msgBox.scrollTop = msgBox.scrollHeight;
    }

    async function sendMessage(text) {
      const clean = String(text || '').trim();
      if (!clean) return;
      tutorSessionHistory.push({ role: 'user', content: clean });
      drawMessages();
      input.value = ''; sendBtn.disabled = true; sendBtn.textContent = '...';
      try {
        const subj = activeSubject || state.currentSubjectSlug || 'mathematics';
        const top = activeTopic || state.currentTopicSlug || null;
        const ctx = await engine.getTopicLearningContext(state.user.id, subj, top);
        const topicMeta = top ? engine.findTopicMeta(subj, top) : null;
        const reply = await ai.chatWithTutor({
          subject: subj.charAt(0).toUpperCase() + subj.slice(1),
          topic: topicMeta?.topic_name || top || 'General',
          message: clean,
          history: tutorSessionHistory.slice(-8),
          learningContext: ctx
        });
        tutorSessionHistory.push({ role: 'assistant', content: reply });
        drawMessages();
      } catch (err) {
        tutorSessionHistory.push({ role: 'assistant', content: err.message });
        drawMessages();
        showToast(err.message);
      } finally {
        sendBtn.disabled = false; sendBtn.textContent = 'Send';
      }
    }

    form.addEventListener('submit', (e) => { e.preventDefault(); sendMessage(input.value); });
    container.querySelectorAll('.prompt-chip').forEach((c) => c.addEventListener('click', () => sendMessage(c.textContent)));
    drawMessages();
  }

  function renderTutorPage(container) {
    container.innerHTML = '<div class="card" style="padding:0;overflow:hidden;height:calc(100vh - 140px);min-height:520px;" id="full-tutor-host"></div>';
    mountChatWidget(container.querySelector('#full-tutor-host'), {
      showContextBar: true,
      subjectSlug: state.currentSubjectSlug,
      topicSlug: state.currentTopicSlug
    });
  }

  const tutorDrawer = {
    open(subjectSlug, topicSlug, label) {
      const drawer = document.getElementById('tutor-drawer');
      const labelEl = document.getElementById('drawer-context-label');
      const root = document.getElementById('drawer-chat-root');
      if (!drawer || !root) return;
      labelEl.textContent = label || 'General Study Context';
      drawer.classList.remove('hidden');
      mountChatWidget(root, { subjectSlug, topicSlug, showContextBar: false });
    },
    close() {
      document.getElementById('tutor-drawer')?.classList.add('hidden');
    }
  };

  // ==================== SETTINGS ====================
  function renderSettings(container) {
    const user = state.user || {};
    const currentKey = storage.getApiKeyPref();
    const currentModel = storage.getModelPref();

    container.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:18px;align-items:start;">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Student Profile & Study Goals</h3></div>
          <form id="settings-form" style="display:flex;flex-direction:column;gap:14px;">
            <div class="field"><label for="set-name">Student Name</label><input id="set-name" type="text" required minlength="2" maxlength="60" value="${escapeHtml(user.name || '')}"></div>
            <div class="field"><label for="set-email">Profile Email</label><input id="set-email" type="email" disabled value="${escapeHtml(user.email || '')}"></div>
            <div class="field"><label for="set-goal">Daily Question Goal</label><input id="set-goal" type="number" min="3" max="100" value="${escapeHtml(user.dailyGoal || 15)}"></div>
            <div class="field"><label for="set-diff">Default Practice Difficulty</label>
              <select id="set-diff">
                <option value="Easy" ${user.preferredDifficulty === 'Easy' ? 'selected' : ''}>Easy</option>
                <option value="Medium" ${user.preferredDifficulty === 'Medium' ? 'selected' : ''}>Medium</option>
                <option value="Hard" ${user.preferredDifficulty === 'Hard' ? 'selected' : ''}>Hard</option>
              </select>
            </div>
            <div class="field"><label for="set-de">Default German CEFR Path</label>
              <select id="set-de">
                <option value="A1" ${user.germanLevel === 'A1' ? 'selected' : ''}>A1 Beginner</option>
                <option value="A2" ${user.germanLevel === 'A2' ? 'selected' : ''}>A2 Elementary</option>
              </select>
            </div>
            <div><button type="submit" class="btn btn-primary">Save Study Preferences</button></div>
          </form>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Gemini AI Configuration (Development Testing)</h3></div>
          <div class="security-notice" style="margin-bottom:14px;">
            <strong>Security Notice:</strong> This standalone version sends Fetch requests directly from your browser. Any API key stored in frontend JavaScript or browser LocalStorage is <strong>not protected</strong> and can be inspected in DevTools. Use this only for local testing — for any public website, route Gemini requests through a secure server-side API proxy.
          </div>
          <form id="ai-config-form" style="display:flex;flex-direction:column;gap:14px;">
            <div class="field">
              <label for="set-gemini-key">Gemini Test API Key (stored in LocalStorage)</label>
              <input id="set-gemini-key" type="password" value="${escapeHtml(currentKey)}" placeholder="Paste your Gemini API key for local testing...">
            </div>
            <div class="field">
              <label for="set-gemini-model">Gemini Model</label>
              <select id="set-gemini-model">
                <option value="gemini-3.8-flash" ${currentModel === 'gemini-3.8-flash' ? 'selected' : ''}>gemini-3.8-flash</option>
                <option value="gemini-flash-latest" ${currentModel === 'gemini-flash-latest' ? 'selected' : ''}>gemini-flash-latest</option>
                <option value="gemini-3.5-flash-lite" ${currentModel === 'gemini-3.5-flash-lite' ? 'selected' : ''}>gemini-3.5-flash-lite</option>
              </select>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="submit" class="btn btn-primary">Save AI Config</button>
              <button type="button" id="clear-gemini-key-btn" class="btn btn-secondary">Clear Key</button>
            </div>
          </form>
        </div>
      </div>`;

    container.querySelector('#settings-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        const updated = await storage.updateProfileSettings(state.user.id, {
          name: container.querySelector('#set-name').value.trim(),
          dailyGoal: Number(container.querySelector('#set-goal').value),
          preferredDifficulty: container.querySelector('#set-diff').value,
          germanLevel: container.querySelector('#set-de').value
        });
        state.user = updated;
        updateUserHeader(updated);
        showToast('Study preferences saved to IndexedDB.');
      } catch (err) { showToast(err.message); }
    });

    container.querySelector('#ai-config-form').addEventListener('submit', (e) => {
      e.preventDefault();
      storage.setApiKeyPref(container.querySelector('#set-gemini-key').value);
      storage.setModelPref(container.querySelector('#set-gemini-model').value);
      updateAiStatusPill();
      showToast('Gemini testing configuration saved locally.');
    });

    container.querySelector('#clear-gemini-key-btn').addEventListener('click', () => {
      storage.setApiKeyPref('');
      container.querySelector('#set-gemini-key').value = '';
      updateAiStatusPill();
      showToast('Gemini API key cleared from LocalStorage.');
    });
  }

  // ==================== AUTH & BOOTSTRAP ====================
  function showAuthScreen() {
    stopStudyTimer();
    document.getElementById('app-shell')?.classList.add('hidden');
    document.getElementById('auth-screen')?.classList.remove('hidden');
  }

  function enterApp(user) {
    state.user = user;
    updateUserHeader(user);
    updateAiStatusPill();
    document.getElementById('auth-screen')?.classList.add('hidden');
    document.getElementById('app-shell')?.classList.remove('hidden');
    renderSidebar();
    startStudyTimer();
    const lastRoute = localStorage.getItem(storage.PREF_KEYS.LAST_ROUTE) || 'dashboard';
    navigate(lastRoute);
  }

  function bindAuthEvents() {
    const loginForm = document.getElementById('login-form');
    const regForm = document.getElementById('register-form');
    const authError = document.getElementById('auth-error');
    const regError = document.getElementById('reg-error');

    document.querySelectorAll('.auth-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.authTab;
        document.querySelectorAll('.auth-tab').forEach((t) => t.classList.toggle('active', t === tab));
        loginForm.classList.toggle('hidden', target !== 'login');
        regForm.classList.toggle('hidden', target !== 'register');
        authError.classList.add('hidden'); regError.classList.add('hidden');
      });
    });

    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      authError.classList.add('hidden');
      try {
        const user = await storage.loginProfile({
          email: document.getElementById('login-email').value.trim(),
          password: document.getElementById('login-password').value
        });
        enterApp(user);
      } catch (err) {
        authError.textContent = err.message;
        authError.classList.remove('hidden');
      }
    });

    regForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      regError.classList.add('hidden');
      try {
        const user = await storage.registerProfile({
          name: document.getElementById('reg-name').value.trim(),
          email: document.getElementById('reg-email').value.trim(),
          password: document.getElementById('reg-password').value
        });
        enterApp(user);
      } catch (err) {
        regError.textContent = err.message;
        regError.classList.remove('hidden');
      }
    });

    document.getElementById('demo-login-btn').addEventListener('click', async () => {
      const user = await storage.loginDemoProfile();
      enterApp(user);
    });
  }

  function bindShellEvents() {
    document.getElementById('logout-btn')?.addEventListener('click', async () => {
      await flushStudyTime();
      storage.logout();
      tutorDrawer.close();
      showAuthScreen();
    });
    document.getElementById('quick-tutor-btn')?.addEventListener('click', () => {
      tutorDrawer.open(state.currentSubjectSlug, state.currentTopicSlug, state.currentContextLabel);
    });
    document.getElementById('close-drawer-btn')?.addEventListener('click', tutorDrawer.close);
    document.getElementById('sidebar-toggle-btn')?.addEventListener('click', openMobileSidebar);
    document.getElementById('sidebar-close-btn')?.addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebar-backdrop')?.addEventListener('click', closeMobileSidebar);
    window.addEventListener('online', updateAiStatusPill);
    window.addEventListener('offline', updateAiStatusPill);
    window.addEventListener('beforeunload', () => { flushStudyTime(); });
  }

  async function bootstrap() {
    bindAuthEvents();
    bindShellEvents();
    const active = await storage.getActiveProfile();
    if (active) enterApp(active);
    else showAuthScreen();
  }

  document.addEventListener('DOMContentLoaded', bootstrap);
})();
