import { h } from 'vue';

export function formatNumber(number: number, isK = 1, fixed = 2) {
  const formattedNumber = (number / isK).toFixed(fixed);
  const parts = formattedNumber.split('.');
  return h(
    'div',
    { style: { alignItems: 'baseline', display: 'inline-flex' } },
    [
      h('span', { style: { fontSize: '16px', fontWeight: 'bold' } }, parts[0]),
      fixed > 0 &&
        h('span', { style: { fontSize: '12px' } }, `.${parts[1] || '00'}`),
    ],
  );
}
