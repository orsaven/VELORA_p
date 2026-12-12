import { services } from './data.js';
import { getPriceGroups } from './pricing-data.js';

const serviceDetails = {
  general: {
    description: 'Leczymy ubytki i odbudowujemy zęby z uwzględnieniem ich funkcji oraz stanu tkanek. Na konsultacji omawiamy zakres i kolejność leczenia.',
    procedures: ['Konsultacja stomatologiczna', 'Leczenie próchnicy', 'Wypełnienia kompozytowe', 'Odbudowa zęba'],
    image: './images/clinical-treatment.webp',
    alt: 'Model zęba i lusterko stomatologiczne przy fotelu zabiegowym',
  },
  diagnostics: {
    description: 'Zaczynamy od rozmowy i badania jamy ustnej. Dodatkowe zdjęcia lub skan dobieramy do wskazań i wykorzystujemy do omówienia planu leczenia.',
    procedures: ['Badanie stomatologiczne', 'Zdjęcia punktowe', 'Skan wewnątrzustny', 'Omówienie wyników'],
    image: './images/clinical-scanner.webp',
    alt: 'Skaner wewnątrzustny w podstawce przed ekranem ze skanem zębów',
  },
  hygiene: {
    description: 'Usuwamy osad i kamień nazębny. Podczas wizyty oceniamy stan dziąseł i pokazujemy, jak czyścić miejsca, do których trudno dotrzeć szczoteczką.',
    procedures: ['Skaling', 'Piaskowanie', 'Polerowanie', 'Instruktaż higieny'],
    image: './images/clinical-hygiene.webp',
    alt: 'Szczoteczka i model zębów do instruktażu higieny',
  },
  orthodontics: {
    description: 'Oceniamy ustawienie zębów i sposób, w jaki pracuje zgryz. Na tej podstawie omawiamy dostępne metody korekty oraz przebieg wizyt kontrolnych.',
    procedures: ['Konsultacja ortodontyczna', 'Dokumentacja zgryzu', 'Ocena wskazań do nakładek', 'Kontrola retencji'],
    image: './images/clinical-orthodontics.webp',
    alt: 'Przezroczysta nakładka ortodontyczna obok modelu zębów i etui',
  },
  implantology: {
    description: 'Oceniamy warunki do uzupełnienia braków zębowych. Konsultacja pomaga zrozumieć możliwości, etapy leczenia i terminy poszczególnych wizyt.',
    procedures: ['Konsultacja implantologiczna', 'Planowanie zabiegu', 'Implant pojedynczego zęba', 'Kontrola po zabiegu'],
    image: './images/clinical-implantology.webp',
    alt: 'Model przekroju żuchwy z implantem pod koroną zęba',
  },
  prosthetics: {
    description: 'Planujemy odbudowę zębów i uzupełnienia protetyczne z uwzględnieniem komfortu gryzienia. Przed leczeniem omawiamy materiały oraz sposób użytkowania.',
    procedures: ['Konsultacja protetyczna', 'Korony i mosty', 'Protezy ruchome', 'Kontrola uzupełnień'],
    image: './images/clinical-prosthetics.webp',
    alt: 'Korona ceramiczna obok gipsowego modelu protetycznego',
  },
  aesthetic: {
    description: 'Sprawdzamy, jakie zmiany koloru i kształtu zębów są możliwe w danym przypadku. Wyjaśniamy zakres zabiegu, jego ograniczenia i zalecenia po wizycie.',
    procedures: ['Konsultacja estetyczna', 'Wybielanie zębów', 'Bonding', 'Licówki ceramiczne'],
    image: './images/clinical-aesthetic.webp',
    alt: 'Wzornik odcieni zębów podczas konsultacji estetycznej',
  },
  pediatric: {
    description: 'Pierwsze spotkanie pozwala dziecku poznać gabinet we własnym tempie. Kolejne etapy wyjaśniamy prostym językiem i omawiamy z opiekunem.',
    procedures: ['Wizyta adaptacyjna', 'Badanie kontrolne', 'Lakowanie zębów', 'Leczenie zębów mlecznych'],
    image: './images/clinical-pediatric.webp',
    alt: 'Dentystka rozmawia z dziewczynką obok tacki z modelem zębów',
  },
};

const firstService = serviceDetails[services[0].id];

export const servicesMarkup = `
  <section class="section catalog-services" id="services" aria-labelledby="service-heading">
    <div class="shell">
      <header class="catalog-service-heading">
        <h2 class="section-title" id="service-heading">Zakres leczenia</h2>
        <p>Wybierz obszar stomatologii, aby poznać dostępne konsultacje i zabiegi.</p>
      </header>

      <div class="catalog-service-layout">
        <div class="catalog-service-tabs" role="tablist" aria-label="Obszary leczenia" aria-orientation="vertical">
          ${services.map(({ id, name }, index) => `
            <button type="button" class="catalog-service-tab" id="service-tab-${id}"
              role="tab" aria-controls="service-panel-${id}" aria-selected="${index === 0}"
              tabindex="${index === 0 ? 0 : -1}">
              <span>${name}</span><span class="catalog-tab-arrow" aria-hidden="true"></span>
            </button>
          `).join('')}
        </div>
        <div class="catalog-service-picker">
          <label for="catalog-service-select">Obszar leczenia</label>
          <select id="catalog-service-select" class="catalog-input catalog-select">
            ${services.map(({ id, name }) => `<option value="${id}">${name}</option>`).join('')}
          </select>
        </div>

        <div class="catalog-service-main">
          <img class="catalog-service-image" src="${firstService.image}" width="1080" height="720"
            alt="${firstService.alt}" loading="lazy" decoding="async">
          ${services.map(({ id, name }, index) => {
            const { description, procedures } = serviceDetails[id];
            return `
              <div class="catalog-service-panel" id="service-panel-${id}" role="tabpanel"
                aria-labelledby="service-tab-${id}" tabindex="0" ${index > 0 ? 'hidden' : ''}>
                <div>
                  <h3 id="service-title-${id}">${name}</h3>
                  <p>${description}</p>
                  <a class="button button-primary catalog-service-link" href="#booking" data-book-service="${id}">Umów konsultację</a>
                </div>
                <div class="catalog-procedure-list">
                  <h4>Przykładowe zabiegi</h4>
                  <ul>
                    ${procedures.map((procedure) => `<li>${procedure}</li>`).join('')}
                  </ul>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  </section>
`;

const priceFormat = new Intl.NumberFormat('pl-PL');
const resultPlural = new Intl.PluralRules('pl-PL');
const priceGroups = getPriceGroups(services);

export const pricingMarkup = `
  <section class="section catalog-pricing" id="pricing" aria-labelledby="pricing-heading">
    <div class="shell">
      <header class="catalog-price-intro">
        <h2 class="section-title" id="pricing-heading">Cennik zabiegów</h2>
        <p>Przykładowe ceny konsultacji i zabiegów. Ostateczny zakres leczenia oraz jego koszt ustalamy po indywidualnej ocenie.</p>
      </header>
      <div class="catalog-price-filters">
        <div>
          <label for="catalog-price-category">Kategoria</label>
          <select id="catalog-price-category" class="catalog-input catalog-select">
            <option value="">Wszystkie kategorie</option>
            ${services.map(({ id, name }) => `<option value="${id}">${name}</option>`).join('')}
          </select>
        </div>
        <div>
          <label for="catalog-price-search">Szukaj zabiegu</label>
          <input class="catalog-input" type="search" id="catalog-price-search" placeholder="np. skan wewnątrzustny" autocomplete="off">
        </div>
      </div>
      <p class="catalog-price-status" role="status" aria-atomic="true" data-price-status></p>
      <div class="catalog-price-empty" data-price-empty hidden>
        <h3>Nie znaleziono zabiegów</h3>
        <p>Zmień kategorię lub wpisz krótszą nazwę zabiegu.</p>
        <button type="button" class="catalog-clear-filters" data-price-clear>Wyczyść filtry</button>
      </div>
      <div class="catalog-price-list">
        ${priceGroups.map(({ id, name, treatments }) => `
          <section class="catalog-price-group" data-price-category="${id}" aria-labelledby="price-category-${id}">
            <h3 id="price-category-${id}">${name}</h3>
            <dl>
              ${treatments.map(([title, amount]) => `
                <div class="catalog-price-item" data-price-procedure>
                  <dt>${title}</dt>
                  <dd>od <strong>${priceFormat.format(amount)}&nbsp;zł</strong></dd>
                </div>
              `).join('')}
            </dl>
          </section>
        `).join('')}
      </div>
    </div>
  </section>
`;

function initServices() {
  const tablist = document.querySelector('.catalog-service-tabs');
  const picker = document.getElementById('catalog-service-select');
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
  const photo = document.querySelector('.catalog-service-image');
  const mobile = window.matchMedia('(max-width: 720px)');

  function updatePanelSemantics() {
    panels.forEach((panel, index) => {
      panel.setAttribute('role', mobile.matches ? 'region' : 'tabpanel');
      panel.setAttribute('aria-labelledby', mobile.matches ? `service-title-${services[index].id}` : tabs[index].id);
      if (mobile.matches) panel.removeAttribute('tabindex');
      else panel.tabIndex = 0;
    });
  }

  function selectService(selectedIndex, moveFocus = false) {
    tabs.forEach((tab, index) => {
      const active = index === selectedIndex;
      tab.tabIndex = active ? 0 : -1;
      tab.setAttribute('aria-selected', String(active));
      panels[index].hidden = !active;
    });
    picker.value = services[selectedIndex].id;
    picker.setAttribute('aria-controls', panels[selectedIndex].id);
    const { image, alt } = serviceDetails[picker.value];
    if (photo.getAttribute('src') !== image) {
      photo.alt = alt;
      photo.src = image;
    }
    if (moveFocus) tabs[selectedIndex].focus();
  }

  updatePanelSemantics();
  selectService(0);
  mobile.addEventListener('change', updatePanelSemantics);
  picker.addEventListener('change', () => selectService(picker.selectedIndex));

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectService(index));
    tab.addEventListener('keydown', (event) => {
      const targets = {
        ArrowDown: (index + 1) % tabs.length,
        ArrowUp: (index - 1 + tabs.length) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!Object.hasOwn(targets, event.key)) return;
      event.preventDefault();
      selectService(targets[event.key], true);
    });
  });
}

function normalizeSearch(value) {
  return value.toLocaleLowerCase('pl').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ł', 'l');
}

function initPricing() {
  const section = document.getElementById('pricing');
  const category = section.querySelector('#catalog-price-category');
  const search = section.querySelector('#catalog-price-search');
  const status = section.querySelector('[data-price-status]');
  const empty = section.querySelector('[data-price-empty]');
  const groups = Array.from(section.querySelectorAll('[data-price-category]'), (group) => {
    const groupName = group.querySelector('h3').textContent;
    const treatments = Array.from(group.querySelectorAll('[data-price-procedure]'), (row) => ({
      row,
      searchText: normalizeSearch(`${row.querySelector('dt').textContent} ${groupName}`),
    }));
    return { group, treatments };
  });

  function filterPrices() {
    const words = normalizeSearch(search.value).trim().split(/\s+/).filter(Boolean);
    let total = 0;
    groups.forEach(({ group, treatments }) => {
      const matchesCategory = !category.value || category.value === group.dataset.priceCategory;
      let visible = 0;
      treatments.forEach(({ row, searchText }) => {
        const match = matchesCategory && words.every((word) => searchText.includes(word));
        row.hidden = !match;
        visible += Number(match);
      });
      group.hidden = visible === 0;
      total += visible;
    });

    const resultLabels = { one: 'zabieg', few: 'zabiegi', many: 'zabiegów' };
    status.textContent = total === 0 ? 'Brak wyników' : `${total} ${resultLabels[resultPlural.select(total)]}`;
    empty.hidden = total !== 0;
  }

  search.addEventListener('input', filterPrices);
  category.addEventListener('change', filterPrices);
  section.querySelector('[data-price-clear]').addEventListener('click', () => {
    category.value = '';
    search.value = '';
    filterPrices();
    search.focus();
  });
  filterPrices();
}

export function initCatalog() {
  initServices();
  initPricing();
}
