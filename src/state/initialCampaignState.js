export function createOption(id, text) {
  return {
    id,
    text,
  };
}

export function createQuestion(index) {
  const pageNumber = index + 1;
  return {
    id: `q-${pageNumber}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: `Question ${pageNumber}`,
    subtitle: 'Add a short description or context for this question.',
    options: [
      createOption(`opt-${pageNumber}-1`, 'Option 1'),
      createOption(`opt-${pageNumber}-2`, 'Option 2'),
    ],
    allowMultiple: false,
    additionalComments: false,
    commentPlaceholder: 'Share any additional thoughts...',
    buttonText: pageNumber === 1 ? 'Next' : 'Continue',
    logicRules: [],
  };
}

export function createBoxSpacing(top = 0, right = 0, bottom = 0, left = 0) {
  return { top, right, bottom, left };
}

export function createTypographyStyle(overrides = {}) {
  return {
    color: '#111827',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 16,
    fontWeight: '500',
    bold: false,
    italic: false,
    underline: false,
    align: 'left',
    margins: createBoxSpacing(0, 0, 12, 0),
    ...overrides,
  };
}

export function createOptionStateStyle(overrides = {}) {
  return {
    borderColor: '#d1d5db',
    textColor: '#111827',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 14,
    fontWeight: '400',
    bold: false,
    italic: false,
    underline: false,
    align: 'left',
    ...overrides,
  };
}

export function createButtonStyle(overrides = {}) {
  return {
    fullWidth: true,
    borderColor: '#111827',
    textColor: '#ffffff',
    backgroundColor: '#111827',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 14,
    fontWeight: '600',
    bold: false,
    italic: false,
    underline: false,
    height: 44,
    width: 180,
    borderWidth: 1,
    radius: createBoxSpacing(10, 10, 10, 10),
    align: 'center',
    margins: createBoxSpacing(16, 0, 0, 0),
    ...overrides,
  };
}

export const initialCampaignState = {
  activeTab: 'content',
  previewPageIndex: 0,
  previewSubmitted: false,
  previewDismissed: false,

  content: {
    pageCount: 2,
    questions: [createQuestion(0), createQuestion(1)],
    thankYou: {
      enabled: true,
      title: 'Thank you for your feedback!',
      subtitle: 'Your response has been recorded.',
      ctaText: 'Done',
      ctaRedirectUrl: 'https://example.com',
      media: {
        kind: 'none', // 'none' | 'image' | 'lottie'
        name: '',
        url: '',
        lottieData: null,
        error: '',
      },
    },
  },

  styling: {
    appearance: {
      backgroundColor: '#ffffff',
      radius: createBoxSpacing(20, 20, 20, 20),
      displayDelaySec: 0,
      backdropColor: '#0f172a',
      backdropOpacity: 0.45,
    },
    questionTitle: createTypographyStyle({
      fontSize: 20,
      fontWeight: '700',
      margins: createBoxSpacing(0, 0, 8, 0),
    }),
    questionSubtitle: createTypographyStyle({
      color: '#4b5563',
      fontSize: 14,
      fontWeight: '400',
      margins: createBoxSpacing(0, 0, 16, 0),
    }),
    optionList: {
      style: 'radio', // 'radio' | 'checkbox' | 'filled' | 'alternative'
      optionHeight: 46,
      bulletSpacing: 10,
      optionSpacing: 10,
      radius: 10,
    },
    selectedOption: createOptionStateStyle({
      borderColor: '#111827',
      textColor: '#111827',
      backgroundColor: '#f3f4f6',
      borderWidth: 2,
      fontWeight: '600',
    }),
    unselectedOption: createOptionStateStyle({
      borderColor: '#d1d5db',
      textColor: '#111827',
      backgroundColor: '#ffffff',
      borderWidth: 1,
      fontWeight: '400',
    }),
    additionalComment: createOptionStateStyle({
      borderColor: '#cbd5e1',
      textColor: '#111827',
      backgroundColor: '#ffffff',
      borderWidth: 1,
      fontWeight: '400',
    }),
    ctaButton: createButtonStyle(),
    crossButton: {
      enabled: true,
      preset: 'circle-dark', // 'plain' | 'circle-dark' | 'soft-square'
      customIconUrl: '',
      customIconName: '',
      crossColor: '#111827',
      fillColor: '#f3f4f6',
      strokeColor: '#d1d5db',
      size: 32,
      margins: createBoxSpacing(0, 0, 8, 0),
    },
    thankYou: {
      title: createTypographyStyle({
        fontSize: 22,
        fontWeight: '700',
        align: 'center',
        margins: createBoxSpacing(12, 0, 6, 0),
      }),
      subtitle: createTypographyStyle({
        color: '#4b5563',
        fontSize: 14,
        fontWeight: '400',
        align: 'center',
        margins: createBoxSpacing(0, 0, 18, 0),
      }),
      media: {
        width: 120,
        height: 120,
        margins: createBoxSpacing(0, 0, 12, 0),
      },
      button: createButtonStyle({
        fullWidth: false,
        width: 140,
        height: 40,
        margins: createBoxSpacing(8, 0, 0, 0),
      }),
    },
  },
};
