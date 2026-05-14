// Design tokens — single source of truth for VeriFast's visual language.
// Import from this file everywhere; never hardcode colors or fonts elsewhere.

export const tokens = {
  // Core palette
  ink: '#0A0F1C',          // primary text / dark surfaces
  inkSoft: '#1A2235',      // secondary text
  paper: '#F6F5F1',        // main background (warm off-white)
  paperWarm: '#EFEDE6',    // alternate background
  line: '#E2DFD6',         // borders
  lineSoft: '#EDEAE0',     // subtle dividers

  // Status colors
  emerald: '#0E8A5F',      // verified, success
  emeraldSoft: '#E4F2EC',  // verified background tint
  amber: '#B8741A',        // pending, self-attested
  amberSoft: '#F4E8D6',    // pending background tint
  ruby: '#9B2C2C',         // failed, error
  rubySoft: '#F4DCDC',     // error background tint

  // Typography
  fontDisplay: "'Instrument Serif', 'Times New Roman', serif",
  fontBody: "'Manrope', 'Helvetica Neue', sans-serif",
  fontMono: "'JetBrains Mono', 'Menlo', monospace",
};

// Helper for inline font usage
export const fonts = {
  display: { fontFamily: tokens.fontDisplay },
  body: { fontFamily: tokens.fontBody },
  mono: { fontFamily: tokens.fontMono },
};