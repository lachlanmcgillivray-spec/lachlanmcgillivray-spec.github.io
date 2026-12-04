/* Built from src/app.src.js by build.py. Do not edit by hand. */
// Level Up app source. Edit THIS file, then run:  python3 build.py
// build.py turns it into app.js in an older JavaScript style (no const/let) so the iOS 12 iPad can run it.
/* Small fill-ins so older iPads (Safari 11–12) can run this page */
if (!Object.fromEntries) Object.fromEntries = function (a) {
  var o = {};
  Array.prototype.forEach.call(a, function (p) {
    o[p[0]] = p[1];
  });
  return o;
};
if (!Array.prototype.flat) Array.prototype.flat = function () {
  return [].concat.apply([], this);
};
// Everything runs inside one function (not a bare { } block): older iPad Safari loses track of variables in blocks
(function () {
  var WEEK = 'week1',
    START = new Date(2026, 10, 30),
    TRAIL,
    MENU,
    R,
    GROCERIES,
    PREP,
    todayIdx = -1,
    sel = 0;
  var PEOPLE = [{
    id: 'lachlan',
    name: 'Lachlan'
  }, {
    id: 'ashley',
    name: 'Ashley'
  }];
  var DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
  var DAYNAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  var MISSIONS = [{
    id: 'meals',
    name: 'Mediterranean meals',
    hint: 'Ticks itself when 2 meals are logged ✓',
    xp: 25
  }, {
    id: 'plants',
    name: 'Plant power',
    hint: 'Five portions of fruit and veg',
    xp: 15
  }, {
    id: 'drinks',
    name: 'Smart drinks',
    hint: 'No sugary energy drinks or pop',
    xp: 10
  }, {
    id: 'walk',
    name: 'Walk or recovery',
    hint: 'A walk or recovery activity',
    xp: 25
  }, {
    id: 'water',
    name: 'Hydration',
    hint: 'Drink water through the day',
    xp: 10
  }, {
    id: 'sleep',
    name: 'Sleep opportunity',
    hint: 'Get to bed in time for a full night',
    xp: 10
  }, {
    id: 'checkin',
    name: 'Daily check-in',
    hint: 'Open this page and tick your day',
    xp: 5
  }];
  var BOSS_XP = 150,
    PERFECT_XP = 25;
  // Step-by-step points: each meal logged ✓ (+5, up to 4), each water bottle (+2, up to the goal), every 1,000 steps (+1, up to 10)
  var BONUS = {
    meal: 5,
    bottle: 2,
    kSteps: 1,
    maxSteps: 10
  };
  var DAY_MAX = 100 + PERFECT_XP + 4 * 5 + 8 + 10,
    MAX_XP = 7 * DAY_MAX + 150;
  // A perfect day = every icon collected and no off-plan or junk meals logged. Worth +25 bonus XP.
  var ICONS = {
    meals: {
      c: '#2a9d8f',
      s: '<path d="M3 12h18a9 9 0 0 1-18 0Z"/><path d="M12 3c-2 2-2 4 0 6M8 5c-1 1.5-1 3 0 4M16 5c1 1.5 1 3 0 4"/>'
    },
    plants: {
      c: '#52b788',
      s: '<path d="M5 19C5 10 10 5 20 4c0 10-5 15-14 15Z"/><path d="M5 19 13 11"/>'
    },
    drinks: {
      c: '#6a4c93',
      s: '<path d="M6 3h12l-1.6 17a1 1 0 0 1-1 1H8.6a1 1 0 0 1-1-1Z"/><path d="M6.5 9h11"/>'
    },
    walk: {
      c: '#e76f51',
      s: '<path d="M4 17h9l3-3 4 1v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z"/><path d="M6 17V8a2 2 0 0 1 2-2h3l1 5 4 3"/>'
    },
    water: {
      c: '#4ea8de',
      s: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/>'
    },
    sleep: {
      c: '#3d5a80',
      s: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>'
    },
    checkin: {
      c: '#e9a23b',
      s: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>'
    },
    crown: {
      c: '#14213d',
      s: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5Z"/>'
    }
  };
  var svgI = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k].s}</svg>`;
  // Great walks. Each week picks one. Distances from park and route guides; elevation profiles are approximate.
  var FINISH_XP = 700;
  var TRAILS = {
    milford: {
      wiki: 'Milford Track',
      name: 'The Milford Track',
      where: 'Fiordland, New Zealand',
      km: 53.5,
      snow: true,
      theme: {
        deep: '#1d3557',
        mid: '#26426a',
        mtn: '#4f7cac'
      },
      stops: [{
        km: 0,
        el: 200,
        n: 'Glade Wharf',
        s: 'Start',
        img: 'Glade Wharf - 2013.04 - panoramio.jpg',
        d: 'The start, at the head of Lake Te Anau. Walkers arrive by boat from Te Anau Downs and set off along the Clinton River.'
      }, {
        km: 5,
        el: 200,
        n: 'Clinton Hut',
        s: 'Clinton',
        img: 'Clinton Hut - 2013.04 - panoramio.jpg',
        d: 'The first night’s hut, in the beech forest beside the Clinton River. A glow-worm grotto is a short walk away, and kiwi can be heard calling after dark.'
      }, {
        km: 13,
        el: 330,
        n: 'Hirere Falls',
        img: 'Milford Track Hirere Falls.jpg',
        d: 'One of the waterfalls spilling down the huge rock walls of the Clinton Valley on day two.'
      }, {
        km: 22.5,
        el: 600,
        n: 'Mintaro Hut',
        s: 'Mintaro',
        img: 'Milford Track Mintaro Hut.jpg',
        d: 'The hut at the head of the Clinton Valley, about 600 m up: the last stop before the big climb to the pass.'
      }, {
        km: 26,
        el: 1154,
        n: 'Mackinnon Pass',
        s: 'Pass',
        img: 'Lake Te Anau Mackinnon Memorial Cross 1.jpg',
        d: 'The highest point of the track at 1,154 m, marked by a memorial to explorer Quintin McKinnon. On a clear day you can see down both valleys.'
      }, {
        km: 31,
        el: 500,
        n: 'Sutherland Falls',
        w: 'Sutherland Falls',
        d: 'One of New Zealand’s highest waterfalls, dropping 580 m in three leaps from Lake Quill. A side trip from Quintin Shelter.'
      }, {
        km: 35.5,
        el: 150,
        n: 'Dumpling Hut',
        s: 'Dumpling',
        img: 'Heading for Dumpling Hut - panoramio.jpg',
        d: 'The third and last hut, down in the Arthur Valley after the long descent from the pass.'
      }, {
        km: 45,
        el: 60,
        n: 'Giant Gate Falls',
        cat: 'Giant Gate Falls',
        d: 'The last big waterfall on the track, best seen from the swing bridge over the Arthur River.'
      }, {
        km: 53.5,
        el: 0,
        n: 'Sandfly Point',
        s: 'Finish',
        img: 'Sandfly Point, End of Milford Track - 2013.04 - panoramio.jpg',
        d: 'The finish, on Milford Sound. A short boat ride takes walkers across to Milford.'
      }]
    },
    inca: {
      wiki: 'Inca Trail to Machu Picchu',
      name: 'The Inca Trail',
      where: 'Andes, Peru',
      km: 42,
      snow: false,
      theme: {
        deep: '#3d2645',
        mid: '#56365f',
        mtn: '#b0736e'
      },
      stops: [{
        km: 0,
        el: 2700,
        n: 'KM 82',
        w: "Inca Trail to Machu Picchu",
        s: 'Start'
      }, {
        km: 6,
        el: 2750,
        n: 'Patallacta',
        w: "Patallaqta"
      }, {
        km: 12,
        el: 3000,
        n: 'Wayllabamba',
        s: 'Wayllabamba'
      }, {
        km: 19,
        el: 4215,
        n: "Dead Woman's Pass",
        s: 'Pass'
      }, {
        km: 21,
        el: 3600,
        n: 'Pacaymayo'
      }, {
        km: 25,
        el: 3950,
        n: 'Runkurakay Pass',
        w: "Runkurakay"
      }, {
        km: 32,
        el: 3650,
        n: 'Phuyupatamarca',
        w: "Phuyupatamarka"
      }, {
        km: 38,
        el: 2650,
        n: 'Wiñay Wayna',
        w: "Wiñay Wayna",
        s: 'Wiñay Wayna'
      }, {
        km: 41,
        el: 2720,
        n: 'Sun Gate',
        w: "Inti Punku"
      }, {
        km: 42,
        el: 2430,
        n: 'Machu Picchu',
        w: "Machu Picchu",
        s: 'Finish'
      }]
    },
    camino: {
      wiki: 'Camino de Santiago',
      name: 'Camino de Santiago',
      where: 'Sarria to Santiago de Compostela, Spain',
      km: 116,
      snow: false,
      theme: {
        deep: '#1f3b2f',
        mid: '#2c5241',
        mtn: '#6d9f6a'
      },
      stops: [{
        km: 0,
        el: 450,
        n: 'Sarria',
        w: "Sarria",
        s: 'Sarria'
      }, {
        km: 22,
        el: 350,
        n: 'Portomarín',
        w: "Portomarín",
        s: 'Portomarín'
      }, {
        km: 47,
        el: 565,
        n: 'Palas de Rei',
        w: "Palas de Rei",
        s: 'Palas'
      }, {
        km: 61,
        el: 455,
        n: 'Melide',
        w: "Melide"
      }, {
        km: 76,
        el: 390,
        n: 'Arzúa',
        w: "Arzúa",
        s: 'Arzúa'
      }, {
        km: 96,
        el: 270,
        n: 'O Pedrouzo',
        s: 'Pedrouzo'
      }, {
        km: 111,
        el: 370,
        n: 'Monte do Gozo',
        w: "Monte do Gozo"
      }, {
        km: 116,
        el: 260,
        n: 'Santiago',
        w: "Santiago de Compostela Cathedral",
        s: 'Santiago'
      }]
    },
    wct: {
      wiki: 'West Coast Trail',
      name: 'The West Coast Trail',
      where: 'Vancouver Island, Canada',
      km: 75,
      snow: false,
      theme: {
        deep: '#17323d',
        mid: '#22485a',
        mtn: '#3f8188'
      },
      stops: [{
        km: 0,
        el: 10,
        n: 'Pachena Bay',
        s: 'Pachena'
      }, {
        km: 9.5,
        el: 60,
        n: 'Pachena Lighthouse',
        w: "Pachena Point Lighthouse"
      }, {
        km: 12,
        el: 5,
        n: 'Michigan Creek',
        s: 'Michigan'
      }, {
        km: 25,
        el: 10,
        n: 'Tsusiat Falls',
        w: "Tsusiat Falls",
        s: 'Tsusiat'
      }, {
        km: 32.2,
        el: 0,
        n: 'Nitinaht Narrows',
        w: "Nitinat Lake",
        s: 'Nitinaht'
      }, {
        km: 44,
        el: 30,
        n: 'Carmanah Lighthouse',
        w: "Carmanah Point Lighthouse",
        s: 'Carmanah'
      }, {
        km: 53,
        el: 5,
        n: 'Walbran Creek'
      }, {
        km: 57.7,
        el: 90,
        n: 'Cullite Cove'
      }, {
        km: 62.2,
        el: 5,
        n: 'Camper Bay',
        s: 'Camper'
      }, {
        km: 70,
        el: 10,
        n: 'Thrasher Cove'
      }, {
        km: 75,
        el: 0,
        n: 'Gordon River',
        w: "Port Renfrew",
        s: 'Finish'
      }]
    },
    whw: {
      wiki: 'West Highland Way',
      name: 'The West Highland Way',
      where: 'Milngavie to Fort William, Scotland',
      km: 154,
      snow: false,
      theme: {
        deep: '#2b2540',
        mid: '#3c3459',
        mtn: '#8a7bb0'
      },
      stops: [{
        km: 0,
        el: 50,
        n: 'Milngavie',
        w: "Milngavie",
        s: 'Start'
      }, {
        km: 19,
        el: 70,
        n: 'Drymen',
        w: "Drymen"
      }, {
        km: 31,
        el: 361,
        n: 'Conic Hill',
        w: "Conic Hill"
      }, {
        km: 33,
        el: 10,
        n: 'Balmaha',
        w: "Balmaha"
      }, {
        km: 44,
        el: 20,
        n: 'Rowardennan',
        w: "Rowardennan",
        s: 'Rowardennan'
      }, {
        km: 66.5,
        el: 20,
        n: 'Inverarnan',
        w: "Inverarnan"
      }, {
        km: 86,
        el: 250,
        n: 'Tyndrum',
        w: "Tyndrum",
        s: 'Tyndrum'
      }, {
        km: 97,
        el: 180,
        n: 'Bridge of Orchy',
        w: "Bridge of Orchy"
      }, {
        km: 116,
        el: 250,
        n: 'Kingshouse',
        w: "Kingshouse Hotel",
        s: 'Kingshouse'
      }, {
        km: 120,
        el: 550,
        n: "Devil's Staircase"
      }, {
        km: 130,
        el: 10,
        n: 'Kinlochleven',
        w: "Kinlochleven"
      }, {
        km: 154,
        el: 20,
        n: 'Fort William',
        w: "Fort William, Highland",
        s: 'Finish'
      }]
    }
  };
  Object.keys(TRAILS).forEach(k => {
    TRAILS[k].id = k;
  });

  /* ---------- background scenes, one per trail ---------- */
  function scene(id, small) {
    var g = (n, a, b) => `<linearGradient id="${n}-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
    var P = (pts, f, o) => `<polygon points="${pts}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`;
    var trees = (x0, x1, base, h, f) => {
      var s = '',
        i = 0;
      for (var x = x0; x < x1; x += 30) {
        var t = h * (0.7 + i++ * 37 % 10 / 22);
        s += P(`${x - 16},${base} ${x},${base - t} ${x + 16},${base}`, f);
      }
      return s;
    };
    var d = '',
      b = '';
    if (id === 'inca') {
      d = g('sky', '#4a2c55', '#f0a35e');
      b = `<rect width="1200" height="460" fill="url(#sky-inca)"/><circle cx="880" cy="250" r="70" fill="#ffd27d" opacity=".9"/>` + P('0,260 120,170 220,230 340,120 450,210 560,150 680,230 800,140 900,200 1020,110 1120,190 1200,150 1200,350 0,350', '#8a5d7d') + P('322,140 340,120 360,142 348,136 334,146', '#f4eadf') + P('1002,130 1020,110 1040,132 1028,126 1012,136', '#f4eadf') + P('380,350 450,300 560,300 620,330', '#4d6b45') + P('560,350 640,335 700,190 728,165 758,195 800,335 900,350', '#3e5b3c');
      for (var j = 0; j < 7; j++) b += `<rect x="0" y="${330 + j * 18}" width="${560 - j * 46}" height="14" fill="${j % 2 ? '#6f9a58' : '#5f8a4c'}"/>`;
      b += P('0,430 300,395 600,415 900,385 1200,405 1200,460 0,460', '#2e3b2a');
    } else if (id === 'camino') {
      d = g('sky', '#6aa5c9', '#f6e3a8');
      b = `<rect width="1200" height="460" fill="url(#sky-camino)"/><circle cx="300" cy="230" r="52" fill="#fff3c4"/>` + P('0,300 150,262 300,282 450,242 600,272 750,236 900,266 1050,242 1200,262 1200,460 0,460', '#8db87f') + `<g fill="#3d5a4a"><rect x="1000" y="172" width="26" height="92"/><rect x="1056" y="172" width="26" height="92"/><rect x="1026" y="202" width="30" height="62"/></g>` + P('1000,172 1013,132 1026,172', '#3d5a4a') + P('1056,172 1069,132 1082,172', '#3d5a4a') + P('0,352 200,312 400,342 600,302 800,337 1000,307 1200,332 1200,460 0,460', '#5c9460') + `<path d="M140 460 Q 420 400 600 372 T 1000 320" fill="none" stroke="#f1dd8a" stroke-width="7" stroke-linecap="round" opacity=".9"/>` + P('0,412 250,382 500,407 750,377 1000,402 1200,387 1200,460 0,460', '#2f6b45') + [90, 160, 700, 780, 1120].map((x, i) => `<circle cx="${x}" cy="${395 - i % 2 * 12}" r="${18 + i % 3 * 5}" fill="#245a3a"/>`).join('');
    } else if (id === 'wct') {
      d = g('sky', '#4f6d7a', '#c7d5d8');
      b = `<rect width="1200" height="460" fill="url(#sky-wct)"/><rect y="300" width="1200" height="160" fill="#2f5f73"/>` + [320, 345, 372].map(y => `<path d="M420 ${y} q 30 -6 60 0 t 60 0 t 60 0" stroke="#8fb3bf" stroke-width="2" fill="none" opacity=".6"/>`).join('') + P('760,302 775,240 800,232 815,302', '#233f45') + P('860,302 870,265 890,262 898,302', '#233f45') + P('940,302 980,252 1080,232 1200,222 1200,302', '#1f3a3a') + `<rect x="1072" y="182" width="14" height="52" fill="#f1f1f1"/><rect x="1068" y="172" width="22" height="12" fill="#c1121f"/><circle cx="1079" cy="166" r="6" fill="#ffe9a3"/>` + `<rect x="0" y="300" width="430" height="60" fill="#163a33"/>` + trees(-10, 440, 305, 150, '#163a33') + trees(10, 400, 360, 110, '#0f2d28') + P('0,425 400,405 800,420 1200,410 1200,460 0,460', '#b9a77f');
    } else if (id === 'whw') {
      d = g('sky', '#3e355e', '#e0a99a');
      b = `<rect width="1200" height="460" fill="url(#sky-whw)"/>` + P('0,280 200,230 380,260 560,212 760,250 940,222 1200,252 1200,370 0,370', '#7b6d9c') + P('640,362 760,150 790,140 900,362', '#4a3f6e') + P('760,150 790,140 830,250 782,238', '#5d5285') + P('0,330 250,302 500,340 750,312 1000,336 1200,316 1200,400 0,400', '#8a5f9e') + `<rect y="378" width="1200" height="34" fill="#6b7fae" opacity=".85"/>` + P('0,422 300,397 600,417 900,394 1200,412 1200,460 0,460', '#2b2540');
    } else {
      // milford
      d = g('sky', '#31577f', '#9cc5e3');
      b = `<rect width="1200" height="460" fill="url(#sky-milford)"/>` + P('0,250 90,150 170,210 260,110 340,190 430,90 520,200 600,140 700,60 790,170 880,120 960,190 1050,100 1130,170 1200,130 1200,332 0,332', '#6f8fb0') + P('415,108 430,90 447,110 437,104 425,112', '#f1f6fb') + P('680,85 700,60 722,88 708,80 694,90', '#f1f6fb') + P('1035,118 1050,100 1066,120 1054,114 1043,122', '#f1f6fb') + P('380,332 520,232 650,252 780,222 900,332', '#3c6a82') + P('0,170 60,140 150,200 240,332 0,332', '#2c5468') + P('1200,150 1110,160 1020,232 960,332 1200,332', '#2c5468') + `<path d="M1062 190 C 1056 250 1046 290 1040 332" stroke="#eef6fb" stroke-width="4" fill="none" opacity=".85"/>` + `<rect y="330" width="1200" height="130" fill="#23486a"/>` + [350, 372, 396].map(y => `<line x1="${300 + y % 7 * 30}" x2="${520 + y % 5 * 40}" y1="${y}" y2="${y}" stroke="#7aa3c4" stroke-width="2" opacity=".5"/>`).join('') + trees(-10, 330, 420, 70, '#173b3a') + trees(850, 1220, 425, 60, '#173b3a');
    }
    return `<svg viewBox="0 0 1200 460" preserveAspectRatio="${small ? 'xMidYMid slice' : 'xMidYMax slice'}" aria-hidden="true"><defs>${d}</defs>${b}</svg>`;
  }

  // Meal log penalties (change these to make it stricter or gentler)
  var PENALTY = {
    off: [5, 5, 5, 5],
    junk: [20, 20, 20, 10]
  }; // breakfast, lunch, dinner, snack
  var LOGS = [{
    v: 'on',
    t: '✓',
    a: 'Ate the plan'
  }, {
    v: 'off',
    t: '≈',
    a: 'Off plan'
  }, {
    v: 'junk',
    t: '✗',
    a: 'Junk or fast food'
  }];

  // [breakfast, lunch, dinner, snack] as recipe ids or plain text
  var MENU1 = [['oats-blue', 'l-mon', 'd-mon', 'Apple & almonds'], ['oats-blue', 'l-tue', 'd-tue', 'Carrots & hummus'], ['muffins', 'l-wed', 'd-wed', 'Orange & walnuts'], ['muffins', 'l-thu', 'd-thu', 'Pear & pumpkin seeds'], ['oats-apple', 'l-fri', 'd-fri', 'Berries & dairy-free yogurt'], ['oats-apple', 'l-sat', 'd-sat', 'Clementines & almonds'], ['muffins', 'l-sun', 'd-sun', 'Apple & nut butter']];
  var BASE_R = {
    'oats-blue': {
      g: 'Breakfasts',
      n: 'Blueberry overnight oats',
      m: '8 servings · Mon–Tue',
      i: ['400 g rolled oats', '800 ml fortified unsweetened soy milk', '80 g chia seeds', '400 g blueberries', 'Cinnamon; maple syrup optional'],
      p: 'Mix everything, divide among eight containers and refrigerate overnight. Serve cold or gently warmed. Kids may want smaller servings.'
    },
    'muffins': {
      g: 'Breakfasts',
      n: 'Spinach & pepper egg muffins',
      m: '12 muffins · Wed, Thu, Sun',
      i: ['12 eggs', '150 g chopped spinach', '2 diced bell peppers', 'Herbs, pepper, a little oil for greasing'],
      p: 'Whisk, portion into greased muffin tins and bake at 350°F (175°C) for 18–22 minutes, until set. Serve with wholegrain toast and fruit. Two per adult and one per child means a batch covers two breakfasts, so make a double batch (24) or add eggs and toast on Sunday. Keeps 3–4 days in the fridge, or freeze portions. On Sunday, serve with wholegrain toast.'
    },
    'oats-apple': {
      g: 'Breakfasts',
      n: 'Apple-cinnamon overnight oats',
      m: '8 servings · Fri–Sat',
      i: ['400 g rolled oats', '800 ml fortified unsweetened soy milk', '80 g chia seeds', '4 diced apples', '100 g chopped walnuts', 'Cinnamon'],
      p: 'Combine, portion and refrigerate overnight. Make Thursday evening so they stay fresh.'
    },
    'l-mon': {
      g: 'Lunches',
      n: 'Greek chicken & chickpea salad',
      m: 'Monday',
      i: ['350 g cooked chicken', '1 × 540 ml can chickpeas, drained', '1 cucumber', '250 g cherry tomatoes', 'Lettuce', '50 g olives', '1 lemon', '2 tbsp olive oil', 'Oregano', 'Wholegrain bread'],
      p: 'Chop and combine the chicken, chickpeas and vegetables. Whisk lemon, oil and oregano and dress just before serving. Bread on the side.'
    },
    'l-tue': {
      g: 'Lunches',
      n: 'Tuna & white bean pita',
      m: 'Tuesday',
      i: ['2 cans light tuna (~240 g drained)', '1 × 540 ml can white beans, drained', 'Celery', 'Parsley', 'Lemon', '1 tbsp olive oil', '4 wholegrain pitas', 'Lettuce and tomato'],
      p: 'Mix tuna, beans, finely diced celery, parsley, lemon and oil. Fill pitas with the mix and vegetables.'
    },
    'l-wed': {
      g: 'Lunches',
      n: 'Tomato, cucumber & lentil grain bowls',
      m: 'Wednesday',
      i: ['200 g dry quinoa', '1 × 540 ml can lentils, drained', 'Cucumber', 'Tomato', 'Parsley', 'Lemon', 'Olive oil', 'Pumpkin seeds'],
      p: 'Cook quinoa (or use Sunday\'s prep batch) and cool promptly. Toss with lentils and chopped vegetables. Finish with lemon-oil dressing and seeds.'
    },
    'l-thu': {
      g: 'Lunches',
      n: 'Lemon chicken hummus wraps',
      m: 'Thursday',
      i: ['350 g cooked chicken', '160 g hummus', '4 wholegrain wraps', 'Cucumber', 'Grated carrot', 'Greens', 'Lemon and herbs'],
      p: 'Spread hummus over the wraps, add chicken and vegetables, season with lemon and herbs, then roll.'
    },
    'l-fri': {
      g: 'Lunches',
      n: 'Mediterranean pasta salad with white beans',
      m: 'Friday',
      i: ['250 g dry wholegrain pasta', '1 × 540 ml can white beans, drained', '250 g tomatoes', 'Spinach', '50 g olives', 'Lemon', 'Olive oil'],
      p: 'Cook pasta, drain and cool. Toss with everything else and dress lightly.'
    },
    'l-sat': {
      g: 'Lunches',
      n: 'Falafel & hummus pita pockets',
      m: 'Saturday',
      i: ['12 small prepared falafels', '4 wholegrain pitas', '160 g hummus', 'Tomato', 'Cucumber', 'Lettuce'],
      p: 'Warm falafel per the package. Fill pitas with hummus, falafel and vegetables. Check the falafel label for dairy.'
    },
    'l-sun': {
      g: 'Lunches',
      n: 'Mediterranean mezze & grain bowls',
      m: 'Sunday',
      i: ['200 g dry quinoa (or the frozen prep batch)', '1 × 540 ml can chickpeas, drained', '200 g hummus', 'Roasted peppers', 'Cucumber', 'Tomatoes', 'Olives', 'Leftover veg or pita, optional'],
      p: 'Cook or thaw the quinoa. Arrange with chickpeas, hummus and vegetables. Serve parts separately for the kids if they prefer.'
    },
    'd-mon': {
      g: 'Dinners',
      n: 'Lemon-oregano roast chicken, potatoes & green beans',
      m: 'Monday · 45–55 min',
      i: ['1.2 kg bone-in chicken thighs', '900 g potatoes', '600 g green beans', '2 lemons', '4 garlic cloves', 'Oregano', '3 tbsp olive oil', 'Tomato-cucumber salad'],
      p: 'Heat oven to 425°F (220°C). Toss chicken and potato wedges with oil, lemon, garlic and oregano. Roast until the chicken reads 165°F (74°C); add the beans near the end so they stay tender-crisp. Serve with the salad.'
    },
    'd-tue': {
      g: 'Dinners',
      n: 'Salmon quinoa bowls with roasted broccoli',
      m: 'Tuesday · ~30 min',
      i: ['650 g salmon', '250 g dry quinoa', '600 g broccoli', 'Lemon', 'Garlic', 'Parsley', 'Olive oil'],
      p: 'Cook quinoa. Roast broccoli at 425°F (220°C) for 20–25 minutes, adding the salmon for the last 10–15 minutes, to 145°F (63°C). Assemble with lemon and parsley.'
    },
    'd-wed': {
      g: 'Dinners',
      n: 'Smoky chickpea & spinach stew with sourdough',
      m: 'Wednesday · ~30 min',
      i: ['1 onion', '4 garlic cloves', '2 tbsp olive oil', '2 × 540 ml cans chickpeas, drained', '1 × 796 ml can crushed tomatoes', '200 g spinach', '2 tsp smoked paprika', '250 ml vegetable broth', 'Wholegrain sourdough'],
      p: 'Sauté onion and garlic in oil. Add chickpeas, tomatoes, paprika and broth; simmer 20 minutes. Stir in spinach until wilted. Serve with bread.'
    },
    'd-thu': {
      g: 'Dinners',
      n: 'Turkey kofta, couscous & cucumber salad',
      m: 'Thursday · ~35 min',
      i: ['700 g ground turkey', 'Grated onion, garlic', 'Cumin, paprika, parsley', '250 g dry wholewheat couscous', 'Cucumber and tomato', 'Unsweetened dairy-free yogurt'],
      p: 'Mix turkey with the aromatics and spices; form 12 koftas. Bake at 425°F (220°C) for 15–20 minutes, to 165°F (74°C). Make couscous per the package. Serve with salad and a lemon-herb dairy-free yogurt sauce.'
    },
    'd-fri': {
      g: 'Dinners',
      n: 'Wholegrain pasta puttanesca & green salad',
      m: 'Friday · ~25 min',
      i: ['400 g wholegrain spaghetti', '1 × 796 ml can crushed tomatoes', '4 garlic cloves', '100 g olives', '40 g capers', 'Olive oil, parsley', 'Anchovies and chilli flakes, optional', 'Mixed green salad'],
      p: 'Cook pasta. Sauté garlic in oil, add tomatoes, olives and capers, and simmer. Toss with pasta and parsley. Keep the chilli on the side for the kids.'
    },
    'd-sat': {
      g: 'Dinners',
      n: 'Chicken souvlaki, pita & Greek-style salad',
      m: 'Saturday · ~35 min + marinating',
      i: ['800 g boneless chicken', 'Lemon', '3 tbsp olive oil', 'Oregano, garlic', '4 wholegrain pitas', '200 g hummus', 'Cucumber and tomato', 'Dairy-free tzatziki'],
      p: 'Marinate diced chicken in lemon, oil, oregano and garlic. Skewer or spread on a tray and cook at 425°F (220°C) to 165°F (74°C). Serve with pitas, hummus, salad and tzatziki.'
    },
    'b-granola': {
      g: 'Breakfasts',
      n: 'Granola, yoghurt & berries',
      m: 'Lachlan · 2 min',
      i: ['Yoghurt (lactose-free or dairy-free) — about 1 kg for 5 breakfasts', 'Lower-sugar granola — 1 bag', 'Berries — about 500 g, fresh or frozen'],
      p: 'Per bowl: about 200 g yoghurt, a small handful (40 g) of granola and a handful of berries. Frozen berries thawed overnight in the fridge work well.'
    },
    'b-pbtoast': {
      g: 'Breakfasts',
      n: 'Peanut butter on sourdough',
      m: '5 min',
      i: ['Sourdough loaf', 'Natural peanut butter', 'Banana (optional)'],
      p: 'Toast two slices of sourdough, spread each with about 1 tbsp peanut butter, and top with sliced banana if you like.'
    },
    'd-tacos': {
      g: 'Dinners',
      n: 'Taco night: kids’ tacos & adult taco bowls',
      m: '~30 min · 4 family portions',
      i: ['500 g lean ground beef or turkey', 'Taco seasoning, or 1 tsp each cumin, paprika, garlic powder and oregano', '150 g dry quinoa (adult bowls)', '6–8 small wholegrain tortillas or taco shells (kids)', 'Lettuce or shredded cabbage', '250 g cherry tomatoes', '1 cucumber', '1 red pepper', '1 small can corn', '1 avocado', 'Lactose-free cheese and salsa for the kids (optional)', 'Chimichurri: 1 bunch parsley, 2 garlic cloves, 3 tbsp olive oil, 1 tbsp red wine vinegar, oregano, chilli flakes optional'],
      p: 'Cook the quinoa. Brown the mince with the seasoning and a splash of water. Finely chop the parsley and garlic and stir with the oil, vinegar, oregano and a pinch of salt for the chimichurri. Chop the raw veg. Kids build tacos; adults make bowls of quinoa, raw veg and mince with chimichurri on top. Leftovers make a good lunch the next day.'
    },
    'd-pizza': {
      g: 'Dinners',
      n: 'Family pizza night',
      m: '~30 min · everyone builds their own',
      i: ['2 large wholegrain pizza bases or 4 wholegrain naan', '200 ml pizza sauce or passata', '200 g lactose-free mozzarella (or dairy-free)', 'Toppings: peppers, mushrooms, spinach, olives, cherry tomatoes', 'Cooked chicken or ham (optional)', 'Bag of salad for the side'],
      p: 'Heat the oven to 450°F (230°C). Everyone spreads sauce, adds cheese and toppings to their own pizza or naan. Bake 10–12 minutes until bubbling. Serve with salad, and aim for half a plate of veg-topped pizza plus salad.'
    },
    'd-burgers': {
      g: 'Dinners',
      n: 'Burger night with sweet potato wedges',
      m: '~35 min · 4 family portions',
      i: ['500 g lean ground beef (or turkey)', '4 wholegrain buns', 'Lettuce, tomato, red onion, pickles', '600 g sweet potatoes', '1 tbsp olive oil, paprika', 'Bag of salad or coleslaw mix', 'Ketchup and mustard'],
      p: 'Cut the sweet potatoes into wedges, toss with oil and paprika and roast at 425°F (220°C) for 25–30 minutes. Shape the mince into 4 patties (smaller for the kids) and season. Grill or pan-fry 4–5 minutes a side until 160°F (71°C) inside for beef, or 165°F (74°C) for turkey. Build burgers with plenty of salad.'
    },
    'b-parfait': {
      g: 'Breakfasts',
      alt: 1,
      n: 'Berry yogurt parfait',
      m: 'Swap option · 2 adults · 5 min',
      i: ['400 g unsweetened dairy-free yogurt', '200 g mixed berries', '60 g rolled oats, lightly toasted', '30 g walnuts or pumpkin seeds', 'Cinnamon; drizzle of maple syrup optional'],
      p: 'Layer yogurt, berries and oats in two bowls or jars and finish with nuts and cinnamon. Toast the oats in a dry pan for 3–4 minutes if you like crunch.'
    },
    'b-toast': {
      g: 'Breakfasts',
      alt: 1,
      n: 'Egg & tomato wholegrain toast',
      m: 'Swap option · 2 adults · 10 min',
      i: ['4 eggs', '4 slices wholegrain bread', '2 tomatoes, sliced', 'Handful of spinach', '1 tsp olive oil, pepper, oregano'],
      p: 'Scramble or poach the eggs in a little oil, wilting the spinach in the pan. Pile onto toast with sliced tomato, pepper and oregano.'
    },
    'b-shak': {
      g: 'Breakfasts',
      alt: 1,
      n: 'Quick shakshuka',
      m: 'Swap option · 2 adults · 25 min',
      i: ['1 tbsp olive oil', '1 onion, 1 bell pepper, 2 garlic cloves', '400 g crushed tomatoes', '1 tsp cumin, 1 tsp smoked paprika', '4 eggs', 'Parsley; wholegrain bread'],
      p: 'Soften the onion, pepper and garlic in oil, add spices and tomatoes and simmer 8–10 minutes. Make four wells, crack in the eggs, cover and cook until set to your liking. Serve with bread.'
    },
    'l-soup': {
      g: 'Lunches',
      alt: 1,
      n: 'Lentil & vegetable soup',
      m: 'Swap option · 4 bowls · 35 min, freezes well',
      i: ['1 tbsp olive oil', '1 onion, 2 carrots, 2 celery stalks', '2 garlic cloves', '200 g dry red lentils', '1 × 796 ml can diced tomatoes', '1 L vegetable broth', '1 tsp cumin; lemon; spinach'],
      p: 'Soften the veg and garlic in oil. Add lentils, tomatoes, broth and cumin; simmer 20–25 minutes until the lentils are soft. Stir in spinach and a squeeze of lemon.'
    },
    'l-eggwrap': {
      g: 'Lunches',
      alt: 1,
      n: 'Egg, hummus & veggie wrap',
      m: 'Swap option · 2 adults · 10 min',
      i: ['4 hard-boiled eggs', '2 wholegrain wraps', '80 g hummus', 'Grated carrot, cucumber, greens', 'Lemon, pepper'],
      p: 'Spread hummus on the wraps, add sliced egg and the vegetables, season with lemon and pepper, then roll.'
    },
    'l-chickbowl': {
      g: 'Lunches',
      alt: 1,
      n: 'Chicken, quinoa & roasted veg bowl',
      m: 'Swap option · 2 adults · uses leftovers',
      i: ['250 g cooked chicken', '150 g cooked quinoa (from prep)', 'Leftover roasted vegetables or roasted peppers', 'Greens', 'Lemon-olive oil dressing'],
      p: 'Pile quinoa, chicken, vegetables and greens into bowls and dress just before eating.'
    },
    'd-shrimp': {
      g: 'Dinners',
      alt: 1,
      n: 'Garlic shrimp & white bean skillet',
      m: 'Swap option · 2 adults · 20 min',
      i: ['350 g raw shrimp, peeled', '1 × 540 ml can white beans, drained', '250 g cherry tomatoes', '2 big handfuls spinach', '3 garlic cloves, 1 lemon', '1 tbsp olive oil, parsley, chilli optional', 'Wholegrain bread'],
      p: 'Cook garlic and tomatoes in oil until the tomatoes burst. Add beans, then shrimp; cook 3–4 minutes until pink and opaque. Stir in spinach, lemon and parsley.'
    },
    'd-chicktray': {
      g: 'Dinners',
      alt: 1,
      n: 'Lemon-herb chicken tray bake',
      m: 'Swap option · 2 adults · 35 min · no fish',
      i: ['400 g boneless chicken thighs', '400 g potatoes or sweet potato', '1 zucchini, 1 bell pepper, 1 red onion', '1 lemon, 2 garlic cloves', '1 tbsp olive oil, oregano, paprika'],
      p: 'Heat oven to 425°F (220°C). Toss everything with oil, lemon, garlic and spices on a tray. Roast 30–35 minutes until the chicken reaches 165°F (74°C).'
    },
    'd-lentilbol': {
      g: 'Dinners',
      alt: 1,
      n: 'Lentil bolognese with wholegrain pasta',
      m: 'Swap option · 4 portions · 30 min · meat-free',
      i: ['1 tbsp olive oil', '1 onion, 1 carrot, 1 celery stalk, 2 garlic cloves', '1 × 540 ml can lentils, drained', '1 × 796 ml can crushed tomatoes', '1 tsp oregano', '300 g wholegrain spaghetti', 'Green salad'],
      p: 'Soften the chopped veg and garlic in oil. Add lentils, tomatoes and oregano; simmer 15 minutes. Toss with cooked pasta.'
    },
    'd-sun': {
      g: 'Dinners',
      n: 'Baked cod with tomato-olive sauce & roasted vegetables',
      m: 'Sunday · 35–40 min',
      i: ['650 g cod', '700 g potatoes', '2 zucchini', '2 bell peppers', '400 g crushed tomatoes', '60 g olives', 'Garlic, lemon, olive oil'],
      p: 'Roast potatoes and vegetables at 425°F (220°C). Bake the cod in the tomato-olive sauce for 12–18 minutes, to 145°F (63°C). Serve together.'
    }
  };
  var SNACKS = ['Apple & almonds', 'Carrots & hummus', 'Orange & walnuts', 'Pear & pumpkin seeds', 'Berries & dairy-free yogurt', 'Clementines & almonds', 'Apple & nut butter', 'Veg sticks & hummus', 'Banana & nut butter', 'Handful of almonds & a clementine', 'Roasted chickpeas', 'Cucumber, tomato & olives'];
  var SLOTS = ['Breakfast', 'Lunch', 'Dinner', 'Snack'],
    SLOTGROUP = ['Breakfasts', 'Lunches', 'Dinners'];
  var GROC1 = {
    'Produce': ['Potatoes — 1.6 kg', 'Green beans — 600 g', 'Broccoli — 600 g', 'Baby spinach — 500 g', 'Lettuce / salad greens — 600 g', 'Cucumbers — 7 medium', 'Cherry and regular tomatoes — 2.5 kg', 'Bell peppers — 6', 'Zucchini — 2', 'Carrots — 1 kg', 'Celery — 1 bunch', 'Onions — 4', 'Garlic — 3 bulbs', 'Lemons — 12', 'Fresh parsley — 3 bunches', 'Blueberries / mixed berries — 700 g', 'Apples — 12', 'Oranges / clementines — 8–10', 'Pears — 4'],
    'Meat, fish & eggs': ['Bone-in chicken thighs — 1.2 kg', 'Boneless chicken — 1.8 kg raw', 'Salmon — 650 g', 'Cod — 650 g', 'Ground turkey — 700 g', 'Canned light tuna — 2 cans', 'Eggs — 24', 'Prepared falafel — 12 small'],
    'Grains & bread': ['Rolled oats — 800 g', 'Quinoa, dry — 650 g', 'Wholegrain pasta — 650 g', 'Wholewheat couscous — 250 g', 'Wholegrain pitas — 12', 'Wholegrain wraps — 4', 'Wholegrain sourdough / bread — 2 loaves'],
    'Cans & condiments': ['Chickpeas — 4 × 540 ml', 'White beans — 2 × 540 ml', 'Lentils — 1 × 540 ml', 'Crushed tomatoes — 2 × 796 ml + 400 g', 'Hummus — 750–900 g', 'Pitted olives — 350 g', 'Capers — 1 small jar', 'Vegetable broth — 500 ml', 'Olive oil — 500 ml, if needed'],
    'Dairy-free, nuts & seeds': ['Fortified unsweetened soy milk — 2 L', 'Unsweetened dairy-free yogurt — 750 g', 'Chia seeds — 160 g', 'Walnuts — 200 g', 'Almonds — 250 g', 'Pumpkin seeds — 150 g', 'Natural nut butter — 1 jar'],
    'Herbs & seasonings': ['Dried oregano', 'Smoked paprika', 'Ground cumin', 'Cinnamon', 'Salt and black pepper', 'Maple syrup (optional)', 'Chilli flakes (optional)', 'Anchovies (optional)']
  };
  var PREP1 = [{
    t: 'Sunday, Nov 29 · Main prep',
    m: 'About 75–100 minutes with tasks overlapping',
    s: ['Wash and dry lettuce, spinach and other veg; store separately', 'Make eight blueberry overnight-oat portions for Mon and Tue', 'Bake 24 egg muffins to cover all three egg-muffin mornings; freeze the later ones', 'Cook 400 g dry quinoa for Wed and Sun lunches; refrigerate Wednesday\'s, freeze Sunday\'s', 'Cook the chicken for Monday\'s lunch; cook Thursday\'s later or freeze it promptly', 'Mix lemon-olive oil dressing; portion nuts and seeds for snacks', 'Freeze fish and any meat not used in the next 1–2 days; thaw in the fridge']
  }, {
    t: 'Thursday, Dec 3 · Mini prep',
    m: 'About 20 minutes',
    s: ['Make eight apple-cinnamon overnight-oat portions for Fri and Sat', 'Move Sunday\'s egg muffins to the fridge to thaw', 'Check produce and refresh delicate salad greens', 'Plan Sunday\'s cod thaw']
  }];

  /* ---------- state + sync ---------- */
  // Two kinds of Firestore doc in the "levelup" collection:
  //   levelup/setup   = recipe library + planned weeks (shared)
  //   levelup/<week>  = that week's ticks, swaps, logs and review
  var S = {},
    SETUP = {},
    fs = null,
    authed = false,
    docRef = null,
    setupRef = null,
    unsubWeek = null,
    pending = {};
  var lsGet = (k, d) => {
    try {
      var v = JSON.parse(localStorage.getItem(k));
      return v && typeof v === 'object' ? v : d;
    } catch (e) {
      return d;
    }
  };
  var lsSet = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  };
  var LSK = () => 'levelup_' + WEEK;
  SETUP = lsGet('levelup_setup', {});
  var pendingSetup = lsGet('levelup_setup_pending', {});
  var get = p => p.split('.').reduce((o, k) => o && o[k] !== undefined ? o[k] : undefined, S);
  function nest(p, v) {
    var o = {};
    var c = o;
    var ks = p.split('.');
    ks.slice(0, -1).forEach(k => {
      c = c[k] = {};
    });
    c[ks[ks.length - 1]] = v;
    return o;
  }
  function setIn(obj, p, v) {
    var c = obj;
    var ks = p.split('.');
    ks.slice(0, -1).forEach(k => {
      if (typeof c[k] !== 'object' || !c[k]) c[k] = {};
      c = c[k];
    });
    c[ks[ks.length - 1]] = v;
  }
  function setLocal(p, v) {
    setIn(S, p, v);
  }
  function cache() {
    lsSet(LSK(), S);
  }
  function loadWeekLocal() {
    S = lsGet(LSK(), {});
    pending = lsGet(LSK() + '_pending', {});
  }
  function savePending() {
    lsSet(LSK() + '_pending', pending);
  }
  function write(p, v) {
    if (docRef) docRef.set(nest(p, v), {
      merge: true
    }).catch(err => offline(err));else {
      pending = deepMerge(pending, nest(p, v));
      savePending();
    }
  }
  var xpWatch = null;
  function put(p, v) {
    xpWatch = xpWatch || Object.fromEntries(FAMILY.map(q => [q.id, totalXP(q.id)]));
    setLocal(p, v);
    cache();
    renderAll();
    write(p, v);
    xpGain();
  }
  function xpGain() {
    if (!xpWatch) return;
    var g = FAMILY.map(q => [q, totalXP(q.id) - xpWatch[q.id]]).filter(([, n]) => n > 0);
    xpWatch = null;
    if (g.length) toast(g.map(([q, n]) => `+${n} XP for ${q.name}! ${kmFor(totalXP(q.id)).toFixed(1)} km along the trail`).join(' · '));
  }
  function putSetup(p, v) {
    setIn(SETUP, p, v);
    lsSet('levelup_setup', SETUP);
    if (setupRef) setupRef.set(nest(p, v), {
      merge: true
    }).catch(err => offline(err));else {
      pendingSetup = deepMerge(pendingSetup, nest(p, v));
      lsSet('levelup_setup_pending', pendingSetup);
    }
    setupChanged();
  }
  var chip = document.getElementById('sync');
  function online() {
    chip.textContent = 'Synced';
    chip.className = 'chip ok';
  }
  function offline(err) {
    docRef = null;
    setupRef = null;
    chip.className = 'chip';
    chip.textContent = 'Saved on this phone only';
    chip.title = err ? String(err.message || err) : '';
  }
  function openWeekDoc() {
    if (!fs || !authed) return;
    if (unsubWeek) {
      unsubWeek();
      unsubWeek = null;
    }
    docRef = null;
    var id = WEEK,
      ref = fs.collection('levelup').doc(id);
    var first = true;
    unsubWeek = ref.onSnapshot(snap => {
      if (WEEK !== id) return;
      var remote = snap.exists ? snap.data() : {};
      if (first) {
        first = false;
        docRef = ref;
        // push only what was changed on this phone while sync was down
        if (Object.keys(pending).length) {
          ref.set(pending, {
            merge: true
          }).catch(offline);
          S = deepMerge(remote, pending);
          pending = {};
          savePending();
        } else S = remote;
      } else {
        S = remote;
      }
      cache();
      online();
      renderAll();
    }, err => offline(err));
  }
  function startSync() {
    if (!window.firebase) return offline('Firebase did not load');
    try {
      var app = firebase.initializeApp({
        apiKey: "AIzaSyD6LyVHnDRRjMdnojteGU7RFS9Zenq8nJM",
        authDomain: "any-given-sundae-league.firebaseapp.com",
        projectId: "any-given-sundae-league",
        appId: "1:253916851846:web:802a20e97e429bc3fc2b07"
      }, 'levelup');
      var auth = app.auth();
      fs = app.firestore();
      var timer = setTimeout(() => {
        if (!setupRef) offline('Timed out');
      }, 10000);
      auth.signInAnonymously().then(() => {
        authed = true;
        var ref = fs.collection('levelup').doc('setup');
        var first = true;
        ref.onSnapshot(snap => {
          clearTimeout(timer);
          var remote = snap.exists ? snap.data() : {};
          if (first) {
            first = false;
            setupRef = ref;
            if (Object.keys(pendingSetup).length) {
              ref.set(pendingSetup, {
                merge: true
              }).catch(offline);
              SETUP = deepMerge(remote, pendingSetup);
              pendingSetup = {};
              lsSet('levelup_setup_pending', {});
            } else SETUP = remote;
          } else SETUP = remote;
          lsSet('levelup_setup', SETUP);
          online();
          setupChanged();
        }, err => {
          clearTimeout(timer);
          offline(err);
        });
        openWeekDoc();
      }).catch(err => {
        clearTimeout(timer);
        offline(err);
      });
    } catch (e) {
      offline(e);
    }
  }
  function deepMerge(a, b) {
    var o = Object.assign({}, a);
    for (var k in b) o[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k]) ? deepMerge(a[k], b[k]) : b[k];
    return o;
  }

  /* ---------- weeks ---------- */
  var WEEK1 = {
    id: 'week1',
    name: 'Week 1 · The First Step',
    start: '2026-11-30',
    trail: 'milford',
    builtin: true
  };
  var pd = s => {
    var [y, m, d] = String(s).split('-').map(Number);
    return new Date(y, m - 1, d);
  };
  var iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  var addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  var monday = d => addDays(d, -((d.getDay() + 6) % 7));
  var lines = t => String(t || '').split('\n').map(x => x.trim()).filter(Boolean);
  function ownRecipes() {
    var o = {},
      r = SETUP.recipes || {};
    for (var k in r) if (r[k] && r[k].n && !r[k].hidden) o[k] = Object.assign({
      own: BASE_R[k] ? 0 : 1,
      edited: BASE_R[k] ? 1 : 0
    }, r[k]);
    return o;
  }
  var hiddenRecipes = () => Object.keys(SETUP.recipes || {}).filter(k => SETUP.recipes[k] && SETUP.recipes[k].hidden);
  var week1 = () => {
    var o = (SETUP.weeks || {}).week1;
    return o && o.start ? Object.assign({}, WEEK1, o, {
      id: 'week1',
      builtin: false,
      base1: true
    }) : WEEK1;
  };
  var allWeeks = () => [week1()].concat(Object.values(SETUP.weeks || {}).filter(w => w && w.start && w.id && w.id !== 'week1')).sort((a, b) => a.start < b.start ? -1 : 1);
  function currentWeekId() {
    var t = new Date(),
      ws = allWeeks();
    var cur = ws.find(w => t >= pd(w.start) && t < addDays(pd(w.start), 7));
    if (cur) return cur.id;
    var up = ws.find(w => pd(w.start) > t);
    return up ? up.id : ws[ws.length - 1].id;
  }
  var menuOf = w => w.builtin || w.base1 && !w.menu ? Object.fromEntries(DAYS.map((d, i) => [d, MENU1[i].slice()])) : w.menu || {};
  var pinned = false,
    lastApplied = '',
    WEEKOBJ = WEEK1,
    heroFor = '';
  function calcToday() {
    var n = new Date();
    var i = Math.floor((new Date(n.getFullYear(), n.getMonth(), n.getDate()) - START) / 864e5);
    return i >= 0 && i < 7 ? i : -1;
  }
  function buildGroceries(w) {
    var g = {},
      used = {};
    DAYS.forEach((d, i) => [0, 1, 2].forEach(k => {
      var v = MENU[i][k];
      if (R[v]) (used[v] = used[v] || []).push(fmt(dateOf(i), {
        weekday: 'short'
      }));
    }));
    Object.keys(used).forEach(id => {
      g[`${R[id].n} (${used[id].join(', ')})`] = R[id].i.slice();
    });
    var own = ownMeals();
    if (own.length) g['Our own meals (add what you need)'] = own;
    var sn = [...new Set(MENU.map(r => r[3]).filter(Boolean))];
    if (sn.length) g['Snacks'] = sn;
    if ((w.extras || []).length) g['Extras'] = w.extras.slice();
    return g;
  }
  function ownMeals() {
    var o = [];
    DAYS.forEach((d, i) => [0, 1, 2].forEach(k => {
      var v = MENU[i][k];
      if (v && !R[v] && !BASE_R[v] && !/^u[a-z0-9]+$/.test(v)) o.push(`${v} (${fmt(dateOf(i), {
        weekday: 'short'
      })} ${SLOTS[k].toLowerCase()})`);
    }));
    return o;
  }
  function applyWeek() {
    var w = allWeeks().find(x => x.id === WEEK) || WEEK1;
    WEEK = w.id;
    WEEKOBJ = w;
    START = pd(w.start);
    TRAIL = TRAILS[w.trail] || TRAILS.milford;
    R = Object.assign({}, BASE_R, ownRecipes());
    hiddenRecipes().forEach(k => {
      delete R[k];
    });
    if (w.builtin) {
      MENU = MENU1;
      GROCERIES = GROC1;
      PREP = PREP1;
    } else if (w.base1) {
      var m = w.menu || {};
      MENU = DAYS.map((d, i) => (Array.isArray(m[d]) ? m[d] : MENU1[i]).concat(['', '', '', '']).slice(0, 4).map(v => v || ''));
      var changed = {};
      DAYS.forEach((d, i) => [0, 1, 2].forEach(k => {
        var v = MENU[i][k];
        if (R[v] && v !== MENU1[i][k]) (changed[v] = changed[v] || []).push(fmt(dateOf(i), {
          weekday: 'short'
        }));
      }));
      var chg = {};
      Object.keys(changed).forEach(id => {
        chg[`${R[id].n} (${changed[id].join(', ')})`] = R[id].i.slice();
      });
      GROCERIES = Object.assign({}, GROC1, chg, ownMeals().length ? {
        'Our own meals (add what you need)': ownMeals()
      } : {}, (w.extras || []).length ? {
        'Extras': w.extras.slice()
      } : {});
      PREP = PREP1.concat((w.prep || []).length ? [{
        t: 'Our extra prep',
        m: 'Added when we edited Week 1',
        s: w.prep
      }] : []);
    } else {
      var _m = w.menu || {};
      MENU = DAYS.map(d => (Array.isArray(_m[d]) ? _m[d] : []).concat(['', '', '', '']).slice(0, 4).map(v => v || ''));
      GROCERIES = buildGroceries(w);
      PREP = (w.prep || []).length ? [{
        t: 'Prep list',
        m: 'From your week plan',
        s: w.prep
      }] : [];
    }
    todayIdx = calcToday();
    if (lastApplied !== w.id) {
      sel = todayIdx >= 0 ? todayIdx : 0;
      lastApplied = w.id;
    }
    var th = TRAIL.theme,
      root = document.documentElement.style;
    root.setProperty('--navy', th.deep);
    root.setProperty('--navy2', th.mid);
    var tc = document.querySelector('meta[name=theme-color]');
    if (tc) tc.setAttribute('content', th.deep);
    if (heroFor !== TRAIL.id) {
      heroFor = TRAIL.id;
      setHero();
    }
  }
  function setupChanged() {
    var was = WEEK;
    if (!pinned || !allWeeks().find(w => w.id === WEEK)) {
      WEEK = currentWeekId();
      pinned = false;
    }
    if (WEEK !== was) {
      loadWeekLocal();
      openWeekDoc();
    }
    applyWeek();
    renderAll();
  }
  function selectWeek(id) {
    if (id === WEEK) return;
    WEEK = id;
    pinned = id !== currentWeekId();
    loadWeekLocal();
    applyWeek();
    openWeekDoc();
    renderAll();
    window.scrollTo(0, 0);
  }

  /* ---------- swaps + dislikes ---------- */
  var choiceP = (pid, d, k) => `choice.${pid}.${d}.${k}`;
  var customP = (pid, d, k) => `custom.${pid}.${d}.${k}`;
  function eff(pid, i, k) {
    var c = get(choiceP(pid, DAYS[i], k));
    return c || MENU[i][k];
  }
  function label(pid, i, k) {
    var v = eff(pid, i, k);
    return v === 'custom' ? get(customP(pid, DAYS[i], k)) || 'Something else' : R[v] ? R[v].n : !v ? 'Not planned yet' : BASE_R[v] || /^u[a-z0-9]+$/.test(v) ? 'Removed recipe' : v;
  }
  function terms(pid) {
    return String(get(`prefs.${pid}.dislikes`) || '').toLowerCase().split(/[,\n;]+/).map(t => t.trim()).filter(t => t.length > 2);
  }
  function hits(pid, v, text) {
    var hay = (v === 'custom' ? text : R[v] ? R[v].n + ' ' + R[v].i.join(' ') : v).toLowerCase().replace(/olive oil/g, 'oil');
    return terms(pid).filter(t => hay.includes(t) || t.length > 4 && t.endsWith('s') && hay.includes(t.slice(0, -1)));
  }
  function options(k) {
    var list = k === 3 ? SNACKS.map(x => ({
      v: x,
      l: x
    })) : Object.keys(R).filter(id => R[id].g === SLOTGROUP[k]).map(id => ({
      v: id,
      l: R[id].n + (R[id].alt ? ' (swap option)' : '')
    }));
    return list.concat([{
      v: 'custom',
      l: 'Something else…'
    }]);
  }
  function cellHTML(i, k) {
    var vs = PEOPLE.map(p => eff(p.id, i, k)),
      same = vs[0] === vs[1] && vs[0] !== 'custom';
    var nm = p => {
      var v = eff(p.id, i, k);
      return R[v] ? `<a href="#recipes" data-recipe="${v}">${esc(R[v].n)}</a>` : esc(label(p.id, i, k));
    };
    var fl = PEOPLE.map(p => {
      var h = hits(p.id, eff(p.id, i, k), get(customP(p.id, DAYS[i], k)) || '');
      return h.length ? `<span class="flag">⚠ ${p.name}: ${esc(h.join(', '))}</span> ` : '';
    }).join('');
    var ed = `<button class="mini" data-medit="${i}.${k}">✏️ Change</button>`;
    if (same) return nm(PEOPLE[0]) + (vs[0] !== MENU[i][k] ? '<span class="alt">Swapped</span>' : '') + (fl ? '<br>' + fl : '') + ed;
    return PEOPLE.map(p => `<div><b>${p.name}:</b> ${nm(p)}</div>`).join('') + fl + ed;
  }

  /* ---------- XP ---------- */
  var logOf = (pid, d, k) => get(`log.${pid}.${d}.${k}`) || '';
  var onPlan = (pid, d) => [0, 1, 2].filter(k => logOf(pid, d, k) === 'on').length;
  // bottles = whichever is more: what you tapped, or what Fitbit says you logged
  var fitBottles = (pid, d) => {
    var f = get(`fit.${pid}.${d}`);
    return f && f.water ? Math.floor(f.water / (fitTh().bottle || 500) + 0.01) : 0;
  };
  var pwater = (pid, d) => Math.max(+get(`wbt.${pid}.${d}`) || 0, fitBottles(pid, d));
  var pwGoal = () => {
    var th = fitTh();
    return Math.max(1, Math.round(th.water * 1000 / (th.bottle || 500)));
  };
  var done = (pid, d, id) => id === 'meals' ? onPlan(pid, d) >= 2 : id === 'water' && pwater(pid, d) >= pwGoal() || !!get(`xp.${pid}.${d}.${id}`);
  var penalty = (pid, d) => [0, 1, 2, 3].reduce((t, k) => {
    var l = logOf(pid, d, k);
    return t - (PENALTY[l] ? PENALTY[l][k] : 0);
  }, 0);
  var clean = (pid, d) => [0, 1, 2, 3].every(k => !PENALTY[logOf(pid, d, k)]);
  var perfect = (pid, d) => MISSIONS.every(m => done(pid, d, m.id)) && clean(pid, d);
  function bonusParts(pid, d) {
    var f = get(`fit.${pid}.${d}`) || {};
    return {
      meals: [0, 1, 2, 3].filter(k => logOf(pid, d, k) === 'on').length * BONUS.meal,
      water: Math.min(pwater(pid, d), pwGoal()) * BONUS.bottle,
      steps: Math.min(BONUS.maxSteps, Math.floor((f.steps || 0) / 1000) * BONUS.kSteps)
    };
  }
  var bonusXP = (pid, d) => {
    var b = bonusParts(pid, d);
    return b.meals + b.water + b.steps;
  };
  var dayXP = (pid, d) => MISSIONS.reduce((t, m) => t + (done(pid, d, m.id) ? m.xp : 0), 0) + (perfect(pid, d) ? PERFECT_XP : 0) + bonusXP(pid, d) + penalty(pid, d);
  // trail progress: finishXP of points = the whole trail
  var kmFor = xp => Math.max(0, Math.min(TRAIL.km, xp / FINISH_XP * TRAIL.km));
  function finishedOn(pid) {
    var t = walksDone(pid) >= 5 ? BOSS_XP : 0;
    for (var i = 0; i < 7; i++) {
      t += anyDayXP(pid, DAYS[i]);
      if (t >= FINISH_XP) return i;
    }
    return -1;
  }
  var foodXP = pid => DAYS.reduce((t, d) => t + ['meals', 'plants', 'drinks'].reduce((s, id) => s + (done(pid, d, id) ? MISSIONS.find(m => m.id === id).xp : 0), 0) + penalty(pid, d), 0);
  var lost = pid => -DAYS.reduce((t, d) => t + penalty(pid, d), 0);
  var walksDone = pid => +get(`walks.${pid}`) || 0;
  var anyDayXP = (pid, d) => isKid(pid) ? kidDayXP(pid, d) : dayXP(pid, d);
  var totalXP = pid => DAYS.reduce((t, d) => t + anyDayXP(pid, d), 0) + (walksDone(pid) >= 5 ? BOSS_XP : 0);
  var level = xp => xp >= 1000 ? 'Level 5' : xp >= 750 ? 'Level 4' : xp >= 450 ? 'Level 3' : xp >= 175 ? 'Level 2' : 'Level 1';

  /* ---------- view ---------- */
  var $ = id => document.getElementById(id);
  var esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
  })[c]);
  var dateOf = i => new Date(START.getFullYear(), START.getMonth(), START.getDate() + i);
  var fmt = (d, o) => d.toLocaleDateString('en-CA', o);
  function renderTrail() {
    $('trailName').textContent = TRAIL.name;
    $('trailSub').textContent = `${TRAIL.where} · ${TRAIL.km} km · ${FINISH_XP} XP reaches the end. More points, faster arrival.`;
    $('where').innerHTML = FAMILY.map(p => {
      var x = totalXP(p.id),
        km = kmFor(x),
        f = finishedOn(p.id);
      var passed = TRAIL.stops.filter(s => s.km <= km + 1e-9).pop(),
        next = TRAIL.stops.find(s => s.km > km + 1e-9);
      return `<div><b style="color:${p.c}">●</b> <b>${p.name}</b> · ${km.toFixed(1)} km<br>${f >= 0 ? `Reached ${TRAIL.stops[TRAIL.stops.length - 1].n} on ${DAYNAMES[f]}! 🎉` : `At ${esc(passed.n)}. Next: ${esc(next.n)} in ${(next.km - km).toFixed(1)} km (${Math.ceil((next.km - km) / TRAIL.km * FINISH_XP)} XP)`}</div>`;
    }).join('');
    drawTrail();
  }
  function drawTrail() {
    var svg = $('trailSvg'),
      W = svg.clientWidth,
      H = svg.clientHeight;
    if (!W) return;
    var narrow = W < 520,
      pl = 14,
      pr = 14,
      top = 34,
      base = H - (narrow ? 50 : 56);
    var els = TRAIL.stops.map(s => s.el),
      hiE = Math.max(...els),
      loE = Math.max(0, Math.min(...els) - (hiE - Math.min(...els)) * 0.25),
      peak = TRAIL.stops.find(s => s.el === hiE);
    var X = km => pl + km / TRAIL.km * (W - pl - pr),
      Y = el => base - (el - loE) / ((hiE - loE) * 1.08 || 1) * (base - top);
    var pts = TRAIL.stops.map(s => [X(s.km), Y(s.el)]);
    var line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    var elAt = km => {
      var st = TRAIL.stops;
      for (var i = 1; i < st.length; i++) if (km <= st[i].km) {
        var a = st[i - 1],
          b = st[i],
          t = (km - a.km) / (b.km - a.km);
        return a.el + t * (b.el - a.el);
      }
      return 0;
    };
    var out = `<defs><linearGradient id="mtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${TRAIL.theme.mtn}"/><stop offset="1" stop-color="${TRAIL.theme.deep}"/></linearGradient></defs>`;
    out += `<path d="${line} L${X(TRAIL.km)} ${base} L${X(0)} ${base} Z" fill="url(#mtn)" opacity=".9"/>`;
    if (TRAIL.snow) {
      var sp = TRAIL.km * 0.034,
        dr = (hiE - loE) * 0.3;
      out += `<path d="M${X(peak.km - sp)} ${Y(hiE - dr)} L${X(peak.km)} ${Y(hiE)} L${X(peak.km + sp)} ${Y(hiE - dr * 0.85)} Z" fill="#fff" opacity=".85"/>`;
    }
    out += `<path d="${line}" fill="none" stroke="#cfe0f5" stroke-width="2" stroke-dasharray="5 5"/>`;
    out += `<line x1="${pl}" x2="${W - pr}" y1="${base}" y2="${base}" stroke="rgba(255,255,255,.25)"/>`;
    TRAIL.stops.forEach((s, i) => {
      var x = X(s.km),
        y = Y(s.el),
        key = !!s.s;
      out += `<circle cx="${x}" cy="${y}" r="${key ? 4.5 : 3}" fill="${key ? '#f4d35e' : '#cfe0f5'}"/>`;
      if (key || !narrow) {
        var lab = narrow ? s.s : s.n,
          row = narrow ? TRAIL.stops.filter(t => t.s).indexOf(s) % 2 : i % 3,
          anc = i === 0 ? 'start' : i === TRAIL.stops.length - 1 ? 'end' : 'middle';
        out += `<line x1="${x}" x2="${x}" y1="${base}" y2="${base + 5 + row * 14}" stroke="rgba(255,255,255,.3)"/><text x="${x}" y="${base + 16 + row * 14}" fill="${key ? '#fff' : '#cfe0f5'}" font-size="${narrow ? 11 : 12}" text-anchor="${anc}" font-weight="${key ? 'bold' : 'normal'}">${esc(lab)}</text>`;
      }
    });
    out += `<text x="${X(peak.km)}" y="${Y(hiE) - 8}" fill="#fff" font-size="11" text-anchor="middle">${hiE.toLocaleString('en-CA')} m</text>`;
    var pos = FAMILY.map(p => {
      var km = kmFor(totalXP(p.id));
      return {
        p,
        x: X(km),
        y: Y(elAt(km))
      };
    });
    // stack markers that would overlap
    var placed = [];
    pos.slice().sort((a, b) => a.x - b.x).forEach(o => {
      var n = placed.filter(q => Math.abs(q.x - o.x) < 24).length;
      o.lift = 14 + n * 24;
      placed.push(o);
    });
    pos.slice().reverse().forEach(o => {
      var cy = o.y - o.lift;
      out += `<line x1="${o.x}" x2="${o.x}" y1="${o.y}" y2="${cy + 11}" stroke="${o.p.c}" stroke-width="2"/><circle cx="${o.x}" cy="${cy}" r="11" fill="${o.p.c}" stroke="#1d3557" stroke-width="2"/><text x="${o.x}" y="${cy + 4}" font-size="12" font-weight="bold" text-anchor="middle" fill="#14213d">${o.p.name[0]}</text>`;
    });
    svg.innerHTML = out;
  }
  if (window.ResizeObserver) {
    var trailRO = new ResizeObserver(drawTrail);
    trailRO.observe($('trailSvg'));
  } else {
    window.addEventListener('resize', drawTrail);
    window.addEventListener('orientationchange', () => setTimeout(drawTrail, 300));
  }
  // what each daily icon needs, with progress where we know it
  function gemReq(pid, d, id) {
    var th = fitTh(),
      f = get(`fit.${pid}.${d}`) || {},
      n = x => Math.round(x).toLocaleString('en-CA');
    if (id === 'meals') return `2 meals ✓ below · ${onPlan(pid, d)}/2`;
    if (id === 'plants') return '5 fruit &amp; veg · tap when done';
    if (id === 'drinks') return 'No pop or energy drinks';
    if (id === 'walk') return `${n(th.steps)} steps or ${th.azm} zone min${f.steps != null ? ` · now ${n(f.steps)}` : ''}`;
    if (id === 'water') return `${pwGoal()} bottles (${th.water} L) · ${pwater(pid, d)}/${pwGoal()}`;
    if (id === 'sleep') return `${th.sleep}h asleep${f.sleep != null ? ` · got ${Math.floor(f.sleep / 60)}h ${String(f.sleep % 60).padStart(2, '0')}m` : ''}`;
    if (id === 'checkin') return 'Tap once you’ve checked in';
    return '';
  }
  function renderPlayers() {
    renderTrail();
    $('players').innerHTML = PEOPLE.map(p => {
      var x = totalXP(p.id);
      return `<div class="pl"><span class="lv">${level(x)}</span><b>${p.name}</b>
    <div class="bar"><i style="width:${Math.max(0, Math.min(100, x / MAX_XP * 100))}%"></i></div><small>${x} / ${MAX_XP} XP this week${lost(p.id) ? ` · <span style="color:#ffb4a2">−${lost(p.id)} from off-plan food</span>` : ''}</small></div>`;
    }).join('');
  }
  function renderToday() {
    $('days').innerHTML = DAYS.map((d, i) => `<button data-day="${i}" class="${i === sel ? 'on' : ''} ${i === todayIdx ? 'today' : ''}">${fmt(dateOf(i), {
      weekday: 'short'
    })}<small>${fmt(dateOf(i), {
      month: 'short',
      day: 'numeric'
    })}</small><span class="st">${PEOPLE.map(p => perfect(p.id, d) ? '★' : '').join('')}</span></button>`).join('');
    $('dayTitle').textContent = `${DAYNAMES[sel]}, ${fmt(dateOf(sel), {
      month: 'long',
      day: 'numeric'
    })}` + (todayIdx < 0 && sel === 0 && new Date() < START ? ' · starts soon' : '');
    $('meals').innerHTML = SLOTS.map((lab, k) => {
      var vs = PEOPLE.map(p => eff(p.id, sel, k)),
        same = vs[0] === vs[1] && vs[0] !== 'custom';
      var body = same ? `<span>${esc(label(PEOPLE[0].id, sel, k))}</span>` : PEOPLE.map(p => `<span class="who"><b>${p.name}:</b> ${esc(label(p.id, sel, k))}</span>`).join('');
      var fl = PEOPLE.map(p => {
        var h = hits(p.id, eff(p.id, sel, k), get(customP(p.id, DAYS[sel], k)) || '');
        return h.length ? `<span class="flag">⚠ ${p.name}: ${esc(h.join(', '))}</span> ` : '';
      }).join('');
      return `<button class="meal c${k}" data-slot="${k}"><small>${lab}</small>${body}${fl}<u>Recipe / change</u></button>`;
    }).join('');
    var d = DAYS[sel];
    var a = document.activeElement;
    if (a && a.dataset && a.dataset.field && /^(lognote|kcal)/.test(a.dataset.field)) return; // don't redraw under someone typing
    $('missions').innerHTML = PEOPLE.map(p => {
      var x = dayXP(p.id, d);
      var meals = SLOTS.map((lab, k) => {
        var l = logOf(p.id, d, k),
          pen = PENALTY[l] ? PENALTY[l][k] : 0;
        return `<div class="lg"><div class="nm"><small>${lab}</small>${esc(label(p.id, sel, k))}${pen ? ` <span class="pen">−${pen}</span>` : ''}</div>
        <div class="seg" role="group" aria-label="${lab}">${LOGS.map(o => `<button data-log="log.${p.id}.${d}.${k}" data-v="${o.v}" class="${l === o.v ? 'on' : ''}" aria-pressed="${l === o.v}" aria-label="${o.a}" title="${o.a}">${o.t}</button>`).join('')}</div>
        ${l === 'off' || l === 'junk' ? `<div class="ni">${field(`lognote.${p.id}.${d}.${k}`, 'What did you have instead?')}</div>` : ''}</div>`;
      }).join('');
      var got = MISSIONS.filter(m => done(p.id, d, m.id)).length,
        pf = perfect(p.id, d);
      var gems = MISSIONS.map(m => {
        var on = done(p.id, d, m.id),
          auto = m.id === 'meals',
          rq = gemReq(p.id, d, m.id);
        return `<button class="gem ${on ? 'on' : ''} ${auto ? 'auto' : ''}" style="--gc:${ICONS[m.id].c}" ${auto ? 'aria-disabled="true"' : `data-path="xp.${p.id}.${d}.${m.id}"`} aria-pressed="${on}" title="${esc(m.name + ': ' + m.hint)}"><i>${svgI(m.id)}</i><b>${m.name.replace('Mediterranean meals', 'Med meals').replace('Sleep opportunity', 'Sleep').replace('Walk or recovery', 'Walk').replace('Daily check-in', 'Check-in').replace('Smart drinks', 'Smart drink')}</b><small>+${m.xp}</small><em class="rq">${rq}</em></button>`;
      }).join('') + `<div class="gem crown ${pf ? 'on' : ''}" style="--gc:#14213d"><i>${svgI('crown')}</i><b>Perfect</b><small>+${PERFECT_XP}</small><em class="rq">All 7, no ≈ or ✗ meals</em></div>`;
      var bp = bonusParts(p.id, d);
      return `<div class="card"><h3>${p.name} <em class="${x < 0 ? 'neg' : ''}">${x} / ${DAY_MAX} XP</em></h3>
      <p class="key bonus">Points for each step: meals ✓ <b>+${bp.meals}</b> · water bottles <b>+${bp.water}</b> · steps <b>+${bp.steps}</b> <span>(+5 a meal, +2 a bottle, +1 per 1,000 steps)</span></p>
      <p class="sub2">Collect them all · ${got} of ${MISSIONS.length}</p><div class="gems">${gems}</div>
      ${pf ? `<div class="perfect">Perfect day! +${PERFECT_XP} bonus XP</div>` : got === MISSIONS.length && !clean(p.id, d) ? `<p class="key">All icons collected, but an off-plan meal blocks the perfect-day bonus.</p>` : `<p class="key">Walk, Sleep and Hydration tick themselves from Fitbit and your water bottles. Tap the others as you do them.</p>`}
      <div class="kwater pw"><p class="sub2" style="margin:0 0 4px">Water · ${pwater(p.id, d)} of ${pwGoal()} bottles (${fitTh().bottle || 500} ml)${pwater(p.id, d) >= pwGoal() ? ' 💧 Done!' : ''}</p>
        <div class="bottles">${Array.from({
        length: Math.min(12, Math.max(pwGoal() + 2, pwater(p.id, d) + 1, 6))
      }, (_, i) => `<button class="bt ${i < pwater(p.id, d) ? 'on' : ''}" data-pw="${p.id}.${d}.${i + 1}" aria-label="${i + 1} bottle${i ? 's' : ''}">${BOTTLE(i < pwater(p.id, d))}</button>`).join('')}</div>
        ${get(`fit.${p.id}.${d}`) && get(`fit.${p.id}.${d}`).water != null ? `<p class="key" style="margin:4px 0 0">Fitbit logged ${(get(`fit.${p.id}.${d}`).water / 1000).toFixed(1)} L</p>` : ''}</div>
      <p class="sub2">What I ate</p><p class="key">✓ ate the plan (or my swap) · ≈ off plan −5 · ✗ junk or fast food −20 (snack −10)</p>${meals}
      ${fitLine(p.id, d)}
      <div class="kcal">${field(`kcal.${p.id}.${d}`, 'Calories today (optional)', 'number')}${get(`kcalsrc.${p.id}.${d}`) === 'health' ? '<span class="src">From Apple Health</span>' : get(`kcalsrc.${p.id}.${d}`) === 'fitbit' ? '<span class="src">From Fitbit</span>' : ''}</div>
    </div>`;
    }).join('');
    $('walks').innerHTML = PEOPLE.map(p => {
      var n = walksDone(p.id);
      return `<div class="walks"><b>${p.name}</b>${[1, 2, 3, 4, 5].map(k => `<button class="walk ${k <= n ? 'on' : ''}" data-walk="${p.id}" data-n="${k}" aria-label="Walk ${k}">${k}</button>`).join('')}${n >= 5 ? ' <span>+150 XP!</span>' : ''}</div>`;
    }).join('');
  }
  function renderMenu() {
    $('menuRows').innerHTML = MENU.map((row, i) => `<tr><td>${fmt(dateOf(i), {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    })}</td>${row.map((v, k) => `<td data-l="${SLOTS[k]}">${cellHTML(i, k)}</td>`).join('')}</tr>`).join('');
    var a = document.activeElement;
    if (!(a && a.dataset && a.dataset.field && a.dataset.field.startsWith('prefs'))) $('prefs').innerHTML = PEOPLE.map(p => field(`prefs.${p.id}.dislikes`, `${p.name} doesn't like`, 'area')).join('');
  }
  function renderRecipes() {
    var open = [...document.querySelectorAll('#recipeList details[open]')].map(x => x.id);
    $('recipeList').innerHTML = ['Breakfasts', 'Lunches', 'Dinners'].map(g => `<h3>${g}</h3>` + Object.keys(R).filter(k => R[k].g === g).map(k => `<details id="r-${k}" ${open.includes('r-' + k) ? 'open' : ''}><summary>${esc(R[k].n)}<small>${esc(R[k].m)}</small></summary><ul>${R[k].i.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p>${esc(R[k].p)}</p><p><button class="btn edit" data-redit="${k}">✏️ Edit or remove</button></p></details>`).join('')).join('');
  }
  function renderExtra() {
    var add = {},
      out = [];
    DAYS.forEach((d, i) => SLOTS.forEach((lab, k) => {
      var who = PEOPLE.filter(p => eff(p.id, i, k) !== MENU[i][k]);
      who.forEach(p => {
        var v = eff(p.id, i, k);
        var key = v === 'custom' ? `c_${p.id}_${d}_${k}` : v.replace(/[^\w-]/g, '_');
        if (!add[key]) add[key] = {
          v,
          text: v === 'custom' ? get(customP(p.id, d, k)) || 'Something else' : null,
          when: []
        };
        add[key].when.push(`${p.name} ${fmt(dateOf(i), {
          weekday: 'short'
        })}`);
      });
      if (who.length === PEOPLE.length && R[MENU[i][k]]) out.push(`${fmt(dateOf(i), {
        weekday: 'short'
      })} ${lab.toLowerCase()}: ${R[MENU[i][k]].n}`);
    }));
    var keys = Object.keys(add);
    if (!keys.length) {
      $('gExtra').innerHTML = '';
      return;
    }
    $('gExtra').innerHTML = `<div class="extra"><h3>Extra for your swaps</h3><p class="lead" style="margin-bottom:4px">Swap-option recipes are sized for 2 adults unless they say otherwise.</p>${keys.map(key => {
      var a = add[key],
        p = `groc.x_${key}`,
        on = !!get(p);
      var title = a.text != null ? a.text : R[a.v] ? R[a.v].n : a.v;
      var items = R[a.v] ? `<small>${esc(R[a.v].i.join(' · '))}</small>` : '<small>Add what you need for this</small>';
      return `<button class="tog small ${on ? 'on' : ''}" data-path="${p}" aria-pressed="${on}"><span class="box"></span><span class="t"><b>${esc(title)}</b> (${esc(a.when.join(', '))})${items}</span></button>`;
    }).join('')}
    ${out.length ? `<h3>You've both swapped out</h3><p class="lead" style="margin:0">Buy less for these, or just kid portions: ${esc(out.join('; '))}.</p>` : ''}</div>`;
  }
  var gEdit = false,
    pEdit = false;
  function editList(items, opts) {
    // items: [{it, k, add?}] ; opts: {tick, del, addPath, edit}
    return items.map(x => {
      var p = `${opts.tick}.${x.k}`,
        on = !!get(p);
      var tog = `<button class="tog small ${on ? 'on' : ''}" data-path="${p}" aria-pressed="${on}"><span class="box"></span><span class="t">${esc(x.it)}</span></button>`;
      return opts.edit ? `<div class="erow">${tog}<button class="x" ${x.add ? `data-unadd="${opts.addPath}.${x.add}"` : `data-hide="${opts.del}.${x.k}"`} aria-label="Remove ${esc(x.it)}">✕</button></div>` : tog;
    }).join('');
  }
  function removedBox(list, delPath) {
    return list.length ? `<div class="removed"><b>Removed</b> (tap to bring back)<br>${list.map(x => `<button class="btn edit" data-unhide="${delPath}.${x.k}">↩ ${esc(x.it)}</button>`).join('')}</div>` : '';
  }
  function renderGroceries() {
    renderExtra();
    var del = get('gdel') || {},
      add = get('gadd') || {};
    var cats = Object.keys(GROCERIES).map((g, gi) => ({
      g,
      items: GROCERIES[g].map((it, ii) => ({
        it,
        k: `g${gi}_${ii}`
      }))
    }));
    var added = Object.keys(add).filter(k => add[k]).map(k => ({
      it: add[k],
      k: 'a_' + k,
      add: k
    }));
    if (added.length) cats.push({
      g: 'Added by us',
      items: added
    });
    var total = 0,
      done = 0;
    var gone = [];
    $('groceryList').innerHTML = cats.map(c => {
      var vis = c.items.filter(x => {
        if (del[x.k]) {
          gone.push(x);
          return false;
        }
        total++;
        if (get('groc.' + x.k)) done++;
        return true;
      });
      return vis.length ? `<div class="grp"><h3>${esc(c.g)}</h3>${editList(vis, {
        tick: 'groc',
        del: 'gdel',
        addPath: 'gadd',
        edit: gEdit
      })}</div>` : '';
    }).join('');
    $('gTools').innerHTML = `<div class="editbar"><button class="btn edit ${gEdit ? 'on' : ''}" id="gEdit">${gEdit ? '✓ Done editing' : '✏️ Edit list'}</button></div>` + (gEdit ? `<div class="addrow"><input type="text" id="gAddText" placeholder="Add an item, e.g. Coffee"><button class="btn go" id="gAddGo">Add</button></div>${removedBox(gone, 'gdel')}` : '');
    $('gCount').textContent = `${done} of ${total}`;
    $('gBar').style.width = (total ? done / total * 100 : 0) + '%';
    if (!total && !gEdit) $('groceryList').innerHTML = '<p class="lead">Nothing to buy yet. Plan some meals for this week in the Plan tab, or tap ✏️ Edit list to add items.</p>';
  }
  function renderPrep() {
    var del = get('pdel') || {},
      add = get('padd') || {},
      gone = [];
    var blocks = PREP.map((b, bi) => ({
      t: b.t,
      m: b.m,
      items: b.s.map((it, si) => ({
        it,
        k: `b${bi}_${si}`
      }))
    }));
    var added = Object.keys(add).filter(k => add[k]).map(k => ({
      it: add[k],
      k: 'a_' + k,
      add: k
    }));
    if (added.length) blocks.push({
      t: 'Added by us',
      m: '',
      items: added
    });
    var html = blocks.map(b => {
      var vis = b.items.filter(x => del[x.k] ? (gone.push(x), false) : true);
      return vis.length ? `<h3>${esc(b.t)}</h3>${b.m ? `<p class="lead" style="margin-bottom:4px">${esc(b.m)}</p>` : ''}${editList(vis, {
        tick: 'prep',
        del: 'pdel',
        addPath: 'padd',
        edit: pEdit
      })}` : '';
    }).join('');
    $('prepList').innerHTML = `<div class="editbar"><button class="btn edit ${pEdit ? 'on' : ''}" id="pEdit">${pEdit ? '✓ Done editing' : '✏️ Edit list'}</button></div>` + (pEdit ? `<div class="addrow"><input type="text" id="pAddText" placeholder="Add a prep step"><button class="btn go" id="pAddGo">Add</button></div>` : '') + (html || '<p class="lead">No prep steps for this week. Tap ✏️ Edit list to add some.</p>') + (pEdit ? removedBox(gone, 'pdel') : '');
  }
  document.addEventListener('click', e => {
    var t = e.target.closest('button');
    if (!t) return;
    var ds = t.dataset;
    if (t.id === 'gEdit') {
      gEdit = !gEdit;
      renderGroceries();
      return;
    }
    if (t.id === 'pEdit') {
      pEdit = !pEdit;
      renderPrep();
      return;
    }
    if (t.id === 'gAddGo' || t.id === 'pAddGo') {
      var inp = $(t.id === 'gAddGo' ? 'gAddText' : 'pAddText'),
        v = inp.value.trim();
      if (!v) return;
      put((t.id === 'gAddGo' ? 'gadd.' : 'padd.') + Date.now().toString(36), v.slice(0, 120));
      return;
    }
    if (ds.hide) {
      put(ds.hide, true);
      return;
    }
    if (ds.unhide) {
      put(ds.unhide, false);
      return;
    }
    if (ds.unadd) {
      put(ds.unadd, null);
      return;
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && (e.target.id === 'gAddText' || e.target.id === 'pAddText')) $(e.target.id === 'gAddText' ? 'gAddGo' : 'pAddGo').click();
  });
  function scale(path) {
    var v = +get(path) || 0;
    return `<div class="scale">${[1, 2, 3, 4, 5].map(n => `<button data-set="${path}" data-v="${n}" class="${n === v ? 'on' : ''}">${n}</button>`).join('')}</div>`;
  }
  function field(path, label, type) {
    var v = get(path) == null ? '' : get(path);
    return `<label class="f"><span>${label}</span>${type === 'area' ? `<textarea data-field="${path}">${esc(v)}</textarea>` : `<input type="${type || 'text'}" inputmode="${type === 'number' ? 'decimal' : 'text'}" data-field="${path}" value="${esc(v)}">`}</label>`;
  }
  function kcalSummary(pid) {
    var v = DAYS.map(d => +get(`kcal.${pid}.${d}`) || 0).filter(x => x > 0);
    return v.length ? `${Math.round(v.reduce((a, b) => a + b, 0) / v.length).toLocaleString('en-CA')} a day on average (${v.length} day${v.length === 1 ? '' : 's'} logged)` : 'none logged';
  }
  function renderReview() {
    var a = document.activeElement;
    if (a && a.dataset && a.dataset.field) return; // don't redraw under someone typing
    $('reviewPeople').innerHTML = PEOPLE.map(p => {
      var r = `review.${p.id}.`;
      return `<div class="card"><h3>${p.name}</h3>
      <div class="row"><div><small>Food XP</small><div class="stat">${foodXP(p.id)} / 350</div></div><div><small>Total XP</small><div class="stat">${totalXP(p.id)} / ${MAX_XP}</div></div></div>
      <p style="margin:0">Perfect days: <b>${DAYS.filter(d => perfect(p.id, d)).length} of 7</b> · Trail: <b>${kmFor(totalXP(p.id)).toFixed(1)} of ${TRAIL.km} km</b></p>
      <p style="margin:0">Calories: <b>${kcalSummary(p.id)}</b></p>
      <p style="margin:0">Lost to off-plan food: <b>${lost(p.id)} XP</b></p>
      <p style="margin:0">Boss battle: <b>${walksDone(p.id) >= 5 ? 'complete ✓' : walksDone(p.id) + ' of 5 walks'}</b></p>
      ${field(r + 'walkMin', 'Walking minutes (goal 75)', 'number')}
      <label class="f"><span>Energy this week (1–5)</span>${scale(r + 'energy')}</label>
      <label class="f"><span>Sleep quality (1–5)</span>${scale(r + 'sleepQ')}</label>
      ${field(r + 'weight', 'Weight in kg (optional)', 'number')}</div>`;
    }).join('');
    var f = 'review.family.';
    $('reviewFamily').innerHTML = `<div class="duo"><div>${field(f + 'favB', 'Favourite breakfast')}${field(f + 'favL', 'Favourite lunch')}${field(f + 'favD', 'Favourite dinner')}</div>
    <div>${field(f + 'kids', 'Meals the kids liked', 'area')}${field(f + 'waste', 'Food wasted or left over', 'area')}</div></div>${field(f + 'next', 'Adjustments for Week 2', 'area')}`;
  }
  var sheetSlot = -1;
  var planOwn = false,
    planNew = null;
  function planOptions(k, v) {
    var own = v && !R[v] && !(k === 3 && SNACKS.includes(v));
    var list = k === 3 ? SNACKS.map(x => `<option value="${esc(x)}" ${x === v ? 'selected' : ''}>${esc(x)}</option>`).join('') : Object.keys(R).filter(id => R[id].g === SLOTGROUP[k]).sort((a, b) => R[a].n.localeCompare(R[b].n)).map(id => `<option value="${id}" ${id === v ? 'selected' : ''}>${esc(R[id].n)}</option>`).join('');
    return `<option value="" ${!v ? 'selected' : ''}>Not planned</option>${list}<option value="__own" ${own || planOwn ? 'selected' : ''}>✏️ Type our own…</option>${k < 3 ? '<option value="__new">➕ Add a new recipe…</option>' : ''}`;
  }
  function setPlanMeal(i, k, v) {
    var w = WEEKOBJ,
      d = DAYS[i],
      m = JSON.parse(JSON.stringify(menuOf(w)));
    DAYS.forEach((dd, j) => {
      m[dd] = (m[dd] || (w.builtin || w.base1 ? MENU1[j].slice() : [])).concat(['', '', '', '']).slice(0, 4);
    });
    m[d][k] = v;
    if (w.builtin) putSetup('weeks.week1', {
      id: 'week1',
      name: w.name,
      start: w.start,
      trail: w.trail,
      menu: m,
      prep: [],
      extras: []
    });else putSetup(`weeks.${w.id}.menu.${d}`, m[d]);
    toast(`${DAYNAMES[i]} ${SLOTS[k].toLowerCase()} updated for everyone.`);
  }
  function renderSheet() {
    var k = sheetSlot,
      d = DAYS[sel],
      pv = MENU[sel][k] || '',
      own = planOwn || pv && !R[pv] && !(k === 3 && SNACKS.includes(pv));
    $('panel').innerHTML = `<div class="row" style="justify-content:space-between;margin-top:0"><h2 style="margin:0">${DAYNAMES[sel]} ${SLOTS[k].toLowerCase()}</h2><button class="btn" id="sheetClose">Done</button></div>
    <div class="planbox"><label class="f" style="margin:0"><span>The plan, for the whole family</span><select data-plan="${k}">${planOptions(k, pv)}</select></label>
      ${own && !planNew ? `<div class="addrow"><input type="text" id="planOwnText" value="${esc(R[pv] ? '' : pv)}" placeholder="e.g. Granola and yoghurt"><button class="btn go" id="planOwnSave">Save</button></div>` : ''}
      ${planNew ? `<div class="newr"><label class="f"><span>Recipe name</span><input type="text" id="pnName" value="${esc(planNew.n)}" placeholder="e.g. Turkey chili"></label>
        <label class="f"><span>Ingredients, one per line (they go on the grocery list)</span><textarea id="pnIng" placeholder="500 g ground turkey&#10;1 can kidney beans">${esc(planNew.i)}</textarea></label>
        <label class="f"><span>Method (optional)</span><textarea id="pnMethod">${esc(planNew.p)}</textarea></label>
        <p class="key" id="pnMsg"></p><div class="row"><button class="btn go" id="pnSave">Save recipe and use it</button><button class="btn" id="pnCancel">Cancel</button></div></div>` : ''}
      ${R[pv] ? `<a class="rl" href="#recipes" data-recipe="${pv}">See recipe →</a>` : ''}</div>
    <p class="sub2" style="margin-top:14px">Or change it just for one of you</p>
    ${PEOPLE.map(p => {
      var v = eff(p.id, sel, k);
      var h = hits(p.id, v, get(customP(p.id, d, k)) || '');
      return `<div class="pick"><label class="f" style="margin:0"><span>${p.name} will have</span><select data-choose="${choiceP(p.id, d, k)}" data-def="${esc(MENU[sel][k])}">${options(k).map(o => `<option value="${esc(o.v)}" ${o.v === v ? 'selected' : ''}>${esc(o.l)}${o.v === MENU[sel][k] ? ' (plan)' : ''}</option>`).join('')}</select></label>
      ${v === 'custom' ? field(customP(p.id, d, k), 'What instead?') : ''}
      ${h.length ? `<span class="flag">⚠ Has ${esc(h.join(', '))}</span> ` : ''}${R[v] && v !== pv ? `<a class="rl" href="#recipes" data-recipe="${v}">See recipe →</a>` : ''}</div>`;
    }).join('')}
    <div class="row"><button class="btn" data-both="${k}">Make ${PEOPLE[1].name}'s match ${PEOPLE[0].name}'s</button><button class="btn" data-reset="${k}">Both back to the plan</button></div>`;
  }
  function openSheet(k) {
    sheetSlot = k;
    planOwn = false;
    planNew = null;
    renderSheet();
    $('sheet').classList.add('on');
  }
  function closeSheet() {
    sheetSlot = -1;
    $('sheet').classList.remove('on');
  }
  /* ---------- header: week chips ---------- */
  function renderHeader() {
    var end = dateOf(6),
      f = d => fmt(d, {
        month: 'short',
        day: 'numeric'
      });
    $('weekSub').textContent = `${WEEKOBJ.name} · ${f(START)} – ${f(end)}`;
    var cur = currentWeekId();
    $('weeks').innerHTML = allWeeks().map(w => `<button data-week="${w.id}" class="${w.id === WEEK ? 'on' : ''}">${esc(w.name.split('·')[0].trim())}<small>${w.id === cur ? 'This week' : fmt(pd(w.start), {
      month: 'short',
      day: 'numeric'
    })}</small></button>`).join('') + `<a href="#plan" class="plus">+ Plan</a>`;
    $('reviewTitle').textContent = `Weekly review · ${fmt(end, {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    })}`;
  }

  /* ---------- plan tab: weeks ---------- */
  var draft = null,
    wDel = false,
    wMsg = '';
  function blankMenu() {
    return Object.fromEntries(DAYS.map(d => [d, ['', '', '', '']]));
  }
  function newDraft() {
    var ws = allWeeks(),
      last = ws[ws.length - 1];
    var s = addDays(pd(last.start), 7);
    var thisMon = monday(new Date());
    if (s < thisMon) s = thisMon;
    var used = ws.map(w => w.trail),
      tr = Object.keys(TRAILS).find(t => !used.includes(t)) || 'milford';
    return {
      id: '',
      name: `Week ${ws.length + 1}`,
      start: iso(s),
      trail: tr,
      menu: blankMenu(),
      prepText: '',
      extrasText: ''
    };
  }
  function editDraft(id) {
    var w = allWeeks().find(x => x.id === id);
    if (!w) return;
    draft = {
      id: w.id,
      name: w.name,
      start: w.start,
      trail: w.trail,
      menu: JSON.parse(JSON.stringify(menuOf(w))),
      prepText: (w.prep || []).join('\n'),
      extrasText: (w.extras || []).join('\n')
    };
    DAYS.forEach(d => {
      draft.menu[d] = (draft.menu[d] || []).concat(['', '', '', '']).slice(0, 4);
    });
  }
  function renderWeekList() {
    var cur = currentWeekId(),
      f = d => fmt(d, {
        month: 'short',
        day: 'numeric'
      });
    $('weekList').innerHTML = allWeeks().map(w => {
      var s = pd(w.start),
        t = TRAILS[w.trail] || TRAILS.milford,
        m = menuOf(w);
      var n = DAYS.reduce((c, d) => c + (m[d] || []).filter(Boolean).length, 0);
      return `<div class="wk"><div class="thumb">${scene(t.id, true)}<i class="tp" data-ht="${t.id}"></i></div><div class="info"><b>${esc(w.name)}</b><small>${f(s)} – ${f(addDays(s, 6))} · ${t.name}</small><small>${n} of 28 meals planned${w.id === cur ? ' · <b>this week</b>' : ''}${w.builtin ? ' · from your Week 1 plan' : w.base1 ? ' · edited' : ''}</small></div>
      <div class="acts"><button class="btn" data-week="${w.id}">Open</button><button class="btn" data-wedit="${w.id}">✏️ Edit</button></div></div>`;
    }).join('') + (draft ? '' : `<button class="btn go" id="wNew">+ Plan a new week</button>`);
  }
  function recipeOptions(k, v, own) {
    return '<option value="">Not planned</option>' + `<option value="__own" ${own ? 'selected' : ''}>✏️ Type our own…</option>` + Object.keys(R).filter(id => R[id].g === SLOTGROUP[k]).sort((a, b) => R[a].n.localeCompare(R[b].n)).map(id => `<option value="${id}" ${id === v ? 'selected' : ''}>${esc(R[id].n)}</option>`).join('');
  }
  function renderEditor() {
    var el = $('editor');
    if (!draft) {
      el.innerHTML = '';
      return;
    }
    var t = TRAILS[draft.trail];
    var rows = DAYS.map((d, i) => `<div class="mday"><b>${fmt(addDays(pd(draft.start), i), {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    })}</b>
    ${[0, 1, 2].map(k => {
      var v = draft.menu[d][k],
        own = v && !R[v] || (draft.own || {})[d + k];
      return `<label><span>${SLOTS[k]}</span><select data-d="menu.${d}.${k}" data-own="1">${recipeOptions(k, v, own)}</select>${own ? `<input type="text" data-d="menu.${d}.${k}" value="${esc(v)}" placeholder="e.g. Granola and yoghurt" style="margin-top:4px">` : ''}</label>`;
    }).join('')}
    <label><span>Snack</span><input type="text" list="snackList" data-d="menu.${d}.3" value="${esc(draft.menu[d][3])}"></label></div>`).join('');
    el.innerHTML = `<div class="editor"><h3>${draft.id ? 'Edit week' : 'New week'}</h3>
    <div class="duo"><label class="f"><span>Name or theme</span><input type="text" data-d="name" value="${esc(draft.name)}"></label>
    <label class="f"><span>Starts on (we'll snap it to the Monday)</span><input type="date" data-d="start" value="${draft.start}"></label></div>
    <label class="f"><span>This week's great walk</span><select data-d="trail">${Object.keys(TRAILS).map(k => `<option value="${k}" ${k === draft.trail ? 'selected' : ''}>${TRAILS[k].name} · ${TRAILS[k].km} km</option>`).join('')}</select></label>
    <div class="tprev">${scene(t.id, true)}<i class="tp" data-ht="${t.id}"></i><span><b>${t.name}</b>${esc(t.where)} · ${t.km} km · ${t.stops.length} landmarks</span></div>
    <div class="row"><select id="copyFrom" aria-label="Copy a menu"><option value="">Copy a menu from…</option>${allWeeks().filter(w => w.id !== draft.id).map(w => `<option value="${w.id}">${esc(w.name)}</option>`).join('')}</select>
      <button class="btn" id="wFill">Fill empty slots for me</button><button class="btn" id="wClearMenu">Clear menu</button></div>
    <datalist id="snackList">${SNACKS.map(s => `<option value="${esc(s)}">`).join('')}</datalist>
    <div class="mgrid">${rows}</div>
    <div class="duo"><label class="f"><span>${draft.id === 'week1' ? 'Extra prep tasks' : 'Prep tasks'}, one per line</span><textarea data-d="prepText" placeholder="Sunday: make overnight oats for Mon and Tue">${esc(draft.prepText)}</textarea></label>
    <label class="f"><span>Extra groceries, one per line</span><textarea data-d="extrasText" placeholder="Olive oil&#10;Coffee">${esc(draft.extrasText)}</textarea></label></div>
    <p class="key" id="wMsg">${esc(wMsg)}</p>
    <div class="row"><button class="btn go" id="wSave">Save week</button><button class="btn" id="wCancel">Cancel</button>
      ${draft.id === 'week1' ? `<p class="key" style="flex-basis:100%">Week 1 keeps its original shopping list and prep steps. Your extra prep and groceries are added on, and you can remove items in Groceries and Prep with ✏️ Edit list.</p>${(SETUP.weeks || {}).week1 ? `<button class="btn" id="wDel">Reset Week 1 to the original</button>${wDel ? '<button class="btn warn" id="wDelYes">Yes, reset it</button>' : ''}` : ''}` : ''}${draft.id && draft.id !== 'week1' ? `<button class="btn" id="wDel">Delete week</button>${wDel ? '<button class="btn warn" id="wDelYes">Yes, delete it</button>' : ''}` : ''}</div></div>`;
  }
  function saveDraft() {
    var id = draft.id || 'w' + draft.start.replace(/-/g, '');
    var clash = allWeeks().find(w => w.start === draft.start && w.id !== id);
    if (clash) {
      wMsg = `${clash.name} already starts on that Monday. Pick another date.`;
      renderEditor();
      return;
    }
    putSetup('weeks.' + id, {
      id,
      name: draft.name.trim() || 'New week',
      start: draft.start,
      trail: draft.trail,
      menu: draft.menu,
      prep: lines(draft.prepText),
      extras: lines(draft.extrasText)
    });
    draft = null;
    wDel = false;
    wMsg = '';
    renderEditor();
    renderWeekList();
    $('planNote').textContent = 'Saved. It switches on automatically on its Monday, or tap Open to look now.';
  }
  function fillDraft() {
    DAYS.forEach((d, i) => [0, 1, 2].forEach(k => {
      if (draft.menu[d][k]) return;
      var ids = Object.keys(R).filter(id => R[id].g === SLOTGROUP[k]);
      var usedNow = DAYS.map(x => draft.menu[x][k]);
      var fresh = ids.filter(id => !usedNow.includes(id));
      var pool = fresh.length ? fresh : ids;
      draft.menu[d][k] = pool[(i * 7 + k * 3 + pool.length) % pool.length] || '';
    }));
    DAYS.forEach((d, i) => {
      if (!draft.menu[d][3]) draft.menu[d][3] = SNACKS[i * 5 % SNACKS.length];
    });
  }

  /* ---------- plan tab: recipe library ---------- */
  var rdraft = null,
    rq = '',
    rDel = false;
  function renderLibForm() {
    var el = $('libForm');
    if (!rdraft) {
      el.innerHTML = `<div class="row"><button class="btn go" id="rNew">+ Add a recipe</button><input type="search" id="rq" placeholder="Search recipes or ingredients" value="${esc(rq)}" style="flex:1;min-width:200px"></div>`;
      return;
    }
    el.innerHTML = `<div class="editor"><h3>${rdraft.id ? 'Edit recipe' : 'New recipe'}</h3>
    <div class="duo"><label class="f"><span>Name</span><input type="text" data-rd="n" value="${esc(rdraft.n)}"></label>
    <label class="f"><span>Meal</span><select data-rd="g">${SLOTGROUP.map(g => `<option ${g === rdraft.g ? 'selected' : ''}>${g}</option>`).join('')}</select></label></div>
    <label class="f"><span>Serves / time (optional)</span><input type="text" data-rd="m" value="${esc(rdraft.m)}" placeholder="4 portions · 30 min"></label>
    <div class="duo"><label class="f"><span>Ingredients, one per line (these go on the grocery list)</span><textarea data-rd="i" style="min-height:160px">${esc(rdraft.i)}</textarea></label>
    <label class="f"><span>Method</span><textarea data-rd="p" style="min-height:160px">${esc(rdraft.p)}</textarea></label></div>
    <p class="key" id="rMsg"></p>
    <div class="row"><button class="btn go" id="rSave">Save recipe</button><button class="btn" id="rCancel">Cancel</button>
      ${rdraft.id ? `<button class="btn" id="rDel">${BASE_R[rdraft.id] ? 'Remove from library' : 'Delete'}</button>${rDel ? `<button class="btn warn" id="rDelYes">Yes, ${BASE_R[rdraft.id] ? 'remove' : 'delete'} it</button>` : ''}` : ''}${rdraft.id && BASE_R[rdraft.id] && (SETUP.recipes || {})[rdraft.id] ? '<button class="btn" id="rReset">Reset to original</button>' : ''}</div>${rdraft.id && BASE_R[rdraft.id] ? '<p class="key">Changes apply everywhere this recipe is used. Removed recipes can be brought back from the bottom of the library.</p>' : ''}</div>`;
  }
  function renderLib() {
    $('libList').innerHTML = SLOTGROUP.map(g => {
      var ids = Object.keys(R).filter(id => R[id].g === g && (!rq || (R[id].n + ' ' + R[id].i.join(' ')).toLowerCase().includes(rq))).sort((a, b) => R[a].n.localeCompare(R[b].n));
      return `<h3>${g} <small class="cnt">${ids.length}</small></h3>` + (ids.length ? ids.map(id => `<div class="lib"><div><b>${esc(R[id].n)}</b>${R[id].own ? ' <span class="mine">Ours</span>' : R[id].edited ? ' <span class="edited">Edited</span>' : ''}<small>${esc(R[id].m || '')}</small></div>
      <div class="acts"><button class="btn" data-redit="${id}">✏️ Edit</button></div></div>`).join('') : '<p class="key">Nothing matches.</p>');
    }).join('') + (hiddenRecipes().length ? `<div class="removed"><b>Removed recipes</b><br>${hiddenRecipes().filter(k => BASE_R[k]).map(k => `<button class="btn edit" data-rrestore="${k}">↩ ${esc(BASE_R[k].n)}</button>`).join('')}</div>` : '');
  }
  function renderPlan() {
    renderWeekList();
    renderLib();
    fillThumbs();
  }
  var renderEditorBase = renderEditor;
  renderEditor = function () {
    renderEditorBase();
    fillThumbs();
  };
  document.addEventListener('click', e => {
    var t = e.target.closest('button,[data-week]');
    if (!t) return;
    var ds = t.dataset;
    if (ds.week) {
      selectWeek(ds.week);
      location.hash = 'today';
      return;
    }
    if (ds.wedit && location.hash !== '#plan') {
      location.hash = 'plan';
      route();
    }
    if (ds.wedit) {
      editDraft(ds.wedit);
      wDel = false;
      wMsg = '';
      renderEditor();
      renderWeekList();
      $('editor').scrollIntoView({
        block: 'start'
      });
      return;
    }
    if (t.id === 'wNew') {
      draft = newDraft();
      wMsg = '';
      renderEditor();
      renderWeekList();
      return;
    }
    if (t.id === 'wCancel') {
      draft = null;
      renderEditor();
      renderWeekList();
      return;
    }
    if (t.id === 'wSave') {
      saveDraft();
      return;
    }
    if (t.id === 'wFill') {
      fillDraft();
      renderEditor();
      return;
    }
    if (t.id === 'wClearMenu') {
      draft.menu = blankMenu();
      renderEditor();
      return;
    }
    if (t.id === 'wDel') {
      wDel = !wDel;
      renderEditor();
      return;
    }
    if (t.id === 'wDelYes') {
      var id = draft.id;
      draft = null;
      wDel = false;
      putSetup('weeks.' + id, null);
      renderEditor();
      renderWeekList();
      return;
    }
    if (t.id === 'rNew') {
      rdraft = {
        id: '',
        n: '',
        g: 'Dinners',
        m: '',
        i: '',
        p: ''
      };
      rDel = false;
      renderLibForm();
      return;
    }
    if (ds.redit || ds.rcopy) {
      var _id = ds.redit || ds.rcopy,
        r = R[_id];
      rdraft = {
        id: ds.redit ? _id : '',
        n: ds.rcopy ? r.n + ' (our version)' : r.n,
        g: r.g,
        m: r.m || '',
        i: r.i.join('\n'),
        p: r.p || ''
      };
      rDel = false;
      if (location.hash !== '#plan') {
        location.hash = 'plan';
        route();
      }
      renderLibForm();
      setTimeout(() => $('libForm').scrollIntoView({
        block: 'start'
      }), 30);
      return;
    }
    if (ds.rrestore) {
      putSetup('recipes.' + ds.rrestore + '.hidden', null);
      return;
    }
    if (t.id === 'rReset') {
      var _id2 = rdraft.id;
      rdraft = null;
      putSetup('recipes.' + _id2, null);
      renderLibForm();
      return;
    }
    if (t.id === 'rCancel') {
      rdraft = null;
      renderLibForm();
      return;
    }
    if (t.id === 'rSave') {
      if (!rdraft.n.trim() || !lines(rdraft.i).length) {
        $('rMsg').textContent = 'Give it a name and at least one ingredient.';
        return;
      }
      var _id3 = rdraft.id || 'u' + Date.now().toString(36);
      putSetup('recipes.' + _id3, {
        g: rdraft.g,
        n: rdraft.n.trim(),
        m: rdraft.m.trim(),
        i: lines(rdraft.i),
        p: rdraft.p.trim(),
        hidden: null
      });
      rdraft = null;
      renderLibForm();
      renderLib();
      return;
    }
    if (t.id === 'rDel') {
      rDel = !rDel;
      renderLibForm();
      return;
    }
    if (t.id === 'rDelYes') {
      var _id4 = rdraft.id;
      rdraft = null;
      rDel = false;
      if (BASE_R[_id4]) putSetup('recipes.' + _id4 + '.hidden', 1);else putSetup('recipes.' + _id4, null);
      renderLibForm();
      renderLib();
      return;
    }
  });
  document.addEventListener('input', e => {
    var t = e.target,
      ds = t.dataset || {};
    if (t.id === 'rq') {
      rq = t.value.trim().toLowerCase();
      renderLib();
      return;
    }
    if (t.id === 'copyFrom' && t.value) {
      var w = allWeeks().find(x => x.id === t.value);
      draft.menu = JSON.parse(JSON.stringify(menuOf(w)));
      DAYS.forEach(d => {
        draft.menu[d] = (draft.menu[d] || []).concat(['', '', '', '']).slice(0, 4);
      });
      renderEditor();
      return;
    }
    if (ds.rd && rdraft) {
      rdraft[ds.rd] = t.value;
      return;
    }
    if (ds.d && draft) {
      var p = ds.d;
      if (p.startsWith('menu.')) {
        var [, d, k] = p.split('.');
        if (t.dataset.own) {
          draft.own = draft.own || {};
          if (t.value === '__own') {
            draft.own[d + k] = true;
            draft.menu[d][+k] = '';
            renderEditor();
            var inp = document.querySelector(`input[data-d="menu.${d}.${k}"]`);
            if (inp) inp.focus();
            return;
          }
          delete draft.own[d + k];
          draft.menu[d][+k] = t.value;
          if (document.querySelector(`input[data-d="menu.${d}.${k}"]`)) renderEditor();
          return;
        }
        draft.menu[d][+k] = t.value;
        return;
      }
      if (p === 'start') {
        if (!t.value) return;
        draft.start = iso(monday(pd(t.value)));
        if (t.type === 'date' && document.activeElement !== t) renderEditor();
        return;
      }
      draft[p] = t.value;
      if (p === 'trail') renderEditor();
    }
  });
  document.addEventListener('change', e => {
    var t = e.target;
    if (t.dataset && t.dataset.d === 'start' && draft) renderEditor();
  });

  /* ---------- milestone postcards (photos from Wikipedia) ---------- */
  var photoCache = lsGet('levelup_photos', {});
  // Background photo for each walk: first good landscape photo from these Wikipedia articles
  var HERO = {
    milford: ['Milford Sound', 'Mitre Peak', 'Milford Track'],
    inca: ['Machu Picchu', 'Inca Trail to Machu Picchu'],
    camino: ['Camino Francés', 'Santiago de Compostela Cathedral', 'Portomarín', 'Camino de Santiago'],
    wct: ['Pacific Rim National Park Reserve', 'Carmanah Point Lighthouse', 'West Coast Trail'],
    whw: ['Buachaille Etive Mòr', 'Glen Coe', 'West Highland Way']
  };
  function heroPhoto(tid) {
    var key = 'hero:' + tid;
    if (photoCache[key]) return Promise.resolve(photoCache[key]);
    if (photoFor.busy[key]) return photoFor.busy[key];
    var job = (async () => {
      var best = null;
      for (var t of HERO[tid] || []) {
        try {
          var w = await wikiPage(t);
          if (!w) continue;
          var {
            p,
            o,
            th
          } = w;
          if (/\.(svg|png|gif|tiff?)$/i.test(o.source) || /map|logo|flag|coat_of_arms|locator|sign/i.test(o.source)) continue;
          var src = o.width > 1800 && th ? th.source : o.source;
          var j = {
            title: p.title,
            content_urls: {
              desktop: {
                page: p.fullurl
              }
            }
          };
          var c = {
            src,
            title: j.title,
            url: j.content_urls ? j.content_urls.desktop.page : 'https://en.wikipedia.org/wiki/' + encodeURIComponent(t)
          };
          if (o.width >= o.height * 1.15) {
            best = c;
            break;
          } // landscape: use it
          if (!best) best = c; // portrait: keep as a fallback
        } catch (e) {}
      }
      if (best) {
        photoCache[key] = best;
        lsSet('levelup_photos', photoCache);
      }
      return best;
    })();
    photoFor.busy = photoFor.busy || {};
    photoFor.busy[key] = job;
    return job;
  }
  function setHero() {
    var tid = TRAIL.id;
    $('hero').innerHTML = scene(tid) + '<div class="hphoto" id="hphoto"></div>';
    $('heroCredit').innerHTML = '';
    heroPhoto(tid).then(p => {
      if (!p || TRAIL.id !== tid) return;
      var img = new Image();
      img.onload = () => {
        var el = $('hphoto');
        if (!el || TRAIL.id !== tid) return;
        el.style.backgroundImage = `url("${p.src.replace(/"/g, '%22')}")`;
        el.classList.add('on');
      };
      img.src = p.src;
      $('heroCredit').innerHTML = `Background photo: <a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.title)}, Wikipedia</a>.`;
    });
  }
  function fillThumbs() {
    document.querySelectorAll('.tp[data-ht]:not(.on)').forEach(el => heroPhoto(el.dataset.ht).then(p => {
      if (!p) return;
      var img = new Image();
      img.onload = () => {
        el.style.backgroundImage = `url("${p.src.replace(/"/g, '%22')}")`;
        el.classList.add('on');
      };
      img.src = p.src;
    }));
  }
  // One article: lead photo (free licence only), short intro and link. Uses Wikipedia's main API.
  async function wikiPage(t) {
    var r = await fetch('https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&redirects=1&prop=pageimages|extracts|info&inprop=url&piprop=original|thumbnail&pithumbsize=1800&exintro=1&explaintext=1&exsentences=3&titles=' + encodeURIComponent(t));
    if (!r.ok) return null;
    var j = await r.json();
    var p = ((j.query || {}).pages || [])[0];
    if (!p || p.missing || !(p.original || p.thumbnail)) return null;
    return {
      p,
      o: p.original || p.thumbnail,
      th: p.thumbnail
    };
  }
  async function wikiSummary(t) {
    var w = await wikiPage(t);
    if (!w) return null;
    var {
      p,
      o,
      th
    } = w;
    var src = o.width > 1400 && th ? th.source.replace(/\/\d+px-/, '/1000px-') : o.source;
    return {
      src,
      text: p.extract || '',
      url: p.fullurl || 'https://en.wikipedia.org/wiki/' + encodeURIComponent(t),
      title: p.title
    };
  }
  async function wikiSearch(q) {
    var r = await fetch('https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=4&prop=pageimages|extracts|info&inprop=url&piprop=thumbnail&pithumbsize=1000&exintro=1&explaintext=1&exsentences=2&gsrsearch=' + encodeURIComponent(q));
    if (!r.ok) return null;
    var j = await r.json();
    var p = Object.values((j.query || {}).pages || {}).sort((a, b) => a.index - b.index).find(x => x.thumbnail);
    return p ? {
      src: p.thumbnail.source,
      text: p.extract || '',
      url: p.fullurl,
      title: p.title
    } : null;
  }
  async function commonsCat(cat, text) {
    var r = await fetch('https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&generator=categorymembers&gcmtype=file&gcmlimit=20&gcmtitle=' + encodeURIComponent('Category:' + cat) + '&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=1000');
    if (!r.ok) return null;
    var j = await r.json();
    var files = ((j.query || {}).pages || []).filter(p => p.imageinfo && /jpeg|png/.test(p.imageinfo[0].mime));
    var pick = files.find(p => p.imageinfo[0].width > p.imageinfo[0].height) || files[0];
    if (!pick) return null;
    var ii = pick.imageinfo[0];
    return {
      src: ii.thumburl || ii.url,
      text: text || '',
      url: ii.descriptionurl || 'https://commons.wikimedia.org/wiki/' + encodeURIComponent(pick.title),
      title: 'Wikimedia Commons',
      commons: true
    };
  }
  function photoFor(trail, stop) {
    var key = 'v2:' + trail.id + ':' + stop.n;
    if (photoCache[key]) return Promise.resolve(photoCache[key]);
    if (photoFor.busy[key]) return photoFor.busy[key];
    var job = (async () => {
      var p = null;
      // 1. a specific Wikimedia Commons photo chosen for this landmark
      if (stop.img) {
        var nm = stop.img.replace(/ /g, '_');
        p = {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(nm) + '?width=1000',
          text: stop.d || '',
          url: 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(nm),
          title: 'Wikimedia Commons',
          commons: true
        };
      }
      // 2. the first landscape photo in this landmark's Commons category
      try {
        if (!p && stop.cat) p = await commonsCat(stop.cat, stop.d);
      } catch (e) {}
      try {
        if (!p && stop.w) {
          p = await wikiSummary(stop.w);
          if (p && stop.d) p.text = stop.d;
        }
      } catch (e) {}
      try {
        if (!p) p = await wikiSearch(`${stop.n} ${trail.name.replace(/^The /, '')}`);
      } catch (e) {}
      try {
        if (!p && trail.wiki) {
          p = await wikiSummary(trail.wiki);
          if (p) p.general = true;
        }
      } catch (e) {}
      if (p) {
        photoCache[key] = p;
        lsSet('levelup_photos', photoCache);
      }
      return p;
    })();
    photoFor.busy[key] = job;
    return job;
  }
  photoFor.busy = {};

  // which landmarks each person has reached
  var reached = pid => {
    var km = kmFor(totalXP(pid));
    return TRAIL.stops.map((s, i) => i === 0 ? km > 0 : km >= s.km - 1e-9);
  };
  // celebrated on this phone (so each phone gets its own "unlocked" moment)
  var seenK = () => 'levelup_seen_' + WEEK;
  var seen = null,
    pcQueue = [],
    pcOpen = null,
    cardsSig = '';
  var T0 = Date.now();
  function checkMilestones() {
    seen = lsGet(seenK(), {});
    if (!seen._init) {
      // first look at this week on this phone: wait until data has loaded, then file away
      // anything already reached so old milestones don't all pop up at once
      if (!docRef && Date.now() - T0 < 4000) {
        setTimeout(() => renderAll(), 4100 - (Date.now() - T0));
        return;
      }
      FAMILY.forEach(p => reached(p.id).forEach((ok, i) => {
        if (ok) seen[p.id + '_' + i] = 1;
      }));
      seen._init = 1;
      lsSet(seenK(), seen);
      return;
    }
    FAMILY.forEach(p => reached(p.id).forEach((ok, i) => {
      var k = p.id + '_' + i;
      if (ok && !seen[k] && !pcQueue.some(q => q.k === k) && !(pcOpen && pcOpen.k === k)) pcQueue.push({
        k,
        pid: p.id,
        i
      });
    }));
    if (!pcOpen && pcQueue.length) showPostcard(pcQueue.shift(), true);
  }
  function postcardHTML(i, photo, who, unlock) {
    var st = TRAIL.stops[i],
      last = i === TRAIL.stops.length - 1;
    var head = unlock ? last ? 'Trail complete!' : i === 0 ? 'On the trail!' : 'Milestone unlocked!' : `Postcard ${i + 1} of ${TRAIL.stops.length}`;
    var by = who.length ? who.map(p => p.name).join(' & ') + (unlock ? last ? ' finished at ' : ' reached ' : ' · ') : '';
    var raw = st.d || photo && photo.text || '',
      text = raw ? raw.slice(0, 260).replace(/\s+\S*$/, '') + (raw.length > 260 ? '…' : '') : '';
    return `<div class="pc-photo">${photo ? `<img src="${esc(photo.src)}" alt="${esc(st.n)}">` : scene(TRAIL.id, true)}</div>
    <div class="pc-body"><p class="pc-k">${head}</p><h2>${esc(st.n)}</h2>
    <p class="pc-meta">${esc(by)}km ${st.km} of ${TRAIL.km} · ${st.el.toLocaleString('en-CA')} m · ${esc(TRAIL.name)}</p>
    ${text ? `<p class="pc-t">${esc(text)}</p>` : ''}
    ${photo ? `<p class="pc-c">${photo.general ? 'Photo of the trail. ' : ''}${photo.commons ? `Photo: <a href="${esc(photo.url)}" target="_blank" rel="noopener">Wikimedia Commons</a> (free licence; tap for the photographer)` : `Photo and text: <a href="${esc(photo.url)}" target="_blank" rel="noopener">Wikipedia, ${esc(photo.title)}</a>`}</p>` : '<p class="pc-c">Photo loads when you\'re online.</p>'}
    <div class="row"><button class="btn go" id="pcOk">${unlock ? pcQueue.length ? `Collect · next (${pcQueue.length})` : 'Collect postcard' : 'Close'}</button></div></div>`;
  }
  function showPostcard(item, unlock) {
    pcOpen = item;
    var who = unlock ? FAMILY.filter(p => p.id === item.pid) : FAMILY.filter(p => reached(p.id)[item.i]);
    var box = $('pcBox');
    $('pc').classList.add('on');
    var cached = photoCache['v2:' + TRAIL.id + ':' + TRAIL.stops[item.i].n];
    box.innerHTML = postcardHTML(item.i, cached || null, who, unlock);
    if (!cached) photoFor(TRAIL, TRAIL.stops[item.i]).then(p => {
      if (pcOpen === item && p) box.innerHTML = postcardHTML(item.i, p, who, unlock);
    });
  }
  function closePostcard() {
    if (pcOpen && pcOpen.k) {
      seen = lsGet(seenK(), {});
      seen[pcOpen.k] = 1;
      lsSet(seenK(), seen);
    }
    pcOpen = null;
    $('pc').classList.remove('on');
    if (pcQueue.length) setTimeout(() => showPostcard(pcQueue.shift(), true), 250);
    cardsSig = '';
    renderCards();
  }
  function renderCards() {
    var r = FAMILY.map(p => reached(p.id));
    var sig = WEEK + TRAIL.id + JSON.stringify(r);
    if (sig === cardsSig) return;
    cardsSig = sig;
    var got = TRAIL.stops.filter((s, i) => r.some(x => x[i])).length;
    $('cards').innerHTML = `<p class="cards-h">Postcards collected: ${got} of ${TRAIL.stops.length}</p><div class="cards">` + TRAIL.stops.map((s, i) => {
      var who = FAMILY.filter((p, j) => r[j][i]);
      return who.length ? `<button class="card-pc" data-pc="${i}"><span class="ph" id="ph${i}"></span><b>${esc(s.n)}</b><span class="by">${who.map(p => p.name[0]).join(' ')}</span></button>` : `<div class="card-pc locked"><span class="ph"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span><b>${esc(s.n)}</b><span class="by">km ${s.km}</span></div>`;
    }).join('') + '</div>';
    TRAIL.stops.forEach((s, i) => {
      if (!r.some(x => x[i])) return;
      var tr = TRAIL;
      photoFor(tr, s).then(p => {
        var el = document.getElementById('ph' + i);
        if (el && p && tr === TRAIL) el.style.backgroundImage = `url("${p.src.replace(/"/g, '%22')}")`;
      });
    });
  }
  document.addEventListener('click', e => {
    var c = e.target.closest('[data-pc]');
    if (c) {
      showPostcard({
        i: +c.dataset.pc
      }, false);
      return;
    }
    if (e.target.id === 'pcOk' || e.target.id === 'pc') closePostcard();
  });

  /* ---------- Food Explorers: Ethan & Fynn ---------- */
  var KIDS = [{
    id: 'ethan',
    name: 'Ethan',
    age: 9,
    c: '#2a9d8f'
  }, {
    id: 'fynn',
    name: 'Fynn',
    age: 6,
    c: '#ff8fab'
  }];
  var FAMILY = [{
    id: 'lachlan',
    name: 'Lachlan',
    c: '#f4d35e'
  }, {
    id: 'ashley',
    name: 'Ashley',
    c: '#e76f51'
  }].concat(KIDS);
  var isKid = id => KIDS.some(k => k.id === id);
  var KMISSIONS = [{
    id: 'tried',
    e: '😋',
    n: 'Brave bite',
    h: 'Try a new food (or one you’re not sure about)',
    xp: 25,
    auto: true
  }, {
    id: 'fruit',
    e: '🍎',
    n: 'Fruit',
    h: 'Eat a fruit',
    xp: 15
  }, {
    id: 'veg',
    e: '🥦',
    n: 'Veggie',
    h: 'Eat a veggie',
    xp: 15
  }, {
    id: 'water',
    e: '💧',
    n: 'Water',
    h: 'Drink water',
    xp: 10
  }, {
    id: 'chef',
    e: '👩‍🍳',
    n: 'Chef’s helper',
    h: 'Help make a meal',
    xp: 15
  }, {
    id: 'play',
    e: '⚽',
    n: 'Active play',
    h: 'Run, bike or play outside',
    xp: 20
  }];
  var KID_MENU = {
    b: {
      t: 'Breakfast',
      o: [['Overnight oats', '🥣'], ['Egg muffin', '🧁'], ['Eggs on toast', '🍳'], ['Yogurt & berries', '🫐'], ['Banana toast', '🍌']]
    },
    l: {
      t: 'Lunch',
      o: [['Chicken pita', '🥙'], ['Hummus wrap', '🌯'], ['Pasta salad', '🍝'], ['Tuna sandwich', '🥪'], ['Snack plate', '🫒']]
    },
    v: {
      t: 'Dinner veggie',
      o: [['Cucumber', '🥒'], ['Carrots', '🥕'], ['Broccoli', '🥦'], ['Peas', '🫛'], ['Corn', '🌽'], ['Peppers', '🫑']]
    },
    s: {
      t: 'Snack',
      o: [['Apple', '🍎'], ['Clementine', '🍊'], ['Grapes', '🍇'], ['Carrots & hummus', '🥕'], ['Popcorn', '🍿'], ['Crackers', '🍘']]
    }
  };
  var TRY_FOODS = [['Hummus', '🫘'], ['Chickpeas', '🫘'], ['Cucumber', '🥒'], ['Cherry tomato', '🍅'], ['Olive', '🫒'], ['Red pepper', '🫑'], ['Quinoa', '🌾'], ['Couscous', '🌾'], ['Salmon', '🐟'], ['Cod', '🐟'], ['Lentils', '🥣'], ['Falafel', '🧆'], ['Pita', '🫓'], ['Spinach', '🥬'], ['Broccoli', '🥦'], ['Green beans', '🫛'], ['Zucchini', '🥒'], ['Blueberries', '🫐'], ['Pear', '🍐'], ['Walnuts', '🌰'], ['Pumpkin seeds', '🎃'], ['Turkey kofta', '🍢'], ['Avocado', '🥑'], ['Mushroom', '🍄']];
  var RATES = [['yum', '😋', 'Yum!'], ['ok', '😐', 'It’s OK'], ['no', '🙅', 'Not yet']];
  var KBADGES = [{
    id: 'first',
    e: '🥄',
    n: 'First Bite',
    type: 'tries',
    target: 1
  }, {
    id: 'brave',
    e: '🧭',
    n: 'Brave Explorer',
    type: 'tries',
    target: 5
  }, {
    id: 'rainbow',
    e: '🌈',
    n: 'Rainbow Week',
    type: 'rainbow',
    target: 5
  }, {
    id: 'allcolours',
    e: '🎨',
    n: 'Rainbow Day',
    type: 'colours',
    target: 1
  }, {
    id: 'chef',
    e: '👩‍🍳',
    n: 'Little Chef',
    type: 'days',
    mission: 'chef',
    target: 3
  }, {
    id: 'water',
    e: '💧',
    n: 'Water Champ',
    type: 'days',
    mission: 'water',
    target: 5
  }, {
    id: 'perfect',
    e: '⭐',
    n: 'Perfect Day',
    type: 'perfect',
    target: 1
  }, {
    id: 'finish',
    e: '🏁',
    n: 'Trail Finisher',
    type: 'finish'
  }];
  var BTYPES = {
    tries: 'Foods tried this week',
    days: 'Days with an icon',
    rainbow: 'Days with fruit and veggie',
    colours: 'Days with all 5 rainbow colours',
    perfect: 'Perfect days',
    finish: 'Finish the trail'
  };
  var kMissions = () => Array.isArray(SETUP.kmissions) && SETUP.kmissions.length ? SETUP.kmissions : KMISSIONS;
  var kBadges = () => Array.isArray(SETUP.kbadges) ? SETUP.kbadges : KBADGES;
  var kMaxDay = () => kMissions().reduce((t, m) => t + (+m.xp || 0), 0) + PERFECT_XP;
  function badgeHint(b) {
    var t = +b.target || 1,
      s = t === 1 ? '' : 's',
      m = kMissions().find(x => x.id === b.mission);
    return b.type === 'tries' ? `Try ${t} food${s} this week` : b.type === 'rainbow' ? `Fruit and veggie on ${t} day${s}` : b.type === 'colours' ? `All 5 rainbow colours on ${t} day${s}` : b.type === 'perfect' ? `${t} perfect day${s}` : b.type === 'finish' ? 'Reach the end of the trail' : `${m ? m.n : 'An icon'} on ${t} day${s}`;
  }
  var fkey = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 40) || 'food';
  var triesOn = (kid, d) => Object.keys(get(`ktry.${kid}.${d}`) || {}).filter(k => get(`ktry.${kid}.${d}.${k}`));
  var RASP = '<svg viewBox="0 0 40 40" width="1em" height="1em" aria-hidden="true"><path d="M20 9c-2-4-6-5-9-4 2 1 4 3 6 5M20 9c2-4 6-5 9-4-2 1-4 3-6 5" fill="#3a8f3e"/>' + [[14, 15], [20, 14], [26, 15], [11, 21], [17, 20], [23, 20], [29, 21], [14, 26], [20, 26], [26, 26], [17, 31], [23, 31], [20, 35]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.2" fill="#d6224b"/><circle cx="${x - 1.3}" cy="${y - 1.3}" r="1.1" fill="#ff8aa5"/>`).join('') + '</svg>';
  var emo = e => e === 'rasp' ? RASP : esc(e);
  // Eat the Rainbow: [name, emoji or '' for a coloured drawing, f = fruit / v = veg / o = other]
  var RAINBOW = [{
    id: 'red',
    t: 'Red',
    col: '#d62839',
    items: [['Strawberries', '🍓', 'f'], ['Cherries', '🍒', 'f'], ['Watermelon', '🍉', 'f'], ['Tomato', '🍅', 'v'], ['Red bell peppers', '', 'v'], ['Raspberries', 'rasp', 'f'], ['Pomegranate', '', 'f'], ['Red grapes', '🍇', 'f'], ['Cranberries', '', 'f'], ['Apples', '🍎', 'f'], ['Beets', '', 'v'], ['Radishes', '', 'v'], ['Red cabbage', '', 'v'], ['Rhubarb', '', 'v'], ['Red chili peppers', '🌶️', 'v'], ['Goji berries', '', 'f'], ['Blood oranges', '🍊', 'f'], ['Red onions', '🧅', 'v'], ['Kidney beans', '🫘', 'o']]
  }, {
    id: 'orange',
    t: 'Orange & yellow',
    col: '#f08c00',
    items: [['Bananas', '🍌', 'f'], ['Pineapple', '🍍', 'f'], ['Lemons', '🍋', 'f'], ['Yellow bell peppers', '', 'v'], ['Starfruit', '', 'f'], ['Passion fruit', '', 'f'], ['Golden kiwi', '🥝', 'f'], ['Golden beets', '', 'v'], ['Mangos', '🥭', 'f'], ['Sweet corn', '🌽', 'v'], ['Carrots', '🥕', 'v'], ['Oranges', '🍊', 'f'], ['Mandarins', '🍊', 'f'], ['Clementines', '🍊', 'f'], ['Apricots', '', 'f'], ['Peaches', '🍑', 'f'], ['Nectarines', '🍑', 'f'], ['Orange bell peppers', '', 'v'], ['Pumpkin', '🎃', 'v'], ['Cantaloupe', '🍈', 'f'], ['Butternut squash', '', 'v'], ['Persimmons', '', 'f'], ['Sweet potatoes', '🍠', 'v'], ['Papaya', '', 'f'], ['Grapefruit', '', 'f']]
  }, {
    id: 'green',
    t: 'Green',
    col: '#2f9e44',
    items: [['Spinach', '🥬', 'v'], ['Broccoli', '🥦', 'v'], ['Kale', '🥬', 'v'], ['Green apples', '🍏', 'f'], ['Brussels sprouts', '', 'v'], ['Green grapes', '🍇', 'f'], ['Zucchini', '', 'v'], ['Cucumber', '🥒', 'v'], ['Asparagus', '', 'v'], ['Avocado', '🥑', 'f'], ['Lime', '', 'f'], ['Edamame', '🫛', 'v'], ['Celery', '', 'v'], ['Kiwi fruit', '🥝', 'f'], ['Green bell peppers', '🫑', 'v'], ['Green beans', '🫛', 'v'], ['Peas', '🫛', 'v'], ['Collard greens', '🥬', 'v'], ['Swiss chard', '', 'v'], ['Okra', '', 'v'], ['Lettuce', '🥬', 'v'], ['Honeydew melon', '🍈', 'f']]
  }, {
    id: 'white',
    t: 'White & brown',
    col: '#8d6e63',
    items: [['Cauliflower', '', 'v'], ['Garlic', '🧄', 'v'], ['Onions', '🧅', 'v'], ['Mushrooms', '🍄', 'v'], ['Potatoes', '🥔', 'v'], ['White beans', '🫘', 'o'], ['Turnips', '', 'v'], ['Coconut', '🥥', 'f'], ['Pears', '🍐', 'f'], ['Parsnips', '', 'v'], ['Brown rice', '🍚', 'o'], ['Bamboo shoots', '', 'v'], ['Dates', '', 'f'], ['Walnuts', '🌰', 'o'], ['Ginger', '🫚', 'v'], ['Almonds', '', 'o'], ['Whole grain bread', '🍞', 'o'], ['Quinoa', '', 'o'], ['Chestnuts', '🌰', 'o'], ['Peanuts', '🥜', 'o']]
  }, {
    id: 'purple',
    t: 'Blue & purple',
    col: '#6741d9',
    items: [['Blueberries', '🫐', 'f'], ['Blackberries', '', 'f'], ['Blue corn', '🌽', 'v'], ['Elderberries', '', 'f'], ['Black currants', '', 'f'], ['Boysenberries', '', 'f'], ['Raisins', '', 'f'], ['Bilberries', '', 'f'], ['Damson plums', '', 'f'], ['Plums', '', 'f'], ['Eggplant', '🍆', 'v'], ['Purple cabbage', '', 'v'], ['Purple grapes', '🍇', 'f'], ['Purple cauliflower', '', 'v'], ['Purple potatoes', '🥔', 'v'], ['Purple carrots', '🥕', 'v'], ['Acai berries', '', 'f'], ['Figs', '', 'f']]
  }];
  var rbItems = c => {
    var o = (SETUP.rainbow || {})[c.id];
    return Array.isArray(o) ? o.filter(x => x && x.n).map(x => [x.n, x.e || '', x.t || 'f']) : c.items;
  };
  // a simple round fruit in the colour, for foods with no emoji
  var blob = (col, name) => `<svg viewBox="0 0 40 40" width="1em" height="1em" aria-hidden="true"><path d="M21 6c1-4 5-6 9-5-2 3-5 5-9 5Z" fill="#3a8f3e"/><circle cx="20" cy="22" r="17" fill="${col}"/><circle cx="13" cy="15" r="5" fill="#fff" opacity=".35"/><text x="20" y="28" text-anchor="middle" font-size="17" font-weight="bold" fill="#fff" font-family="sans-serif">${esc(name[0])}</text></svg>`;
  var rbPic = (e, col, n) => e === 'rasp' ? RASP : e ? esc(e) : blob(col, n);
  var rbMarked = (kid, d) => RAINBOW.map(c => rbItems(c).filter(([n]) => get(`kfv.${kid}.${d}.${fkey(n)}`)));
  var rbColours = (kid, d) => rbMarked(kid, d).filter(a => a.length).length;
  var fvOn = (kid, d, grp) => rbMarked(kid, d).flat().filter(([,, t]) => t === (grp === 'fr' ? 'f' : 'v')).length;
  var KW_DEFAULT = {
    ethan: 2,
    fynn: 1.5
  };
  var kwSize = () => +SETUP.kwsize || 750;
  var kwGoal = kid => Math.max(0.5, +(SETUP.kwgoals || {})[kid] || KW_DEFAULT[kid] || 2);
  var kwater = (kid, d) => +get(`kwater.${kid}.${d}`) || 0;
  var kdone = (kid, d, id) => id === 'water' && kwater(kid, d) >= kwGoal(kid) || (id === 'tried' ? triesOn(kid, d).length > 0 : !!get(`kxp.${kid}.${d}.${id}`) || id === 'fruit' && fvOn(kid, d, 'fr') > 0 || id === 'veg' && fvOn(kid, d, 'vg') > 0);
  var kperfect = (kid, d) => kMissions().every(m => kdone(kid, d, m.id));
  var kidDayXP = (kid, d) => kMissions().reduce((t, m) => t + (kdone(kid, d, m.id) ? +m.xp || 0 : 0), 0) + (kperfect(kid, d) ? PERFECT_XP : 0);
  var weekTries = kid => DAYS.reduce((t, d) => t + triesOn(kid, d).length, 0);
  function kbadge(kid, b) {
    var o = get(`kbadgeset.${kid}.${b.id}`);
    if (o === 'on') return true;
    if (o === 'off') return false;
    return kbadgeEarned(kid, b);
  }
  function kbadgeEarned(kid, b) {
    var days = f => DAYS.filter(f).length,
      t = +b.target || 1;
    if (b.type === 'tries') return weekTries(kid) >= t;
    if (b.type === 'rainbow') return days(d => kdone(kid, d, 'fruit') && kdone(kid, d, 'veg')) >= t;
    if (b.type === 'colours') return days(d => rbColours(kid, d) === 5) >= t;
    if (b.type === 'days') return days(d => kdone(kid, d, b.mission)) >= t;
    if (b.type === 'perfect') return days(d => kperfect(kid, d)) >= t;
    if (b.type === 'finish') return finishedOn(kid) >= 0;
    return false;
  }
  var passport = kid => Object.entries((SETUP.passport || {})[kid] || {}).filter(([k, v]) => v && v.f);
  var KID = lsGet('levelup_kid', {
      id: 'ethan'
    }).id,
    tryOpen = false,
    tryFood = null,
    kEdit = false;
  function kidOpts(slot) {
    var o = (SETUP.kidmenu || {})[slot];
    return Array.isArray(o) ? o.filter(x => x && x.n).map(x => [x.n, x.e || '🍽️']) : slot === 't' ? TRY_FOODS : KID_MENU[slot].o;
  }
  function saveKidOpts(slot, arr) {
    putSetup('kidmenu.' + slot, arr.map(([n, e]) => ({
      n,
      e
    })));
  }
  var KSLOTNAME = {
    b: 'Breakfast',
    l: 'Lunch',
    v: 'Dinner veggie',
    s: 'Snack',
    t: 'Foods to try'
  };
  function optEditor(slot) {
    return `<div class="kslot"><p class="kh">${KSLOTNAME[slot]}</p><div>${kidOpts(slot).map(([n, e], i) => `<span class="chipx">${emo(e)} ${esc(n)}<button class="x" data-kopt-del="${slot}" data-i="${i}" aria-label="Remove ${esc(n)}">✕</button></span>`).join('')}</div>
    <div class="addrow"><input class="emo" type="text" id="ke_${slot}" placeholder="🍽️" maxlength="8" aria-label="Emoji"><input type="text" id="kn_${slot}" placeholder="Add a choice" maxlength="40"><button class="btn go" data-kopt-add="${slot}">Add</button>${(SETUP.kidmenu || {})[slot] ? `<button class="btn edit" data-kopt-reset="${slot}">Reset to starter list</button>` : ''}</div></div>`;
  }
  function kidReq(kid, d, m) {
    if (m.id === 'tried') return 'Log a new food below';
    if (m.id === 'fruit') return `Tick a fruit in the rainbow${fvOn(kid, d, 'fr') ? ` · ${fvOn(kid, d, 'fr')} ✓` : ''}`;
    if (m.id === 'veg') return `Tick a veggie in the rainbow${fvOn(kid, d, 'vg') ? ` · ${fvOn(kid, d, 'vg')} ✓` : ''}`;
    if (m.id === 'water') return `${fmtB(kwGoal(kid))} bottles · ${fmtB(kwater(kid, d))} so far`;
    return esc(m.h || '');
  }
  function renderKids(force) {
    var ae = document.activeElement;
    if (!force && ae && ae.matches && ae.matches('#s-kids .editor input, #s-kids .editor select, #s-kids .addrow input')) return; // don't redraw under someone typing
    var kid = KIDS.find(k => k.id === KID) || KIDS[0],
      d = DAYS[sel],
      x = totalXP(kid.id),
      dx = kidDayXP(kid.id, d);
    $('kidPick').innerHTML = KIDS.map(k => `<button data-kid="${k.id}" class="${k.id === kid.id ? 'on' : ''}" style="--kc:${k.c}"><i>${k.name[0]}</i><b>${k.name}</b><small>${totalXP(k.id)} XP · ${kmFor(totalXP(k.id)).toFixed(1)} km</small></button>`).join('');
    $('kidDays').innerHTML = DAYS.map((dd, i) => `<button data-day="${i}" class="${i === sel ? 'on' : ''} ${i === todayIdx ? 'today' : ''}">${fmt(dateOf(i), {
      weekday: 'short'
    })}<small>${fmt(dateOf(i), {
      month: 'short',
      day: 'numeric'
    })}</small><span class="st">${kperfect(kid.id, dd) ? '★' : ''}</span></button>`).join('');
    var KM = kMissions(),
      got = KM.filter(m => kdone(kid.id, d, m.id)).length,
      pf = kperfect(kid.id, d),
      MX = kMaxDay();
    $('kidToday').innerHTML = `<div class="kbar"><b>${kid.name}’s ${DAYNAMES[sel]}</b><span>${dx} / ${MX} XP</span></div>
    <div class="bar kb"><i style="width:${Math.min(100, dx / (MX || 1) * 100)}%;background:${kid.c}"></i></div>
    ${kEdit ? missionEditor() : ''}<h3>Collect them all! <small>${got} of ${KM.length}</small></h3>
    <div class="ktok">${KM.map(m => {
      var on = kdone(kid.id, d, m.id);
      return `<button class="${on ? 'on' : ''}" ${m.auto ? 'data-trynow="1"' : `data-path="kxp.${kid.id}.${d}.${m.id}"`} aria-pressed="${on}"><span>${m.e}</span><b>${m.n}</b><small>${m.auto && !on ? 'Tap to try!' : '+' + m.xp}</small><em class="rq">${kidReq(kid.id, d, m)}</em></button>`;
    }).join('')}
      <div class="kcrown ${pf ? 'on' : ''}"><span>👑</span><b>${pf ? 'Perfect day!' : 'Perfect day'}</b><small>+${PERFECT_XP}</small></div></div>`;
    renderKidFV(kid, d);
    renderKidWater(kid, d);
    // food picks
    var dinner = MENU[sel] && R[MENU[sel][2]] ? R[MENU[sel][2]].n : 'Family dinner';
    $('kEdit').className = 'btn edit' + (kEdit ? ' on' : '');
    $('kEdit').textContent = kEdit ? '✓ Done editing' : '✏️ Grown-up edit';
    $('kEditNote').textContent = kEdit ? 'Change the food choices, remove stamps or undo today’s tries. Changes apply to both boys.' : '';
    if (kEdit) $('kidFood').innerHTML = ['b', 'l', 'v', 's', 't'].map(optEditor).join('');else $('kidFood').innerHTML = ['b', 'l', 'v', 's'].map(slot => {
      var cur = get(`kpick.${kid.id}.${d}.${slot}`) || '';
      return `<div class="kslot"><p class="kh">${KID_MENU[slot].t}${slot === 'v' ? ` <small>with ${esc(dinner)}</small>` : ''}</p><div class="kchoices">${kidOpts(slot).map(([n, e]) => `<button data-kpick="kpick.${kid.id}.${d}.${slot}" data-v="${esc(n)}" class="${cur === n ? 'on' : ''}" aria-pressed="${cur === n}"><span>${e}</span>${esc(n)}</button>`).join('')}</div></div>`;
    }).join('');
    // passport
    var pp = passport(kid.id).sort((a, b) => (b[1].d || '').localeCompare(a[1].d || ''));
    var today = triesOn(kid.id, d);
    $('kidTry').innerHTML = tryOpen ? tryFood ? `<div class="kpanel"><p class="kh">How was the ${esc(tryFood.n)}? ${tryFood.e}</p><div class="krate">${RATES.map(([v, e, t]) => `<button data-rate="${v}"><span>${e}</span>${t}</button>`).join('')}</div>
        <p class="key">Every try earns a stamp, even “Not yet”. Brave bites count!</p><button class="btn" id="tryBack">Back</button></div>` : `<div class="kpanel"><p class="kh">What did you try?</p><div class="kchoices">${kidOpts('t').map(([n, e]) => `<button data-tryfood="${esc(n)}" data-e="${e}"><span>${e}</span>${esc(n)}</button>`).join('')}</div>
        <div class="row"><input type="text" id="tryOther" placeholder="Something else…" style="flex:1;min-width:160px"><button class="btn go" id="tryOtherGo">Next</button><button class="btn" id="tryCancel">Cancel</button></div></div>` : `<button class="btn kbig" id="tryOpen">😋 I tried something new!</button>${today.length ? `<p class="key">Today: ${today.map(k => {
      var p = ((SETUP.passport || {})[kid.id] || {})[k];
      var r = RATES.find(x => x[0] === get(`ktry.${kid.id}.${d}.${k}`));
      return esc(p ? p.f : k) + ' ' + (r ? r[1] : '') + (kEdit ? ` <button class="x" data-untry="${k}" aria-label="Undo this try">✕</button>` : '');
    }).join(' · ')}</p>` : ''}`;
    $('kidPassport').innerHTML = `<h3>${kid.name}’s Taste Passport <small>${pp.length} stamp${pp.length === 1 ? '' : 's'}</small></h3>` + (pp.length ? `<div class="stamps">${pp.map(([k, v]) => {
      var r = RATES.find(x => x[0] === v.r);
      return `<div class="stamp" style="--kc:${kid.c}"><span>${v.e || '🍽️'}</span><b>${esc(v.f)}</b><small>${r ? r[1] + ' ' : ''}tried ${v.t || 1}×</small>${kEdit ? `<br><button class="x" data-stampdel="${k}" aria-label="Remove ${esc(v.f)} stamp">✕</button>` : ''}</div>`;
    }).join('')}</div>` : '<p class="key">No stamps yet. Try a new food to get your first one!</p>');
    // badges + chore chart
    $('kidBadges').innerHTML = `${kEdit ? pointsBreakdown(kid) : ''}<h3>Badges this week</h3>${kEdit ? badgeEditor() : ''}<div class="kbadges">${kBadges().map(b => {
      var on = kbadge(kid.id, b),
        rw = get(`kreward.${kid.id}.${b.id}`);
      return `<div class="kbadge ${on ? 'on' : ''}"><span>${esc(b.e)}</span><b>${esc(b.n)}</b><small>${esc(badgeHint(b))}</small>${on ? `<button class="rw ${rw ? 'on' : ''}" data-path="kreward.${kid.id}.${b.id}">${rw ? '✓ On chore chart' : 'Add to chore chart'}</button>` : ''}${kEdit ? badgeOverride(kid.id, b, on) : ''}</div>`;
    }).join('')}</div>
    <p class="key">Grown-ups: each badge earns a reward on ${kid.name}’s chore chart. Tap “Add to chore chart” once you’ve added it.</p>`;
  }
  var kmDraft = null,
    kbDraft = null;
  function pointsBreakdown(kid) {
    var KM = kMissions();
    var rows = DAYS.map((d, i) => {
      var items = KM.filter(m => kdone(kid.id, d, m.id)).map(m => `<span class="chipx">${esc(m.e)} ${esc(m.n)} +${+m.xp || 0}<button class="x" data-unpt="${d}.${m.id}" aria-label="Remove ${esc(m.n)} on ${DAYNAMES[i]}">✕</button></span>`);
      if (kperfect(kid.id, d)) items.push(`<span class="chipx">👑 Perfect day +${PERFECT_XP} <small style="font-weight:normal;padding-right:8px">(goes if any icon is removed)</small></span>`);
      return items.length ? `<div class="ptday"><b>${fmt(dateOf(i), {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      })}: ${kidDayXP(kid.id, d)} XP</b><div>${items.join('')}</div></div>` : '';
    }).join('');
    return `<div class="editor"><h3>Where ${kid.name}’s points came from <small>${totalXP(kid.id)} XP this week</small></h3>
    <p class="key">Points come from the daily icons, not from badges. Tap ✕ to remove an icon that was ticked by mistake. Removing a ${esc((KM.find(m => m.id === 'tried') || {
      n: 'Brave bite'
    }).n)} also undoes that day’s food tries and their passport stamps.</p>
    ${rows || '<p class="key">No points yet this week.</p>'}</div>`;
  }
  function badgeOverride(kid, b, on) {
    var o = get(`kbadgeset.${kid}.${b.id}`) || '',
      earned = kbadgeEarned(kid, b);
    var note = o === 'off' ? '<small>Taken back</small>' : o === 'on' && !earned ? '<small>Given by a grown-up</small>' : '';
    var btn = on ? `<button class="rw take" data-kbset="${b.id}" data-v="off">Take back</button>` : `<button class="rw" data-kbset="${b.id}" data-v="${o === 'off' ? '' : 'on'}">${o === 'off' ? 'Give it back' : 'Award it'}</button>`;
    return `<div class="ovr">${note}${btn}${o === 'on' ? `<button class="rw" data-kbset="${b.id}" data-v="">Undo</button>` : ''}</div>`;
  }
  function missionEditor() {
    if (!kmDraft) kmDraft = JSON.parse(JSON.stringify(kMissions()));
    return `<div class="editor"><h3>Edit the daily icons</h3><p class="key">Change the picture, name, description or points. Remove any, or add your own. The first starter icon (Brave bite) ticks itself when a new food is logged, whatever you rename it.</p>
    ${kmDraft.map((m, i) => `<div class="mrow"><input class="emo" data-km="${i}.e" value="${esc(m.e)}" maxlength="8" aria-label="Emoji"><input type="text" data-km="${i}.n" value="${esc(m.n)}" aria-label="Name" maxlength="30"><input type="text" data-km="${i}.h" value="${esc(m.h || '')}" placeholder="What to do" aria-label="Description" maxlength="80"><label class="pts"><input type="number" inputmode="numeric" min="0" max="100" data-km="${i}.xp" value="${+m.xp || 0}" aria-label="Points"> pts</label><button class="x" data-kmdel="${i}" aria-label="Remove ${esc(m.n)}">✕</button></div>`).join('')}
    <p class="key" id="kmMsg"></p><div class="row"><button class="btn" id="kmAdd">+ Add an icon</button><button class="btn go" id="kmSave">Save icons</button>${SETUP.kmissions ? '<button class="btn" id="kmReset">Reset to starter icons</button>' : ''}</div></div>`;
  }
  function badgeEditor() {
    if (!kbDraft) kbDraft = JSON.parse(JSON.stringify(kBadges()));
    var KM = kMissions();
    return `<div class="editor"><h3>Edit the badges</h3><p class="key">Each badge can be won once a week. Change what it takes, rename it, remove it or add new ones.</p>
    ${kbDraft.map((b, i) => `<div class="mrow"><input class="emo" data-kb="${i}.e" value="${esc(b.e)}" maxlength="8" aria-label="Emoji"><input type="text" data-kb="${i}.n" value="${esc(b.n)}" aria-label="Badge name" maxlength="30">
      <select data-kb="${i}.type" aria-label="What it takes">${Object.keys(BTYPES).map(k => `<option value="${k}" ${k === b.type ? 'selected' : ''}>${BTYPES[k]}</option>`).join('')}</select>
      ${b.type === 'days' ? `<select data-kb="${i}.mission" aria-label="Which icon">${KM.map(m => `<option value="${m.id}" ${m.id === b.mission ? 'selected' : ''}>${esc(m.e + ' ' + m.n)}</option>`).join('')}</select>` : ''}
      ${b.type === 'finish' ? '' : `<label class="pts"><input type="number" inputmode="numeric" min="1" max="${b.type === 'tries' ? 50 : 7}" data-kb="${i}.target" value="${+b.target || 1}" aria-label="How many"> ${b.type === 'tries' ? 'foods' : 'days'}</label>`}
      <button class="x" data-kbdel="${i}" aria-label="Remove ${esc(b.n)}">✕</button></div>`).join('')}
    <div class="row"><button class="btn" id="kbAdd">+ Add a badge</button><button class="btn go" id="kbSave">Save badges</button>${SETUP.kbadges ? '<button class="btn" id="kbReset">Reset to starter badges</button>' : ''}</div></div>`;
  }
  document.addEventListener('input', e => {
    var ds = e.target.dataset || {},
      v = e.target.value;
    if (ds.km && kmDraft) {
      var [i, f] = ds.km.split('.');
      kmDraft[+i][f] = f === 'xp' ? Math.max(0, Math.min(100, +v || 0)) : v;
      return;
    }
    if (ds.kb && kbDraft) {
      var [_i, _f] = ds.kb.split('.');
      var b = kbDraft[+_i];
      b[_f] = _f === 'target' ? Math.max(1, +v || 1) : v;
      if (_f === 'type') {
        if (v === 'days' && !b.mission) b.mission = kMissions()[0].id;
        if (v !== 'finish' && !b.target) b.target = 1;
        renderKids(true);
      }
    }
  });
  document.addEventListener('click', e => {
    var t = e.target.closest('button');
    if (!t || !t.closest('#s-kids')) return;
    var ds = t.dataset;
    if (ds.kw) {
      var p = `kwater.${KID}.${DAYS[sel]}`,
        v = +ds.kw,
        cur = kwater(KID, DAYS[sel]);
      put(p, cur === v ? v - 0.5 : cur === v - 0.5 ? v - 1 : v);
      return;
    }
    if (t.id === 'kwGoalSave') {
      var g = {};
      KIDS.forEach(k => {
        g[k.id] = Math.max(0.5, Math.min(8, Math.round((+$('kwg_' + k.id).value || KW_DEFAULT[k.id]) * 2) / 2));
      });
      putSetup('kwgoals', g);
      putSetup('kwsize', Math.max(100, +$('kwSize').value || 750));
      return;
    }
    if (ds.unpt) {
      var [d, id] = ds.unpt.split('.');
      if (id === 'tried') {
        triesOn(KID, d).forEach(k => {
          var p = ((SETUP.passport || {})[KID] || {})[k];
          put(`ktry.${KID}.${d}.${k}`, '');
          if (p) putSetup(`passport.${KID}.${k}`, (p.t || 1) <= 1 ? null : Object.assign({}, p, {
            t: p.t - 1
          }));
        });
      } else if (id === 'water') putMany({
        [`kxp.${KID}.${d}.water`]: false,
        [`kwater.${KID}.${d}`]: 0
      });else if (id === 'fruit' || id === 'veg') {
        var o = {
          [`kxp.${KID}.${d}.${id}`]: false
        };
        RAINBOW.forEach(c => rbItems(c).forEach(([n,, ty]) => {
          if (ty === (id === 'fruit' ? 'f' : 'v')) o[`kfv.${KID}.${d}.${fkey(n)}`] = false;
        }));
        putMany(o);
      } else put(`kxp.${KID}.${d}.${id}`, false);
      return;
    }
    if (ds.kbset) {
      var _p = `kbadgeset.${KID}.${ds.kbset}`;
      put(_p, ds.v === 'off' ? 'off' : ds.v === 'on' ? 'on' : '');
      if (ds.v === 'off') put(`kreward.${KID}.${ds.kbset}`, false);
      return;
    }
    if (t.id === 'kmAdd') {
      kmDraft.push({
        id: 'm' + Date.now().toString(36),
        e: '⭐',
        n: 'New icon',
        h: '',
        xp: 10
      });
      renderKids();
      return;
    }
    if (ds.kmdel) {
      kmDraft.splice(+ds.kmdel, 1);
      renderKids();
      return;
    }
    if (t.id === 'kmSave') {
      var a = kmDraft.filter(m => String(m.n).trim());
      if (!a.length) {
        $('kmMsg').textContent = 'Keep at least one icon.';
        return;
      }
      putSetup('kmissions', a.map(m => ({
        id: m.id,
        e: String(m.e || '⭐').trim(),
        n: String(m.n).trim(),
        h: String(m.h || '').trim(),
        xp: +m.xp || 0,
        auto: m.id === 'tried' || undefined
      })).map(m => (m.auto === undefined && delete m.auto, m)));
      kmDraft = null;
      return;
    }
    if (t.id === 'kmReset') {
      putSetup('kmissions', null);
      kmDraft = null;
      return;
    }
    if (t.id === 'kbAdd') {
      kbDraft.push({
        id: 'b' + Date.now().toString(36),
        e: '🏅',
        n: 'New badge',
        type: 'days',
        mission: kMissions()[0].id,
        target: 3
      });
      renderKids();
      return;
    }
    if (ds.kbdel) {
      kbDraft.splice(+ds.kbdel, 1);
      renderKids();
      return;
    }
    if (t.id === 'kbSave') {
      putSetup('kbadges', kbDraft.filter(b => String(b.n).trim()).map(b => {
        var o = {
          id: b.id,
          e: String(b.e || '🏅').trim(),
          n: String(b.n).trim(),
          type: b.type
        };
        if (b.type === 'days') o.mission = b.mission;
        if (b.type !== 'finish') o.target = +b.target || 1;
        return o;
      }));
      kbDraft = null;
      return;
    }
    if (t.id === 'kbReset') {
      putSetup('kbadges', null);
      kbDraft = null;
      return;
    }
  });
  var BOTTLE = on => `<svg viewBox="0 0 24 40" width="28" height="46" aria-hidden="true"><rect x="8" y="1.5" width="8" height="5" rx="1.5" fill="${on ? '#1d6fb8' : '#c3ccd8'}"/><path d="M8 6.5h8v3l3 4v22a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-22l3-4Z" fill="${on ? '#4ea8de' : '#fff'}" stroke="${on ? '#1d6fb8' : '#b8c4d4'}" stroke-width="1.6"/>${on ? '<path d="M7 20h10M7 25h10" stroke="#bfe3fa" stroke-width="1.4"/>' : ''}</svg>`;
  // bottle drawing filled to a fraction (0, 0.5 or 1)
  var BOTTLEF = f => {
    var id = 'bf' + Math.round(f * 100),
      on = f > 0,
      stop = (1 - f) * 100;
    return `<svg viewBox="0 0 24 40" width="28" height="46" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="${stop}%" stop-color="#fff"/><stop offset="${stop}%" stop-color="#4ea8de"/></linearGradient></defs><rect x="8" y="1.5" width="8" height="5" rx="1.5" fill="${on ? '#1d6fb8' : '#c3ccd8'}"/><path d="M8 6.5h8v3l3 4v22a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-22l3-4Z" fill="url(#${id})" stroke="${on ? '#1d6fb8' : '#b8c4d4'}" stroke-width="1.6"/></svg>`;
  };
  var fmtB = n => (Math.round(n * 2) / 2).toString().replace('.5', '½').replace(/^0½/, '½');
  function renderKidWater(kid, d) {
    var n = kwater(kid.id, d),
      g = kwGoal(kid.id),
      sz = kwSize(),
      a = document.activeElement;
    if (a && (a.id === 'kwNum' || /^kwg_|kwSize/.test(a.id))) return; // don't redraw under someone typing
    var show = Math.min(8, Math.max(Math.ceil(g) + 1, Math.ceil(n) + 1, 3)),
      L = x => (x * sz / 1000).toFixed(1).replace(/\.0$/, '');
    $('kidWater').innerHTML = `<div class="kwater"><div class="bottles">${Array.from({
      length: show
    }, (_, i) => {
      var f = Math.max(0, Math.min(1, n - i));
      return `<button class="bt ${f ? 'on' : ''}" data-kw="${i + 1}" aria-label="${i + 1} bottle${i ? 's' : ''}">${BOTTLEF(f)}</button>`;
    }).join('')}</div>
    <div class="kwrow"><b>${fmtB(n)} of ${fmtB(g)} bottle${g > 1 ? 's' : ''} · ${L(n)} of ${L(g)} L${n >= g ? ' 💧 Done!' : ''}</b><label class="kwin">or type how many <input type="number" id="kwNum" inputmode="decimal" min="0" max="20" step="0.5" value="${n || ''}" placeholder="0"></label></div>
    <p class="key" style="margin:4px 0 0">Tap a bottle once for full, again for half.</p>
    ${kEdit ? `<div class="kwrow"><label class="kwin">Bottle size <input type="number" id="kwSize" min="100" step="50" value="${sz}"> ml</label>${KIDS.map(k => `<label class="kwin">${k.name}'s goal <input type="number" id="kwg_${k.id}" min="0.5" max="8" step="0.5" value="${kwGoal(k.id)}"> bottles</label>`).join('')}<button class="btn go" id="kwGoalSave">Save</button></div>` : ''}</div>`;
  }
  var rbOpen = {};
  function renderKidFV(kid, d) {
    var marked = rbMarked(kid.id, d),
      nc = marked.filter(a => a.length).length;
    var dots = RAINBOW.map((c, i) => `<span class="rbdot ${marked[i].length ? 'on' : ''}" style="--c:${c.col}" title="${c.t}"></span>`).join('');
    $('kidFV').innerHTML = `<div class="rbhead"><div class="rbdots">${dots}</div><b>${nc === 5 ? 'All 5 colours today! 🌈' : `${nc} of 5 colours today`}</b></div>
    <p class="key">Tap everything you ate today. Any fruit collects 🍎 Fruit, any veggie collects 🥦 Veggie.</p>` + RAINBOW.map((c, ci) => {
      var items = rbItems(c),
        on = marked[ci].length,
        open = rbOpen[c.id] || kEdit;
      var tiles = items.map(([nm, e, ty], ii) => {
        var p = `kfv.${kid.id}.${d}.${fkey(nm)}`,
          sel2 = !!get(p);
        return `<div class="fvw"><button class="fv ${sel2 ? 'on' : ''}" data-path="${p}" aria-pressed="${sel2}" style="--c:${c.col}"><span>${rbPic(e, c.col, nm)}</span>${esc(nm)}</button>${kEdit ? `<button class="x" data-rbdel="${c.id}" data-i="${ii}" aria-label="Remove ${esc(nm)}">✕</button>` : ''}</div>`;
      }).join('');
      return `<div class="rbsec" style="--c:${c.col}"><div class="rbbar"><b>${c.t}</b><span>${on ? `${on} ✓` : ''}</span></div>
        <div class="rbstrip ${open ? 'open' : ''}">${tiles}</div>
        ${kEdit ? `<div class="addrow"><input class="emo" type="text" id="rbe_${c.id}" placeholder="🍽️" maxlength="8" aria-label="Emoji (optional)"><input type="text" id="rbn_${c.id}" placeholder="Add a food" maxlength="30"><select id="rbt_${c.id}" aria-label="Fruit or veggie"><option value="f">Fruit</option><option value="v">Veggie</option><option value="o">Other</option></select><button class="btn go" data-rbadd="${c.id}">Add</button>${(SETUP.rainbow || {})[c.id] ? `<button class="btn edit" data-rbreset="${c.id}">Reset</button>` : ''}</div>` : `<button class="mini" data-rbmore="${c.id}">${open ? 'Show less' : `Show all ${items.length}`}</button>`}</div>`;
    }).join('') + `<p class="kh" style="margin-top:14px">Or just tap a box</p><div class="simplefv">${[['fruit', '🍎', 'I ate a fruit'], ['veg', '🥦', 'I ate a veggie']].map(([id, e, t]) => {
      var on = kdone(kid.id, d, id),
        viaRb = on && !get(`kxp.${kid.id}.${d}.${id}`);
      return `<button class="sbox ${on ? 'on' : ''}" ${viaRb ? 'aria-disabled="true"' : `data-path="kxp.${kid.id}.${d}.${id}"`} aria-pressed="${on}"><span>${e}</span><b>${t}</b><small>${on ? 'Done! ✓' : 'Tap me'}</small></button>`;
    }).join('')}</div>`;
  }
  function logTry(rate) {
    var kid = KID,
      d = DAYS[sel],
      k = fkey(tryFood.n),
      already = get(`ktry.${kid}.${d}.${k}`);
    var p = ((SETUP.passport || {})[kid] || {})[k] || {};
    put(`ktry.${kid}.${d}.${k}`, rate);
    putSetup(`passport.${kid}.${k}`, {
      f: tryFood.n,
      e: tryFood.e,
      t: (p.t || 0) + (already ? 0 : 1),
      r: rate,
      d: p.d || iso(dateOf(sel))
    });
    tryOpen = false;
    tryFood = null;
    renderKids();
  }
  document.addEventListener('click', e => {
    var t = e.target.closest('button');
    if (!t || !t.closest('#s-kids')) return;
    var ds = t.dataset;
    if (t.id === 'kEdit') {
      kEdit = !kEdit;
      tryOpen = false;
      kmDraft = null;
      kbDraft = null;
      renderKids();
      return;
    }
    if (ds.koptDel) {
      var a = kidOpts(ds.koptDel).slice();
      a.splice(+ds.i, 1);
      saveKidOpts(ds.koptDel, a);
      return;
    }
    if (ds.rbmore) {
      rbOpen[ds.rbmore] = !rbOpen[ds.rbmore];
      renderKids(true);
      return;
    }
    if (ds.rbdel) {
      var c = RAINBOW.find(x => x.id === ds.rbdel),
        _a = rbItems(c).slice();
      _a.splice(+ds.i, 1);
      putSetup('rainbow.' + c.id, _a.map(([n, e, t]) => ({
        n,
        e,
        t
      })));
      return;
    }
    if (ds.rbadd) {
      var _c = RAINBOW.find(x => x.id === ds.rbadd),
        n = $('rbn_' + _c.id).value.trim();
      if (!n) return;
      putSetup('rainbow.' + _c.id, rbItems(_c).concat([[n.slice(0, 30), $('rbe_' + _c.id).value.trim(), $('rbt_' + _c.id).value]]).map(([n2, e, t]) => ({
        n: n2,
        e,
        t
      })));
      return;
    }
    if (ds.rbreset) {
      putSetup('rainbow.' + ds.rbreset, null);
      return;
    }
    if (ds.koptAdd) {
      var sl = ds.koptAdd,
        _n = $('kn_' + sl).value.trim(),
        e2 = $('ke_' + sl).value.trim() || '🍽️';
      if (!_n) return;
      saveKidOpts(sl, kidOpts(sl).concat([[_n.slice(0, 40), e2]]));
      return;
    }
    if (ds.koptReset) {
      putSetup('kidmenu.' + ds.koptReset, null);
      return;
    }
    if (ds.stampdel) {
      putSetup(`passport.${KID}.${ds.stampdel}`, null);
      return;
    }
    if (ds.untry) {
      var d = DAYS[sel],
        k = ds.untry,
        p = ((SETUP.passport || {})[KID] || {})[k];
      put(`ktry.${KID}.${d}.${k}`, '');
      if (p) putSetup(`passport.${KID}.${k}`, (p.t || 1) <= 1 ? null : Object.assign({}, p, {
        t: p.t - 1
      }));
      return;
    }
    if (ds.kid) {
      KID = ds.kid;
      lsSet('levelup_kid', {
        id: KID
      });
      tryOpen = false;
      tryFood = null;
      renderKids();
      return;
    }
    if (ds.kpick) {
      put(ds.kpick, get(ds.kpick) === ds.v ? '' : ds.v);
      return;
    }
    if (t.id === 'tryOpen' || ds.trynow) {
      tryOpen = true;
      tryFood = null;
      renderKids();
      $('kidTry').scrollIntoView({
        block: 'center',
        behavior: 'smooth'
      });
      return;
    }
    if (t.id === 'tryCancel') {
      tryOpen = false;
      renderKids();
      return;
    }
    if (t.id === 'tryBack') {
      tryFood = null;
      renderKids();
      return;
    }
    if (ds.tryfood) {
      tryFood = {
        n: ds.tryfood,
        e: ds.e
      };
      renderKids();
      return;
    }
    if (t.id === 'tryOtherGo') {
      var v = $('tryOther').value.trim();
      if (v) {
        tryFood = {
          n: v.slice(0, 40),
          e: '🍽️'
        };
        renderKids();
      }
      return;
    }
    if (ds.rate) {
      logTry(ds.rate);
      return;
    }
  });
  function renderKidGroceries() {
    var c = {};
    KIDS.forEach(k => DAYS.forEach(d => ['b', 'l', 'v', 's'].forEach(sl => {
      var v = get(`kpick.${k.id}.${d}.${sl}`);
      if (v) c[v] = (c[v] || 0) + 1;
    })));
    var ks = Object.keys(c);
    $('gKids').innerHTML = ks.length ? `<div class="kidsum"><h3>For Ethan and Fynn’s picks</h3><p style="margin:0">${ks.map(k => `${esc(k)} ×${c[k]}`).join(' · ')}</p></div>` : '';
  }
  function renderCalLinks() {
    var el = $('calLinks');
    if (el) el.innerHTML = PEOPLE.map(p => `<b>${p.name}:</b> ${esc(location.origin + location.pathname)}#cal-${p.id}-0000`).join('<br>');
  }
  /* ---------- Fitbit (Google Health API) ---------- */
  // Each of you taps "Sync my Fitbit"; Google asks you to approve; this page then reads the week's data
  // straight from Google (nothing goes through any other server) and saves a summary to the shared week.
  var FIT_SCOPES = ['activity_and_fitness', 'health_metrics_and_measurements', 'sleep', 'nutrition'].map(s => `https://www.googleapis.com/auth/googlehealth.${s}.readonly`).join(' ');
  var HAPI = 'https://health.googleapis.com/v4/users/me/dataTypes/';
  var FIT_DEFAULTS = {
    steps: 7500,
    azm: 20,
    sleep: 7,
    water: 2,
    boss: 15,
    bottle: 500
  };
  var fitCfg = () => SETUP.fitbit || {};
  var fitTh = () => Object.assign({}, FIT_DEFAULTS, fitCfg().th || {});
  var ME = lsGet('levelup_me', {
      id: ''
    }).id,
    fitBusy = false,
    fitMsg = '',
    fitOpen = false,
    fitToken = null,
    fitExp = 0,
    fitAutoAt = 0;
  {
    var tk = lsGet('levelup_fittok', {});
    if (tk.t && tk.exp > Date.now() + 60000) {
      fitToken = tk.t;
      fitExp = tk.exp;
    }
  }
  var tokenOk = () => fitToken && Date.now() < fitExp - 60000;
  function putMany(obj) {
    // several changes at once: one redraw, one save
    xpWatch = xpWatch || Object.fromEntries(FAMILY.map(q => [q.id, totalXP(q.id)]));
    var merged = {};
    Object.keys(obj).forEach(p => {
      setLocal(p, obj[p]);
      merged = deepMerge(merged, nest(p, obj[p]));
    });
    cache();
    renderAll();
    if (docRef) docRef.set(merged, {
      merge: true
    }).catch(err => offline(err));else {
      pending = deepMerge(pending, merged);
      savePending();
    }
    xpGain();
  }
  function getToken(clientId) {
    return new Promise((res, rej) => {
      if (fitToken && Date.now() < fitExp - 60000) return res(fitToken);
      if (!window.google || !google.accounts || !google.accounts.oauth2) return rej(new Error('Google sign-in did not load. Check your connection and try again.'));
      var tc = google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: FIT_SCOPES,
        callback: r => {
          if (r.error) return rej(new Error(r.error_description || r.error));
          fitToken = r.access_token;
          fitExp = Date.now() + (+r.expires_in || 3600) * 1000;
          lsSet('levelup_fittok', {
            t: fitToken,
            exp: fitExp
          });
          res(fitToken);
        },
        error_callback: e => rej(new Error(e && e.type === 'popup_closed' ? 'The Google window was closed before finishing.' : e && (e.message || e.type) || 'Sign-in was cancelled.'))
      });
      tc.requestAccessToken({
        prompt: ''
      });
    });
  }
  async function hreq(path, token, body) {
    var r = await fetch(HAPI + path, body ? {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    } : {
      headers: {
        Authorization: 'Bearer ' + token
      }
    });
    if (!r.ok) {
      var t = '';
      try {
        t = (await r.json()).error.message;
      } catch (e) {}
      throw new Error(`${path.split('/')[0]}: ${r.status}${t ? ' ' + t : ''}`);
    }
    return r.json();
  }
  var civ = d => ({
    date: {
      year: d.getFullYear(),
      month: d.getMonth() + 1,
      day: d.getDate()
    }
  });
  var dayFromYMD = o => o && o.year ? DAYS[Math.round((new Date(o.year, o.month - 1, o.day) - START) / 864e5)] : undefined;
  var dayFromTime = t => {
    if (!t) return;
    var x = new Date(t);
    return DAYS[Math.floor((new Date(x.getFullYear(), x.getMonth(), x.getDate()) - START) / 864e5)];
  };
  function leaves(o, path, out) {
    out = out || [];
    if (o && typeof o === 'object') {
      for (var k in o) leaves(o[k], path ? path + '.' + k : k, out);
    } else if (o !== null && o !== '' && typeof o !== 'boolean' && !isNaN(+o)) out.push([path, +o]);
    return out;
  }
  function pick(o, re, not) {
    var l = leaves(o).filter(([p]) => re.test(p) && !(not && not.test(p)));
    return l.length ? l[0][1] : null;
  }
  var valueOf = p => {
    var e = Object.entries(p).find(([k, v]) => !/^civil/i.test(k) && v && typeof v === 'object');
    return e ? e[1] : {};
  };
  async function rollup(type, token) {
    var j = await hreq(type + '/dataPoints:dailyRollUp', token, {
      range: {
        start: civ(START),
        end: civ(addDays(START, 7))
      },
      windowSizeDays: 1
    });
    return (j.rollupDataPoints || []).map(p => ({
      d: dayFromYMD(p.civilStartTime && p.civilStartTime.date),
      v: valueOf(p)
    })).filter(x => x.d);
  }
  var ymd = d => iso(d);
  async function fitSync(pid, silent) {
    var cid = (fitCfg().clientId || '').trim();
    if (!cid) {
      if (!silent) {
        fitOpen = true;
        renderFit();
      }
      return;
    }
    if (silent && !tokenOk()) return;
    fitBusy = true;
    fitMsg = silent ? 'Updating from Fitbit…' : 'Asking Google…';
    renderFit();
    var token;
    try {
      token = await getToken(cid);
    } catch (e) {
      fitBusy = false;
      fitMsg = '⚠️ ' + e.message;
      renderFit();
      return;
    }
    fitAutoAt = Date.now();
    fitMsg = 'Reading your Fitbit data…';
    renderFit();
    var D = {},
      errs = [],
      diag = {};
    DAYS.forEach(d => {
      D[d] = {};
    });
    var S0 = ymd(START),
      S7 = ymd(addDays(START, 7)),
      S8 = ymd(addDays(START, 8));
    var jobs = [rollup('steps', token).then(a => a.forEach(x => {
      var c1 = pick(x.v, /count/i);
      D[x.d].steps = c1 != null ? c1 : pick(x.v, /./);
    })), rollup('active-zone-minutes', token).then(a => a.forEach(x => {
      var s = leaves(x.v).filter(([p]) => /sum|minutes/i.test(p)).reduce((t, [, n]) => t + n, 0);
      D[x.d].azm = Math.round(s);
    })),
    // water and food: add up each logged entry ourselves (amountConsumed.milliliters / energy.kcal)
    hreq('hydration-log/dataPoints?pageSize=1000', token).then(j => {
      var c = 0;
      (j.dataPoints || []).forEach(p => {
        var h = p.hydrationLog || valueOf(p),
          iv = h.interval || {},
          d = dayFromYMD(iv.civilStartTime && iv.civilStartTime.date) || dayFromTime(iv.startTime || p.sampleTime && p.sampleTime.physicalTime);
        var ml = h.amountConsumed && h.amountConsumed.milliliters != null ? +h.amountConsumed.milliliters : pick(h, /millilit/i);
        if (d && ml != null) {
          D[d].water = (D[d].water || 0) + ml;
          c++;
        }
      });
      diag.water = c;
    }), hreq('nutrition-log/dataPoints?pageSize=1000', token).then(j => {
      var c = 0;
      (j.dataPoints || []).forEach(p => {
        var nl = p.nutritionLog || valueOf(p),
          iv = nl.interval || {},
          d = dayFromYMD(iv.civilStartTime && iv.civilStartTime.date) || dayFromTime(iv.startTime);
        var k = nl.energy && nl.energy.kcal != null ? +nl.energy.kcal : null;
        if (d && k != null) {
          D[d].kcal = (D[d].kcal || 0) + k;
          c++;
        }
      });
      diag.food = c;
    }), hreq(`sleep/dataPoints?pageSize=25&filter=${encodeURIComponent(`sleep.interval.civil_end_time >= "${S0}" AND sleep.interval.civil_end_time < "${S8}"`)}`, token).then(j => (j.dataPoints || []).forEach(p => {
      var s = p.sleep || valueOf(p),
        iv = s.interval || {},
        d = dayFromYMD(iv.civilEndTime && iv.civilEndTime.date) || dayFromTime(iv.endTime);
      var m = s.summary && s.summary.minutesAsleep != null ? +s.summary.minutesAsleep : null;
      if (d && m != null) D[d].sleep = (D[d].sleep || 0) + m;
    })), hreq(`exercise/dataPoints?pageSize=25&filter=${encodeURIComponent(`exercise.interval.civil_start_time >= "${S0}" AND exercise.interval.civil_start_time < "${S7}"`)}`, token).then(j => (j.dataPoints || []).forEach(p => {
      var s = p.exercise || valueOf(p),
        iv = s.interval || {},
        d = dayFromYMD(iv.civilStartTime && iv.civilStartTime.date) || dayFromTime(iv.startTime);
      var min = iv.startTime && iv.endTime ? Math.round((new Date(iv.endTime) - new Date(iv.startTime)) / 60000) : 0;
      if (d) {
        D[d].ex = (D[d].ex || 0) + 1;
        D[d].exMin = (D[d].exMin || 0) + min;
      }
    })), hreq('daily-resting-heart-rate/dataPoints?pageSize=31', token).then(j => (j.dataPoints || []).forEach(p => {
      var v = p.dailyRestingHeartRate || Object.values(p).find(x => x && typeof x === 'object' && x.beatsPerMinute != null);
      if (!v) return;
      var d = dayFromYMD(v.date);
      if (d) D[d].rhr = Math.round(+v.beatsPerMinute);
    }))].map(pr => pr.catch(e => errs.push(e.message)));
    await Promise.all(jobs);
    // turn the numbers into ticks (only ever adds ticks; never removes one you made)
    DAYS.forEach(d => {
      if (D[d].water != null) D[d].water = Math.round(D[d].water);
      if (D[d].kcal != null) D[d].kcal = Math.round(D[d].kcal);
    });
    lsSet('levelup_fitdiag', {
      at: Date.now(),
      water: diag.water,
      food: diag.food,
      errs
    });
    var th = fitTh(),
      out = {};
    var n = 0,
      bossDays = 0;
    DAYS.forEach(d => {
      var x = D[d];
      if (!Object.keys(x).length) return;
      n++;
      out[`fit.${pid}.${d}`] = Object.assign(x, {
        at: Date.now()
      });
      if ((x.steps || 0) >= th.steps || (x.azm || 0) >= th.azm || (x.exMin || 0) >= 20) {
        if (!get(`xp.${pid}.${d}.walk`)) {
          out[`xp.${pid}.${d}.walk`] = true;
          out[`fitxp.${pid}.${d}.walk`] = true;
        }
      }
      if ((x.sleep || 0) >= th.sleep * 60) {
        if (!get(`xp.${pid}.${d}.sleep`)) {
          out[`xp.${pid}.${d}.sleep`] = true;
          out[`fitxp.${pid}.${d}.sleep`] = true;
        }
      }
      if (x.water != null) {
        var nb = Math.floor(x.water / (th.bottle || 500) + 0.01);
        if (nb > pwater(pid, d)) out[`wbt.${pid}.${d}`] = nb;
      }
      if ((x.water || 0) >= th.water * 1000) {
        if (!get(`xp.${pid}.${d}.water`)) {
          out[`xp.${pid}.${d}.water`] = true;
          out[`fitxp.${pid}.${d}.water`] = true;
        }
      }
      if (x.kcal > 0 && (!get(`kcal.${pid}.${d}`) || ['fitbit', 'health'].includes(get(`kcalsrc.${pid}.${d}`)))) {
        out[`kcal.${pid}.${d}`] = String(x.kcal);
        out[`kcalsrc.${pid}.${d}`] = 'fitbit';
      }
      if ((x.azm || 0) >= th.boss || (x.exMin || 0) >= th.boss) bossDays++;
    });
    if (Math.min(5, bossDays) > walksDone(pid)) out[`walks.${pid}`] = Math.min(5, bossDays);
    out[`fitsync.${pid}`] = Date.now();
    putMany(out);
    fitBusy = false;
    if (errs.some(m => / 401/.test(m))) {
      fitToken = null;
      lsSet('levelup_fittok', {});
    }
    fitMsg = (n ? `✓ ${silent ? 'Updated automatically' : 'Synced'} at ${new Date().toLocaleTimeString('en-CA', {
      hour: 'numeric',
      minute: '2-digit'
    })} · ${n} day${n === 1 ? '' : 's'} for ${PEOPLE.find(p => p.id === pid).name}.` : 'Connected, but Google had no data for this week yet.') + (errs.length ? ` Some data couldn't be read: ${errs.join('; ')}` : '');
    renderFit();
  }
  function fitLine(pid, d) {
    var x = get(`fit.${pid}.${d}`);
    if (!x) return '';
    var h = m => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`,
      bits = [];
    var th = fitTh(),
      ok = c => c ? ' ✓' : '';
    if (x.steps != null) bits.push(`👟 ${Math.round(x.steps).toLocaleString('en-CA')} / ${th.steps.toLocaleString('en-CA')} steps${ok(x.steps >= th.steps)}`);
    if (x.azm != null) bits.push(`💓 ${x.azm} / ${th.azm} active zone min${ok(x.azm >= th.azm)}`);
    if (x.ex) bits.push(`🏃 ${x.ex} workout${x.ex > 1 ? 's' : ''}${x.exMin ? ` · ${x.exMin} min` : ''}`);
    if (x.sleep != null) bits.push(`😴 ${h(x.sleep)} / ${th.sleep}h asleep${ok(x.sleep >= th.sleep * 60)}`);
    if (x.rhr != null) bits.push(`❤️ ${x.rhr} bpm resting`);
    if (x.water != null) bits.push(`💧 ${(x.water / 1000).toFixed(1)} L water`);
    if (x.kcal != null) bits.push(`🍽️ ${x.kcal.toLocaleString('en-CA')} kcal logged`);
    return bits.length ? `<div class="fitline"><b>From Fitbit</b>${bits.map(b => `<span>${b}</span>`).join('')}</div>` : '';
  }
  function renderFit() {
    var el = $('fitbar');
    if (!el) return;
    var a = document.activeElement;
    if (a && a.closest && a.closest('#fitbar') && a.matches('input')) return;
    var cid = (fitCfg().clientId || '').trim(),
      th = fitTh();
    var last = ME ? get(`fitsync.${ME}`) : 0;
    var ago = last ? (() => {
      var m = Math.round((Date.now() - last) / 60000);
      return m < 1 ? 'just now' : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} days ago`;
    })() : '';
    el.innerHTML = `<div class="fitrow"><span class="fitlogo">⌚ Fitbit</span>
      ${cid ? `<span class="who">I'm ${PEOPLE.map(p => `<button data-me="${p.id}" class="${ME === p.id ? 'on' : ''}">${p.name}</button>`).join('')}</span>
      <button class="btn go" id="fitGo" ${fitBusy || !ME ? 'disabled' : ''}>${fitBusy ? 'Syncing…' : 'Sync my Fitbit'}</button>` : `<span class="key" style="margin:0">Not connected yet.</span>`}
      <button class="btn edit" id="fitSet">${fitOpen ? 'Close' : cid ? 'Settings' : 'Set up'}</button></div>
    ${fitMsg ? `<p class="key fitmsg">${esc(fitMsg)}${(() => {
      var g = lsGet('levelup_fitdiag', {});
      return g.at && /✓/.test(fitMsg) ? ` Found ${g.water || 0} water log${g.water === 1 ? '' : 's'} and ${g.food || 0} food log${g.food === 1 ? '' : 's'} this week.` : '';
    })()}</p>` : ''}${!fitMsg && ago ? `<p class="key fitmsg">Last synced ${ago}.</p>` : ''}${cid && !ME ? '<p class="key fitmsg">Tap your name first. This phone will remember it.</p>' : ''}
    ${fitOpen ? `<div class="fitset">
      <h3>Fitbit sync settings</h3>
      <p class="key">These apply to both of you. Syncing only ever adds ticks. It never removes one you made.</p>
      <div class="mrow"><label class="pts">Walk icon at <input type="number" data-fth="steps" value="${th.steps}" min="0" step="500"> steps</label><label class="pts">or <input type="number" data-fth="azm" value="${th.azm}" min="0"> active zone min</label></div>
      <div class="mrow"><label class="pts">Sleep icon at <input type="number" data-fth="sleep" value="${th.sleep}" min="0" step="0.5"> hours asleep</label><label class="pts">Hydration at <input type="number" data-fth="water" value="${th.water}" min="0" step="0.25"> litres</label><label class="pts">Bottle size <input type="number" data-fth="bottle" value="${th.bottle}" min="100" step="50"> ml</label></div>
      <div class="mrow"><label class="pts">Boss-battle walk on days with <input type="number" data-fth="boss" value="${th.boss}" min="0"> active zone min or workout min</label></div>
      <div class="row"><button class="btn go" id="fthSave">Save settings</button></div>
      <h3>Connect to Google (one time, on a computer)</h3>
      <ol class="steps">
        <li>Go to <b>console.cloud.google.com</b> and sign in with your Google account. Create a new project called <b>Level Up</b>.</li>
        <li>In <b>APIs &amp; Services → Library</b>, search for <b>Google Health API</b> and click <b>Enable</b>.</li>
        <li>Open <b>Google Auth Platform</b> (OAuth consent screen). App name: Level Up. Audience: <b>External</b>, left in <b>Testing</b>. Under <b>Test users</b>, add the Google email addresses you and Ashley use for Fitbit.</li>
        <li>Under <b>Data access</b>, add these scopes: <code>googlehealth.activity_and_fitness.readonly</code>, <code>googlehealth.health_metrics_and_measurements.readonly</code>, <code>googlehealth.sleep.readonly</code>, <code>googlehealth.nutrition.readonly</code>.</li>
        <li>Under <b>Clients</b>, create a client of type <b>Web application</b>. Add <code>${esc(location.origin)}</code> under <b>Authorized JavaScript origins</b>. Create it and copy the <b>Client ID</b> (it ends in <code>.apps.googleusercontent.com</code>). You don't need the client secret.</li>
        <li>Paste the Client ID here and save. Then each of you taps your name and <b>Sync my Fitbit</b>. Google will warn that the app isn't verified. That's expected for a private app, so tap <b>Continue</b> and allow access.</li>
      </ol>
      <div class="addrow"><input type="text" id="fitCid" placeholder="123456-abc.apps.googleusercontent.com" value="${esc(cid)}"><button class="btn go" id="fitCidSave">Save client ID</button></div>
    </div>` : ''}`;
  }
  document.addEventListener('click', e => {
    var t = e.target.closest('button');
    if (!t || !t.closest('#fitbar')) return;
    var ds = t.dataset;
    if (ds.me) {
      ME = ds.me;
      lsSet('levelup_me', {
        id: ME
      });
      fitMsg = '';
      renderFit();
      return;
    }
    if (t.id === 'fitGo') {
      if (ME) fitSync(ME);
      return;
    }
    if (t.id === 'fitSet') {
      fitOpen = !fitOpen;
      renderFit();
      return;
    }
    if (t.id === 'fitCidSave') {
      var v = $('fitCid').value.trim();
      putSetup('fitbit.clientId', v);
      fitToken = null;
      fitMsg = v ? 'Client ID saved. Tap your name, then Sync my Fitbit.' : 'Client ID removed.';
      fitOpen = !v;
      renderFit();
      return;
    }
    if (t.id === 'fthSave') {
      var th = {};
      document.querySelectorAll('[data-fth]').forEach(i => {
        th[i.dataset.fth] = Math.max(0, +i.value || 0);
      });
      putSetup('fitbit.th', th);
      fitMsg = 'Settings saved. They apply from the next sync.';
      renderFit();
      return;
    }
  });

  /* ---------- one-tap plan updates prepared by Claude ---------- */
  var UPDATES = [{
    id: 'w1-lachlan-2026-11-29',
    week: 'week1',
    title: 'Your Week 1 changes are ready',
    lines: ['Lachlan’s breakfasts: granola, yoghurt & berries Mon–Fri, peanut butter on sourdough Sat–Sun', 'Wednesday dinner: taco night (tacos for the boys, taco bowls with quinoa, raw veg, mince and chimichurri for you two)', 'Friday dinner: family pizza night', 'Sunday dinner: burger night', 'Shopping list: adds what these need and removes cod, capers, anchovies, vegetable broth and zucchini'],
    apply() {
      setPlanMeal(2, 2, 'd-tacos');
      setPlanMeal(4, 2, 'd-pizza');
      setPlanMeal(6, 2, 'd-burgers');
      var o = {};
      ['mon', 'tue', 'wed', 'thu', 'fri'].forEach(d => {
        o[`choice.lachlan.${d}.0`] = 'b-granola';
      });
      ['sat', 'sun'].forEach(d => {
        o[`choice.lachlan.${d}.0`] = 'b-pbtoast';
      });
      ['g0_8', 'g1_3', 'g3_6', 'g3_7', 'g5_7'].forEach(k => {
        o['gdel.' + k] = true;
      });
      putMany(o);
    }
  }];
  function renderUpdates() {
    var el = $('updates');
    if (!el) return;
    var u = UPDATES.find(x => x.week === WEEK && !(SETUP.applied || {})[x.id]);
    el.innerHTML = u ? `<div class="upd"><b>✨ ${esc(u.title)}</b><ul>${u.lines.map(l => `<li>${esc(l)}</li>`).join('')}</ul>
    <div class="row"><button class="btn go" data-upd="${u.id}">Apply changes</button><button class="btn" data-updskip="${u.id}">No thanks</button></div>
    <p class="key">You can change any of it afterwards by tapping the meal.</p></div>` : '';
  }
  document.addEventListener('click', e => {
    var t = e.target.closest('button');
    if (!t) return;
    if (t.dataset.upd) {
      var u = UPDATES.find(x => x.id === t.dataset.upd);
      u.apply();
      putSetup('applied.' + u.id, true);
      toast('Changes applied. Check the Menu and Groceries tabs.');
      return;
    }
    if (t.dataset.updskip) {
      putSetup('applied.' + t.dataset.updskip, 'skipped');
      return;
    }
  });
  function renderAll() {
    renderUpdates();
    renderFit();
    renderCalLinks();
    renderHeader();
    renderRecipes();
    renderPlan();
    renderPlayers();
    renderCards();
    checkMilestones();
    renderToday();
    renderKids();
    renderKidGroceries();
    renderMenu();
    if (sheetSlot >= 0 && !(document.activeElement && document.activeElement.closest && document.activeElement.closest('#panel input'))) renderSheet();
    renderGroceries();
    renderPrep();
    renderReview();
  }

  /* ---------- tabs ---------- */
  var TABS = ['today', 'kids', 'menu', 'recipes', 'groceries', 'prep', 'review', 'plan'];
  function importCal(h) {
    // #cal-<person>-<kcal>[-<yyyymmdd>]  e.g. #cal-lachlan-1850
    var m = /^cal-(lachlan|ashley)-(\d{1,5})(?:-(\d{8}))?$/.exec(h);
    if (!m) return false;
    var pid = m[1],
      kcal = +m[2],
      ds = m[3],
      now = new Date();
    var day = ds ? new Date(+ds.slice(0, 4), +ds.slice(4, 6) - 1, +ds.slice(6, 8)) : new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var w = allWeeks().find(x => day >= pd(x.start) && day < addDays(pd(x.start), 7));
    var who = PEOPLE.find(p => p.id === pid).name;
    if (!w) {
      toast(`No planned week covers ${fmt(day, {
        month: 'short',
        day: 'numeric'
      })}, so the calories weren't saved.`);
      return true;
    }
    if (w.id !== WEEK) selectWeek(w.id);
    var d = DAYS[Math.round((day - pd(w.start)) / 864e5)];
    put(`kcal.${pid}.${d}`, String(kcal));
    put(`kcalsrc.${pid}.${d}`, 'health');
    sel = DAYS.indexOf(d);
    renderAll();
    toast(`Saved ${kcal.toLocaleString('en-CA')} kcal for ${who} on ${fmt(day, {
      weekday: 'long'
    })} from Apple Health.`);
    return true;
  }
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toast.tm);
    toast.tm = setTimeout(() => t.classList.remove('on'), 5000);
  }
  function route() {
    if (importCal(location.hash.slice(1))) {
      history.replaceState(null, '', location.pathname + '#today');
    }
    var h = location.hash.slice(1),
      t = TABS.includes(h) ? h : 'today';
    TABS.forEach(x => {
      $('s-' + x).classList.toggle('on', x === t);
    });
    document.body.classList.toggle('kidmode', t === 'kids');
    if (typeof drawTrail === 'function') setTimeout(drawTrail, 0);
    document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + t));
  }
  window.addEventListener('hashchange', route);

  /* ---------- events ---------- */
  var pendingClear = false;
  document.addEventListener('click', e => {
    if (e.target.id === 'sheet' || e.target.id === 'sheetClose') {
      closeSheet();
      return;
    }
    var t = e.target.closest('[data-log],[data-path],[data-day],[data-walk],[data-set],[data-recipe],[data-slot],[data-both],[data-reset],#gClear,#gYes');
    if (!t) return;
    if (t.dataset.log) {
      put(t.dataset.log, logOf.apply(null, t.dataset.log.split('.').slice(1)) === t.dataset.v ? '' : t.dataset.v);
      return;
    }
    if (t.dataset.slot) {
      openSheet(+t.dataset.slot);
      return;
    }
    if (t.dataset.both) {
      var k = +t.dataset.both,
        d = DAYS[sel],
        a = PEOPLE[0].id,
        b = PEOPLE[1].id;
      put(customP(b, d, k), get(customP(a, d, k)) || '');
      put(choiceP(b, d, k), get(choiceP(a, d, k)) || '');
      return;
    }
    if (t.dataset.reset) {
      var _k = +t.dataset.reset,
        _d = DAYS[sel];
      PEOPLE.forEach(p => put(choiceP(p.id, _d, _k), ''));
      return;
    }
    if (t.dataset.recipe) {
      var id = t.dataset.recipe;
      closeSheet();
      location.hash = 'recipes';
      route();
      var _d2 = $('r-' + id);
      if (_d2) {
        _d2.open = true;
        setTimeout(() => _d2.scrollIntoView({
          block: 'start',
          behavior: 'smooth'
        }), 30);
      }
      e.preventDefault();
      return;
    }
    if (t.dataset.day) {
      sel = +t.dataset.day;
      renderToday();
      renderKids();
      return;
    }
    if (t.dataset.walk) {
      var n = +t.dataset.n;
      put(`walks.${t.dataset.walk}`, walksDone(t.dataset.walk) === n ? n - 1 : n);
      return;
    }
    if (t.dataset.set) {
      put(t.dataset.set, +get(t.dataset.set) === +t.dataset.v ? 0 : +t.dataset.v);
      return;
    }
    if (t.dataset.path) {
      put(t.dataset.path, !get(t.dataset.path));
      return;
    }
    if (t.id === 'gClear') {
      pendingClear = !pendingClear;
      $('gConfirm').innerHTML = pendingClear ? '<button class="btn warn" id="gYes">Yes, clear the list</button>' : '';
      return;
    }
    if (t.id === 'gYes') {
      pendingClear = false;
      $('gConfirm').innerHTML = '';
      var g = {};
      Object.keys(GROCERIES).forEach((k, gi) => GROCERIES[k].forEach((_, ii) => g[`g${gi}_${ii}`] = false));
      put('groc', g);
    }
  });
  document.addEventListener('change', e => {
    var p = e.target.dataset && e.target.dataset.choose;
    if (!p) return;
    put(p, e.target.value === e.target.dataset.def ? '' : e.target.value);
  });
  document.addEventListener('click', e => {
    var t = e.target.closest('[data-pw]');
    if (!t) return;
    var [pid, d, n] = t.dataset.pw.split('.');
    var p = `wbt.${pid}.${d}`;
    put(p, pwater(pid, d) === +n ? +n - 1 : +n);
  });
  document.addEventListener('change', e => {
    if (e.target.id === 'kwNum') {
      var v = Math.max(0, Math.min(20, Math.round((+e.target.value || 0) * 2) / 2));
      e.target.blur();
      put(`kwater.${KID}.${DAYS[sel]}`, v);
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.id === 'kwNum') e.target.blur();
    if (e.key === 'Escape' && sheetSlot >= 0) closeSheet();
    if (e.key === 'Enter' && e.target.id === 'planOwnText') $('planOwnSave').click();
  });
  document.addEventListener('change', e => {
    var t = e.target;
    if (!t.dataset || t.dataset.plan === undefined) return;
    var k = +t.dataset.plan,
      v = t.value;
    if (v === '__own') {
      planOwn = true;
      planNew = null;
      renderSheet();
      var inp = $('planOwnText');
      if (inp) inp.focus();
      return;
    }
    if (v === '__new') {
      planOwn = false;
      planNew = {
        n: '',
        i: '',
        p: ''
      };
      renderSheet();
      $('pnName').focus();
      return;
    }
    planOwn = false;
    planNew = null;
    setPlanMeal(sel, k, v);
  });
  document.addEventListener('click', e => {
    var t = e.target.closest('button');
    if (!t) return;
    if (t.dataset.medit) {
      var [i, k] = t.dataset.medit.split('.').map(Number);
      sel = i;
      renderToday();
      renderKids();
      openSheet(k);
      return;
    }
    if (t.id === 'planOwnSave') {
      var v = $('planOwnText').value.trim();
      if (!v) return;
      planOwn = false;
      setPlanMeal(sel, sheetSlot, v.slice(0, 80));
      return;
    }
    if (t.id === 'pnCancel') {
      planNew = null;
      renderSheet();
      return;
    }
    if (t.id === 'pnSave') {
      var n = $('pnName').value.trim(),
        ing = lines($('pnIng').value);
      if (!n || !ing.length) {
        $('pnMsg').textContent = 'Add a name and at least one ingredient.';
        return;
      }
      var id = 'u' + Date.now().toString(36),
        _k2 = sheetSlot;
      putSetup('recipes.' + id, {
        g: SLOTGROUP[_k2],
        n,
        m: '',
        i: ing,
        p: $('pnMethod').value.trim(),
        hidden: null
      });
      planNew = null;
      setPlanMeal(sel, _k2, id);
      return;
    }
  });
  var timers = {};
  document.addEventListener('input', e => {
    var p = e.target.dataset && e.target.dataset.field;
    if (!p) return;
    var v = e.target.value;
    clearTimeout(timers[p]);
    timers[p] = setTimeout(() => {
      setLocal(p, v);
      cache();
      write(p, v);
      renderAll();
    }, 600);
  });
  document.addEventListener('focusout', e => {
    if (e.target.dataset && e.target.dataset.field) setTimeout(() => {
      if (!(document.activeElement && document.activeElement.dataset && document.activeElement.dataset.field)) renderAll();
    }, 700);
  });
  WEEK = currentWeekId();
  loadWeekLocal();
  applyWeek();
  route();
  renderAll();
  renderLibForm();
  startSync();
  // Fitbit: update automatically while the page is open (every 10 minutes, and whenever you come back to it),
  // as long as Google's sign-in from your last tap is still valid (about an hour).
  function fitAuto() {
    if (document.hidden || fitBusy || !ME || !(fitCfg().clientId || '').trim()) return;
    if (!tokenOk()) {
      if (get(`fitsync.${ME}`) && !fitMsg) {
        fitMsg = 'Tap Sync my Fitbit to update. Google asks for a tap about once an hour.';
        renderFit();
      }
      return;
    }
    if (Date.now() - fitAutoAt > 9 * 60000) fitSync(ME, true);
  }
  setTimeout(fitAuto, 5000);
  setInterval(fitAuto, 60000);
  // Pages left open overnight (like the wall iPad) move to the new day by themselves.
  var loadedDay = new Date().toDateString();
  function checkNewDay() {
    if (new Date().toDateString() === loadedDay) return;
    var a = document.activeElement;
    if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName)) return; // not while someone is typing
    location.reload();
  }
  setInterval(checkNewDay, 60000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) checkNewDay();
  });
  window.addEventListener('pageshow', checkNewDay);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) setTimeout(fitAuto, 1500);
  });
})();
