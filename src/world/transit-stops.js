// Metro stops from south to north: where a person stands at the street entrance, and the way it
// faces (degrees turned into a heading). Data only, so the map screen can read it cheaply.
const at = (x, z, deg) => [x, z, (deg * Math.PI) / 180];
export const STOPS = [
  { id: 'metro-cuffe', name: 'Cuffe Parade', local: 'कफ परेड', at: at(56, 550, 270) },
  { id: 'metro-vidhan', name: 'Vidhan Bhavan', local: 'विधान भवन', at: at(-440, 320, 0) },
  { id: 'metro-churchgate', name: 'Churchgate', local: 'चर्चगेट', at: at(-250, -51, 45) },
  { id: 'metro-hutatma', name: 'Hutatma Chowk', local: 'हुतात्मा चौक', at: at(16, 18, 0) },
  { id: 'metro-csmt', name: 'CSMT', local: 'छ. शि. म. टर्मिनस', at: at(199, -409, 0) },
];
