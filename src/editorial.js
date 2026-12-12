const technologies = [
  {
    title: 'Diagnostyka cyfrowa',
    text: 'Obrazy cyfrowe uzupełniają badanie i pomagają lekarzowi wyjaśnić pacjentowi ustalenia oraz uzasadnić proponowane leczenie.',
  },
  {
    title: 'Skanowanie wewnątrzustne',
    text: 'Cyfrowy model uzębienia może wspierać planowanie leczenia ortodontycznego i przygotowanie uzupełnień protetycznych.',
  },
  {
    title: 'Przygotowanie stanowiska',
    text: 'Stały układ wyposażenia i oddzielne miejsce przygotowania narzędzi ułatwiają organizację gabinetu pomiędzy wizytami.',
  },
];

export const technologyMarkup = `
  <section class="section technology" aria-labelledby="technology-heading">
    <div class="shell">
      <figure class="technology-media">
        <img src="./images/clinical-technology.webp" width="1536" height="1024" alt="Pracownik przygotowuje pakiety narzędzi przy autoklawie" loading="lazy" decoding="async">
        <figcaption>Stanowisko przygotowania i sterylizacji narzędzi</figcaption>
      </figure>
      <div class="technology-layout">
        <h2 class="section-title" id="technology-heading">Technologia wspierająca decyzje medyczne.</h2>
        <dl class="technology-list">
          ${technologies.map(({ title, text }) => `
            <div><dt>${title}</dt><dd>${text}</dd></div>
          `).join('')}
        </dl>
      </div>
    </div>
  </section>
`;
