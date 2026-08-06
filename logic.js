const PIVOT_DATE = "2026-08-06"; // YYYY-MM-DD
const PIVOT_HOUR = 22;           // 0-23
const PIVOT_MODIFIER = 'Exploding';

function hoursSinceAnchor(now = new Date()) {
  const anchor = new Date(`${PIVOT_DATE}T${String(PIVOT_HOUR).padStart(2, '0')}:00:00`);
  const diffMs = now - anchor;
  return diffMs / (1000 * 60 * 60);
}

const MODIFIERS = [
  'Speedy', 'Glass', 'Quarantine', 'Fog', 'Limitation', 'Flying',
  'Jailed', 'Exploding', 'Inflation', 'Committed', 'Hidden', 'Broke', 'Healthy'
];

function getCurrentModifier(now = new Date()) {
  const hours = Math.floor(hoursSinceAnchor(now));
  const modifiersSince = Math.floor(hours / 3);

  const PIVOT_INDEX = MODIFIERS.indexOf(PIVOT_MODIFIER);

  const len = MODIFIERS.length;
  const current_index = ((PIVOT_INDEX + modifiersSince) % len + len) % len;

  return MODIFIERS[current_index];
}

// test with a specific "now"
console.log(getCurrentModifier(new Date("2026-08-03T11:44:00")));

// real usage
console.log(getCurrentModifier());