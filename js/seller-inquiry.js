(() => {
  const form = document.getElementById('seller-inquiry-form');
  const address = document.getElementById('seller-address');
  const timeline = document.getElementById('seller-timeline');
  const phone = document.getElementById('seller-phone');

  address.addEventListener('input', () => address.setCustomValidity(''));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!address.value.trim()) {
      address.setCustomValidity('Enter the property address.');
      address.reportValidity();
      return;
    }

    const lines = [
      'Hi Russell,',
      '',
      'I’d like your take on what my home could sell for.',
      '',
      'Property address: ' + address.value.trim()
    ];
    if (timeline.value) lines.push('Selling timeline: ' + timeline.value);
    if (phone.value.trim()) lines.push('Please call me at ' + phone.value.trim());

    window.location.href = 'mailto:russ@praterco.com?subject=Home%20pricing%20review&body=' +
      encodeURIComponent(lines.join('\r\n'));
  });
  form.hidden = false;
})();
