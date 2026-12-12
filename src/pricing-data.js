const baseTreatment = {
  general: 'Wypełnienie kompozytowe',
  diagnostics: 'Konsultacja stomatologiczna',
  hygiene: 'Higienizacja',
  orthodontics: 'Konsultacja ortodontyczna',
  implantology: 'Konsultacja implantologiczna',
  prosthetics: 'Konsultacja protetyczna',
  aesthetic: 'Wybielanie zębów',
  pediatric: 'Wizyta adaptacyjna',
};

const additionalTreatments = {
  general: [['Odbudowa zęba', 460], ['Konsultacja endodontyczna', 230]],
  diagnostics: [['Zdjęcie punktowe', 55], ['Skan wewnątrzustny', 200]],
  hygiene: [['Usunięcie kamienia nazębnego', 220], ['Fluoryzacja', 110]],
  orthodontics: [['Dokumentacja ortodontyczna', 330], ['Wizyta kontrolna', 190]],
  implantology: [['Planowanie implantologiczne', 450], ['Wszczepienie pojedynczego implantu', 3400]],
  prosthetics: [['Korona pełnoceramiczna', 1900], ['Naprawa protezy', 290]],
  aesthetic: [['Bonding jednego zęba', 650], ['Licówka ceramiczna', 2100]],
  pediatric: [['Lakowanie jednego zęba', 140], ['Wypełnienie zęba mlecznego', 260]],
};

export function getPriceGroups(services) {
  return services.map(({ id, name, price }) => ({
    id,
    name,
    treatments: [[baseTreatment[id], price], ...additionalTreatments[id]],
  }));
}
