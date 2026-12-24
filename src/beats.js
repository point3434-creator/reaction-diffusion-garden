  // ---- beats: original loops, synthesized live for a hypnotic garden ----
  // Nothing is sampled. Every drum, note and scratch is an oscillator or a burst of noise, shaped.
  var NOTE_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function N(s) {
    if (typeof s === 'number') return s;
    var m = /^([A-G])([#b]?)(-?\d)$/.exec(s);
    return 12 * (parseInt(m[3], 10) + 1) + NOTE_PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
  }
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function ch() { return Array.prototype.map.call(arguments, N); }
  // the same bars of notes again from each of these bars
  function over(bars, notes) { return [].concat.apply([], bars.map(function (b) { return notes.map(function (n) { return [n[0] + b].concat(n.slice(1)); }); })); }
  // a bar of rolling bass on a root: its octave, its fifth, and slides through the note so many semitones above it
  function roll(bar, root, high, turn) {
    var r = N(root);
    return [[bar, 0, r, 2], [bar, 2, r + 12, 1], [bar, 3, r, 3, 0, 4], [bar, 6, r + 7, 2], [bar, 8, r + high, 2, 1], [bar, 10, r + 12, 2, 1], [bar, 12, r + 7, 2], [bar, 14, r + (turn ? 5 : high), 2, 1]];
  }

  var BEATS = [
    {
      name: 'Dewdrop Swing', style: 'Floating keys & loose swing', bpm: 88, swing: 0.54,
      drums: { kick: 'x..x..x...x.....|x..x.....x..x...', snare: '....x.......x...|....x.......x..g', hat: 'x.x.x.xgx.x.x.x.|x.x.x.x.x.xgx.x.', ohat: '..............x.|................' },
      feel: { kickOff: [0, -22, 18, 8, -12], snareOff: 30, hatOff: -6, humanize: 8 },
      bus: { drumLP: 10500, musicLP: 5600, grit: 0.18, crackle: 0.18, verb: 0.09, drums: 1, music: 1.05, bass: 0.67 },
      bass: { kind: 'sub', notes: [
        [0, 0, 'F1', 3], [0, 6, 'F1', 2], [0, 10, 'Ab1', 1], [0, 12, 'F1', 3],
        [1, 0, 'Db1', 3], [1, 6, 'Db1', 2], [1, 11, 'Eb1', 1], [1, 12, 'Db1', 2],
        [2, 0, 'Bb1', 3], [2, 6, 'Bb1', 2], [2, 10, 'Db2', 1], [2, 12, 'Bb1', 3],
        [3, 0, 'C2', 3], [3, 6, 'C2', 2], [3, 10, 'Bb1', 1], [3, 12, 'C2', 2] ] },
      keys: { kind: 'rhodes', notes: [
        [0, 0, ch('Ab3', 'C4', 'Eb4', 'G4'), 6], [0, 6, ch('Ab3', 'C4', 'Eb4', 'G4'), 4],
        [1, 0, ch('F3', 'Ab3', 'C4'), 6], [1, 8, ch('F3', 'Ab3', 'C4'), 3],
        [2, 0, ch('Db3', 'F3', 'Ab3', 'C4'), 6], [2, 6, ch('Db3', 'F3', 'Ab3', 'C4'), 4],
        [3, 0, ch('E3', 'G3', 'Bb3', 'Db4'), 6], [3, 8, ch('E3', 'G3', 'Bb3'), 3] ] }
    },
    {
      name: 'Sunlit Fern', style: 'Warm bass & drifting synths', bpm: 93, swing: 0.5,
      drums: { kick: 'x......x..x.....|x......x..x..x..', snare: '....x.......x...|....x.......x...', clap: '....x.......x...|....x.......x...', hat: 'xgx.xgx.xgx.xgx.|xgx.xgx.xgx.xgxg', ohat: '................|..............x.' },
      feel: { kickOff: [0], snareOff: 0, hatOff: 0, humanize: 3 },
      bus: { drumLP: 12500, musicLP: 8500, grit: 0.08, crackle: 0, verb: 0.12, drums: 0.9, music: 0.95, bass: 0.75 },
      bass: { kind: 'moog', notes: [
        [0, 0, 'G1', 3], [0, 3, 'G1', 1], [0, 6, 'Bb1', 2], [0, 10, 'G1', 2], [0, 14, 'F1', 1],
        [1, 0, 'G1', 3], [1, 3, 'G1', 1], [1, 6, 'Bb1', 2], [1, 10, 'G1', 2], [1, 14, 'F1', 1],
        [2, 0, 'Eb1', 3], [2, 3, 'Eb1', 1], [2, 6, 'G1', 2], [2, 10, 'Eb1', 2], [2, 14, 'F1', 1],
        [3, 0, 'F1', 3], [3, 3, 'F1', 1], [3, 6, 'A1', 2], [3, 10, 'F1', 2], [3, 12, 'F1', 1], [3, 14, 'D1', 1] ] },
      keys: { kind: 'stab', clean: true, notes: [
        [0, 2, ch('G3', 'Bb3', 'D4'), 1], [0, 6, ch('G3', 'Bb3', 'D4'), 1], [0, 10, ch('G3', 'Bb3', 'D4'), 1], [0, 14, ch('G3', 'Bb3', 'D4'), 1],
        [1, 2, ch('G3', 'Bb3', 'D4'), 1], [1, 6, ch('G3', 'Bb3', 'D4'), 1], [1, 10, ch('G3', 'Bb3', 'D4'), 1], [1, 14, ch('G3', 'Bb3', 'D4'), 1],
        [2, 2, ch('G3', 'Bb3', 'Eb4'), 1], [2, 6, ch('G3', 'Bb3', 'Eb4'), 1], [2, 10, ch('G3', 'Bb3', 'Eb4'), 1], [2, 14, ch('G3', 'Bb3', 'Eb4'), 1],
        [3, 2, ch('F3', 'A3', 'C4'), 1], [3, 6, ch('F3', 'A3', 'C4'), 1], [3, 10, ch('F3', 'A3', 'C4'), 1], [3, 14, ch('F3', 'A3', 'C4'), 1] ] },
      lead: [
        [0, 0, 'D5', 6, 0], [0, 6, 'F5', 4, 1], [0, 12, 'D5', 4, 1],
        [1, 0, 'G5', 4, 1], [1, 4, 'F5', 2, 1], [1, 6, 'D5', 6, 1], [1, 14, 'C5', 2, 1],
        [2, 0, 'D5', 8, 1], [2, 8, 'Bb4', 4, 1], [2, 12, 'C5', 4, 1],
        [3, 0, 'D5', 6, 1], [3, 8, 'G4', 8, 1] ]
    },
    {
      name: 'Bramble Breaks', style: 'Chopped keys & crisp breaks', bpm: 90, swing: 0.57,
      drums: { kick: 'x.....x.x.......|x.....x...x.x...', snare: '....x.......x...|....x.......x...', hat: 'x.x.x.x.x.x.x.x.|x.x.x.xgx.x.x.xg', ohat: '' },
      feel: { kickOff: [0, 6], snareOff: 10, hatOff: 0, humanize: 5 },
      bus: { drumLP: 11200, musicLP: 6500, grit: 0.24, crackle: 0.12, verb: 0.055, drums: 1, music: 1.05, bass: 0.7 },
      bass: { kind: 'sub', notes: [
        [0, 0, 'D1', 4], [0, 6, 'D1', 1], [0, 8, 'F1', 3],
        [1, 0, 'D1', 4], [1, 6, 'C1', 3], [1, 12, 'Bb1', 3],
        [2, 0, 'D1', 4], [2, 6, 'D1', 1], [2, 8, 'F1', 3],
        [3, 0, 'D1', 4], [3, 6, 'C1', 3], [3, 12, 'Bb1', 2] ] },
      keys: { kind: 'stab', notes: [
        [0, 0, ch('D3', 'F3', 'A3', 'C4'), 2], [0, 3, ch('D3', 'F3', 'A3', 'C4'), 1], [0, 6, ch('D3', 'F3', 'A3', 'C4'), 1], [0, 8, ch('F3', 'A3', 'C4'), 2], [0, 11, ch('F3', 'A3', 'C4'), 1], [0, 14, ch('D3', 'F3', 'A3', 'C4'), 1],
        [1, 0, ch('D3', 'F3', 'A3', 'C4'), 2], [1, 3, ch('D3', 'F3', 'A3', 'C4'), 1], [1, 6, ch('C3', 'E3', 'G3'), 2], [1, 10, ch('C3', 'E3', 'G3'), 1], [1, 12, ch('F3', 'Bb3', 'D4'), 2], [1, 14, ch('F3', 'Bb3', 'D4'), 1],
        [2, 0, ch('D3', 'F3', 'A3', 'C4'), 2], [2, 3, ch('D3', 'F3', 'A3', 'C4'), 1], [2, 6, ch('D3', 'F3', 'A3', 'C4'), 1], [2, 8, ch('F3', 'A3', 'C4'), 2], [2, 11, ch('F3', 'A3', 'C4'), 1], [2, 14, ch('D3', 'F3', 'A3', 'C4'), 1],
        [3, 0, ch('D3', 'F3', 'A3', 'C4'), 2], [3, 3, ch('D3', 'F3', 'A3', 'C4'), 1], [3, 6, ch('C3', 'E3', 'G3'), 2], [3, 10, ch('C3', 'E3', 'G3'), 1], [3, 12, ch('F3', 'Bb3', 'D4'), 1], [3, 13, ch('F3', 'Bb3', 'D4'), 1], [3, 14, ch('F3', 'Bb3', 'D4'), 1], [3, 15, ch('F3', 'Bb3', 'D4'), 1] ] },
      scratch: [[1, 14], [3, 8], [3, 9], [3, 10], [3, 11]]
    },
    {
      name: 'Moonlit Moss', style: 'Nocturnal piano & misty strings', bpm: 86, swing: 0.53,
      drums: { kick: 'x.........x.....|x.....x...x.....', snare: '....x.......x...|....x.......x...', hat: 'x...x...x...x...|x...x.x.x...x...', ohat: '' },
      feel: { kickOff: [0, 14, -10], snareOff: 36, hatOff: 10, humanize: 16 },
      bus: { drumLP: 7800, musicLP: 5200, grit: 0.24, crackle: 0.22, verb: 0.13, drums: 1, music: 1, bass: 0.67 },
      bass: { kind: 'sub', notes: [
        [0, 0, 'C#1', 6], [0, 10, 'C#1', 3], [1, 0, 'C#1', 6], [1, 6, 'E1', 2], [1, 10, 'C#1', 3],
        [2, 0, 'A1', 6], [2, 10, 'A1', 3], [3, 0, 'G#1', 6], [3, 8, 'G#1', 2], [3, 12, 'G#1', 3] ] },
      piano: [
        [0, 0, 'C#4', 2], [0, 2, 'E4', 2], [0, 4, 'G#4', 4], [0, 8, 'G4', 2], [0, 10, 'E4', 2], [0, 12, 'C#4', 4],
        [1, 0, 'B3', 3], [1, 3, 'C#4', 3], [1, 6, 'A3', 2], [1, 8, 'B3', 4], [1, 12, 'C#4', 4],
        [2, 0, 'C#4', 2], [2, 2, 'E4', 2], [2, 4, 'G#4', 4], [2, 8, 'G4', 2], [2, 10, 'E4', 2], [2, 12, 'C#4', 4],
        [3, 0, 'B3', 3], [3, 3, 'C#4', 3], [3, 6, 'A3', 2], [3, 8, 'B3', 4], [3, 12, 'C#4', 4] ],
      strings: [[0, 0, ch('E3', 'G#3', 'C#4'), 32], [2, 0, ch('E3', 'A3', 'C#4'), 16], [3, 0, ch('F#3', 'G#3', 'C4', 'D#4'), 16]]
    },
    {
      name: 'Marigold Brass', style: 'Soft brass & soulful swing', bpm: 95, swing: 0.58,
      drums: { kick: 'x..x......x.....|x..x.....x..x...', snare: '....x.......x...|....x.......x..g', hat: 'x.xgx.xgx.xgx.xg|x.xgx.xgx.xgx.xg', ohat: '..............x.|................' },
      feel: { kickOff: [0, -6, 10], snareOff: 12, hatOff: 0, humanize: 7 },
      bus: { drumLP: 10800, musicLP: 6800, grit: 0.14, crackle: 0.12, verb: 0.09, drums: 0.95, music: 1, bass: 0.67 },
      bass: { kind: 'sub', notes: [
        [0, 0, 'Eb1', 3], [0, 3, 'Eb1', 1], [0, 6, 'Bb1', 2], [0, 8, 'Eb1', 2], [0, 12, 'G1', 2], [0, 14, 'Ab1', 2],
        [1, 0, 'C2', 3], [1, 3, 'C2', 1], [1, 6, 'G1', 2], [1, 8, 'C2', 2], [1, 12, 'Eb2', 2], [1, 14, 'D2', 2],
        [2, 0, 'Ab1', 3], [2, 3, 'Ab1', 1], [2, 6, 'Eb2', 2], [2, 8, 'Ab1', 2], [2, 12, 'C2', 2], [2, 14, 'Bb1', 2],
        [3, 0, 'Bb1', 3], [3, 3, 'Bb1', 1], [3, 6, 'F2', 2], [3, 8, 'Bb1', 2], [3, 12, 'Ab1', 2], [3, 14, 'G1', 2] ] },
      keys: { kind: 'rhodes', warm: true, notes: [
        [0, 0, ch('G3', 'Bb3', 'D4', 'F4'), 4], [0, 8, ch('G3', 'Bb3', 'D4', 'F4'), 3],
        [1, 0, ch('Eb3', 'G3', 'Bb3', 'D4'), 4], [1, 8, ch('Eb3', 'G3', 'Bb3', 'D4'), 3],
        [2, 0, ch('Eb3', 'G3', 'Bb3', 'C4'), 4], [2, 8, ch('Eb3', 'G3', 'Bb3', 'C4'), 3],
        [3, 0, ch('Ab3', 'C4', 'D4', 'G4'), 4], [3, 8, ch('Ab3', 'C4', 'D4', 'G4'), 3] ] },
      horn: [[0, 2, ch('Eb4', 'G4'), 2], [0, 6, ch('Eb4', 'G4'), 1], [1, 2, ch('C4', 'Eb4'), 2],
             [2, 2, ch('C4', 'Eb4'), 2], [2, 6, ch('C4', 'Eb4'), 1], [2, 10, ch('Bb3', 'D4'), 1],
             [3, 2, ch('Bb3', 'D4'), 2], [3, 10, ch('F4', 'Ab4'), 2]]
    },
    {
      name: 'Neon Canopy', style: 'Clarinet, mellow horns & driving pulse', bpm: 126, swing: 0.5, bars: 8, leadKind: 'clarinet', hornKind: 'mellow',
      drums: { kick: 'x...x...x...x...|x...x...x...x...', snare: '', clap: '....x.......x...|....x.......x...', hat: 'x...x...x...x...|x...x...x...x..g', ohat: '..x...x...x...x.|..x...x...x...x.' },
      feel: { kickOff: [0], snareOff: 4, hatOff: 0, humanize: 2 },
      bus: { drumLP: 12000, musicLP: 7200, grit: 0.1, crackle: 0, verb: 0.11, drums: 1.12, music: 0.92, bass: 0.8 },
      // Bass answers each kick; the upper voices carry the changing chord colors.
      bass: { kind: 'sub', notes: [
        [0, 2, 'F1', 1.5], [0, 6, 'F1', 1.5], [0, 10, 'C2', 1.5], [0, 14, 'F1', 1.5],
        [1, 2, 'F1', 1.5], [1, 6, 'Ab1', 1.5], [1, 10, 'C2', 1.5], [1, 14, 'Eb2', 1], [1, 15, 'C2', 1],
        [2, 2, 'Db2', 1.5], [2, 6, 'Db2', 1.5], [2, 10, 'Ab1', 1.5], [2, 14, 'Db2', 1.5],
        [3, 2, 'Db2', 1.5], [3, 6, 'Ab1', 1.5], [3, 10, 'C2', 1.5], [3, 14, 'Eb2', 1.5],
        [4, 2, 'Ab1', 1.5], [4, 6, 'Ab1', 1.5], [4, 10, 'Eb2', 1.5], [4, 14, 'Ab1', 1.5],
        [5, 2, 'Ab1', 1.5], [5, 6, 'C2', 1.5], [5, 10, 'Eb2', 1.5], [5, 14, 'Bb1', 1], [5, 15, 'Ab1', 1],
        [6, 2, 'Eb2', 1.5], [6, 6, 'Eb2', 1.5], [6, 10, 'Bb1', 1.5], [6, 14, 'Eb2', 1.5],
        [7, 2, 'Eb2', 1.5], [7, 6, 'Bb1', 1.5], [7, 10, 'G1', 1.5], [7, 14, 'C2', 1.5] ] },
      keys: { kind: 'rhodes', warm: true, notes: [
        [0, 1, ch('Ab3', 'C4', 'Eb4', 'G4'), 8], [0, 11, ch('C4', 'Eb4', 'G4'), 3],
        [1, 1, ch('Ab3', 'C4', 'Eb4', 'G4'), 6], [1, 10, ch('C4', 'Eb4', 'G4'), 4],
        [2, 1, ch('Ab3', 'C4', 'Eb4', 'F4'), 8], [2, 11, ch('C4', 'Eb4', 'F4'), 3],
        [3, 1, ch('Ab3', 'C4', 'Eb4', 'F4'), 6], [3, 10, ch('C4', 'Eb4', 'F4'), 4],
        [4, 1, ch('Bb3', 'C4', 'Eb4', 'G4'), 8], [4, 11, ch('C4', 'Eb4', 'G4'), 3],
        [5, 1, ch('Bb3', 'C4', 'Eb4', 'G4'), 6], [5, 10, ch('C4', 'Eb4', 'G4'), 4],
        [6, 1, ch('G3', 'C4', 'F4', 'Bb4'), 8], [6, 11, ch('C4', 'F4', 'Bb4'), 3],
        [7, 1, ch('G3', 'C4', 'F4', 'Bb4'), 6], [7, 10, ch('C4', 'F4', 'Bb4'), 4] ] },
      lead: [
        [0, 3, 'C4', 2], [0, 7, 'Eb4', 3], [0, 13, 'G4', 2],
        [1, 5, 'F4', 3], [1, 11, 'Eb4', 3],
        [2, 3, 'C4', 2], [2, 7, 'Eb4', 3], [2, 13, 'F4', 2],
        [3, 5, 'Eb4', 3], [3, 11, 'C4', 3],
        [4, 3, 'C4', 2], [4, 7, 'Eb4', 3], [4, 13, 'G4', 2],
        [5, 5, 'Eb4', 3], [5, 11, 'C4', 3],
        [6, 3, 'Bb3', 2], [6, 7, 'C4', 3], [6, 13, 'F4', 2],
        [7, 5, 'Eb4', 3], [7, 12, 'G3', 3] ],
      // A small brass section: low cushions and upper trumpet answers leave the reed room to speak.
      horn: [
        [0, 0, ch('Ab3', 'C4', 'Eb4'), 1.25], [0, 10, ch('C5'), 2],
        [1, 1, ch('Ab4'), 2], [1, 9, ch('C4', 'Eb4'), 1.25], [1, 14, ch('G4'), 1.5],
        [2, 0, ch('Ab3', 'C4', 'F4'), 1.25], [2, 10, ch('Eb5'), 2],
        [3, 1, ch('C5'), 2], [3, 9, ch('Ab3', 'F4'), 1.25],
        [4, 0, ch('C4', 'Eb4', 'G4'), 1.25], [4, 10, ch('Bb4'), 2],
        [5, 1, ch('G4'), 2], [5, 9, ch('C4', 'Eb4'), 1.25], [5, 14, ch('Eb5'), 1.5],
        [6, 0, ch('G3', 'C4', 'F4'), 1.25], [6, 10, ch('Bb4'), 2],
        [7, 1, ch('G4'), 2], [7, 9, ch('Bb3', 'C4', 'F4'), 1.25] ]
    },
    // The outdoor pieces: sixteen bars each, played in a wide valley instead of a small room (air). plan says bar by bar which
    // parts play (a part without one always does), and the notes draw on the dish as they sound (src/blooms.js).
    // Their notes are [bar, step, note, length, slide, and for the horn how hard it is blown]; a slide starts from the last note.
    // art says what to watch for, and scene is the look that suits the piece, which the jukebox puts on if asked.
    {
      name: 'Foxglove Horizon', style: 'French horn calls across an open valley', bpm: 80, swing: 0.55, bars: 16,
      art: 'In the garden, every horn note opens a flower, with a petal for each step up the horn\u2019s overtones. The deep bass turns the water.',
      scene: { preset: 'Coral', size: 'medium', material: 'Wax', light: 'sun' },   // the sun goes round once in a round of the tune
      air: { valley: 3.4, far: 0.4, echo: 8, back: 0.3, again: 0.18, dark: 1100, wind: 1 },
      plan: { kick: '....xxxxxxxxxxx.', snare: '....xxxxxxxxxxx.', leaf: '...xxxxxxxxxxxx.', dew: '....xxxxxxxxxxxx' },
      drums: { kick: 'x.....x...x.....|x.....x..x......', snare: '....x.......x...|....x.......x..g', leaf: 'g.x.g.x.g.x.g.xg|g.x.g.x.g.xgg.x.' },
      feel: { kickOff: [0, 8, -4], snareOff: 14, hatOff: 0, humanize: 9 },
      bus: { drumLP: 7600, musicLP: 6800, grit: 0.1, crackle: 0, verb: 0.08, drums: 0.72, music: 0.85, bass: 0.62 },
      bass: { kind: 'deep', notes: [
        [0, 0, 'F1', 32, 0, 0.7], [2, 0, 'F1', 31, 0, 0.8],
        [4, 0, 'F1', 5], [4, 6, 'C2', 3], [4, 10, 'F1', 5], [5, 0, 'F1', 5], [5, 6, 'C2', 3], [5, 10, 'D2', 5],
        [6, 0, 'A1', 5], [6, 6, 'E2', 3], [6, 10, 'A1', 5], [7, 0, 'G1', 5], [7, 6, 'D2', 3], [7, 10, 'G1', 3], [7, 13, 'E1', 3],
        [8, 0, 'F1', 5], [8, 6, 'C2', 3], [8, 10, 'F1', 5], [9, 0, 'F1', 5], [9, 6, 'C2', 3], [9, 10, 'D2', 5],
        [10, 0, 'A1', 5], [10, 6, 'E2', 3], [10, 10, 'A1', 5], [11, 0, 'E1', 5], [11, 6, 'C2', 3], [11, 10, 'E1', 5],
        [12, 0, 'D2', 6], [12, 6, 'A1', 3], [12, 10, 'D2', 5], [13, 0, 'E2', 6], [13, 6, 'B1', 3], [13, 10, 'E2', 5],
        [14, 0, 'F2', 6], [14, 6, 'C2', 3], [14, 10, 'F2', 5], [15, 0, 'G1', 14] ] },
      haze: [
        [0, 0, ch('F3', 'C4', 'G4', 'A4'), 32], [2, 0, ch('G3', 'D4', 'G4', 'B4'), 16], [3, 0, ch('F3', 'C4', 'G4', 'A4'), 16],
        [4, 0, ch('A3', 'C4', 'E4', 'G4'), 16], [5, 0, ch('B3', 'D4', 'E4', 'G4'), 16], [6, 0, ch('G3', 'B3', 'C4', 'E4'), 16], [7, 0, ch('G3', 'B3', 'D4', 'E4'), 16],
        [8, 0, ch('A3', 'C4', 'E4', 'G4'), 16], [9, 0, ch('B3', 'D4', 'E4', 'G4'), 16], [10, 0, ch('G3', 'B3', 'C4', 'E4'), 16], [11, 0, ch('G3', 'C4', 'D4', 'E4'), 16],
        [12, 0, ch('F3', 'A3', 'C4', 'E4'), 16], [13, 0, ch('G3', 'B3', 'D4', 'E4'), 16], [14, 0, ch('A3', 'C4', 'E4', 'G4'), 16], [15, 0, ch('G3', 'B3', 'D4', 'A4'), 16] ],
      dew: { every: 2, notes: ch('E5', 'A4', 'G5', 'D5', 'C5', 'G4', 'A5') },
      skin: [[3, 8, 'C2'], [3, 12, 'G1'], [3, 14, 'G1'], [7, 14, 'C2'], [11, 10, 'C2'], [11, 13, 'G1'], [15, 0, 'G1'], [15, 8, 'C2']],
      thrush: [[1, 9, 'F4', 0.7], [3, 10, 'F4', -0.75], [7, 3, 'F4', 0.8, 0.6], [11, 8, 'F4', -0.7, 0.7], [15, 9, 'F4', 0.75]],
      gust: [[3, 4, 14, 1], [11, 6, 12, -1], [15, 4, 13, 1]],
      endless: [[12, 0, 62, 1, 0.3]],
      // an open call climbing the horn's own overtones; an answer; the tune over the groove; then two horns climbing in thirds
      horn: [
        [0, 0, ch('C4'), 6, 0, 0.55], [0, 6, ch('F4'), 2, 1, 0.55], [0, 8, ch('G4'), 8, 1, 0.6], [1, 0, ch('A4'), 12, 1, 0.65],
        [2, 0, ch('C5'), 6, 0, 0.75], [2, 6, ch('B4'), 2, 1, 0.65], [2, 8, ch('G4'), 8, 1, 0.65], [3, 0, ch('A4'), 6, 0, 0.6], [3, 6, ch('G4'), 2, 1, 0.55], [3, 8, ch('F4'), 8, 1, 0.55],
        [6, 8, ch('E4'), 4, 0, 0.6], [6, 12, ch('G4'), 4, 1, 0.6], [7, 0, ch('A4'), 10, 1, 0.7], [7, 12, ch('G4'), 4, 1, 0.6],
        [8, 0, ch('F4'), 3], [8, 3, ch('G4'), 3, 1], [8, 6, ch('A4'), 2, 1], [8, 8, ch('C5'), 8, 1], [9, 0, ch('B4'), 6], [9, 6, ch('A4'), 2, 1], [9, 8, ch('G4'), 8, 1],
        [10, 0, ch('E4'), 3], [10, 3, ch('G4'), 3, 1], [10, 6, ch('A4'), 2, 1], [10, 8, ch('B4'), 8, 1], [11, 0, ch('C5'), 6], [11, 6, ch('G4'), 2, 1], [11, 8, ch('E4'), 6, 1],
        [12, 0, ch('A4', 'F4'), 10], [12, 10, ch('G4', 'E4'), 3, 1], [12, 13, ch('A4', 'F4'), 3, 1], [13, 0, ch('B4', 'G4'), 10, 1], [13, 10, ch('A4', 'F4'), 3, 1], [13, 13, ch('B4', 'G4'), 3, 1],
        [14, 0, ch('C5', 'A4'), 10, 1, 0.9], [14, 10, ch('B4', 'G4'), 3, 1, 0.9], [14, 13, ch('C5', 'A4'), 3, 1, 0.9], [15, 0, ch('D5', 'B4'), 13, 1, 1] ]
    },
    {
      name: 'Velvet Undergrowth', style: 'Sliding, talking bass lines in the night garden', bpm: 92, swing: 0.55, bars: 16,
      art: 'In the garden, the bass draws tunnels, spirals, cobwebs and honeycombs, and a second bass grows a vine with a leaf for every note.',
      scene: { preset: 'Fingerprint', size: 'medium', material: 'Contour', light: 'studio' },
      air: { valley: 2.8, far: 0.26, echo: 3, back: 0.42, again: 0.46, dark: 1900, wind: 0.5, warp: 2, talk: 1 },
      plan: { stick: '....xxxxxxxx....', haze: '....xxxxxxxxxxxx', dew: '....xxxxxxxxxxxx', kick: 'xxxxxxxxxxxx....', leaf: '....xxxxxxxx....' },
      drums: { kick: 'x......x..x.....|x.....x...x..g..', stick: '....x.......x...|....x..g....x...', leaf: 'x.g.x.gg|x.g.xgg.', cricket: '..x...x...x...x.|..x...x...x.x.x.' },
      feel: { kickOff: [0, 5], snareOff: 9, hatOff: 0, humanize: 6 },
      bus: { drumLP: 9200, musicLP: 6000, grit: 0.16, crackle: 0, verb: 0.05, drums: 0.92, music: 0.7, bass: 0.62 },
      // after the slide, a bass note's sway: how many times a beat its mouth opens and shuts
      bass: { kind: 'liquid', notes: over([0, 4, 8], [
        [0, 0, 'E1', 3], [0, 3, 'E2', 1], [0, 6, 'D2', 2, 1], [0, 8, 'B1', 2], [0, 10, 'A1', 1], [0, 11, 'B1', 1], [0, 12, 'G1', 2], [0, 14, 'A1', 2, 1],
        [1, 0, 'E1', 7, 1, 3], [1, 8, 'G1', 2], [1, 10, 'A1', 2, 1], [1, 12, 'A#1', 1], [1, 13, 'B1', 3, 1, 4],
        [2, 0, 'A1', 3], [2, 3, 'A2', 1], [2, 6, 'G2', 2, 1], [2, 8, 'E2', 2], [2, 10, 'C#2', 1], [2, 11, 'D2', 1], [2, 12, 'E2', 2], [2, 14, 'F#2', 2, 1],
        [3, 0, 'A1', 7, 1, 2], [3, 8, 'C#2', 2], [3, 10, 'B1', 2, 1], [3, 12, 'A1', 2], [3, 14, 'F#1', 2, 1] ]).concat([
        [12, 0, 'C2', 15, 1, 3], [13, 0, 'B1', 15, 1, 2], [14, 0, 'A1', 15, 1, 1.5], [15, 0, 'G1', 8, 1, 1], [15, 8, 'F#1', 8, 1, 0.5]]) },
      // the second bass: a question, a higher answer, then both sinking together in tenths
      sing: [
        [4, 4, 'B2', 4], [4, 8, 'D3', 2, 1], [4, 10, 'E3', 8, 1], [5, 2, 'F#3', 2, 1], [5, 4, 'E3', 2, 1], [5, 6, 'D3', 2, 1], [5, 8, 'B2', 7, 1],
        [6, 4, 'C#3', 4], [6, 8, 'E3', 2, 1], [6, 10, 'G3', 8, 1], [7, 2, 'F#3', 2, 1], [7, 4, 'E3', 2, 1], [7, 6, 'C#3', 2, 1], [7, 8, 'A2', 7, 1],
        [8, 4, 'E3', 4], [8, 8, 'G3', 2, 1], [8, 10, 'A3', 8, 1], [9, 2, 'B3', 3, 1], [9, 5, 'A3', 1, 1], [9, 6, 'G3', 2, 1], [9, 8, 'E3', 7, 1],
        [10, 4, 'G3', 4], [10, 8, 'F#3', 2, 1], [10, 10, 'E3', 8, 1], [11, 2, 'D3', 2, 1], [11, 4, 'C#3', 4, 1], [11, 8, 'A2', 3, 1], [11, 11, 'B2', 5, 1],
        [12, 0, 'E3', 15, 1], [13, 0, 'D3', 15, 1], [14, 0, 'C3', 15, 1], [15, 0, 'B2', 8, 1], [15, 8, 'A2', 7, 1] ],
      haze: [
        [4, 0, ch('G3', 'B3', 'D4', 'F#4'), 32], [6, 0, ch('G3', 'B3', 'C#4', 'E4'), 32], [8, 0, ch('G3', 'B3', 'D4', 'F#4'), 32], [10, 0, ch('G3', 'B3', 'C#4', 'E4'), 32],
        [12, 0, ch('G3', 'B3', 'D4', 'E4'), 16], [13, 0, ch('F#3', 'A3', 'C#4', 'D4'), 16], [14, 0, ch('G3', 'B3', 'C4', 'E4'), 16], [15, 0, ch('F#3', 'B3', 'D4', 'A4'), 16] ],
      // five notes, one every three steps, against sixteen: the figure slips a step each bar and takes five bars to come round
      dew: { every: 3, notes: ch('E5', 'B4', 'F#5', 'D5', 'A4') },
      drip: [[1, 7, 'E5'], [3, 5, 'B4', -0.5], [5, 6, 'F#5'], [7, 4, 'E5', -0.6], [9, 7, 'E5'], [11, 5, 'B4', -0.5], [13, 6, 'F#5'], [15, 4, 'E5', -0.6], [15, 12, 'B5']],
      frog: [[3, 13, -0.6], [3, 15, -0.6], [7, 10, 0.6], [7, 12, 0.6], [11, 13, -0.6], [11, 15, -0.6]],
      gust: [[3, 2, 14, 1], [11, 4, 12, -1], [15, 4, 12, 1]],
      endless: [[12, 0, 64, -1, 0.7]]
    },
    {
      name: 'Cosmos Meadow', style: 'French horns over a rolling, bubbling bass', bpm: 112, swing: 0.52, bars: 16,
      art: 'In the garden, two horns plant flowers round a bass that rolls through tunnels, spirals and honeycombs.',
      scene: { preset: 'Coral', size: 'medium', material: 'Glass', light: 'sun' },
      air: { valley: 3, far: 0.32, echo: 3, back: 0.34, again: 0.4, dark: 1700, wind: 0.6, warp: 1.5, talk: 0.68 },
      plan: { kick: 'xxxxxxxxxxxx....', leaf: 'xxxxxxxxxxxxxxx.', stick: '....xxxxxxxx....', cricket: '..xxxxxxxxxx....' },
      drums: { kick: 'x...x...x...x...|x...x...x...x.g.', stick: '....x.......x...|....x.......x..g', leaf: 'xggxggxgxggxggxg|xggxggxgxggxgxgx', cricket: '..x...x...x...x.|..x...x...x...x.' },
      feel: { kickOff: [0], snareOff: 6, hatOff: 0, humanize: 5 },
      bus: { drumLP: 8800, musicLP: 6400, grit: 0.14, crackle: 0, verb: 0.05, drums: 0.8, music: 0.8, bass: 0.56 },
      bass: { kind: 'liquid', notes: over([0, 4], roll(0, 'D1', 10)).concat(over([1, 5], roll(0, 'D1', 10, 1)), over([2, 6], roll(0, 'A1', 10)), over([3, 7], roll(0, 'A1', 10, 1)),
        roll(8, 'C2', 9), roll(9, 'C2', 9, 1), roll(10, 'G1', 9), roll(11, 'G1', 9, 1), [
        [12, 0, 'A#1', 16, 1, 1.5], [13, 0, 'A#1', 15, 0, 2], [14, 0, 'C2', 16, 1, 3], [15, 0, 'C2', 8, 0, 4], [15, 8, 'C2', 7, 0, 6]]) },
      haze: [
        [0, 0, ch('A3', 'D4', 'E4', 'F#4'), 32], [2, 0, ch('G3', 'B3', 'C4', 'E4'), 32], [4, 0, ch('A3', 'D4', 'E4', 'F#4'), 32], [6, 0, ch('G3', 'B3', 'C4', 'E4'), 32],
        [8, 0, ch('G3', 'B3', 'E4', 'G4'), 32], [10, 0, ch('A3', 'B3', 'D4', 'G4'), 32], [12, 0, ch('A3', 'D4', 'F4', 'A4'), 32], [14, 0, ch('G3', 'C4', 'E4', 'B4'), 32] ],
      dew: { every: 1, notes: ch('A4', 'D5', 'E5', 'G5', 'A5', 'E5', 'D5'), soft: 0.55 },
      skin: [[3, 12, 'D2'], [3, 14, 'A1'], [7, 13, 'A1'], [11, 8, 'G2'], [11, 11, 'D2'], [11, 14, 'G1'], [15, 8, 'C2'], [15, 10, 'C2'], [15, 12, 'C2'], [15, 13, 'G2'], [15, 14, 'C2'], [15, 15, 'G2']],
      drip: [[1, 14, 'A5'], [5, 14, 'E5', -0.5], [9, 14, 'G5']],
      thrush: [[2, 4, 'D4', 0.75, 0.8], [13, 6, 'F4', -0.75]],
      gust: [[7, 4, 12, 1], [11, 0, 16, -1], [14, 0, 32, 1]],
      endless: [[12, 0, 64, 1, 0.42]],
      // the horns land on the first bar, then one of them sings over the bass, and both rise back to the landing
      horn: [
        [0, 0, ch('D5', 'A4'), 12, 1, 0.95], [1, 0, ch('A4', 'F#4'), 12, 0, 0.7],
        [4, 0, ch('A3'), 3], [4, 3, ch('D4'), 3, 1], [4, 6, ch('F#4'), 9, 1], [5, 0, ch('E4'), 3], [5, 3, ch('F#4'), 3, 1], [5, 6, ch('A4'), 9, 1],
        [6, 0, ch('C5'), 6], [6, 6, ch('B4'), 2, 1], [6, 8, ch('A4'), 7, 1], [7, 0, ch('G4'), 3], [7, 3, ch('A4'), 3, 1], [7, 6, ch('E4'), 9, 1],
        [8, 0, ch('E4'), 3], [8, 3, ch('G4'), 3, 1], [8, 6, ch('C5'), 9, 1], [9, 0, ch('B4'), 3], [9, 3, ch('C5'), 3, 1], [9, 6, ch('G4'), 9, 1],
        [10, 0, ch('D5'), 8, 0, 0.9], [10, 8, ch('B4'), 7, 1], [11, 0, ch('A4'), 3], [11, 3, ch('B4'), 3, 1], [11, 6, ch('G4'), 9, 1],
        [12, 0, ch('F4', 'D4'), 15, 0, 0.6], [13, 0, ch('A4', 'F4'), 15, 1, 0.7], [14, 0, ch('G4', 'E4'), 15, 1, 0.8], [15, 0, ch('C5', 'G4'), 15, 1, 0.9] ]
    }
  ];

  var beats = { on: false, paused: false, idx: -1, built: false, timer: null, step: 0, nextT: 0, bars: 4, lastLead: null, volume: 1, cues: [] };
  var bx = {};   // the studio's nodes

  function beatBuild() {
    if (beats.built) return;
    var ac = music.actx;
    bx.master = ac.createGain(); bx.master.gain.value = 0.8;
    bx.comp = ac.createDynamicsCompressor();
    bx.comp.threshold.value = -13; bx.comp.knee.value = 8; bx.comp.ratio.value = 2.2; bx.comp.attack.value = 0.018; bx.comp.release.value = 0.14;
    bx.out = ac.createGain(); bx.out.gain.value = 0.55;   // the compressor adds make-up gain; this takes it back
    bx.master.connect(bx.comp); bx.comp.connect(bx.out);
    bx.out.connect(music.analyser);
    bx.out.connect(ac.destination);
    // drums: through a tone filter and a touch of grit
    bx.drumLP = ac.createBiquadFilter(); bx.drumLP.type = 'lowpass'; bx.drumLP.Q.value = 0.5;
    bx.drumShape = ac.createWaveShaper(); bx.drumShape.curve = softCurve(0.2); bx.drumShape.oversample = '2x';
    bx.drums = ac.createGain(); bx.drums.gain.value = 1;
    bx.drums.connect(bx.drumLP); bx.drumLP.connect(bx.drumShape); bx.drumShape.connect(bx.master);
    // Keep chord roots and room wash out of the bass lane.
    bx.musicHP = ac.createBiquadFilter(); bx.musicHP.type = 'highpass'; bx.musicHP.frequency.value = 140; bx.musicHP.Q.value = 0.7;
    bx.musicBody = ac.createBiquadFilter(); bx.musicBody.type = 'peaking'; bx.musicBody.frequency.value = 340; bx.musicBody.Q.value = 0.8; bx.musicBody.gain.value = -2.5;
    bx.musicLP = ac.createBiquadFilter(); bx.musicLP.type = 'lowpass'; bx.musicLP.Q.value = 0.7;
    bx.music = ac.createGain(); bx.music.gain.value = 0.9;
    bx.music.connect(bx.musicHP); bx.musicHP.connect(bx.musicBody); bx.musicBody.connect(bx.musicLP); bx.musicLP.connect(bx.master);
    bx.bass = ac.createGain(); bx.bass.gain.value = 1;
    bx.bassHP = ac.createBiquadFilter(); bx.bassHP.type = 'highpass'; bx.bassHP.frequency.value = 27; bx.bassHP.Q.value = 0.7;
    bx.bass.connect(bx.bassHP); bx.bassHP.connect(bx.master);
    // a short room, from a noise burst that decays
    bx.verb = ac.createConvolver(); bx.verb.buffer = impulse(ac, 0.65, 3.2);
    bx.verbGain = ac.createGain(); bx.verbGain.gain.value = 0.1;
    bx.verbSend = ac.createGain(); bx.verbSend.gain.value = 0.5;
    bx.verbHP = ac.createBiquadFilter(); bx.verbHP.type = 'highpass'; bx.verbHP.frequency.value = 400; bx.verbHP.Q.value = 0.7;
    bx.verbLP = ac.createBiquadFilter(); bx.verbLP.type = 'lowpass'; bx.verbLP.frequency.value = 5000; bx.verbLP.Q.value = 0.7;
    bx.verbSend.connect(bx.verbHP); bx.verbHP.connect(bx.verb); bx.verb.connect(bx.verbLP); bx.verbLP.connect(bx.verbGain); bx.verbGain.connect(bx.master);
    // vinyl crackle, looped
    bx.crackleGain = ac.createGain(); bx.crackleGain.gain.value = 0;
    bx.crackleGain.connect(bx.master);
    bx.noise = noiseBuffer(ac, 2.0);
    beats.built = true;
  }
  function softCurve(amount) {
    // Unity small-signal gain: grit rounds peaks without turning quiet tails up.
    var n = 1025, c = new Float32Array(n), k = amount * 2;
    for (var i = 0; i < n; i++) { var x = i * 2 / (n - 1) - 1; c[i] = x / (1 + k * Math.abs(x)); }
    return c;
  }
  function noiseBuffer(ac, secs) {
    var b = ac.createBuffer(1, Math.floor(ac.sampleRate * secs), ac.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  function impulse(ac, secs, decay) {
    var len = Math.floor(ac.sampleRate * secs), b = ac.createBuffer(2, len, ac.sampleRate);
    for (var c = 0; c < 2; c++) { var d = b.getChannelData(c); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay); }
    return b;
  }
  function crackleStart() {
    var ac = music.actx, B = BEATS[beats.idx];
    if (bx.crackle) { try { bx.crackle.stop(); } catch (e) {} }
    var len = Math.floor(ac.sampleRate * 3), b = ac.createBuffer(1, len, ac.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < len; i++) {
      var r = Math.random();
      d[i] = r < 0.0008 ? (Math.random() * 2 - 1) * (0.3 + Math.random() * 0.7) : (Math.random() * 2 - 1) * 0.012;
    }
    var src = ac.createBufferSource(); src.buffer = b; src.loop = true;
    var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 6500;
    src.connect(lp); lp.connect(bx.crackleGain);
    bx.crackleGain.gain.value = 0.12 * B.bus.crackle;
    src.start();
    bx.crackle = src;
  }

  // ---- instruments; every one takes the time it should sound ----
  function env(g, t, a, peak, d, sustain, r, end) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.setTargetAtTime(sustain * peak, t + a, d);
    g.gain.setTargetAtTime(0.0001, end, r);
  }
  function kick(t, vel, B) {
    var ac = music.actx, o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine';
    var lo = B.bus.drumLP < 8000 ? 46 : 52;
    o.frequency.setValueAtTime(155, t); o.frequency.exponentialRampToValueAtTime(lo, t + 0.045);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.84 * vel, t + 0.003);
    g.gain.setTargetAtTime(0.0001, t + 0.025, 0.085);
    o.connect(g); g.connect(bx.drums);
    // the click
    var n = ac.createBufferSource(), ng = ac.createGain(), hp = ac.createBiquadFilter();
    n.buffer = bx.noise; hp.type = 'bandpass'; hp.frequency.value = 2500; hp.Q.value = 0.8;
    ng.gain.setValueAtTime(0.2 * vel, t); ng.gain.setTargetAtTime(0.0001, t, 0.008);
    n.connect(hp); hp.connect(ng); ng.connect(bx.drums);
    o.start(t); o.stop(t + 0.7); n.start(t); n.stop(t + 0.05);
  }
  function snare(t, vel, B) {
    var ac = music.actx, n = ac.createBufferSource(), g = ac.createGain(), bp = ac.createBiquadFilter();
    n.buffer = bx.noise; bp.type = 'bandpass'; bp.frequency.value = B.bus.drumLP < 8000 ? 2200 : 2900; bp.Q.value = 0.6;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.75 * vel, t + 0.003);
    g.gain.setTargetAtTime(0.0001, t + 0.01, 0.055);
    n.connect(bp); bp.connect(g); g.connect(bx.drums); g.connect(bx.verbSend);
    var o = ac.createOscillator(), og = ac.createGain();
    o.type = 'triangle'; o.frequency.setValueAtTime(B.bus.drumLP < 8000 ? 180 : 215, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.04);
    og.gain.setValueAtTime(0.3 * vel, t); og.gain.setTargetAtTime(0.0001, t + 0.01, 0.035);
    o.connect(og); og.connect(bx.drums);
    n.start(t); n.stop(t + 0.5); o.start(t); o.stop(t + 0.3);
  }
  function clap(t, vel) {
    var ac = music.actx;
    for (var i = 0; i < 3; i++) {
      var n = ac.createBufferSource(), g = ac.createGain(), bp = ac.createBiquadFilter();
      n.buffer = bx.noise; bp.type = 'bandpass'; bp.frequency.value = 1800; bp.Q.value = 1.2;
      var tt = t + i * 0.011;
      g.gain.setValueAtTime(0.0001, tt); g.gain.linearRampToValueAtTime(0.5 * vel, tt + 0.002);
      g.gain.setTargetAtTime(0.0001, tt + 0.004, i === 2 ? 0.09 : 0.012);
      n.connect(bp); bp.connect(g); g.connect(bx.drums); if (i === 2) g.connect(bx.verbSend);
      n.start(tt); n.stop(tt + 0.5);
    }
  }
  function hat(t, vel, open) {
    var ac = music.actx, n = ac.createBufferSource(), g = ac.createGain(), hp = ac.createBiquadFilter();
    n.buffer = bx.noise; hp.type = 'highpass'; hp.frequency.value = 5200;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.35 * vel, t + 0.002);
    g.gain.setTargetAtTime(0.0001, t + 0.003, open ? 0.085 : 0.018);
    n.connect(hp); hp.connect(g); g.connect(bx.drums);
    n.start(t); n.stop(t + (open ? 0.7 : 0.2));
  }
  function bass(t, midi, dur, kind) {
    var ac = music.actx, f = hz(midi), g = ac.createGain(), lp = ac.createBiquadFilter();
    lp.type = 'lowpass'; lp.Q.value = kind === 'moog' ? 1.8 : 0.7;
    var o = ac.createOscillator(), o2 = ac.createOscillator();
    if (kind === 'moog') {
      o.type = 'sawtooth'; o2.type = 'sine';
      lp.frequency.setValueAtTime(750, t); lp.frequency.exponentialRampToValueAtTime(220, t + 0.18);
    } else {
      o.type = 'sine'; o2.type = 'triangle'; o2.detune.value = 1200;
      lp.frequency.value = 520;
    }
    o.frequency.value = f; o2.frequency.value = f;
    var g2 = ac.createGain(); g2.gain.value = kind === 'moog' ? 0.3 : 0.24;
    var bl = kind === 'moog' ? 0.3 : 0.34;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(bl, t + 0.012);
    g.gain.setValueAtTime(bl, t + dur - 0.045);
    g.gain.setTargetAtTime(0.0001, t + dur - 0.045, 0.022);
    o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(bx.bass);
    o.start(t); o2.start(t); o.stop(t + dur + 0.2); o2.stop(t + dur + 0.2);
  }
  function rhodes(t, midis, dur, warm) {
    var ac = music.actx;
    midis.forEach(function (m, i) {
      var f = hz(m), g = ac.createGain(), o = ac.createOscillator(), o2 = ac.createOscillator(), g2 = ac.createGain();
      o.type = 'sine'; o.frequency.value = f; o.detune.value = (i % 2 ? 4 : -4);
      o2.type = 'sine'; o2.frequency.value = f * 2; g2.gain.value = warm ? 0.24 : 0.32;
      var trem = ac.createOscillator(), tg = ac.createGain(), tremGain = ac.createGain();
      trem.frequency.value = 4.2; tg.gain.value = 0.12; tremGain.gain.value = 0.88;
      // Tremolo multiplies the envelope; it must not keep released notes ringing.
      trem.connect(tg); tg.connect(tremGain.gain);
      var peak = 0.72 / Math.sqrt(midis.length);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + 0.015);
      g.gain.setTargetAtTime(peak * 0.55, t + 0.015, 0.5);
      g.gain.setTargetAtTime(0.0001, t + dur, 0.09);
      o.connect(g); o2.connect(g2); g2.connect(g); g.connect(tremGain); tremGain.connect(bx.music); tremGain.connect(bx.verbSend);
      o.start(t); o2.start(t); trem.start(t); o.stop(t + dur + 0.8); o2.stop(t + dur + 0.8); trem.stop(t + dur + 0.8);
    });
  }
  function stab(t, midis, dur, clean) {
    var ac = music.actx, g = ac.createGain(), bp = ac.createBiquadFilter(), sh = ac.createWaveShaper();
    bp.type = clean ? 'lowpass' : 'bandpass'; bp.frequency.value = clean ? 2600 : 950; bp.Q.value = clean ? 0.8 : 0.85;
    sh.curve = softCurve(clean ? 0.05 : 0.3); sh.oversample = '2x';
    midis.forEach(function (m, i) {
      var o = ac.createOscillator(), o2 = ac.createOscillator(), og = ac.createGain();
      o.type = clean ? 'triangle' : 'sawtooth'; o.frequency.value = hz(m); o.detune.value = i % 2 ? 6 : -6;
      o2.type = 'square'; o2.frequency.value = hz(m); og.gain.value = clean ? 0.15 : 0.35;
      o.connect(bp); o2.connect(og); og.connect(bp);
      o.start(t); o2.start(t); o.stop(t + dur + 0.3); o2.stop(t + dur + 0.3);
    });
    var peak = (clean ? 0.55 : 1) / Math.sqrt(midis.length);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + 0.006);
    g.gain.setTargetAtTime(peak * 0.4, t + 0.006, clean ? 0.12 : 0.08);
    g.gain.setTargetAtTime(0.0001, t + dur, 0.05);
    // Shape the already-enveloped chord so summed oscillators cannot overload the shaper.
    bp.connect(g); g.connect(sh); sh.connect(bx.music); if (clean) sh.connect(bx.verbSend);
  }
  function strings(t, midis, dur) {
    var ac = music.actx, g = ac.createGain(), lp = ac.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 1500; lp.Q.value = 0.5;
    var vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 5; vg.gain.value = 6; vib.connect(vg);
    midis.forEach(function (m) {
      [-7, 7].forEach(function (d) {
        var o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = d;
        vg.connect(o.detune); o.connect(lp); o.start(t); o.stop(t + dur + 1.0);
      });
    });
    var peak = 0.2 / Math.sqrt(midis.length);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + 0.45);
    g.gain.setValueAtTime(peak, t + dur - 0.3); g.gain.setTargetAtTime(0.0001, t + dur - 0.3, 0.35);
    lp.connect(g); g.connect(bx.music); g.connect(bx.verbSend);
    vib.start(t); vib.stop(t + dur + 1.0);
  }
  function piano(t, midi, dur) {
    var ac = music.actx, g = ac.createGain(), lp = ac.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 2800;
    [-9, 9].forEach(function (d) {
      var o = ac.createOscillator(), o2 = ac.createOscillator(), g2 = ac.createGain();
      o.type = 'triangle'; o.frequency.value = hz(midi); o.detune.value = d;
      o2.type = 'sine'; o2.frequency.value = hz(midi) * 3; g2.gain.value = 0.06;
      o.connect(lp); o2.connect(g2); g2.connect(lp);
      o.start(t); o2.start(t); o.stop(t + 2.2); o2.stop(t + 2.2);
    });
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.46, t + 0.005);
    g.gain.setTargetAtTime(0.0001, t + 0.03, Math.max(0.18, dur * 0.4));
    lp.connect(g); g.connect(bx.music); g.connect(bx.verbSend);
  }
  function lead(t, midi, dur, glide) {
    var ac = music.actx, f = hz(midi), g = ac.createGain(), lp = ac.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 3200; lp.Q.value = 1.5;
    var o = ac.createOscillator(), o2 = ac.createOscillator(), g2 = ac.createGain();
    o.type = 'sine'; o2.type = 'sawtooth'; g2.gain.value = 0.18;
    var from = glide && beats.lastLead ? hz(beats.lastLead) : f;
    o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.09);
    o2.frequency.setValueAtTime(from, t); o2.frequency.exponentialRampToValueAtTime(f, t + 0.09);
    var vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 5.6; vg.gain.value = 9;
    vib.connect(vg); vg.connect(o.detune); vg.connect(o2.detune);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.3, t + 0.03);
    g.gain.setValueAtTime(0.3, t + dur - 0.06); g.gain.setTargetAtTime(0.0001, t + dur - 0.06, 0.05);
    o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(bx.music); g.connect(bx.verbSend);
    o.start(t); o2.start(t); vib.start(t); o.stop(t + dur + 0.3); o2.stop(t + dur + 0.3); vib.stop(t + dur + 0.3);
    beats.lastLead = midi;
  }
  function clarinet(t, midi, dur) {
    var ac = music.actx, f = hz(midi), o = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter();
    // A rounded reed tone, led by odd harmonics; no pitch scoop or continuous vibrato.
    if (!bx.clarinetWave) bx.clarinetWave = ac.createPeriodicWave(new Float32Array(8), new Float32Array([0, 1, 0.04, 0.42, 0.02, 0.14, 0.01, 0.05]));
    o.setPeriodicWave(bx.clarinetWave); o.frequency.value = f;
    lp.type = 'lowpass'; lp.frequency.value = Math.min(2600, f * 6); lp.Q.value = 0.5;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.18, t + 0.028);
    g.gain.setTargetAtTime(0.145, t + 0.028, 0.06);
    g.gain.setTargetAtTime(0, t + dur, 0.045);
    g.gain.setValueAtTime(0, t + dur + 0.3);
    o.connect(lp); lp.connect(g); g.connect(bx.music); g.connect(bx.verbSend);
    // A very quiet breath layer shares the note envelope and release.
    var breath = ac.createBufferSource(), breathHP = ac.createBiquadFilter(), breathGain = ac.createGain();
    breath.buffer = bx.noise; breathHP.type = 'highpass'; breathHP.frequency.value = 1200; breathGain.gain.value = 0.012;
    breath.connect(breathHP); breathHP.connect(breathGain); breathGain.connect(lp);
    o.start(t); breath.start(t); o.stop(t + dur + 0.3); breath.stop(t + dur + 0.3);
  }
  function horn(t, midis, dur, kind) {
    var ac = music.actx, g = ac.createGain(), bp = ac.createBiquadFilter(), lp = ac.createBiquadFilter();
    var mellow = kind === 'mellow';
    bp.type = 'bandpass'; bp.frequency.value = mellow ? 1150 : 1450; bp.Q.value = mellow ? 0.65 : 0.9;
    lp.type = 'lowpass'; lp.frequency.value = mellow ? 2600 : 3800;
    midis.forEach(function (m) {
      var o = ac.createOscillator(), o2 = ac.createOscillator(), g2 = ac.createGain();
      o.type = 'sawtooth'; o2.type = 'square'; g2.gain.value = mellow ? 0.12 : 0.3;
      if (mellow) {
        o.frequency.value = hz(m); o2.frequency.value = hz(m);
      } else {
        o.frequency.setValueAtTime(hz(m) * 0.89, t); o.frequency.exponentialRampToValueAtTime(hz(m), t + 0.07);
        o2.frequency.setValueAtTime(hz(m) * 0.89, t); o2.frequency.exponentialRampToValueAtTime(hz(m), t + 0.07);
      }
      o.connect(bp); o2.connect(g2); g2.connect(bp);
      o.start(t); o2.start(t); o.stop(t + dur + (mellow ? 0.24 : 0.4)); o2.stop(t + dur + (mellow ? 0.24 : 0.4));
    });
    var peak = (mellow ? 0.32 : 0.65) / Math.sqrt(midis.length);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + 0.02);
    g.gain.setTargetAtTime(peak * (mellow ? 0.6 : 0.5), t + 0.02, mellow ? 0.055 : 0.18);
    g.gain.setTargetAtTime(0.0001, t + dur, mellow ? 0.045 : 0.09);
    bp.connect(lp); lp.connect(g); g.connect(bx.music); g.connect(bx.verbSend);
  }
  function scratch(t) {
    var ac = music.actx, n = ac.createBufferSource(), g = ac.createGain(), bp = ac.createBiquadFilter();
    n.buffer = bx.noise; bp.type = 'bandpass'; bp.Q.value = 5;
    bp.frequency.setValueAtTime(600, t); bp.frequency.exponentialRampToValueAtTime(3200, t + 0.06); bp.frequency.exponentialRampToValueAtTime(500, t + 0.14);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.5, t + 0.01);
    g.gain.setValueAtTime(0.5, t + 0.06); g.gain.linearRampToValueAtTime(0.0001, t + 0.15);
    n.connect(bp); bp.connect(g); g.connect(bx.music);
    n.start(t); n.stop(t + 0.2);
  }

  // ---- the outdoor pieces: a wider space and its own players ----
  function tone(type, f, cents) {
    var o = music.actx.createOscillator();
    if (typeof type === 'string') o.type = type; else o.setPeriodicWave(type);
    o.frequency.value = f; o.detune.value = cents || 0; return o;
  }
  function filt(type, f, q, db) {
    var b = music.actx.createBiquadFilter();
    b.type = type; b.frequency.value = f; b.Q.value = q === undefined ? 0.7 : q; b.gain.value = db || 0;
    // Swept filters are worked out afresh every 128 samples (3 ms) instead of every sample, which costs a phone far less.
    if (b.detune.automationRate) b.detune.automationRate = b.frequency.automationRate = 'k-rate';
    return b;
  }
  function level(v) { var g = music.actx.createGain(); g.gain.value = v; return g; }
  function side(x) { var ac = music.actx; if (!ac.createStereoPanner) return level(1); var p = ac.createStereoPanner(); p.pan.value = x; return p; }
  function line() { for (var i = 1; i < arguments.length; i++) arguments[i - 1].connect(arguments[i]); return arguments[arguments.length - 1]; }
  function hiss(t, end) { var n = music.actx.createBufferSource(); n.buffer = bx.noise; n.loop = true; n.start(t, Math.random() * 1.9); n.stop(end); return n; }
  // A finished note leaves the desk at once. Left connected it would go on costing time until the browser tidied up.
  function retire(source) { var outs = Array.prototype.slice.call(arguments, 1); source.onended = function () { outs.forEach(function (n) { n.disconnect(); }); }; }
  function overtones(n, fall) {
    var im = new Float32Array(n + 1);
    for (var i = 1; i <= n; i++) im[i] = Math.pow(i, -fall);
    return music.actx.createPeriodicWave(new Float32Array(n + 1), im);
  }
  // The valley: sound runs out to eight slopes and back, each trip takes a little off the top, and every slope hears the others.
  // A recorded space this long (a convolver, like the room above) would cost a phone about ten times as much.
  function valley(secs, dark) {
    var ac = music.actx, into = level(1), all = level(-0.25), left = side(-0.85), right = side(0.85), out = level(0.3), x = into;
    function trip(s) { var d = ac.createDelay(1); d.delayTime.value = s; return d; }
    [[0.0131, 0.6], [0.0373, 0.55]].forEach(function (m) {   // smeared twice on the way in, so a click comes back as a rustle
      var a = level(1), d = trip(m[0]), b = level(1);
      line(x, a, d, b); line(d, level(m[1]), a); line(a, level(-m[1]), b); x = b;
    });
    [97, 119, 143, 161, 187, 211, 235, 259].forEach(function (ms, i) {
      var d = trip(ms / 1000), keep = level(Math.pow(10, -0.003 * ms / secs));
      line(x, d, filt('lowpass', dark, -4), keep, d); line(keep, all, d); line(keep, level(i % 4 < 2 ? 1 : -1), i % 2 ? right : left);
    });
    left.connect(out); right.connect(out);
    bx.valley = into; return out;
  }
  function openAir(B) {
    var ac = music.actx, air = B.air, secs = air.echo * 60 / B.bpm / 4;
    bx.loops = []; bx.last = {}; bx.missed = Infinity;
    bx.solo = level(1); bx.solo.connect(bx.master);
    line(valley(air.valley, 3200), filt('highpass', 180), level(air.far), bx.master);
    line(bx.drumShape, level(0.1), bx.valley);
    // The echo crosses to the other side each time it returns, darker than before, its pitch swaying a little.
    bx.echo = level(1);
    var sway = tone('sine', 0.27), by = level(0.0011 * (air.warp || 1)), back = level(air.back);
    sway.connect(by); sway.start(); bx.loops.push(sway);
    back.connect(bx.master); line(back, level(0.6), bx.valley);
    var d = [0, 1].map(function () { var x = ac.createDelay(3); x.delayTime.value = secs; by.connect(x.delayTime); return x; });
    d.forEach(function (x, i) {
      var thin = filt('highpass', 220, 0.5);
      line(x, filt('lowpass', air.dark, 0.5), thin, side(i ? -0.75 : 0.75), back); line(thin, level(air.again), d[1 - i]);
    });
    bx.echo.connect(d[0]);
    // What talks and what floats goes through six notches that drift up and down the sound.
    bx.talk = level(0.62 * (air.talk || 1));
    var drift = tone('sine', 0.13), deep = level(1500), last = bx.talk;
    drift.connect(deep); drift.start(); bx.loops.push(drift);
    for (var i = 0; i < 6; i++) { var notch = filt('allpass', 260 * Math.pow(1.75, i), 0.7); deep.connect(notch.detune); last = line(last, notch); }
    line(bx.talk, side(-0.4), bx.solo); line(last, side(0.4), bx.solo); line(last, level(0.35), bx.echo);
    // Wind: the same noise at two speeds, one each side, with slow sways of their own.
    if (air.wind) [[-0.6, 0.83, 0.071, 420], [0.6, 1, 0.113, 560]].forEach(function (w) {
      var n = ac.createBufferSource(), bp = filt('bandpass', w[3], 0.8), g = level(0.055 * air.wind), slow = tone('sine', w[2]), a = level(900), b = level(0.035 * air.wind);
      n.buffer = bx.noise; n.loop = true; n.playbackRate.value = w[1];
      line(n, bp, g, side(w[0]), bx.solo); line(slow, a, bp.detune); line(slow, b, g.gain);
      n.start(); slow.start(); bx.loops.push(n, slow);
    });
  }
  // The French horn. Lips buzz with all their overtones, the tube and bell let more of them out the harder it is blown, a hand in
  // the bell rounds it near 470 Hz. A tongued note scoops up into pitch behind a puff of breath; a slurred one bends from the last.
  function frenchHorn(t, midi, dur, loud, from, pan) {
    var f = hz(midi), end = t + dur, i;
    if (!bx.buzz) bx.buzz = overtones(24, 0.75);
    var lips = tone(bx.buzz, f), bore = filt('lowpass', 300, 0.6), bell = filt('lowpass', 300, 0.55), g = level(0), out = side(pan || 0);
    var top = Math.min(3200, 480 + 1050 * loud + f * 0.5 * loud), pk = 0.42 * loud;
    [bore.frequency, bell.frequency].forEach(function (q, k) {
      k = k ? 1.35 : 1;
      q.setValueAtTime(f * (from ? 1.5 : 0.9) * k, t);
      q.setTargetAtTime(top * 0.8 * k, t + 0.012, 0.038);
      q.setTargetAtTime(top * k, t + 0.16, Math.max(0.12, dur * 0.22));
      q.setTargetAtTime(top * 0.5 * k, t + dur * 0.62, Math.max(0.1, dur * 0.25));
      q.setTargetAtTime(f * k, end - 0.03, 0.07);
    });
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(pk * 0.72, t + (from ? 0.04 : 0.06));
    g.gain.setTargetAtTime(pk, t + 0.06, Math.max(0.1, dur * 0.2));
    g.gain.setTargetAtTime(pk * 0.62, t + dur * 0.6, Math.max(0.1, dur * 0.25));
    g.gain.setTargetAtTime(0, end - 0.03, 0.065);
    if (from) { lips.frequency.setValueAtTime(hz(from), t); lips.frequency.exponentialRampToValueAtTime(f, t + 0.055); }
    else { lips.detune.setValueAtTime(-38, t); lips.detune.setTargetAtTime(0, t, 0.022); }
    // No player holds a note quite still: it wanders a few cents, and a long one gains a slight vibrato.
    for (i = 1; i * 0.13 < dur; i++) lips.detune.setTargetAtTime((Math.random() - 0.5) * 9, t + i * 0.13, 0.06);
    if (dur > 0.9) { var vib = tone('sine', 4.9), deep = level(0); deep.gain.setValueAtTime(0, t + 0.5); deep.gain.linearRampToValueAtTime(7, t + 1.1); line(vib, deep, lips.detune); vib.start(t); vib.stop(end + 0.6); }
    var puff = level(0);
    puff.gain.setValueAtTime(0, t); puff.gain.linearRampToValueAtTime(from ? 0.02 : 0.1, t + 0.018); puff.gain.setTargetAtTime(0.01, t + 0.02, 0.03);
    line(hiss(t, end + 0.3), filt('bandpass', Math.min(1400, f * 2.6), 1.1), puff, bore);
    line(lips, filt('highpass', 240, 0.6), bore, bell, filt('peaking', 470, 0.9, 5), g, out, bx.solo);
    out.connect(bx.valley); out.connect(bx.echo);
    lips.start(t); lips.stop(end + 0.6); retire(lips, out);
  }
  // The trippy bass: a sine for weight, and above it a buzz shaped by a chest, a jaw and a lip, so every note says a vowel.
  // It opens its mouth once a note, or swings it open and shut sway times a second; a slide starts from the last note.
  function liquidBass(t, midi, dur, loud, from, sway) {
    var ac = music.actx, f = hz(midi), end = t + dur, quick = Math.min(0.09, dur * 0.35);
    var low = tone('sine', f), saw = tone('sawtooth', f, -7), sq = tone('square', f, 7), all = [low, saw, sq];
    var lowG = level(0), g = level(0), mix = level(0.5), jaw = filt('bandpass', 455, 4.2), lip = filt('bandpass', 1090, 6), warm = ac.createWaveShaper();
    warm.curve = softCurve(0.5);
    if (from) all.forEach(function (x) { x.frequency.setValueAtTime(hz(from), t); x.frequency.setTargetAtTime(f, t, Math.min(0.055, dur * 0.12)); });
    if (sway) {
      if (!bx.jawWave) bx.jawWave = ac.createPeriodicWave(new Float32Array([0, -1, 0.12]), new Float32Array(3));
      var chew = tone(bx.jawWave, sway);
      line(chew, level(900), jaw.detune); line(chew, level(620), lip.detune); chew.start(t); chew.stop(end + 0.3);
    } else [[jaw.detune, -750, 700], [lip.detune, -520, 480]].forEach(function (m) {
      m[0].setValueAtTime(m[1], t); m[0].linearRampToValueAtTime(m[2], t + quick); m[0].setTargetAtTime(m[1], t + quick, Math.max(0.07, dur * 0.3));
    });
    lowG.gain.setValueAtTime(0, t); lowG.gain.linearRampToValueAtTime(0.36 * loud, t + 0.014); lowG.gain.setTargetAtTime(0, end - 0.03, 0.02);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(loud, t + 0.012); g.gain.setTargetAtTime(0.72 * loud, t + 0.03, 0.18); g.gain.setTargetAtTime(0, end - 0.03, 0.02);
    line(low, lowG, bx.bass); saw.connect(mix); line(sq, level(0.55), mix);
    line(mix, filt('lowpass', 210, 1.2), level(0.7), g); line(mix, jaw, level(5), g); line(mix, lip, level(7), g);
    var thin = filt('highpass', 95);
    line(g, warm, thin, bx.talk);
    all.forEach(function (x) { x.start(t); x.stop(end + 0.2); }); retire(low, lowG, thin);
  }
  // A plain deep note for the horn's piece; a long one swells in like a drone.
  function deep(t, midi, dur, loud) {
    var f = hz(midi), end = t + dur, o = tone('sine', f), oct = tone('triangle', f * 2), g = level(0), slow = dur > 2.5;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.38 * loud, t + (slow ? 1.4 : 0.014)); g.gain.setTargetAtTime(0.3 * loud, t + (slow ? 1.4 : 0.03), 0.4);
    g.gain.setTargetAtTime(0, end - (slow ? 0.5 : 0.045), slow ? 0.3 : 0.022);
    o.connect(g); line(oct, level(0.26), g); line(g, filt('lowpass', 520), bx.bass);
    [o, oct].forEach(function (x) { x.start(t); x.stop(end + (slow ? 1.2 : 0.2)); }); retire(o, g);
  }
  // The endless slide (Shepard's tones, as Risset made them glide): sines an octave apart move together, each fading in at one end
  // and out at the other, so the sound keeps sinking, or climbing, and never gets anywhere.
  function endless(t, dur, way, loud) {
    var g = level(0), ends = [], n = 8, turns = Math.max(1, Math.round(dur / 9)), steps = 24;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.1 * loud, t + dur * 0.35); g.gain.setValueAtTime(0.1 * loud, t + dur * 0.85); g.gain.linearRampToValueAtTime(0, t + dur);
    for (var i = 0; i < n + turns; i++) {
      var o = tone('sine', 55), a = level(0), p = side(i % 2 ? 0.5 : -0.5), at = i - turns, curve = new Float32Array(steps + 1);
      for (var k = 0; k <= steps; k++) { var u = (at + turns * k / steps) / n; curve[k] = u < 0 || u > 1 ? 0 : Math.pow(Math.sin(Math.PI * u), 2); }
      var f0 = 55 * Math.pow(2, way > 0 ? at : n - 2 - at);
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * Math.pow(2, way * turns), t + dur);
      a.gain.setValueCurveAtTime(curve, t, dur);
      line(o, a, p, g); o.start(t); o.stop(t + dur + 0.05); ends.push(o);
    }
    line(g, bx.solo); line(g, level(0.8), bx.valley); retire(ends[0], g);
  }
  // The second bass sings: fretless, sliding between notes, each one swelling open just after it is plucked.
  function fretless(t, midi, dur, loud, from) {
    var f = hz(midi), end = t + dur, o = tone('sawtooth', f), body = tone('triangle', f), lp = filt('lowpass', f * 2, 3.2), g = level(0), out = side(-0.25), vib = tone('sine', 5.1), deep = level(0);
    [o, body].forEach(function (x) { if (from) { x.frequency.setValueAtTime(hz(from), t); x.frequency.setTargetAtTime(f, t, Math.min(0.06, dur * 0.2)); } deep.connect(x.detune); });
    deep.gain.setValueAtTime(0, t + 0.3); deep.gain.linearRampToValueAtTime(13, t + 0.7); vib.connect(deep);
    lp.frequency.setValueAtTime(f * 1.4, t); lp.frequency.linearRampToValueAtTime(Math.min(1500, f * 6.5), t + Math.min(0.2, dur * 0.4)); lp.frequency.setTargetAtTime(f * 2.2, t + Math.min(0.2, dur * 0.4), Math.max(0.12, dur * 0.4));
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.3 * loud, t + (from ? 0.03 : 0.012)); g.gain.setTargetAtTime(0.2 * loud, t + 0.05, 0.4); g.gain.setTargetAtTime(0, end - 0.03, 0.04);
    line(o, level(0.5), lp, g, filt('highpass', 90), out, bx.solo); line(body, level(0.6), lp);
    line(out, level(0.55), bx.echo); line(out, level(0.5), bx.valley);
    [o, body, vib].forEach(function (x) { x.start(t); x.stop(end + 0.4); }); retire(o, out);
  }
  // Haze: a soft chord that fades in and out of the next, the overtones of its upper notes brightening and dimming at their own pace.
  function haze(t, midis, dur) {
    if (!bx.mist) { bx.mist = overtones(5, 1.5); bx.glint = music.actx.createPeriodicWave(new Float32Array(9), new Float32Array([0, 0, 0, 0, 1, 0, 0.6, 0, 0.35])); }
    var g = level(0), lp = filt('lowpass', 900, 0.4), open = tone('sine', 0.09), end = t + dur, all = [open], rise = Math.min(1.6, dur * 0.45), pk = 0.16 / Math.sqrt(midis.length);
    line(open, level(700), lp.detune);
    midis.forEach(function (m, i) {
      var p = side((i % 2 ? 1 : -1) * (0.25 + 0.18 * i)), f = hz(m);
      [[0, 0.8], [-8, 0.42], [7, 0.36]].forEach(function (c) { var o = tone(bx.mist, f, c[0] + Math.random() * 3); line(o, level(c[1]), p); all.push(o); });
      if (i > 1) { var top = tone(bx.glint, f, 3), dim = level(0.14), breath = tone('sine', 0.05 + 0.043 * i); line(top, dim, p); line(breath, level(0.14), dim.gain); all.push(top, breath); }
      p.connect(lp);
    });
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(pk, t + rise); g.gain.setValueAtTime(pk, end - 0.2); g.gain.setTargetAtTime(0, end - 0.2, 0.45);
    line(lp, g, bx.music); line(g, level(0.7), bx.valley);
    all.forEach(function (x) { x.start(t); x.stop(end + 2.3); }); retire(open, g);
  }
  // Dew: a plucked tine, bright for an instant and then nearly pure.
  function dew(t, midi, loud, pan) {
    if (!bx.tine) bx.tine = music.actx.createPeriodicWave(new Float32Array(3), new Float32Array([0, 1, 0.16]));
    var f = hz(midi), g = level(0), ting = level(0), p = side(pan), a = tone(bx.tine, f), b = tone('sine', f * 5.41);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.25 * loud, t + 0.004); g.gain.setTargetAtTime(0, t + 0.006, 0.17);
    ting.gain.setValueAtTime(0.05 * loud, t); ting.gain.setTargetAtTime(0, t, 0.018);
    line(a, g, p); line(b, ting, p); p.connect(bx.solo); line(p, level(0.7), bx.echo); line(p, level(0.5), bx.valley);
    a.start(t); a.stop(t + 1); b.start(t); b.stop(t + 0.15); retire(a, p);
  }
  // A drop into still water: the bubble it leaves rings upwards.
  function drip(t, midi, pan) {
    var f = hz(midi), o = tone('sine', f), g = level(0), p = side(pan);
    o.frequency.setValueAtTime(f * 0.8, t); o.frequency.exponentialRampToValueAtTime(f * 1.45, t + 0.11);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.36, t + 0.006); g.gain.setTargetAtTime(0, t + 0.02, 0.035);
    line(o, g, p, bx.solo); p.connect(bx.echo); p.connect(bx.valley);
    o.start(t); o.stop(t + 0.4); retire(o, p);
  }
  // Dry leaves shaken once.
  function leaves(t, loud, pan) {
    var g = level(0), p = side(pan);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.5 * loud, t + 0.014); g.gain.setTargetAtTime(0, t + 0.016, 0.026);
    var n = hiss(t, t + 0.25);
    line(n, filt('bandpass', 6200 + Math.random() * 1200, 0.9), g, p, bx.solo); retire(n, p);
  }
  // A cricket: three quick strokes of one high note.
  function cricket(t, loud, pan) {
    var o = tone('sine', 4350 + pan * 260), g = level(0), p = side(pan);
    for (var i = 0; i < 3; i++) { var at = t + i * 0.021; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.18 * loud * (0.6 + 0.2 * i), at + 0.006); g.gain.linearRampToValueAtTime(0, at + 0.017); }
    line(o, g, p, bx.solo); line(p, level(0.35), bx.valley);
    o.start(t); o.stop(t + 0.1); retire(o, p);
  }
  // Two sticks knocked together, thrown into the echo.
  function stick(t, loud) {
    var g = level(0), knock = tone('sine', 860), kg = level(0);
    g.gain.setValueAtTime(2.1 * loud, t); g.gain.setTargetAtTime(0, t + 0.002, 0.013);
    knock.frequency.setTargetAtTime(610, t, 0.01); kg.gain.setValueAtTime(0.48 * loud, t); kg.gain.setTargetAtTime(0, t + 0.004, 0.022);
    line(hiss(t, t + 0.15), filt('bandpass', 1900, 3), g, bx.solo); line(knock, kg, bx.solo);
    [g, kg].forEach(function (x) { line(x, level(0.45), bx.echo); line(x, level(0.5), bx.valley); });
    knock.start(t); knock.stop(t + 0.2); retire(knock, g, kg);
  }
  // A frame drum: the skin's own three partials, and the slap of the hand.
  function skin(t, midi, loud) {
    var f = hz(midi), g = level(0), slap = level(0), all = [[1, 1], [1.59, 0.42], [2.14, 0.2]].map(function (m) {
      var o = tone('sine', f * m[0] * 1.35); o.frequency.exponentialRampToValueAtTime(f * m[0], t + 0.05); line(o, level(m[1]), g); return o;
    });
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.42 * loud, t + 0.004); g.gain.setTargetAtTime(0, t + 0.01, 0.15);
    slap.gain.setValueAtTime(0.22 * loud, t); slap.gain.setTargetAtTime(0, t, 0.012);
    g.connect(bx.drums); line(hiss(t, t + 0.12), filt('bandpass', 1300, 0.8), slap, bx.drums); line(g, level(0.3), bx.valley);
    all.forEach(function (o) { o.start(t); o.stop(t + 1.1); }); retire(all[0], g, slap);
  }
  function frog(t, pan) {
    var o = tone('sawtooth', 92), gate = tone('square', 31), chop = level(0.5), half = level(0.5), g = level(0), p = side(pan);
    o.frequency.setTargetAtTime(118, t + 0.03, 0.05);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1.2, t + 0.03); g.gain.setTargetAtTime(0, t + 0.13, 0.03);
    line(gate, half, chop.gain); line(o, chop, filt('bandpass', 640, 3), g, p, bx.solo); line(p, level(0.6), bx.echo); line(p, level(0.8), bx.valley);
    [o, gate].forEach(function (x) { x.start(t); x.stop(t + 0.35); }); retire(o, p);
  }
  // A gust: wind that rises, passes from one side to the other, and is gone.
  function gust(t, dur, way) {
    var bp = filt('bandpass', 300, 1.1), g = level(0), p = side(0);
    bp.frequency.setValueAtTime(260, t); bp.frequency.exponentialRampToValueAtTime(1500, t + dur * 0.75); bp.frequency.exponentialRampToValueAtTime(420, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.09, t + dur * 0.35); g.gain.linearRampToValueAtTime(0.34, t + dur * 0.78); g.gain.linearRampToValueAtTime(0, t + dur);
    if (p.pan) { p.pan.setValueAtTime(-0.85 * way, t); p.pan.linearRampToValueAtTime(0.85 * way, t + dur); }
    var n = hiss(t, t + dur + 0.05);
    line(n, bp, g, p, bx.solo); line(p, level(0.6), bx.valley); retire(n, p);
  }
  // A thrush far off: one held whistle, then a flurry, all on the overtones of one low note, as the horn's calls are.
  function thrush(t, root, pan, loud) {
    var o = tone('sine', 1000), g = level(0), p = side(pan), f = hz(root), at = t + 0.34, n = 5 + Math.floor(Math.random() * 4), high = 6 + Math.floor(Math.random() * 3);
    o.frequency.setValueAtTime(f * high, t); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.09 * loud, t + 0.06); g.gain.setValueAtTime(0.09 * loud, t + 0.26); g.gain.linearRampToValueAtTime(0, t + 0.32);
    for (var i = 0; i < n; i++) {
      var h = high + Math.round((Math.random() - 0.25) * 6), len = 0.045 + Math.random() * 0.05;
      o.frequency.setValueAtTime(f * h * 0.985, at); o.frequency.linearRampToValueAtTime(f * h * 1.02, at + len);
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.08 * loud * (1 - i / n * 0.6), at + 0.012); g.gain.linearRampToValueAtTime(0, at + len);
      at += len + 0.018 + Math.random() * 0.03;
    }
    line(o, g, p, bx.solo); line(p, level(1.4), bx.valley); line(p, level(0.5), bx.echo);
    o.start(t); o.stop(at + 0.05); retire(o, p);
  }

  // ---- the scheduler: a bar is 16 steps; drums repeat every two bars; music follows the track's phrase ----
  function pat(s) { return (s || '').replace(/[|\s]/g, ''); }
  function vel(ch) { return ch === 'x' ? 1 : ch === 'g' ? 0.45 : ch === 'o' ? 1 : 0; }
  function scheduleStep(step, t0) {
    var B = BEATS[beats.idx], ac = music.actx;
    var spb = 60 / B.bpm, st = spb / 4;
    var bar = Math.floor(step / 16) % beats.bars, s16 = step % 16, dstep = step % 32;
    var hum = B.feel.humanize / 1000;
    var sw = (s16 % 2 === 1) ? (2 * B.swing - 1) * st : 0;
    var t = t0 + sw;
    if (B.air) { outdoorStep(B, step, bar * 16 + s16, t, st); return; }
    var d = B.drums, c;
    c = pat(d.kick)[dstep]; if (vel(c)) kick(t + B.feel.kickOff[Math.floor(step / 2) % B.feel.kickOff.length] / 1000 + (Math.random() - 0.5) * hum, vel(c), B);
    c = pat(d.snare)[dstep]; if (vel(c)) snare(t + B.feel.snareOff / 1000 + (Math.random() - 0.5) * hum, vel(c), B);
    c = pat(d.clap)[dstep]; if (vel(c)) clap(t + B.feel.snareOff / 1000 + 0.004, vel(c));
    c = pat(d.hat)[dstep]; if (vel(c)) hat(t + B.feel.hatOff / 1000 + (Math.random() - 0.5) * hum * 0.6, vel(c) * (0.8 + 0.2 * Math.random()), false);
    c = pat(d.ohat)[dstep]; if (vel(c)) hat(t + B.feel.hatOff / 1000, 0.8, true);
    function at(list, fn) {
      if (!list) return;
      for (var i = 0; i < list.length; i++) { var e = list[i]; if (e[0] === bar && e[1] === s16) fn(e); }
    }
    at(B.bass && B.bass.notes, function (e) { bass(t + 0.004, N(e[2]), e[3] * st, B.bass.kind); });
    at(B.keys && B.keys.notes, function (e) {
      if (B.keys.kind === 'rhodes') rhodes(t, e[2], e[3] * st, !!B.keys.warm);
      else stab(t, e[2], e[3] * st, !!B.keys.clean);
    });
    at(B.lead, function (e) {
      if (B.leadKind === 'clarinet') clarinet(t, N(e[2]), e[3] * st);
      else lead(t, N(e[2]), e[3] * st, e[4]);
    });
    at(B.piano, function (e) { piano(t + (Math.random() - 0.5) * hum, N(e[2]), e[3] * st); });
    at(B.strings, function (e) { strings(t, e[2], e[3] * st); });
    at(B.horn, function (e) { horn(t, e[2], e[3] * st, B.hornKind); });
    at(B.scratch, function (e) { scratch(t); });
  }
  // One step of an outdoor piece. Every note also leaves a cue, so that the dish can draw it when it is heard (src/blooms.js).
  function outdoorStep(B, step, pos, t, st) {
    var hum = B.feel.humanize / 1000, last = bx.last, v;
    function on(part) { return !B.plan[part] || B.plan[part].charAt(pos >> 4) === 'x'; }
    function hit(part) { var p = pat(B.drums[part]); return on(part) ? vel(p.charAt(step % p.length)) : 0; }
    function loose(k) { return (Math.random() - 0.5) * hum * (k || 1); }
    function cue(part, midi, secs, loud, more) {
      beats.cues.push(Object.assign({ part: part, t: t, at: pos / (beats.bars * 16), midi: midi, secs: secs, loud: loud }, more));
      if (beats.cues.length > 160) beats.cues.shift();   // nobody is drawing them
    }
    function each(part, fn) {
      if (B[part] && on(part)) (B[part].notes || B[part]).forEach(function (e) {
        var late = pos - e[0] * 16 - e[1];
        if (late === 0) fn(e, e[3]);
        else if (late > 0 && late <= bx.missed && e[3] - late > 1) fn(e, e[3] - late);   // its start fell in a pause or a stall: pick it up from here
      });
    }
    if ((v = hit('kick'))) { kick(t + B.feel.kickOff[Math.floor(step / 2) % B.feel.kickOff.length] / 1000 + loose(), v, B); cue('kick', 0, 0, v); }
    if ((v = hit('snare'))) { snare(t + B.feel.snareOff / 1000 + loose(), v * 0.7, B); cue('stick', 0, 0, v); }
    if ((v = hit('stick'))) { stick(t + B.feel.snareOff / 1000 + loose(), v); cue('stick', 0, 0, v); }
    if ((v = hit('leaf'))) leaves(t + loose(), v, pos % 4 < 2 ? 0.35 : -0.35);
    if ((v = hit('cricket'))) cricket(t + loose(2), v, step % 8 < 4 ? -0.6 : 0.55);
    each('bass', function (e, len) {
      var m = N(e[2]), from = e[4] ? last.bass : 0, liquid = B.bass.kind === 'liquid', sway = liquid && e[5] ? e[5] * B.bpm / 60 : 0;
      if (liquid) liquidBass(t + 0.004, m, len * st, 1, from, sway); else deep(t + 0.004, m, len * st, e[5] || 1);
      cue('bass', m, len * st, 1, { from: from, sway: sway }); last.bass = m;
    });
    each('sing', function (e, len) {
      var m = N(e[2]), from = e[4] ? last.sing : 0;
      fretless(t + loose(), m, len * st, 1, from); cue('sing', m, len * st, 1, { from: from }); last.sing = m;
    });
    each('haze', function (e, len) { haze(t, e[2], len * st); });
    each('horn', function (e, len) {
      e[2].forEach(function (m, i) {
        var from = e[4] && last.horn ? last.horn[i] : 0, loud = (e[5] || 0.8) * (i ? 0.8 : 1);
        frenchHorn(t + 0.01 + i * 0.012 + loose(), m, len * st, loud, from, i ? 0.3 : -0.12);
        cue('horn', m, len * st, loud, { from: from, voice: i, echo: B.air.echo * st });
      });
      last.horn = e[2];
    });
    if (B.dew && on('dew') && step % B.dew.every === 0) {
      var k = step / B.dew.every, m = B.dew.notes[k % B.dew.notes.length];
      dew(t + loose(), m, (B.dew.soft || 1) * (0.7 + 0.3 * Math.random()), k % 2 ? 0.55 : -0.55); cue('dew', m, 0, 0.5);
    }
    // the rest have no length to pick up: [bar, step, then what each one needs]
    function once(part, fn) { if (B[part] && on(part)) B[part].forEach(function (e) { if (e[0] * 16 + e[1] === pos) fn(e); }); }
    once('skin', function (e) { skin(t + loose(), N(e[2]), 1); cue('kick', N(e[2]), 0, 0.6); });
    once('drip', function (e) { drip(t + loose(2), N(e[2]), e[3] || 0.4); cue('drip', N(e[2]), 0, 1); });
    once('frog', function (e) { frog(t + loose(2), e[2]); });
    once('thrush', function (e) { thrush(t + loose(4), N(e[2]), e[3], e[4] || 1); cue('thrush', N(e[2]), 1, 1, { way: e[3] }); });
    once('gust', function (e) { gust(t, e[2] * st, e[3]); cue('gust', 0, e[2] * st, 1, { way: e[3] }); });
    once('endless', function (e) { endless(t, e[2] * st, e[3], e[4]); cue('endless', 0, e[2] * st, 1, { way: e[3] }); });
    bx.missed = 0;
  }
  function beatTick() {
    var ac = music.actx, B = BEATS[beats.idx], st = 60 / B.bpm / 4;
    // A late UI frame must not start a backlog of past notes all at once.
    // Leave room for negative humanization offsets and keep the original beat grid.
    var earliest = ac.currentTime + 0.035;
    if (beats.nextT < earliest) {
      var missed = Math.ceil((earliest - beats.nextT) / st);
      beats.step += missed; beats.nextT += missed * st; bx.missed = (bx.missed || 0) + missed;
    }
    while (beats.nextT < ac.currentTime + 0.35) {
      scheduleStep(beats.step, beats.nextT);
      beats.step++;
      beats.nextT += st;
    }
  }
  function startBeat(i) {
    if (!ensureCtx()) { say('Audio is not available in this browser.'); return; }
    stopMusic();
    beats.idx = i; beats.step = 0; beats.lastLead = null;
    runBeat();
  }
  function runBeat() {
    beatBuild();
    var B = BEATS[beats.idx];
    beats.bars = B.bars || 4;
    beats.on = true; beats.paused = false;
    beats.nextT = music.actx.currentTime + 0.08;
    bx.out.gain.value = 0.55 * beats.volume;
    bx.drumLP.frequency.value = B.bus.drumLP;
    bx.musicLP.frequency.value = B.bus.musicLP;
    bx.drums.gain.value = B.bus.drums;
    bx.music.gain.value = B.bus.music;
    bx.bass.gain.value = B.bus.bass;
    bx.drumShape.curve = softCurve(B.bus.grit);
    bx.verbGain.gain.value = B.bus.verb;
    if (B.air) openAir(B); else crackleStart();
    beats.timer = setInterval(beatTick, 30);
    beatTick();
    setMusicOn(true, 'beat');
    syncBeatChips();
    say('Playing ' + B.name + ' — ' + B.style);
  }
  function silenceBeat() {
    clearInterval(beats.timer); beats.timer = null;
    if (bx.crackle) { try { bx.crackle.stop(); } catch (e) {} bx.crackle = null; }
    // Retire this graph so queued notes and reverb cannot return on the next start.
    if (bx.out) { bx.out.gain.value = 0; bx.out.disconnect(); }
    if (bx.loops) bx.loops.forEach(function (s) { s.stop(); });
    beats.built = false; beats.cues = []; bx = {};
  }
  function pauseBeat() {
    if (!beats.on) return;
    // Resume at the next audible step, not beyond the look-ahead queue we retire.
    var st = 60 / BEATS[beats.idx].bpm / 4;
    beats.step -= Math.min(beats.step, Math.max(0, Math.floor((beats.nextT - music.actx.currentTime) / st)));
    silenceBeat();
    beats.on = false; beats.paused = true;
    setMusicOn(false);
    syncBeatChips();
  }
  function resumeBeat() {
    if (!beats.paused || !ensureCtx()) return;
    runBeat();
  }
  function setBeatVolume(volume) {
    beats.volume = Math.max(0, Math.min(1, volume));
    if (bx.out) bx.out.gain.value = beats.on ? 0.55 * beats.volume : 0;
  }
  function stopBeat() {
    if (!beats.on && !beats.paused) return;
    silenceBeat();
    beats.on = false; beats.paused = false; beats.idx = -1;
    beats.step = 0; beats.nextT = 0; beats.lastLead = null;
    syncBeatChips();
  }
  function syncBeatChips() {
    var chips = $('beatChips').children;
    for (var i = 0; i < chips.length; i++) chips[i].setAttribute('aria-pressed', beats.on && i === beats.idx ? 'true' : 'false');
  }
  BEATS.forEach(function (B, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = B.name; b.title = B.style;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () { if (beats.on && beats.idx === i) { stopMusic(); } else startBeat(i); });
    $('beatChips').appendChild(b);
  });
