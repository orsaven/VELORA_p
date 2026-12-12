const clinic = {
  name: 'VELORA Centrum Stomatologii',
  location: 'Katowice',
  email: 'kontakt@velora.example',
  phone: '+48 XXX XXX XXX',
  hours: [
    ['Pon.–pt.', '08:00–20:00'],
    ['Sobota', '09:00–14:00'],
    ['Niedziela', 'Nieczynne'],
  ],
};

const faqs = [
  {
    question: 'Jak przygotować się do pierwszej konsultacji?',
    answer: 'Zapisz pytania i tematy, które chcesz omówić. Pierwsza konsultacja to czas na rozmowę, badanie i ustalenie, czego potrzebujesz.',
  },
  {
    question: 'Czy muszę zabrać wcześniejszą dokumentację?',
    answer: 'Jeśli masz wcześniejsze zdjęcia lub opisy badań, możesz je przynieść do omówienia. Możesz też przyjść na pierwszą konsultację bez dokumentacji.',
  },
  {
    question: 'Jak wygląda ustalanie planu leczenia?',
    answer: 'Po konsultacji specjalista omawia dostępne możliwości, kolejność wizyt i przewidywane koszty. Plan ustalacie wspólnie przed rozpoczęciem leczenia.',
  },
  {
    question: 'Jak zmienić wybrany termin?',
    answer: 'W podsumowaniu możesz cofnąć się do wyboru dnia i godziny. Po zakończeniu możesz rozpocząć wybór od nowa.',
  },
  {
    question: 'Czy klinika przyjmuje dzieci?',
    answer: 'Zakres usług obejmuje stomatologię dziecięcą. Pierwsza konsultacja daje dziecku i opiekunowi czas na poznanie gabinetu oraz rozmowę z lekarzem.',
  },
  {
    question: 'Kiedy poznam koszt leczenia?',
    answer: 'Szacunkowy koszt omawia się po konsultacji, wraz z proponowanym zakresem leczenia. <a href="#pricing">Cennik</a> pokazuje przykładowe kwoty.',
  },
  {
    question: 'Jak umówić konsultację z wybranym specjalistą?',
    answer: 'Otwórz profil na <a href="#doctors">liście specjalistów</a> i wybierz „Umów wizytę”. Lekarz będzie już wybrany w formularzu.',
  },
];

const hoursMarkup = `
  <dl class="velora-hours">
    ${clinic.hours.map(([day, time]) => `<div><dt>${day}</dt><dd>${time}</dd></div>`).join('')}
  </dl>
`;

export const faqMarkup = `
  <section class="section velora-faq" id="faq" aria-labelledby="faq-title">
    <div class="shell velora-faq__layout">
      <h2 class="section-title" id="faq-title">Przed pierwszą wizytą</h2>
      <div class="velora-faq__list">
        ${faqs.map(({ question, answer }) => `
          <details class="velora-faq__item" name="velora-faq">
            <summary><span>${question}</span><span class="velora-faq__indicator" aria-hidden="true"></span></summary>
            <div class="velora-faq__answer"><p>${answer}</p></div>
          </details>
        `).join('')}
      </div>
    </div>
  </section>
`;

export const contactMarkup = `
  <section class="section velora-contact" id="contact" aria-labelledby="contact-title">
    <div class="shell velora-contact__layout">
      <div class="velora-contact__details">
        <h2 class="section-title" id="contact-title">Kontakt</h2>
        <div class="velora-contact__clinic">
          <h3>${clinic.name}</h3>
          <p>${clinic.location}</p>
        </div>
        <div class="velora-contact__information">
          <div>
            <h3>Godziny otwarcia</h3>
            ${hoursMarkup}
          </div>
          <div>
            <h3>Dane kontaktowe</h3>
            <address class="velora-contact__address">
              <span>${clinic.email}</span>
              <span>${clinic.phone}</span>
            </address>
          </div>
        </div>
        <a class="button button-primary" href="#booking">Umów wizytę</a>
      </div>
      <img class="velora-contact__photo" src="./images/clinical-reception.webp" width="1100" height="734" loading="lazy" decoding="async" alt="Jasna recepcja z ladą i miejscami do siedzenia">
    </div>
  </section>
`;

export const footerMarkup = `
  <footer class="velora-footer">
    <div class="shell">
      <div class="velora-footer__layout">
        <div class="velora-footer__brand">
          <a class="velora-footer__wordmark" href="#top" aria-label="VELORA, początek strony">
            <img src="./velora-wordmark.svg" width="136" height="28" alt="">
          </a>
          <p>Centrum Stomatologii</p>
        </div>
        <nav class="velora-footer__links" aria-label="Nawigacja stopki">
          <p class="velora-footer__label">Nawigacja</p>
          <ul>
            <li><a href="#services">Usługi</a></li>
            <li><a href="#doctors">Specjaliści</a></li>
            <li><a href="#pricing">Cennik</a></li>
            <li><a href="#faq">Informacje dla pacjentów</a></li>
          </ul>
        </nav>
        <div>
          <p class="velora-footer__label">Godziny otwarcia</p>
          ${hoursMarkup}
        </div>
        <div>
          <p class="velora-footer__label">Kontakt</p>
          <address class="velora-footer__address">
            <span>${clinic.location}</span>
            <span>${clinic.email}</span>
            <span>${clinic.phone}</span>
          </address>
        </div>
      </div>
      <div class="velora-footer__notes">
        <p>VELORA to fikcyjna klinika stworzona na potrzeby portfolio ORSAVEN. Przedstawione profile, fotografie, ceny oraz dane kontaktowe mają charakter demonstracyjny. System rezerwacji nie tworzy rzeczywistych wizyt.</p>
        <p class="velora-footer__credit" lang="en">Design &amp; Development — ORSAVEN</p>
      </div>
    </div>
  </footer>
`;

