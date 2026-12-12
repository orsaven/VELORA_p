import { doctors, formatClockTime, services } from './data.js';

const languageList = new Intl.ListFormat('pl');
const serviceNames = new Map(services.map(({ id, name }) => [id, name]));
const experienceSteps = [
  { title: 'Rejestracja', description: 'Wybierasz rodzaj wizyty i dogodny termin.' },
  { title: 'Konsultacja', description: 'Rozmawiamy o Twoich potrzebach, przeprowadzamy badanie i omawiamy jego wyniki.' },
  { title: 'Plan leczenia', description: 'Przedstawiamy dostępne możliwości, kolejność zabiegów i przewidywane koszty.' },
  { title: 'Leczenie i kontrola', description: 'Realizujemy uzgodniony plan i w razie potrzeby ustalamy dalszą opiekę.' },
];

function profileMarkup(doctor) {
  const weekdays = doctor.hours.weekdays.map(formatClockTime).join('–');
  const saturday = doctor.hours.saturday.map(formatClockTime).join('–');
  return `
    <figure class="people-profile-media">
      <img class="people-portrait people-profile-portrait" src="${doctor.image}" alt="Portret: ${doctor.name}" width="720" height="900" decoding="async">
    </figure>
    <header class="people-profile-heading">
      <h2 id="people-profile-title">${doctor.name}</h2>
      <p class="people-specialty">${doctor.specialty}</p>
    </header>
    <div class="people-profile-details">
      <p class="people-profile-bio">${doctor.bio}</p>
      <h3>Zakres leczenia</h3>
      <ul class="people-profile-services">
        ${doctor.services.map((id) => `<li>${serviceNames.get(id)}</li>`).join('')}
      </ul>
      <dl class="people-profile-facts">
        <div><dt>Języki konsultacji</dt><dd>${languageList.format(doctor.languages)}</dd></div>
        <div>
          <dt>Godziny pracy</dt>
          <dd class="people-profile-hour"><span>Pon.–pt.</span><span>${weekdays}</span></dd>
          <dd class="people-profile-hour"><span>Sobota</span><span>${saturday}</span></dd>
        </div>
      </dl>
      <a class="button button-primary" href="#booking" data-book-doctor="${doctor.id}">Umów wizytę</a>
    </div>
  `;
}

export const teamMarkup = `
  <section id="doctors" class="section people-team" aria-labelledby="team-title">
    <div class="shell">
      <h2 class="section-title" id="team-title">Poznaj specjalistów</h2>
      <ul class="people-team-list" role="list">
        ${doctors.map((doctor) => `
          <li class="people-team-member">
            <img class="people-portrait" src="${doctor.image}" alt="Portret: ${doctor.name}" width="720" height="900" loading="lazy" decoding="async">
            <div class="people-member-details">
              <h3>${doctor.name}</h3>
              <p class="people-specialty">${doctor.specialty}</p>
              <p class="people-bio">${doctor.bio}</p>
              <div class="people-actions">
                <button type="button" class="button button-secondary" aria-haspopup="dialog" aria-label="Zobacz profil: ${doctor.name}" data-show-profile="${doctor.id}">Zobacz profil</button>
                <a class="button button-primary" href="#booking" aria-label="Umów wizytę: ${doctor.name}" data-book-doctor="${doctor.id}">Umów wizytę</a>
              </div>
            </div>
          </li>
        `).join('')}
      </ul>
    </div>
    <dialog class="people-profile" id="people-profile" aria-labelledby="people-profile-title">
      <div class="people-profile-toolbar">
        <button class="people-profile-close" type="button" aria-label="Zamknij profil" autofocus>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
        </button>
      </div>
      <div class="people-profile-content"></div>
    </dialog>
  </section>
`;

export const experienceMarkup = `
  <section class="section people-experience" id="experience" aria-labelledby="experience-title">
    <div class="shell">
      <h2 class="section-title" id="experience-title">Jak przebiega wizyta</h2>
      <ol class="people-process-list" role="list">
        ${experienceSteps.map(({ title, description }, index) => `
          <li>
            <span class="people-step-number" aria-hidden="true">0${index + 1}</span>
            <div>
              <h3>${title}</h3>
              <p>${description}</p>
            </div>
          </li>
        `).join('')}
      </ol>
    </div>
  </section>
`;

export function initPeople() {
  const team = document.getElementById('doctors');
  const dialog = team.querySelector('.people-profile');
  const content = dialog.querySelector('.people-profile-content');
  const closeButton = dialog.querySelector('.people-profile-close');
  let opener = null;

  team.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-show-profile]');
    if (!trigger || dialog.open) return;

    const doctor = doctors.find(({ id }) => id === trigger.dataset.showProfile);
    if (!doctor) return;

    opener = trigger;
    dialog.returnValue = '';
    content.innerHTML = profileMarkup(doctor);
    dialog.showModal();
  });

  closeButton.addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      const { left, right, top, bottom } = dialog.getBoundingClientRect();
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
        dialog.close();
      }
      return;
    }

    const bookingLink = event.target.closest('a[data-book-doctor]');
    if (bookingLink && !event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      dialog.close('booking');
    }
  });

  dialog.addEventListener('close', () => {
    if (!dialog.open && dialog.returnValue !== 'booking') opener?.focus({ preventScroll: true });
  });
}
