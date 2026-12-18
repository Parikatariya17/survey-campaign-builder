import { Check } from 'lucide-react';
import { buildOptionStateCss } from '../../utils/styleBuilders';

export function OptionRow({
  option,
  index,
  selected,
  allowMultiple,
  optionListStyle,
  selectedStyle,
  unselectedStyle,
  onToggle,
}) {
  const mode = optionListStyle?.style || 'radio';
  const bulletSpacing = Number(optionListStyle?.bulletSpacing) || 10;

  const baseCss = buildOptionStateCss(
    selected ? selectedStyle : unselectedStyle,
    optionListStyle
  );

  const rowStyle = {
    ...baseCss,
    ...(mode === 'filled' && selected
      ? {
          backgroundColor: selectedStyle?.backgroundColor || '#111827',
          color: selectedStyle?.textColor || '#ffffff',
        }
      : null),
    ...(mode === 'alternative'
      ? {
          borderLeftWidth: '4px',
          borderLeftStyle: 'solid',
          borderLeftColor: selected
            ? selectedStyle?.borderColor || '#111827'
            : unselectedStyle?.borderColor || '#d1d5db',
        }
      : null),
  };

  const indicatorStyle = {
    marginRight: `${bulletSpacing}px`,
    borderColor: selected
      ? selectedStyle?.borderColor || '#111827'
      : unselectedStyle?.borderColor || '#9ca3af',
    backgroundColor: selected
      ? selectedStyle?.borderColor || '#111827'
      : 'transparent',
    color: selected ? selectedStyle?.backgroundColor || '#ffffff' : 'transparent',
    borderRadius:
      mode === 'checkbox' || allowMultiple ? '4px' : '9999px',
  };

  return (
    <button
      type="button"
      role={allowMultiple ? 'checkbox' : 'radio'}
      aria-checked={selected}
      className={`preview-option ${selected ? 'is-selected' : ''} mode-${mode}`}
      style={rowStyle}
      onClick={() => onToggle(option.id)}
    >
      <span className="preview-option__indicator" style={indicatorStyle} aria-hidden="true">
        <Check size={12} strokeWidth={3} />
      </span>
      <span className="preview-option__label">
        {option.text || `Option ${index + 1}`}
      </span>
    </button>
  );
}
