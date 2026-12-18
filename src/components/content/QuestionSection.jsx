import { Plus, Trash2 } from 'lucide-react';
import { useCampaign } from '../../context/CampaignContext';
import { LogicSection } from './LogicSection';

export function QuestionSection({ question, index }) {
  const { dispatch } = useCampaign();
  const canDeleteOption = question.options.length > 2;

  function updateField(field, value) {
    dispatch({
      type: 'UPDATE_QUESTION_FIELD',
      payload: { questionId: question.id, field, value },
    });
  }

  return (
    <section
      className="panel-card"
      aria-labelledby={`question-heading-${question.id}`}
    >
      <div className="panel-card__header">
        <div>
          <span className="badge">Page {index + 1}</span>
          <h3 id={`question-heading-${question.id}`} className="panel-card__title">
            Question {index + 1}
          </h3>
        </div>
        <button
          type="button"
          className="btn btn--sm btn--ghost"
          onClick={() =>
            dispatch({ type: 'SET_PREVIEW_PAGE', payload: index })
          }
        >
          Preview Page
        </button>
      </div>

      <div className="field-grid">
        <div className="field-row">
          <label htmlFor={`q-title-${question.id}`} className="field-label">
            Question Title
          </label>
          <input
            id={`q-title-${question.id}`}
            type="text"
            className="field-input"
            value={question.title}
            onChange={(e) => updateField('title', e.target.value)}
            placeholder="Enter question title"
          />
        </div>

        <div className="field-row">
          <label htmlFor={`q-subtitle-${question.id}`} className="field-label">
            Subtitle / Description
          </label>
          <textarea
            id={`q-subtitle-${question.id}`}
            className="field-textarea"
            rows={2}
            value={question.subtitle}
            onChange={(e) => updateField('subtitle', e.target.value)}
            placeholder="Optional context for respondents"
          />
        </div>
      </div>

      <div className="options-block">
        <div className="options-block__header">
          <div>
            <h4 className="options-block__title">Options</h4>
            <p className="field-hint">
              Minimum 2 options required. Add as many options as needed.
            </p>
          </div>
          <button
            type="button"
            className="btn btn--sm btn--secondary"
            onClick={() =>
              dispatch({
                type: 'ADD_OPTION',
                payload: { questionId: question.id },
              })
            }
          >
            <Plus size={14} aria-hidden="true" />
            Add Option
          </button>
        </div>

        <div className="options-list">
          {question.options.map((opt, optIndex) => (
            <div key={opt.id} className="option-edit-row">
              <span className="option-edit-row__index">{optIndex + 1}</span>
              <input
                type="text"
                className="field-input"
                aria-label={`Question ${index + 1} option ${optIndex + 1}`}
                value={opt.text}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_OPTION_TEXT',
                    payload: {
                      questionId: question.id,
                      optionId: opt.id,
                      text: e.target.value,
                    },
                  })
                }
                placeholder={`Option ${optIndex + 1}`}
              />
              <button
                type="button"
                className="icon-btn icon-btn--danger"
                aria-label={`Delete option ${optIndex + 1}`}
                disabled={!canDeleteOption}
                title={
                  canDeleteOption
                    ? 'Delete option'
                    : 'At least 2 options are required'
                }
                onClick={() =>
                  dispatch({
                    type: 'DELETE_OPTION',
                    payload: {
                      questionId: question.id,
                      optionId: opt.id,
                    },
                  })
                }
              >
                <Trash2 size={14} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="toggles-row">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={Boolean(question.allowMultiple)}
            onChange={(e) => updateField('allowMultiple', e.target.checked)}
          />
          <span>Allow multiple selections</span>
        </label>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={Boolean(question.additionalComments)}
            onChange={(e) => updateField('additionalComments', e.target.checked)}
          />
          <span>Additional Comments</span>
        </label>
      </div>

      {question.additionalComments && (
        <div className="field-row">
          <label
            htmlFor={`q-comment-placeholder-${question.id}`}
            className="field-label"
          >
            Comment Field Placeholder
          </label>
          <input
            id={`q-comment-placeholder-${question.id}`}
            type="text"
            className="field-input"
            value={question.commentPlaceholder || ''}
            onChange={(e) => updateField('commentPlaceholder', e.target.value)}
            placeholder="Share any additional thoughts..."
          />
        </div>
      )}

      <div className="field-row">
        <label htmlFor={`q-btn-${question.id}`} className="field-label">
          Submit / CTA Button Text
        </label>
        <input
          id={`q-btn-${question.id}`}
          type="text"
          className="field-input"
          value={question.buttonText}
          onChange={(e) => updateField('buttonText', e.target.value)}
          placeholder="Next"
        />
      </div>

      <LogicSection question={question} questionIndex={index} />
    </section>
  );
}
