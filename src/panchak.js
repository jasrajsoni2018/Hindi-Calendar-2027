import { dailyPanchanga } from '@tattvasphere/tattva-astro-core';

const CITY_COORDS = {
  'जयपुर': [26.9124, 75.7873],
  'जोधपुर': [26.2389, 73.0243],
  'उदयपुर': [24.5854, 73.7125],
  'कोटा': [25.2138, 75.8648],
  'अजमेर': [26.4499, 74.6399],
  'बीकानेर': [28.0229, 73.3119],
  'अलवर': [27.5530, 76.6346],
  'भरतपुर': [27.2152, 77.5030],
  'सीकर': [27.6094, 75.1399],
  'श्रीगंगानगर': [29.9038, 73.8772],
  'जैसलमेर': [26.9157, 70.9083],
  'भीलवाड़ा': [25.3407, 74.6313],
  'चित्तौड़गढ़': [24.8887, 74.6269],
  'पाली': [25.7711, 73.3234],
  'बाड़मेर': [25.7521, 71.3967],
  'झुंझुनूं': [28.1289, 75.3995]
};

const PANCHAK_NAKSHATRA = {
  'Dhanishtha': 'धनिष्ठा',
  'Dhanishta': 'धनिष्ठा',
  'Shatabhisha': 'शतभिषा',
  'Purva Bhadrapada': 'पूर्वाभाद्रपद',
  'Uttara Bhadrapada': 'उत्तराभाद्रपद',
  'Revati': 'रेवती'
};

export function getPanchak(dateLocal, cityName) {
  const coords = CITY_COORDS[cityName];

  if (!coords) {
    throw new Error('शहर के निर्देशांक उपलब्ध नहीं हैं।');
  }

  const p = dailyPanchanga({
    dateLocal,
    tz: 'Asia/Kolkata',
    lat: coords[0],
    lng: coords[1],
    ayanamsa: 'lahiri',
    monthSystem: 'purnimanta'
  });

  const nak = p.nakshatra || {};
  const name = nak.name || '';
  const isDhanishtha = name === 'Dhanishtha' ||
                       name === 'Dhanishta';

  const active = Boolean(
    PANCHAK_NAKSHATRA[name] && !isDhanishtha
  );

  return {
    name: 'पंचक',
    active,
    status: active ? 'पंचक चल रहा है' : 'पंचक नहीं है',
    nakshatra: PANCHAK_NAKSHATRA[name] || name || 'उपलब्ध नहीं',
    endTime: nak.endTimeUtc || null
  };
}

