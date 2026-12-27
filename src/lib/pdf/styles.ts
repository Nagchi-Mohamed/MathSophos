
export const pdfStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
  @import url('https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css');

  :root {
    --primary-color: #0f172a;
    --primary-light: #f1f5f9;
    --primary-border: #cbd5e1;
    --accent-color: #2563eb;
    --border-outer: #dc2626; /* Red */
    --border-inner: #000000; /* Black */
    --text-muted: #64748b;
    
    /* Layout Variables */
    /* 
       User Requirement:
       - 0.25cm (2.5mm) Red Border.
       - 0.5cm (5mm) Black Border.
       - Content must start 0.5cm AFTER the black border (inside).
       - Total Padding = 5mm (Border) + 5mm (Gap) = 10mm.
       User also requested "when a new page start we must let 0.5cm before content start".
       Standard body padding handles this naturally if content flows.
    */
    --page-margin: 10mm;
    --red-box-inset: 2.5mm;
    --black-box-inset: 5mm;
  }

  /* --- Layout & Table Variables --- */
  :root {
    /* ... colors ... */
    --spacer-height: 11mm; /* Top/Bottom Margin simulation */
    --side-padding: 11mm;  /* Left/Right Margin simulation */
  }

  @page {
    margin: 0; /* Zero margin to allow full-bleed borders */
    size: A4;
  }

  * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }

  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    font-family: 'Outfit', 'Roboto', sans-serif;
    color: #000000;
    font-size: 11pt;
    line-height: 1.6;
    background: white;
    text-rendering: geometricPrecision;
    -webkit-font-smoothing: antialiased;
  }

  /* Fixed Page Frame - Crisp Vector Double Cadre matching A4 sheet */
  /* Since @page margin is 0, we position from Top Left of sheet */
  .page-frame {
    position: fixed;
    top: 0;
    left: 0;
    width: 210mm;
    height: 297mm;
    pointer-events: none;
    z-index: 1000;
  }

  /* Red Border (Outer) - 2.5mm Inset */
  .page-frame::before {
    content: "";
    position: absolute;
    top: 2.5mm;
    left: 2.5mm;
    right: 2.5mm;
    bottom: 2.5mm;
    border: 0.9pt solid var(--border-outer);
    z-index: 1;
  }

  /* Black Border (Inner) - 5mm Inset */
  .page-frame-inner {
    position: absolute;
    top: 5mm;
    left: 5mm;
    right: 5mm;
    bottom: 5mm;
    border: 0.9pt solid var(--border-inner);
    z-index: 2;
  }

  /* --- Table Layout (Simulating Margins) --- */
  table.layout-table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed; /* Strict sizing */
  }

  /* Spacers for Top/Bottom margins */
  .header-spacer { height: var(--spacer-height); }
  .footer-spacer { height: var(--spacer-height); }

  /* Content Padding (Left/Right margins) */
  td.content-cell {
    padding-left: var(--side-padding);
    padding-right: var(--side-padding);
    vertical-align: top;
  }
  
  /* Ensure header/footer rows act as groups (essential for repetition) */
  thead { display: table-header-group; }
  tfoot { display: table-footer-group; }


  /* --- Simplified Lesson Header (Proportions Scaled Down ~15%) --- */
  .header-simple {
    margin-bottom: 1.5rem; /* Reduced from 2rem */
    font-family: 'Roboto', sans-serif;
  }

  .hs-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 1rem; /* Reduced from 1.5rem */
  }

  .hs-brand {
    display: flex;
    align-items: center;
    gap: 0.5rem; /* Reduced */
  }

  .hs-logo {
    background-color: #2563eb; 
    color: white;
    width: 40px; /* Reduced from 48px */
    height: 40px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .hs-brand-name {
    font-size: 1.25rem; /* Reduced from 1.5rem */
    font-weight: 700; 
    color: #2563eb;
    line-height: 1.1;
  }

  .hs-brand-sub {
    font-size: 0.75rem; /* Reduced */
    color: #64748b;
  }

  .hs-prof-box {
    background-color: #000;
    color: white;
    padding: 0.5rem 1rem; /* Reduced padding */
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    min-width: 160px; /* Condensed */
  }

  .hs-prof-label {
    font-size: 0.6rem;
    text-transform: uppercase;
    color: #9ca3af; 
    margin-bottom: 0.2rem;
    letter-spacing: 0.05em;
  }

  .hs-prof-row {
    display: flex;
    align-items: center;
    font-weight: 600;
    font-size: 0.9rem; /* Reduced */
  }

  .hs-info-row {
    display: flex;
    gap: 1rem;
    margin-bottom: 1rem; /* Reduced */
  }

  .hs-info-box {
    flex: 1;
    border: 1px solid #1e293b; 
    border-radius: 10px;
    padding: 0.75rem 1rem; /* Reduced */
    background: white;
  }

  .hs-info-label {
    text-transform: uppercase;
    font-size: 0.65rem;
    color: #64748b;
    font-weight: 600;
    margin-bottom: 0.25rem;
    letter-spacing: 0.05em;
  }

  .hs-info-value {
    font-size: 1rem; /* Reduced */
    font-weight: 700;
    color: #0f172a;
  }

  .hs-title-banner {
    background-color: #2563eb; 
    color: white;
    border-radius: 10px;
    padding: 1.25rem 1.75rem; /* Reduced */
  }

  .hs-subject {
    text-transform: uppercase;
    font-size: 0.7rem;
    opacity: 0.9;
    letter-spacing: 0.05em;
    margin-bottom: 0.25rem;
    font-weight: 500;
  }

  .hs-main-title {
    font-size: 1.75rem; /* Reduced from 2rem */
    font-weight: 700;
    margin: 0;
    line-height: 1.2;
    border-bottom: none; 
    display: block;
    padding-bottom: 0;
  }

  /* Content Typography */
  h1, h2, h3 { color: var(--primary-color); margin-top: 1.5rem; margin-bottom: 0.75rem; page-break-after: avoid; }
  h1 { font-size: 1.8rem; border-bottom: 2px solid var(--accent-color); padding-bottom: 0.25rem; display: inline-block; }
  h2 { font-size: 1.5rem; font-weight: 700; }
  h3 { font-size: 1.25rem; font-weight: 600; }

  p { margin-bottom: 1rem; text-align: justify; }
  ul, ol { margin-bottom: 1rem; padding-left: 1.5rem; }
  li { margin-bottom: 0.25rem; }

  img { max-width: 100%; border-radius: 8px; margin: 1rem auto; display: block; }
  
  /* Math */
  .katex { font-size: 1.1em; line-height: 1.2; }
  .katex-display { margin: 1rem 0; overflow-x: visible; overflow-y: hidden; padding: 0.5rem 0; }

  /* --- Section Box Styles (Matching App MarkdownRenderer) --- */
  section.lesson-box {
    margin: 1.5rem 0;
    border-radius: 0.75rem;
    border-left: 4px solid #3b82f6; /* Blue-500 by DEFAULT (matches Introduction) */
    padding: 1.25rem;
    /* Allow breaking inside the box to save space */
    break-inside: auto; 
    page-break-inside: auto;
    background-color: transparent;
    box-shadow: none;
    position: relative;
  }

  /* Protect specific elements from splitting across pages */
  table.layout-table {
    break-inside: auto;
    page-break-inside: auto;
  }
  .main-content table,
  .main-content table tr,
  img,
  figure,
  svg,
  .katex-display,
  .pdf-math-figure {
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }

  /* Ensure headers stick to their following content */
  h1, h2, h3, h4, h5, h6 {
    break-after: avoid;
    page-break-after: avoid;
  }

  /* App Colors (Tailwind -> Hex approximations) */
  /* Introduction: Blue-500 (#3b82f6) */
  section.box-introduction { border-color: #3b82f6; } 
  
  /* Definition: Green-500 (#22c55e) */
  section.box-definition { border-color: #22c55e; }

  /* Theorem: Purple-500 (#a855f7) */
  section.box-theorem { border-color: #a855f7; }

  /* Formula: Red-500 (#ef4444) */
  section.box-formula { border-color: #ef4444; }

  /* Example: Yellow-500 (#eab308) */
  section.box-example { border-color: #eab308; }

  /* Exercise: Orange-500 (#f97316) */
  section.box-exercise { border-color: #f97316; }

  /* Summary: Gray-500 (#6b7280) */
  section.box-summary { border-color: #6b7280; }

  /* Alert: Red-500 (#ef4444) */
  section.box-alert { border-color: #ef4444; }


  /* Initialize Counter */
  body {
    counter-reset: lesson-section; /* Start counter */
  }

  /* Section Title Styling inside Box */
  section.lesson-box h2,
  section.lesson-box h3 {
    counter-increment: lesson-section; /* Increment per section */
    margin-top: 0;
    font-size: 1.25rem; /* text-xl */
    font-weight: 700;
    border-bottom: 1px solid #e5e7eb; /* gray-200 for print */
    padding-bottom: 0.5rem;
    margin-bottom: 1rem;
    display: flex; 
    align-items: center;
    color: #000000;
  }

  /* Icons + Numbering via pseudo-elements */
  
  /* BASE RULE: Default to Book Icon + Blue (Introduction Style) */
  
  /* Case 1: NOT Pre-Numbered (Fallback / Raw content) -> Use CSS Counters */
  body:not(.pre-numbered) section.lesson-box h2::before,
  body:not(.pre-numbered) section.lesson-box h3::before {
    content: "📖 " counter(lesson-section) ". "; 
    margin-right: 0.5rem;
    font-size: 1.5rem;
  }

  /* Case 2: Pre-Numbered (Structured Lesson) -> Icon Only (Number is in text) */
  body.pre-numbered section.lesson-box h2::before,
  body.pre-numbered section.lesson-box h3::before {
    content: "📖 "; 
    margin-right: 0.5rem;
    font-size: 1.5rem;
  }

  /* Specific Overrides (Icons only) - Need to repeat selector specificity */
  
  /* Override for Case 1 (Counter) */
  body:not(.pre-numbered) section.box-introduction h2::before, body:not(.pre-numbered) section.box-introduction h3::before { content: "📖 " counter(lesson-section) ". "; }
  body:not(.pre-numbered) section.box-definition h2::before,   body:not(.pre-numbered) section.box-definition h3::before   { content: "📝 " counter(lesson-section) ". "; }
  body:not(.pre-numbered) section.box-theorem h2::before,      body:not(.pre-numbered) section.box-theorem h3::before      { content: "📐 " counter(lesson-section) ". "; }
  body:not(.pre-numbered) section.box-formula h2::before,      body:not(.pre-numbered) section.box-formula h3::before      { content: "∫ "  counter(lesson-section) ". "; }
  body:not(.pre-numbered) section.box-example h2::before,      body:not(.pre-numbered) section.box-example h3::before      { content: "💡 " counter(lesson-section) ". "; }
  body:not(.pre-numbered) section.box-exercise h2::before,     body:not(.pre-numbered) section.box-exercise h3::before     { content: "✍️ " counter(lesson-section) ". "; }
  body:not(.pre-numbered) section.box-summary h2::before,      body:not(.pre-numbered) section.box-summary h3::before      { content: "📋 " counter(lesson-section) ". "; }
  body:not(.pre-numbered) section.box-alert h2::before,        body:not(.pre-numbered) section.box-alert h3::before        { content: "⚠️ " counter(lesson-section) ". "; }

  /* Override for Case 2 (No Counter) */
  body.pre-numbered section.box-introduction h2::before, body.pre-numbered section.box-introduction h3::before { content: "📖 "; }
  body.pre-numbered section.box-definition h2::before,   body.pre-numbered section.box-definition h3::before   { content: "📝 "; }
  body.pre-numbered section.box-theorem h2::before,      body.pre-numbered section.box-theorem h3::before      { content: "📐 "; }
  body.pre-numbered section.box-formula h2::before,      body.pre-numbered section.box-formula h3::before      { content: "∫ "; }
  body.pre-numbered section.box-example h2::before,      body.pre-numbered section.box-example h3::before      { content: "💡 "; }
  body.pre-numbered section.box-exercise h2::before,     body.pre-numbered section.box-exercise h3::before     { content: "✍️ "; }
  body.pre-numbered section.box-summary h2::before,      body.pre-numbered section.box-summary h3::before      { content: "📋 "; }
  body.pre-numbered section.box-alert h2::before,        body.pre-numbered section.box-alert h3::before        { content: "⚠️ "; }

  /* Utilities */
  .text-center { text-align: center; }
  .font-bold { font-weight: 700; }
  .italic { font-style: italic; }

  .pdf-math-figure {
    display: block;
    width: 100%;
    margin: 1.25rem auto;
    page-break-inside: avoid;
    break-inside: avoid;
    text-align: center;
  }
  .pdf-math-figure svg {
    display: block;
    max-width: 100%;
    height: auto;
    margin: 0 auto;
    page-break-inside: avoid !important;
    break-inside: avoid !important;
  }
  .pdf-math-figure figcaption {
    margin-top: 0.4rem;
    color: #475569;
    font-size: 9pt;
    font-style: italic;
  }
  .pdf-figure-error {
    color: #64748b;
    font-style: italic;
    text-align: center;
  }

  /* --- AI Solver PDF: Scoped exclusively to Prof. Mohamed Nagchi style (answers + prof badge) --- */
  body.pdf-solver .hs-prof-box.hs-prof-nagchi {
    background: linear-gradient(90deg, #dde4ff 0%, #f1f0ff 55%, #e4e9ff 100%);
    color: #0f213e;
    border: 1px solid #c7d2fe;
    border-radius: 8px;
    padding: 0.45rem 1.15rem;
    align-items: center;
    justify-content: center;
    min-width: 175px;
  }

  body.pdf-solver .hs-prof-signature {
    font-family: 'Playfair Display', 'Georgia', 'Times New Roman', serif;
    font-style: italic;
    font-weight: 700;
    font-size: 1.05rem;
    letter-spacing: 0.02em;
    color: #0f213e;
    border-bottom: 1.5px solid #1e3a8a;
    padding-bottom: 1px;
    line-height: 1.25;
  }

  body.pdf-solver .hs-prof-year {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 0.78rem;
    font-weight: 700;
    color: #1e3a8a;
    margin-top: 3px;
    letter-spacing: 0.03em;
  }

  /* Keep non-answer content/questions clean without lesson box chrome or emojis */
  body.pdf-solver section.lesson-box {
    border-left: none;
    border-radius: 0;
    padding: 0;
    margin: 0.75rem 0;
  }

  body.pdf-solver section.lesson-box h2,
  body.pdf-solver section.lesson-box h3 {
    display: block;
    font-size: 1.15rem;
    border-bottom: 1px dotted #94a3b8;
    padding-bottom: 0.25rem;
    margin-bottom: 0.6rem;
    color: #0f172a;
  }

  body.pdf-solver section.lesson-box h2::before,
  body.pdf-solver section.lesson-box h3::before {
    content: none !important;
  }

  /* Answers only: Prof. Mohamed Nagchi royal blue italic correction ink */
  body.pdf-solver .main-content .nagchi-answer {
    color: #1546b8;
    font-family: Georgia, 'Cambria', 'Times New Roman', serif;
    font-style: italic;
    font-size: 10.5pt;
    line-height: 1.55;
    margin: 0.25rem 0 0.75rem 0.2rem;
    padding: 0;
    border: none;
    background: transparent;
  }

  body.pdf-solver .main-content .nagchi-answer p {
    color: #1546b8;
    margin: 0 0 0.3rem 0;
    text-align: left;
  }

  body.pdf-solver .main-content .nagchi-answer ul,
  body.pdf-solver .main-content .nagchi-answer ol {
    color: #1546b8;
    margin: 0.15rem 0 0.35rem 0;
    padding-left: 1.25rem;
  }

  body.pdf-solver .main-content .nagchi-answer li {
    color: #1546b8;
    margin-bottom: 0.18rem;
  }

  body.pdf-solver .main-content .nagchi-answer strong {
    color: #1546b8;
    font-weight: 700;
  }

  body.pdf-solver .main-content .nagchi-answer .katex {
    color: #1546b8;
    font-style: normal;
    font-size: 1.05em;
  }

  body.pdf-solver .main-content .nagchi-answer .katex-display {
    margin: 0.35rem 0;
    padding: 0.15rem 0;
    text-align: left;
  }

  body.pdf-solver .main-content .nagchi-answer .katex-display > .katex {
    text-align: left;
  }

  body.pdf-solver .main-content .nagchi-answer .pdf-math-figure {
    color: #000000;
    font-style: normal;
  }

  body.pdf-solver .main-content .nagchi-answer .pdf-math-figure figcaption {
    color: #475569;
    font-style: italic;
  }

  body.pdf-solver .main-content .nagchi-closing {
    text-align: center;
    font-family: Georgia, 'Times New Roman', serif;
    font-style: italic;
    font-size: 10.5pt;
    color: #0f172a;
    margin-top: 1.5rem;
    margin-bottom: 0.5rem;
  }
`;

