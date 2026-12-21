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
  });

  byId('deal-calculator-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const noi = number('deal-income') - number('deal-expenses');
    const debt = number('deal-debt');
    show('deal-noi', money.format(noi));
    show('deal-cap', percent.format(noi / number('deal-price')));
    show('deal-cash', Number.isFinite(debt) ? money.format(noi - debt) : 'Enter loan payments');
    show('deal-dscr', debt > 0 ? ratio.format(noi / debt) + '×' : (debt === 0 ? 'No debt' : 'Enter loan payments'));
  });
})();
