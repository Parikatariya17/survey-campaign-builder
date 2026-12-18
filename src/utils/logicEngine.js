export function resolveNextDestination(question, currentIndex, totalQuestions, selectedOptionIds) {
  const rules = Array.isArray(question?.logicRules) ? question.logicRules : [];
  const selectedSet = new Set(Array.isArray(selectedOptionIds) ? selectedOptionIds : []);

  const matchedRule = rules.find((rule) => rule?.optionId && selectedSet.has(rule.optionId));

  if (!matchedRule) {
    if (currentIndex + 1 < totalQuestions) {
      return { type: 'question', index: currentIndex + 1 };
    }
    return { type: 'thank_you' };
  }

  const target = matchedRule.target || 'next';

  if (target === 'thank_you') {
    return { type: 'thank_you' };
  }

  if (target.startsWith('question:')) {
    const rawIdx = Number.parseInt(target.split(':')[1], 10);
    if (Number.isInteger(rawIdx) && rawIdx >= 0 && rawIdx < totalQuestions) {
      return { type: 'question', index: rawIdx };
    }
  }

  if (currentIndex + 1 < totalQuestions) {
    return { type: 'question', index: currentIndex + 1 };
  }
  return { type: 'thank_you' };
}

export function formatLogicTargetLabel(target, questions) {
  if (target === 'thank_you') {
    return 'Thank You Page';
  }
  if (typeof target === 'string' && target.startsWith('question:')) {
    const idx = Number.parseInt(target.split(':')[1], 10);
    const q = questions?.[idx];
    if (q) {
      return `Question ${idx + 1}: ${q.title || 'Untitled'}`;
    }
  }
  return 'Next Question (Default)';
}
