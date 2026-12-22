(() => {
  const byId = (id) => document.getElementById(id);
  const number = (id) => byId(id).valueAsNumber;
  const money = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  });
  const percent = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 2 });
  const ratio = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const show = (id, value) => { byId(id).textContent = value; };

  const reviewLink = byId('review-estimate');
  const shareNote = reviewLink?.closest('.business-share');
  const shareEstimate = (subject, lines) => {
    if (!reviewLink) return;
    const body = ['Hi Russell,', '', 'Could we review this estimate together?', '', ...lines];
    reviewLink.href = 'mailto:russ@praterco.com?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body.join('\r\n'));
    shareNote.hidden = false;
  };

  document.querySelector('.business-form')?.addEventListener('input', () => {
    if (!reviewLink) return;
    shareNote.hidden = true;
    reviewLink.removeAttribute('href');
  });

  byId('occupancy-cost-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const size = number('lease-size');
    const periods = byId('lease-period').value === 'year' ? 12 : 1;
    const monthlyBase = size * number('lease-base') / periods;
    const monthlyAdditional = size * (number('lease-additional') || 0) / periods;
    const monthlyTotal = monthlyBase + monthlyAdditional;
    show('lease-base-monthly', money.format(monthlyBase));
    show('lease-additional-monthly', money.format(monthlyAdditional));
    show('lease-total-monthly', money.format(monthlyTotal));
    show('lease-total-annual', money.format(monthlyTotal * 12));
    shareEstimate('Review a commercial lease estimate', [
      'Rentable square feet: ' + size,
      'Rates per square foot, per ' + byId('lease-period').value + ': $' +
        number('lease-base').toFixed(2) + ' base + $' +
        (number('lease-additional') || 0).toFixed(2) + ' additional',
      'Estimated monthly total: ' + money.format(monthlyTotal),
      'Estimated annual total: ' + money.format(monthlyTotal * 12)
    ]);
  });

  byId('deal-calculator-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const noi = number('deal-income') - number('deal-expenses');
    const debt = number('deal-debt');
    show('deal-noi', money.format(noi));
    show('deal-cap', percent.format(noi / number('deal-price')));
    show('deal-cash', Number.isFinite(debt) ? money.format(noi - debt) : 'Enter loan payments');
    show('deal-dscr', debt > 0 ? ratio.format(noi / debt) + '×' : (debt === 0 ? 'No debt' : 'Enter loan payments'));
    shareEstimate('Review an investment property estimate', [
      'Purchase price: ' + money.format(number('deal-price')),
      'Annual income after vacancy: ' + money.format(number('deal-income')),
      'Annual operating expenses: ' + money.format(number('deal-expenses')),
      'Annual loan payments: ' + (Number.isFinite(debt) ? money.format(debt) : 'Not provided'),
      'Annual net operating income: ' + byId('deal-noi').textContent,
      'Cap rate: ' + byId('deal-cap').textContent,
      'Annual cash flow after debt: ' + (Number.isFinite(debt) ? byId('deal-cash').textContent : 'Not calculated'),
      'Debt-service coverage ratio: ' + (Number.isFinite(debt) ? byId('deal-dscr').textContent : 'Not calculated')
    ]);
  });
})();
