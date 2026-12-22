// RedCore — desks: ONE settings file for the desk configurators (desk-builder.html, pc-desk-builder.html)
// and the category pages. The prices are edited in the admin ("מחירי שולחנות"): the site puts them in window.RC_DESK_LIVE
// (see the end of this file). What is written here is only the fallback.
//
// Price formula:  base + width(cm) × perCmWidth + depth(cm) × perCmDepth
//                 + material + shape (+ L-arm cm × perCmArm) + height type + extras
window.RC_DESK = {
  pricing: {
    base: 590,
    perCmWidth: 6,
    perCmDepth: 5,
    perCmArm: 5, // L-shape second arm, per cm of arm length
  },

  // Free dimensions in cm (any whole number in range)
  dims: {
    width: { min: 100, max: 240, default: 160, presets: [120, 140, 160, 180] },
    depth: { min: 60, max: 90, default: 70, presets: [60, 70, 80] },
    arm: { min: 80, max: 160, default: 120 }, // L-shape return arm length
  },

  height: [
    { id: 'fixed', label: 'קבוע 75 ס״מ', note: 'הגובה הסטנדרטי לישיבה', price: 0, cm: 75 },
    { id: 'manual', label: 'מתכוונן ידנית', note: 'בין 65 ל-85 ס״מ, כיוון בעזרת ידית', price: 390, range: [65, 85] },
    { id: 'electric', label: 'מתכוונן חשמלי', note: 'בין 62 ל-127 ס״מ, ישיבה ועמידה, 3 זיכרונות', price: 1490, range: [62, 127] },
  ],

  shapes: [
    { id: 'straight', label: 'ישר', note: 'הקלאסי', price: 0 },
    { id: 'corner', label: 'פינתי (L)', note: 'זרוע נוספת לפינה', price: 490, hasArm: true },
    { id: 'curve', label: 'עם קשת לישיבה', note: 'קשת קדמית לנוחות ולקרבה למסך', price: 290 },
  ],

  materials: [
    { id: 'mdf', label: 'MDF', note: 'משתלם ועמיד, ציפוי מלמין', price: 0,
      colors: [['black', 'שחור', '#1C1F26'], ['white', 'לבן', '#F2F2F0'], ['oak', 'אלון', '#C8A27A'], ['walnut', 'אגוז', '#7A5134'], ['concrete', 'בטון', '#8E9196']] },
    { id: 'wood', label: 'עץ מלא', note: 'אלון או אגוז אמיתי, גימור שמן', price: 1290,
      colors: [['oak', 'אלון טבעי', '#C9A06E'], ['walnut', 'אגוז', '#6E452B'], ['ash', 'אשור בהיר', '#E0C9A6'], ['smoked', 'אלון מעושן', '#5B4636']] },
    { id: 'glass', label: 'זכוכית מחוסמת', note: '8 מ״מ, עמידה לשריטות', price: 890,
      colors: [['clear', 'שקוף', '#CFE6EE'], ['smoke', 'מעושן', '#3A4148'], ['frosted', 'לבן חלבי', '#E9EEF1']] },
    { id: 'carbon', label: 'קרבון', note: 'מראה סיבי פחמן, קל וקשיח', price: 1690,
      colors: [['carbon', 'קרבון שחור', '#232529'], ['red-carbon', 'קרבון אדום', '#6B1018']] },
  ],

  legColors: [['black', 'שחור', '#15171C'], ['white', 'לבן', '#F4F4F2'], ['gray', 'אפור', '#7D828C'], ['red', 'אדום RedCore', '#E5132B']],

  // price: fixed ₪ · perCmWidth: ₪ per cm of desk width (added to price)
  extras: [
    { id: 'rgb', label: 'תאורת RGB', note: 'פס לד ARGB מתחת למשטח, שליטה בשלט', price: 290 },
    { id: 'cables', label: 'ניהול כבלים', note: 'תעלת כבלים מתחת למשטח ופתחים מוסתרים', price: 190 },
    { id: 'shelf', label: 'מדף למסך', note: 'מגביה את המסך לגובה העיניים', price: 340 },
    { id: 'drawer', label: 'מגירה', note: 'מגירה רדודה נשלפת מתחת למשטח', price: 290 },
    { id: 'charger', label: 'מטען אלחוטי מובנה', note: 'טעינת Qi לטלפון, משולב במשטח', price: 240 },
    { id: 'mat', label: 'פד עכבר על כל השולחן', note: 'פד בד מותאם למידה המדויקת', price: 90, perCmWidth: 1.5 },
  ],

  // Production time in work days. Set to null to hide (shows "יימסר בהצעת המחיר").
  productionDays: { desk: null, pcDesk: null },

  // ---- Desk with a built-in PC ----
  pcDesk: {
    chassis: { label: 'שלדת מחשב מובנית בשולחן', note: 'תא חומרה מאוורר עם חלון זכוכית מחוסמת שקוף', price: 1490 },
    minWidth: 140, // the hardware compartment needs room
    minDepth: 70,
    // Hardware compartment limits (checked against parts from components.js)
    limits: { gpuMax: 360, coolerMax: 160, radiators: [240, 360], forms: ['ATX', 'mATX', 'ITX'] },
    lighting: [
      { id: 'none', label: 'ללא תאורה', note: '', price: 0 },
      { id: 'argb', label: 'פס ARGB בתא החומרה', note: 'מסונכרן ללוח האם', price: 190 },
      { id: 'argb-fans', label: 'ARGB + 3 מאווררים מוארים', note: 'זרימת אוויר משופרת ומראה מלא', price: 390 },
    ],
    assemblyFee: 400,
    // Ready-made models: desk settings + part ids from components.js. Prices are computed automatically.
    models: [
      { id: 'basic', label: 'בסיסי', tagline: 'לימודים, עבודה וגיימינג קל',
        desk: { width: 140, depth: 70, height: 'fixed', shape: 'straight', material: 'mdf', top: 'black', legs: 'black', extras: ['cables'] },
        parts: { cpu: 'r5-8600g', gpu: 'rtx5060', board: 'b650m-gp', ram: 'ddr5-32', storage: 'nvme-1tb', psu: 'cx650', cooler: 'ax120se' }, lighting: 'argb' },
      { id: 'gaming', label: 'גיימינג', tagline: '1440p בקצב גבוה, תאורה מלאה',
        desk: { width: 160, depth: 75, height: 'manual', shape: 'curve', material: 'carbon', top: 'carbon', legs: 'black', extras: ['rgb', 'cables', 'mat'] },
        parts: { cpu: 'r7-9800x3d', gpu: 'rtx5070ti', board: 'b850-gp', ram: 'ddr5-32-rgb', storage: 'nvme-2tb', psu: 'rm850e', cooler: 'lf3-360' }, lighting: 'argb-fans' },
      { id: 'pro', label: 'עריכה מקצועית', tagline: 'וידאו, תלת־ממד ועבודה כבדה',
        desk: { width: 180, depth: 80, height: 'electric', shape: 'corner', arm: 120, material: 'wood', top: 'walnut', legs: 'black', extras: ['cables', 'shelf', 'drawer', 'charger'] },
        parts: { cpu: 'r9-9950x', gpu: 'rtx5080', board: 'x870-tomahawk', ram: 'ddr5-64', storage: 'nvme-4tb', psu: 'rm1000e', cooler: 'lf3-360' }, lighting: 'argb' },
    ],
  },
};

// the settings from the admin, when they are all there
(() => {
  const L = window.RC_DESK_LIVE;
  const full = (list, n = 1) => Array.isArray(list) && list.length >= n;
  if (L && L.pricing && L.dims && L.productionDays && [L.height, L.shapes, L.materials, L.legColors].every((l) => full(l)) && Array.isArray(L.extras)
    && L.pcDesk && L.pcDesk.limits && L.pcDesk.chassis && full(L.pcDesk.lighting, 2) && full(L.pcDesk.models, 2)) window.RC_DESK = L;
})();
