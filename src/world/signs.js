// The painted shop boards. No imports: a worker thread draws them while the city is laid out.
// ---------- fictional signboards: 4 columns × 14 rows of 512×128 ----------
const SIGNS = [
  ['SHREE GANESH STORES', 'श्री गणेश स्टोअर्स'], ['Café Lalbaug', 'EST. 1931'], ['BHARAT TAILORS', 'भारत टेलर्स'], ['NEW MOONLIGHT', 'RESTAURANT & BAR'],
  ['Sagar Sweets', 'सागर मिठाई'], ['PRAKASH OPTICIANS', 'प्रकाश चष्मेवाले'], ['Rustom & Sons', 'WATCHMAKERS'], ['ANAND BHAVAN', 'आनंद भवन • शुद्ध शाकाहारी'],
  ['कोकण वडा पाव', 'KOKAN VADA PAV'], ['MEHTA ELECTRICALS', 'मेहता इलेक्ट्रिकल्स'], ['Irani Tea House', 'चाय • बन मस्का'], ['STAR MEDICAL', 'स्टार मेडिकल  24 HRS'],
  ['LAXMI JEWELLERS', 'लक्ष्मी ज्वेलर्स'], ['The Harbour Bookshop', 'NEW & SECOND HAND'], ['ROYAL SHOES', 'रॉयल शूज़'], ['Zaveri Textiles', 'साड़ी • SAREES • SUITINGS'],
  ['HOTEL SEA BREEZE', 'हॉटेल सी ब्रीझ'], ['पुष्पा बुक डेपो', 'PUSHPA BOOK DEPOT'], ['Causeway Curios', 'ANTIQUES • BRASS • LAMPS'], ['DELUXE HAIR SALON', 'डिलक्स सलून'],
  ['SURYA TRAVELS', 'सूर्या ट्रॅव्हल्स'], ['Apna Kirana', 'अपना किराना'], ['BOMBAY FANS & LIGHTS', 'पंखे • बत्ती'], ['Fernandes Bakery', 'BREAD • CAKES • PAV'],
  ['मराठा खानावळ', 'MARATHA KHANAVAL'], ['CITY CAMERA HOUSE', 'सिटी कॅमेरा'], ['Juice Junction', 'ताज़ा रस'], ['PATIL & CO.', 'SHIPPING AGENTS'],
  ['GULMOHAR LODGE', 'गुलमोहर लॉज'], ['Noor Perfumes', 'नूर इत्र'], ['DINSHAW CHAMBERS', 'दिनशॉ चेंबर्स'], ['PAN SHOP', 'पान • बीड़ी • ठंडा'],
  ['KALPANA SAREES', 'कल्पना साडी सेंटर'], ['MODERN SUITINGS', 'सूटिंग • शर्टिंग'], ['Lucky Cut Pieces', 'लकी कट पीस'], ['STUDENT BOOK STALL', 'स्टुडंट बुक स्टॉल'],
  ['FORT STATIONERY MART', 'कागद • पेन • वह्या'], ['Metro Footwear', 'मेट्रो फुटवेअर'], ['HANDLOOM HOUSE', 'हातमाग'], ['JANATA DRY FRUITS', 'जनता ड्रायफ्रूट्स'],
  ['NATIONAL WATCH CO.', 'नॅशनल वॉच कं.'], ['DESAI CHEMISTS', 'देसाई केमिस्ट'], ['Britto Music House', 'GUITARS • RECORDS'], ['EVEREST LUGGAGE', 'बॅग • सूटकेस'],
  ['वडा पाव', 'VADA PAV ₹20'], ['SAGAR MAHAL', 'MARINE DRIVE'], ['BAY VIEW COURT', '1937'], ['FIROZE MANSION', '1939'],
  ['BHEL PURI', 'भेल पुरी • सेव पुरी'], ['PAV BHAJI', 'पाव भाजी • पुलाव'], ['KULFI FALOODA', 'मलाई कुल्फी'], ['GOLA & SHARBAT', 'बर्फ का गोला'],
  ['SUBWAY', 'भुयारी मार्ग'], ['TAXI STAND', 'टॅक्सी स्टँड'], ['BUS STOP • CST', 'बस थांबा'], ['PUBLIC TELEPHONE', 'STD • ISD • PCO'],
];
// Which boards belong over which window: keys are the shop layers of facade-tiles.js.
export const SIGN_KINDS = { shop: [0, 21, 31, 39], shopb: [2, 15, 32, 33, 34, 38], shopc: [1, 3, 4, 7, 8, 10, 23, 24, 26], shopd: [5, 6, 11, 12, 29, 40, 41], shope: [13, 17, 35, 36], shopf: [9, 14, 18, 22, 25, 37, 42, 43], door: [16, 20, 27, 28, 30], vadapav: [44], deco: [45, 46, 47], beach: [48, 49, 50, 51], subway: [52, 53, 54] };
export const SIGN_ROWS = 14;
const PAL = [['#7a1414', '#ffe9b0'], ['#12355b', '#ffffff'], ['#f2c230', '#8a1010'], ['#0d4a35', '#f7edc8'], ['#f4efe2', '#a01818'], ['#1a1a1c', '#ffcf4a'], ['#c33d12', '#fff3d6'], ['#e9e4d2', '#143a6b'], ['#5a1d57', '#ffe6f0'], ['#0b6a74', '#ffffff']];
export function paintSigns(c) {
  const x = c.getContext('2d');
  SIGNS.forEach((s, i) => {
    const cx = (i % 4) * 512, cy = Math.floor(i / 4) * 128, [bg, fg] = i === 44 ? ['#d8371a', '#fff2c4'] : i > 44 && i < 48 ? ['#efe4c8', '#6a3422'] : PAL[(i * 7 + 3) % PAL.length];
    const g = x.createLinearGradient(0, cy, 0, cy + 128); g.addColorStop(0, bg); g.addColorStop(1, bg);
    x.fillStyle = g; x.fillRect(cx, cy, 512, 128);
    x.strokeStyle = fg; x.globalAlpha = 0.75; x.lineWidth = 4; x.strokeRect(cx + 9, cy + 9, 494, 110); x.globalAlpha = 1;
    x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
    const f = i % 3 === 1 ? 'Georgia, serif' : i % 3 === 2 ? '"Trebuchet MS", "Nirmala UI", sans-serif' : '"Arial Black", "Nirmala UI", sans-serif';
    let sz = i === 44 ? 80 : 54; do { x.font = `700 ${sz}px ${f}`; sz -= 2; } while (x.measureText(s[0]).width > 460 && sz > 18);
    x.fillText(s[0], cx + 256, cy + 50);
    sz = 32; do { x.font = `600 ${sz}px "Nirmala UI", "Mangal", "Segoe UI", sans-serif`; sz -= 2; } while (x.measureText(s[1]).width > 440 && sz > 12);
    x.fillText(s[1], cx + 256, cy + 96);
  });
}
export const SIGN_COUNT = SIGNS.length;

if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) self.onmessage = async () => { const c = new OffscreenCanvas(2048, SIGN_ROWS * 128); paintSigns(c); const b = await createImageBitmap(c, { imageOrientation: 'flipY' }); self.postMessage(b, [b]); };
