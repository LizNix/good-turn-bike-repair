const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', () => toggleMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});

// The numbered bike and the price list control the same disclosures.
const spots = document.querySelectorAll('[data-part]');
const rates = document.querySelectorAll('.rates details');
function syncParts() {
  spots.forEach(spot => {
    spot.setAttribute('aria-pressed', String(document.getElementById(spot.dataset.part).open));
  });
}
rates.forEach(rate => rate.addEventListener('toggle', syncParts));
spots.forEach(spot => {
  const rate = document.getElementById(spot.dataset.part);
  spot.setAttribute('aria-controls', rate.id);
  spot.addEventListener('click', () => {
    rates.forEach(item => { item.open = item === rate; });
    rate.querySelector('summary').focus({preventScroll:true});
    requestAnimationFrame(() => rate.scrollIntoView({block:'nearest'}));
  });
});
syncParts();

const entries = [
  ['Replaced the rear shift cable.', 'Kept the original shifters.'],
  ['Fitted new brake pads.', 'Kept the polished silver levers.'],
  ['Lowered the saddle for a new rider.', 'Kept the bell from Belgium.']
];
let current = 0;
const next = document.querySelector('#next');
next.addEventListener('click', () => {
  current = (current + 1) % entries.length;
  const [first, second] = entries[current];
  document.querySelector('#number').textContent = String(current + 1).padStart(2,'0');
  document.querySelector('#entry').replaceChildren(first, document.createElement('br'), second);
  next.firstChild.textContent = current === entries.length - 1 ? 'First entry ' : 'Next entry ';
});

const modal = document.querySelector('dialog');
const form = document.querySelector('#planner');
const result = document.querySelector('#result');
const fields = form.elements;
function showFields() {
  const street = fields.visit.value === 'street';
  document.querySelector('#repair-field').hidden = street;
  document.querySelector('#count-field').hidden = !street;
}
function editPlan() {
  form.hidden = false;
  result.hidden = true;
  showFields();
  form.querySelector(':checked').focus();
}
document.querySelectorAll('[data-plan]').forEach(button => {
  button.setAttribute('aria-haspopup','dialog');
  button.addEventListener('click', () => {
    toggleMenu(false);
    fields.visit.value = button.dataset.plan;
    fields.repair.value = button.dataset.service || '';
    modal.showModal();
    editPlan();
  });
});
form.addEventListener('change', showFields);
form.addEventListener('submit', event => {
  event.preventDefault();
  const street = fields.visit.value === 'street';
  const day = fields.day.value;
  const repair = fields.repair.selectedOptions[0].textContent;
  const heading = result.querySelector('h3');
  heading.textContent = street ? day + ' afternoon · ' + fields.count.value + ' bikes' : day + ' morning · One bike';
  result.querySelector('p').textContent = street
    ? 'Choose a shared driveway in Portland. Ask each rider to bring their bike and any old repair notes. We’ll agree on a separate estimate with each person before we start.'
    : (fields.repair.value ? repair + ' in labor, plus any parts. ' : 'We’ll start with a look at the bike and a repair estimate. ') +
      'Meet us outside with your bike and tell us what’s changed about the ride.';
  form.hidden = true;
  result.hidden = false;
  heading.focus();
});
result.querySelector('button').addEventListener('click', editPlan);
modal.querySelector('.close').addEventListener('click', () => modal.close());
