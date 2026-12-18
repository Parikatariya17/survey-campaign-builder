import {
  createBoxSpacing,
  createOption,
  createQuestion,
  initialCampaignState,
} from './initialCampaignState';

function clampInt(value, min, max, fallback) {
  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed)) return fallback;
  return Math.min(max, Math.max(min, parsed));
}

function clampFloat(value, min, max, fallback) {
  const parsed = Number.parseFloat(value);
  if (Number.isNaN(parsed)) return fallback;
  return Math.min(max, Math.max(min, parsed));
}

function updateByPath(obj, path, value) {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  const current = obj && typeof obj === 'object' ? obj[head] : undefined;
  return {
    ...obj,
    [head]: updateByPath(current, rest, value),
  };
}

function updateQuestion(questions, questionId, updater) {
  return questions.map((q) => (q.id === questionId ? updater(q) : q));
}

export function campaignReducer(state, action) {
  switch (action.type) {
    case 'SET_ACTIVE_TAB':
      return {
        ...state,
        activeTab: action.payload === 'styling' ? 'styling' : 'content',
      };

    case 'SET_PREVIEW_PAGE': {
      const maxIndex = Math.max(0, state.content.questions.length - 1);
      const nextIndex = clampInt(action.payload, 0, maxIndex, 0);
      return {
        ...state,
        previewPageIndex: nextIndex,
        previewSubmitted: false,
        previewDismissed: false,
      };
    }

    case 'SET_PREVIEW_SUBMITTED':
      return {
        ...state,
        previewSubmitted: Boolean(action.payload),
        previewDismissed: false,
      };

    case 'SET_PREVIEW_DISMISSED':
      return {
        ...state,
        previewDismissed: Boolean(action.payload),
      };

    case 'RESTART_PREVIEW':
      return {
        ...state,
        previewPageIndex: 0,
        previewSubmitted: false,
        previewDismissed: false,
      };

    case 'RESET_CAMPAIGN':
      return {
        ...initialCampaignState,
        content: {
          ...initialCampaignState.content,
          questions: [createQuestion(0), createQuestion(1)],
        },
      };

    case 'SET_PAGE_COUNT': {
      const nextCount = clampInt(action.payload, 1, 20, state.content.pageCount);
      const currentQuestions = state.content.questions;
      let nextQuestions;

      if (nextCount > currentQuestions.length) {
        const additions = Array.from(
          { length: nextCount - currentQuestions.length },
          (_, idx) => createQuestion(currentQuestions.length + idx)
        );
        nextQuestions = [...currentQuestions, ...additions];
      } else {
        nextQuestions = currentQuestions.slice(0, nextCount);
      }

      return {
        ...state,
        previewPageIndex: Math.min(state.previewPageIndex, nextCount - 1),
        previewSubmitted: false,
        content: {
          ...state.content,
          pageCount: nextCount,
          questions: nextQuestions,
        },
      };
    }

    case 'UPDATE_QUESTION_FIELD': {
      const { questionId, field, value } = action.payload;
      return {
        ...state,
        content: {
          ...state.content,
          questions: updateQuestion(state.content.questions, questionId, (q) => ({
            ...q,
            [field]: value,
          })),
        },
      };
    }

    case 'ADD_OPTION': {
      const { questionId } = action.payload;
      return {
        ...state,
        content: {
          ...state.content,
          questions: updateQuestion(state.content.questions, questionId, (q) => {
            const nextNum = q.options.length + 1;
            const id = `opt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
            return {
              ...q,
              options: [...q.options, createOption(id, `Option ${nextNum}`)],
            };
          }),
        },
      };
    }

    case 'UPDATE_OPTION_TEXT': {
      const { questionId, optionId, text } = action.payload;
      return {
        ...state,
        content: {
          ...state.content,
          questions: updateQuestion(state.content.questions, questionId, (q) => ({
            ...q,
            options: q.options.map((opt) =>
              opt.id === optionId ? { ...opt, text } : opt
            ),
          })),
        },
      };
    }

    case 'DELETE_OPTION': {
      const { questionId, optionId } = action.payload;
      return {
        ...state,
        content: {
          ...state.content,
          questions: updateQuestion(state.content.questions, questionId, (q) => {
            if (q.options.length <= 2) return q;
            const filteredOptions = q.options.filter((opt) => opt.id !== optionId);
            const cleanedRules = q.logicRules.filter(
              (rule) => rule.optionId !== optionId
            );
            return {
              ...q,
              options: filteredOptions,
              logicRules: cleanedRules,
            };
          }),
        },
      };
    }

    case 'ADD_LOGIC_RULE': {
      const { questionId } = action.payload;
      return {
        ...state,
        content: {
          ...state.content,
          questions: updateQuestion(state.content.questions, questionId, (q) => {
            const defaultOptionId = q.options[0]?.id || '';
            const rule = {
              id: `rule-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              optionId: defaultOptionId,
              target: 'next', // 'next' | 'thank_you' | `question:${index}`
            };
            return {
              ...q,
              logicRules: [...q.logicRules, rule],
            };
          }),
        },
      };
    }

    case 'UPDATE_LOGIC_RULE': {
      const { questionId, ruleId, patch } = action.payload;
      return {
        ...state,
        content: {
          ...state.content,
          questions: updateQuestion(state.content.questions, questionId, (q) => ({
            ...q,
            logicRules: q.logicRules.map((rule) =>
              rule.id === ruleId ? { ...rule, ...patch } : rule
            ),
          })),
        },
      };
    }

    case 'DELETE_LOGIC_RULE': {
      const { questionId, ruleId } = action.payload;
      return {
        ...state,
        content: {
          ...state.content,
          questions: updateQuestion(state.content.questions, questionId, (q) => ({
            ...q,
            logicRules: q.logicRules.filter((rule) => rule.id !== ruleId),
          })),
        },
      };
    }

    case 'UPDATE_THANK_YOU': {
      return {
        ...state,
        content: {
          ...state.content,
          thankYou: {
            ...state.content.thankYou,
            ...action.payload,
          },
        },
      };
    }

    case 'SET_THANK_YOU_MEDIA': {
      return {
        ...state,
        content: {
          ...state.content,
          thankYou: {
            ...state.content.thankYou,
            media: {
              ...state.content.thankYou.media,
              ...action.payload,
            },
          },
        },
      };
    }

    case 'CLEAR_THANK_YOU_MEDIA': {
      return {
        ...state,
        content: {
          ...state.content,
          thankYou: {
            ...state.content.thankYou,
            media: {
              kind: 'none',
              name: '',
              url: '',
              lottieData: null,
              error: '',
            },
          },
        },
      };
    }

    case 'UPDATE_STYLING_PATH': {
      const { path, value } = action.payload;
      if (!Array.isArray(path) || path.length === 0) return state;
      return {
        ...state,
        styling: updateByPath(state.styling, path, value),
      };
    }

    case 'UPDATE_BOX_SPACING': {
      const { path, side, value } = action.payload;
      const numericValue = clampInt(value, -200, 300, 0);
      const currentBox = path.reduce((acc, key) => acc?.[key], state.styling);
      const nextBox = {
        ...createBoxSpacing(),
        ...(currentBox || {}),
        [side]: numericValue,
      };
      return {
        ...state,
        styling: updateByPath(state.styling, path, nextBox),
      };
    }

    case 'UPDATE_APPEARANCE_DELAY': {
      const delay = clampFloat(action.payload, 0, 30, 0);
      return {
        ...state,
        styling: {
          ...state.styling,
          appearance: {
            ...state.styling.appearance,
            displayDelaySec: delay,
          },
        },
      };
    }

    case 'UPDATE_BACKDROP_OPACITY': {
      const opacity = clampFloat(action.payload, 0, 1, 0.45);
      return {
        ...state,
        styling: {
          ...state.styling,
          appearance: {
            ...state.styling.appearance,
            backdropOpacity: opacity,
          },
        },
      };
    }

    default:
      return state;
  }
}
