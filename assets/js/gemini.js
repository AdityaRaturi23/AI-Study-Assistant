window.StudyMate = window.StudyMate || {};

/**
 * Direct browser Gemini REST API client (Fetch API) + deterministic answer checker,
 * mistake analyzer, and adaptive recommendation engine.
 *
 * SECURITY NOTE: Calling Gemini directly from frontend JavaScript exposes the API key
 * in browser memory/storage/network requests. Use only for local development testing;
 * deploy a server-side proxy for public or production websites.
 */
(function () {
  const API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
  const REQUEST_TIMEOUT_MS = 35000;

  const MISTAKE_CATEGORIES = {
    Mathematics: [
      'Conceptual misunderstanding',
      'Incorrect formula selection',
      'Calculation error',
      'Sign error',
      'Algebraic manipulation error',
      'Incomplete solution',
      'Incorrect final answer'
    ],
    Physics: [
      'Conceptual misunderstanding',
      'Incorrect formula',
      'Unit conversion error',
      'Calculation error',
      'Incorrect interpretation of the question',
      'Incorrect application of physical laws'
    ],
    German: [
      'Incorrect article',
      'Incorrect verb conjugation',
      'Incorrect word order',
      'Vocabulary error',
      'Case confusion',
      'Spelling error',
      'Incorrect preposition',
      'Grammar misunderstanding'
    ]
  };

  function isConfigured() {
    return Boolean(window.StudyMate.storage.getApiKeyPref());
  }

  function isOnline() {
    return typeof navigator === 'undefined' ? true : navigator.onLine !== false;
  }

  function stripJsonFences(text) {
    let cleaned = String(text || '').trim();
    if (cleaned.startsWith('```')) {
      cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
    }
    return cleaned;
  }

  async function callGemini({ prompt, systemInstruction = '', expectJson = false, temperature = 0.4 }) {
    const apiKey = window.StudyMate.storage.getApiKeyPref();
    if (!apiKey) {
      throw new Error('GEMINI_NO_KEY: No Gemini API key configured. Add a test key in Settings -> AI Configuration or assets/js/config.js.');
    }
    if (!isOnline()) {
      throw new Error('GEMINI_OFFLINE: No internet connection detected. Offline lessons and local practice remain available.');
    }

    const primaryModel = window.StudyMate.storage.getModelPref();
    const fallbacks = window.StudyMateConfig?.FALLBACK_MODELS || ['gemini-flash-latest', 'gemini-3.5-flash-lite'];
    const models = [...new Set([primaryModel, ...fallbacks])];

    let lastErr = null;
    for (const model of models) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

      try {
        const body = {
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: {
            temperature,
            ...(expectJson ? { responseMimeType: 'application/json' } : {})
          }
        };
        if (systemInstruction) {
          body.systemInstruction = { parts: [{ text: systemInstruction }] };
        }

        const res = await fetch(`${API_BASE}/${encodeURIComponent(model)}:generateContent`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey
          },
          body: JSON.stringify(body),
          signal: controller.signal
        });

        clearTimeout(timer);

        if (!res.ok) {
          const errBody = await res.json().catch(() => ({}));
          const msg = errBody?.error?.message || `HTTP ${res.status}`;
          lastErr = new Error(`GEMINI_HTTP_${res.status}: ${msg}`);
          if (res.status === 503 || res.status === 429 || res.status === 404) {
            continue;
          }
          throw lastErr;
        }

        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        if (!text.trim()) {
          throw new Error('GEMINI_EMPTY_RESPONSE: Gemini returned an empty response.');
        }

        if (!expectJson) return text.trim();

        try {
          return JSON.parse(stripJsonFences(text));
        } catch (parseErr) {
          throw new Error(`GEMINI_INVALID_JSON: ${parseErr.message}`);
        }
      } catch (err) {
        clearTimeout(timer);
        if (err.name === 'AbortError') {
          lastErr = new Error('GEMINI_TIMEOUT: Request timed out. Please try again.');
          continue;
        }
        if (err.message && (err.message.includes('Failed to fetch') || err.message.includes('NetworkError'))) {
          throw new Error('GEMINI_NETWORK_ERROR: Cannot reach Google Gemini API. Check your internet connection.');
        }
        lastErr = err;
        if (String(err.message).startsWith('GEMINI_HTTP_503') || String(err.message).startsWith('GEMINI_HTTP_429') || String(err.message).startsWith('GEMINI_HTTP_404')) {
          continue;
        }
        throw err;
      }
    }

    throw lastErr || new Error('GEMINI_UNAVAILABLE: Unable to reach Gemini.');
  }

  function formatLearningContext(ctx = {}) {
    const parts = [];
    if (ctx.topicAccuracy !== null && ctx.topicAccuracy !== undefined) {
      parts.push(`Current topic accuracy: ${Math.round(ctx.topicAccuracy)}%`);
    }
    if (ctx.difficulty) parts.push(`Difficulty preference: ${ctx.difficulty}`);
    if (ctx.germanLevel) parts.push(`German level: ${ctx.germanLevel}`);
    if (Array.isArray(ctx.topMistakeCategories) && ctx.topMistakeCategories.length > 0) {
      parts.push(`Repeated mistake types: ${ctx.topMistakeCategories.map((m) => `${m.category} (${m.count}x)`).join(', ')}`);
    }
    if (Array.isArray(ctx.recentMistakes) && ctx.recentMistakes.length > 0) {
      parts.push(`Recent mistakes: ${ctx.recentMistakes.slice(0, 3).map((m) => `${m.mistakeCategory}: ${m.explanation}`).join(' | ')}`);
    }
    return parts.join('\n') || 'No prior student history yet.';
  }

  async function explainConcept(subject, topic, question, learningContext = {}) {
    const { storage } = window.StudyMate;
    const cacheable = !learningContext?.recentMistakes?.length && String(question || '').length < 160;
    const cacheKey = `explain:${subject}:${topic}:${String(question || '').trim().toLowerCase()}`;
    if (cacheable) {
      const cached = await storage.getByKey('aiCache', cacheKey);
      if (cached?.response?.explanation) return { ...cached.response, cached: true };
    }

    const systemInstruction = `You are StudyMate AI, a patient, encouraging high-school tutor for ${subject}. Teach step-by-step with clear conceptual intuition and Socratic guidance. Never simply dump final answers without explaining why.`;
    const prompt = `Subject: ${subject}\nTopic: ${topic}\nStudent Context:\n${formatLearningContext(learningContext)}\n\nStudent Question:\n${question}\n\nProvide a clear explanation tailored to the student's level and end with one check-in question.`;

    const explanation = await callGemini({ prompt, systemInstruction, expectJson: false, temperature: 0.45 });
    const result = { explanation, subject, topic };
    if (cacheable) {
      await storage.putItem('aiCache', { cacheKey, response: result, createdAt: new Date().toISOString() }).catch(() => {});
    }
    return result;
  }

  async function generateQuestions(subject, topic, difficulty = 'Medium', count = 3, learningContext = {}) {
    const safeCount = Math.min(Math.max(parseInt(count, 10) || 3, 1), 8);
    const safeDiff = ['Easy', 'Medium', 'Hard'].includes(difficulty) ? difficulty : 'Medium';

    const systemInstruction = `You are an expert high-school curriculum author for ${subject}. Return ONLY valid JSON.`;
    const prompt = `Generate ${safeCount} ${safeDiff} practice questions for:\nSubject: ${subject}\nTopic: ${topic}\n\nStudent Learning Memory:\n${formatLearningContext(learningContext)}\n\nReturn JSON:\n{\n  "questions": [\n    {\n      "question_text": "string",\n      "question_type": "mcq" | "numerical" | "text",\n      "options": ["opt1", "opt2", "opt3", "opt4"],\n      "correct_answer": "exact string matching one option for mcq, or exact number/word",\n      "accepted_answers": ["variant1"],\n      "hint": "one helpful guiding hint",\n      "explanation": "clear step-by-step solution",\n      "difficulty": "${safeDiff}"\n    }\n  ]\n}`;

    const raw = await callGemini({ prompt, systemInstruction, expectJson: true, temperature: 0.6 });
    if (!raw || !Array.isArray(raw.questions)) {
      throw new Error('GEMINI_SCHEMA_ERROR: questions array missing.');
    }

    const valid = raw.questions
      .filter((q) => q && typeof q.question_text === 'string' && typeof q.correct_answer === 'string' && q.correct_answer.trim())
      .slice(0, safeCount)
      .map((q) => {
        const qType = ['mcq', 'numerical', 'text', 'expression'].includes(q.question_type) ? q.question_type : 'mcq';
        const options = qType === 'mcq' && Array.isArray(q.options) && q.options.length >= 2 ? q.options.map(String) : null;
        return {
          question_text: q.question_text.trim(),
          question_type: options ? 'mcq' : (qType === 'mcq' ? 'text' : qType),
          options,
          correct_answer: String(q.correct_answer).trim(),
          accepted_answers: Array.isArray(q.accepted_answers) ? q.accepted_answers.map(String) : [String(q.correct_answer).trim()],
          hint: String(q.hint || 'Break the problem down step by step.').trim(),
          explanation: String(q.explanation || '').trim(),
          difficulty: ['Easy', 'Medium', 'Hard'].includes(q.difficulty) ? q.difficulty : safeDiff
        };
      });

    if (valid.length === 0) throw new Error('GEMINI_SCHEMA_ERROR: no valid questions generated.');
    return valid;
  }

  async function analyseMistake({ subject, topic, question, studentAnswer, correctAnswer, workingSteps = '', difficulty = 'Medium', learningContext = {} }) {
    const allowed = MISTAKE_CATEGORIES[subject] || MISTAKE_CATEGORIES.Mathematics;
    const systemInstruction = `You are a diagnostic AI tutor for ${subject}. Return ONLY valid JSON.`;
    const prompt = `Subject: ${subject}\nTopic: ${topic}\nDifficulty: ${difficulty}\nQuestion: ${question}\nCorrect Answer: ${correctAnswer}\nStudent Answer: ${studentAnswer}\nStudent Working: ${workingSteps || '(not provided)'}\n\nPrior Context:\n${formatLearningContext(learningContext)}\n\nAllowed mistakeCategory values:\n${allowed.map((c) => `- ${c}`).join('\n')}\n\nReturn JSON:\n{\n  "subject": "${subject}",\n  "topic": "${topic}",\n  "isCorrect": boolean,\n  "mistakeCategory": "one of the allowed categories or 'None'",\n  "explanation": "1-2 sentence explanation",\n  "conceptualUnderstanding": "Strong" | "Partial" | "Needs Foundation",\n  "recommendedAction": "specific next step",\n  "difficulty": "${difficulty}"\n}`;

    const data = await callGemini({ prompt, systemInstruction, expectJson: true, temperature: 0.25 });
    if (!data || typeof data.explanation !== 'string' || typeof data.recommendedAction !== 'string') {
      throw new Error('GEMINI_SCHEMA_ERROR: invalid mistake analysis payload.');
    }

    const category = data.isCorrect
      ? 'None'
      : (allowed.find((c) => c.toLowerCase() === String(data.mistakeCategory || '').toLowerCase()) || allowed[0]);

    return {
      subject,
      topic,
      isCorrect: Boolean(data.isCorrect),
      mistakeCategory: category,
      explanation: data.explanation.trim(),
      conceptualUnderstanding: ['Strong', 'Partial', 'Needs Foundation'].includes(data.conceptualUnderstanding) ? data.conceptualUnderstanding : 'Partial',
      recommendedAction: data.recommendedAction.trim(),
      difficulty: ['Easy', 'Medium', 'Hard'].includes(data.difficulty) ? data.difficulty : difficulty
    };
  }

  async function generatePersonalisedRecommendations(profileSummary) {
    const systemInstruction = 'You are StudyMate AI learning strategist. Return ONLY valid JSON grounded strictly in the provided metrics.';
    const prompt = `Student Profile:\n${JSON.stringify(profileSummary)}\n\nReturn JSON:\n{\n  "motivationalMessage": "1-2 encouraging sentences tailored to streak and progress",\n  "insights": [\n    {\n      "subject": "Mathematics" | "Physics" | "German" | "General",\n      "title": "short insight title",\n      "message": "1-2 sentence insight based on real accuracy or recurring mistake",\n      "priority": "high" | "medium" | "positive"\n    }\n  ],\n  "nextSteps": [\n    {\n      "subjectSlug": "mathematics" | "physics" | "german",\n      "topicSlug": "matching topic slug or empty string",\n      "action": "concise recommended action"\n    }\n  ]\n}`;

    const data = await callGemini({ prompt, systemInstruction, expectJson: true, temperature: 0.35 });
    if (!data || !Array.isArray(data.insights)) throw new Error('GEMINI_SCHEMA_ERROR: invalid recommendations.');
    return {
      motivationalMessage: String(data.motivationalMessage || 'Keep building momentum one concept at a time.').trim(),
      insights: data.insights.slice(0, 4).map((i) => ({
        subject: String(i.subject || 'General'),
        title: String(i.title || 'Learning Insight'),
        message: String(i.message || ''),
        priority: ['high', 'medium', 'positive'].includes(i.priority) ? i.priority : 'medium'
      })),
      nextSteps: Array.isArray(data.nextSteps) ? data.nextSteps.slice(0, 3) : []
    };
  }

  async function analyseGermanWriting(studentText, level = 'A1', learningContext = {}) {
    const cefr = level === 'A2' ? 'A2' : 'A1';
    const systemInstruction = `You are a supportive German teacher evaluating CEFR ${cefr} writing. Return ONLY valid JSON.`;
    const prompt = `Level: ${cefr}\nContext:\n${formatLearningContext(learningContext)}\n\nStudent Text:\n"${studentText}"\n\nReturn JSON:\n{\n  "correctedText": "corrected German text at ${cefr} level",\n  "overallFeedback": "1-2 sentence encouraging summary",\n  "categories": {\n    "grammar": "feedback",\n    "sentenceStructure": "feedback",\n    "vocabulary": "feedback",\n    "articleUsage": "feedback",\n    "spelling": "feedback"\n  },\n  "corrections": [\n    {\n      "original": "phrase",\n      "corrected": "corrected phrase",\n      "category": "Incorrect article" | "Incorrect verb conjugation" | "Incorrect word order" | "Vocabulary error" | "Case confusion" | "Spelling error" | "Incorrect preposition" | "Grammar misunderstanding",\n      "explanation": "simple explanation"\n    }\n  ]\n}`;

    const data = await callGemini({ prompt, systemInstruction, expectJson: true, temperature: 0.3 });
    if (!data || typeof data.correctedText !== 'string') throw new Error('GEMINI_SCHEMA_ERROR: invalid German writing output.');
    return data;
  }

  async function generateGermanConversation(level = 'A1', conversationContext = [], scenario = 'Introducing yourself') {
    const cefr = level === 'A2' ? 'A2' : 'A1';
    const systemInstruction = `You are a friendly German conversation partner at CEFR ${cefr} level. Keep replies short, natural, and gently correct mistakes. Return ONLY valid JSON.`;
    const historyText = (conversationContext || []).slice(-8).map((m) => `${m.role === 'user' ? 'Student' : 'Partner'}: ${m.text}`).join('\n');
    const prompt = `Scenario: ${scenario}\nLevel: ${cefr}\nDialogue:\n${historyText || '(Start the conversation with a friendly German greeting)'}\n\nReturn JSON:\n{\n  "replyGerman": "1-3 sentences in ${cefr} German + a follow-up question",\n  "englishTranslation": "English translation",\n  "gentleCorrection": "corrected German sentence if student made a mistake, else ''",\n  "correctionExplanation": "brief friendly explanation, else ''"\n}`;

    const data = await callGemini({ prompt, systemInstruction, expectJson: true, temperature: 0.55 });
    if (!data || typeof data.replyGerman !== 'string') throw new Error('GEMINI_SCHEMA_ERROR: invalid German conversation output.');
    return data;
  }

  async function generateTopicRevision(weakTopics = [], previousMistakes = []) {
    const systemInstruction = 'You are StudyMate AI creating a focused revision plan. Return ONLY valid JSON.';
    const prompt = `Weak Topics: ${JSON.stringify(weakTopics)}\nRecent Mistakes: ${JSON.stringify(previousMistakes.slice(0, 6))}\n\nReturn JSON:\n{\n  "summary": "2-sentence overview",\n  "revisionModules": [\n    {\n      "topic": "topic name",\n      "keyRule": "essential rule or formula",\n      "commonPitfall": "mistake pattern to avoid",\n      "miniExercise": "quick self-check question",\n      "miniAnswer": "concise answer"\n    }\n  ]\n}`;
    const data = await callGemini({ prompt, systemInstruction, expectJson: true, temperature: 0.35 });
    if (!data || !Array.isArray(data.revisionModules)) throw new Error('GEMINI_SCHEMA_ERROR: invalid revision plan.');
    return data;
  }

  async function chatWithTutor({ subject, topic, message, history = [], learningContext = {} }) {
    const systemInstruction = `You are StudyMate AI, a patient high-school tutor.\nSubject: ${subject || 'General Study'}\nTopic: ${topic || 'General'}\nTeach step-by-step, prioritise conceptual understanding over dumping final answers, and adapt using:\n${formatLearningContext(learningContext)}`;
    const recent = (history || []).slice(-8).map((m) => `${m.role === 'user' ? 'Student' : 'StudyMate AI'}: ${m.content}`).join('\n');
    const prompt = `${recent ? `Recent Conversation:\n${recent}\n\n` : ''}Student: ${message}\nStudyMate AI:`;
    return callGemini({ prompt, systemInstruction, expectJson: false, temperature: 0.5 });
  }

  // Deterministic Answer Checker
  function normalizeText(value) {
    return String(value || '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/[°]/g, '').replace(/[.!?]+$/, '');
  }

  function parseNumericValue(raw) {
    if (raw === null || raw === undefined) return null;
    let cleaned = String(raw).trim();
    if (!cleaned) return null;
    cleaned = cleaned.replace(/^[a-zA-Z]\s*=\s*/, '').trim();
    cleaned = cleaned.replace(/\s*(m\/s\^2|m\/s2|m\/s|km\/h|cm|mm|km|kg|g|hz|khz|rad\/s|n\/c|v\/m|n|j|w|v|a|s|k|c|pa|d|°|deg|degrees?)\s*$/i, '').trim();
    const fracMatch = cleaned.match(/^([+-]?\d+(?:\.\d+)?)\s*\/\s*([+-]?\d+(?:\.\d+)?)$/);
    if (fracMatch) {
      const den = Number(fracMatch[2]);
      if (den !== 0 && Number.isFinite(Number(fracMatch[1])) && Number.isFinite(den)) return Number(fracMatch[1]) / den;
    }
    const num = Number(cleaned.replace(/,/g, ''));
    return Number.isFinite(num) ? num : null;
  }

  function checkAnswerDeterministic(question, submittedAnswer, workingSteps = '') {
    const type = (question.question_type || 'mcq').toLowerCase();
    const submitted = String(submittedAnswer || '').trim();
    const expected = String(question.correct_answer || '').trim();
    const acceptedList = [expected].concat(Array.isArray(question.accepted_answers) ? question.accepted_answers.map(String) : []);

    if (!submitted && !workingSteps.trim()) return { isCorrect: false, needsAiEvaluation: false };

    if (type === 'mcq' || type === 'text') {
      const normSub = normalizeText(submitted);
      return { isCorrect: acceptedList.some((a) => normalizeText(a) === normSub), needsAiEvaluation: false };
    }

    if (type === 'numerical') {
      const normSub = normalizeText(submitted);
      if (acceptedList.some((a) => normalizeText(a) === normSub)) return { isCorrect: true, needsAiEvaluation: false };
      const subNum = parseNumericValue(submitted);
      if (subNum !== null) {
        for (const ans of acceptedList) {
          const expNum = parseNumericValue(ans);
          if (expNum !== null && Math.abs(subNum - expNum) <= Math.max(1e-3, Math.abs(expNum) * 0.005)) {
            return { isCorrect: true, needsAiEvaluation: false };
          }
        }
      }
      return { isCorrect: false, needsAiEvaluation: false };
    }

    if (type === 'step_by_step') {
      const normSub = normalizeText(submitted);
      if (acceptedList.some((a) => normalizeText(a) === normSub)) return { isCorrect: true, needsAiEvaluation: false };
      return { isCorrect: false, needsAiEvaluation: true };
    }

    const normSub = normalizeText(submitted);
    return { isCorrect: acceptedList.some((a) => normalizeText(a) === normSub), needsAiEvaluation: false };
  }

  function fallbackMistakeAnalysis({ subjectName, topicName, studentAnswer, correctAnswer, difficulty }) {
    const sub = String(studentAnswer || '').trim();
    const cor = String(correctAnswer || '').trim();
    let category = 'Conceptual misunderstanding';
    let explanation = `Your answer "${sub || '(blank)'}" differs from "${cor}". Review the topic rule and try again step by step.`;
    let action = `Review the solved examples in ${topicName} before attempting another ${difficulty.toLowerCase()} question.`;

    if (subjectName === 'Mathematics') {
      if (sub && cor && sub.replace(/^-/, '') === cor.replace(/^-/, '') && sub !== cor) {
        category = 'Sign error';
        explanation = `Your magnitude matches (${cor.replace(/^-/, '')}), but the positive/negative sign is reversed.`;
        action = 'Check negative signs carefully when distributing or rearranging equations.';
      } else if (/^[+-]?\d+(\.\d+)?$/.test(sub) && /^[+-]?\d+(\.\d+)?$/.test(cor)) {
        category = 'Calculation error';
        explanation = `Your numerical result (${sub}) differs from ${cor}. Re-verify intermediate arithmetic steps.`;
      }
    } else if (subjectName === 'Physics') {
      const sNum = parseFloat(sub);
      const cNum = parseFloat(cor);
      if (!Number.isNaN(sNum) && !Number.isNaN(cNum) && (Math.abs(sNum / 100 - cNum) < 0.01 || Math.abs(sNum * 100 - cNum) < 0.01 || Math.abs(sNum * 1000 - cNum) < 0.1)) {
        category = 'Unit conversion error';
        explanation = 'Your value is off by a factor of 100 or 1000, suggesting an SI unit conversion mismatch.';
        action = 'Convert all inputs to base SI units (m, kg, s) before calculating.';
      } else {
        category = 'Incorrect application of physical laws';
      }
    } else if (subjectName === 'German') {
      const articles = ['der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer'];
      if (articles.includes(sub.toLowerCase()) || articles.includes(cor.toLowerCase())) {
        category = 'Incorrect article';
        explanation = `Expected article "${cor}" instead of "${sub}" based on noun gender and case.`;
        action = 'Review noun gender (der/die/das) and whether the context uses nominative, accusative, or dative.';
      } else {
        category = 'Grammar misunderstanding';
      }
    }

    return {
      subject: subjectName,
      topic: topicName,
      isCorrect: false,
      mistakeCategory: category,
      explanation,
      conceptualUnderstanding: 'Partial',
      recommendedAction: action,
      difficulty,
      source: 'offline-fallback'
    };
  }

  window.StudyMate.ai = {
    isConfigured,
    isOnline,
    explainConcept,
    generateQuestions,
    analyseMistake,
    generatePersonalisedRecommendations,
    analyseGermanWriting,
    generateGermanConversation,
    generateTopicRevision,
    chatWithTutor,
    checkAnswerDeterministic,
    fallbackMistakeAnalysis
  };
})();
