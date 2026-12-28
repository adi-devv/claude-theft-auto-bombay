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

// What people say when a landmark goes past the window: once each, ever. By landmark, by speaker.
export const CHATTER = {
  flora_fountain: { Kabir: ['Flora. Best view in Fort, and nobody looks up.'], Savitri: ['All that water and not one fish. Waste.'] },
  churchgate: { Kabir: ['Churchgate at nine is a rugby match with tiffins.'] },
  eros: { Kabir: ['Eros. I saw one film there eleven times. The AC worked.'], Savitri: ['My cousin wept in that cinema. It was a comedy.'] },
  wankhede: { Kabir: ['Wankhede. When it roars, my fares forget to pay.'] },
  cst: { Kabir: ['The terminus. Even the gargoyles look late.'], Savitri: ['Three million people. And they say MY market is crowded.'], 'Professor D’Mello': ['Eighteen eighty-seven. The peacocks on it are anatomically optimistic.'] },
  rajabai: { Kabir: ['Rajabai says ten past. Rajabai is being kind.'], 'Professor D’Mello': ['That clock is four minutes slow. I have written to them.'] },
  gpo: { Kabir: ['The GPO. My father’s letter is still in there somewhere.'], 'Professor D’Mello': ['The largest post office ever to lose my parcel.'] },
  metro_cinema: { Kabir: ['Metro. First day, first show, last row.'], Savitri: ['They sell popcorn for the price of a pomfret!'] },
  crawford: { Kabir: ['Crawford. Buy one mango, get four opinions.'], Savitri: ['Left side honest. Right side my relatives. Go left.'] },
  regal_cinema: { Kabir: ['Regal. The rain waits for the interval there.'], 'Professor D’Mello': ['A cinema? What happened to the band-stand?'], Savitri: ['Park near Regal? You would sooner park on the moon.'] },
  museum: { 'Professor D’Mello': ['The museum. They have my umbrella. Since 1974.'], Savitri: ['My grandmother’s net is in there. With a label!'] },
  jehangir: { Kabir: ['That gallery sold a painting of my taxi. For more than my taxi.'] },
  taj: { Kabir: ['One tea in there costs one tyre out here.'], 'Professor D’Mello': ['The front faces the sea. Everyone insists it does not.'], Savitri: ['We were here first. They have better curtains.'] },
  gateway: { Kabir: ['The Gateway. Four hundred pigeons and one selfie stick each.'] },
  bse: { Kabir: ['The Exchange. My fares go in singing, come out walking.'] },
  bmc: { Kabir: ['The Corporation. I complained about a pothole. It has seniority now.'], Savitri: ['I waited there nine hours. For a form. For a form!'] },
};
