import { Plus, Trash2 } from 'lucide-react';
import { useCampaign } from '../../context/CampaignContext';

export function LogicSection({ question, questionIndex }) {
  const { state, dispatch } = useCampaign();
  const questions = state.content.questions;
  const rules = question.logicRules || [];

  function addRule() {
    dispatch({
      type: 'ADD_LOGIC_RULE',
      payload: { questionId: question.id },
    });
  }

  function updateRule(ruleId, patch) {
    dispatch({
      type: 'UPDATE_LOGIC_RULE',
      payload: { questionId: question.id, ruleId, patch },
    });
  }

  function deleteRule(ruleId) {
    dispatch({
      type: 'DELETE_LOGIC_RULE',
      payload: { questionId: question.id, ruleId },
    });
  }

  return (
    <div className="logic-box">
      <div className="logic-box__header">
        <div>
          <h4 className="logic-box__title">Conditional Logic</h4>
          <p className="logic-box__hint">
            Redirect respondents in the live preview when a specific option is selected.
          </p>
        </div>

        <button
          type="button"
          className="btn btn--sm btn--secondary"
          onClick={addRule}
        >
          <Plus size={14} aria-hidden="true" />
          Add Condition
        </button>
      </div>

      {rules.length === 0 ? (
        <p className="empty-hint">
          No conditions added. Default flow moves to the next question or Thank You page.
        </p>
      ) : (
        <div className="logic-rules-list">
          {rules.map((rule, idx) => (
            <div key={rule.id} className="logic-rule-row">
              <span className="logic-rule-row__label">If Q{questionIndex + 1} option is</span>

              <select
                className="field-select field-select--compact"
                aria-label={`Condition ${idx + 1} option`}
                value={rule.optionId}
                onChange={(e) => updateRule(rule.id, { optionId: e.target.value })}
              >
                {question.options.map((opt, optIdx) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.text || `Option ${optIdx + 1}`}
                  </option>
                ))}
              </select>

              <span className="logic-rule-row__label">go to</span>

              <select
                className="field-select field-select--compact"
                aria-label={`Condition ${idx + 1} target`}
                value={rule.target}
                onChange={(e) => updateRule(rule.id, { target: e.target.value })}
              >
                <option value="next">Next Question (Default)</option>
                {questions.map((targetQ, targetIdx) => {
                  if (targetQ.id === question.id) return null;
                  return (
                    <option key={targetQ.id} value={`question:${targetIdx}`}>
                      Question {targetIdx + 1}
                    </option>
                  );
                })}
                <option value="thank_you">Thank You Page</option>
              </select>

              <button
                type="button"
                className="icon-btn icon-btn--danger"
                aria-label={`Remove condition ${idx + 1}`}
                onClick={() => deleteRule(rule.id)}
              >
                <Trash2 size={14} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
