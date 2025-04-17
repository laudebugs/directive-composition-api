export const PLANETS = [
  {
    name: 'Mercury',
    mass: 0.055,
    diameter: 4879,
    moons: 0,
    distanceFromSun: 57.9,
    hasRings: false,
    hasLife: false,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Mercury_in_color_-_Prockter07-edit1.jpg/220px-Mercury_in_color_-_Prockter07-edit1.jpg',
    color: '#938E92'
  },
  {
    name: 'Venus',
    mass: 0.815,
    diameter: 12104,
    moons: 0,
    distanceFromSun: 108.2,
    hasRings: false,
    hasLife: false,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Venus-real_color.jpg/220px-Venus-real_color.jpg',
    color: '#93907D'
  },
  {
    name: 'Earth',
    mass: 1,
    diameter: 12756,
    moons: 1,
    distanceFromSun: 149.6,
    hasRings: false,
    hasLife: true,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/The_Earth_seen_from_Apollo_17.jpg/220px-The_Earth_seen_from_Apollo_17.jpg',
    color: '#7D9390'
  },
  {
    name: 'Mars',
    mass: 0.107,
    diameter: 6792,
    moons: 2,
    distanceFromSun: 227.9,
    hasRings: false,
    hasLife: false,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/OSIRIS_Mars_true_color.jpg/220px-OSIRIS_Mars_true_color.jpg',
    color: '#F78A65'
  },
  {
    name: 'Jupiter',
    mass: 317.8,
    diameter: 142984,
    moons: 79,
    distanceFromSun: 778.6,
    hasRings: true,
    hasLife: false,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Jupiter_and_its_shrunken_Great_Red_Spot.jpg/220px-Jupiter_and_its_shrunken_Great_Red_Spot.jpg',
    color: '#B09474'
  },
  {
    name: 'Saturn',
    mass: 95.2,
    diameter: 120536,
    moons: 62,
    distanceFromSun: 1433.5,
    hasRings: true,
    hasLife: false,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Saturn_during_Equinox.jpg/220px-Saturn_during_Equinox.jpg',
    color: '#E3BE78'
  },
  {
    name: 'Uranus',
    mass: 14.6,
    diameter: 51118,
    moons: 27,
    distanceFromSun: 2872.5,
    hasRings: true,
    hasLife: false,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Uranus2.jpg/220px-Uranus2.jpg',
    color: '#D3FAFA'
  },
  {
    name: 'Neptune',
    mass: 17.2,
    diameter: 49528,
    moons: 14,
    distanceFromSun: 4495.1,
    hasRings: true,
    hasLife: false,
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Neptune_Full.jpg/220px-Neptune_Full.jpg',
    color: '#384FCF'
  },
] //as const;

export type TPlanet = typeof PLANETS[number];
export type TPlanetKeys = keyof TPlanet;
