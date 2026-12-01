const entries = [
  { date: '2026-06', label: 'June 2026', text: 'Presented pneumonia detection research and received the Outstanding Paper Award at APEC Shenzhen’s Advancing with AI youth event.' },
  { date: '2025-09', label: 'September 2025', text: 'Began graduate research at HITSZ with a Chinese Government Scholarship.' },
  { date: '2025-05', label: 'May 2025', text: 'Co-authored a hand gesture recognition review published in the International Journal of Computer Applications.' }
];

export const news = entries.sort((a, b) => b.date.localeCompare(a.date));
