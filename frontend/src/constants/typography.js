export const FONT_FAMILIES = [
  { value: 'Cormorant_Garamond', label: 'Cormorant Garamond', hint: 'Classic letter hand', className: "font-['Cormorant_Garamond']" },
  { value: 'Playfair_Display', label: 'Playfair Display', hint: 'Elegant and formal', className: "font-['Playfair_Display']" },
  { value: 'Lora', label: 'Lora', hint: 'Clean readable serif', className: "font-['Lora']" },
  { value: 'EB_Garamond', label: 'EB Garamond', hint: 'Old book pages', className: "font-['EB_Garamond']" },
  { value: 'Dancing_Script', label: 'Dancing Script', hint: 'Falling in love', className: "font-['Dancing_Script']" },
  { value: 'Caveat', label: 'Caveat', hint: 'Everyday handwriting', className: "font-['Caveat']" },
  { value: 'Petit_Formal_Script', label: 'Petit Formal Script', hint: 'Formal calligraphy', className: "font-['Petit_Formal_Script']" },
];

export const FONT_COLORS = [
  { value: 'chocolate', label: 'Dark Chocolate', hex: '#4A342A' },
  { value: 'coffee', label: 'Coffee Brown', hex: '#6B4F3A' },
  { value: 'rose', label: 'Deep Rose', hex: '#A66A73' },
  { value: 'burgundy', label: 'Burgundy', hex: '#7A3E48' },
  { value: 'sage', label: 'Sage', hex: '#71806A' },
  { value: 'gold', label: 'Dark Gold', hex: '#A8874A' },
  { value: 'charcoal', label: 'Charcoal', hex: '#3F3832' },
];

export const FONT_SIZES = [
  { value: 'small', label: 'Small', px: 15 },
  { value: 'normal', label: 'Normal', px: 18 },
  { value: 'large', label: 'Large', px: 21 },
  { value: 'xlarge', label: 'Extra Large', px: 25 },
];

export const LINE_SPACINGS = [
  { value: 'tight', label: 'Tight', multiple: 1.55 },
  { value: 'normal', label: 'Normal', multiple: 1.9 },
  { value: 'relaxed', label: 'Relaxed', multiple: 2.3 },
  { value: 'loose', label: 'Loose', multiple: 2.75 },
];

export const TEXT_ALIGNMENTS = [
  { value: 'left', label: 'Align left' },
  { value: 'center', label: 'Align center' },
  { value: 'right', label: 'Align right' },
  { value: 'justify', label: 'Justify' },
];

export const DEFAULT_FONT = 'Cormorant_Garamond';
export const DEFAULT_FONT_COLOR = 'chocolate';
export const DEFAULT_FONT_SIZE = 'normal';
export const DEFAULT_LINE_SPACING = 'normal';
export const DEFAULT_ALIGNMENT = 'left';

const FALLBACK_FONT_CLASS = "font-['Cormorant_Garamond']";
const FALLBACK_COLOR = FONT_COLORS[0].hex;
const FALLBACK_SIZE = FONT_SIZES.find((size) => size.value === DEFAULT_FONT_SIZE).px;
const FALLBACK_SPACING = LINE_SPACINGS.find((spacing) => spacing.value === DEFAULT_LINE_SPACING).multiple;

export function getFontClassName(fontValue) {
  const font = FONT_FAMILIES.find((f) => f.value === fontValue);
  return font ? font.className : FALLBACK_FONT_CLASS;
}

export function getFontFamily(fontValue) {
  const font = FONT_FAMILIES.find((f) => f.value === fontValue);
  return font ? font.label : FONT_FAMILIES[0].label;
}

export function getFontColorHex(colorValue) {
  if (typeof colorValue === 'string' && /^#[0-9a-f]{3,8}$/i.test(colorValue)) {
    return colorValue;
  }
  const color = FONT_COLORS.find((c) => c.value === colorValue);
  return color ? color.hex : FALLBACK_COLOR;
}

export function getFontSizePx(sizeValue) {
  const size = FONT_SIZES.find((s) => s.value === sizeValue);
  return size ? size.px : FALLBACK_SIZE;
}

export function getLineSpacingMultiple(spacingValue) {
  const spacing = LINE_SPACINGS.find((s) => s.value === spacingValue);
  return spacing ? spacing.multiple : FALLBACK_SPACING;
}
