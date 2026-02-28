export const PAGE_DPI = 300;

export const CANONICAL_CANVAS = {
  portrait: {
    inches: {
      width: 8.2,
      height: 20,
      label: '820 portrait baseline'
    },
    px: {
      width: 2400,
      height: 6000
    }
  },
  landscape: {
    inches: {
      width: 20,
      height: 8.2,
      label: '820 landscape baseline'
    },
    px: {
      width: 6000,
      height: 2400
    }
  }
} as const;

export const PAGE_PRESET_WORKING = {
  label: 'working-preview',
  modelTargetPx: 2048,
  canvasPx: {
    width: 2048,
    height: 2048
  }
} as const;

export const PAGE_PRESET_EXPORT = {
  label: 'export-target',
  canvasPx: {
    width: CANONICAL_CANVAS.portrait.px.width,
    height: CANONICAL_CANVAS.portrait.px.height
  }
} as const;

export const KDP_LIMITS = {
  paperbackTrim: {
    maxWidthIn: 8.5,
    maxHeightIn: 11.69,
    dpi: PAGE_DPI
  },
  warning:
    '820 baseline canvas is suitable for EPUB/rendering workflows, but exceeds KDP paperback trim limits.',
  source:
    'KDP paperback legal trim: 8.5x11.69 in max (landscape and orientation aware).'
} as const;

export type Orientation = 'portrait' | 'landscape';
