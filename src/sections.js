import { servicesMarkup, pricingMarkup, initCatalog } from './catalog.js';
import { teamMarkup, experienceMarkup, initPeople } from './people.js';
import { technologyMarkup } from './editorial.js';
import { bookingMarkup, initBooking } from './booking.js';
import { faqMarkup, contactMarkup, footerMarkup } from './contact.js';
import './catalog.css';
import './people.css';
import './booking.css';
import './contact.css';

export function mountSections() {
  document.querySelector('#page-sections').innerHTML = [
    servicesMarkup,
    technologyMarkup,
    teamMarkup,
    experienceMarkup,
    bookingMarkup,
    pricingMarkup,
    faqMarkup,
    contactMarkup,
  ].join('');
  document.querySelector('#footer-root').outerHTML = footerMarkup;

  initCatalog();
  initPeople();
  initBooking();
}
