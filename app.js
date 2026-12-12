'use strict';
const settings = window.WEDDING;
const $ = (id) => document.getElementById(id);
const text = (id, value) => { $(id).textContent = value; };
function safeUrl(value) { try { const url = new URL(value); return url.protocol === 'https:' ? url.href : ''; } catch { return ''; } }
text('name-one', settings.names[0]); text('name-two', settings.names[1]);
text('date', settings.dateLabel);
text('place', settings.place); text('deadline', settings.deadline); text('booking-note', settings.bookingNote); text('booking-extra', settings.bookingExtra);
$('deadline-wrap').hidden = !settings.deadline;
$('date').hidden = !settings.dateLabel;
$('date').nextElementSibling.hidden = !settings.dateLabel || !settings.place;
text('privacy', settings.privacyText);
document.title = `${settings.names.join(' & ')} · Wir heiraten`;
for (const item of settings.schedule) {
  const card = $('schedule-template').content.cloneNode(true);
  card.querySelector('.time').textContent = item.time;
  card.querySelector('.time').hidden = !item.time;
  card.querySelector('h3').textContent = item.title;
  card.querySelector('.description').textContent = item.text;
  const map = card.querySelector('iframe');
  map.title = item.text;
  map.src = item.map;
  $('schedule').append(card);
}
for (const item of settings.hotels) {
  const card = $('hotel-template').content.cloneNode(true);
  card.querySelector('h3').textContent = item.name;
  const url = safeUrl(item.url);
  if (url) card.querySelector('a').href = url;
  else { card.querySelector('a').hidden = true; card.querySelector('.pending').hidden = false; }
  $('hotels').append(card);
}
if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.contactEmail)) {
  $('contact').href = `mailto:${settings.contactEmail}`; $('contact').hidden = false;
}
const form = $('rsvp-form');
const count = $('companions');
const companionFields = $('companion-fields');
let sending = false;
let completed = false;
const endpoint = safeUrl(settings.formEndpoint);
const configured = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint);
function status(message, state) { text('form-status', message); $('form-status').dataset.state = state; }
if (!configured) status('Die Rückmeldung wird bald freigeschaltet. Aktuell werden keine Angaben versendet.', 'info');
function updateCompanionFields() {
  const attending = form.elements.attendance.value === 'Ja';
  count.disabled = !attending;
  count.required = attending;
  $('count-wrap').hidden = !attending;
  const total = attending && count.validity.valid ? count.valueAsNumber || 0 : 0;

  while (companionFields.children.length < total) {
    const number = companionFields.children.length + 1;
    const field = document.createElement('div');
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'text';
    input.id = `companion-${number}`;
    input.maxLength = 100;
    input.required = true;
    label.htmlFor = input.id;
    label.textContent = `Vorname der Begleitung ${number} *`;
    field.append(label, input);
    companionFields.append(field);
  }

  for (const [index, field] of Array.from(companionFields.children).entries()) {
    field.hidden = index >= total;
    field.querySelector('input').disabled = field.hidden;
  }
}

form.addEventListener('input', (event) => {
  if (event.target.name === 'attendance' || event.target === count) updateCompanionFields();
});
updateCompanionFields();
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (sending || completed) return;
  if (!configured) { status('Das Formular ist noch nicht eingerichtet. Bitte meldet euch direkt beim Brautpaar.', 'error'); return; }
  updateCompanionFields();
  if (!form.reportValidity()) return;

  const nameInput = $('guest-name');
  const companions = Array.from(companionFields.querySelectorAll('input:enabled'));
  const emptyName = [nameInput, ...companions].find((input) => !input.value.trim());
  if (emptyName) {
    status('Bitte fülle alle sichtbaren Vornamensfelder aus.', 'error');
    emptyName.focus();
    return;
  }

  const data = new FormData(form);
  const name = nameInput.value.trim();
  data.set('name', name);
  data.set('guests', form.elements.attendance.value === 'Ja' ? String(companions.length + 1) : '0');
  if (companions.length) {
    data.set('companions', companions.map((input) => input.value.trim()).join(', '));
  }
  data.set('_subject', `Hochzeits-Rückmeldung: ${name}`);
  sending = true; $('submit').disabled = true; status('Eure Rückmeldung wird gesendet …', 'info');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' }, signal: controller.signal });
    if (!response.ok) {
      if (response.status === 429) throw new Error('Gerade kommen viele Nachrichten an. Bitte wartet etwas und versucht es erneut.');
      throw new Error('Die Rückmeldung konnte nicht bestätigt werden. Bitte versucht es später erneut oder meldet euch direkt beim Brautpaar.');
    }
    completed = true;
    status('Danke, deine Rückmeldung wurde gesendet.', 'success');
    $('submit').textContent = 'Rückmeldung gesendet ✓';
    for (const element of form.elements) element.disabled = true;
  } catch (error) {
    status(error.name === 'AbortError' || error instanceof TypeError ? 'Wir konnten den Eingang nicht bestätigen. Bitte prüft eure Verbindung. Bevor ihr erneut sendet, klärt bei Bedarf mit dem Brautpaar, ob eure Nachricht bereits angekommen ist.' : error.message, 'error');
  } finally { clearTimeout(timer); sending = false; if (!completed) $('submit').disabled = false; }
});
