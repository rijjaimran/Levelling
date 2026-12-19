(() => {
  const zones = [...document.querySelectorAll('.zone')];
  const location = document.querySelector('#preview-location');
  const title = document.querySelector('#preview-title');
  const description = document.querySelector('#preview-description');
  const link = document.querySelector('#preview-link');
  if (!zones.length || !location || !title || !description || !link) return;

  let active = null;
  function select(zone) {
    zones.forEach(item => item.classList.toggle('is-active', item === zone));
    active = zone;
    location.textContent = zone.querySelector('.zone-name').textContent;
    title.textContent = zone.dataset.topic;
    description.textContent = zone.dataset.description;
    link.href = zone.href;
    link.textContent = zone.dataset.action + ' ↗';
  }

  zones.forEach(zone => {
    let lastPointerType = '';
    let revealedAtPointerDown = false;
    zone.addEventListener('pointerdown', event => {
      lastPointerType = event.pointerType;
      revealedAtPointerDown = active === zone;
    });
    zone.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') select(zone);
    });
    zone.addEventListener('focus', () => select(zone));
    zone.addEventListener('click', event => {
      // On a touch device, a first tap shows the preview and a second opens the page.
      // Keyboard activation and mouse clicks follow the resource link directly.
      if (lastPointerType === 'touch' && !revealedAtPointerDown && event.detail !== 0) {
        event.preventDefault();
        select(zone);
        document.querySelector('.preview').scrollIntoView({block: 'nearest', behavior: 'auto'});
      }
      lastPointerType = '';
    });
  });
})();
