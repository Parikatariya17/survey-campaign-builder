import { useCampaign } from '../../context/CampaignContext';
import {
  buildButtonCss,
  buildOptionStateCss,
  buildTypographyCss,
} from '../../utils/styleBuilders';
import { OptionRow } from './OptionRow';

export function QuestionSlide({
  question,
  pageIndex,
  totalPages,
  selectedOptionIds,
  commentValue,
  onToggleOption,
  onCommentChange,
  onSubmit,
}) {
  const { state } = useCampaign();
  const styling = state.styling;

  const titleCss = buildTypographyCss(styling.questionTitle);
  const subtitleCss = buildTypographyCss(styling.questionSubtitle);
  const commentCss = buildOptionStateCss(
    styling.additionalComment,
    styling.optionList
  );
  const ctaCss = buildButtonCss(styling.ctaButton);
  const optionSpacing = Number(styling.optionList?.optionSpacing) || 10;

  const ctaAlign = styling.ctaButton?.align || 'center';
  const ctaRowJustify =
    ctaAlign === 'left'
      ? 'flex-start'
      : ctaAlign === 'right'
        ? 'flex-end'
        : 'center';

  return (
    <div className="preview-slide">
      <div className="preview-progress">
        Step {pageIndex + 1} of {totalPages}
      </div>

      <h3 className="preview-question-title" style={titleCss}>
        {question.title || `Question ${pageIndex + 1}`}
      </h3>

      {question.subtitle && (
        <p className="preview-question-subtitle" style={subtitleCss}>
          {question.subtitle}
        </p>
      )}

      <div
        className="preview-options-list"
        style={{ gap: `${optionSpacing}px` }}
        role={question.allowMultiple ? 'group' : 'radiogroup'}
        aria-label={question.title}
      >
        {question.options.map((option, idx) => (
          <OptionRow
            key={option.id}
            option={option}
            index={idx}
            selected={selectedOptionIds.includes(option.id)}
            allowMultiple={Boolean(question.allowMultiple)}
            optionListStyle={styling.optionList}
            selectedStyle={styling.selectedOption}
            unselectedStyle={styling.unselectedOption}
            onToggle={onToggleOption}
          />
        ))}
      </div>

      {question.additionalComments && (
        <div className="preview-comment-wrap">
          <textarea
            rows={3}
            className="preview-comment-input"
            style={{
              ...commentCss,
              minHeight: '72px',
              padding: '10px 12px',
            }}
            value={commentValue}
            onChange={(e) => onCommentChange(e.target.value)}
            placeholder={
              question.commentPlaceholder || 'Share any additional thoughts...'
            }
            aria-label="Additional comments"
          />
        </div>
      )}

      <div
        className="preview-cta-row"
        style={{ justifyContent: ctaRowJustify }}
      >
        <button
          type="button"
          style={ctaCss}
          onClick={onSubmit}
        >
          {question.buttonText || 'Continue'}
        </button>
      </div>
    </div>
  );
}
