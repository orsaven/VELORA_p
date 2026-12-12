export const services = [
  { id: 'general', name: 'Stomatologia zachowawcza', duration: 45, price: 300 },
  { id: 'diagnostics', name: 'Diagnostyka', bookingName: 'Pierwsza konsultacja', duration: 30, price: 180 },
  { id: 'hygiene', name: 'Higienizacja i profilaktyka', bookingName: 'Higienizacja', duration: 60, price: 350 },
  { id: 'orthodontics', name: 'Ortodoncja', duration: 30, price: 250 },
  { id: 'implantology', name: 'Implantologia', duration: 45, price: 250 },
  { id: 'prosthetics', name: 'Protetyka', duration: 45, price: 230 },
  { id: 'aesthetic', name: 'Stomatologia estetyczna', duration: 60, price: 1100 },
  { id: 'pediatric', name: 'Stomatologia dziecięca', duration: 30, price: 190 },
];

export const doctors = [
  {
    id: 'anna',
    name: 'lek. dent. Anna Zielińska',
    specialty: 'Stomatologia zachowawcza i estetyczna',
    languages: ['polski', 'angielski'],
    image: './images/clinical-anna.webp',
    bio: 'Wyjaśnia wyniki badania i pomaga pacjentom ustalić kolejność leczenia. W konsultacjach estetycznych omawia możliwości odbudowy zębów z uwzględnieniem ich funkcji.',
    services: ['general', 'diagnostics', 'hygiene', 'aesthetic'],
    hours: { weekdays: [480, 1050], saturday: [540, 840] },
  },
  {
    id: 'michal',
    name: 'lek. dent. Michał Nowak',
    specialty: 'Ortodoncja',
    languages: ['polski', 'angielski'],
    image: './images/clinical-michal.webp',
    bio: 'Prowadzi konsultacje ortodontyczne dla młodzieży i dorosłych. Omawia różnice między aparatami stałymi a nakładkami i przebieg wizyt kontrolnych.',
    services: ['orthodontics', 'diagnostics'],
    hours: { weekdays: [510, 1080], saturday: [570, 840] },
  },
  {
    id: 'katarzyna',
    name: 'lek. dent. Katarzyna Lewandowska',
    specialty: 'Implantologia i protetyka',
    languages: ['polski', 'angielski', 'niemiecki'],
    image: './images/clinical-katarzyna.webp',
    bio: 'Planuje odbudowę uzębienia w etapach. Omawia zakres diagnostyki, dostępne rozwiązania protetyczne i przewidywany przebieg leczenia.',
    services: ['implantology', 'prosthetics', 'diagnostics'],
    hours: { weekdays: [540, 1110], saturday: [540, 840] },
  },
  {
    id: 'julia',
    name: 'lek. dent. Julia Wróbel',
    specialty: 'Stomatologia dziecięca i zachowawcza',
    languages: ['polski', 'angielski'],
    image: './images/clinical-julia.webp',
    bio: 'Pomaga dzieciom oswoić się z fotelem i przebiegiem badania. Z rodzicami i opiekunami rozmawia o kolejnych wizytach oraz codziennej profilaktyce.',
    services: ['pediatric', 'general', 'diagnostics', 'hygiene'],
    hours: { weekdays: [570, 1140], saturday: [570, 840] },
  },
];

export function formatClockTime(minutes) {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}
