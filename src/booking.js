import { doctors, formatClockTime, services } from './data.js';

const STEPS = ['Usługa', 'Specjalista', 'Termin', 'Dane', 'Podsumowanie'];
const WEEKDAYS = ['Pon.', 'Wt.', 'Śr.', 'Czw.', 'Pt.', 'Sob.', 'Niedz.'];
const DEMO_DAYS = 60;
const DAY_MS = 86400000;
const ANY_DOCTOR = 'any';
const WEEKDAY_TIMES = [510, 570, 630, 690, 750, 840, 900, 960, 1020, 1080, 1140];
const SATURDAY_TIMES = [540, 630, 690, 750, 810];
const warsawClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Warsaw', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
const monthFormat = new Intl.DateTimeFormat('pl-PL', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const dateFormat = new Intl.DateTimeFormat('pl-PL', { dateStyle: 'full', timeZone: 'UTC' });
const numberFormat = new Intl.NumberFormat('pl-PL');

export const bookingMarkup = `
  <section class="section booking" id="booking" aria-labelledby="booking-heading">
    <div class="shell">
      <header class="booking-intro">
        <h2 class="section-title" id="booking-heading">Umów wizytę</h2>
        <p>Wybierz usługę, specjalistę i termin.</p>
      </header>
      <div class="booking-layout">
        <div class="booking-panel">
          <ol class="booking-progress" aria-label="Etapy rezerwacji"></ol>
          <form class="booking-form" autocomplete="off" novalidate>
            <div class="booking-stage"></div>
            <p class="booking-error booking-step-error" id="booking-step-error" role="alert" hidden></p>
            <div class="booking-actions">
              <button type="button" class="button button-secondary booking-prev" hidden>Wstecz</button>
              <button type="submit" class="button button-primary booking-next" disabled>Dalej</button>
            </div>
          </form>
          <div class="booking-confirmation" hidden></div>
        </div>
        <aside class="booking-summary" aria-label="Wybrana wizyta">
          <details class="booking-summary-details" open>
            <summary>Wybrana wizyta</summary>
            <dl class="booking-summary-grid"></dl>
          </details>
        </aside>
      </div>
    </div>
  </section>
`;

function dateFromKey(key) {
  return new Date(`${key}T00:00:00Z`);
}

function dateKey(date) {
  return date.toISOString().slice(0, 10);
}

function addDays(key, count) {
  return dateKey(new Date(dateFromKey(key).getTime() + count * DAY_MS));
}

function monthOf(key) {
  return key.slice(0, 7);
}

function shiftMonth(month, count) {
  const date = dateFromKey(`${month}-01`);
  date.setUTCMonth(date.getUTCMonth() + count);
  return monthOf(dateKey(date));
}

function demoRange(now = new Date()) {
  const { year, month, day, hour, minute } = Object.fromEntries(warsawClock.formatToParts(now).map(({ type, value }) => [type, value]));
  const today = `${year}-${month}-${day}`;
  return { min: today, max: addDays(today, DEMO_DAYS), minute: Number(hour) * 60 + Number(minute) };
}

function openDay(day, range) {
  return Boolean(day && day >= range.min && day <= range.max && dateFromKey(day).getUTCDay() !== 0);
}

function compatibleDoctors(serviceId) {
  return doctors.filter((doctor) => doctor.services.includes(serviceId));
}

function findService(id) {
  return services.find((service) => service.id === id);
}

function findDoctor(id) {
  return doctors.find((doctor) => doctor.id === id);
}

function demoSlots(day, service, doctorId, range = demoRange()) {
  if (!service || !doctorId || !openDay(day, range)) return [];

  const allowed = compatibleDoctors(service.id).filter((doctor) => doctorId === ANY_DOCTOR || doctor.id === doctorId);
  const dayNumber = Math.floor(dateFromKey(day).getTime() / DAY_MS);
  const saturday = dateFromKey(day).getUTCDay() === 6;
  const period = saturday ? 'saturday' : 'weekdays';
  const times = saturday ? SATURDAY_TIMES : WEEKDAY_TIMES;

  return times.map((minutes) => {
    const assigned = allowed.find((doctor) => {
      const index = doctors.indexOf(doctor);
      const [start, end] = doctor.hours[period];
      const busy = ((dayNumber + index * 5 + Math.floor(minutes / 30)) % 7) === 0;
      return !busy && minutes >= start && minutes + service.duration <= end
        && (day !== range.min || minutes > range.minute);
    });

    return { time: formatClockTime(minutes), doctorId: assigned?.id ?? '' };
  });
}

const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => htmlEntities[character]);
}

function serviceName(service) {
  return service?.bookingName ?? service?.name;
}

function priceLabel(service) {
  return service?.price ? `od ${numberFormat.format(service.price)} zł` : '';
}

function choice(name, value, content, checked) {
  return `<label class="booking-choice">
    <input type="radio" name="${name}" value="${escapeHtml(value)}"${checked ? ' checked' : ''}>
    <span class="booking-choice-content">${content}</span>
  </label>`;
}

function stageHeading(text, copy = '') {
  return `<h3 class="booking-stage-title" id="booking-stage-heading" tabindex="-1">${text}</h3>
    ${copy ? `<p class="booking-stage-copy">${copy}</p>` : ''}`;
}

function renderService(state) {
  const cards = services.map((service) => choice('service', service.id, `
    <span class="booking-choice-title">${escapeHtml(serviceName(service))}</span>
    <span class="booking-choice-meta">${service.duration} min</span>`, state.serviceId === service.id));
  return `${stageHeading('Wybierz usługę')}
    <div class="booking-choices booking-choices--services" role="radiogroup" aria-labelledby="booking-stage-heading" aria-describedby="booking-step-error">${cards.join('')}</div>`;
}

function renderSpecialist(state) {
  const any = choice('doctor', ANY_DOCTOR, `
    <span class="booking-doctor-text">
      <span class="booking-choice-title">Dowolny dostępny specjalista</span>
      <span class="booking-choice-meta">Wybór godziny wskaże specjalistę.</span>
    </span>`, state.doctorId === ANY_DOCTOR);
  const service = findService(state.serviceId);
  const cards = compatibleDoctors(state.serviceId).map((doctor) => choice('doctor', doctor.id, `
    <img class="booking-doctor-photo" src="${escapeHtml(doctor.image)}" width="56" height="56" loading="lazy" decoding="async" alt="">
    <span class="booking-doctor-text">
      <span class="booking-choice-title">${escapeHtml(doctor.name)}</span>
      <span class="booking-choice-meta">${escapeHtml(doctor.specialty)} · ${service.duration} min</span>
    </span>`, state.doctorId === doctor.id));
  return `${stageHeading('Wybierz specjalistę')}
    <div class="booking-choices booking-choices--doctors" role="radiogroup" aria-labelledby="booking-stage-heading" aria-describedby="booking-step-error">${cards.join('')}${any}</div>`;
}

function monthDays(month) {
  const days = [];
  for (let day = `${month}-01`; monthOf(day) === month; day = addDays(day, 1)) days.push(day);
  return days;
}

function renderCalendar(state, range) {
  const startsAt = (dateFromKey(`${state.month}-01`).getUTCDay() + 6) % 7;
  const days = monthDays(state.month);
  const focusDay = [state.calendarCursor, state.date, ...days].find((day) => monthOf(day) === state.month && openDay(day, range));
  const blankDays = '<span class="booking-day-spacer" aria-hidden="true"></span>'.repeat(startsAt);
  const dayButtons = days.map((day) => {
    const open = openDay(day, range);
    const today = day === range.min;
    const label = dateFormat.format(dateFromKey(day));
    return `<button type="button" class="booking-day${today ? ' booking-day--today' : ''}" data-booking-day="${day}"
      aria-label="${label}${open ? '' : ', niedostępny'}" aria-pressed="${state.date === day}"
      tabindex="${day === focusDay ? 0 : -1}"${today ? ' aria-current="date"' : ''}${open ? '' : ' disabled'}>${Number(day.slice(-2))}</button>`;
  });
  return `<div class="booking-calendar">
    <div class="booking-calendar-head">
      <button type="button" class="booking-calendar-nav" data-booking-month="-1" aria-label="Poprzedni miesiąc"${state.month <= monthOf(range.min) ? ' disabled' : ''}>‹</button>
      <p class="booking-month" aria-live="polite">${monthFormat.format(dateFromKey(`${state.month}-01`))}</p>
      <button type="button" class="booking-calendar-nav" data-booking-month="1" aria-label="Następny miesiąc"${state.month >= monthOf(range.max) ? ' disabled' : ''}>›</button>
    </div>
    <div class="booking-weekdays" aria-hidden="true">${WEEKDAYS.map((day) => `<span>${day}</span>`).join('')}</div>
    <div class="booking-days" role="group" aria-label="Dni miesiąca. Użyj klawiszy strzałek, aby zmienić dzień.">${blankDays}${dayButtons.join('')}</div>
  </div>`;
}

function renderTimes(state, range) {
  const items = demoSlots(state.date, findService(state.serviceId), state.doctorId, range);
  const available = items.some((slot) => slot.doctorId);
  const status = !state.date ? 'Wybierz dzień, aby zobaczyć godziny.'
    : available ? 'Wybierz godzinę. Przekreślone godziny są niedostępne.'
    : 'Brak dostępnych godzin w tym dniu. Wybierz inny dzień.';
  const options = items.map(({ time, doctorId }) => `
    <label class="booking-slot">
      <input type="radio" name="time" value="${time}" aria-label="${time}${doctorId ? '' : ', niedostępna godzina'}"${doctorId ? '' : ' disabled'}${state.time === time && doctorId ? ' checked' : ''}>
      <span>${time}</span>
    </label>`);
  return `<div class="booking-times">
    <p class="booking-slot-status" id="booking-slot-status" role="status">${status}</p>
    <div class="booking-slots" role="radiogroup" aria-label="Godziny wizyty" aria-describedby="booking-slot-status booking-step-error">${options.join('')}</div>
  </div>`;
}

function field(key, label, type, wide = false) {
  return `<div class="booking-field${wide ? ' booking-field--wide' : ''}">
    <label for="booking-${key}">${label}</label>
    <input type="${type}" id="booking-${key}" data-booking-field="${key}" maxlength="${type === 'tel' ? 30 : 150}"
      aria-describedby="booking-${key}-error" required>
    <p class="booking-error" id="booking-${key}-error" hidden></p>
  </div>`;
}

function renderDetails() {
  return `${stageHeading('Dane kontaktowe', 'Użyj przykładowych danych.')}
    <div class="booking-fields">
      ${field('name', 'Imię i nazwisko', 'text', true)}
      ${field('email', 'E-mail', 'email')}
      ${field('phone', 'Numer telefonu', 'tel')}
    </div>`;
}

function chosenSlot(state, range) {
  return demoSlots(state.date, findService(state.serviceId), state.doctorId, range)
    .find((slot) => slot.time === state.time && slot.doctorId);
}

function appointmentRows(state) {
  const service = findService(state.serviceId);
  const actualDoctor = findDoctor(chosenSlot(state)?.doctorId);
  const doctor = actualDoctor ?? findDoctor(state.doctorId);
  const rows = [
    ['Usługa', serviceName(service)],
    ['Specjalista', doctor?.name ?? (state.doctorId === ANY_DOCTOR ? 'Dowolny dostępny specjalista' : '')],
    ['Data', state.date ? dateFormat.format(dateFromKey(state.date)) : ''],
    ['Godzina', state.time],
    ['Czas wizyty', service ? `ok. ${service.duration} min` : ''],
  ];
  if (priceLabel(service)) rows.push(['Cena orientacyjna', priceLabel(service)]);
  return rows;
}

function rowsMarkup(rows) {
  return rows.map(([label, value]) => `<div><dt>${label}</dt><dd>${escapeHtml(value || '—')}</dd></div>`).join('');
}

function renderReview(state) {
  return `${stageHeading('Sprawdź dane wizyty')}
    <dl class="booking-review-grid">${rowsMarkup([
      ...appointmentRows(state),
      ['Imię i nazwisko', state.details.name],
      ['E-mail', state.details.email],
      ['Numer telefonu', state.details.phone],
    ])}</dl>`;
}

function validPhone(value) {
  const count = value.replace(/\D/g, '').length;
  return /^\+?[\d ().-]+$/.test(value) && count >= 7 && count <= 15;
}

function emptyDetails() {
  return { name: '', email: '', phone: '' };
}

export function initBooking() {
  const booking = document.getElementById('booking');
  if (!booking) return;

  const progress = booking.querySelector('.booking-progress');
  const form = booking.querySelector('.booking-form');
  const stage = booking.querySelector('.booking-stage');
  const stepError = booking.querySelector('.booking-step-error');
  const previous = booking.querySelector('.booking-prev');
  const next = booking.querySelector('.booking-next');
  const confirmation = booking.querySelector('.booking-confirmation');
  const summary = booking.querySelector('.booking-summary-details');
  const summaryList = summary.querySelector('dl');
  const narrow = window.matchMedia('(max-width: 800px)');
  const state = { step: 0, serviceId: '', doctorId: '', date: '', time: '', details: emptyDetails(), month: '', calendarCursor: '' };

  function showError(text = '') {
    stepError.textContent = text;
    stepError.hidden = !text;
  }

  function renderSummary() {
    summaryList.innerHTML = rowsMarkup(appointmentRows(state));
  }

  function renderSchedule() {
    const range = demoRange();
    if (state.date && !openDay(state.date, range)) {
      state.date = '';
      state.time = '';
    }
    const month = monthOf(state.date || range.min);
    if (!state.month || state.month < monthOf(range.min) || state.month > monthOf(range.max)) state.month = month;
    stage.querySelector('.booking-schedule').innerHTML = `${renderCalendar(state, range)}${renderTimes(state, range)}`;
  }

  function render(focus = false) {
    const current = state.step;
    showError();
    form.hidden = false;
    progress.hidden = false;
    confirmation.hidden = true;
    progress.innerHTML = STEPS.map((label, index) => `<li${index === current ? ' aria-current="step"' : ''}${index < current ? ' data-complete="true"' : ''}>
      <span class="booking-step-index" aria-hidden="true">${index + 1}</span><span class="booking-step-label">${label}</span>
    </li>`).join('');

    if (current === 0) stage.innerHTML = renderService(state);
    else if (current === 1) stage.innerHTML = renderSpecialist(state);
    else if (current === 2) {
      stage.innerHTML = `${stageHeading('Wybierz dzień i godzinę')}<div class="booking-schedule"></div>`;
      renderSchedule();
    } else if (current === 3) {
      stage.innerHTML = renderDetails();
      for (const [key, value] of Object.entries(state.details)) stage.querySelector(`[data-booking-field="${key}"]`).value = value;
    } else stage.innerHTML = renderReview(state);

    previous.hidden = current === 0;
    next.disabled = false;
    next.textContent = current === STEPS.length - 1 ? 'Zakończ wybór' : 'Dalej';
    renderSummary();
    if (focus) stage.querySelector('h3').focus();
  }

  function changeService(id) {
    if (id === state.serviceId) return;
    state.serviceId = id;
    if (state.doctorId !== ANY_DOCTOR && !compatibleDoctors(id).some((doctor) => doctor.id === state.doctorId)) state.doctorId = '';
    state.time = '';
  }

  function changeDoctor(id) {
    if (id === state.doctorId) return;
    state.doctorId = id;
    state.time = '';
  }

  function focusDay(day) {
    state.calendarCursor = day;
    if (state.month !== monthOf(day)) {
      state.month = monthOf(day);
      renderSchedule();
    }

    for (const button of stage.querySelectorAll('[data-booking-day]')) button.tabIndex = button.dataset.bookingDay === day ? 0 : -1;
    stage.querySelector(`[data-booking-day="${day}"]`)?.focus();
  }

  function shiftCalendar(count, preferDay = '') {
    const range = demoRange();
    const month = shiftMonth(state.month, count);
    if (month < monthOf(range.min) || month > monthOf(range.max)) return;
    state.month = month;
    const open = monthDays(month).filter((day) => openDay(day, range));
    state.calendarCursor = open.find((day) => day.slice(-2) >= preferDay) ?? open.at(-1) ?? '';
    renderSchedule();

    const navigation = stage.querySelector(`[data-booking-month="${count}"]:not(:disabled)`);
    const day = stage.querySelector('[data-booking-day][tabindex="0"]');
    const fallback = stage.querySelector('.booking-calendar-nav:not(:disabled)');
    (preferDay ? day ?? fallback : navigation ?? day ?? fallback)?.focus();
  }

  function fieldError(input, message = '') {
    const error = input.parentElement.querySelector('.booking-error');
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
    error.textContent = message;
    error.hidden = !message;
  }

  function validateDetails() {
    const { name, email, phone } = state.details;
    const invalid = {
      name: !name.trim() ? 'Wpisz imię i nazwisko.' : '',
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? 'Wpisz poprawny adres e-mail.' : '',
      phone: !validPhone(phone.trim()) ? 'Wpisz numer zawierający od 7 do 15 cyfr.' : '',
    };
    for (const input of stage.querySelectorAll('[data-booking-field]')) fieldError(input, invalid[input.dataset.bookingField]);
    const first = Object.keys(invalid).find((key) => invalid[key]);
    if (first) stage.querySelector(`[data-booking-field="${first}"]`).focus();
    else for (const key of Object.keys(state.details)) state.details[key] = state.details[key].trim();
    return !first;
  }

  function complete() {
    const rows = appointmentRows(state);
    state.details = emptyDetails();
    stage.replaceChildren();
    form.hidden = true;
    progress.hidden = true;
    confirmation.innerHTML = `
      <h3 class="booking-stage-title" tabindex="-1">Dziękujemy</h3>
      <dl class="booking-summary-grid">${rowsMarkup(rows)}</dl>
      <a href="#top" class="button button-secondary booking-return">Wróć na stronę</a>`;
    confirmation.hidden = false;
    confirmation.querySelector('h3').focus();
  }

  function reset() {
    Object.assign(state, { step: 0, serviceId: '', doctorId: '', date: '', time: '', details: emptyDetails(), month: '', calendarCursor: '' });
    confirmation.replaceChildren();
    render();
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (state.step === 0 && !findService(state.serviceId)) {
      showError('Wybierz usługę, aby przejść dalej.');
      stage.querySelector('input').focus();
      return;
    }
    if (state.step === 1 && !state.doctorId) {
      showError('Wybierz specjalistę lub dowolnego dostępnego specjalistę.');
      stage.querySelector('input').focus();
      return;
    }
    if (state.step === 2 && !chosenSlot(state)) {
      state.time = '';
      renderSchedule();
      renderSummary();
      showError(state.date ? 'Wybierz dostępną godzinę.' : 'Wybierz dzień i godzinę wizyty.');
      const target = stage.querySelector('.booking-slot input:enabled') ?? stage.querySelector('[data-booking-day][tabindex="0"]');
      (target ?? stage.querySelector('h3')).focus();
      return;
    }
    if (state.step === 3 && !validateDetails()) return;

    if (state.step === STEPS.length - 1) {
      if (chosenSlot(state)) complete();
      else {
        state.step = 2;
        state.time = '';
        render(true);
        showError('Wybierz inną godzinę.');
      }
      return;
    }

    state.step += 1;
    render(true);
  });

  previous.addEventListener('click', () => {
    state.step -= 1;
    render(true);
  });

  stage.addEventListener('change', (event) => {
    const { name, value } = event.target;
    if (name === 'service') changeService(value);
    else if (name === 'doctor') changeDoctor(value);
    else if (name === 'time') state.time = value;
    else return;
    showError();
    renderSummary();
  });

  stage.addEventListener('input', (event) => {
    const input = event.target;
    const key = input.dataset.bookingField;
    if (key) {
      state.details[key] = input.value;
      fieldError(input);
    }
  });

  stage.addEventListener('click', (event) => {
    const navigation = event.target.closest('[data-booking-month]');
    if (navigation) shiftCalendar(Number(navigation.dataset.bookingMonth));
    const day = event.target.closest('[data-booking-day]:enabled')?.dataset.bookingDay;
    if (!day) return;
    if (day !== state.date) state.time = '';
    state.date = day;
    state.calendarCursor = day;
    showError();
    renderSchedule();
    focusDay(day);
    renderSummary();
  });

  stage.addEventListener('keydown', (event) => {
    const day = event.target.dataset.bookingDay;
    if (!day) return;
    const range = demoRange();
    const offsets = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    const offset = offsets[event.key];
    if (offset) {
      event.preventDefault();
      let candidate = addDays(day, offset);
      while (candidate >= range.min && candidate <= range.max && !openDay(candidate, range)) candidate = addDays(candidate, offset);
      if (openDay(candidate, range)) focusDay(candidate);
    } else if (event.key === 'PageUp' || event.key === 'PageDown') {
      event.preventDefault();
      shiftCalendar(event.key === 'PageUp' ? -1 : 1, day.slice(-2));
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const offsetFromMonday = (dateFromKey(day).getUTCDay() + 6) % 7;
      const week = Array.from({ length: 7 }, (_, index) => addDays(day, index - offsetFromMonday)).filter((candidate) => openDay(candidate, range));
      const candidate = event.key === 'Home' ? week[0] : week.at(-1);
      if (candidate) focusDay(candidate);
    }
  });

  confirmation.addEventListener('click', (event) => {
    if (event.target.closest('.booking-return')) window.requestAnimationFrame(reset);
  });

  document.addEventListener('velora:booking', (event) => {
    const { serviceId, doctorId } = event.detail ?? {};
    const requestedService = findService(serviceId);
    const requestedDoctor = findDoctor(doctorId);
    if (!requestedService && !requestedDoctor) {
      if (!confirmation.hidden) reset();
      return;
    }

    if (!confirmation.hidden) reset();
    if (requestedService) changeService(requestedService.id);
    if (requestedDoctor) {
      if (!requestedDoctor.services.includes(state.serviceId)) changeService(requestedDoctor.services[0]);
      changeDoctor(requestedDoctor.id);
    }
    state.step = requestedService && !requestedDoctor ? 1 : 0;
    render();
  });

  function updateSummaryMode() {
    summary.open = !narrow.matches;
  }
  narrow.addEventListener('change', updateSummaryMode);
  updateSummaryMode();
  render();
}
