import { dailyPanchanga, MASAM_NAMES, SAMVATSARA_NAMES } from '@tattvasphere/tattva-astro-core';

const CITY_COORDS = {
  'जयपुर': [26.9124, 75.7873], 'जोधपुर': [26.2389, 73.0243], 'उदयपुर': [24.5854, 73.7125],
  'कोटा': [25.2138, 75.8648], 'अजमेर': [26.4499, 74.6399], 'बीकानेर': [28.0229, 73.3119],
  'अलवर': [27.5530, 76.6346], 'भरतपुर': [27.2152, 77.5030], 'सीकर': [27.6094, 75.1399],
  'श्रीगंगानगर': [29.9038, 73.8772], 'जैसलमेर': [26.9157, 70.9083], 'भीलवाड़ा': [25.3407, 74.6313],
  'चित्तौड़गढ़': [24.8887, 74.6269], 'पाली': [25.7711, 73.3234], 'बाड़मेर': [25.7521, 71.3967],
  'झुंझुनूं': [28.1289, 75.3995]
};
const HI = { Pratipada:'प्रतिपदा', Dwitiya:'द्वितीया', Tritiya:'तृतीया', Chaturthi:'चतुर्थी', Panchami:'पंचमी', Shashthi:'षष्ठी', Saptami:'सप्तमी', Ashtami:'अष्टमी', Navami:'नवमी', Dashami:'दशमी', Ekadashi:'एकादशी', Dwadashi:'द्वादशी', Trayodashi:'त्रयोदशी', Chaturdashi:'चतुर्दशी', Purnima:'पूर्णिमा', Amavasya:'अमावस्या' };
function asLocalTime(value) {
  if (value == null) return 'उपलब्ध नहीं';
  const d = new Date(typeof value === 'number' && value < 1000000000000 ? value * 1000 : value);
  if (Number.isNaN(d.getTime())) return 'उपलब्ध नहीं';
  return new Intl.DateTimeFormat('hi-IN', { timeZone:'Asia/Kolkata', hour:'2-digit', minute:'2-digit', hour12:true }).format(d);
}
function period(p) {
  if (!p || p.startUtc == null || p.endUtc == null) return 'उपलब्ध नहीं';
  return `${asLocalTime(p.startUtc)} – ${asLocalTime(p.endUtc)}`;
}
function rawName(x) { return x && typeof x === 'object' ? (x.name || '') : (x == null ? '' : String(x)); }
function hindiTithi(x) { const n=rawName(x); return HI[n] || n || 'उपलब्ध नहीं'; }
const MASAM_HI = [
  'चैत्र', 'वैशाख', 'ज्येष्ठ', 'आषाढ़',
  'श्रावण', 'भाद्रपद', 'आश्विन', 'कार्तिक',
  'मार्गशीर्ष', 'पौष', 'माघ', 'फाल्गुन'
];

function pickMonth(p) {
  const index = p?.masam;
  return Number.isInteger(index) && MASAM_HI[index]
    ? MASAM_HI[index]
    : 'इंजन में उपलब्ध नहीं';
}
function pickEnd(x) {
  return x?.endTimeUtc == null
    ? 'इंजन में उपलब्ध नहीं'
    : asLocalTime(x.endTimeUtc);
}
window.calculateDailyPanchang = function(dateLocal, cityName) {
  const coords=CITY_COORDS[cityName];
  if(!coords) throw new Error('इस शहर के निर्देशांक उपलब्ध नहीं हैं।');
  const p=dailyPanchanga({dateLocal,tz:'Asia/Kolkata',lat:coords[0],lng:coords[1],ayanamsa:'lahiri',monthSystem:'amanta'});
  const t=p.tithi||{};
  const tithiName=hindiTithi(t);
  const paksha=String(t.paksha||'').toLowerCase()==='shukla'?'शुक्ल पक्ष':String(t.paksha||'').toLowerCase()==='krishna'?'कृष्ण पक्ष':(t.paksha||'उपलब्ध नहीं');
  const masa=pickMonth(p);
  return {
    tithi:tithiName+' • '+paksha, tithiName, tithiFull:tithiName+' • '+paksha,
    tithiEnd:pickEnd(t), masa, masaShort:masa==='इंजन में उपलब्ध नहीं'?'मास—':masa,
    vikramSamvat: Number(dateLocal.slice(0, 4)) + (
  Number(dateLocal.slice(5, 7)) <= 2 ||
  (Number(dateLocal.slice(5, 7)) === 3 && p.masa === 11)
    ? 56 : 57
),
    vaara:rawName(p.vaara)||'उपलब्ध नहीं', nakshatra:rawName(p.nakshatra)||'उपलब्ध नहीं',
    yoga:rawName(p.yoga)||'उपलब्ध नहीं', karana:rawName(p.karana)||'उपलब्ध नहीं', paksha,
    sunrise:asLocalTime(p.sunrise ?? p.sunriseUtc), sunset:asLocalTime(p.sunset ?? p.sunsetUtc),
    rahu:period(p.periods?.rahuKalam), yamaganda:period(p.periods?.yamaganda),
    gulika:period(p.periods?.gulika), abhijit:period(p.periods?.abhijit)
  };
};
