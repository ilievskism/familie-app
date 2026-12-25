// lib/sky.js – hvor på himmelen ting står i kveld.
//
// Samme regnestykker som nettversjonen: denne fila er laget fra `web/sky.js`,
// slik at iPhone-appen og iPaden viser nøyaktig de samme tallene. Endrer du
// noe her, endre det samme i web/sky.js – `tests/sky.test.mjs` sjekker begge.
//
// Kilder og lisenser:
// - Sol og måne etter Jean Meeus, «Astronomical Algorithms» (2. utg.), kap. 25 og 47.
// - Planetbanene er NASA/JPL «Keplerian Elements for Approximate Positions of the
//   Major Planets» (1800–2050), offentlig eiendom (public domain).
// - Verifisert mot astronomy-engine 2.1.19 (MIT, Don Cross): avvik under 0,1 grad.
/* Familie Hjem – sky.js: hvor på himmelen ting står i kveld.
   Regner ut sol, måne, de seks planetene man ser med øyet, og faste objekter
   (stjernebilder og tåker) – høyde over horisonten og retning (0 = nord, 90 = øst).

   Skrevet i ren ES5 (var/function) med vilje, slik at den virker i Safari 12 på
   iPad mini 2 uten byggesteg. Ingen nettverk, ingen avhengigheter.

   Kilder og lisenser:
   - Formlene for sol og måne er fra Jean Meeus, «Astronomical Algorithms» (2. utg.),
     kapittel 25 og 47 – matematikk, ikke kopiert kode.
   - Planetbanene er NASA/JPL sine «Keplerian Elements for Approximate Positions of the
     Major Planets» (1800–2050), offentlig eiendom (public domain),
     https://ssd.jpl.nasa.gov/planets/approx_pos.html
   - Verifisert mot astronomy-engine 2.1.19 (MIT-lisens, Don Cross,
     https://github.com/cosinekitty/astronomy) for Oslo, Ohrid og Tromsø:
     avvik under 0,1 grad for sol, måne og alle planetene (målt 25.12.2026).
     Biblioteket er ikke tatt inn i appen – det bruker klasser og pilfunksjoner,
     og er på 116 kB minifisert, som er for tungt for den gamle iPaden.
*/

  var RAD = Math.PI / 180, DEG = 180 / Math.PI;
  function sin(d) { return Math.sin(d * RAD); }
  function cos(d) { return Math.cos(d * RAD); }
  function tan(d) { return Math.tan(d * RAD); }
  function norm(d) { d = d % 360; return d < 0 ? d + 360 : d; }
  function wrap180(d) { d = norm(d); return d > 180 ? d - 360 : d; }

  // Julian dag (UT). Datoobjektet tolkes som UTC, slik JavaScript lagrer det.
  function jd(date) { return date.getTime() / 86400000 + 2440587.5; }
  function cent(date) { return (jd(date) - 2451545.0) / 36525; }

  // Jordaksens helning
  function obliq(T) { return 23.439291 - 0.0130042 * T - 0.00000016 * T * T; }

  // Stjernetid i Greenwich, i grader
  function gmst(date) {
    var d = jd(date) - 2451545.0, T = d / 36525;
    return norm(280.46061837 + 360.98564736629 * d + 0.000387933 * T * T);
  }

  // ---------------------------------------------------------------- Solen
  function sun(date) {
    var T = cent(date);
    var L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
    var M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
    var C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * sin(M) +
            (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M);
    var O = 125.04 - 1934.136 * T;
    var lam = L0 + C - 0.00569 - 0.00478 * sin(O);
    var eps = obliq(T) + 0.00256 * cos(O);
    return {
      lon: norm(lam),
      ra: norm(Math.atan2(cos(eps) * sin(lam), cos(lam)) * DEG),
      dec: Math.asin(sin(eps) * sin(lam)) * DEG
    };
  }

  // ---------------------------------------------------------------- Månen
  // Meeus kapittel 47, de største leddene. Koeffisientene står i milliondels grad.
  var ML = [
    [0, 0, 1, 0, 6288774], [2, 0, -1, 0, 1274027], [2, 0, 0, 0, 658314], [0, 0, 2, 0, 213618],
    [0, 1, 0, 0, -185116], [0, 0, 0, 2, -114332], [2, 0, -2, 0, 58793], [2, -1, -1, 0, 57066],
    [2, 0, 1, 0, 53322], [2, -1, 0, 0, 45758], [0, 1, -1, 0, -40923], [1, 0, 0, 0, -34720],
    [0, 1, 1, 0, -30383], [2, 0, 0, -2, 15327], [0, 0, 1, 2, -12528], [0, 0, 1, -2, 10980],
    [4, 0, -1, 0, 10675], [0, 0, 3, 0, 10034], [4, 0, -2, 0, 8548], [2, 1, -1, 0, -7888],
    [2, 1, 0, 0, -6766], [1, 0, -1, 0, -5163], [1, 1, 0, 0, 4987], [2, -1, 1, 0, 4036],
    [2, 0, 2, 0, 3994], [4, 0, 0, 0, 3861], [2, 0, -3, 0, 3665], [0, 1, -2, 0, -2689],
    [2, 0, -1, 2, -2602], [2, -1, -2, 0, 2390], [1, 0, 1, 0, -2348], [2, -2, 0, 0, 2236],
    [0, 1, 2, 0, -2120], [0, 2, 0, 0, -2069], [2, -2, -1, 0, 2048], [2, 0, 1, -2, -1773],
    [2, 0, 0, 2, -1595], [4, -1, -1, 0, 1215], [0, 0, 2, 2, -1110], [3, 0, -1, 0, -892],
    [2, 1, 1, 0, -810], [4, -1, -2, 0, 759], [0, 2, -1, 0, -713], [2, 2, -1, 0, -700],
    [2, 1, -2, 0, 691], [2, -1, 0, -2, 596], [4, 0, 1, 0, 549], [0, 0, 4, 0, 537],
    [4, -1, 0, 0, 520], [1, 0, -2, 0, -487], [2, 1, 0, -2, -399], [0, 0, 2, -2, -381],
    [1, 1, 1, 0, 351], [3, 0, -2, 0, -340], [4, 0, -3, 0, 330], [2, -1, 2, 0, 327],
    [0, 2, 1, 0, -323], [1, 1, -1, 0, 299], [2, 0, 3, 0, 294]
  ];
  var MB = [
    [0, 0, 0, 1, 5128122], [0, 0, 1, 1, 280602], [0, 0, 1, -1, 277693], [2, 0, 0, -1, 173237],
    [2, 0, -1, 1, 55413], [2, 0, -1, -1, 46271], [2, 0, 0, 1, 32573], [0, 0, 2, 1, 17198],
    [2, 0, 1, -1, 9266], [0, 0, 2, -1, 8822], [2, -1, 0, -1, 8216], [2, 0, -2, -1, 4324],
    [2, 0, 1, 1, 4200], [2, 1, 0, -1, -3359], [2, -1, -1, 1, 2463], [2, -1, 0, 1, 2211],
    [2, -1, -1, -1, 2065], [0, 1, -1, -1, -1870], [4, 0, -1, -1, 1828], [0, 1, 0, 1, -1794],
    [0, 0, 0, 3, -1749], [0, 1, -1, 1, -1565], [1, 0, 0, 1, -1491], [0, 1, 1, 1, -1475],
    [0, 1, 1, -1, -1410], [0, 1, 0, -1, -1344], [1, 0, 0, -1, -1335], [0, 0, 3, 1, 1107],
    [4, 0, 0, -1, 1021], [4, 0, -1, 1, 833], [0, 0, 1, -3, 777], [4, 0, -2, 1, 671],
    [2, 0, 0, -3, 607], [2, 0, 2, -1, 596], [2, -1, 1, -1, 491], [2, 0, -2, 1, -451],
    [0, 0, 3, -1, 439], [2, 0, 2, 1, 422], [2, 0, -3, -1, 421], [2, 1, -1, 1, -366],
    [2, 1, 0, 1, -351], [4, 0, 0, 1, 331], [2, -1, 1, 1, 315], [2, -2, 0, -1, 302]
  ];
  var MR = [
    [0, 0, 1, 0, -20905355], [2, 0, -1, 0, -3699111], [2, 0, 0, 0, -2955968], [0, 0, 2, 0, -569925],
    [0, 1, 0, 0, 48888], [0, 0, 0, 2, -3149], [2, 0, -2, 0, 246158], [2, -1, -1, 0, -152138],
    [2, 0, 1, 0, -170733], [2, -1, 0, 0, -204586], [0, 1, -1, 0, -129620], [1, 0, 0, 0, 108743],
    [0, 1, 1, 0, 104755], [2, 0, 0, -2, 10321], [0, 0, 1, -2, 79661], [4, 0, -1, 0, -34782],
    [0, 0, 3, 0, -23210], [4, 0, -2, 0, -21636], [2, 1, -1, 0, 24208], [2, 1, 0, 0, 30824],
    [1, 0, -1, 0, -8379], [1, 1, 0, 0, -16675], [2, -1, 1, 0, -12831], [2, 0, 2, 0, -10445],
    [4, 0, 0, 0, -11650], [2, 0, -3, 0, 14403], [0, 1, -2, 0, -7003], [2, -1, -2, 0, 10056],
    [1, 0, 1, 0, 6322], [2, -2, 0, 0, -9884], [0, 2, 0, 0, 5751], [2, -2, -1, 0, -4950],
    [2, 0, 1, -2, 4130], [4, -1, -1, 0, -3958], [3, 0, -1, 0, 3258], [2, 1, 1, 0, 2616],
    [4, -1, -2, 0, -1897], [0, 2, -1, 0, -2117], [2, 2, -1, 0, 2354], [4, -1, 0, 0, -1423],
    [2, -1, 0, -2, -1117], [0, 0, 4, 0, -1571], [4, 0, 1, 0, -1739], [1, 0, -2, 0, -4421]
  ];
  function moon(date) {
    var T = cent(date), T2 = T * T, T3 = T2 * T, T4 = T3 * T;
    var Lp = 218.3164477 + 481267.88123421 * T - 0.0015786 * T2 + T3 / 538841 - T4 / 65194000;
    var D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T2 + T3 / 545868 - T4 / 113065000;
    var M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T2 + T3 / 24490000;
    var Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T2 + T3 / 69699 - T4 / 14712000;
    var F = 93.2720950 + 483202.0175233 * T - 0.0036539 * T2 - T3 / 3526000 + T4 / 863310000;
    var E = 1 - 0.002516 * T - 0.0000074 * T2;
    var i, a, arg, ecc, sl = 0, sb = 0, sr = 0;
    for (i = 0; i < ML.length; i++) {
      a = ML[i]; arg = a[0] * D + a[1] * M + a[2] * Mp + a[3] * F;
      ecc = a[1] === 0 ? 1 : (a[1] === 1 || a[1] === -1 ? E : E * E);
      sl += a[4] * ecc * sin(arg);
    }
    for (i = 0; i < MB.length; i++) {
      a = MB[i]; arg = a[0] * D + a[1] * M + a[2] * Mp + a[3] * F;
      ecc = a[1] === 0 ? 1 : (a[1] === 1 || a[1] === -1 ? E : E * E);
      sb += a[4] * ecc * sin(arg);
    }
    for (i = 0; i < MR.length; i++) {
      a = MR[i]; arg = a[0] * D + a[1] * M + a[2] * Mp + a[3] * F;
      ecc = a[1] === 0 ? 1 : (a[1] === 1 || a[1] === -1 ? E : E * E);
      sr += a[4] * ecc * cos(arg);
    }
    var lam = norm(Lp + sl / 1000000), bet = sb / 1000000, eps = obliq(T);
    var dist = 385000.56 + sr / 1000;
    return {
      lon: lam, lat: bet, dist: dist,
      par: Math.asin(6378.14 / dist) * DEG,
      ra: norm(Math.atan2(sin(lam) * cos(eps) - tan(bet) * sin(eps), cos(lam)) * DEG),
      dec: Math.asin(sin(bet) * cos(eps) + cos(bet) * sin(eps) * sin(lam)) * DEG
    };
  }

  // Månefase: 0 = nymåne, 0.5 = fullmåne. Lys andel 0–1.
  function moonPhase(date) {
    var s = sun(date), m = moon(date);
    var d = norm(m.lon - s.lon);
    return { age: d / 360, lit: (1 - cos(d)) / 2, waxing: d < 180 };
  }

  // ------------------------------------------------------------- Planetene
  // NASA/JPL: a, e, I, L, langPeri, langNode – og endring per århundre.
  var PL = {
    mercury: [0.38709927, 0.00000037, 0.20563593, 0.00001906, 7.00497902, -0.00594749, 252.25032350, 149472.67411175, 77.45779628, 0.16047689, 48.33076593, -0.12534081],
    venus: [0.72333566, 0.00000390, 0.00677672, -0.00004107, 3.39467605, -0.00078890, 181.97909950, 58517.81538729, 131.60246718, 0.00268329, 76.67984255, -0.27769418],
    earth: [1.00000261, 0.00000562, 0.01671123, -0.00004392, -0.00001531, -0.01294668, 100.46457166, 35999.37244981, 102.93768193, 0.32327364, 0.0, 0.0],
    mars: [1.52371034, 0.00001847, 0.09339410, 0.00007882, 1.84969142, -0.00813131, -4.55343205, 19140.30268499, -23.94362959, 0.44441088, 49.55953891, -0.29257343],
    jupiter: [5.20288700, -0.00011607, 0.04838624, -0.00013253, 1.30439695, -0.00183714, 34.39644051, 3034.74612775, 14.72847983, 0.21252668, 100.47390909, 0.20469106],
    saturn: [9.53667594, -0.00125060, 0.05386179, -0.00050991, 2.48599187, 0.00193609, 49.95424423, 1222.49362201, 92.59887831, -0.41897216, 113.66242448, -0.28867794]
  };
  // Heliosentriske koordinater i ekliptikkplanet (J2000), i astronomiske enheter
  function helio(name, T) {
    var p = PL[name];
    var a = p[0] + p[1] * T, e = p[2] + p[3] * T, I = p[4] + p[5] * T;
    var L = p[6] + p[7] * T, wbar = p[8] + p[9] * T, O = p[10] + p[11] * T;
    var w = wbar - O, M = wrap180(L - wbar);
    var Ec = M + e * DEG * sin(M), dM, dE, k;
    for (k = 0; k < 12; k++) {
      dM = M - (Ec - e * DEG * sin(Ec));
      dE = dM / (1 - e * cos(Ec));
      Ec = Ec + dE;
      if (Math.abs(dE) < 1e-9) break;
    }
    var xp = a * (cos(Ec) - e), yp = a * Math.sqrt(1 - e * e) * sin(Ec);
    return {
      x: (cos(w) * cos(O) - sin(w) * sin(O) * cos(I)) * xp + (-sin(w) * cos(O) - cos(w) * sin(O) * cos(I)) * yp,
      y: (cos(w) * sin(O) + sin(w) * cos(O) * cos(I)) * xp + (-sin(w) * sin(O) + cos(w) * cos(O) * cos(I)) * yp,
      z: (sin(w) * sin(I)) * xp + (cos(w) * sin(I)) * yp
    };
  }
  function planet(name, date) {
    var T = cent(date), p = helio(name, T), e = helio('earth', T);
    var x = p.x - e.x, y = p.y - e.y, z = p.z - e.z;
    var r = Math.sqrt(x * x + y * y + z * z);
    // Fra J2000 til himmelen slik den står i dag (presesjon), så planetene passer med sol og måne
    var lam = norm(Math.atan2(y, x) * DEG + 1.3969712 * T + 0.00030864 * T * T);
    var bet = Math.asin(z / r) * DEG, eps = obliq(T);
    return {
      lon: lam, lat: bet, dist: r,
      ra: norm(Math.atan2(sin(lam) * cos(eps) - tan(bet) * sin(eps), cos(lam)) * DEG),
      dec: Math.asin(sin(bet) * cos(eps) + cos(bet) * sin(eps) * sin(lam)) * DEG
    };
  }

  // ------------------------------------------------------- Høyde og retning
  // alt = grader over horisonten, az = grader fra nord mot øst
  function altaz(ra, dec, lat, lon, date) {
    var H = gmst(date) + lon - ra;
    var alt = Math.asin(sin(dec) * sin(lat) + cos(dec) * cos(lat) * cos(H)) * DEG;
    var az = norm(Math.atan2(sin(H), cos(H) * sin(lat) - tan(dec) * cos(lat)) * DEG + 180);
    return { alt: alt, az: az };
  }

  // Finn ra/dec for en id: 'sun', 'moon', en planet, eller faste koordinater {ra, dec}
  function radec(id, date) {
    if (id === 'sun') return sun(date);
    if (id === 'moon') return moon(date);
    if (PL[id]) return planet(id, date);
    if (id && typeof id === 'object') return { ra: id.ra, dec: id.dec };
    return null;
  }
  function look(id, lat, lon, date) {
    var p = radec(id, date);
    if (!p) return null;
    var r = altaz(p.ra, p.dec, lat, lon, date);
    // Månen er så nær at den står litt lavere sett fra bakken enn fra jordas midte
    if (p.par) r.alt = r.alt - Math.asin(sin(p.par) * cos(r.alt)) * DEG;
    r.ra = p.ra; r.dec = p.dec;
    return r;
  }

  // Mørket i kveld: fra solen går under -8 grader til den er over igjen.
  // Returnerer null når solen aldri går lavt nok (lyse sommernetter i nord).
  function darkScan(lat, lon, t0) {
    var step = 10 * 60000, t, a, start = null, end = null, i;
    for (i = 0; i <= 132; i++) {
      t = new Date(t0.getTime() + i * step);
      a = look('sun', lat, lon, t).alt;
      if (a < -8 && start === null) start = t;
      if (a >= -8 && start !== null) { end = t; break; }
    }
    if (start === null) return null;
    if (end === null) end = new Date(t0.getTime() + 132 * step);
    return { start: start, end: end };
  }
  function darkness(lat, lon, from) {
    // Start skanningen kl. 14 den dagen natta hører til, og hopp til neste kveld
    // hvis natta alt er over. Da virker skjermen både kl. 02 og kl. 13.
    var t0 = new Date(from.getTime());
    if (t0.getHours() < 11) t0.setDate(t0.getDate() - 1);
    t0.setHours(14, 0, 0, 0);
    var dk = darkScan(lat, lon, t0);
    if (dk && dk.end.getTime() > from.getTime()) return dk;
    t0 = new Date(t0.getTime() + 86400000);
    t0.setHours(14, 0, 0, 0);
    return darkScan(lat, lon, t0);
  }

  // Beste øyeblikk for et objekt i løpet av mørket: høyest over horisonten.
  // minAlt = hvor høyt det må stå for å telle (hus og trær tar de nederste gradene).
  function best(id, lat, lon, from, minAlt) {
    var dk = darkness(lat, lon, from);
    if (!dk) return null;
    if (minAlt == null) minAlt = 12;
    var step = 10 * 60000, n = Math.round((dk.end - dk.start) / step), i, t, r;
    var top = null, first = null, last = null;
    for (i = 0; i <= n; i++) {
      t = new Date(dk.start.getTime() + i * step);
      r = look(id, lat, lon, t);
      if (!r) return null;
      if (!top || r.alt > top.alt) top = { alt: r.alt, az: r.az, at: t };
      if (r.alt >= minAlt) { if (!first) first = t; last = t; }
    }
    return { top: top, from: first, to: last, dark: dk, up: !!first };
  }

export const PLANETS = ['mercury', 'venus', 'mars', 'jupiter', 'saturn'];

export { jd, gmst, sun, moon, planet, moonPhase, altaz, radec, look, darkness, darkScan, best };

// ---------------------------------------------------------------- Katalogen
// De 16 tingene vi foreslår å se etter. Faste objekter har rektascensjon og
// deklinasjon (J2000) i grader. Navn og fakta på tre språk, som i nettversjonen.
export const OBJECTS = [
  { id: 'venus', e: '✨', n: { no: 'Venus', mk: 'Венера', en: 'Venus' },
    f: { no: 'Aftenstjerna er ingen stjerne, men en planet pakket inn i skyer. Den er så lys at den kan kaste skygge.', mk: 'Вечерницата не е ѕвезда туку планета завиткана во облаци. Толку светла е што фрла сенка.', en: 'The evening star is no star at all, but a planet wrapped in clouds. It is bright enough to cast a shadow.' } },
  { id: 'jupiter', e: '🪐', n: { no: 'Jupiter', mk: 'Јупитер', en: 'Jupiter' },
    f: { no: 'Størst av alle planetene. Har dere en kikkert, ser dere fire små måner på rad – de samme Galileo så i 1610.', mk: 'Најголемата планета. Со двоглед се гледаат четири мали месечини во ред – истите што ги видел Галилео во 1610.', en: 'The biggest planet of all. With binoculars you can see four little moons in a row – the same ones Galileo saw in 1610.' } },
  { id: 'saturn', e: '💫', n: { no: 'Saturn', mk: 'Сатурн', en: 'Saturn' },
    f: { no: 'Ringene er is og stein, og de er bare noen titalls meter tykke – tynnere enn et ark i forhold til hvor brede de er.', mk: 'Прстените се мраз и камен, дебели само десетина метри – потенки од лист хартија во однос на ширината.', en: 'The rings are ice and rock, only tens of metres thick – thinner than a sheet of paper for how wide they are.' } },
  { id: 'mars', e: '🔴', n: { no: 'Mars', mk: 'Марс', en: 'Mars' },
    f: { no: 'Den røde planeten er rød fordi sanden der er rusten. Støvstormer kan dekke hele kloden i ukevis.', mk: 'Црвената планета е црвена затоа што песокта таму е зарѓана. Прашни бури можат да ја покријат цела со недели.', en: 'The red planet is red because the sand there is rusty. Dust storms can cover the whole globe for weeks.' } },
  { id: 'mercury', e: '☄️', n: { no: 'Merkur', mk: 'Меркур', en: 'Mercury' },
    f: { no: 'Nærmest sola og raskest av alle. Et år der varer bare 88 dager, så dere ser den bare i korte perioder.', mk: 'Најблиску до сонцето и најбрза од сите. Годината таму трае само 88 дена, затоа ретко се гледа.', en: 'Closest to the Sun and the fastest of them all. A year there lasts just 88 days, so it only shows up briefly.' } },
  { id: { ra: 10.685, dec: 41.269 }, e: '🌌', photo: 'andromeda', n: { no: 'Andromedagalaksen', mk: 'Галаксијата Андромеда', en: 'The Andromeda Galaxy' },
    f: { no: 'Nabogalaksen vår, med tusen milliarder soler. Lyset dere ser dro hjemmefra for 2,5 millioner år siden – det er det fjerneste øyet klarer alene.', mk: 'Нашата соседна галаксија, со илјада милијарди сонца. Светлината што ја гледате тргнала пред 2,5 милиони години.', en: 'Our neighbour galaxy, with a thousand billion suns. The light you see left home 2.5 million years ago – the furthest the naked eye can reach.' } },
  { id: { ra: 83.822, dec: -5.391 }, e: '🔭', n: { no: 'Orionstjernetåken', mk: 'Маглината во Орион', en: 'The Orion Nebula' },
    f: { no: 'En fødestue for stjerner, midt i sverdet til Orion. Akkurat nå lages det nye soler der inne.', mk: 'Породилиште за ѕвезди, во мечот на Орион. Токму сега таму се создаваат нови сонца.', en: 'A nursery for stars, in the middle of Orion\u2019s sword. New suns are being made in there right now.' } },
  { id: { ra: 56.75, dec: 24.117 }, e: '🌠', n: { no: 'Sjustjerna', mk: 'Влашките (Плејади)', en: 'The Pleiades' },
    f: { no: 'Sju søstre tett i tett. Klarer dere å telle seks med øyet, har dere gode øyne – i kikkert blir det hundrevis.', mk: 'Седум сестри една до друга. Ако изброите шест со око, имате добри очи – со двоглед се стотици.', en: 'Seven sisters huddled together. If you can count six with the naked eye you have good eyes – binoculars show hundreds.' } },
  { id: { ra: 314.75, dec: 44.367 }, e: '🗺️', photo: 'nordamerika', n: { no: 'Nord-Amerika-tåken', mk: 'Маглината Северна Америка', en: 'The North America Nebula' },
    f: { no: 'En glødende gassky i Svanen, formet akkurat som kartet over Amerika. Øyet ser den ikke – kameraet gjør det.', mk: 'Светлечки облак гас во Лебед, обликуван како картата на Америка. Окото не ја гледа – камерата да.', en: 'A glowing cloud of gas in Cygnus, shaped just like the map of America. The eye cannot see it – a camera can.' } },
  { id: { ra: 37.955, dec: 89.264 }, e: '🧭', n: { no: 'Polarstjerna', mk: 'Северница', en: 'The North Star' },
    f: { no: 'Den står nesten helt stille mens resten av himmelen snurrer rundt den. Finner dere den, vet dere hvor nord er.', mk: 'Стои речиси неподвижно додека целото небо се врти околу неа. Ако ја најдете, го знаете северот.', en: 'It stands almost still while the rest of the sky spins around it. Find it and you know where north is.' } },
  { id: { ra: 200.981, dec: 54.925 }, e: '🥄', n: { no: 'Karlsvogna', mk: 'Голема Мечка', en: 'The Big Dipper' },
    f: { no: 'Sju stjerner som en kjele med skaft. De to fremste peker rett på Polarstjerna hvis dere følger linja fem ganger videre.', mk: 'Седум ѕвезди како тенџере со рачка. Предните две покажуваат право кон Северница.', en: 'Seven stars like a pan with a handle. The two front ones point straight at the North Star if you follow the line five times on.' } },
  { id: { ra: 10.127, dec: 56.537 }, e: '✴️', n: { no: 'Cassiopeia', mk: 'Касиопеја', en: 'Cassiopeia' },
    f: { no: 'Fem stjerner som en stor W. Den ligger rett overfor Karlsvogna, på andre siden av Polarstjerna.', mk: 'Пет ѕвезди како големо W. Лежи спроти Голема Мечка, од другата страна на Северница.', en: 'Five stars shaped like a big W. It sits opposite the Big Dipper, on the other side of the North Star.' } },
  { id: { ra: 101.287, dec: -16.716 }, e: '💎', n: { no: 'Sirius', mk: 'Сириус', en: 'Sirius' },
    f: { no: 'Den sterkeste stjerna på hele himmelen. Står den lavt, blinker den i rødt, grønt og blått – det er lufta som splitter lyset.', mk: 'Најсилната ѕвезда на целото небо. Кога е ниско, трепка црвено, зелено и сино – воздухот ја дели светлината.', en: 'The brightest star in the whole sky. Low down it flashes red, green and blue – that is the air splitting the light.' } },
  { id: { ra: 279.235, dec: 38.784 }, e: '🔷', n: { no: 'Vega', mk: 'Вега', en: 'Vega' },
    f: { no: 'En av de tre i Sommertrekanten. Den snurrer så fort rundt seg selv at den er klemt flat i endene.', mk: 'Една од трите во Летниот триаголник. Се врти толку брзо околу себе што е спљосната.', en: 'One of the three in the Summer Triangle. It spins so fast that it is squashed flat at the ends.' } },
  { id: { ra: 213.915, dec: 19.182 }, e: '🟠', n: { no: 'Arktur', mk: 'Арктур', en: 'Arcturus' },
    f: { no: 'Stor, oransje og rolig. Følg buen i skaftet på Karlsvogna videre, så treffer dere den.', mk: 'Голема, портокалова и мирна. Следете ја кривата на рачката од Голема Мечка и ќе ја погодите.', en: 'Big, orange and calm. Follow the curve of the Big Dipper\u2019s handle onwards and you land on it.' } },
  { id: { ra: 79.172, dec: 45.998 }, e: '🟡', n: { no: 'Kapella', mk: 'Капела', en: 'Capella' },
    f: { no: 'Ser ut som én stjerne, men er egentlig fire som danser rundt hverandre. Den står høyt hele vinteren.', mk: 'Изгледа како една ѕвезда, а всушност се четири што танцуваат една околу друга. Високо е цела зима.', en: 'Looks like one star but is really four dancing around each other. It rides high all winter.' } }
  ];

export function objectName(o, lang) { return o.n[lang] || o.n.no; }
export function objectFact(o, lang) { return o.f[lang] || o.f.no; }
