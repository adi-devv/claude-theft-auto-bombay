// South Bombay, compressed to about half scale. Origin = Flora Fountain.
// +X east, +Z south (north is −Z), metres. See ARCHITECTURE.md section 9.
// Pure data: no imports, usable from Node (harness/check-map.mjs) and the browser.
// Owner: core. Roads and nodes are the contract every system shares — do not move them
// inside a round.

export const BOUNDS = { minX: -1350, maxX: 520, minZ: -1040, maxZ: 830 };

// kind: 'signal' (traffic lights) | 'junction' (give way) | 'roundabout' (clockwise) | 'end'
// r: for roundabouts, the outer radius of the circulating carriageway.
export const NODES = {
  // Marine Drive, south to north
  md_ncpa:        { x: -625, z: 395, kind: 'junction', name: 'NCPA' },
  md_airindia:    { x: -520, z: 300, kind: 'signal', name: 'Air India Junction' },
  md_vn:          { x: -470, z: -120, kind: 'signal', name: 'Marine Drive / Veer Nariman Road' },
  md_princess:    { x: -470, z: -650, kind: 'signal', name: 'Marine Lines' },
  md_chowpatty:   { x: -650, z: -900, kind: 'roundabout', r: 18, name: 'Girgaon Chowpatty' },
  // Nariman Point
  np_w:           { x: -600, z: 455, kind: 'junction' },
  np_mid:         { x: -508, z: 450, kind: 'junction' },
  np_s:           { x: -400, z: 445, kind: 'junction' },
  // Madame Cama Road
  mc_mantralaya:  { x: -390, z: 312, kind: 'signal', name: 'Mantralaya' },
  mc_mk:          { x: -250, z: 305, kind: 'signal' },
  mc_cooperage:   { x: -120, z: 348, kind: 'signal', name: 'Cooperage' },
  // Churchgate and the maidans
  mk_churchgate:  { x: -240, z: -62, kind: 'signal', name: 'Churchgate' },
  vn_kbp:         { x: -114, z: -30, kind: 'junction' },
  mk_marinelines: { x: -285, z: -640, kind: 'signal', name: 'Marine Lines Station' },
  mk_opera:       { x: -360, z: -850, kind: 'junction', name: 'Charni Road' },
  // Fort
  flora:          { x: 0, z: 0, kind: 'roundabout', r: 21, name: 'Flora Fountain' },
  vn_nm:          { x: 98, z: 5, kind: 'junction' },
  horniman:       { x: 205, z: 12, kind: 'roundabout', r: 32, name: 'Horniman Circle' },
  kalaghoda:      { x: 42, z: 215, kind: 'signal', name: 'Kala Ghoda' },
  kd_nm:          { x: 98, z: 226, kind: 'junction' },
  sbs_liongate:   { x: 152, z: 236, kind: 'junction', name: 'Lion Gate' },
  dn_pm:          { x: 92, z: -205, kind: 'signal' },
  dn_hs:          { x: 150, z: -330, kind: 'junction' },
  sbs_pm:         { x: 290, z: -265, kind: 'junction' },
  fashion:        { x: -62, z: -250, kind: 'signal', name: 'Fashion Street' },
  // North edge
  metro:          { x: -150, z: -600, kind: 'signal', name: 'Metro Junction' },
  cst:            { x: 195, z: -425, kind: 'signal', name: 'CST Junction' },
  crawford:       { x: 150, z: -710, kind: 'signal', name: 'Crawford Market' },
  // Ballard Estate
  gpo:            { x: 285, z: -395, kind: 'signal', name: 'GPO' },
  sbs_ballard:    { x: 292, z: -148, kind: 'junction' },
  be_n:           { x: 362, z: -362, kind: 'junction' },
  be_ne:          { x: 435, z: -330, kind: 'junction', name: 'Ballard Pier' },
  be_s:           { x: 366, z: -147, kind: 'junction' },
  be_se:          { x: 440, z: -150, kind: 'junction' },
  // Colaba
  regal:          { x: 32, z: 410, kind: 'roundabout', r: 17, name: 'Regal Circle' },
  apollo_n:       { x: 152, z: 492, kind: 'junction', name: 'Gateway of India' },
  apollo_mid:     { x: 156, z: 645, kind: 'junction' },
  apollo_s:       { x: 152, z: 745, kind: 'junction', name: 'Radio Club' },
  causeway_mid:   { x: 52, z: 642, kind: 'signal' },
  causeway_s:     { x: 62, z: 748, kind: 'signal', name: 'Colaba Market' },
  wode_s:         { x: -72, z: 746, kind: 'junction' },
  // Malabar Hill (round 8)
  mh_low:         { x: -1005, z: -985, kind: 'junction', name: 'Malabar Hill' },
  mh_w:           { x: -1262, z: -905, kind: 'junction', name: 'Ridge Road' },
};

// lanes = lanes per direction. kind sets defaults in roadnet.js:
//   'avenue' (median, 60 km/h), 'street' (45), 'lane' (30).
// via = intermediate centreline points; the centreline is smoothed through them.
export const ROADS = [
  // ---- Marine Drive (Netaji Subhash Chandra Bose Road): the Queen's Necklace ----
  { id: 'md1', name: 'Marine Drive', a: 'md_ncpa', b: 'md_airindia', via: [[-590, 340]], lanes: 4, kind: 'avenue', seaSide: 'left', promenade: 9 },
  { id: 'md2', name: 'Marine Drive', a: 'md_airindia', b: 'md_vn', via: [[-492, 180], [-476, 30]], lanes: 4, kind: 'avenue', seaSide: 'left', promenade: 9 },
  { id: 'md3', name: 'Marine Drive', a: 'md_vn', b: 'md_princess', via: [[-478, -300], [-480, -480]], lanes: 4, kind: 'avenue', seaSide: 'left', promenade: 9 },
  { id: 'md4', name: 'Marine Drive', a: 'md_princess', b: 'md_chowpatty', via: [[-490, -740], [-555, -835]], lanes: 4, kind: 'avenue', seaSide: 'left', promenade: 9 },
  // ---- Nariman Point ----
  { id: 'np1', name: 'NCPA Marg', a: 'md_ncpa', b: 'np_w', lanes: 1, kind: 'street' },
  { id: 'np2', name: 'Free Press Journal Marg', a: 'np_w', b: 'np_mid', lanes: 1, kind: 'street' },
  { id: 'np3', name: 'Free Press Journal Marg', a: 'np_mid', b: 'np_s', lanes: 1, kind: 'street' },
  { id: 'np4', name: 'Barrister Rajni Patel Marg', a: 'md_airindia', b: 'np_mid', lanes: 1, kind: 'street' },
  { id: 'np5', name: 'Jamnalal Bajaj Marg', a: 'mc_mantralaya', b: 'np_s', lanes: 1, kind: 'street' },
  // ---- Madame Cama Road ----
  { id: 'mc1', name: 'Madame Cama Road', a: 'md_airindia', b: 'mc_mantralaya', lanes: 2, kind: 'street' },
  { id: 'mc2', name: 'Madame Cama Road', a: 'mc_mantralaya', b: 'mc_mk', lanes: 2, kind: 'street' },
  { id: 'mc3', name: 'Madame Cama Road', a: 'mc_mk', b: 'mc_cooperage', lanes: 2, kind: 'street' },
  { id: 'mc4', name: 'Madame Cama Road', a: 'mc_cooperage', b: 'regal', via: [[-40, 385]], lanes: 2, kind: 'street' },
  // ---- Maharshi Karve Road (Queen's Road) and the Oval ----
  { id: 'mk1', name: 'Maharshi Karve Road', a: 'mc_mk', b: 'mk_churchgate', via: [[-246, 120]], lanes: 2, kind: 'street' },
  { id: 'mk2', name: 'Maharshi Karve Road', a: 'mk_churchgate', b: 'mk_marinelines', via: [[-246, -300], [-262, -480]], lanes: 2, kind: 'street' },
  { id: 'mk3', name: 'Maharshi Karve Road', a: 'mk_marinelines', b: 'mk_opera', via: [[-315, -760]], lanes: 2, kind: 'street' },
  { id: 'svp', name: 'Sardar Vallabhbhai Patel Road', a: 'mk_opera', b: 'md_chowpatty', via: [[-500, -880]], lanes: 1, kind: 'street', bridge: 'western' },
  { id: 'kbp', name: 'Karmaveer Bhaurao Patil Marg', a: 'vn_kbp', b: 'mc_cooperage', via: [[-116, 160]], lanes: 1, kind: 'lane' },
  // ---- Veer Nariman Road ----
  { id: 'vn1', name: 'Veer Nariman Road', a: 'md_vn', b: 'mk_churchgate', lanes: 2, kind: 'street' },
  { id: 'vn2', name: 'Veer Nariman Road', a: 'mk_churchgate', b: 'vn_kbp', lanes: 2, kind: 'street' },
  { id: 'vn3', name: 'Veer Nariman Road', a: 'vn_kbp', b: 'flora', lanes: 2, kind: 'street' },
  { id: 'vn4', name: 'Veer Nariman Road', a: 'flora', b: 'vn_nm', lanes: 2, kind: 'street' },
  { id: 'vn5', name: 'Veer Nariman Road', a: 'vn_nm', b: 'horniman', lanes: 2, kind: 'street' },
  // ---- Mahatma Gandhi Road ----
  { id: 'mg1', name: 'Mahatma Gandhi Road', a: 'flora', b: 'kalaghoda', via: [[22, 110]], lanes: 2, kind: 'street' },
  { id: 'mg2', name: 'Mahatma Gandhi Road', a: 'kalaghoda', b: 'regal', via: [[44, 320]], lanes: 2, kind: 'street' },
  { id: 'mg3', name: 'Mahatma Gandhi Road', a: 'flora', b: 'fashion', lanes: 2, kind: 'street' },
  { id: 'mg4', name: 'Mahatma Gandhi Road', a: 'fashion', b: 'metro', lanes: 2, kind: 'street' },
  // ---- Dadabhai Naoroji Road (the arcades) ----
  { id: 'dn1', name: 'Dadabhai Naoroji Road', a: 'flora', b: 'dn_pm', lanes: 2, kind: 'street', arcade: true },
  { id: 'dn2', name: 'Dadabhai Naoroji Road', a: 'dn_pm', b: 'dn_hs', lanes: 2, kind: 'street', arcade: true },
  { id: 'dn2b', name: 'Dadabhai Naoroji Road', a: 'dn_hs', b: 'cst', lanes: 2, kind: 'street', arcade: true },
  { id: 'dn3', name: 'Dadabhai Naoroji Road', a: 'cst', b: 'crawford', via: [[168, -570]], lanes: 2, kind: 'street' },
  // ---- North edge ----
  { id: 'mp1', name: 'Mahapalika Marg', a: 'cst', b: 'metro', via: [[20, -520]], lanes: 2, kind: 'street' },
  { id: 'lt1', name: 'Lokmanya Tilak Marg', a: 'crawford', b: 'metro', via: [[0, -672]], lanes: 2, kind: 'street' },
  { id: 'hs1', name: 'Hazarimal Somani Marg', a: 'fashion', b: 'dn_hs', via: [[40, -318]], lanes: 1, kind: 'street' },
  { id: 'ps1', name: 'Princess Street', a: 'metro', b: 'mk_marinelines', lanes: 2, kind: 'street' },
  { id: 'ps2', name: 'Princess Street', a: 'mk_marinelines', b: 'md_princess', lanes: 2, kind: 'street', bridge: 'western' },
  // ---- Fort ----
  { id: 'kd1', name: 'K. Dubash Marg', a: 'kalaghoda', b: 'kd_nm', lanes: 1, kind: 'lane' },
  { id: 'kd2', name: 'K. Dubash Marg', a: 'kd_nm', b: 'sbs_liongate', lanes: 1, kind: 'lane' },
  { id: 'nm1', name: 'Nagindas Master Road', a: 'vn_nm', b: 'kd_nm', via: [[102, 115]], lanes: 1, kind: 'lane' },
  { id: 'pm1', name: 'Sir P. M. Road', a: 'dn_pm', b: 'sbs_pm', lanes: 1, kind: 'street' },
  // ---- Shahid Bhagat Singh Road ----
  { id: 'sbs1', name: 'Shahid Bhagat Singh Road', a: 'regal', b: 'sbs_liongate', via: [[122, 332]], lanes: 2, kind: 'street' },
  { id: 'sbs2', name: 'Shahid Bhagat Singh Road', a: 'sbs_liongate', b: 'horniman', via: [[190, 130]], lanes: 2, kind: 'street' },
  { id: 'sbs3', name: 'Shahid Bhagat Singh Road', a: 'horniman', b: 'sbs_ballard', via: [[262, -70]], lanes: 2, kind: 'street' },
  { id: 'sbs4', name: 'Shahid Bhagat Singh Road', a: 'sbs_ballard', b: 'sbs_pm', lanes: 2, kind: 'street' },
  { id: 'sbs5', name: 'Shahid Bhagat Singh Road', a: 'sbs_pm', b: 'gpo', lanes: 2, kind: 'street' },
  // ---- Ballard Estate ----
  { id: 'wh1', name: 'Walchand Hirachand Marg', a: 'cst', b: 'gpo', lanes: 2, kind: 'street' },
  { id: 'wh2', name: 'Walchand Hirachand Marg', a: 'gpo', b: 'be_n', lanes: 2, kind: 'street' },
  { id: 'wh3', name: 'Walchand Hirachand Marg', a: 'be_n', b: 'be_ne', lanes: 2, kind: 'street' },
  { id: 'sv1', name: 'Shoorji Vallabhdas Marg', a: 'sbs_ballard', b: 'be_s', lanes: 2, kind: 'street' },
  { id: 'sv2', name: 'Shoorji Vallabhdas Marg', a: 'be_s', b: 'be_se', lanes: 2, kind: 'street' },
  { id: 'rk1', name: 'R. Kamani Marg', a: 'be_n', b: 'be_s', via: [[364, -255]], lanes: 1, kind: 'lane' },
  { id: 'bp1', name: 'Ballard Pier Road', a: 'be_ne', b: 'be_se', via: [[440, -240]], lanes: 2, kind: 'street' },
  // ---- Colaba ----
  { id: 'cc1', name: 'Colaba Causeway', a: 'regal', b: 'causeway_mid', via: [[40, 520]], lanes: 2, kind: 'street', arcade: true },
  { id: 'cc2', name: 'Colaba Causeway', a: 'causeway_mid', b: 'causeway_s', lanes: 2, kind: 'street', arcade: true },
  { id: 'csm', name: 'Chhatrapati Shivaji Maharaj Marg', a: 'regal', b: 'apollo_n', via: [[100, 452]], lanes: 1, kind: 'street' },
  { id: 'pj1', name: 'P. J. Ramchandani Marg', a: 'apollo_n', b: 'apollo_mid', via: [[158, 565]], lanes: 1, kind: 'street', seaSide: 'left', promenade: 6 },
  { id: 'pj2', name: 'P. J. Ramchandani Marg', a: 'apollo_mid', b: 'apollo_s', lanes: 1, kind: 'street', seaSide: 'left', promenade: 6 },
  { id: 'ml1', name: 'Mandlik Road', a: 'causeway_mid', b: 'apollo_mid', lanes: 1, kind: 'lane' },
  { id: 'ab1', name: 'Arthur Bunder Road', a: 'causeway_s', b: 'apollo_s', lanes: 1, kind: 'lane' },
  { id: 'wd1', name: 'Wodehouse Road', a: 'mc_cooperage', b: 'wode_s', via: [[-100, 540]], lanes: 1, kind: 'street' },
  { id: 'wd2', name: 'Colaba Market Road', a: 'wode_s', b: 'causeway_s', lanes: 1, kind: 'lane' },
  // ---- Malabar Hill: up from Chowpatty, then a loop round the top ----
  { id: 'wk1', name: 'Walkeshwar Road', a: 'md_chowpatty', b: 'mh_low', via: [[-698, -965], [-752, -1023], [-870, -1021]], lanes: 2, kind: 'street' },
  { id: 'mh1', name: 'Ridge Road', a: 'mh_low', b: 'mh_w', via: [[-1070, -968], [-1180, -972]], lanes: 1, laneW: 4.5, kind: 'street' },
  { id: 'mh2', name: 'Mount Pleasant Road', a: 'mh_low', b: 'mh_w', via: [[-1012, -905], [-1060, -838], [-1160, -822], [-1235, -848]], lanes: 1, laneW: 4.5, kind: 'street' },
];

// Land outline, clockwise from the north-west. The Back Bay (west) coast is generated
// 30 m seaward of the Marine Drive centreline (four lanes each way since round 2): carriageway, promenade, sea wall, tetrapods. Everything outside is the Arabian Sea /
// Back Bay (west) or the harbour (east). Land north of the playable edge exists but is
// walled off by city blocks.
export const LAND = [
  [-830, -1100], [560, -1100], [560, -420], [478, -400], [476, -110], [340, -62], [336, 470],
  [218, 478], [224, 566], [180, 580], [176, 800], [176, 900], [-170, 900], [-170, 500],
  [-400, 496], [-612, 500], [-702, 452], [-676, 384], [-651, 380], [-628, 339], [-585, 300],
  [-545, 280], [-541, 263], [-530, 220], [-522, 178], [-515, 135], [-511, 90], [-507, 47],
  [-504, 3], [-502, -42], [-501, -86], [-501, -149], [-503, -194], [-505, -239], [-507, -284],
  [-508, -329], [-509, -374], [-510, -420], [-510, -465], [-508, -511], [-506, -556], [-503, -601],
  [-500, -646], [-504, -675], [-512, -715], [-529, -749], [-551, -784], [-612, -792], [-690, -828],
  [-770, -898], [-815, -968], [-834, -1000],
  // Malabar Hill
  [-868, -988], [-920, -955], [-965, -880], [-985, -800], [-1030, -748], [-1110, -728], [-1210, -732],
  [-1290, -765], [-1325, -840], [-1332, -940], [-1318, -1040], [-1270, -1096], [-1100, -1112], [-900, -1108],
];

// Named ground areas. poly = [x,z] list; circle = { x, z, r }.
// surface: what G.world.surface() reports there.
export const ZONES = [
  { id: 'oval', name: 'Oval Maidan', surface: 'grass', use: 'cricket',
    poly: [[-226, -30], [-128, -8], [-128, 272], [-232, 272]] },
  { id: 'cross', name: 'Cross Maidan', surface: 'grass', use: 'cricket',
    poly: [[-222, -90], [-38, -46], [-86, -232], [-228, -236]] },
  { id: 'azad', name: 'Azad Maidan', surface: 'grass', use: 'cricket',
    poly: [[-50, -268], [-128, -560], [-6, -500], [150, -420], [132, -346], [58, -338]] },
  { id: 'chowpatty', name: 'Girgaon Chowpatty', surface: 'sand', use: 'beach',
    poly: [[-580, -820], [-612, -797], [-688, -833], [-766, -903], [-810, -970], [-826, -1008], [-742, -1008], [-692, -922], [-676, -880], [-640, -868]] },
  { id: 'horniman_garden', name: 'Horniman Circle Garden', surface: 'grass', use: 'garden',
    circle: { x: 205, z: 12, r: 24 } },
  { id: 'flora_island', name: 'Hutatma Chowk', surface: 'plaza', use: 'fountain',
    circle: { x: 0, z: 0, r: 12 } },
  { id: 'regal_island', name: 'Wellington Fountain', surface: 'plaza', use: 'fountain',
    circle: { x: 32, z: 410, r: 8 } },
  { id: 'gateway_plaza', name: 'Gateway of India Plaza', surface: 'plaza', use: 'crowd',
    poly: [[163, 486], [216, 481], [221, 564], [181, 577], [165, 560]] },
  { id: 'museum_garden', name: 'Museum Gardens', surface: 'grass', use: 'garden',
    poly: [[58, 266], [112, 264], [124, 300], [98, 346], [58, 352]] },
  { id: 'dockyard', name: 'Naval Dockyard', surface: 'plaza', use: 'restricted',
    poly: [[232, 60], [334, -48], [333, 466], [222, 474], [180, 300], [180, 250]] },
  { id: 'docks', name: 'Bombay Port Trust Docks', surface: 'plaza', use: 'restricted',
    poly: [[462, -404], [556, -424], [556, -1096], [334, -1096], [334, -764], [462, -764]] },
  { id: 'cst_yard', name: 'CST Yard', surface: 'rail', use: 'rail',
    poly: [[212, -520], [318, -500], [330, -760], [205, -760]] },
  { id: 'churchgate_yard', name: 'Churchgate Yard', surface: 'rail', use: 'rail',
    poly: [[-330, -165], [-272, -165], [-282, -470], [-330, -470]] },
  { id: 'wankhede', name: 'Wankhede Stadium', surface: 'plaza', use: 'stadium',
    circle: { x: -396, z: -330, r: 58 } },
  { id: 'malabar_hill', name: 'Malabar Hill', surface: 'grass', use: 'hill',
    poly: [[-790, -1012], [-834, -1003], [-869, -991], [-922, -957], [-967, -881], [-987, -801], [-1031, -750], [-1110, -731], [-1210, -735], [-1288, -767], [-1322, -841], [-1329, -940], [-1315, -1039], [-1269, -1093], [-1100, -1108], [-900, -1104], [-790, -1097]] },
];

// Rail lines. y is track height at each point: the Western line drops into a walled cutting
// north of Churchgate so that Princess Street and S.V.P. Road cross it on flat bridges at y = 0.
export const RAIL = [
  { id: 'western', name: 'Western Line', tracks: 4, gauge: 4.6, station: 'churchgate',
    pts: [[-300, -150, 0], [-300, -400, 0], [-320, -520, -3], [-395, -640, -6], [-450, -740, -6], [-520, -850, -6], [-600, -960, -6], [-640, -1040, -6]],
    platform: { from: 0, to: 235 } },
  { id: 'central', name: 'Central Line', tracks: 6, gauge: 4.6, station: 'cst',
    pts: [[262, -500, 0], [266, -640, 0], [268, -760, 0], [270, -900, 0]],
    platform: { from: 0, to: 200 } },
];

// Landmarks. (x, z) = footprint centre, heading = direction the main facade faces (degrees,
// 0 = north, 90 = east), w = facade width, d = depth, h = height of the main mass in metres.
// 'silhouette' is the brief for the builder: what must read from a distance.
export const LANDMARKS = [
  { id: 'gateway', name: 'Gateway of India', x: 202, z: 538, heading: 90, w: 46, d: 26, h: 26,
    silhouette: 'basalt triumphal arch, one tall central pointed arch flanked by two lower ones, four corner turrets, jali screens; stands on the sea edge of an open plaza' },
  { id: 'taj', name: 'Taj Mahal Palace', x: 104, z: 588, heading: 90, w: 92, d: 58, h: 34,
    silhouette: 'long grey-and-cream palace front with a large red ribbed central dome (to 62 m) and four smaller red corner domes, rows of bay windows and balconies' },
  { id: 'taj_tower', name: 'Taj Tower', x: 110, z: 516, heading: 90, w: 34, d: 34, h: 76,
    silhouette: 'pale 1970s tower with arched window crowns, directly north of the palace' },
  { id: 'cst', name: 'Chhatrapati Shivaji Terminus', x: 262, z: -474, heading: 215, w: 118, d: 46, h: 30,
    silhouette: 'Victorian Gothic terminus: big central ribbed stone dome with a statue (to 60 m), two projecting gabled wings forming a C-shaped forecourt, pointed arches, turrets; train shed behind to the north' },
  { id: 'bmc', name: 'BMC Headquarters', x: 126, z: -514, heading: 120, w: 50, d: 34, h: 30,
    silhouette: 'V-plan Gothic civic building with a 72 m central tower topped by a bulbous dome, cusped arches, corner domed turrets; faces CST across the junction' },
  { id: 'crawford', name: 'Crawford Market', x: 112, z: -756, heading: 170, w: 96, d: 40, h: 16,
    silhouette: 'long Norman-Gothic market hall in buff stone with red banding, steep roofs and a 39 m clock tower at the corner' },
  { id: 'police_hq', name: 'Police Headquarters', x: 205, z: -748, heading: 250, w: 60, d: 30, h: 20,
    silhouette: 'Gothic stone block with arcaded verandahs behind a compound wall' },
  { id: 'flora_fountain', name: 'Flora Fountain', x: 0, z: 0, heading: 0, w: 10, d: 10, h: 10,
    silhouette: 'ornate white stone fountain with the goddess Flora on top, on the junction island; martyrs memorial beside it' },
  { id: 'rajabai', name: 'Rajabai Clock Tower', x: -76, z: 152, heading: 270, w: 14, d: 14, h: 85,
    silhouette: 'slender 85 m Gothic clock tower, four clock faces, octagonal lantern and spire; rises out of the University Library' },
  { id: 'university', name: 'University of Mumbai', x: -74, z: 190, heading: 270, w: 80, d: 36, h: 24,
    silhouette: 'Gothic library with stair turrets and a convocation hall with a rose window and steep roof' },
  { id: 'highcourt', name: 'Bombay High Court', x: -70, z: 62, heading: 270, w: 110, d: 44, h: 34,
    silhouette: 'massive black basalt Gothic block with a 54 m central tower and two octagonal towers with conical caps' },
  { id: 'secretariat', name: 'Old Secretariat', x: -72, z: 258, heading: 270, w: 60, d: 30, h: 26,
    silhouette: 'Venetian Gothic block with arcaded verandahs and a central gabled tower' },
  { id: 'eros', name: 'Eros Cinema', x: -285, z: -12, heading: 60, w: 36, d: 40, h: 22,
    silhouette: 'Art Deco corner cinema, cream and red, with a stepped ziggurat tower over the entrance' },
  { id: 'churchgate', name: 'Churchgate Station', x: -302, z: -128, heading: 180, w: 62, d: 30, h: 14,
    silhouette: 'low modern station frontage with a wide canopy; platforms and overhead wires run north behind it' },
  { id: 'wr_hq', name: 'Western Railway Headquarters', x: -202, z: -104, heading: 250, w: 70, d: 30, h: 26,
    silhouette: 'Indo-Saracenic block in blue basalt with white domes — a large central dome and corner domed towers' },
  { id: 'wankhede', name: 'Wankhede Stadium', x: -396, z: -330, heading: 270, w: 116, d: 116, h: 30,
    silhouette: 'oval cricket stadium bowl with a white cantilevered fabric roof and four floodlight towers' },
  { id: 'townhall', name: 'Town Hall (Asiatic Society)', x: 286, z: 12, heading: 270, w: 80, d: 34, h: 22,
    silhouette: 'white neoclassical hall with a Doric colonnade and pediment above a very wide flight of thirty steps' },
  { id: 'bse', name: 'Stock Exchange Tower', x: 150, z: 96, heading: 270, w: 30, d: 30, h: 118,
    silhouette: 'tall cylindrical-fronted concrete office tower with horizontal bands, by far the tallest thing in Fort' },
  { id: 'rbi', name: 'Reserve Bank Tower', x: 232, z: -322, heading: 270, w: 34, d: 34, h: 105,
    silhouette: 'white modernist slab tower beside its older colonnaded building' },
  { id: 'gpo', name: 'General Post Office', x: 318, z: -436, heading: 180, w: 70, d: 36, h: 22,
    silhouette: 'Indo-Saracenic block with a large Bijapur-style central dome and small corner domes' },
  { id: 'museum', name: 'Chhatrapati Shivaji Maharaj Vastu Sangrahalaya', x: 88, z: 300, heading: 270, w: 50, d: 30, h: 20,
    silhouette: 'Indo-Saracenic museum with a large white central dome on a drum, set back in a palm garden' },
  { id: 'jehangir', name: 'Jehangir Art Gallery', x: 80, z: 247, heading: 0, w: 32, d: 16, h: 9,
    silhouette: 'low modernist gallery with a cantilevered concrete canopy; the black horse statue stands on the junction' },
  { id: 'sassoon', name: 'David Sassoon Library', x: 12, z: 196, heading: 90, w: 28, d: 22, h: 20,
    silhouette: 'yellow Malad-stone Venetian Gothic library with a clock in the gable and an arcaded ground floor' },
  { id: 'regal_cinema', name: 'Regal Cinema', x: 74, z: 480, heading: 315, w: 26, d: 28, h: 18,
    silhouette: 'Art Deco corner cinema with a vertical sign fin' },
  { id: 'mantralaya', name: 'Mantralaya', x: -384, z: 262, heading: 180, w: 92, d: 40, h: 28,
    silhouette: 'long seven-storey government secretariat with a gridded facade and flag' },
  { id: 'vidhan', name: 'Vidhan Bhavan', x: -452, z: 380, heading: 0, w: 56, d: 56, h: 60,
    silhouette: 'circular drum-shaped assembly building beside a tall tower with a pointed crown' },
  { id: 'airindia', name: 'Air India Building', x: -548, z: 368, heading: 300, w: 44, d: 26, h: 105,
    silhouette: 'white 23-storey slab on Marine Drive with a lit rooftop sign box' },
  { id: 'trident', name: 'Nariman Point Hotel Towers', x: -574, z: 410, heading: 300, w: 40, d: 30, h: 116,
    silhouette: 'two bronze-glass hotel towers, one slab and one taller' },
  { id: 'ncpa', name: 'NCPA', x: -652, z: 430, heading: 300, w: 44, d: 34, h: 16,
    silhouette: 'low windowless performing-arts block at the tip of Nariman Point' },
  { id: 'metro_cinema', name: 'Metro Cinema', x: -202, z: -660, heading: 135, w: 28, d: 30, h: 24,
    silhouette: 'Art Deco cinema with a tall vertical name tower' },
  { id: 'xaviers', name: "St. Xavier's College", x: 40, z: -566, heading: 200, w: 70, d: 30, h: 22,
    silhouette: 'Indo-Gothic college with a central tower and pointed arcades' },
  { id: 'bombay_hospital', name: 'Bombay Hospital', x: -216, z: -498, heading: 270, w: 50, d: 34, h: 48,
    silhouette: 'pale hospital slab with a red cross sign' },
  { id: 'st_george', name: "St. George's Hospital", x: 380, z: -428, heading: 180, w: 60, d: 26, h: 16,
    silhouette: 'low colonial hospital with verandahs' },
  { id: 'asvini', name: 'Colaba Hospital', x: -6, z: 782, heading: 0, w: 50, d: 24, h: 16,
    silhouette: 'low white hospital block at the south edge' },
  { id: 'malabar', name: 'Malabar Hill', x: -1250, z: -760, heading: 120, w: 900, d: 320, h: 55,
    silhouette: 'unreachable backdrop: a long dark ridge across the bay studded with lit apartment towers and the Raj Bhavan point at its tip', backdrop: true },
];

// Named start positions for the ?pos= URL parameter and for respawns. heading in degrees.
export const PLACES = {
  'marine-drive':   { x: -480, z: -210, heading: 0, name: 'Marine Drive' },
  'promenade':      { x: -494, z: -260, heading: 0, name: 'Marine Drive Promenade' },
  'nariman-point':  { x: -590, z: 344, heading: 50, name: 'Nariman Point' },
  'chowpatty':      { x: -622, z: -878, heading: 310, name: 'Girgaon Chowpatty' },
  'churchgate':     { x: -268, z: -72, heading: 20, name: 'Churchgate' },
  'oval':           { x: -178, z: 120, heading: 90, name: 'Oval Maidan' },
  'azad':           { x: -20, z: -400, heading: 60, name: 'Azad Maidan' },
  'flora':          { x: -30, z: 1, heading: 70, name: 'Flora Fountain' },
  'dn-road':        { x: 60, z: -128, heading: 25, name: 'D. N. Road' },
  'horniman':       { x: 150, z: 10, heading: 90, name: 'Horniman Circle' },
  'kala-ghoda':     { x: 38, z: 190, heading: 170, name: 'Kala Ghoda' },
  'ballard':        { x: 364, z: -240, heading: 0, name: 'Ballard Estate' },
  'cst':            { x: 176, z: -408, heading: 45, name: 'CST' },
  'crawford':       { x: 156, z: -672, heading: 350, name: 'Crawford Market' },
  'metro':          { x: -132, z: -588, heading: 290, name: 'Metro Junction' },
  'regal':          { x: 30, z: 372, heading: 180, name: 'Regal Circle' },
  'causeway':       { x: 44, z: 560, heading: 175, name: 'Colaba Causeway' },
  'gateway':        { x: 174, z: 522, heading: 100, name: 'Gateway of India' },
  'taj':            { x: 160, z: 610, heading: 300, name: 'Taj Seafront' },
};

// Malabar Hill: seven walled mansions and one private tower. (x, z) = centre of the compound,
// heading = the way its gate faces (degrees), hx / hz = half its width and depth. Everything else
// is worked out below, in world coordinates, headings in degrees:
//   gate   middle of the open gateway on the wall line (heading: looking in)
//   drive  where a car stands on the driveway just inside (heading: looking in)
//   porch  under the porch, at the foot of the front door
//   door   the front door marker (heading: looking at the house)
//   garden middle of the lawn; walkable
//   garage where the family's car is parked, nose to the drive
//   gx     the gateway's offset along the front wall, in the compound's own frame
const estate = (id, name, family, style, x, z, heading, hx, hz, L) => {
  const h = (heading * Math.PI) / 180, c = Math.cos(h), s = Math.sin(h), back = heading + 180, r = (v) => Math.round(v * 100) / 100;
  const at = (lx, lz, face) => ({ x: r(x + lx * c - lz * s), z: r(z + lx * s + lz * c), heading: r(face % 360) });
  const gx = L.gx ?? -hx + 7.5;
  return { id, name, family, style, x, z, heading, hx, hz, gx, front: L.front, doorX: 4,
    gate: at(gx, -hz, back), drive: at(gx, -hz + 8, back), porch: at(4, L.front - 3.6, back), door: at(4, L.front - 1.7, back),
    garden: at(L.garden[0], L.garden[1], heading), garage: at(L.gx ? -28 : gx, L.gx ? 6 : 9.4, heading) };
};
export const ESTATES = [
  estate('aasmaan', 'Aasmaan House', 'Rajvansh', 'tower', -1125.4, -924.3, 7.8, 36, 38, { gx: -14, front: -4, garden: [25, 24] }),
  estate('mansion_1', 'Kadamba', 'Sorabji', 'bungalow', -1061.6, -1007, 169.6, 25, 27, { front: 0, garden: [10, -15] }),
  estate('mansion_2', 'Sagar Mahal', 'Khatau', 'deco', -1127.5, -1012.4, 186.3, 28, 28, { front: 0, garden: [12, -15] }),
  estate('mansion_3', 'Neelgiri Lodge', 'Pinto', 'lodge', -1200.5, -1004.4, 156.4, 27, 27, { front: 0, garden: [11, -14] }),
  estate('mansion_4', 'Villa Meher', 'Dastur', 'ziggurat', -1214.3, -878.2, 238, 20, 24, { front: 0, garden: [8, -13] }),
  estate('mansion_5', 'Ten Cliff', 'Malhotra', 'modern', -1051.3, -900.7, 115.5, 22, 24, { front: 0, garden: [10, -13] }),
  estate('mansion_6', 'Firdaus Bagh', 'Wadhwani', 'portico', -1096.4, -790, 350.8, 27, 25, { front: 0, garden: [11, -13] }),
  estate('mansion_7', 'Samudra Kutir', 'Rane', 'terrace', -1177.9, -788.1, 8.2, 29, 25, { front: -2, garden: [12, -14] }),
];
for (const e of ESTATES) PLACES[e.id] = { x: e.gate.x + (e.gate.x - e.drive.x) * 0.3, z: e.gate.z + (e.gate.z - e.drive.z) * 0.3, heading: e.gate.heading, name: e.name };
PLACES['malabar-hill'] = { x: -950, z: -1003, heading: 285, name: 'Malabar Hill' };

// Respawn points and services. PLAY owns the gameplay; the positions are part of the map.
export const SERVICES = {
  hospitals: [
    { id: 'bombay_hospital', name: 'Bombay Hospital', x: -240, z: -470, heading: 90 },
    { id: 'st_george', name: "St. George's Hospital", x: 372, z: -408, heading: 180 },
    { id: 'asvini', name: 'Colaba Hospital', x: -6, z: 762, heading: 0 },
  ],
  policeStations: [
    { id: 'colaba_ps', name: 'Colaba Police Station', x: 74, z: 690, heading: 270 },
    { id: 'azad_ps', name: 'Azad Maidan Police Station', x: -96, z: -545, heading: 200 },
    { id: 'marine_ps', name: 'Marine Drive Police Station', x: -452, z: -520, heading: 270 },
    { id: 'mra_ps', name: 'M.R.A. Marg Police Station', x: 248, z: -338, heading: 90 },
    { id: 'police_hq', name: 'Police Headquarters', x: 182, z: -722, heading: 250 },
  ],
};

export const DISTRICTS = [
  { id: 'nariman', name: 'Nariman Point', x: -510, z: 390 },
  { id: 'marine', name: 'Marine Drive', x: -430, z: -300 },
  { id: 'chowpatty', name: 'Girgaon Chowpatty', x: -640, z: -900 },
  { id: 'malabar', name: 'Malabar Hill', x: -1130, z: -870 },
  { id: 'churchgate', name: 'Churchgate', x: -250, z: -100 },
  { id: 'fort', name: 'Fort', x: 110, z: -90 },
  { id: 'kalaghoda', name: 'Kala Ghoda', x: 70, z: 220 },
  { id: 'ballard', name: 'Ballard Estate', x: 385, z: -250 },
  { id: 'cst', name: 'CST', x: 200, z: -470 },
  { id: 'crawford', name: 'Crawford Market', x: 120, z: -720 },
  { id: 'dhobitalao', name: 'Dhobi Talao', x: -150, z: -560 },
  { id: 'colaba', name: 'Colaba', x: 30, z: 620 },
  { id: 'apollo', name: 'Apollo Bunder', x: 170, z: 560 },
];

// Height of the natural ground above the street level of the city: 0 everywhere but Malabar Hill,
// which climbs from x = -765 to a level top and falls away in its last 16 m to the shore.
export const HILL_TOP = 17;
const HILL_SHORE = [[-834, -1000], [-868, -988], [-920, -955], [-965, -880], [-985, -800], [-1030, -748], [-1110, -728], [-1210, -732], [-1222, -737],
  null, [-1308, -803], [-1325, -840], [-1332, -940], [-1318, -1040], [-1270, -1096], [-1100, -1112], [-900, -1108], [-830, -1100]];
export function hillY(x, z) {
  if (x > -765 || x < -1332 || z > -728 || z < -1112) return 0;
  // Constant grade with a 28 m round at the foot and at the crest.
  const L = 240, r = 28, g = HILL_TOP / (L - r), u = Math.min(L, -765 - x);
  let y = u < r ? (g * u * u) / (2 * r) : u < L - r ? g * (u - r / 2) : HILL_TOP - (g * (L - u) * (L - u)) / (2 * r);
  if ((x > -1280 && x < -1010 && z > -1050 && z < -800) || (x >= -1010 && x < -858 && z > -1050 && z < -1011)) return y; // nowhere near the shore
  let d2 = 256;
  for (let i = 0; i + 1 < HILL_SHORE.length; i++) {
    const a = HILL_SHORE[i], b = HILL_SHORE[i + 1]; if (!a || !b) continue; // the gap: here the ridge goes on up (hill-ridge.js)
    const dx = b[0] - a[0], dz = b[1] - a[1];
    let t = ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz); t = t < 0 ? 0 : t > 1 ? 1 : t;
    const ex = x - a[0] - dx * t, ez = z - a[1] - dz * t; d2 = Math.min(d2, ex * ex + ez * ez);
  }
  if (d2 < 256) { if (x < -834 && !isLand(x, z)) return 0; const q = Math.sqrt(d2) / 16; y *= q * q * (3 - 2 * q); }
  return y;
}

export function pointInPoly(x, z, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], zi = poly[i][1], xj = poly[j][0], zj = poly[j][1];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

export function zoneAt(x, z) {
  for (const zn of ZONES) {
    if (zn.circle) {
      const dx = x - zn.circle.x, dz = z - zn.circle.z;
      if (dx * dx + dz * dz <= zn.circle.r * zn.circle.r) return zn;
    } else if (pointInPoly(x, z, zn.poly)) return zn;
  }
  return null;
}

// The coast has hundreds of edges and this is asked all day: the edges are sorted once into 16 m
// strips by z, so only those that can cross the line through the point are looked at.
const STRIP = 16; let strips = null, z0 = 0;
export function isLand(x, z) {
  if (!strips) {
    let lo = 1e9, hi = -1e9; for (const p of LAND) { lo = Math.min(lo, p[1]); hi = Math.max(hi, p[1]); }
    z0 = lo; strips = Array.from({ length: Math.floor((hi - lo) / STRIP) + 1 }, () => []);
    for (let i = 0, j = LAND.length - 1; i < LAND.length; j = i++) {
      const [xi, zi] = LAND[i], [xj, zj] = LAND[j]; if (zi === zj) continue;
      for (let k = Math.floor((Math.min(zi, zj) - lo) / STRIP), e = Math.floor((Math.max(zi, zj) - lo) / STRIP); k <= e; k++) strips[k].push(xi, zi, xj, zj);
    }
  }
  const s = strips[Math.floor((z - z0) / STRIP)]; if (!s) return false;
  let inside = false;
  for (let i = 0; i < s.length; i += 4) { const zi = s[i + 1], zj = s[i + 3]; if ((zi > z) !== (zj > z) && x < ((s[i + 2] - s[i]) * (z - zi)) / (zj - zi) + s[i]) inside = !inside; }
  return inside;
}
