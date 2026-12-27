// Everybody in the story, all fictional. `id` is the name a subtitle speaks under; the first
// time somebody talks the HUD shows their title card, and the pause menu keeps a page of them.
// `after`: the job that introduces them, for the pages not yet filled in. Owner: PLAY.
export const CAST = [
  { id: 'Kabir', name: 'Kabir “Kabby” Sawant', role: 'You. Night taxi, badge 4471', color: '#ffb347', you: true,
    bio: 'Born over a tailor’s shop in Dhobi Talao. Inherited a kaali-peeli, its loan and his father’s habit of never using the horn after midnight.' },
  { id: 'Firoza', name: 'Firoza Meherzad', role: 'Café Meherzad, third generation', color: '#7fd6a4', after: 'm1_delivery',
    bio: 'Has run the café on Veer Nariman Road since she was nineteen. Extends credit to students, never to landlords.' },
  { id: 'Bosco', name: 'Bosco Pinto', role: 'Panel beater, retired from racing', color: '#6fc3df', after: 'm2_chase',
    bio: 'Once drove Colaba to the Opera House in six minutes with a wedding cake on his lap. The cake survived. The marriage is his favourite joke.' },
  { id: 'Nalini', name: 'Nalini Rege', role: 'Lock engineer, retired', color: '#c79bf2', after: 'm3_tail',
    bio: 'Built vault doors for forty years and remembers every one like a niece. Does the crossword in ink.' },
  { id: 'Khemka', name: 'Tuli Khemka', role: 'Property shark', color: '#ff6f61', after: 'm3_tail',
    bio: 'Buys old buildings by the street and sells the view twice. His grandfather left Café Meherzad without paying, in 1938.' },
  { id: 'Professor D’Mello', name: 'Eustace D’Mello', role: 'Keeper of maps, Town Hall', color: '#f2d28b', after: 'm6_maproom',
    bio: 'Has not left the reading room before closing time since the trams stopped. Can date any street corner by its kerbstones.' },
  { id: 'Savitri', name: 'Savitri Tandel', role: 'Koli boat owner, Colaba', color: '#58c7b8', after: 'm6_maproom',
    bio: 'Eleven boats, four hundred relatives and the loudest voice at the morning auction. Her family was landing fish here before there was a Bombay to sell it to.' },
  { id: 'Shroff', name: 'Viren Shroff', role: 'The money behind Khemka', color: '#e06c9f', after: 'm6_maproom',
    bio: 'Wants to pour a marina over the Koli wharf. Has never been on a boat. They make him sick.' },
  { id: 'Inspector Kamat', name: 'Vidya Kamat', role: 'Inspector, Azad Maidan', color: '#8fb4ff', after: 'm7_ice',
    bio: 'The only officer on the night roster who reads the whole file. Knows exactly how many red lights Kabir has met personally.' },
];
export const castOf = (who) => CAST.find((p) => p.id === who) || null;
