'use strict';
// The outdoor beats: what they play (src/beats.js), and what their notes draw on the dish (src/blooms.js).
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { openSynth, browserOptions, SAMPLE_RATE, SEED } = require('../tools/render-beats');

const source = fs.readFileSync(path.join(__dirname, '../src/beats.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, '../web/index.html'), 'utf8').replace(/<link[^>]*>/g, '')
  .replace('  // ---- go ----', 'window.inside = code => eval(code);\n  // ---- go ----');
const PIECES = ['Foxglove Horizon', 'Velvet Undergrowth', 'Cosmos Meadow'];
let browser;
before(async () => {
  const options = browserOptions();
  options.args = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'];
  browser = await chromium.launch(options);
});
after(async () => { if (browser) await browser.close(); });

// ---- the synth on its own ----

test('every note of an outdoor round is played and leaves one cue, and the older beats leave none', async () => {
  const page = await openSynth(browser, source);
  try {
    const rounds = await page.evaluate(() => BEATS.map((B, index) => {
      music.actx = new OfflineAudioContext(2, 44100, 44100); music.analyser = music.actx.createAnalyser();
      beats.built = false; bx = {}; beats.cues = [];
      const tick = beatTick; beatTick = () => {}; startBeat(index); beatTick = tick;
      const st = 60 / B.bpm / 4, cues = [];
      for (let step = 0; step < beats.bars * 16; step++) { scheduleStep(step, 0.1 + step * st); cues.push(...beats.cues.splice(0)); }
      const count = part => cues.filter(c => c.part === part).length;
      return { name: B.name, air: !!B.air, cues: cues.length,
        played: B.air && ['horn', 'sing', 'bass', 'drip', 'thrush', 'gust', 'endless'].map(count),
        written: B.air && [(B.horn || []).reduce((n, e) => n + e[2].length, 0), (B.sing || []).length, B.bass.notes.length,
          ...['drip', 'thrush', 'gust', 'endless'].map(part => (B[part] || []).length)],
        sound: cues.every((c, i) => [c.t, c.at, c.midi, c.secs, c.loud].every(Number.isFinite) && c.at >= 0 && c.at < 1 && (!i || c.t >= cues[i - 1].t)) };
    }));
    assert.deepEqual(rounds.filter(r => r.air).map(r => r.name), PIECES);
    for (const r of rounds) {
      if (!r.air) { assert.equal(r.cues, 0, r.name + ' has nothing to draw'); continue; }
      assert.deepEqual(r.played, r.written, r.name + ': horn, singing bass, bass, drops, thrushes, gusts and slides');
      assert.ok(r.sound, r.name + ': every cue has a time, a place, a pitch and a length, in order');
    }
  } finally { await page.close(); }
});

test('cues do not pile up unseen, and a long note is picked up where it was after a pause or a stall', async () => {
  const page = await openSynth(browser, source);
  try {
    const result = await page.evaluate(() => {
      music.actx = new OfflineAudioContext(2, 44100, 44100); music.analyser = music.actx.createAnalyser();
      const tick = beatTick; beatTick = () => {};
      startBeat(BEATS.findIndex(B => B.name === 'Cosmos Meadow'));
      for (let step = 0; step < 256; step++) scheduleStep(step, 0.1 + step / 8);
      const unseen = beats.cues.length;
      stopBeat(); startBeat(BEATS.findIndex(B => B.name === 'Foxglove Horizon'));
      const st = 60 / 80 / 4;
      scheduleStep(20, 0.2);   // a quarter of the way into the second bar, as after a pause
      const resumed = beats.cues.map(c => [c.part, c.midi, Math.round(c.secs / st)]);
      beats.cues = []; scheduleStep(21, 0.4);
      const next = beats.cues.length;
      // The page hangs for a second and a half just after the piece starts.
      stopBeat(); startBeat(BEATS.findIndex(B => B.name === 'Foxglove Horizon')); scheduleStep(0, 0.1); beats.cues = [];
      beats.step = 1; beats.nextT = -1.5; tick();
      const stalled = beats.cues.map(c => [c.part, c.midi, Math.round(c.secs / st)]);
      pauseBeat(); beatTick = tick;
      return { unseen, resumed, next, stalled, afterPause: beats.cues.length };
    });
    assert.ok(result.unseen <= 160, 'a hidden page must not collect cues without end');
    assert.deepEqual(result.resumed, [['bass', 29, 12], ['horn', 69, 8]], 'the drone and the held horn note come back for the time they have left');
    assert.equal(result.next, 0, 'and only once');
    assert.deepEqual(result.stalled, [['horn', 67, 6]], 'after a stall only what it swallowed comes back, not the drone that is still sounding');
    assert.equal(result.afterPause, 0);
  } finally { await page.close(); }
});

// One voice alone, dry, then how strong it is at each of these frequencies.
async function solo(page, seconds, play, analyse, given) {
  return page.evaluate(async ({ seconds, play, analyse, given, sampleRate, seed }) => {
    seedRandom(seed);
    const ac = new OfflineAudioContext(1, seconds * sampleRate, sampleRate);
    music.actx = ac; music.analyser = ac.createAnalyser(); beats.built = false; bx = {};
    beatBuild(); bx.out.disconnect(); bx.solo = level(1); bx.solo.connect(ac.destination); bx.valley = level(1); bx.echo = level(1); bx.talk = bx.solo;
    window.at = (data, f, from, to) => {
      let re = 0, im = 0; const a = Math.round(from * sampleRate), n = Math.round((to - from) * sampleRate);
      for (let i = 0; i < n; i++) { const w = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / n), p = 2 * Math.PI * f * (a + i) / sampleRate; re += data[a + i] * w * Math.cos(p); im += data[a + i] * w * Math.sin(p); }
      return Math.hypot(re, im) / n * 4;
    };
    (0, eval)(play);
    const data = (await ac.startRendering()).getChannelData(0);
    return (0, eval)('(' + analyse + ')')(data, given);
  }, { seconds, play, analyse: analyse.toString(), given, sampleRate: SAMPLE_RATE, seed: SEED });
}

test('the French horn plays in tune, and brighter the harder it is blown', async t => {
  const page = await openSynth(browser, source);
  try {
    const listen = (data, f) => {
      const cents = []; for (let c = -60; c <= 60; c += 2) cents.push([at(data, f * 2 ** (c / 1200), 0.4, 1.4), c]);
      const partials = [1, 2, 3, 4, 5, 6, 7, 8].map(n => at(data, f * n, 0.4, 1.4));
      return { cents: cents.sort((a, b) => b[0] - a[0])[0][1], high: partials.slice(3).reduce((a, b) => a + b) / partials[0], level: partials[0] };
    };
    const f = 440 * 2 ** ((60 - 69) / 12);
    const soft = await solo(page, 2, 'frenchHorn(0.05, 60, 1.6, 0.4, 0, 0)', listen, f), loud = await solo(page, 2, 'frenchHorn(0.05, 60, 1.6, 1, 0, 0)', listen, f);
    t.diagnostic(JSON.stringify({ soft, loud }));
    assert.ok(Math.abs(soft.cents) <= 10 && Math.abs(loud.cents) <= 10, 'within a tenth of a semitone of middle C');
    assert.ok(loud.level > soft.level * 1.5 && loud.high > soft.high * 1.5, 'a loud horn is louder and has more of its upper overtones');
  } finally { await page.close(); }
});

test('the talking bass opens and shuts its mouth as often as it is told to', async t => {
  const page = await openSynth(browser, source);
  try {
    const listen = (data, f) => {
      // the overtones round the lip, 1 to 2 kHz, every 20 ms of two seconds
      const loud = []; for (let s = 0.2; s < 2.2; s += 0.02) { let e = 0; for (let n = Math.ceil(1000 / f); n * f < 2000; n++) e += at(data, n * f, s, s + 0.05) ** 2; loud.push(Math.sqrt(e)); }
      const mean = loud.reduce((a, b) => a + b) / loud.length;
      const swing = hz => { let re = 0, im = 0; loud.forEach((v, i) => { re += (v - mean) * Math.cos(2 * Math.PI * hz * i * 0.02); im += (v - mean) * Math.sin(2 * Math.PI * hz * i * 0.02); }); return Math.hypot(re, im); };
      return [1, 2, 3, 4, 5, 6].map(swing);
    };
    for (const sway of [2, 4]) {
      const swings = await solo(page, 2.6, `liquidBass(0.05, 33, 2.4, 1, 0, ${sway})`, listen, 55);
      t.diagnostic(`told ${sway} a second: ` + swings.map(v => v.toFixed(2)).join(' '));
      assert.equal(swings.indexOf(Math.max(...swings)) + 1, sway);
    }
  } finally { await page.close(); }
});

// ---- the page, with a clock turned by hand ----

async function open(t) {
  // Drawn small, because only the dish itself is examined here.
  const page = await browser.newPage({ viewport: { width: 1100, height: 760 }, deviceScaleFactor: 0.25 });
  t.after(() => page.close());
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  t.after(() => assert.deepEqual(errors, []));
  // Its own address, so that the page may remember things.
  await page.route('**/*', route => route.request().url() === 'http://garden.test/' ? route.fulfill({ contentType: 'text/html', body: html }) : route.abort());
  await page.goto('http://garden.test/', { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => {
    inside('state.paused = true');   // its own frames leave the dish alone
    window.clock = { currentTime: 0, outputLatency: 0.2 };   // what is played now is heard 0.2 s from now
    window.ink = (x, y) => { const s = inside('sim'), i = Math.round(y) * s.w + Math.round(x); return s.R[i] + s.G[i] + s.Bl[i]; };
    window.mass = () => { const s = inside('sim'); let sum = 0; for (let i = 0; i < s.R.length; i++) sum += s.R[i] + s.G[i] + s.Bl[i]; return sum; };
    window.ripe = (piece, cues) => {   // an empty dish, and a piece with these cues waiting
      inside('sim').clear(); inside('blooms').length = 0;
      const beats = inside('beats'), i = inside('BEATS').findIndex(B => B.name === piece);
      inside('music').actx = clock; clock.currentTime = 0;
      Object.assign(beats, { on: true, idx: i, bars: 16, cues });
    };
    window.until = (time, fps = 60) => { while (clock.currentTime < time) { clock.currentTime = Math.min(time, clock.currentTime + 1 / fps); inside('drawNotes()'); } };
    const rounds = {};
    window.whole = piece => {   // every cue of a round, played to nobody
      if (rounds[piece]) return rounds[piece].slice();
      const B = inside('BEATS').find(B => B.name === piece), i = inside('BEATS').indexOf(B), all = [], beats = inside('beats');
      inside('music').actx = new OfflineAudioContext(2, 44100, 44100); inside('music').analyser = inside('music').actx.createAnalyser();
      Object.assign(beats, { built: false, idx: i, bars: 16, cues: [] }); inside('bx = {}; beatBuild(); openAir(BEATS[beats.idx])');
      for (let step = 0; step < 256; step++) { inside('scheduleStep')(step, 0.1 + step * 15 / B.bpm); all.push(...beats.cues.splice(0)); }
      beats.built = false; inside('bx = {}');
      return (rounds[piece] = all).slice();
    };
  });
  return page;
}

test('a horn note opens a flower when it is heard, with a petal for each step up the overtones', async t => {
  const page = await open(t);
  const flowers = await page.evaluate(() => [60, 65, 69, 72].map(midi => {
    ripe('Foxglove Horizon', [{ part: 'horn', t: 1, at: 0, midi, secs: 2, loud: 0.9, from: 0, voice: 0, echo: 9 }]);
    until(1.19); const early = mass(); until(1.25); const soon = mass(); until(2.8);
    const s = inside('sim'); let sum = 0, x = 0, y = 0, wide = 0;
    for (let i = 0; i < s.R.length; i++) { const b = s.R[i] + s.G[i] + s.Bl[i]; sum += b; x += b * (i % s.w); y += b * Math.floor(i / s.w); }
    x /= sum; y /= sum;
    for (let i = 0; i < s.R.length; i++) if (s.R[i] + s.G[i] + s.Bl[i] > 0.05) wide = Math.max(wide, Math.hypot(i % s.w - x, Math.floor(i / s.w) - y));
    let petals = 0, last = ink(x + 0.7 * wide, y) > 0.05;
    for (let a = 1; a <= 720; a++) { const now = ink(x + 0.7 * wide * Math.cos(a * Math.PI / 360), y + 0.7 * wide * Math.sin(a * Math.PI / 360)) > 0.05; if (now && !last) petals++; last = now; }
    return { early, soon: soon > 0, petals };
  }));
  // C4, F4, A4 and C5 are the 6th, 8th, 10th and 12th overtones of the horn's F1
  assert.deepEqual(flowers, [6, 8, 10, 12].map(petals => ({ early: 0, soon: true, petals })));
});

test('notes that ended while the dish was stopped are let go, and one still sounding is joined', async t => {
  const page = await open(t);
  const result = await page.evaluate(() => {
    const note = (t, secs) => ({ part: 'horn', t, at: 0, midi: 60, secs, loud: 0.9, from: 0, voice: 0, echo: 0.1 });
    ripe('Foxglove Horizon', [note(1, 2), note(3, 2), note(5, 2)]);
    clock.currentTime = 20; inside('drawNotes()'); const late = mass(), left = inside('beats').cues.length;
    ripe('Foxglove Horizon', [note(1, 2), note(18, 6)]);
    clock.currentTime = 20; inside('drawNotes()');
    return { late, left, joined: mass() > 0, blooms: inside('blooms').length };
  });
  assert.deepEqual(result, { late: 0, left: 0, joined: true, blooms: 1 });
});

test('the talking bass draws tunnels, spirals, cobwebs and honeycombs, behind the flowers', async t => {
  const page = await open(t);
  const result = await page.evaluate(() => {
    const bass = more => Object.assign({ part: 'bass', t: 1, at: 0, midi: 36, secs: 2, loud: 1, from: 0, sway: 0 }, more);
    // Go round the middle at every distance out: how many arms is the shape made of, or is it the same all the way round, and
    // which way do its arms lean?
    const shape = more => {
      ripe('Velvet Undergrowth', [bass(more)]); until(1.9);
      const w = inside('water'), power = new Array(21).fill(0), mean = []; let lean = 0, last = [0, 0];
      for (let r = 10; r < 40; r++) {
        const v = []; for (let a = 0; a < 360; a++) v.push(ink(w.x + r * Math.cos(a * Math.PI / 180), w.y + r * Math.sin(a * Math.PI / 180)));
        mean.push(v.reduce((x, y) => x + y) / 360);
        for (let n = 1; n <= 20; n++) {
          let re = 0, im = 0; v.forEach((b, a) => { re += b * Math.cos(n * a * Math.PI / 180) / 360; im -= b * Math.sin(n * a * Math.PI / 180) / 360; });
          power[n] += 2 * (re * re + im * im);
          if (n === 2) { lean += im * last[0] - re * last[1]; last = [re, im]; }
        }
      }
      const all = mean.reduce((x, y) => x + y) / mean.length, rings = mean.reduce((x, y) => x + (y - all) ** 2, 0), most = Math.max(...power);
      return { arms: most < 0.05 * rings ? 0 : power.indexOf(most), lean: Math.sign(lean) };
    };
    const seen = { struck: shape({}), up: shape({ from: 28 }), down: shape({ from: 45 }), wobble: shape({ sway: 2, secs: 1.2 }), long: shape({ sway: 2 }) };
    // a flower opens in the middle, and a bass note starts after it
    ripe('Cosmos Meadow', [{ part: 'horn', t: 1, at: 0, midi: 60, secs: 3, loud: 0.9, from: 0, voice: 0, echo: 9 }, bass({ t: 1.5 })]); until(2.5);
    const s = inside('sim'), p = inside('seatOf(openDish(), { at: 0, voice: 0 })'), i = Math.round(p.y) * s.w + Math.round(p.x), all = ink(p.x, p.y);
    return { seen, heart: [s.R[i], s.G[i], s.Bl[i]].map(v => +(v / all).toFixed(3)), meant: Array.from(inside('noteInk(67)')).map(v => +v.toFixed(3)) };
  });
  t.diagnostic(JSON.stringify(result.seen));
  assert.equal(result.seen.struck.arms, 0, 'a tunnel is the same all the way round');
  assert.equal(result.seen.up.arms, 2, 'a spiral has two arms'); assert.equal(result.seen.down.arms, 2);
  assert.equal(result.seen.up.lean, -result.seen.down.lean, 'and turns the way the note slid');
  assert.equal(result.seen.wobble.arms, 10, 'a cobweb has ten rays');
  assert.equal(result.seen.long.arms, 12, 'a honeycomb has twelve cells to a ring');
  assert.deepEqual(result.heart, result.meant, 'the heart of the flower is on top');
});

test('however fast the bass wobbles or the drum rolls, the picture swings and flares at most three times a second', async t => {
  const page = await open(t);
  const result = await page.evaluate(pieces => {
    performance.now = () => clock.currentTime * 1000;
    const most = times => Math.max(0, ...times.map(t => times.filter(u => u >= t && u < t + 1).length));
    return pieces.map(piece => {
      const cues = whole(piece), end = cues[cues.length - 1].t + 1; ripe(piece, cues);
      const flares = [], turns = [], music = inside('music'), vision = inside('vision');
      let kick = music.lastKick = -1000, way = 0, peak = vision.open;
      while (clock.currentTime < end) {
        until(clock.currentTime + 1 / 30);
        if (music.lastKick !== kick) flares.push((kick = music.lastKick) / 1000);
        const open = vision.open;   // the size of the vision: count each time it has turned back by a quarter of its swing
        if (way >= 0 && open < peak - 0.25 || way <= 0 && open > peak + 0.25) { way = Math.sign(open - peak); peak = open; turns.push(clock.currentTime); }
        else if (way * (open - peak) > 0) peak = open;
      }
      return { piece, flares: [flares.length, most(flares)], turns: [turns.length, most(turns)] };
    });
  }, PIECES);
  t.diagnostic(JSON.stringify(result));
  for (const { piece, flares, turns } of result) {
    assert.ok(flares[0] > 20 && flares[1] <= 3, piece + ': its drum flares the dish, three times a second at most');
    assert.ok((piece === 'Foxglove Horizon' ? turns[0] === 0 : turns[0] > 20) && turns[1] <= 6, piece + ': its bass opens and shuts, three times a second at most');
  }
});

test('the wind is a breeze, and carries the dish as far on a slow screen as on a fast one', async t => {
  const page = await open(t);
  const blown = await page.evaluate(() => {
    performance.now = () => clock.currentTime * 1000;
    return [30, 60, 120].map(fps => {
      ripe('Cosmos Meadow', [{ part: 'gust', t: 1, at: 0, midi: 0, secs: 2, loud: 1, way: 1 }]);
      const flow = inside('flow = createFlow(sim.w, sim.h)'); let far = 0, top = 0;
      flow.push = (x, y, dx) => { far += dx / 5; top = Math.max(top, dx * fps); };   // it is pushed in five places at once
      until(4, fps);
      return { far, top };
    });
  });
  t.diagnostic(JSON.stringify(blown));
  for (const { far, top } of blown) {
    assert.ok(Math.abs(far / blown[1].far - 1) < 0.02, 'the same distance at any frame rate');
    assert.ok(far > 30 && top < 50, 'far enough to see, and no faster than about four stripes a second');
  }
});

test('a whole round leaves every dish healthy: no scars in the heart, no new walls', async t => {
  const page = await open(t);
  for (const chem of ['garden', 'current', 'heart', 'quantum', 'mould', 'cgl']) {
    const result = await page.evaluate(chem => {
      inside(`setChemistry('${chem}')`);
      return ['Velvet Undergrowth', 'Cosmos Meadow'].map(piece => {
        const cues = whole(piece), last = cues[cues.length - 1].t; ripe(piece, cues);
        const s = inside('sim'), walls = () => ['scar', 'wall'].map(k => s[k] ? s[k].reduce((a, b) => a + (b ? 1 : 0), 0) : 0).join();
        const before = walls(), touched = () => ['R', 'G', 'Bl', 'U', 'Re', 'food'].some(k => s[k] && s[k].some(v => v !== 0));
        until(last + 1, 12);
        const cells = ['A', 'R', 'G', 'Bl', 'U', 'V', 'Re', 'Im', 'food'].filter(k => s[k]);
        return { touched: touched(), scarred: walls() !== before, finite: cells.every(k => s[k].every(Number.isFinite)), waiting: inside('beats').cues.length, same: inside('sim') === s };
      });
    }, chem);
    for (const r of result) assert.deepEqual(r, { touched: true, scarred: false, finite: true, waiting: 0, same: true }, chem);
  }
});

test('a scene suits each outdoor piece, and your own look comes back after it', async t => {
  const page = await open(t);
  const look = () => page.evaluate(() => JSON.stringify(inside(`[state.chem, state.size, state.light, MATERIALS[state.material].name, PALETTES[state.palette].name, state.chem === 'garden' ? PRESETS[state.preset].name : state.hb, state.brushHue]`)));
  const kept = () => page.evaluate(() => ['chem', 'size', 'light', 'material', 'palette'].map(k => localStorage.getItem('garden.' + k)).join());
  const choose = name => page.locator('#gardenScoreLibrary button', { hasText: name }).click();
  await page.evaluate(() => inside(`setSize('small'); setLight('lamp'); setMaterial(named(MATERIALS, 'Ice')); setPalette(2); setChemistry('heart'); state.hb = 0.044; syncUI();`));
  await page.locator('[data-tab="sound"]').click();
  const mine = await look(), remembered = await kept();
  assert.equal(await page.locator('#gardenScene').isVisible(), false, 'a recording has no scene');
  await choose('Velvet Undergrowth');
  assert.match(await page.locator('#gardenPieceArt').textContent(), /honeycombs/);
  await page.locator('#gardenScorePlay').click();
  assert.equal(await look(), mine, 'nothing changes unless asked');
  await page.locator('#gardenScene').click();
  assert.equal(await look(), JSON.stringify(['garden', 'medium', 'studio', 'Contour', 'Lineages', 'Fingerprint', null]));
  await choose('Cosmos Meadow');
  assert.equal(await look(), JSON.stringify(['garden', 'medium', 'sun', 'Glass', 'Lineages', 'Coral', null]), 'the next piece brings its own');
  assert.equal(await kept(), remembered, 'what you come back to next time is still your own');
  await choose('Dewdrop Swing');
  assert.equal(await look(), mine);
  await choose('Foxglove Horizon');
  assert.notEqual(await look(), mine);
  await page.locator('#gardenScene').click();
  assert.equal(await look(), mine);
  assert.equal(await kept(), remembered);
});

test('the scene gives back whichever dish it covered, set up as it was', async t => {
  const page = await open(t);
  await page.locator('[data-tab="sound"]').click();
  await page.locator('#gardenScoreLibrary button', { hasText: 'Velvet Undergrowth' }).click();
  // Each dish on its third preset with one dial moved off it; and the Atlas, where every cell has a feed and kill of its own.
  for (const [chem, preset, dial, value] of [['heart', 2, 'hb', 0.047], ['quantum', 2, 'qV0', 0.77], ['mould', 2, 'mso', 6], ['cgl', 1, 'cb', 1.35], ['current', 2, 'currentFlow', 1.4], ['garden', 8, 'steps', 9]]) {
    const dish = () => page.evaluate(dial => inside(`({ chem: state.chem, kind: sim.kind, atlas: state.atlas, preset: state.preset, f: state.f, k: state.k, dial: state['${dial}'] })`), dial);
    await page.evaluate(([chem, preset, dial, value]) => inside(`setChemistry('${chem}'); $('presets').children[${preset}].click(); state['${dial}'] = ${value}; syncUI();`), [chem, preset, dial, value]);
    const mine = await dish();
    assert.equal(mine.atlas, preset === 8);
    await page.locator('#gardenScene').click();
    const scene = await dish();
    assert.deepEqual([scene.chem, scene.kind, scene.atlas], ['garden', 'garden', false], 'over ' + chem);
    await page.locator('#gardenScene').click();
    assert.deepEqual(await dish(), mine);
  }
});
