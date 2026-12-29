// Notes into pictures. The outdoor pieces (src/beats.js) leave a cue for every note, and each is drawn on the dish at the
// moment it is heard, so the picture is a second score of the same music:
//   French horn     a flower opens while the note sounds, with as many petals as its step in the overtone series; the flowers
//                   take the seats of a sunflower's seeds, each 137.5 degrees round from the last, and the echo rings each one
//   singing bass    a vine growing round the dish, further out the higher it goes
//   talking bass    the shapes people see in visions, opening and shutting as the bass's mouth does (FORMS, below)
//   deep bass       turns the water
//   plucks, drops   dots and rings; a thrush crosses overhead; sticks clear the ground where the next flower goes
//   gust, slide     wind across the dish, and a slow turning of all of it for as long as the endless slide lasts
// A note's colour is Scriabin's, from the part for light in his Prometheus: notes a fifth apart are neighbours in the rainbow.
var NOTE_HUES = [0, 275, 55, 320, 195, 350, 250, 30, 295, 120, 335, 220];   // C, C sharp, D and so on up to B
var blooms = [], trail = [];

function scored() { return beats.on && !!BEATS[beats.idx].air; }
function noteInk(midi) { return huePigment(state.brushHue === null ? NOTE_HUES[midi % 12] : state.brushHue); }
// The part of the dish that nothing covers, in cells: the bench hides the right of a wide screen, and the foot of a narrow one.
function openDish() {
  var w = sim.w * atlasSpan(), h = sim.h, r = canvas.getBoundingClientRect();
  if (narrowMQ.matches && !state.focus) h *= clamp((panel.getBoundingClientRect().top - r.top) / r.height, 0.3, 1);
  return { x: w / 2, y: h / 2, rx: w * 0.42, ry: h * 0.42, least: Math.min(w, h) };
}
function spot(dish, turns, out) {
  var a = (turns - 0.25) * 2 * Math.PI;
  return { x: dish.x + dish.rx * out * Math.cos(a), y: dish.y + dish.ry * out * Math.sin(a) };
}
function seatOf(dish, c) {
  var score = BEATS[beats.idx].horn, n = c.voice, all = 0;
  score.forEach(function (e) { if ((e[0] * 16 + e[1]) / (beats.bars * 16) < c.at - 1e-6) n += e[2].length; all += e[2].length; });
  var p = spot(dish, n * 0.381966, Math.sqrt((n + 0.5) / all));
  p.room = Math.sqrt(dish.rx * dish.ry / all);
  return p;
}
// Garden and Current grow what is painted; the other dishes take a note as a ring of touches, all at once.
function grows() { return sim.kind === 'garden' || sim.kind === 'current'; }
function ring(x, y, r, n, dab, ink, from) {
  for (var k = 0; k < n; k++) { var a = (k + (from || 0)) / n * 2 * Math.PI; sim.paint(x + r * Math.cos(a), y + r * Math.sin(a), dab, false, ink); }
}
function throwNote(c, dish, p) {
  if (sim.reversed || c.secs < 0.3) return;
  var a = Math.atan2(p.y - dish.y, p.x - dish.x) + 2, m = clamp(0.2 + (c.midi - 28) / 60, 0.2, 0.85);
  sim.packet(p.x, p.y, Math.cos(a) * m, Math.sin(a) * m, state.qSigma, state.qSigma);
}

// Hold a shape on the dish for one frame. For each cell within R, shape(distance from 0 to 1, angle) says how high it stands, from 0
// for bare ground up to 1, or nothing to leave the cell as it is, and dips the brush in the ink to use. A held shape is kept short of
// food, too short to grow into its own gaps; let go of, it is the chemistry's to eat.
// With "over" set, whatever already stands higher is left standing.
var dipped = [0, 0, 0];
function hold(p, R, shape, over) {
  var w = sim.w, h = sim.h;
  for (var y = Math.ceil(p.y - R); y <= p.y + R; y++) for (var x = Math.ceil(p.x - R); x <= p.x + R; x++) {
    var dx = x - p.x, dy = y - p.y, q = Math.sqrt(dx * dx + dy * dy) / R;
    if (q > 1) continue;
    var high = shape(q, Math.atan2(dy, dx)) * 0.42, i = ((y % h) + h) % h * w + ((x % w) + w) % w;
    if (!(high >= 0) || (over && high < sim.R[i] + sim.G[i] + sim.Bl[i])) continue;
    sim.A[i] = 0.7 - high; sim.R[i] = high * dipped[0]; sim.G[i] = high * dipped[1]; sim.Bl[i] = high * dipped[2];
  }
}
function drawFlower(c, dish) {
  var p = seatOf(dish, c), petals = clamp(Math.round(hz(c.midi) / hz(29)), 3, 14), ink = noteInk(c.midi), heart = noteInk(c.from || c.midi + 7);
  if (sim.kind === 'quantum') { throwNote(c, dish, p); return null; }
  var fine = sim.scale || 1, bend = c.from ? (c.midi > c.from ? 0.6 : -0.6) : 0, echoed = false;
  // wide enough that its petals stay apart in this dish's pattern, and wider for a long or a loud note
  var R = Math.max(p.room * 1.6, petals * 2.4 * fine + 8) * (0.75 + 0.35 * c.loud) * (0.72 + 0.28 * Math.min(1, c.secs / 1.5));
  if (!grows()) { ring(p.x, p.y, R * 0.6, petals, brushRadius() * 0.7, ink); return null; }
  return function (age) {
    var open = 1 - Math.pow(1 - Math.min(1, age / Math.min(1.2, c.secs)), 2.4), turn = age * 0.35 * (bend < 0 ? -1 : 1);
    if (age < c.secs) hold(p, R * (0.3 + 0.8 * open) * (age > 0.9 ? 1 + 0.02 * Math.sin(age * 30.8) : 1), function (q, a) {
      q *= 1.1;
      dipped = q < 0.24 ? heart : ink;
      if (q < 0.24) return Math.sqrt(1 - q * q * 14);
      if (q >= 1) return 0;
      var side = (a - turn - bend * q) * petals / (2 * Math.PI), off = Math.abs(side - Math.round(side)) * 2;   // 0 down the middle of a petal, 1 between two
      off /= 0.8 * Math.pow(Math.sin(Math.PI * Math.pow((q - 0.16) / 0.84, 0.85)), 0.6);
      return off < 1 ? 0.4 + 0.6 * Math.sqrt(1 - off * off) : 0;
    });
    if (!echoed && age > c.echo) { echoed = true; ring(p.x, p.y, R * 1.2, petals, 1.5 * fine, ink, 0.5); }
    return age < Math.max(c.secs, c.echo) + 0.1;
  };
}
// The singing bass grows a vine: its tip goes four times round the dish in a piece, further out the higher it sings, and slides where
// the note slides. Every note puts out a leaf. The last few seconds of it are held; the rest is left to the chemistry.
function drawVine(c, dish) {
  var ink = noteInk(c.midi), whole = beats.bars * 240 / BEATS[beats.idx].bpm, fine = sim.scale || 1;
  function at(age) {
    var m = c.from ? c.midi + (c.from - c.midi) * Math.exp(-age / 0.07) : c.midi;
    return spot(dish, 4 * (c.at + age / whole), 0.4 + 0.62 * (m - 45) / 14 + (age > 0.4 ? 0.02 * Math.sin(age * 32) : 0));
  }
  if (sim.kind === 'quantum') { throwNote(c, dish, at(0)); return null; }
  if (!grows()) { var q = at(0); sim.paint(q.x, q.y, brushRadius(), false, ink); return null; }
  var side = Math.round(c.at * beats.bars * 16) % 4 < 2 ? 1 : -1, bud = at(0), held = 3;
  var out = Math.atan2(bud.y - dish.y, bud.x - dish.x) + side * 0.7 + (side < 0 ? Math.PI : 0);
  if (!c.from) trail = [];
  return function (age) {
    if (age >= c.secs) return false;
    var p = at(age), was = trail[trail.length - 1] || p, d = Math.sqrt((p.x - was.x) * (p.x - was.x) + (p.y - was.y) * (p.y - was.y)), n = Math.max(1, Math.ceil(d / (1.5 * fine)));
    if (d > dish.least * 0.4) { trail = []; n = 1; }
    for (var i = 1; i <= n; i++) trail.push({ x: was.x + (p.x - was.x) * i / n, y: was.y + (p.y - was.y) * i / n, t: c.t + age, ink: ink });
    if (bud) [3, 4.2, 4, 2.6, 1.4].forEach(function (r, i) {
      trail.unshift({ x: bud.x + Math.cos(out) * (i + 1) * 2.6 * fine, y: bud.y + Math.sin(out) * (i + 1) * 2.6 * fine, t: c.t + age, ink: ink, leaf: r * fine });
    });
    bud = null;
    trail = trail.filter(function (e) { e.r = e.leaf || (2.8 + 2.4 * Math.pow(Math.max(0, 1 - (c.t + age - e.t) / 0.6), 3)) * fine; return e.t > c.t + age - held; });
    trail.forEach(function (e) { hold(e, e.r + 2.5 * fine, function () { return 0; }); });   // clear a margin, then draw
    trail.forEach(function (e) { hold(e, e.r, function (q) { dipped = e.ink; return Math.sqrt(1 - q * q); }, true); });
    return true;
  };
}
// The four kinds of shape that people see in visions, whatever brings them on, were sorted by Heinrich Klüver in the 1920s: tunnels,
// spirals, cobwebs and honeycombs. Away from the middle of the view, the map from the eye to the visual cortex is close to a
// logarithm, and through it a tunnel or a spiral is plain stripes on the cortex and a honeycomb is plain hexagons. The talking bass
// draws them that way round, as waves across (log of the distance out, angle): a struck note is a tunnel, a note slid into is a
// spiral turning the way it slid, a wobble is a cobweb, which is rings crossed by rays, and a long wobble is a honeycomb. They melt
// into each other, and flow outward a ring a beat.
var FORMS = [   // [waves in every e-fold outward, arms round], for each wave
  [[15, 0]], [[13, 2]], [[13, -2]], [[13, 0], [0, 10]], [[14, 0], [-7, 12], [-7, -12]] ];
var vision = { t: 0, mix: [0, 0, 0, 0, 0], open: 0, inks: [0, 0, 0, 0, 0, 0] };
function envision(p, most, beat) {
  var top = 0, waves = [], fine = sim.scale || 1, R = most * (0.62 + 0.38 * vision.open), ink = vision.inks.slice(0, 3), ink2 = vision.inks.slice(3);
  vision.mix.forEach(function (m, i) {
    if (m > vision.mix[top]) top = i;
    if (m > 0.03) FORMS[i].forEach(function (f) { waves.push([f[0], f[1], -2 * Math.PI * beat * f[0] / FORMS[i][0][0], (i === 4 ? -0.6 : i === 3 ? 0.6 : 1) * m]); });
  });
  var lead = FORMS[top][0], base = vision.mix[4] * 0.1;
  hold(p, R + 3 * fine, function (q, a) {
    var r = q * (R + 3 * fine), u = Math.log(Math.max(r, 3) / most), s = -base;
    if (r > R) return 0;
    a += beat * Math.PI / 32;
    for (var i = 0; i < waves.length; i++) s += waves[i][3] * Math.cos(waves[i][0] * u + waves[i][1] * a + waves[i][2]);
    dipped = Math.cos((lead[0] * u + lead[1] * a) / 2 - Math.PI * beat) > 0 ? ink : ink2;
    return clamp(0.55 + 0.75 * s, 0, 1);
  });
}
// The bass turns the water too. So does the endless slide, so water adds up what they ask of it before it is pushed.
function drawBass(c, dish, water) {
  var B = BEATS[beats.idx], liquid = B.bass.kind === 'liquid', down = c.from && c.midi < c.from, way = down ? -1 : 1, ink = noteInk(c.midi), inks = [].concat(Array.from(ink), Array.from(noteInk(c.from || c.midi + 7)));
  if (sim.kind === 'quantum') { throwNote(c, dish, spot(dish, 3 * c.at, 0.4)); return null; }
  if (!grows()) { if (sim.kind !== 'heart') sim.paint(dish.x, dish.y, brushRadius() * 1.2, false, ink); return null; }
  var form = c.sway ? (c.secs > 1.4 ? 4 : 3) : c.from ? (down ? 2 : 1) : 0;
  var wide = clamp(0.36 - (c.midi - 28) * 0.009, 0.14, 0.36), most = dish.least * (0.31 - (c.midi - 28) * 0.003) * (0.75 + 0.25 * Math.min(1, c.secs));
  // A bass can wobble faster than is safe or pleasant to look at, so what is drawn swings on every second wobble, or every fourth.
  var swing = c.sway; while (swing > 2.4) swing /= 2;
  return function (age) {
    if (age >= c.secs) return false;
    var said = Math.min(0.09, c.secs * 0.35), open = c.sway ? 0.5 - 0.5 * Math.cos(2 * Math.PI * swing * age) : age < said ? age / said : Math.exp((said - age) / Math.max(0.07, c.secs * 0.3));
    var beat = c.at * beats.bars * 4 + age * B.bpm / 60, round = beat / beats.bars / 4 * 2 * Math.PI;
    water.size = wide; water.x = dish.x + dish.rx * 0.22 * Math.sin(3 * round); water.y = dish.y + dish.ry * 0.22 * Math.sin(2 * round);
    water.turn += c.sway ? 1.5 * Math.sin(2 * Math.PI * swing * age) : (liquid ? 1.3 : 0.35) * way * Math.exp(-age / 0.3);
    if (liquid) {
      // Shape, mouth and colours all ease into the next note's, so a quick run melts instead of flickering.
      var since = c.t + age - vision.t, keep = since > 0.5 ? 0 : Math.exp(-Math.max(0, since) / 0.16);
      vision.t = c.t + age; vision.open = vision.open * keep + open * (1 - keep);
      for (var i = 0; i < 5; i++) vision.mix[i] = vision.mix[i] * keep + (i === form ? 1 - keep : 0);
      for (i = 0; i < 6; i++) vision.inks[i] = vision.inks[i] * keep + inks[i] * (1 - keep);
      envision(water, most, beat);
    }
    return true;
  };
}
function drawSlide(c, dish, water) {
  return function (age) { water.turn += c.way * 0.55 * Math.min(1, age / 3, Math.max(0, c.secs - age) / 1.5); return age < c.secs; };
}
// A gentle wind, because stripes that rush past the eye are a flicker too.
function drawGust(c, dish, water) {
  return function (age) { var u = age / c.secs; if (u < 1) water.gust = { x: c.way > 0 ? u * 1.2 - 0.1 : 1.1 - u * 1.2, push: c.way * 0.8 * Math.sin(Math.PI * u) }; return u < 1; };
}
function drawThrush(c, dish) {
  var step = 0, ink = noteInk(c.midi);
  return function (age) {
    for (; step < 11 && age > step * 0.09; step++) sim.paint(dish.x + dish.rx * c.way * (0.95 - 0.11 * step), dish.y - dish.ry * (0.78 + 0.13 * Math.sin(step * 1.1)), 1.5 * (sim.scale || 1), false, ink);
    return step < 11;
  };
}
function drawDot(c, dish) {
  if (sim.kind === 'quantum' || sim.kind === 'heart') return null;   // a pluck is too light for these
  var p = spot(dish, 4 * c.at, clamp(0.5 + (c.midi - 67) / 28, 0.3, 1));
  if (c.part === 'dew') sim.paint(p.x, p.y, (grows() ? 1.9 : 1.4) * (sim.scale || 1), false, noteInk(c.midi));
  else { p = spot(dish, Math.random(), 0.3 + 0.6 * Math.random()); ring(p.x, p.y, 6 * (sim.scale || 1), 14, 1.4 * (sim.scale || 1), noteInk(c.midi)); }
  return null;
}
function drawStick(c, dish) {
  if (!grows()) return null;
  var p = spot(dish, Math.random(), Math.sqrt(Math.random()));
  sim.paint(p.x, p.y, dish.least * (0.05 + 0.05 * c.loud), true);
  return null;
}
// A drum brightens the whole dish, so however fast the roll, it does so no more than three times a second.
function drawKick(c) {
  if (performance.now() - music.lastKick < 350) return null;
  music.beat = Math.max(music.beat, c.loud); music.lastKick = performance.now(); music.flash = 1;
  if (sim.kind === 'heart') fireNode(performance.now());
  return null;
}
var DRAW = { horn: drawFlower, sing: drawVine, bass: drawBass, endless: drawSlide, gust: drawGust, thrush: drawThrush, dew: drawDot, drip: drawDot, stick: drawStick, kick: drawKick };
var water = { turn: 0, size: 0.3, x: 0, y: 0, gust: null, drawn: 0 };

// Once a frame, before the dish takes its steps: start what has just been heard, and carry on with what still sounds.
function drawNotes() {
  var ac = music.actx, heard = ac.currentTime - (ac.outputLatency || ac.baseLatency || 0), dish = openDish();
  while (beats.cues.length && beats.cues[0].t <= heard) {
    var c = beats.cues.shift(), left = c.t + Math.max(c.secs, 0.5) - heard;
    if (left < 0) continue;   // over before anyone could look: the dish was paused, or the page was hidden
    var draw = DRAW[c.part](c, dish, water);
    if (draw) blooms[c.part === 'bass' ? 'unshift' : 'push']({ t: c.t, draw: draw, on: sim });   // the bass goes behind the rest
  }
  water.turn = 0; water.gust = null; water.x = dish.x; water.y = dish.y;
  blooms = blooms.filter(function (b) { return b.on === sim && b.draw(heard - b.t); });
  // The water is pushed in cells a frame, of which a phone may draw thirty a second, or a hundred and twenty.
  var now = performance.now(), pace = clamp((now - water.drawn) * 0.06, 0.25, 2);
  water.drawn = now; water.turn *= pace;
  if (sim.kind !== 'garden' || (Math.abs(water.turn) < 0.03 && !water.gust)) return;
  if (!flow || flow.w !== sim.w || flow.h !== sim.h) flow = createFlow(sim.w, sim.h);
  if (water.gust) for (var j = 0; j < 5; j++) flow.push(water.gust.x * 2 * dish.x, (j + 0.5) / 5 * 2 * dish.y, water.gust.push * pace, Math.sin(j * 2.4 + heard * 3) * 0.3 * pace, dish.y * 0.3);
  if (Math.abs(water.turn) >= 0.03) {
    var r = dish.least * water.size;
    for (var i = 0; i < 8; i++) { var a = i / 4 * Math.PI; flow.push(water.x + r * Math.cos(a), water.y + r * Math.sin(a), -Math.sin(a) * water.turn, Math.cos(a) * water.turn, r * 0.5); }
  }
}
