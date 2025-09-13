let drivers = [
  { id: 1, name: 'Max Verstappen', team: 'Red Bull Racing', nationality: 'Dutch', championships: 3 },
  { id: 2, name: 'Lewis Hamilton', team: 'Mercedes', nationality: 'British', championships: 7 },
  { id: 3, name: 'Charles Leclerc', team: 'Ferrari', nationality: 'Monégasque', championships: 0 }
];

let teams = [
  { id: 1, name: 'Red Bull Racing', country: 'Austria', championships: 6, principal: 'Christian Horner' },
  { id: 2, name: 'Mercedes', country: 'Germany', championships: 8, principal: 'Toto Wolff' },
  { id: 3, name: 'Ferrari', country: 'Italy', championships: 16, principal: 'Frédéric Vasseur' }
];

let races = [
  { id: 1, name: 'Monaco Grand Prix', country: 'Monaco', circuit: 'Circuit de Monaco', date: '2024-05-26' },
  { id: 2, name: 'Brazilian Grand Prix', country: 'Brazil', circuit: 'Interlagos', date: '2024-11-03' },
  { id: 3, name: 'British Grand Prix', country: 'United Kingdom', circuit: 'Silverstone', date: '2024-07-07' }
];

module.exports = { drivers, teams, races };
