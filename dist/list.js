'use strict';
// Exercises as a list of clay buttons beside the player, in place of the drop-down.
// The hidden <select id="exercise"> stays the source of truth: app.js fills it on every render.
(() => {
  const select = document.getElementById('exercise');
  const list = document.getElementById('exercise-list');
  const name = document.getElementById('exercise-name');
  let built = '';

  function build() {
    const options = Array.from(select.options);
    const key = options.map(o => o.value + '\u0000' + o.textContent).join('\u0001');
    if (key !== built) {
      built = key;
      list.replaceChildren(...options.map((option, i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'exercise-item';
        button.dataset.value = option.value;
        const n = document.createElement('span');
        n.className = 'n'; n.textContent = i + 1; n.setAttribute('aria-hidden', 'true');
        const label = document.createElement('span');
        label.className = 'label'; label.textContent = option.textContent;
        button.append(n, label);
        button.addEventListener('click', () => {
          if (select.value === option.value) return;
          select.value = option.value;
          select.dispatchEvent(new Event('change', {bubbles: true}));
          mark();
        });
        return button;
      }));
    }
    mark();
  }

  function mark() {
    let current = null;
    for (const button of list.children) {
      const on = button.dataset.value === select.value;
      button.setAttribute('aria-current', on ? 'true' : 'false');
      if (on) current = button;
    }
    name.textContent = select.selectedOptions[0]?.textContent || '';
    // Keep the chosen exercise in view inside the list without moving the page.
    if (current && list.offsetParent) {
      const top = current.offsetTop - list.offsetTop, bottom = top + current.offsetHeight;
      if (top < list.scrollTop || bottom > list.scrollTop + list.clientHeight) {
        list.scrollTo({top: top - (list.clientHeight - current.offsetHeight) / 2, behavior: 'auto'});
      }
    }
  }

  new MutationObserver(build).observe(select, {childList: true, subtree: true, characterData: true});
  select.addEventListener('change', mark);
  // Opening a section shows the list from where the current exercise sits.
  new MutationObserver(() => requestAnimationFrame(mark)).observe(document.getElementById('practice'), {attributes: true, attributeFilter: ['hidden']});
  build();
})();
