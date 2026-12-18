import { useEffect, useState } from 'react';
import { useCampaign } from '../../context/CampaignContext';
import { resolveNextDestination } from '../../utils/logicEngine';
import { QuestionSlide } from './QuestionSlide';
import { ThankYouSlide } from './ThankYouSlide';

export function SurveyRunner({ onClose }) {
  const { state, dispatch } = useCampaign();
  const { questions, thankYou } = state.content;

  const [answersByQuestion, setAnswersByQuestion] = useState({});
  const [commentsByQuestion, setCommentsByQuestion] = useState({});

  const clampedIndex = Math.min(
    Math.max(0, state.previewPageIndex),
    Math.max(0, questions.length - 1)
  );
  const activeQuestion = questions[clampedIndex];

  useEffect(() => {
    if (state.previewPageIndex === 0 && !state.previewSubmitted) {
      setAnswersByQuestion({});
      setCommentsByQuestion({});
    }
  }, [state.previewPageIndex, state.previewSubmitted]);

  function handleToggleOption(questionId, optionId, allowMultiple) {
    setAnswersByQuestion((prev) => {
      const current = prev[questionId] || [];
      if (allowMultiple) {
        const exists = current.includes(optionId);
        return {
          ...prev,
          [questionId]: exists
            ? current.filter((id) => id !== optionId)
            : [...current, optionId],
        };
      }
      return {
        ...prev,
        [questionId]: current[0] === optionId ? [] : [optionId],
      };
    });
  }

  function handleCommentChange(questionId, value) {
    setCommentsByQuestion((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  }

  function handleSubmitQuestion() {
    if (!activeQuestion) return;

    const selectedIds = answersByQuestion[activeQuestion.id] || [];
    const destination = resolveNextDestination(
      activeQuestion,
      clampedIndex,
      questions.length,
      selectedIds
    );

    if (destination.type === 'question') {
      dispatch({ type: 'SET_PREVIEW_PAGE', payload: destination.index });
      return;
    }

    if (thankYou?.enabled) {
      dispatch({ type: 'SET_PREVIEW_SUBMITTED', payload: true });
    } else {
      dispatch({ type: 'RESTART_PREVIEW' });
    }
  }

  function handleRestart() {
    setAnswersByQuestion({});
    setCommentsByQuestion({});
    dispatch({ type: 'RESTART_PREVIEW' });
  }

  if (state.previewSubmitted && thankYou?.enabled) {
    return <ThankYouSlide onRestart={handleRestart} onClose={onClose} />;
  }

  if (!activeQuestion) {
    return (
      <div className="preview-slide">
        <p className="empty-hint">No survey questions configured.</p>
      </div>
    );
  }

  return (
    <QuestionSlide
      question={activeQuestion}
      pageIndex={clampedIndex}
      totalPages={questions.length}
      selectedOptionIds={answersByQuestion[activeQuestion.id] || []}
      commentValue={commentsByQuestion[activeQuestion.id] || ''}
      onToggleOption={(optionId) =>
        handleToggleOption(
          activeQuestion.id,
          optionId,
          Boolean(activeQuestion.allowMultiple)
        )
      }
      onCommentChange={(value) => handleCommentChange(activeQuestion.id, value)}
      onSubmit={handleSubmitQuestion}
    />
  );
}
