window.StudyMate = window.StudyMate || {};

/**
 * Browser-side adaptive learning analytics engine backed by IndexedDB.
 * Handles attempt evaluation, mistake tracking, weak topic detection,
 * German vocabulary mastery tracking, and Smart Practice targeting.
 */
(function () {
  function classifyTopicStatus(accuracy, attempted) {
    if (!attempted || attempted === 0) return 'Not Started';
    if (accuracy >= 80 && attempted >= 3) return 'Strong';
    if (accuracy >= 65) return 'Improving';
    if (accuracy >= 50) return 'Average';
    return 'Needs Practice';
  }

  function toLocalYmd(dateInput) {
    const d = dateInput ? new Date(dateInput) : new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function calculateStreak(attempts, sessions) {
    const daySet = new Set();
    for (const a of attempts) {
      if (a.attemptedAt) daySet.add(toLocalYmd(a.attemptedAt));
    }
    for (const s of sessions) {
      if (s.durationSeconds > 0 && s.startTime) daySet.add(toLocalYmd(s.startTime));
    }
    const sorted = Array.from(daySet).sort().reverse();
    if (sorted.length === 0) return 0;

    const todayStr = toLocalYmd(new Date());
    const yesterdayStr = toLocalYmd(new Date(Date.now() - 86400000));
    if (sorted[0] !== todayStr && sorted[0] !== yesterdayStr) return 0;

    let streak = 1;
    let cursor = new Date(`${sorted[0]}T12:00:00`);
    for (let i = 1; i < sorted.length; i++) {
      cursor = new Date(cursor.getTime() - 86400000);
      if (sorted[i] === toLocalYmd(cursor)) streak += 1;
      else break;
    }
    return streak;
  }

  async function getTopicLearningContext(userId, subjectSlug, topicSlug) {
    const { storage } = window.StudyMate;
    const progress = topicSlug ? await storage.getByKey('learningProgress', `${userId}:${topicSlug}`) : null;
    const profile = await storage.getByKey('profiles', userId);
    const mistakes = (await storage.getAllByIndex('mistakeHistory', 'userId', userId))
      .filter((m) => m.subjectSlug === subjectSlug && m.mistakeCategory !== 'None')
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const counts = new Map();
    for (const m of mistakes) {
      counts.set(m.mistakeCategory, (counts.get(m.mistakeCategory) || 0) + 1);
    }
    const topMistakeCategories = Array.from(counts.entries())
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);

    return {
      topicAccuracy: progress ? progress.accuracy : null,
      questionsAttempted: progress ? progress.questionsAttempted : 0,
      difficulty: progress?.currentDifficulty || profile?.preferredDifficulty || 'Medium',
      germanLevel: profile?.germanLevel || 'A1',
      recentMistakes: mistakes.slice(0, 5),
      topMistakeCategories
    };
  }

  function computeNextDifficulty(currentDifficulty, accuracy, recentCorrectStreak) {
    if (accuracy >= 85 && recentCorrectStreak >= 2) {
      if (currentDifficulty === 'Easy') return 'Medium';
      if (currentDifficulty === 'Medium') return 'Hard';
    }
    if (accuracy < 45) {
      if (currentDifficulty === 'Hard') return 'Medium';
      if (currentDifficulty === 'Medium') return 'Easy';
    }
    return currentDifficulty;
  }

  async function evaluateAndRecordAttempt({ userId, question, submittedAnswer, workingSteps = '', timeTaken = 0, clientSubmissionId = null }) {
    const { storage, ai } = window.StudyMate;
    const history = await storage.getAllByIndex('questionHistory', 'userId', userId);

    if (clientSubmissionId) {
      const dup = history.find((h) => h.clientSubmissionId === clientSubmissionId);
      if (dup) return { duplicate: true, attempt: dup };
    }

    const det = ai.checkAnswerDeterministic(question, submittedAnswer, workingSteps);
    const ctx = await getTopicLearningContext(userId, question.subject_slug, question.topic_slug);

    let isCorrect = det.isCorrect;
    let analysis = null;

    if (!isCorrect || det.needsAiEvaluation) {
      try {
        analysis = await ai.analyseMistake({
          subject: question.subject_name,
          topic: question.topic_name,
          question: question.question_text,
          studentAnswer: submittedAnswer,
          correctAnswer: question.correct_answer,
          workingSteps,
          difficulty: question.difficulty,
          learningContext: ctx
        });
        if (det.needsAiEvaluation) isCorrect = analysis.isCorrect;
        analysis.source = 'gemini';
      } catch (_) {
        analysis = ai.fallbackMistakeAnalysis({
          subjectName: question.subject_name,
          topicName: question.topic_name,
          studentAnswer: submittedAnswer,
          correctAnswer: question.correct_answer,
          difficulty: question.difficulty
        });
      }
    }

    const nowIso = new Date().toISOString();
    const attemptRecord = {
      userId,
      questionId: question.id,
      subjectSlug: question.subject_slug,
      subjectName: question.subject_name,
      topicSlug: question.topic_slug,
      topicName: question.topic_name,
      questionText: question.question_text,
      submittedAnswer: String(submittedAnswer || '').trim(),
      correctAnswer: question.correct_answer,
      workingSteps: String(workingSteps || '').trim(),
      isCorrect: Boolean(isCorrect),
      timeTaken: Math.max(0, Math.min(parseInt(timeTaken, 10) || 0, 3600)),
      clientSubmissionId: clientSubmissionId || null,
      attemptedAt: nowIso
    };
    const attemptId = await storage.addItem('questionHistory', attemptRecord);

    if (!isCorrect && analysis) {
      await storage.addItem('mistakeHistory', {
        userId,
        attemptId,
        subjectSlug: question.subject_slug,
        subjectName: question.subject_name,
        topicSlug: question.topic_slug,
        topicName: question.topic_name,
        questionText: question.question_text,
        submittedAnswer: attemptRecord.submittedAnswer,
        correctAnswer: question.correct_answer,
        mistakeCategory: analysis.mistakeCategory,
        explanation: analysis.explanation,
        conceptualUnderstanding: analysis.conceptualUnderstanding,
        recommendedAction: analysis.recommendedAction,
        difficulty: question.difficulty,
        createdAt: nowIso
      });
    }

    const progKey = `${userId}:${question.topic_slug}`;
    const prevProg = await storage.getByKey('learningProgress', progKey);
    const attemptedCount = (prevProg?.questionsAttempted || 0) + 1;
    const correctCount = (prevProg?.correctAnswers || 0) + (isCorrect ? 1 : 0);
    const accuracy = Math.round((correctCount / attemptedCount) * 1000) / 10;

    const topicRecent = history
      .filter((h) => h.topicSlug === question.topic_slug)
      .sort((a, b) => new Date(b.attemptedAt) - new Date(a.attemptedAt))
      .slice(0, 1);
    const streakCount = (isCorrect ? 1 : 0) + (topicRecent[0]?.isCorrect ? 1 : 0);
    const nextDifficulty = computeNextDifficulty(prevProg?.currentDifficulty || question.difficulty || 'Medium', accuracy, streakCount);

    await storage.putItem('learningProgress', {
      key: progKey,
      userId,
      subjectSlug: question.subject_slug,
      topicSlug: question.topic_slug,
      lessonsCompleted: prevProg?.lessonsCompleted || 0,
      questionsAttempted: attemptedCount,
      correctAnswers: correctCount,
      accuracy,
      currentDifficulty: nextDifficulty,
      lastStudied: nowIso
    });

    const status = classifyTopicStatus(accuracy, attemptedCount);
    await storage.putItem('weakTopics', {
      key: progKey,
      userId,
      subjectSlug: question.subject_slug,
      subjectName: question.subject_name,
      topicSlug: question.topic_slug,
      topicName: question.topic_name,
      accuracy,
      questionsAttempted: attemptedCount,
      status,
      recurringMistakeCategory: !isCorrect && analysis ? analysis.mistakeCategory : (prevProg?.recurringMistakeCategory || ''),
      updatedAt: nowIso
    });

    return {
      duplicate: false,
      attemptId,
      isCorrect,
      correctAnswer: question.correct_answer,
      explanation: question.explanation,
      evaluationMethod: det.needsAiEvaluation ? 'ai' : 'deterministic',
      mistakeAnalysis: isCorrect ? null : analysis,
      topicProgress: {
        topicSlug: question.topic_slug,
        topicName: question.topic_name,
        questionsAttempted: attemptedCount,
        correctAnswers: correctCount,
        accuracy,
        currentDifficulty: nextDifficulty
      }
    };
  }

  async function markLessonComplete(userId, subjectSlug, topicSlug) {
    const { storage } = window.StudyMate;
    const key = `${userId}:${topicSlug}`;
    const prev = await storage.getByKey('learningProgress', key);
    const topicMeta = findTopicMeta(subjectSlug, topicSlug);
    const updated = {
      key,
      userId,
      subjectSlug,
      topicSlug,
      lessonsCompleted: Math.max(1, prev?.lessonsCompleted || 0),
      questionsAttempted: prev?.questionsAttempted || 0,
      correctAnswers: prev?.correctAnswers || 0,
      accuracy: prev?.accuracy || 0,
      currentDifficulty: prev?.currentDifficulty || topicMeta?.difficulty_level || 'Medium',
      lastStudied: new Date().toISOString()
    };
    await storage.putItem('learningProgress', updated);
    return updated;
  }

  async function logStudySession(userId, subjectSlug, topicSlug, durationSeconds) {
    const { storage } = window.StudyMate;
    const sec = Math.max(1, Math.min(parseInt(durationSeconds, 10) || 0, 7200));
    const now = Date.now();
    await storage.addItem('studySessions', {
      userId,
      subjectSlug: subjectSlug || 'mathematics',
      topicSlug: topicSlug || null,
      startTime: new Date(now - sec * 1000).toISOString(),
      endTime: new Date(now).toISOString(),
      durationSeconds: sec
    });
  }

  async function setGermanVocabFamiliarity(userId, topicSlug, word, familiarity) {
    const { storage } = window.StudyMate;
    const key = `${userId}:${topicSlug}:${word}`;
    const prev = await storage.getByKey('germanVocabProgress', key);
    const updated = {
      key,
      userId,
      topicSlug,
      word,
      familiarity,
      reviewsCount: (prev?.reviewsCount || 0) + 1,
      lastReviewedAt: new Date().toISOString()
    };
    await storage.putItem('germanVocabProgress', updated);
    return updated;
  }

  async function getGermanVocabMap(userId) {
    const rows = await window.StudyMate.storage.getAllByIndex('germanVocabProgress', 'userId', userId);
    return new Map(rows.map((r) => [`${r.topicSlug}:${r.word}`, r]));
  }

  function findTopicMeta(subjectSlug, topicSlug) {
    const list = window.StudyMateData?.topicsBySubject?.[subjectSlug] || [];
    return list.find((t) => t.slug === topicSlug) || null;
  }

  async function buildStudentLearningProfile(userId) {
    const { storage } = window.StudyMate;
    const data = window.StudyMateData;

    const [profile, progRows, attempts, mistakes, sessions] = await Promise.all([
      storage.getByKey('profiles', userId),
      storage.getAllByIndex('learningProgress', 'userId', userId),
      storage.getAllByIndex('questionHistory', 'userId', userId),
      storage.getAllByIndex('mistakeHistory', 'userId', userId),
      storage.getAllByIndex('studySessions', 'userId', userId)
    ]);

    const progByTopic = new Map(progRows.map((p) => [p.topicSlug, p]));
    const topicBreakdown = [];

    for (const subj of data.subjects) {
      const topics = data.topicsBySubject[subj.slug] || [];
      for (const t of topics) {
        const lp = progByTopic.get(t.slug);
        const attempted = lp?.questionsAttempted || 0;
        const correct = lp?.correctAnswers || 0;
        const accuracy = lp?.accuracy || 0;
        topicBreakdown.push({
          topic_slug: t.slug,
          topic_name: t.topic_name,
          chapter: t.chapter,
          cefr_level: t.cefr_level || null,
          subject_slug: subj.slug,
          subject_name: subj.subject_name,
          lessons_completed: lp?.lessonsCompleted || 0,
          questions_attempted: attempted,
          correct_answers: correct,
          accuracy,
          current_difficulty: lp?.currentDifficulty || t.difficulty_level,
          last_studied: lp?.lastStudied || null,
          status: classifyTopicStatus(accuracy, attempted)
        });
      }
    }

    const subjectStats = data.subjects.map((subj) => {
      const topics = topicBreakdown.filter((t) => t.subject_slug === subj.slug);
      const totalTopics = topics.length;
      const studiedTopics = topics.filter((t) => t.lessons_completed > 0 || t.questions_attempted > 0).length;
      const completedLessons = topics.filter((t) => t.lessons_completed > 0).length;
      const exercisesCompleted = topics.reduce((acc, t) => acc + t.questions_attempted, 0);
      const correctAnswers = topics.reduce((acc, t) => acc + t.correct_answers, 0);
      const accuracy = exercisesCompleted > 0 ? Math.round((correctAnswers / exercisesCompleted) * 100) : 0;
      const progressPercent = totalTopics > 0 ? Math.min(100, Math.round((studiedTopics / totalTopics) * 100)) : 0;

      let proficiency = 'Beginner';
      if (exercisesCompleted >= 5 && accuracy >= 80) proficiency = 'Strong';
      else if (exercisesCompleted >= 3 && accuracy >= 60) proficiency = 'Developing';
      else if (exercisesCompleted > 0) proficiency = 'Building Foundation';

      return {
        slug: subj.slug,
        subject_name: subj.subject_name,
        total_topics: totalTopics,
        studied_topics: studiedTopics,
        completed_lessons: completedLessons,
        exercises_completed: exercisesCompleted,
        correct_answers: correctAnswers,
        accuracy,
        progress_percent: progressPercent,
        proficiency
      };
    });

    const weakTopics = topicBreakdown
      .filter((t) => t.questions_attempted > 0 && t.accuracy < 75)
      .sort((a, b) => a.accuracy - b.accuracy || b.questions_attempted - a.questions_attempted);

    const strongTopics = topicBreakdown
      .filter((t) => t.questions_attempted >= 3 && t.accuracy >= 80)
      .sort((a, b) => b.accuracy - a.accuracy);

    const recMap = new Map();
    for (const m of mistakes) {
      if (!m.mistakeCategory || m.mistakeCategory === 'None') continue;
      const k = `${m.subjectSlug}:${m.topicSlug}:${m.mistakeCategory}`;
      const cur = recMap.get(k) || {
        subject_name: m.subjectName,
        topic_name: m.topicName,
        topic_slug: m.topicSlug,
        mistake_category: m.mistakeCategory,
        occurrences: 0,
        last_seen: m.createdAt,
        sample_explanation: m.explanation,
        recommended_action: m.recommendedAction
      };
      cur.occurrences += 1;
      if (new Date(m.createdAt) > new Date(cur.last_seen)) {
        cur.last_seen = m.createdAt;
        cur.sample_explanation = m.explanation;
        cur.recommended_action = m.recommendedAction;
      }
      recMap.set(k, cur);
    }
    const recurringMistakes = Array.from(recMap.values())
      .sort((a, b) => b.occurrences - a.occurrences || new Date(b.last_seen) - new Date(a.last_seen))
      .slice(0, 12);

    const todayYmd = toLocalYmd(new Date());
    const todayAttempts = attempts.filter((a) => toLocalYmd(a.attemptedAt) === todayYmd);
    const todayStudySec = sessions
      .filter((s) => toLocalYmd(s.startTime) === todayYmd)
      .reduce((acc, s) => acc + (s.durationSeconds || 0), 0);

    const totalCorrect = attempts.filter((a) => a.isCorrect).length;
    const totalStudySec = sessions.reduce((acc, s) => acc + (s.durationSeconds || 0), 0);
    const streak = calculateStreak(attempts, sessions);

    const lastStudiedRow = [...progRows]
      .sort((a, b) => new Date(b.lastStudied) - new Date(a.lastStudied))[0];
    const lastStudied = lastStudiedRow
      ? topicBreakdown.find((t) => t.topic_slug === lastStudiedRow.topicSlug) || null
      : null;

    // Weekly activity (last 7 days)
    const weeklyActivity = [];
    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date(Date.now() - offset * 86400000);
      const ymd = toLocalYmd(d);
      const dayAtt = attempts.filter((a) => toLocalYmd(a.attemptedAt) === ymd);
      const daySec = sessions.filter((s) => toLocalYmd(s.startTime) === ymd).reduce((acc, s) => acc + (s.durationSeconds || 0), 0);
      const attempted = dayAtt.length;
      const correct = dayAtt.filter((a) => a.isCorrect).length;
      weeklyActivity.push({
        day: ymd,
        label: d.toLocaleDateString('en-US', { weekday: 'short' }),
        attempted,
        correct,
        accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : null,
        studyMinutes: Math.round(daySec / 60)
      });
    }

    const mistakeHistory = [...mistakes]
      .filter((m) => m.mistakeCategory !== 'None')
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 30);

    return {
      user: profile,
      streak,
      today: {
        solved: todayAttempts.length,
        correct: todayAttempts.filter((a) => a.isCorrect).length,
        incorrect: todayAttempts.filter((a) => !a.isCorrect).length,
        studyMinutes: Math.round(todayStudySec / 60),
        goal: profile?.dailyGoal || 15
      },
      totals: {
        attempted: attempts.length,
        correct: totalCorrect,
        accuracy: attempts.length > 0 ? Math.round((totalCorrect / attempts.length) * 100) : 0,
        studyMinutes: Math.round(totalStudySec / 60),
        topicsMastered: strongTopics.length,
        topicsNeedingRevision: weakTopics.length
      },
      subjectStats,
      topicBreakdown,
      weakTopics,
      strongTopics,
      recurringMistakes,
      mistakeHistory,
      weeklyActivity,
      lastStudied
    };
  }

  function buildDeterministicInsights(profile) {
    if (profile.totals.attempted === 0) {
      return {
        motivationalMessage: `Welcome, ${profile.user?.name || 'Student'}! Complete your first practice exercise in Mathematics, Physics, or German so StudyMate AI can start adapting to your strengths.`,
        insights: [
          {
            subject: 'General',
            title: 'Ready for your first session',
            message: 'No practice attempts recorded yet. Explore any topic lesson or launch Smart Practice to build your learning profile.',
            priority: 'medium'
          }
        ],
        nextSteps: [
          { subjectSlug: 'mathematics', topicSlug: 'linear-equations', action: 'Start with Linear Equations warm-up' },
          { subjectSlug: 'physics', topicSlug: 'motion-1d', action: 'Try Motion in 1D interactive lab' },
          { subjectSlug: 'german', topicSlug: 'a1-greetings-introductions', action: 'Practise A1 Vocabulary Trainer' }
        ],
        source: 'deterministic'
      };
    }

    const insights = [];
    const nextSteps = [];

    for (const w of profile.weakTopics.slice(0, 2)) {
      const rel = profile.recurringMistakes.find((m) => m.topic_slug === w.topic_slug);
      insights.push({
        subject: w.subject_name,
        title: `${w.topic_name} needs practice`,
        message: `Your accuracy in ${w.topic_name} is ${Math.round(w.accuracy)}% across ${w.questions_attempted} questions.${rel ? ` Recurring issue: ${rel.mistake_category} (${rel.occurrences}x).` : ''}`,
        priority: 'high'
      });
      nextSteps.push({
        subjectSlug: w.subject_slug,
        topicSlug: w.topic_slug,
        action: rel?.recommended_action || `Practise ${w.topic_name} (${w.current_difficulty})`
      });
    }

    if (profile.strongTopics.length > 0) {
      const best = profile.strongTopics[0];
      insights.push({
        subject: best.subject_name,
        title: `Strong mastery in ${best.topic_name}`,
        message: `You are achieving ${Math.round(best.accuracy)}% accuracy in ${best.topic_name}. Try harder challenge questions to stretch further.`,
        priority: 'positive'
      });
    }

    if (profile.recurringMistakes.length > 0 && insights.length < 3) {
      const topM = profile.recurringMistakes[0];
      insights.push({
        subject: topM.subject_name,
        title: `Watch for ${topM.mistake_category}`,
        message: `You have had ${topM.occurrences} "${topM.mistake_category}" errors in ${topM.topic_name}. ${topM.recommended_action}`,
        priority: 'medium'
      });
    }

    const motivationalMessage = profile.streak > 0
      ? `You are on a ${profile.streak}-day study streak with ${profile.totals.accuracy}% overall accuracy. Focus on ${profile.weakTopics[0]?.topic_name || 'your next topic'} today.`
      : `You have solved ${profile.totals.attempted} questions with ${profile.totals.accuracy}% accuracy. A short Smart Practice session today starts a new streak.`;

    return { motivationalMessage, insights, nextSteps, source: 'deterministic' };
  }

  async function getPersonalizedInsights(userId, forceRefresh = false) {
    const { storage, ai } = window.StudyMate;
    const profile = await buildStudentLearningProfile(userId);

    if (profile.totals.attempted === 0) {
      return buildDeterministicInsights(profile);
    }

    const cached = await storage.getByKey('recommendations', userId);
    if (!forceRefresh && cached && cached.attemptCountAtGen === profile.totals.attempted) {
      return cached;
    }

    let payload;
    try {
      const compact = {
        streak: profile.streak,
        overallAccuracy: profile.totals.accuracy,
        totalAttempted: profile.totals.attempted,
        subjectSummaries: profile.subjectStats.map((s) => ({ subject: s.subject_name, accuracy: s.accuracy, exercises: s.exercises_completed })),
        weakTopics: profile.weakTopics.slice(0, 5).map((t) => ({ subject: t.subject_name, topic: t.topic_name, slug: t.topic_slug, accuracy: Math.round(t.accuracy) })),
        strongTopics: profile.strongTopics.slice(0, 3).map((t) => ({ subject: t.subject_name, topic: t.topic_name, accuracy: Math.round(t.accuracy) })),
        recurringMistakes: profile.recurringMistakes.slice(0, 5).map((m) => ({ subject: m.subject_name, topic: m.topic_name, category: m.mistake_category, occurrences: m.occurrences }))
      };
      const aiRes = await ai.generatePersonalisedRecommendations(compact);
      payload = { ...aiRes, source: 'gemini' };
    } catch (_) {
      payload = buildDeterministicInsights(profile);
    }

    const record = {
      userId,
      attemptCountAtGen: profile.totals.attempted,
      ...payload,
      createdAt: new Date().toISOString()
    };
    await storage.putItem('recommendations', record);
    return record;
  }

  function selectSmartPracticeTarget(profile, preferredSubjectSlug = 'all') {
    let candidates = profile.topicBreakdown;
    if (preferredSubjectSlug && preferredSubjectSlug !== 'all') {
      candidates = candidates.filter((t) => t.subject_slug === preferredSubjectSlug);
    }

    const weak = candidates.filter((t) => t.questions_attempted > 0 && t.accuracy < 75).sort((a, b) => a.accuracy - b.accuracy);
    if (weak.length > 0) {
      const target = weak[0];
      const rel = profile.recurringMistakes.find((m) => m.topic_slug === target.topic_slug);
      return {
        topic: target,
        difficulty: target.accuracy < 50 ? 'Easy' : target.current_difficulty,
        reason: rel
          ? `Targeting ${target.topic_name} (${Math.round(target.accuracy)}% accuracy) due to ${rel.occurrences} recurring "${rel.mistake_category}" errors.`
          : `Targeting ${target.topic_name} (${Math.round(target.accuracy)}% accuracy) to strengthen your foundation.`
      };
    }

    const unstarted = candidates.filter((t) => t.questions_attempted === 0);
    if (unstarted.length > 0) {
      const target = unstarted[0];
      return {
        topic: target,
        difficulty: profile.user?.preferredDifficulty || target.current_difficulty || 'Easy',
        reason: `Introducing ${target.topic_name} because your studied topics are already performing well.`
      };
    }

    const sorted = [...candidates].sort((a, b) => a.accuracy - b.accuracy);
    const target = sorted[0];
    return {
      topic: target,
      difficulty: target.accuracy >= 85 ? 'Hard' : 'Medium',
      reason: `Advancing ${target.topic_name} to ${target.accuracy >= 85 ? 'Hard' : 'Medium'} based on ${Math.round(target.accuracy)}% accuracy.`
    };
  }

  async function getTopicQuestions(topicMeta) {
    const seeded = topicMeta.questions || [];
    const custom = (await window.StudyMate.storage.getAllByIndex('customQuestions', 'topicSlug', topicMeta.slug)) || [];
    return [...custom.reverse(), ...seeded];
  }

  async function preparePracticeSession({ userId, mode, subjectSlug, topicSlug, difficulty, count = 4, preferAi = true }) {
    const { storage, ai } = window.StudyMate;
    const profile = await buildStudentLearningProfile(userId);
    let targetMeta;
    let targetDifficulty;
    let adaptationReason;

    if (mode === 'smart') {
      const plan = selectSmartPracticeTarget(profile, subjectSlug || 'all');
      targetMeta = findTopicMeta(plan.topic.subject_slug, plan.topic.topic_slug);
      targetDifficulty = difficulty || plan.difficulty;
      adaptationReason = plan.reason;
    } else {
      targetMeta = findTopicMeta(subjectSlug, topicSlug);
      if (!targetMeta) throw new Error('Selected topic not found.');
      targetDifficulty = difficulty || targetMeta.difficulty_level || 'Medium';
      adaptationReason = `Standard practice for ${targetMeta.topic_name} (${targetDifficulty}).`;
    }

    const allTopicQs = await getTopicQuestions(targetMeta);
    let selected = allTopicQs.filter((q) => q.difficulty === targetDifficulty).slice(0, count);
    let aiGeneratedUsed = false;

    if (preferAi && ai.isConfigured() && ai.isOnline() && (mode === 'smart' || selected.length < count)) {
      try {
        const ctx = await getTopicLearningContext(userId, targetMeta.subject_slug, targetMeta.slug);
        const needed = mode === 'smart' ? count : Math.max(1, count - selected.length);
        const gen = await ai.generateQuestions(targetMeta.subject_name, targetMeta.topic_name, targetDifficulty, needed, ctx);
        const savedList = [];
        for (let i = 0; i < gen.length; i++) {
          const item = {
            ...gen[i],
            id: `ai-${targetMeta.slug}-${Date.now()}-${i}`,
            subject_slug: targetMeta.subject_slug,
            subject_name: targetMeta.subject_name,
            topic_slug: targetMeta.slug,
            topic_name: targetMeta.topic_name,
            source: 'gemini'
          };
          await storage.putItem('customQuestions', item);
          savedList.push(item);
        }
        if (savedList.length > 0) {
          aiGeneratedUsed = true;
          selected = mode === 'smart' ? savedList : selected.concat(savedList).slice(0, count);
        }
      } catch (_) {
        // Gracefully fall back to local / offline question bank
      }
    }

    if (selected.length < count) {
      const seen = new Set(selected.map((q) => q.id));
      for (const q of allTopicQs) {
        if (!seen.has(q.id) && selected.length < count) {
          selected.push(q);
          seen.add(q.id);
        }
      }
    }

    return {
      mode,
      adaptationReason,
      aiGeneratedUsed,
      targetTopic: {
        slug: targetMeta.slug,
        topic_name: targetMeta.topic_name,
        subject_slug: targetMeta.subject_slug,
        subject_name: targetMeta.subject_name,
        difficulty: targetDifficulty
      },
      questions: selected
    };
  }

  window.StudyMate.engine = {
    classifyTopicStatus,
    getTopicLearningContext,
    evaluateAndRecordAttempt,
    markLessonComplete,
    logStudySession,
    setGermanVocabFamiliarity,
    getGermanVocabMap,
    buildStudentLearningProfile,
    getPersonalizedInsights,
    preparePracticeSession,
    getTopicQuestions,
    findTopicMeta
  };
})();
