'use strict';
const settings = window.WEDDING;
const $ = (id) => document.getElementById(id);
const text = (id, value) => { $(id).textContent = value; };
function safeUrl(value) { try { const url = new URL(value); return url.protocol === 'https:' ? url.href : ''; } catch { return ''; } }
text('name-one', settings.names[0]); text('name-two', settings.names[1]);
text('intro', settings.intro); text('note', settings.note); text('date', settings.dateLabel);
text('place', settings.place); text('deadline', settings.deadline); text('booking-note', settings.bookingNote);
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
  $('schedule').append(card);
}
for (const item of settings.hotels) {
  const card = $('hotel-template').content.cloneNode(true);
  card.querySelector('.eyebrow').textContent = item.tag;
  card.querySelector('h3').textContent = item.name;
  card.querySelector('.description').textContent = item.text;
  const url = safeUrl(item.url);
  if (url) card.querySelector('a').href = url;
  else { card.querySelector('a').hidden = true; card.querySelector('.pending').hidden = false; }
  $('hotels').append(card);
}
if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.contactEmail)) {
  $('contact').href = `mailto:${settings.contactEmail}`; $('contact').hidden = false;
}
const form = $('rsvp-form');
const count = $('guests');
let previousCount = '1';
let sending = false;
let completed = false;
const endpoint = safeUrl(settings.formEndpoint);
const configured = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint);
function status(message, state) { text('form-status', message); $('form-status').dataset.state = state; }
if (!configured) status('Die Rückmeldung wird bald freigeschaltet. Aktuell werden keine Angaben versendet.', 'info');
form.addEventListener('change', (event) => {
  if (event.target.name !== 'attendance') return;
  const attending = form.elements.attendance.value === 'Ja';
  if (attending) count.value = previousCount;
  else previousCount = count.value || '1';
  count.required = attending;
  count.disabled = !attending;
  $('count-wrap').hidden = !attending;
});
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (sending || completed) return;
  if (!configured) { status('Das Formular ist noch nicht eingerichtet. Bitte meldet euch direkt beim Brautpaar.', 'error'); return; }
  if (!form.reportValidity()) return;
  if (!form.elements.name.value.trim()) { status('Bitte gebt euren Namen ein.', 'error'); form.elements.name.focus(); return; }
  const data = new FormData(form);
  if (form.elements.attendance.value === 'Nein') data.set('guests', '0');
  data.set('_subject', `Hochzeits-Rückmeldung: ${form.elements.name.value.trim()}`);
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
    status('Vielen Dank! Eure Rückmeldung ist bei unserem Formulardienst eingegangen. Wir freuen uns über eure Nachricht.', 'success');
    $('submit').textContent = 'Rückmeldung gesendet ✓';
    for (const element of form.elements) element.disabled = true;
  } catch (error) {
    status(error.name === 'AbortError' || error instanceof TypeError ? 'Wir konnten den Eingang nicht bestätigen. Bitte prüft eure Verbindung. Bevor ihr erneut sendet, klärt bei Bedarf mit dem Brautpaar, ob eure Nachricht bereits angekommen ist.' : error.message, 'error');
  } finally { clearTimeout(timer); sending = false; if (!completed) $('submit').disabled = false; }
});
