function px(value, fallback = 0) {
  const num = Number(value);
  return `${Number.isFinite(num) ? num : fallback}px`;
}

function buildTextDecoration(style) {
  const tokens = [];
  if (style?.underline) tokens.push('underline');
  return tokens.length > 0 ? tokens.join(' ') : 'none';
}

function buildFontWeight(style) {
  if (style?.bold) return '700';
  return style?.fontWeight || '400';
}

export function hexToRgba(hex, alpha = 1) {
  const clean = (hex || '#0f172a').replace('#', '').trim();
  const clampedAlpha = Math.min(1, Math.max(0, Number(alpha) || 0));

  if (clean.length === 3) {
    const r = Number.parseInt(clean[0] + clean[0], 16);
    const g = Number.parseInt(clean[1] + clean[1], 16);
    const b = Number.parseInt(clean[2] + clean[2], 16);
    return `rgba(${r}, ${g}, ${b}, ${clampedAlpha})`;
  }

  if (clean.length === 6) {
    const r = Number.parseInt(clean.slice(0, 2), 16);
    const g = Number.parseInt(clean.slice(2, 4), 16);
    const b = Number.parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${clampedAlpha})`;
  }

  return `rgba(15, 23, 42, ${clampedAlpha})`;
}

export function buildTypographyCss(style) {
  const margins = style?.margins || {};
  return {
    color: style?.color || '#111827',
    fontFamily: style?.fontFamily || 'Inter, system-ui, sans-serif',
    fontSize: px(style?.fontSize, 16),
    fontWeight: buildFontWeight(style),
    fontStyle: style?.italic ? 'italic' : 'normal',
    textDecoration: buildTextDecoration(style),
    textAlign: style?.align || 'left',
    marginTop: px(margins.top, 0),
    marginRight: px(margins.right, 0),
    marginBottom: px(margins.bottom, 0),
    marginLeft: px(margins.left, 0),
  };
}

export function buildOptionStateCss(style, optionListStyle = {}) {
  const borderWidth = Number(style?.borderWidth) || 0;
  return {
    borderColor: style?.borderColor || '#d1d5db',
    borderStyle: borderWidth > 0 ? 'solid' : 'none',
    borderWidth: px(borderWidth, 1),
    color: style?.textColor || '#111827',
    backgroundColor: style?.backgroundColor || '#ffffff',
    fontFamily: style?.fontFamily || 'Inter, system-ui, sans-serif',
    fontSize: px(style?.fontSize, 14),
    fontWeight: buildFontWeight(style),
    fontStyle: style?.italic ? 'italic' : 'normal',
    textDecoration: buildTextDecoration(style),
    textAlign: style?.align || 'left',
    minHeight: px(optionListStyle?.optionHeight, 46),
    borderRadius: px(optionListStyle?.radius, 10),
  };
}

export function buildButtonCss(style) {
  const radius = style?.radius || {};
  const margins = style?.margins || {};
  const borderWidth = Number(style?.borderWidth) || 0;

  return {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    width: style?.fullWidth ? '100%' : px(style?.width, 180),
    height: px(style?.height, 44),
    borderColor: style?.borderColor || '#111827',
    borderStyle: borderWidth > 0 ? 'solid' : 'none',
    borderWidth: px(borderWidth, 1),
    color: style?.textColor || '#ffffff',
    backgroundColor: style?.backgroundColor || '#111827',
    fontFamily: style?.fontFamily || 'Inter, system-ui, sans-serif',
    fontSize: px(style?.fontSize, 14),
    fontWeight: buildFontWeight(style),
    fontStyle: style?.italic ? 'italic' : 'normal',
    textDecoration: buildTextDecoration(style),
    borderTopLeftRadius: px(radius.top, 10),
    borderTopRightRadius: px(radius.right, 10),
    borderBottomRightRadius: px(radius.bottom, 10),
    borderBottomLeftRadius: px(radius.left, 10),
    marginTop: px(margins.top, 0),
    marginRight: px(margins.right, 0),
    marginBottom: px(margins.bottom, 0),
    marginLeft: px(margins.left, 0),
  };
}

export function buildAppearanceCss(appearance) {
  const radius = appearance?.radius || {};
  return {
    backgroundColor: appearance?.backgroundColor || '#ffffff',
    borderTopLeftRadius: px(radius.top, 20),
    borderTopRightRadius: px(radius.right, 20),
    borderBottomRightRadius: px(radius.bottom, 20),
    borderBottomLeftRadius: px(radius.left, 20),
  };
}
