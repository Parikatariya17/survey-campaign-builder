import { useCampaign } from '../../context/CampaignContext';

const PAGE_COUNT_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export function IntroSection() {
  const { state, dispatch } = useCampaign();
  const { pageCount, questions } = state.content;

  function handlePageCountChange(event) {
    dispatch({
      type: 'SET_PAGE_COUNT',
      payload: Number(event.target.value),
    });
  }

  return (
    <section className="panel-card" aria-labelledby="intro-heading">
      <div className="panel-card__header">
        <div>
          <h2 id="intro-heading" className="panel-card__title">
            Introduction Page
          </h2>
          <p className="panel-card__hint">
            Choose how many survey pages to generate. Questions sync to the preview immediately.
          </p>
        </div>
      </div>

      <div className="field-row">
        <label htmlFor="survey-page-count" className="field-label">
          Number of Survey Pages
        </label>
        <div className="intro-controls">
          <select
            id="survey-page-count"
            className="field-select"
            value={pageCount}
            onChange={handlePageCountChange}
          >
            {PAGE_COUNT_OPTIONS.map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? 'Page' : 'Pages'}
              </option>
            ))}
          </select>

          <div className="page-jump-pills" aria-label="Jump to question in preview">
            {questions.map((question, idx) => {
              const isCurrent =
                !state.previewSubmitted && state.previewPageIndex === idx;
              return (
                <button
                  key={question.id}
                  type="button"
                  className={`pill-btn ${isCurrent ? 'is-active' : ''}`}
                  onClick={() =>
                    dispatch({ type: 'SET_PREVIEW_PAGE', payload: idx })
                  }
                >
                  Q{idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
