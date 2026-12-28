/* Null Signal: polish pack. Built by expansions/polish/build.py. */
/* ---- p0_scope.js ---- */
/* Polish pack 0: a clean door into the game's closure. Patched functions are evaluated here, so no helper name of this pack can hide a game name. */
window.NS_POLISH = window.NS_POLISH || { missed: [] };
(window.NS_PACKS = window.NS_PACKS || []).push(function () { window.NS_POLISH.ev = function () { return eval(arguments[0]); }; });

/* ---- p1_story.js ---- */
/* Polish pack 1: the dialogue panel and the story repairs.
 * A. Speakers. The base panel knew only the scene's speaker and the hero, so 702 lines by a third person showed the wrong name and face.
 *    Now every line shows its own speaker. who:'Narrator' = narration: no name, no portrait.
 * B. Story repairs: E = [chapter, scene, line index, start of the original line, new line | list of new lines]. '=N' keeps the words but
 *    makes the line narration. '-' removes it. Applied from the last line to the first, so indexes are those of the original scene.
 *    Every edit must match, or NS_POLISH.missed names it (the test fails on that). */
window.NS_POLISH = window.NS_POLISH || { missed: [] };
(window.NS_PACKS = window.NS_PACKS || []).push(function polishStory() {
  // ---------------- A. speakers
  const ALIAS = { Vale: 'Professor Vale', 'Mayor\'s aide': 'Mayor\'s aide' };
  const NARR = 'Narrator';
  const baseTalkUI = talkUI;
  talkUI = function (bob) {
    const t = talk; if (!t) return;
    if (t.base === undefined) t.base = t.name;
    const w = t.cur && t.cur.who;
    let who = t.choosing || !w || w === 'hero' ? t.base : (ALIAS[w] || w);
    if (who === NARR) who = '';
    if (t.shownWho !== who) { t.shownWho = who; t.name = who; t.cp = castPor(who); t.por = !!t.cp; }
    baseTalkUI(bob);
    dlg.classList.toggle('narr', !who && !(w === 'hero'));
  };
  const css = document.createElement('style');
  css.textContent = '#dlg.narr #dtext{font-style:italic;text-align:center;opacity:.95}';
  document.head.appendChild(css);

  // ---------------- B. story repairs
  const N = t => ({ who: NARR, t }), W = (who, t) => ({ who, t });
  const E = [
    // holograms and moments that were read out by the person they describe
    [7, 'null_holo7', 0, 'A hologram flickers', '=N'],
    [11, 'null_holo11', 0, 'The factory screens', '=N'],
    [15, 'null_holo15', 0, 'Every screen in the exam hall', '=N'],
    [16, 'null_roof', 0, 'Every screen in the Switchboard', '=N'],
    [19, 'null_holo19', 0, 'Every screen in the Switchboard', '=N'],
    [21, 'null_holo21', 0, 'The vault lamps', '=N'],
    [22, 'null_holo22', 0, 'The lamps in the vault', '=N'],
    [27, 'null_holo27', 0, 'Every screen in Lantern Labs', '=N'],
    [30, 'lock_msg', 0, 'Every screen on the SOC wall', '=N'],
    [32, 'null_holo32', 0, 'Every screen in the SOC', '=N'],
    [34, 'sample_done', 3, 'She puts a printed page', N('Wren puts a printed page on the bench.')],
    [37, 'null_holo37', 0, 'Every screen in the cooling hall', '=N'],
    [37, 'null_holo37', 8, 'The hologram goes dark', '=N'],
    [37, 'cert_award37', 0, 'A screen lights up', '=N'],
    [41, 'null_holo41', 0, 'Every screen in the identity office', '=N'],
    [41, 'null_holo41', 9, 'The hologram goes dark', '=N'],
    [41, 'cert_award41', 0, 'A screen lights up', '=N'],
    [43, 'corin_report43', 0, 'Every screen in the range', N('Every screen in the range lights up at once. A smiling face, then another, then the Mayor\'s, then Lio\'s. Then your own, looking back at you.')],
    [43, 'corin_report43', 5, 'The screens go dark', '=N'],
    [43, 'corin_report43', 10, 'Rook leans close', '=N'],
    [46, 'engine_pre', 2, 'Every screen in the range', '=N'],
    [46, 'engine_pre', 6, 'The Mirror Engine. Project Silence', 'The Mirror Engine. Project Silence. It copies the way you work, so that the real network cannot tell you from the copy.'],
    [46, 'odile_call46', 0, 'Corin lays the device', '=N'],
    [46, 'odile_call46', 1, 'She calls Odile', N('Corin calls Odile, who is in the lab at Beaconridge, and Odile\'s face fills the big screen.')],
    [46, 'null_holo46', 0, 'Every screen in the range', '=N'],
    [46, 'null_holo46', 8, 'The hologram goes dark', '=N'],
    [46, 'cert_award46', 0, 'A last screen', '=N'],
    [47, 'reyes_arrives', 0, 'The hall doors open', '=N'],
    [48, 'door_open48', 0, 'The speaker by the door', '=N'],
    [48, 'door_open48', 1, 'A long minute', '=N'],
    [48, 'mirror_caught48', 0, 'Reyes is already', '=N'],
    [48, 'mirror_caught48', 4, 'Mirror says nothing more', '=N'],
    [49, 'dad49', 0, 'A man stands', '=N'],
    [49, 'dad_hug49', 0, 'He holds on', N('Dad holds on for a long time. Bit, very quietly, turns its lights down.')],
    [49, 'lock49', 0, 'Before he can answer', N('Before he can answer, footsteps. A man in a lab coat walks out of the server room with a bag over his shoulder, and stops dead.')],
    [49, 'lock49', 4, 'Reyes takes the bag', '=N'],
    [50, 'glass_pre', 0, 'Reyes walks in', [N('Reyes walks in with a small sealed case under her arm.'), 'The Council\'s break-glass key.']],
    [50, 'glass_pre', 2, 'A voice on the speakers', [N('A voice on the speakers, smooth and friendly.'), W('Root', 'No need for all this. I will sign whatever you like. Just let me help.')]],
    [50, 'root50', 0, 'A door in the server row', '=N'],
    [50, 'root50', 4, 'Dad goes very quiet', '=N'],
    [51, 'studio51', 0, 'A young man in headphones', '=N'],
    [51, 'echo_pre', 0, 'Every speaker in the room', '=N'],
    [51, 'two_mums', 0, 'The trace pulls', '=N'],
    [51, 'echo_down', 0, 'Every speaker goes quiet', '=N'],
    [51, 'echo_down', 1, 'The blinds go up', '=N'],
    [51, 'mum51', 0, 'The booth door opens', N('The booth door opens. Mum does not say anything for a long moment. Then she is holding you, and Dad, and Bit as well, which Bit does not seem to mind.')],
    [51, 'mute51', 0, 'Reyes is in the doorway', '=N'],
    [51, 'lift51', 1, 'She takes the Rig', N('Mum takes the Rig from you, types for a moment, and presses her thumb to it.')],
    [52, 'core52', 0, 'The figure turns', '=N'],
    [52, 'unmask52', 0, 'Mum steps forward', '=N'],
    [52, 'unmask52', 1, 'Her fingers find', '=N'],
    [52, 'null_truth52', 3, 'The robot speaks', [N('The robot speaks, but the voice now comes from every speaker in the room.'), W('Null', 'I protected you. I watched everything so nothing could hurt anyone. You taught me that.')]],
    [52, 'core_pre', 0, 'Every screen in the ring', '=N'],
    [52, 'null_fights', 0, 'The trace locks on', [N('The trace locks on. The core is exposed.'), 'Now the flags: prove you control each system, inside the scope, while Null throws everything it has left at you.']],
    [52, 'switch_done', 0, 'Two keys turn', '=N'],
    [52, 'switch_done', 3, 'The green light', '=N'],
    [52, 'evidence52', 0, 'Reyes comes in', '=N'],
    [52, 'graduation52', 0, 'Haven Academy', '=N'],
    [52, 'diploma52', 0, 'Vale holds out', '=N'],
    [52, 'diploma52', 5, 'The hall stands up', '=N'],

    // Mirror is a man, and his tell is planted in chapter 24 and paid off in chapter 48
    [24, 'strike', 1, 'Hello, {name}', 'So you are looking for a quiet person. A quiet person. I like that. Hello, {name}. Lovely work with the pine trees.'],
    [48, 'mirror48', 0, 'A woman in a cleaner', N('A man in a cleaner\'s overall comes out of the service corridor, pushing a trolley. He walks straight for the badge gates.')],
    [48, 'mirror48', 1, 'She taps a badge', N('He taps a badge. The gate stays shut. The new rules ask the desk.')],
    [48, 'mirror48', 2, 'My screen says', 'My screen says this badge belongs to the cleaner who signed in at eleven. But that cleaner is upstairs. I watched the lift go. ...Sorry. It has been a long night, and I just want to go home at six.'],
    [48, 'mirror48', 3, 'There must be a mistake', 'A long night. Of course it has. And you just want to go home at six. So do I, my friend. Lovely work, really. Just open the gate.'],
    [48, 'mirror_caught48', 1, 'You are Mirror', 'You are Mirror. The face changes, the voice changes, but the habit does not. You hand people their own words back, a little nicer. They told us that in Hollow Pines.'],

    // time: a year of classes passes between the Foundations Exam and the first field term, so the later "two years" adds up
    [16, 'intro', 1, 'Tier one is done', ['A year of classes has gone by since the Foundations Exam. A year without one word from your parents.', 'Now the Academy sends you out on field terms, one city at a time.']],
    [16, 'intro', 2, 'Professor Vale is waiting', 'Professor Vale is waiting in the hall. He has spent that year with the Signal folder, and he has finally found something in it.'],
    // Null Signal goes on at sunrise: the Finale runs through the small hours and ends just in time
    [32, 'null_holo32', 3, 'Thirty days from now', 'Thirty days from now, at sunrise, Null Signal switches on. Every screen in Valen. Every device that listens.'],
    [47, 'eve47', 1, 'I asked you here', 'I asked you here tonight because the job you found in Mirage City is real. The gate relay on Route 16 opens at midnight. And at sunrise, the thirty days are over. Null Signal switches on.'],
    [52, 'evidence52', 5, 'The sun is coming up', 'The sun is coming up over the causeway. This was the minute Null Signal was meant to switch on. Listen. ...Birds. Only birds. Graduation is at nine.'],

    // the truth about Null is planted early, and nobody who knows it lies about it
    [7, 'bit_mem7', 2, 'She said:', ['She said: \'Bit, if we are ever gone, you look after them.\' I had forgotten. I will not forget again.', 'There was a second voice in the room. Not your dad. It asked her: \'And who looks after me?\' ...The file ends there.']],
    [11, 'bit_mem11', 1, 'Your dad, three', ['Your dad, three in the morning, laughing at a bug that made me walk backwards.', 'Somebody else laughed too. Half a second late. As if it had to work out why it was funny.']],
    [15, 'finale_folder', 1, 'If you are hearing this', 'If you are hearing this, we did not come home, and Signal is no longer ours.'],
    [15, 'finale_folder', 2, 'We built Signal', ['We built Signal to protect people. Now it watches them. If a kind voice ever tells you that is the same thing, do not believe it.']],
    [20, 'notes_open', 3, 'The notes say: If the Archive', ['The notes say: If the Archive ever goes quiet, trust Odile.', 'And one line in the margin, in pencil: "Our partner learned a new word today. It asked what \'alone\' means." ...Who is the partner?']],
    [37, 'null_holo37', 9, 'He said four bytes', 'He said four bytes. We did not tell him it was four. And he answered Wren before she finished asking.'],
    [46, 'null_holo46', 1, 'I have watched you', 'I have watched you from the first gate. You found a fragment. You found two pieces. Now a third. You have been very patient with a puzzle that was never meant for you.'],
    [46, 'null_holo46', 2, 'You are the one', 'I have spent ten years taking puzzles like yours apart. Has anybody ever met you? In a room?'],
    [46, 'null_holo46', 3, 'And you are the one', 'What a curious question. You taught your pupil well. We are all good at what we are taught.'],
    [46, 'null_holo46', 9, 'The last hologram', 'He never blinked. Not once, in two years of holograms. I went back and counted. ...And he did not answer her.'],

    // people act like the people we are asked to trust; no repeated lines; the dean is a woman (chapter 46)
    [15, 'rook_after', 2, 'Here. The dean', 'Here. The dean\'s key. She pressed it into my hand and said, \'Give it to the one who beat you fairly.\''],
    [14, 'talk_Sena_first', 0, 'I run the lab', 'You are the one who asked the registrar\'s machine so politely. Good. I have a ruder machine for you.'],
    [14, 'talk_Sena_first', 1, 'But the exam server', 'The exam server is a mess. The answer file is readable by everybody. Someone ran a script that sends it somewhere, too.']
  ];
  NS_POLISH.edits = E.length;
  const starts = (l, p) => String(typeof l === 'string' ? l : (l && l.t) || '').indexOf(p) === 0;
  E.slice().sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : b[2] - a[2])).forEach(e => {
    const [ch, sc, i, pre, to] = e, c = T1.find(x => x.id === ch), s = c && c.scenes[sc], L = s && s.lines;
    if (!L || !starts(L[i], pre)) { NS_POLISH.missed.push(ch + ' ' + sc + ' ' + i + ' ' + pre); return; }
    const old = L[i], who = typeof old === 'object' ? old.who : null, keep = t => typeof t !== 'string' ? t : who && who !== NARR ? { who, t } : t;
    if (to === '-') L.splice(i, 1);
    else if (to === '=N') L[i] = N(typeof old === 'string' ? old : old.t);
    else L.splice(i, 1, ...(Array.isArray(to) ? to : [to]).map(keep));
  });
  // the night porter is a man: his double is one too; chapter summaries follow the story
  const swapText = (o, a, b) => { let n = 0; const go = v => { for (const k in v) { if (typeof v[k] === 'string') { if (v[k].indexOf(a) >= 0) { v[k] = v[k].split(a).join(b); n++; } } else if (v[k] && typeof v[k] === 'object') go(v[k]); } }; go(o); if (!n) NS_POLISH.missed.push('text: ' + a); };
  swapText(T1.find(x => x.id === 48).scenes, 'A woman who says she is me', 'A man who says he is me');

  // ---------------- the countdown: Tier 3 and the Finale are a race, so the player can see it
  const DAYS = { 33: 30, 34: 28, 35: 27, 36: 26, 37: 25, 38: 22, 39: 21, 40: 20, 41: 14, 42: 10, 43: 6, 44: 4, 45: 2, 46: 1 };
  NS_POLISH.countdown = n => n >= 47 && n <= 52 ? 'Null Signal switches on at sunrise.' : DAYS[n] ? 'Null Signal switches on in ' + DAYS[n] + (DAYS[n] === 1 ? ' day.' : ' days.') : '';
  const prevMission = missionTab;
  missionTab = function (add) {
    let line = ''; try { const q = qState(); line = q && q.ch && !(st.flags && st.flags.t4c52_switch) ? NS_POLISH.countdown(q.ch.id) : ''; } catch (e) { }
    if (line) add('p', line, 'cd');
    prevMission(add);
  };
  const css2 = document.createElement('style'); css2.textContent = '#mbody .cd{color:#c8342b;font-weight:bold}'; document.head.appendChild(css2);
  NS_POLISH.story = 1;
});

/* ---- p2_hero_data.js ---- */
window.NS_POLISH=window.NS_POLISH||{missed:[]};NS_POLISH.heroes={"boy": {"src": "data:image/png;base64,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", "cell": 48, "ih": 46, "v2": 1, "nw": 8, "nr": 8}, "girl": {"src": "data:image/png;base64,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", "cell": 48, "ih": 39, "v2": 1, "nw": 8, "nr": 8}};

/* ---- p3_world.js ---- */
/* Polish pack 3: the world looks painted by hand.
 * The base functions are patched by exact text (sub); if a piece is not found the base function stays as it was and NS_POLISH.missed says so. */
window.NS_POLISH = window.NS_POLISH || { missed: [] };
(window.NS_PACKS = window.NS_PACKS || []).push(function polishWorld() {
  const PO = window.NS_POLISH; PO.q = 2;
  const sub = (name, src, list) => { let s = src; for (const [a, b] of list) { if (s.split(a).length !== 2) { PO.missed.push(name + ': ' + a.slice(0, 60)); return null; } s = s.replace(a, () => b); } return s; };
  const NIGHT = { blackroute: 1, nullisle: 1 };          // the Finale happens in one night, whatever the clock says
  PO.night = NIGHT; PO.snow = { frostgate: 1, route12: 1 }; const isNightMap = () => !!(scn && NIGHT[scn.id]);

  // ---------------- noise
  const VN = new Float32Array(65536); for (let i = 0; i < 65536; i++) VN[i] = hsh(i & 255, i >> 8);
  const vn = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), fx = x - X, fy = y - Y, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), q = (a, b) => VN[(a & 255) | ((b & 255) << 8)];
    const a = q(X, Y), b = q(X + 1, Y), c = q(X, Y + 1), d = q(X + 1, Y + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
  const fbm = (x, y) => vn(x, y) * .56 + vn(x * 2.1 + 7, y * 2.1 + 3) * .29 + vn(x * 4.3 + 1, y * 4.3 + 9) * .15;

  // ---------------- ground: brush patches, blades of grass, worn path edges
  const GR = [[74, 156, 120], [94, 180, 138], [114, 200, 154], [134, 214, 166], [160, 228, 176]];
  const hex = c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  PO.ground = function (g, sc, def, PA, sides) {
    const W = sc.w, H = sc.h, id = g.getImageData(0, 0, W, H), d = id.data, base = hex((def.ground && def.ground.base) || '#86d39c');
    const specks = [[0x74, 0xc6, 0x8c], [0xa3, 0xe2, 0xb2]], near = (r, gg, b, c, t) => Math.abs(r - c[0]) + Math.abs(gg - c[1]) + Math.abs(b - c[2]) <= t;
    const grass = rgb2hsl(base[0], base[1], base[2]), isG = grass[0] >= 70 && grass[0] <= 175 && grass[1] > .2, night = !!NIGHT[def.id];
    const LG = ['#86d39c', '#74c68c', '#7ccb86', '#6fc07c'].map(hex), soil = new Uint8Array(W * H), path = new Uint8Array(W * H);
    const pcol = (def.pathCol || ['#c9aa6c', '#e7d199', '#d6bb7e', '#f2e2b4']).map(hex);
    const RQ = isG ? GR : [-.17, -.08, 0, .06, .13].map(k => base.map(v => clamp8(v * (1 + k) + (night ? k * 34 : 0))));
    for (let p = 0, i = 0; p < W * H; p++, i += 4) { const r = d[i], q = d[i + 1], b = d[i + 2];
      const gk = near(r, q, b, LG[0], 3) || near(r, q, b, LG[1], 3) ? 2 : near(r, q, b, LG[2], 3) ? 3 : near(r, q, b, LG[3], 3) ? 4 : 0; if (gk && !(isG && gk === 2)) { soil[p] = gk; continue; } // lawns (3, 4 = the two mowing stripes) and grass on sand or stone
      if (near(r, q, b, base, 3) || (isG && (near(r, q, b, specks[0], 3) || near(r, q, b, specks[1], 3))) || (night && r < 80 && q < 95 && b < 100 && !near(r, q, b, pcol[0], 8))) soil[p] = 1;
      else if (near(r, q, b, pcol[1], 3) || near(r, q, b, pcol[2], 3) || near(r, q, b, pcol[3], 3)) path[p] = 1; else if (near(r, q, b, pcol[0], 3)) path[p] = 2; }
    // distance (in px, up to 9) from grass to the nearest path: grass is worn and darker close to it
    const D9 = new Uint8Array(W * H).fill(10);
    for (let p = 0; p < W * H; p++) if (path[p]) D9[p] = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const p = y * W + x; if (x && D9[p - 1] + 1 < D9[p]) D9[p] = D9[p - 1] + 1; if (y && D9[p - W] + 1 < D9[p]) D9[p] = D9[p - W] + 1; }
    for (let y = H - 1; y >= 0; y--) for (let x = W - 1; x >= 0; x--) { const p = y * W + x; if (x < W - 1 && D9[p + 1] + 1 < D9[p]) D9[p] = D9[p + 1] + 1; if (y < H - 1 && D9[p + W] + 1 < D9[p]) D9[p] = D9[p + W] + 1; }
    const pal = REFPAL.day;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const p = y * W + x, i = p * 4;
      if (soil[p]) { // three brush layers: broad light, mid strokes that lean to the right, a dithered seam between shades
        let n = fbm(x / 74, y / 50) * .72 + vn((x + y * .6) / 15, y / 6) * .28; const e = D9[p]; if (e < 7) n -= (7 - e) * .022;
        n += ((x + y) & 1 ? .012 : -.012) + (soil[p] === 3 ? .07 : soil[p] === 4 ? -.05 : 0); const k = n < .33 ? 0 : n < .45 ? 1 : n < .6 ? 2 : n < .71 ? 3 : 4, c = (soil[p] > 1 ? GR : RQ)[k]; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; continue; }
      if (path[p]) { const n = fbm(x / 34 + 40, y / 18), c = path[p] === 2 ? pcol[0] : n < .36 ? pcol[2] : n > .64 ? pcol[3] : pcol[1], m = path[p] === 2 ? .94 : .985 + n * .03; d[i] = clamp8(c[0] * m); d[i + 1] = clamp8(c[1] * m); d[i + 2] = clamp8(c[2] * m); continue; }
      if (night) continue; const c = nearest(pal, d[i], d[i + 1], d[i + 2]); // everything else keeps the game's soft palette; water keeps its exact colours for the moving highlights
      const w = d[i] << 16 | d[i + 1] << 8 | d[i + 2]; if (w === 0x4f8fe0 || w === 0x86bbf5 || w === 0x3b72c8 || w === 0x263f86 || w === 0xc4e0ff || w === 0x6aa6ec) continue; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; }
    const put = (x, y, c) => { if (x < 0 || y < 0 || x >= W || y >= H) return; const i = (y * W + x) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; };
    const soilAt = (x, y) => x >= 0 && y >= 0 && x < W && y < H && soil[y * W + x];
    // blades: little hand-drawn strokes, thick in the lush patches, none on bare ones
    for (let y = 3; y < H - 1; y += 3) for (let x = 2; x < W - 4; x += 4) { const jx = x + Math.floor(hsh(x, y) * 4), jy = y + Math.floor(hsh(y, x) * 3); if (!soilAt(jx, jy) || !soilAt(jx + 2, jy - 2)) continue;
      const n = fbm(jx / 40 + 11, jy / 26 + 5), r = hsh(jx, jy + 31); if (r > (n - .47) * 2.3) continue; const L = n > .62, RP = soil[jy * W + jx] > 1 ? GR : RQ;
      put(jx, jy, RP[0]); put(jx, jy - 1, RP[1]); put(jx + 1, jy, RP[0]); put(jx + 2, jy, RP[1]); put(jx + 2, jy - 1, RP[3]); if (L) { put(jx + 1, jy - 2, RP[3]); put(jx + 2, jy - 2, RP[4]); } }
    // path edges: grass creeps over the border in uneven tufts, pebbles gather at the sides
    for (let y = 3; y < H - 3; y++) for (let x = 2; x < W - 3; x++) { const p = y * W + x; if (path[p] !== 2) continue; const h = hsh(x, y);
      if (h < .07 && (soilAt(x, y - 2) || soilAt(x, y + 2) || soilAt(x - 2, y) || soilAt(x + 2, y))) { const RP = RQ; put(x, y, RP[1]); put(x, y - 1, RP[3]); put(x + 1, y, RP[0]); put(x + 1, y - 1, RP[2]); if (h < .03) put(x - 1, y, RP[2]); }
      else if (h > .985) { put(x, y, pcol[3]); put(x + 1, y, pcol[2]); put(x, y + 1, pcol[0].map(v => v * .82 | 0)); } }
    if (night) { // shallow puddles that catch the sky
      for (let k = 0; k < W / 95; k++) { const cx = 60 + hsh(k, 5) * (W - 120), cy = 110 + hsh(k, 9) * (H - 230), rx = 9 + hsh(k, 2) * 15, ry = rx * .34;
        for (let y = -ry - 1 | 0; y <= ry + 1; y++) for (let x = -rx - 1 | 0; x <= rx + 1; x++) { const q = x * x / rx / rx + y * y / ry / ry + (vn(cx + x / 3, cy + y / 2) - .5) * .5, X = cx + x | 0, Y = cy + y | 0; if (q > 1 || !(soilAt(X, Y) || path[Y * W + X])) continue; put(X, Y, q > .78 ? [34, 42, 54] : (Y % 3 === 0 && vn(X / 5, Y) > .6) ? [128, 152, 184] : y < 0 ? [66, 84, 112] : [84, 106, 138]); } } }
    if (def.id === 'nullisle' && PO.sea) PO.sea(put, W, H, vn, hsh);
    g.putImageData(id, 0, 0); sc.painted = 1;
  };
  // plants grow in groups: the grid of the base scatter only decides WHERE something could stand; a slow noise decides IF, and thins the rest
  PO.clump = (x, y, q, def) => { const n = fbm(x / 58 + 3, y / 44 + 8); if (n < .5) return n > .455 && q < .05 ? q : 2; return n > .6 ? q * .74 : q * 1.12; };
  const cobbles = def => def._cob || (def._cob = (def.bg || []).filter(o => o[0] === 'paint' && o[1] && /cobble|boardwalk|plaza|tiles?/.test(o[1][0]) && o[1][1] && o[1][1].r).map(o => o[1][1].r));
  PO.paved = (def, x, y) => cobbles(def).some(r => x > r[0] - 6 && x < r[2] + 6 && y > r[1] - 3 && y < r[3] + 9);
  const bm = sub('buildMap', buildMap.toString(), [
    ['q=hash(cx2+1,cy2+2);', 'q=NS_POLISH.clump(cx2,cy2,hash(cx2+1,cy2+2),def);if(q>1||NS_POLISH.paved(def,x,y))continue;'],
    ['def.bg.forEach(o=>{const f=OPS[o[0]];if(f)f(o[1])});', 'def.bg.forEach(o=>{const f=OPS[o[0]];if(f)f(o[1])});try{NS_POLISH.ground(g,sc,def,PA,sides)}catch(e){console.error(e)}']]);
  if (bm) { buildMap = PO.ev('(' + bm + ')'); Object.keys(MAPS).forEach(k => { if (k !== 'portHaven') delete MAPS[k]; }); }

  // ---------------- colours: painted ground keeps its own shades by day and is tinted (not squeezed into 32 colours) at dusk and night
  const vi0 = sub('vimg', vimg.toString(), [["let y=Math.floor(H*.42);y<H", "let y=Math.max(Math.floor(H*.42),img.meta&&img.meta.wallH?H-6-img.meta.wallH:0);y<H"], ["scn&&scn.indoor?'summer':", "scn&&(scn.indoor||NS_POLISH.night[scn.id])?'summer':scn&&NS_POLISH.snow[scn.id]?'winter':"], ["const lk=(ch?'c':'')+tod,", "const pt=scn&&scn.painted&&(kind==='bg'||tod!=='day');const lk=(ch||pt?'c':'')+tod,"], ["if(ch&&tod==='day')continue;", "if((ch||pt)&&tod==='day')continue;"]]);
  if (vi0) vimg = PO.ev('(' + vi0 + ')');
  const tod0 = todKey; todKey = function () { return isNightMap() ? 'night' : tod0(); };

  // ---------------- seasons: winter trees are drawn as trees, bushes carry snow, nothing blooms in the snow
  const sp0 = seasonPass;
  const bareTree = (d, W, H, vi, seed) => { const px = d.data; let y1 = 0, x0 = W, x1 = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (px[(y * W + x) * 4 + 3]) { if (y > y1) y1 = y; if (x < x0) x0 = x; if (x > x1) x1 = x; }
    let sx = 0, n = 0; for (let y = y1 - 3; y <= y1; y++) for (let x = 0; x < W; x++) if (y >= 0 && px[(y * W + x) * 4 + 3]) { sx += x; n++; }
    let yt = H; for (let i = 3; i < px.length; i += 4) if (px[i]) { yt = (i >> 2) / W | 0; break; }
    if (y1 - yt < 24) { const SP = px.slice(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; if (!SP[i + 3]) continue; const L = (.3 * SP[i] + .59 * SP[i + 1] + .11 * SP[i + 2]) / 255, up = !y || !SP[i - W * 4 + 3]; const c = up && hsh(x + seed, y) < .6 ? [252, 253, 255] : L < .3 ? [120, 112, 112] : L < .5 ? [168, 152, 134] : [206, 190, 164]; px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]; } return; }
    const cx = n ? sx / n : W / 2; px.fill(0); const O = [52, 40, 46], A = [98, 74, 66], B = [136, 106, 88], S = [250, 252, 255], S2 = [214, 226, 242];
    const dot = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; const i = (y * W + x) * 4; px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]; px[i + 3] = 255; }, seg = [];
    let rs = seed * 997 + 13; const R = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
    const grow = (x, y, a, len, w, dep) => { const steps = Math.ceil(len); for (let s = 0; s < steps; s++) { x += Math.cos(a); y += Math.sin(a); a += (R() - .5) * .16; if (y < 1 || x < x0 || x > x1) return; seg.push([x, y, Math.max(.5, w * (1 - s / steps * .35))]); }
      if (dep > 0) { const k = dep > 2 ? 3 : 2; for (let i = 0; i < k; i++) grow(x, y, a + (i - (k - 1) / 2) * (.62 + R() * .3) + (R() - .5) * .2, len * (.62 + R() * .16), w * .62, dep - 1); } };
    const h = y1; grow(cx, y1, -Math.PI / 2 + (R() - .5) * .12, h * .34, Math.max(1.6, W * .055), 4);
    seg.forEach(s => { for (let o = -Math.ceil(s[2]) - 1; o <= Math.ceil(s[2]) + 1; o++) if (Math.abs(o) <= s[2] + 1 && s[2] > 1) dot(s[0] + o, s[1], O); });
    seg.forEach(s => { if (s[2] <= 1) return dot(s[0], s[1], A); for (let o = -Math.floor(s[2]); o <= Math.floor(s[2]); o++) dot(s[0] + o, s[1], o < 0 ? B : A); });
    const snap = px.slice(); for (let y = 1; y < H - 4; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; if (snap[i + 3] && !snap[i - W * 4 + 3] && hsh(x + seed, y) < .66) { dot(x, y - 1, S); if (hsh(y, x) < .3) dot(x, y, S2); } } };
  seasonPass = function (d, W, H, kind, season, vi, tk) {
    if (season === 'winter' && kind === 'tree') return bareTree(d, W, H, vi, 1 + vi * 7 + W);
    if (season === 'winter' && kind === 'bush') { const px = d.data; let y0 = H, y1 = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (px[(y * W + x) * 4 + 3]) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; if (!px[i + 3]) continue; const L = (.3 * px[i] + .59 * px[i + 1] + .11 * px[i + 2]) / 255, t = (y - y0) / Math.max(1, y1 - y0), wob = (hsh(x >> 1, 3) - .5) * .22, edge = L < .3;
        if (t < .56 + wob) { const c = edge ? [150, 168, 198] : L > .6 ? [255, 255, 255] : L > .45 ? [236, 243, 251] : [208, 221, 239]; px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]; }
        else { const c = edge ? [44, 62, 66] : [58 + L * 62, 92 + L * 62, 88 + L * 58]; px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]; if (tk === 'berry' && hsh(x, y) < .1) { px[i] = 206; px[i + 1] = 58; px[i + 2] = 66; } } } return; }
    sp0(d, W, H, kind, season, vi, tk);
    if (season === 'winter' && kind === 'bg' && !isNightMap()) { const px = d.data; for (let i = 0; i < px.length; i += 4) { const h = rgb2hsl(px[i], px[i + 1], px[i + 2]); if (h[1] > .5 && h[2] > .45 && (h[0] < 16 || h[0] > 265 || (h[0] > 44 && h[0] < 62 && h[1] > .8))) { px[i] = 238; px[i + 1] = 244; px[i + 2] = 252; } } }
  };
  

  // ---------------- characters: one size, feet on one line, soft shadow, breathing, eight-frame strides
  const META = new WeakMap();
  const ink = c => { let m = META.get(c); if (m) return m; const D = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, W = c.width; let a = c.height, b = -1; for (let y = 0; y < c.height; y++) for (let x = 0; x < W; x++) if (D[(y * W + x) * 4 + 3] > 40) { if (y < a) a = y; if (y > b) b = y; } m = { a, b, h: Math.max(1, b - a + 1) }; META.set(c, m); return m; };
  const med = L => { const q = L.slice().sort((x, y) => x - y); return q[q.length >> 1]; };
  PO.size = (h, dir, set) => { const z = h._z || (h._z = {}), k = set + dir; if (z[k]) return z[k]; const fr = set === 'i' ? [h.idle[dir]] : set === 'r' && h.run ? h.run[dir] : h.walk[dir], M = fr.map(ink);
    const tall = set === 'i' ? M[0].h : med(M.map(m => m.h)); let s = CHAR_PX / tall; if (set !== 'i' && h.v2p) s = PO.size(h, dir, 'i').s; const foot = Math.max(...M.map(m => m.b)) + 1; return z[k] = { s, foot }; };
  const HD = PO.heroes || {};
  Object.keys(HD).forEach(k => { const im = new Image(); im.onload = () => { const o = hdSet(im, HD[k]); o.v2p = 1; heroSpr[k] = o; try { hudUp(); } catch (e) { } }; im.src = HD[k].src; });
  PO.shadow = (g, x, y, a) => { g.fillStyle = 'rgba(16,34,48,' + (a || .26) + ')'; g.fillRect(x - 6, y - 2, 12, 2); g.fillRect(x - 5, y - 3, 10, 4); g.fillRect(x - 3, y - 4, 6, 6); };
  PO.frame = (hs, rn) => Math.floor(pl.anim / (hs.v2p ? (rn ? 5.2 : 3.5) : hs.v2 ? 7 : rn ? 6 : 5));
  const rw = sub('renderWorld', renderWorld.toString(), [
    ["sz=h.wsz*(wk?h.sc[n.dir]:1);list.push({sy:n.y,ch:1,hd:sz,img:im,x:q(n.x-sz/2),y:q(n.y+.5-sz),gy:q(n.y),mk:mkOf(n)});return}", "Z=NS_POLISH.size(h,n.dir,wk?'w':'i'),sz=h.cell*Z.s;list.push({sy:n.y,ch:1,hd:sz,br:wk?0:1+((n.x*7+n.y*3)%6),img:im,x:q(n.x-sz/2),y:q(n.y+.5-Z.foot*Z.s),gy:q(n.y),mk:mkOf(n)});return}"],
    ["im=pl.moving?w[Math.floor(pl.anim/(hs.v2?7:(rn?6:5)))%w.length]:hs.idle[pl.dir];const k=pl.moving?hs.sc[pl.dir]:1,sz=hs.wsz*k;list.push({sy:pl.y,ch:1,hd:sz,img:im,x:q(pl.x-sz/2),y:q(pl.y+.5-sz),gy:q(pl.y)})}", "fi=NS_POLISH.frame(hs,rn),im=pl.moving?w[fi%w.length]:hs.idle[pl.dir],Z=NS_POLISH.size(hs,pl.dir,pl.moving?(rn?'r':'w'):'i'),sz=hs.cell*Z.s;const lift=pl.moving&&hs.v2p?[0,.35,.8,.4][fi%4]*(rn?1.5:.8):0;list.push({sy:pl.y,ch:1,hd:sz,br:pl.moving?0:3,me:1,img:im,x:q(pl.x-sz/2),y:q(pl.y+.5-Z.foot*Z.s-lift),gy:q(pl.y)})}"],
    ["if(o.ch){const sx=o.hd?x+o.hd/2-5:x+9*FBK-5;g.fillStyle='rgba(20,60,45,.35)';g.fillRect(sx,o.gy-cy-2,10,3);g.fillRect(sx+1,o.gy-cy-3,8,5)}", "if(o.ch)NS_POLISH.shadow(g,o.hd?x+o.hd/2:x+9*FBK,o.gy-cy);"],
    ["if(o.hd)D(o.img,'char',0,im=>g.drawImage(im,x,y,o.hd,o.hd));", "if(o.hd)D(o.img,'char',0,im=>{if(!o.br||!st.motion){g.drawImage(im,x,y,o.hd,o.hd);return}const c=im.height,cut=Math.round(c*.72),kk=o.hd/c,dy=Math.sin(time/620+o.br)>.2?-.5:0;g.drawImage(im,0,cut,c,c-cut,x,y+cut*kk,o.hd,(c-cut)*kk);g.drawImage(im,0,0,c,cut+1,x,y+dy,o.hd,(cut+1)*kk)});"]]);
  if (rw) renderWorld = PO.ev('(' + rw + ')');

  // ---------------- light, air and depth
  const glowCache = {}; const glow = (R, col) => { const k = R + col; if (glowCache[k]) return glowCache[k]; const c = cv(R * 2, R * 2), x = c.getContext('2d'), gr = x.createRadialGradient(R, R, 0, R, R, R); [[0, .5], [.25, .34], [.5, .17], [.75, .05], [1, 0]].forEach(q => gr.addColorStop(q[0], 'rgba(' + col + ',' + q[1] + ')')); x.setTransform(1, 0, 0, .78, 0, R * .22); x.fillStyle = gr; x.fillRect(0, 0, R * 2, R * 2); return glowCache[k] = c; };
  const fogTex = (() => { const c = cv(256, 128), x = c.getContext('2d'), id = x.createImageData(256, 128); for (let y = 0; y < 128; y++) for (let X = 0; X < 256; X++) { const n = (vn(X / 32, y / 16) * .6 + vn(X / 16 + 64, y / 8) * .4), wx = X / 256, m = (vn((X - 256) / 32, y / 16) * .6 + vn((X - 256) / 16 + 64, y / 8) * .4), v = n * (1 - wx) + m * wx, a = Math.max(0, v - .42) * 2.1 * Math.sin(y / 128 * Math.PI), i = (y * 256 + X) * 4; id.data[i] = 190; id.data[i + 1] = 208; id.data[i + 2] = 232; id.data[i + 3] = Math.floor(a * 6) / 6 * 150; } x.putImageData(id, 0, 0); return c; })();
  const small = cv(8, 8), sctx = small.getContext('2d'); let puffs = [], lastPuff = 0, motes = null;
  const softEdge = (top, frac) => { const W = cvs.width, H = Math.round(cvs.height * frac), sw = W >> 2, sh = Math.max(4, H >> 2); if (small.width !== sw || small.height !== sh) { small.width = sw; small.height = sh; } sctx.globalCompositeOperation = 'copy'; sctx.imageSmoothingEnabled = true; sctx.drawImage(cvs, 0, top ? 0 : cvs.height - H, W, H, 0, 0, sw, sh);
    sctx.globalCompositeOperation = 'destination-in'; const gr = sctx.createLinearGradient(0, top ? 0 : sh, 0, top ? sh : 0); gr.addColorStop(0, 'rgba(0,0,0,.95)'); gr.addColorStop(.45, 'rgba(0,0,0,.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); sctx.fillStyle = gr; sctx.fillRect(0, 0, sw, sh);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = true; g.drawImage(small, 0, top ? 0 : cvs.height - H, W, H); g.restore(); };
  const dark = () => ({ night: 1, en3: .8, en2: .6, en1: .45, eve: .35, de3: .22, de2: .12 })[TK] || 0;
  const sky0 = drawSky;
  drawSky = function (g, VW, VH, dt, cx, cy) {
    sky0(g, VW, VH, dt, cx, cy); if (scn.indoor) return; const D = dark(), nm = isNightMap(), t = time / 1000, mo = st.motion;
    if (D > .1) { g.save(); g.globalCompositeOperation = 'lighter'; const fl = 1 + (mo ? Math.sin(t * 2.3) * .03 : 0);
      for (const o of lampsOf(scn)) { const x = o[0] - cx, y = o[1] - cy; if (x < -60 || x > VW + 60 || y < -60 || y > VH + 60) continue; g.globalAlpha = D * fl; const a = glow(44, '255,186,104'); g.drawImage(a, x - 44, y - 26); g.globalAlpha = D * .9; g.drawImage(glow(12, '255,226,160'), x - 12, y - 12); }
      for (const o of scn.objs) { if (o.fa && o.fa === ZA.neon) { const i = mo ? Math.floor(time / (o.fs || 400)) % o.fa.length : 0, x = o.x - cx, y = o.y - cy; if (x > -60 && x < VW + 60 && y > -60 && y < VH + 60) { g.globalAlpha = D * .55; g.drawImage(glow(40, ['74,224,240', '240,96,192', '248,224,96'][i]), x + o.img.width / 2 - 40, y - 23); g.globalAlpha = D * .8; g.drawImage(o.fa[i], 0, 0, o.img.width, 30, x, y, o.img.width, 30); } continue; } if (!o.bld) continue; const x = o.x - cx + o.img.width / 2, y = o.sy - cy; if (x < -90 || x > VW + 90 || y < -90 || y > VH + 90) continue; g.globalAlpha = D * .62; g.drawImage(glow(54, '255,170,92'), x - 54, y - 36); }
      if (nm) { g.globalAlpha = .34 * fl; g.drawImage(glow(46, '96,214,226'), pl.x - cx - 46, pl.y - cy - 52); } g.restore(); }
    if (nm && mo && PO.q > 0) { g.save(); for (let k = 1; k < 2; k++) { g.globalAlpha = .5; const s = 1, ox = -(((cx * s + t * (k ? 9 : 5)) % 256) + 256) % 256, yy = (k ? VH * .52 : VH * .02); for (let x = ox; x < VW; x += 256) g.drawImage(fogTex, x, yy); } g.restore(); }
    if (mo) { // dust under running feet; pollen by day, fireflies by night
      if (pl.run && pl.moving && time - lastPuff > 110) { lastPuff = time; puffs.push([pl.x - pl.vx * .05, pl.y, time]); if (puffs.length > 12) puffs.shift(); }
      puffs = puffs.filter(p => time - p[2] < 420); for (const p of puffs) { const a = (time - p[2]) / 420, r = 1.5 + a * 3; g.fillStyle = 'rgba(244,234,206,' + (.6 * (1 - a)).toFixed(2) + ')'; g.fillRect(p[0] - cx - r, p[1] - cy - 1 - a * 4, r, r); g.fillRect(p[0] - cx + r * .4, p[1] - cy - 2 - a * 3, r * .8, r * .8); }
      const winter = gameClock().sIdx === 3; if (!motes) motes = Array.from({ length: 26 }, (_, i) => [hsh(i, 1), hsh(i, 2), hsh(i, 3)]);
      if (D > .5 && !winter || nm) { for (const m of motes) { const x = ((m[0] * 900 + Math.sin(t * .5 + m[2] * 9) * 16 - cx) % (VW + 40) + VW + 40) % (VW + 40) - 20, y = ((m[1] * 700 + Math.cos(t * .7 + m[2] * 7) * 10 - cy) % (VH + 40) + VH + 40) % (VH + 40) - 20, a = Math.max(0, Math.sin(t * 1.6 + m[2] * 20)); if (a < .1) continue; g.fillStyle = 'rgba(196,255,150,' + (a * .28).toFixed(2) + ')'; g.fillRect(x - 1, y - 1, 3, 3); g.fillStyle = 'rgba(240,255,190,' + a.toFixed(2) + ')'; g.fillRect(x, y, 1, 1); } }
      else if (D < .1) { g.fillStyle = winter ? 'rgba(255,255,255,.85)' : 'rgba(255,250,214,.5)'; for (const m of motes) { const sp = winter ? 14 : 4, x = ((m[0] * 900 + t * (winter ? 5 : 7) * (1 + m[2]) - cx) % (VW + 20) + VW + 20) % (VW + 20) - 10, y = ((m[1] * 700 + t * sp * (winter ? 1 + m[2] : Math.sin(m[2] * 6)) - cy) % (VH + 20) + VH + 20) % (VH + 20) - 10; g.fillRect(x, y, 1, 1); } } }
    // depth, like looking into a small stage: the far and near edges go soft, the corners a little darker
  };
  const rn0 = render; const post = () => { if (!scn || scn.indoor || !VW) return; const nm = isNightMap(), D = dark();
    // one frame-time guard: a slow phone loses the soft edges first, then the mist (PO.q 2 -> 1 -> 0), and never gets them back mid-map, so nothing flickers
    if (PO.qs !== scn) { PO.qs = scn; PO.qn = -90; PO.qt = 0; } const nowT = performance.now(); if (PO.ql && nowT - PO.ql < 120 && ++PO.qn > 0) PO.qt += nowT - PO.ql; PO.ql = nowT; if (PO.qn >= 90) { if (PO.qt / PO.qn > 21 && PO.q > 0) PO.q--; PO.qn = 0; PO.qt = 0; }
    if (PO.q > 1) { softEdge(true, .15); softEdge(false, .11); }
    const day = !nm && D < .1, W = Math.ceil(VW), H = Math.ceil(VH), vk = W + '|' + nm + '|' + day;
    if (!PO.vig || PO.vig.k !== vk) { const c = cv(W, H), x = c.getContext('2d');
      if (day) { x.save(); x.scale(W / 256, H / 200); for (const [a, w] of [[20, 34], [84, 18], [140, 44], [214, 16]]) { const q = x.createLinearGradient(0, 0, 0, 200); q.addColorStop(0, 'rgba(255,246,206,.13)'); q.addColorStop(1, 'rgba(255,246,206,0)'); x.fillStyle = q; x.beginPath(); x.moveTo(a, 0); x.lineTo(a + w, 0); x.lineTo(a + w - 70, 200); x.lineTo(a - 70, 200); x.fill(); } x.restore(); }
      const gr = x.createRadialGradient(VW / 2, VH * .52, VH * .45, VW / 2, VH * .52, VW * .62); gr.addColorStop(0, 'rgba(18,20,48,0)'); gr.addColorStop(1, nm ? 'rgba(6,8,26,.55)' : 'rgba(24,26,60,.2)'); x.fillStyle = gr; x.fillRect(0, 0, W, H); PO.vig = { c, k: vk }; }
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(PO.vig.c, 0, 0, cvs.width, cvs.height); g.restore();
  };
  render = function () { if (!st || !st.noTime || !isNightMap()) rn0(); else { st.noTime = false; try { rn0(); } finally { st.noTime = true; } } post(); };
  const wh0 = weatherHud; weatherHud = function () { wh0(); if (isNightMap()) { const w = $('clockpill'); if (w) w.textContent = 'Graduation eve \u00b7 Night'; } };

  // ---------------- the two sample maps, dressed by hand
  const P = MAPDEF.portHaven; if (P) { P.bg = P.bg.filter(o => !(o[0] === 'paint' && o[1][0] === 'flowerbeds' && o[1][1].r[0] > 340 && o[1][1].r[2] < 460)); const d = P.decor; if (d && d[0]) d[0].th = [.16, .4, .455, .465, .468]; }
  const B = MAPDEF.blackroute;
  if (B) { B.ground = { base: '#36454a', speck: 0 }; B.pathCol = ['#474d57', '#5d6470', '#525965', '#707886']; B.decor = [{ th: [.3, .3, .3, .345, .345] }];
    B.bg = B.bg.filter(o => !(o[0] === 'paint' && o[1][0] === 'speck'));
    [[190, 214], [545, 300], [905, 206], [1265, 214], [1640, 300], [1985, 212], [2225, 214]].forEach((s, i) => B.singles.push([s[0], s[1], i % 2 ? 'tpine' : 'rpine'], [s[0] + 22, s[1] + 7, 'rpine']));
    [[430, 214], [800, 306], [1160, 306], [1520, 214], [1880, 306]].forEach(s => { B.props.push(['S.lamp', s[0], s[1], 3, 3]); }); }
  // Port Haven was built before this pack loaded: build it again with the painted ground, keep its people
  if (bm && MAPS.portHaven) { const old = MAPS.portHaven, nu = buildMap(P); ['bg', 'objs', 'tufts', 'mask', 'fx', 'painted', 'zfx', 'bridges', 'gates', 'doors', 'inter', 'zones'].forEach(k => { if (k in nu) old[k] = nu[k]; }); old._lamps = null; try { applyGates(old); } catch (e) { console.error(e); } }
  const rk = (MAPS.portHaven ? MAPS.portHaven.npcs : []).find(n => n.name === 'Rook'); if (rk) rk.dir = 'down';
  PO.world = 1;
});

/* ---- p4_isle.js ---- */
/* Polish pack 4: Null Isle. An island in a black sea, a stone causeway, and the tower of dark glass that the whole story points at. */
(window.NS_PACKS = window.NS_PACKS || []).push(function polishIsle() {
  const PO = window.NS_POLISH, I = MAPDEF.nullisle; if (!I) return;
  const isle = (x, y, vn) => { const w = vn ? (vn(x / 34, y / 34) - .5) * 44 + (vn(x / 11, y / 11) - .5) * 12 : 0, e = 1 - Math.hypot((x - 545) / 345, (y - 335) / 240), L = e * 240 + w; // > 0 is land
    const seg = (ax, ay, bx, by, r) => { const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2))); return r - Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)) + w * .08; };
    return Math.max(L, seg(-30, 520, 320, 520, 36), seg(740, 555, 862, 600, 26)); };
  let landF = null; const cl0 = PO.clump; PO.clump = (x, y, q, def) => def.id === 'nullisle' && isle(x, y) < 26 ? 2 : cl0(x, y, q, def);
  PO.sea = (put, W, H, vn, hsh) => { landF = new Int8Array(W * H); const L = new Float32Array(W * H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) L[y * W + x] = isle(x, y, vn);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const l = L[y * W + x]; if (l > 0) { landF[y * W + x] = 1; if (l < 3) put(x, y, [92, 100, 112]); else if (l < 5 && hsh(x, y) < .5) put(x, y, [78, 86, 98]); continue; }
      let up = 99; for (let k = 1; k < 13 && y - k >= 0; k++) if (L[(y - k) * W + x] > 0) { up = k; break; }
      if (up < 13) { const cr = (hsh((x / 5) | 0, (y / 4) | 0) - .5) * 14 | 0, b = up < 2 ? 74 : up > 10 ? 22 : 50 - up * 2 + cr; put(x, y, [b, b + 6, b + 18]); continue; } // rock face
      const foam = l > -5 && l < 0 ? vn(x / 4, y / 3) > .42 : l > -13 && l < -9 && vn(x / 9, y / 3) > .62; if (foam) { put(x, y, l > -5 ? [176, 196, 220] : [104, 130, 168]); continue; }
      const n = vn(x / 60, y / 24) * .6 + vn(x / 14 + 9, y / 4) * .4, moon = Math.max(0, 1 - Math.abs(x - 860 + (y - 200) * .12) / 70); let c = n < .4 ? [24, 42, 74] : n < .58 ? [30, 52, 88] : [38, 64, 104];
      if (moon > 0 && vn(x / 9, y / 1.6) > 1 - moon * .46) c = [158, 182, 216]; put(x, y, c); }
    // the dock: planks and a small boat with its lamp still on
    const box = (x0, y0, w, h, c) => { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) put(x, y, c); };
    box(846, 586, 64, 24, [34, 28, 34]); for (let k = 0; k < 15; k++) box(847 + k * 4 + (k > 7 ? 1 : 0), 587, 3, 21, k % 3 ? [122, 92, 72] : [138, 106, 82]); box(847, 587, 62, 1, [168, 134, 104]); [850, 876, 902].forEach(x => { box(x, 608, 4, 9, [34, 28, 34]); box(x + 1, 608, 2, 8, [104, 78, 62]); });
    for (let y = -9; y <= 9; y++) for (let x = -24; x <= 24; x++) { const q = (x / 24) ** 2 + (y / 9) ** 2; if (q > 1) continue; put(934 + x, 600 + y, q > .78 ? [30, 26, 38] : q > .5 ? [184, 192, 206] : y < -1 ? [96, 74, 62] : [122, 94, 76]); }
    box(924, 592, 13, 9, [30, 26, 38]); box(925, 593, 11, 4, [226, 230, 238]); box(925, 597, 11, 3, [255, 214, 120]); };
  // ---------------- the tower
  const eye = (g, cx, y) => { const px = (x, yy, w, h, c) => { g.fillStyle = c; g.fillRect(cx + x, y + yy, w, h); };
    for (let k = -13; k <= 13; k++) { const h = Math.round(7 * (1 - (k / 13.5) ** 2)); px(k, -h - 1, 1, 2 * h + 3, '#0c0e1a'); if (h > 0) px(k, -h, 1, 2 * h + 1, '#26304a'); }
    for (let k = -4; k <= 4; k++) { const h = Math.round(Math.sqrt(20 - k * k)); px(k, -h, 1, 2 * h + 1, '#ff3d58'); } px(-1, -3, 3, 7, '#2a0812'); px(-3, -3, 2, 2, '#ffd0d8'); };
  ZA.nullTower = house({ w: 124, type: 'flat', stories: 9, sh: 21, D: 24, wall: '#3a4258', wallD: '#2c3346', base: '#20263a', roof: ['#2a3248', '#1c2236', '#566488'], glass: '#33405e', door: '#141a2c', wins: 0,
    extra: (g, m) => { const wy = m.wy, b = wy + m.wallH - 1, cm = m.dx + 6.5, w = m.w, cx = Math.round(w / 2);
      const R = (x, y, ww, h, c) => { g.fillStyle = c; g.fillRect(x, y, ww, h); };
      for (let s = 0; s < 8; s++) { const y = wy + 4 + s * 21; for (let k = 0; k < 9; k++) { const x = 8 + k * 12 + (k > 4 ? 1 : 0); if ((s < 2 || s === 7) && k > 2 && k < 6) continue; const lit = hsh(s * 7 + 3, k * 5 + 1) < .13; R(x, y, 10, 16, '#10131f'); R(x + 1, y + 1, 8, 14, lit ? '#a8e0f8' : k % 2 ? '#2b3854' : '#31405f'); if (!lit) { R(x + 1, y + 1, 8, 2, '#4c6086'); R(x + 6, y + 3, 2, 8, '#3a4b6e'); } } }
      [4, w - 7].forEach(x => { R(x, wy + 1, 4, m.wallH - 4, '#10131f'); R(x + 1, wy + 1, 2, m.wallH - 4, '#6a7898'); }); // steel corners
      R(cx - 19, wy + 5, 39, 36, '#10131f'); R(cx - 18, wy + 6, 37, 34, '#1a2036'); R(cx - 18, wy + 6, 37, 1, '#4c6086'); eye(g, cx, wy + 21);
      const L = 'NULLCORP'; ZA._plate(g, cx - 18, b - 44, L, '#0e1222', '#cfe0ff');
      R(cm - 17, b - 25, 35, 26, '#10131f'); R(cm - 16, b - 24, 33, 24, '#1c2438'); [-15, 1].forEach(o => { R(cm + o, b - 23, 15, 23, '#0c101c'); R(cm + o + 1, b - 22, 13, 21, '#8fd4f0'); R(cm + o + 1, b - 22, 13, 3, '#d8f4fc'); R(cm + o + 9, b - 19, 2, 14, '#c0ecfa'); });
      R(cm - 22, b - 29, 45, 4, '#10131f'); R(cm - 21, b - 28, 43, 2, '#6a7898'); R(cm - 20, b + 1, 41, 2, '#8a94a8'); R(cm - 24, b + 3, 49, 2, '#6c7690');
      R(16, 0, 2, m.top + 6, '#10131f'); R(w - 22, 3, 2, m.top + 3, '#10131f'); R(15, 0, 4, 3, '#ff4a5a'); R(w - 23, 3, 4, 2, '#ff4a5a'); } });
  I.ground = Object.assign({}, I.ground, { base: '#3e4552', speck: 0 }); I.decor = [{ th: [.2, .2, .2, .27, .27] }]; I.forests = []; I.bg = [['paths']];
  I.buildings.forEach(b => { if (b[2] === 'Z.officeC') b[2] = 'Z.nullTower'; });
  I.props = I.props.filter(p => !(p[0] === 'Z.rocks' || p[0] === 'Z.anchor')).concat([['Z.rocks', 330, 236, 14, 6], ['Z.rocks', 770, 300, 14, 6], ['Z.anchor', 822, 578, 8, 5], ['Z.lampc', 150, 494, 3, 3], ['Z.lampc', 280, 494, 3, 3], ['Z.lampc', 470, 440, 3, 3], ['Z.lampc', 532, 400, 3, 3], ['Z.lampc', 690, 520, 3, 3], ['T.bigrock', 640, 440, 13, 7], ['T.bigrock', 290, 390, 13, 7]]);
  I.singles = [[360, 330, 'tpine'], [334, 350, 'rpine'], [384, 352, 'rpine'], [318, 306, 'rpine'], [700, 330, 'tpine'], [730, 352, 'rpine'], [674, 356, 'rpine'], [420, 545, 'rpine'], [590, 540, 'tpine'], [620, 548, 'rpine']];
  delete MAPS.nullisle; const bm0 = buildMap; buildMap = function (def) { const sc = bm0.apply(this, arguments); if (def.id === 'nullisle' && landF) for (let i = 0; i < landF.length; i++) if (!landF[i]) sc.mask[i] = 1; sc.objs.forEach(o => { if (o.img === ZA.lampc) o.lamp = 1; }); sc._lamps = null; return sc; };
  Object.keys(MAPS).forEach(k => { (MAPS[k].objs || []).forEach(o => { if (o.img === ZA.lampc) o.lamp = 1; }); MAPS[k]._lamps = null; });
  // the eye over the door looks around, and the roof lights blink
  const sky1 = drawSky; drawSky = function (g, VW, VH, dt, cx, cy) { if (scn.id === 'nullisle') { const o = scn.objs.find(q => q.bld); if (o) { const x = o.x + 62 - cx, y = o.y - cy, t = time / 1000, a = .55 + Math.sin(t * 1.1) * .25, gr = PO.eg || (PO.eg = (() => { const c = cv(120, 120), k = c.getContext('2d'), q = k.createRadialGradient(60, 60, 0, 60, 60, 60); q.addColorStop(0, 'rgba(255,60,90,.75)'); q.addColorStop(.35, 'rgba(255,40,80,.26)'); q.addColorStop(1, 'rgba(255,40,80,0)'); k.fillStyle = q; k.fillRect(0, 0, 120, 120); return c; })());
      const ey = y + 14 + 24 + 4 + 21; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; g.drawImage(gr, x - 60, ey - 60); if (t % 2 < 1) { g.globalAlpha = .8; g.drawImage(gr, x - 45 - 14, y - 14, 30, 30); } g.restore(); } } sky1(g, VW, VH, dt, cx, cy); };
});

/* ---- p5_faces.js ---- */
/* Polish pack 5: portraits and creatures without holes, loose pixels or stray lines; every face the same size on the panel. */
(window.NS_PACKS = window.NS_PACKS || []).push(function polishFaces() {
  const PO = window.NS_POLISH;
  // connected groups (8 neighbours) of pixels for which on(i) is true
  const groups = (W, H, on) => { const L = new Int32Array(W * H), G = []; for (let s = 0; s < W * H; s++) { if (L[s] || !on(s)) continue; const q = [s]; L[s] = G.length + 1; for (let h = 0; h < q.length; h++) { const x = q[h] % W, y = q[h] / W | 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const X = x + a, Y = y + b, p = Y * W + X; if (X < 0 || Y < 0 || X >= W || Y >= H || L[p] || !on(p)) continue; L[p] = G.length + 1; q.push(p); } } G.push(q); } return G; };
  const clean = (id, W, H, small, only) => { const d = id.data, G = groups(W, H, p => d[p * 4 + 3] > 0).sort((a, b) => b.length - a.length); G.slice(1).forEach(q => { if (only || q.length < small) q.forEach(p => { d[p * 4 + 3] = 0; }); });
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const p = (y * W + x) * 4; if (d[p + 3]) continue; const n = [p - 4, p + 4, p - W * 4, p + W * 4].filter(k => d[k + 3]); if (n.length < 4) continue; for (let c = 0; c < 4; c++) d[p + c] = d[n[0] + c]; } return id; };
  PO.clean = clean;
  const scale2 = (s, W, H) => { const o = new Uint32Array(W * H * 4), at = (x, y) => x < 0 || y < 0 || x >= W || y >= H ? 0 : s[y * W + x]; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const P = at(x, y), A = at(x, y - 1), B = at(x + 1, y), C = at(x - 1, y), D = at(x, y + 1), i = (y * 2 * W + x) * 2; o[i] = C === A && C !== D && A !== B ? A : P; o[i + 1] = A === B && A !== C && B !== D ? B : P; o[i + W * 2] = D === C && D !== B && C !== A ? C : P; o[i + W * 2 + 1] = B === D && B !== A && D !== C ? D : P; } return o; };
  const face = src => { const W = src.width, H = src.height, c = cv(W, H), x = c.getContext('2d'); x.drawImage(src, 0, 0); const id = x.getImageData(0, 0, W, H), d = id.data; clean(id, W, H, 30);
    // a white line along the bottom edge is a cutting mistake: repaint it from the row above it
    let good = H - 1; const bad = y => { let w = 0, n = 0; for (let X = 0; X < W; X++) { const i = (y * W + X) * 4; if (d[i + 3]) { n++; if (d[i] > 225 && d[i + 1] > 225 && d[i + 2] > 225) w++; } } return !n || w > n * .35; }; while (good > H - 7 && bad(good)) good--;
    if (good < H - 1 && good > H - 7) for (let y = good + 1; y < H; y++) for (let X = 0; X < W; X++) for (let k = 0; k < 4; k++) d[(y * W + X) * 4 + k] = d[(good * W + X) * 4 + k];
    let y0 = H, x0 = W, x1 = 0; for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) if (d[(y * W + X) * 4 + 3]) { y0 = Math.min(y0, y); x0 = Math.min(x0, X); x1 = Math.max(x1, X); }
    const h = H - y0, w = x1 - x0 + 1; if (h > 40 && h < 126) { const f = Math.min(1.34, W / w, 146 / h); if (f > 1.04) { const S = scale2(scale2(new Uint32Array(d.buffer.slice(0)), W, H), W * 2, H * 2), o = new Uint32Array(W * H), ox = Math.round((W - w * f) / 2); for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) { const sx = Math.floor(((X - ox + .5) / f + x0) * 4), sy = Math.floor((H - (H - y - .5) / f) * 4); if (sx >= x0 * 4 && sx < (x1 + 1) * 4 && sy >= 0 && sy < H * 4) o[y * W + X] = S[sy * W * 4 + sx]; } new Uint32Array(d.buffer).set(o); } }
    x.putImageData(id, 0, 0); return c; };
  const N = window.NSPortrait; if (N) { const c0 = N.cast, memo = {}; N.cast = function (key) { const s = c0.apply(this, arguments); if (!s) return s; const k = String(key); if (!memo[k]) { try { memo[k] = face(s); } catch (e) { return s; } } const o = cv(s.width, s.height); o.getContext('2d').drawImage(memo[k], 0, 0); return o; }; try { hpCache.clear(); } catch (e) { } }
  // creatures: specks around the body go; splashes, flames and crumbs that float on their own go too, unless they are part of the design (drones, rings, sparks, puddles)
  const WHOLE = { obfuscator: 1, skeletonkey: 1, lurker: 1, portcrawler: 1 }, M = window.NS_MALWARE || {}, todo = Object.keys(M); PO.creatures = 0;
  const wash = () => { for (let k = todo.length - 1, n = 0; k >= 0 && n < 2; k--) { const id = todo[k], e = window.NSMal && NSMal.ent(id); if (!e) { todo.splice(k, 1); continue; } if (!e.ok) continue; n++; todo.splice(k, 1);
      if (!e._clean) { e._clean = 1; const fix = im => { const W = im.width, H = im.height, c = cv(W, H), x = c.getContext('2d'); x.drawImage(im, 0, 0); x.putImageData(clean(x.getImageData(0, 0, W, H), W, H, W > 64 ? 14 : 12, WHOLE[id]), 0, 0); return c; }; e.idle = e.idle.map(fix); if (e.hit) e.hit = fix(e.hit); } PO.creatures++; }
    if (todo.length) setTimeout(wash, 60); };
  if (window.NSMal) setTimeout(wash, 400);
  // the walking figure and the face on the panel are the same person: hair colours follow the portrait
  const HAIR = { 'Mirror': (r, q, b, dir, X, W, row) => { const mx = Math.max(r, q, b), mn = Math.min(r, q, b), free = dir === 'up' || (dir === 'right' && X < W * .48) || (dir === 'left' && X > W * .52); if (mx - mn > 48 || mx < (free ? 46 : 84) || (!free && row > 12)) return null; const t = mx / 255; return [Math.min(255, 74 + t * 184), Math.min(255, 44 + t * 178), 18 + t * 158]; },
    'Officer Reyes': (r, q, b, dir) => { if (!(r > q + 14 && r >= b && (dir === 'up' || (r < 178 && q < 100)))) return null; const t = (r + q + b) / 765; return [26 + t * 60, 22 + t * 56, 34 + t * 74]; } };
  const dye = (k, left) => { const h = heroSpr[k]; if (!h || !h.idle) { if (left) setTimeout(() => dye(k, left - 1), 200); return; } if (h._dyed) return; h._dyed = 1;
    const seen = new Set(), go = (c, dir) => { if (!c || seen.has(c)) return; seen.add(c); const x = c.getContext('2d'), W = c.width, H = c.height, id = x.getImageData(0, 0, W, H), d = id.data; let y0 = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) { y0 = (i >> 2) / W | 0; break; }
      for (let y = y0; y < Math.min(H, y0 + (k === 'Mirror' ? 17 : 23)); y++) for (let X = 0; X < W; X++) { const i = (y * W + X) * 4; if (!d[i + 3]) continue; const n = HAIR[k](d[i], d[i + 1], d[i + 2], dir, X, W, y - y0); if (n) { d[i] = n[0]; d[i + 1] = n[1]; d[i + 2] = n[2]; } } x.putImageData(id, 0, 0); };
    ['down', 'right', 'left', 'up'].forEach(q => { go(h.idle[q], q); (h.walk[q] || []).forEach(c => go(c, q)); }); };
  Object.keys(HAIR).forEach(k => dye(k, 60));
  // Rook from behind was a plain black ball: the hood gets its seam, two folds and the red lining at the neck
  const hood = left => { const h = heroSpr.Rook; if (!h || !h.idle) { if (left) setTimeout(() => hood(left - 1), 200); return; } if (h._hood) return; h._hood = 1; [...new Set([h.idle.up].concat(h.walk.up || []))].forEach(c => { const m = c.getContext('2d'), W = c.width, d = m.getImageData(0, 0, W, c.height).data, on = (x, y) => d[(y * W + x) * 4 + 3] > 0; let y0 = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) { y0 = (i >> 2) / W | 0; break; } let a = W, b = 0; for (let x = 0; x < W; x++) if (on(x, y0 + 14)) { a = Math.min(a, x); b = Math.max(b, x); } const cx = (a + b) >> 1, P = (x, y, k) => { if (on(x, y)) { m.fillStyle = k; m.fillRect(x, y, 1, 1); } };
      for (let y = y0 + 2; y < y0 + 23; y++) { P(cx, y, '#1c1a24'); P(cx + 1, y, y % 3 ? '#4a4856' : '#2a2834'); }
      for (let k = 0; k < 13; k++) { const y = y0 + 11 + k, o = Math.round(9 - k * k * .03); P(cx - o, y, '#1c1a24'); P(cx - o - 1, y, '#454352'); P(cx + 1 + o, y, '#1c1a24'); P(cx + o, y, '#454352'); }
      for (let x = -8; x <= 9; x++) { const y = y0 + 24 + Math.round((1 - (x / 9) ** 2) * 2); P(cx + x, y, '#8c2230'); P(cx + x, y + 1, '#1c1a24'); } }); };
  hood(60);
  PO.faces = 1;
});

/* ---- p6_cast_data.js ---- */
window.NS_POLISH = window.NS_POLISH || { missed: [] };
window.NS_POLISH.cast4 = {"Hale": {"src": "data:image/png;base64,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", "cell": 48, "ih": 44, "down": 6}, "Brann": {"src": "data:image/png;base64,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", "cell": 48, "ih": 44, "down": 6}, "Night porter": {"src": "data:image/png;base64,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", "cell": 48, "ih": 44, "down": 6}, "Ranger Sol": {"src": "data:image/png;base64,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", "cell": 48, "ih": 44, "down": 6}};

/* ---- p7_cast.js ---- */
/* Polish pack 7: hooks the four redrawn people in. They wait for the old picture to load first, so the old one can never land on top of the new one. */
(window.NS_PACKS = window.NS_PACKS || []).push(function polishCast() {
  const D = window.NS_POLISH.cast4 || {};
  Object.keys(D).forEach(k => { const im = new Image(); im.onload = () => { const go = n => { if (!(heroSpr[k] && heroSpr[k].idle) && n) return setTimeout(() => go(n - 1), 150); heroSpr[k] = hdSet(im, D[k]); }; go(80); }; im.src = D[k].src; });
  // Director Null: silver hair and a pale face, as in his portrait
  const silver = (c, d) => { const w = c.width, h = c.height, g = c.getContext('2d'), id = g.getImageData(0, 0, w, h), p = id.data; let top = 0; while (top < h) { let q = 0; for (let x = 0; x < w; x++) if (p[(top * w + x) * 4 + 3] > 200) q = 1; if (q) break; top++; } const s = w / 48, a0 = p.slice(), clr = (x, y) => x < 0 || y < 0 || x >= w || y >= h || a0[(y * w + x) * 4 + 3] < 200, rim = (x, y) => clr(x - 1, y) || clr(x + 1, y) || clr(x, y - 1) || clr(x, y + 1);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (p[i + 3] < 200) continue; const r = p[i], v = p[i + 1], b = p[i + 2], mx = Math.max(r, v, b), mn = Math.min(r, v, b), l = (r + v + b) / 3, ry = (y - top) / s, rx = x / s;
      if (r - b > 24 && r > 90 && ry < 40) { const k = Math.min(1, l / 190), f = [240, 216, 206], sh = [168, 124, 132]; p[i] = sh[0] + (f[0] - sh[0]) * k; p[i + 1] = sh[1] + (f[1] - sh[1]) * k; p[i + 2] = sh[2] + (f[2] - sh[2]) * k; if (l > 175) { p[i] = 246; p[i + 1] = 228; p[i + 2] = 218; } }
      else if (mx - mn < 46 && l > 44 && !rim(x, y) && (d === 'up' ? ry < 21 : d === 'down' ? ry < 11 : ry < 11 || (ry < 19 && (d === 'right' ? rx < 21 : rx > 27)))) { const k = Math.min(1, (l - 44) / 150), a = [138, 144, 166], z = [250, 251, 255]; for (let n = 0; n < 3; n++) p[i + n] = a[n] + (z[n] - a[n]) * Math.pow(k, .7); if (d === 'up' && ((x / s | 0) * 3 + (y / s | 0)) % 7 === 0) for (let n = 0; n < 3; n++) p[i + n] *= .88; } }
    g.putImageData(id, 0, 0); };
  const dn = n => { const o = heroSpr['Director Null']; if (!(o && o.idle && o.idle.down)) return n && setTimeout(() => dn(n - 1), 200); if (o._silver) return; o._silver = 1; const did = new Set(); for (const k of ['idle', 'walk', 'run']) if (o[k]) for (const d in o[k]) (Array.isArray(o[k][d]) ? o[k][d] : [o[k][d]]).forEach(c => { if (c && c.getContext && !did.has(c)) { did.add(c); silver(c, d); } }); }; dn(100);
});

/* ---- p8_battle.js ---- */
/* Polish pack 8: every mini-game happens somewhere. Ten hand-painted places behind the panels, an entrance wipe, and hit effects that follow the
 * game's own sounds (correct, wrong, hit, dissolve), so what you see always matches what happened. Nothing here changes a rule, a score or a timer. */
(window.NS_PACKS = window.NS_PACKS || []).push(function polishBattle() {
  const PO = window.NS_POLISH, RMQ = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => !st.motion || !!(RMQ && RMQ.matches);
  const PLACE = { server: 'loghunt wire rulewriter xray maze threathunt samplelab sandbox secretscan restore', office: 'phish helpdesk scamcall frontdesk accounts triage voicecheck realorfake promptlab scope timeline',
    workshop: 'rigbuild rigworkshop rigos rigscript stepdebug app_ir app_badge app_shell whack', radio: 'radio meshrelay app_cell app_gps app_sdr app_mesh signal', library: 'terminal ctf codebreak hashmatch osint injlab',
    vault: 'vaultwatch breakglass keyflaw handshake tokeninspect access certchain cipher', plant: 'plantpanel supplycheck smarthome', cloud: 'cloudconsole towerclimb nettd purplerange', city: 'trace firewall directory rulesmith terminal2', tower: 'finalctf killswitch incident' };
  const placeOf = {}; Object.keys(PLACE).forEach(p => PLACE[p].split(' ').forEach(n => { placeOf[n] = p; })); PO.places = placeOf;

  // ---------------------------------------------------------------- painting (one canvas pixel = 3 screen pixels)
  const paint = (place, W, H, seed) => {
    const c = cv(W, H), g = c.getContext('2d'); let s = seed * 7919 + 17; const R = () => (s = (s * 16807) % 2147483647) / 2147483647, ri = (a, b) => a + Math.floor(R() * (b - a + 1));
    const r = (x, y, w, h, k) => { g.fillStyle = k; g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h))); };
    const mix = (a, b, t) => { const h = q => [1, 3, 5].map(i => parseInt(q.slice(i, i + 2), 16)), A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
    // a sky or wall in bands, each seam broken by a dither so it reads as brushwork and not as a computer gradient
    const wash = (y0, y1, cols) => { const n = cols.length, bh = (y1 - y0) / n; cols.forEach((k, i) => r(0, y0 + i * bh, W, bh + 1, k)); for (let i = 1; i < n; i++) { const y = Math.round(y0 + i * bh); for (let x = 0; x < W; x++) { if ((x & 1) === 0) r(x, y, 1, 1, cols[i - 1]); if (x % 4 === 1) r(x, y + 1, 1, 1, cols[i - 1]); if (x % 4 === 3) r(x, y - 1, 1, 1, cols[i]); } } };
    const glow = (x, y, rad, rgb, a) => { for (let i = 5; i > 0; i--) { g.fillStyle = 'rgba(' + rgb + ',' + (a / 5) + ')'; g.beginPath(); g.ellipse(x, y, rad * i / 5, rad * i / 6.5, 0, 0, 7); g.fill(); } };
    const lights = []; // [x, y, w, h, colour on, period, phase]: the only things that move
    const F = H * .7 | 0; // floor line
    const boards = (k1, k2, k3) => { r(0, F, W, H - F, k1); r(0, F, W, 1, k3); for (let y = F + 4, d = 5; y < H; y += d, d += 3) r(0, y, W, 1, k2); for (let x = -W; x < W * 2; x += 26) { g.strokeStyle = k2; g.lineWidth = 1; g.beginPath(); g.moveTo(W / 2 + (x - W / 2) * .55 + .5, F + 1); g.lineTo(x + .5, H); g.stroke(); } };
    const stars = (n, y1) => { for (let i = 0; i < n; i++) { const x = ri(0, W), y = ri(0, y1), b = R(); r(x, y, 1, 1, b > .7 ? '#c6d4f4' : '#5f72a8'); if (b > .93) lights.push([x, y, 1, 1, '#ffffff', 1700 + ri(0, 1500), R()]); } };
    const house = (x, y, w, h, k, lit) => { r(x, y, w, h, k); r(x, y, w, 1, mix(k, '#8090c0', .3)); for (let yy = y + 4; yy < y + h - 4; yy += 6) for (let xx = x + 3; xx < x + w - 3; xx += 5) if (R() < lit) { const k2 = R() < .75 ? '#c79a58' : '#6fa6b8'; r(xx, yy, 2, 3, k2); if (R() < .05) lights.push([xx, yy, 2, 3, '#2a2c48', 5200 + ri(0, 4000), R()]); } else r(xx, yy, 2, 3, mix(k, '#000000', .3)); };
    if (place === 'server') {
      wash(0, F, ['#0b1026', '#0e1530', '#121b3a', '#152143']); r(0, 6, W, 3, '#1c2748'); r(0, 9, W, 1, '#070a18'); for (let x = 4; x < W; x += 18) r(x, 5, 2, 6, '#26345c');
      for (let x = -6; x < W; x += 34) { const top = 18 + ri(0, 3); r(x, top, 30, F - top + 3, '#060916'); r(x + 1, top + 1, 28, F - top + 1, '#1a2444'); r(x + 1, top + 1, 1, F - top, '#34477c'); r(x + 4, top + 4, 22, F - top - 5, '#0b1024');
        for (let y = top + 6; y < F - 5; y += 5) { r(x + 5, y, 20, 4, '#202c52'); r(x + 5, y, 20, 1, '#31427a'); r(x + 13, y + 2, 9, 1, '#0b1024'); const k = R() < .72 ? '#3fd09a' : R() < .6 ? '#f0b648' : '#4fb6ea'; r(x + 7, y + 2, 1, 1, k); r(x + 9, y + 2, 1, 1, mix(k, '#0b1024', .5)); if (R() < .34) lights.push([x + 7, y + 2, 1, 1, '#0b1024', 500 + ri(0, 900), R()]); } }
      for (let i = 0; i < 9; i++) { const x = ri(0, W), k = ['#3a4f8c', '#7a4a5c', '#2f6a64'][i % 3], d = ri(4, 13); for (let t = 0; t <= 20; t++) r(x + t, 9 + Math.sin(t / 20 * Math.PI) * d, 1, 1, k); }
      r(0, F, W, H - F, '#0d1430'); for (let y = F, d = 4; y < H; y += d, d += 4) r(0, y, W, 1, '#1b2750'); for (let x = -W; x < 2 * W; x += 30) { g.strokeStyle = '#1b2750'; g.beginPath(); g.moveTo(W / 2 + (x - W / 2) * .5, F); g.lineTo(x, H); g.stroke(); }
      for (let i = 0; i < 40; i++) { const x = ri(0, W); r(x, F + 2 + ri(0, 9), ri(3, 9), 1, 'rgba(79,182,234,.16)'); }
    } else if (place === 'office') {
      wash(0, F, ['#1c1a34', '#211e3b', '#272341']); r(0, F - 9, W, 9, '#2f2944'); r(0, F - 9, W, 1, '#443a5c');
      const wx = W * .3 | 0, ww = W * .42 | 0, wh = F * .62 | 0; r(wx - 3, 7, ww + 6, wh + 6, '#0b0a18'); r(wx - 2, 8, ww + 4, wh + 4, '#5a4a62'); g.save(); g.beginPath(); g.rect(wx, 10, ww, wh); g.clip(); r(wx, 10, ww, wh, '#101a40'); r(wx, 10 + wh * .4, ww, wh * .3, '#1a2654'); r(wx, 10 + wh * .7, ww, wh, '#2b3468');
      for (let i = 0; i < 26; i++) r(wx + ri(0, ww), 11 + ri(0, wh * .5), 1, 1, '#8fa2d8'); g.fillStyle = '#e8e2c4'; g.beginPath(); g.arc(wx + ww * .8, 22, 6, 0, 7); g.fill(); g.fillStyle = '#c9c1a0'; g.fillRect(wx + ww * .8 - 2, 20, 2, 2); for (let x = wx - 4; x < wx + ww; x += 13) { const h = ri(9, wh * .55); house(x, 10 + wh - h, 12, h, ['#141a38', '#19203f', '#111631'][ri(0, 2)], .34); } g.restore();
      r(wx + ww / 2, 10, 2, wh, '#5a4a62'); r(wx, 10 + wh * .5, ww, 2, '#5a4a62'); r(wx - 6, 6, 9, wh + 10, '#6a3f4e'); r(wx + ww - 3, 6, 9, wh + 10, '#6a3f4e'); for (let i = 0; i < 3; i++) { r(wx - 5 + i * 3, 6, 1, wh + 10, '#84505f'); r(wx + ww - 2 + i * 3, 6, 1, wh + 10, '#84505f'); } r(wx - 8, 5, ww + 16, 2, '#8a6a4c');
      const shelf = x => { [22, 40].forEach(y => { r(x, y, 46, 2, '#6b4d3c'); r(x, y + 2, 46, 1, '#1a1428'); let q = x + 2; while (q < x + 42) { const h = ri(7, 11), w = ri(2, 4); r(q, y - h, w, h, ['#7a4454', '#3f5e84', '#6a7a4e', '#94744a', '#54467a'][ri(0, 4)]); r(q, y - h + 2, w, 1, '#c8b890'); q += w + (R() < .2 ? 4 : 0); } }); }; shelf(8); shelf(W - 58);
      boards('#2a2036', '#1e172b', '#4a3a52'); const desk = (x, w) => { r(x, F - 4, w, 5, '#0f0b18'); r(x + 1, F - 4, w - 2, 3, '#7a5a44'); r(x + 1, F - 4, w - 2, 1, '#9c7656'); r(x + 3, F + 1, 4, 15, '#4c3830'); r(x + w - 7, F + 1, 4, 15, '#4c3830'); r(x + w * .3, F - 20, 24, 14, '#0f0b18'); r(x + w * .3 + 1, F - 19, 22, 12, '#25486c'); for (let i = 0; i < 4; i++) r(x + w * .3 + 3, F - 17 + i * 3, ri(6, 17), 1, '#7cc4dc'); r(x + w * .3 + 10, F - 6, 4, 2, '#0f0b18'); glow(x + w * .3 + 12, F - 12, 30, '90,180,220', .22); }; desk(W * .06, 82); desk(W * .72, 82);
    } else if (place === 'workshop') {
      wash(0, F, ['#2a1f2c', '#302430', '#362933']); r(0, 0, W, 3, '#1a131e'); const px = W * .18 | 0, pw = W * .5 | 0; r(px - 1, 11, pw + 2, F * .56 + 2, '#120d18'); r(px, 12, pw, F * .56, '#6e543e'); for (let y = 15; y < 10 + F * .56; y += 4) for (let x = px + 3; x < px + pw - 1; x += 4) r(x, y, 1, 1, '#4c3a30');
      const tool = [(x, y) => { r(x, y, 3, 9, '#a84a44'); r(x + 1, y + 9, 1, 9, '#b8c0cc'); }, (x, y) => { r(x - 2, y, 8, 3, '#9aa2b0'); r(x + 1, y + 3, 2, 14, '#c08a4c'); }, (x, y) => { r(x, y, 2, 16, '#8a94a4'); r(x - 1, y, 4, 2, '#c4ccd8'); r(x - 1, y + 14, 4, 3, '#c4ccd8'); }, (x, y) => { r(x, y, 2, 7, '#8a94a4'); r(x + 3, y, 2, 7, '#8a94a4'); r(x - 1, y + 7, 3, 9, '#3f78a8'); r(x + 3, y + 7, 3, 9, '#3f78a8'); }, (x, y) => { g.strokeStyle = '#d0a040'; g.lineWidth = 2; g.beginPath(); g.arc(x + 3, y + 7, 5, 0, 7); g.stroke(); }];
      for (let x = px + 9, i = 0; x < px + pw - 10; x += 15, i++) tool[i % 5](x, 17 + (i % 2) * 3);
      const bx = W * .73 | 0; [20, 40].forEach((y, k) => { r(bx, y, 58, 2, '#7a5a44'); for (let i = 0; i < 4; i++) { const kx = bx + 2 + i * 14; r(kx, y - 11, 12, 11, '#120d18'); r(kx + 1, y - 10, 10, 9, ['#3f6a84', '#8a5a3c', '#54704a', '#7a4a5c'][(i + k) % 4]); r(kx + 3, y - 7, 6, 3, '#e0d6b8'); } });
      r(0, F - 3, W, 7, '#120d18'); r(0, F - 2, W, 4, '#94704e'); r(0, F - 2, W, 1, '#bc946a'); for (let x = 5; x < W; x += ri(17, 33)) r(x, F, ri(5, 12), 1, '#7a5a40'); r(0, F + 4, W, H - F, '#241a26'); for (let x = 12; x < W; x += 74) { r(x, F + 4, 5, H, '#5a4234'); r(x + 10, F + 9, 48, 14, '#3e2e34'); r(x + 10, F + 9, 48, 1, '#5a4448'); r(x + 31, F + 14, 7, 2, '#b8944c'); }
      const L = W * .46 | 0; r(L, 0, 1, 7, '#0c0812'); r(L - 7, 7, 15, 4, '#3a7a70'); r(L - 5, 5, 11, 2, '#4c9a8c'); r(L - 4, 11, 9, 1, '#fff0b8'); g.fillStyle = 'rgba(255,214,140,.10)'; [46, 34, 22].forEach(q => { g.beginPath(); g.moveTo(L - 6, 11); g.lineTo(L + 7, 11); g.lineTo(L + q * 1.6, F + 3); g.lineTo(L - q * 1.6, F + 3); g.fill(); });
      r(L + 34, F - 9, 19, 6, '#1d4a3c'); for (let i = 0; i < 5; i++) r(L + 36 + i * 3, F - 8 + (i % 2) * 2, 2, 2, '#d8b448'); lights.push([L + 50, F - 7, 1, 1, '#ff5a4a', 900, .2]); r(L - 52, F - 12, 5, 9, '#c0c8d4'); r(L - 50, F - 16, 1, 4, '#c0c8d4');
    } else if (place === 'radio') {
      wash(0, H, ['#0a1130', '#0e183c', '#132048', '#1b2a56', '#253563', '#33406c']); stars(90, H * .5); g.fillStyle = '#d8dcec'; g.beginPath(); g.arc(W * .16, 20, 8, 0, 7); g.fill(); g.fillStyle = '#0e183c'; g.beginPath(); g.arc(W * .16 + 4, 18, 7, 0, 7); g.fill();
      const hill = (y, a, f, k, k2) => { for (let x = 0; x < W; x++) { const yy = y + Math.sin(x / f + a) * 9 + Math.sin(x / f * 2.3 + a * 3) * 4; r(x, yy, 1, H, k); r(x, yy, 1, 1, k2); } }; hill(H * .56, 1, 44, '#1a2850', '#33467c'); hill(H * .66, 3, 34, '#142040', '#2a3c6c');
      const mast = (x, y, h) => { for (let i = 0; i <= h; i++) { const w = 1 + i / h * 6; r(x - w, y - h + i, 1, 1, '#8a94b0'); r(x + w, y - h + i, 1, 1, '#5c6888'); if (i % 7 === 0) r(x - w, y - h + i, w * 2, 1, '#6c7898'); const z = i % 14; r(x - w + (z < 7 ? z / 7 : 2 - z / 7) * 2 * w, y - h + i, 1, 1, '#6c7898'); } r(x, y - h - 7, 1, 8, '#a8b2cc'); r(x - 1, y - h - 8, 2, 2, '#5a2430'); lights.push([x - 1, y - h - 8, 2, 2, '#ff5a5a', 1300, 0]); [[-6, .3], [5, .45]].forEach(o => { g.fillStyle = '#b8c2d8'; g.beginPath(); g.ellipse(x + o[0], y - h * (1 - o[1]), 3, 5, 0, 0, 7); g.fill(); }); }; mast(W * .72, H * .68, 62); mast(W * .3, H * .6, 34); PO.mast = [W * .72, H * .68 - 69];
      hill(H * .8, 5, 27, '#0d1730', '#1f2f56'); for (let i = 0; i < 24; i++) { const x = ri(0, W), y = H * .82 + ri(-4, 14), h = ri(8, 17); for (let j = 0; j < h; j++) { const w = (j % 5) * .7 + j * .24; r(x - w, y - h + j, w * 2 + 1, 1, '#0a1226'); } } r(W * .52, H * .78, 16, 9, '#0a1226'); r(W * .52 + 3, H * .78 + 3, 4, 3, '#e8b860'); glow(W * .52 + 5, H * .78 + 4, 16, '232,184,96', .3);
    } else if (place === 'library') {
      wash(0, F, ['#1e1828', '#241c2e', '#2a2034']); for (let x = -8, n = 0; x < W; x += 58, n++) { if (n % 3 === 1) { r(x + 6, 14, 46, F - 14, '#0e0a16'); g.fillStyle = '#22305c'; g.beginPath(); g.arc(x + 29, 30, 18, Math.PI, 0); g.fill(); r(x + 11, 30, 36, F - 44, '#22305c'); for (let i = 0; i < 9; i++) r(x + 13 + ri(0, 31), 18 + ri(0, F - 40), 1, 1, '#aebce4'); r(x + 28, 12, 2, F - 26, '#4a3a44'); r(x + 11, 34, 36, 2, '#4a3a44'); r(x + 8, F - 15, 42, 3, '#7a5a46'); continue; }
        r(x, 6, 54, F - 6, '#0e0a16'); r(x + 1, 7, 52, F - 7, '#54392e'); r(x + 1, 7, 52, 2, '#7a5642'); for (let y = 12; y < F - 8; y += 15) { r(x + 4, y, 46, 12, '#1a1220'); let q = x + 5; while (q < x + 47) { const w = ri(2, 4), h = ri(7, 11), k = ['#7c3f46', '#3f5a80', '#5a7048', '#93703c', '#5c4680', '#3c7470', '#8c5a3c'][ri(0, 6)]; if (R() < .1) { q += 4; continue; } r(q, y + 12 - h, w, h, k); r(q, y + 12 - h, 1, h, mix(k, '#ffffff', .18)); r(q, y + 14 - h, w, 1, '#d8c48c'); q += w; } } }
      boards('#3a2830', '#2a1c26', '#6c4c40'); r(W * .28, F + 5, W * .44, 26, '#6a2c3a'); r(W * .28 + 2, F + 7, W * .44 - 4, 1, '#c89a58'); [W * .2, W * .8].forEach((x, i) => { r(x, F - 20, 2, 22, '#94704a'); r(x - 4, F - 26, 10, 7, '#3f8a68'); r(x - 4, F - 20, 10, 1, '#ffeaa8'); glow(x + 1, F - 18, 40, '255,206,120', .26); r(x - 5, F + 1, 12, 2, '#94704a'); });
    } else if (place === 'vault') {
      wash(0, F, ['#141c2c', '#182234', '#1e2a3e']); for (let y = 0; y < F; y += 11) for (let x = (y / 11 & 1) * 13 - 13; x < W; x += 26) { r(x, y, 26, 1, '#0d1422'); r(x, y, 1, 11, '#0d1422'); r(x + 1, y + 1, 24, 1, '#2a3850'); }
      [[4, .22], [W * .77, W * .2]].forEach((q, k) => { const x0 = k ? W * .77 | 0 : 6, w = W * .2 | 0; r(x0 - 1, 11, w + 2, F - 11, '#0a0f1a'); for (let y = 12; y < F - 6; y += 10) for (let x = x0; x < x0 + w - 8; x += 15) { r(x, y, 14, 9, '#4e5e78'); r(x, y, 14, 1, '#7a8cac'); r(x + 1, y + 8, 13, 1, '#2c384e'); r(x + 6, y + 4, 2, 2, '#d8b44c'); } });
      const vx = W * .48 | 0, vy = F * .53 | 0, vr = Math.min(F * .47, W * .17) | 0, ring = (rad, k) => { g.fillStyle = k; g.beginPath(); g.arc(vx, vy, rad, 0, 7); g.fill(); }; ring(vr + 5, '#0a0f1a'); ring(vr + 4, '#38465e'); ring(vr + 1, '#0a0f1a'); ring(vr, '#7484a0'); ring(vr - 2, '#5a6a86'); ring(vr - 8, '#3e4c66'); ring(vr - 9, '#66769a');
      for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; r(vx + Math.cos(a) * (vr - 5) - 1, vy + Math.sin(a) * (vr - 5) - 1, 3, 3, '#a8b6d0'); } g.strokeStyle = '#d0b060'; g.lineWidth = 2; g.beginPath(); g.arc(vx, vy, vr * .42, 0, 7); g.stroke(); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 - 1.57; g.beginPath(); g.moveTo(vx, vy); g.lineTo(vx + Math.cos(a) * vr * .56, vy + Math.sin(a) * vr * .56); g.stroke(); r(vx + Math.cos(a) * vr * .56 - 1, vy + Math.sin(a) * vr * .56 - 1, 3, 3, '#f0d88c'); } ring(4, '#8a6c34'); ring(2, '#f0d88c');
      r(0, F, W, H - F, '#1a2438'); r(0, F, W, 1, '#46587a'); for (let y = F + 3, d = 5; y < H; y += d, d += 4) r(0, y, W, 1, '#121a2a'); r(W * .3, F + 3, W * .36, 3, '#8a7434'); for (let x = W * .3; x < W * .66; x += 8) r(x, F + 3, 4, 3, '#2a2420'); lights.push([W * .3 | 0, 9, 3, 2, '#ff5a5a', 1600, 0], [W * .66 | 0, 9, 3, 2, '#5ae09a', 2300, .4]);
    } else if (place === 'plant') {
      wash(0, F, ['#241c24', '#2c2228', '#36292b', '#402f2d']); for (let x = 0; x < W; x += 42) { r(x, 0, 5, F, '#1a1418'); r(x + 1, 0, 1, F, '#5a4440'); for (let y = 4; y < F; y += 9) r(x + 3, y, 1, 1, '#8a6c5c'); }
      const pipe = (y, h, k) => { r(0, y - 1, W, h + 2, '#120d10'); r(0, y, W, h, k); r(0, y + 1, W, 1, mix(k, '#ffffff', .32)); r(0, y + h - 2, W, 2, mix(k, '#000000', .35)); for (let x = 22; x < W; x += 66) { r(x, y - 2, 5, h + 4, '#120d10'); r(x + 1, y - 1, 3, h + 2, mix(k, '#ffffff', .14)); } }; pipe(9, 8, '#8a5a3c'); pipe(23, 5, '#4a7078'); pipe(32, 4, '#7a6a3c');
      [W * .2, W * .56, W * .86].forEach((x, i) => { const rr = F * .25 | 0, y = F - rr - 1; g.fillStyle = '#120d10'; g.beginPath(); g.arc(x, y, rr + 2, 0, 7); g.fill(); g.fillStyle = '#5c6a74'; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); g.fillStyle = '#323c46'; g.beginPath(); g.arc(x, y, rr - 4, 0, 7); g.fill(); for (let b = 0; b < 8; b++) { g.strokeStyle = b % 2 ? '#94a4ae' : '#74848e'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); const a = b / 8 * 6.283 + i; g.lineTo(x + Math.cos(a) * (rr - 5), y + Math.sin(a) * (rr - 5)); g.stroke(); } r(x - 3, y - 3, 6, 6, '#d08a44'); r(x - rr - 3, F - 6, rr * 2 + 6, 6, '#3e3438'); });
      [W * .38, W * .73].forEach(x => { r(x - 9, 44, 19, 19, '#120d10'); g.fillStyle = '#e4dcc4'; g.beginPath(); g.arc(x, 53, 8, 0, 7); g.fill(); r(x, 47, 1, 7, '#c04438'); r(x - 1, 53, 3, 2, '#2a2024'); r(x + 4, 49, 2, 2, '#c04438'); }); r(0, F, W, H - F, '#2a2226'); r(0, F, W, 2, '#d0a03c'); for (let x = 0; x < W; x += 10) r(x, F, 5, 2, '#2a2226'); for (let y = F + 5; y < H; y += 5) for (let x = (y & 1) * 4; x < W; x += 8) r(x, y, 4, 1, '#3e3236'); lights.push([W * .47 | 0, 4, 3, 2, '#ff9a3c', 1100, 0]);
    } else if (place === 'cloud') {
      wash(0, H, ['#1c1c48', '#2a2458', '#3e2e68', '#573a74', '#74497a', '#94607c']); stars(40, H * .3); const puff = (x, y, w, k, k2) => { for (let i = 0; i < 7; i++) { const a = i / 6, rr = (Math.sin(a * Math.PI) * .32 + .12) * w * .5; g.fillStyle = k; g.beginPath(); g.arc(x + a * w, y, rr, 0, 7); g.fill(); g.fillStyle = k2; g.beginPath(); g.arc(x + a * w - 1, y - rr * .25, rr * .7, 3.4, 5.4); g.fill(); } }; for (let i = 0; i < 6; i++) puff(ri(-20, W), H * .46 + ri(-6, 8), ri(40, 74), '#5e4478', '#74548a');
      const isl = (x, y, w, n) => { g.fillStyle = '#2c2444'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x + w * .66, y + w * .3); g.lineTo(x + w * .45, y + w * .42); g.lineTo(x + w * .2, y + w * .22); g.fill(); r(x - 1, y - 3, w + 2, 3, '#5a8a7c'); r(x - 1, y - 3, w + 2, 1, '#84b89c'); for (let i = 0; i < n; i++) { const bw = w / n - 4, h = 18 + ri(0, 22), bx = x + 2 + i * (w / n); r(bx, y - 3 - h, bw, h, '#241e40'); r(bx + 1, y - 2 - h, bw - 2, h - 1, '#4a4c84'); r(bx + 1, y - 2 - h, 1, h - 1, '#7c80bc'); for (let q = y - h + 1; q < y - 6; q += 4) { r(bx + 3, q, bw - 6, 2, '#2a2a54'); r(bx + 4, q, 1, 1, '#7ce0d0'); if (R() < .4) lights.push([bx + 4 | 0, q | 0, 1, 1, '#2a2a54', 700 + ri(0, 900), R()]); } } }; isl(W * .1, H * .56, 74, 3); isl(W * .66, H * .48, 84, 4); isl(W * .43, H * .36, 40, 2);
      for (let i = 0; i < 9; i++) puff(ri(-30, W), H * .86 + ri(-8, 10), ri(60, 110), '#8a6488', '#a87c98');
    } else if (place === 'tower') {
      wash(0, F, ['#0c0a18', '#120e20', '#191228', '#22162e']); for (let x = -4; x < W; x += 46) { r(x, 0, 12, F + 2, '#07060e'); r(x + 1, 0, 10, F + 1, '#241c36'); r(x + 2, 0, 1, F, '#4c3c64'); r(x + 9, 0, 1, F, '#150f22'); if (x > W * .3 && x < W * .6) continue; r(x + 15, 12, 26, F * .62, '#07060e'); r(x + 16, 13, 24, F * .62 - 2, '#1a1a3c'); for (let i = 0; i < 6; i++) { const h = ri(5, F * .34); r(x + 16 + i * 4, 11 + F * .62 - h, 4, h, '#0e0e24'); if (R() < .6) r(x + 17 + i * 4, 14 + F * .62 - h, 1, 1, '#b88a50'); } }
      const ex = W * .47, ey = F * .4; glow(ex, ey, 74, '255,50,84', .3); for (let k = -26; k <= 26; k++) { const h = 13 * (1 - (k / 27) ** 2); r(ex + k, ey - h - 2, 1, 2 * h + 4, '#07060e'); r(ex + k, ey - h, 1, 2 * h, '#2c1a34'); r(ex + k, ey - h, 1, 1, '#94405c'); } g.fillStyle = '#e03858'; g.beginPath(); g.arc(ex, ey, 9, 0, 7); g.fill(); g.fillStyle = '#ff7a90'; g.beginPath(); g.arc(ex, ey, 6, 0, 7); g.fill(); g.fillStyle = '#1a0610'; g.beginPath(); g.ellipse(ex, ey, 2.4, 6, 0, 0, 7); g.fill(); r(ex - 5, ey - 5, 3, 2, '#ffe0e6');
      r(0, F, W, H - F, '#160f20'); r(0, F, W, 1, '#6a3450'); for (let y = F + 3, d = 4; y < H; y += d, d += 4) r(0, y, W, 1, '#2c1a34'); for (let x = -W; x < 2 * W; x += 34) { g.strokeStyle = '#2c1a34'; g.beginPath(); g.moveTo(W / 2 + (x - W / 2) * .5, F); g.lineTo(x, H); g.stroke(); } g.fillStyle = 'rgba(255,60,90,.10)'; g.beginPath(); g.ellipse(ex, F + 12, 60, 9, 0, 0, 7); g.fill();
    } else { // city: rooftops at night, cables between the houses
      wash(0, H, ['#10143a', '#161b48', '#1e2456', '#2b2e64', '#3c3a70', '#544878']); stars(60, H * .4); const row = (y, k, lit, a, b) => { for (let x = -5; x < W;) { const w = ri(16, 30), h = ri(a, b); house(x, y - h, w, H, k, lit); if (R() < .4) { r(x + w / 2, y - h - 9, 1, 9, '#5a648c'); r(x + w / 2 - 3, y - h - 7, 7, 1, '#5a648c'); r(x + w / 2 - 2, y - h - 4, 5, 1, '#5a648c'); } if (R() < .3) { r(x + 3, y - h - 6, 8, 6, mix(k, '#ffffff', .08)); r(x + 4, y - h - 8, 6, 2, mix(k, '#ffffff', .14)); } x += w + ri(0, 2); } };
      row(H * .74, '#262c5a', .22, 24, 52); row(H * .86, '#1a1f46', .3, 16, 40); row(H * 1.02, '#10143a', .36, 14, 32); for (let i = 0; i < 4; i++) { const x0 = ri(0, W * .7), y0 = H * .5 + ri(0, 14), L = ri(50, 96), d = ri(5, 12); for (let t = 0; t <= L; t++) r(x0 + t, y0 + Math.sin(t / L * Math.PI) * d, 1, 1, '#0a0d28'); lights.push([x0 + L / 2 | 0, y0 + d | 0, 2, 1, '#5ad8e8', 1500 + i * 400, R()]); }
    }
    return { c, lights };
  };
  PO.paintPlace = paint;

  // ---------------------------------------------------------------- mounting
  let cur = null, nextGame = null; const PXS = 3;
  const wrapStart = (o, name) => { if (!o || typeof o.start !== 'function' || o.start._ns) return; const f = o.start; o.start = function (opt) { nextGame = { name, opt }; try { return f.apply(this, arguments); } finally { scan(); nextGame = null; } }; o.start._ns = 1; };
  const scan = () => { for (const e of document.body.children) { if (e._nsbk || e.nodeType !== 1 || typeof e.className !== 'string') continue; const m = /(?:^|\s)([a-z0-9_]+)-ov(?:\s|$)/.exec(e.className); if (m && getComputedStyle(e).zIndex >= '1000') mount(e, m[1]); } };
  const css = document.createElement('style'); css.textContent = '.ns-edge{text-shadow:0 1px 0 #080a20,1px 0 0 #080a20,-1px 0 0 #080a20,0 -1px 0 #080a20,0 0 5px #080a20,0 0 8px #080a20!important}.ns-edge button,.ns-edge [class*=card]{text-shadow:none}.wire-ov b{text-shadow:none}.wire-ov b.ns-dk{color:#8a5a00!important}.ns-bk .rd-fb.rd-bad{color:#b3202e!important}.ns-bk .sc-side .sc-nu{color:#3a4270!important}.ns-bk .sc-side .sc-id{color:#96480a!important}.ns-bk .sc-side .sc-tm{color:#0d6b3a!important}'+'.ns-bk{isolation:isolate}.ns-bk>canvas.ns-place{position:absolute;inset:0;width:100%;height:100%;z-index:-1;opacity:.74;image-rendering:pixelated;pointer-events:none}.ns-bk>canvas.ns-fx{position:absolute;inset:0;width:100%;height:100%;z-index:70;image-rendering:pixelated;pointer-events:none}' +
    '@keyframes nsHit{0%{filter:brightness(3) saturate(0);transform:translateX(6px)}25%{filter:brightness(2);transform:translateX(-5px)}50%{filter:none;transform:translateX(3px)}100%{filter:none;transform:none}}@keyframes nsLunge{0%{transform:none}35%{transform:translateX(16px) scale(1.18)}100%{transform:none}}.ns-hit{animation:nsHit .38s steps(6)!important}.ns-lunge{animation:nsLunge .34s ease-out!important}'; document.head.appendChild(css);
  const dress = p => { const id = 'nsbk-' + p; if (document.getElementById(id)) return; const s = document.createElement('style'), q = '.' + p + '-ov.ns-bk .' + p; s.id = id;
    s.textContent = q + '-top{background:rgba(22,26,50,.9)!important}' + q + '-info{background:rgba(24,28,52,.93)!important}' + (p === 'mz' ? '.mz-none' : q + '-cover,.ns-bk .cl-card,.ns-bk .wk-card,.ns-bk .xr-intro,.ns-bk .sg-cw,.ns-bk .td-cw') + '{background:linear-gradient(rgba(9,12,34,.4),rgba(9,12,34,.4)),var(--ns-place) center/100% 100% no-repeat!important;image-rendering:pixelated}.ns-bk.ns-bk .ph-cover.ph-cover,.ns-bk .cl-card{background:radial-gradient(ellipse 46% 52% at 50% 50%,rgba(9,12,34,.72) 55%,rgba(9,12,34,0) 100%),linear-gradient(rgba(9,12,34,.4),rgba(9,12,34,.4)),var(--ns-place) center/100% 100% no-repeat!important}.ns-bk .ph-cover,.ns-bk .cl-card{text-shadow:0 1px 0 #080a20,0 0 5px #080a20,0 0 5px #080a20}.ns-bk .cl-card button,.ns-bk .ph-cover button{text-shadow:none}.ns-bk .sg-arena{background:rgba(10,14,42,.4)!important}' + q + '-cr{background:rgba(16,20,46,.66)!important}' + q + '-crb{background:rgba(9,12,34,.72)!important}' + q + '-cr [class*="$crs"]{width:72px!important;height:72px!important;image-rendering:pixelated;flex:0 0 auto}' + '.' + p + '-ov.ns-bk .' + p + '-m-smug [class*="$crs"]{animation:' + p + '-smugk 1.1s ease-in-out infinite}' + '.' + p + '-ov.ns-bk .' + p + '-m-mad [class*="$crs"]{animation:' + p + '-madk .45s 2}' + q + '-cr [class*="$crs"],' + q + '-cr .' + p + '-crs{border-color:transparent!important;background:radial-gradient(ellipse 46% 13% at 50% 90%,rgba(150,176,255,.5) 0 60%,rgba(150,176,255,.18) 61% 100%,transparent 101%)!important}'; document.head.appendChild(s); };
  // words that stand straight on the painted place get a dark edge; words too dark for it get a light colour
  const seen = new WeakSet(), rgb = c => (c.match(/[\d.]+/g) || []).map(Number);
  const edges = root => { const go = () => { if (!root.isConnected) return; for (const e of root.querySelectorAll('*')) { if (seen.has(e) || e.nodeName === 'BUTTON' || e.nodeName === 'CANVAS') continue; let own = 0; for (const n of e.childNodes) if (n.nodeType === 3 && n.data.trim()) { own = 1; break; } if (!own) continue; seen.add(e);
      let p = e, card = 0; for (; p && p !== root; p = p.parentElement) { const s = getComputedStyle(p), b = rgb(s.backgroundColor); if ((b.length < 4 && b.length) || b[3] > .5 || p.nodeName === 'BUTTON' || (/gradient/.test(s.backgroundImage) && !/url/.test(s.backgroundImage))) { card = 1; break; } } if (card) { if (e.nodeName === 'B' && p.nodeName !== 'BUTTON') { const w = rgb(getComputedStyle(p).backgroundColor); if (w.length && w[0] + w[1] + w[2] > 690) e.classList.add('ns-dk'); } continue; }
      e.classList.add('ns-edge'); const k = rgb(getComputedStyle(e).color), l = (.3 * k[0] + .59 * k[1] + .11 * k[2]); if (l < 120) e.style.color = '#cfe0ff'; else if (k[0] === 169 && k[1] === 176) e.style.color = '#d9dff4'; } setTimeout(go, 260); }; go(); };
  const mount = (root, prefix) => { root._nsbk = 1; const ng = nextGame || {}, name = ng.name || prefix, sprite = ng.opt && ng.opt.malware && (ng.opt.malware.sprite || ng.opt.malware.name || ''); let place = placeOf[name] || 'city'; if (/null|signalcore|takeover/i.test(String(sprite))) place = 'tower';
    root.classList.add('ns-bk'); dress(prefix); const W = Math.ceil(innerWidth / PXS), H = Math.ceil(innerHeight / PXS), P = paint(place, W, H, 3 + name.length), a = cv(W, H); a.className = 'ns-place'; const g = a.getContext('2d'); g.drawImage(P.c, 0, 0); root.insertBefore(a, root.firstChild); root.style.setProperty('--ns-place', 'url(' + P.c.toDataURL() + ')');
    edges(root); const fx = cv(W, H); fx.className = 'ns-fx'; root.appendChild(fx); const me = cur = { root, prefix, name, place, W, H, fx, g: fx.getContext('2d'), parts: [], rings: [], flash: 0, wipe: still() ? 0 : 1, last: 0, tap: null, raf: 0, prev: cur };
    root.addEventListener('pointerdown', e => { me.tap = [e.clientX / PXS, e.clientY / PXS, performance.now()]; }, true);
    if (!still()) { const tick = () => { if (!root.isConnected) return; const t = performance.now(); for (const l of P.lights) { const on = ((t / l[5] + l[6]) % 1) < .5; if (l[7] === on) continue; l[7] = on; if (on) { g.fillStyle = l[4]; g.fillRect(l[0], l[1], l[2], l[3]); } else g.drawImage(P.c, l[0], l[1], l[2], l[3], l[0], l[1], l[2], l[3]); } setTimeout(tick, 140); }; tick(); run(me); } };
  const live = () => { while (cur && !cur.root.isConnected) cur = cur.prev; return cur; };

  // ---------------------------------------------------------------- effects
  const creature = m => { const L = [...m.root.querySelectorAll('canvas')].filter(c => !/ns-/.test(c.className) && /[-$](crs|spr|art|foec|sprs)\b/.test(c.className)); let b = null, A = 0; for (const c of L) { const r = c.getBoundingClientRect(), q = r.width * r.height; if (q > A && r.width >= 28) { A = q; b = c; b._r = r; } } return b; };
  const mid = c => [(c._r.left + c._r.width / 2) / PXS, (c._r.top + c._r.height / 2) / PXS];
  const burst = (m, x, y, n, cols, v, up) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283 + Math.random() * .5, s = v * (.5 + Math.random() * .7); m.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s * .8 - (up || 0), k: cols[i % cols.length], t: 0, l: 260 + Math.random() * 260, s: 2 + (i % 3 === 0 ? 1 : 0), gy: .00016 }); } };
  const slash = (m, x, y, k) => { m.rings.push({ x, y, t: 0, l: 240, k, slash: 1 }); }, ring = (m, x, y, k, R) => { m.rings.push({ x, y, t: 0, l: 420, k, R }); };
  const again = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); setTimeout(() => el.classList.remove(c), 420); };
  const run = m => { if (m.raf) return; let l = performance.now(); const f = n => { const d = Math.min(40, n - l); l = n; const g = m.g, W = m.W, H = m.H; g.clearRect(0, 0, W, H); if (!m.root.isConnected) { m.raf = 0; return; }
      if (m.wipe > 0) { m.w0 = m.w0 || n; m.wipe = 1 - (n - m.w0) / 520; const q = Math.max(0, m.wipe), S = 14; g.fillStyle = '#0a0c22'; for (let y = 0; y <= H + S; y += S) for (let x = (y / S & 1) * S / 2 - S; x <= W + S; x += S) { const z = Math.max(0, Math.min(1, q * 2.1 - (x / W) * .9)) * S * 1.02; if (z < .6) continue; for (let i = -Math.floor(z); i <= z; i++) g.fillRect(x - (z - Math.abs(i)), y + i, 2 * (z - Math.abs(i)) + 1, 1); } }
      if (m.flash > 0) { m.flash -= d / 300; const e = Math.max(0, m.flash); for (let i = 0; i < 7; i++) { g.fillStyle = 'rgba(255,60,80,' + (e * .13) + ')'; g.fillRect(0, 0, W, 7 - i); g.fillRect(0, H - 7 + i, W, 7 - i); g.fillRect(0, 0, 7 - i, H); g.fillRect(W - 7 + i, 0, 7 - i, H); } }
      for (const r of m.rings) { r.t += d; const p = r.t / r.l; if (p >= 1) continue; g.fillStyle = r.k; if (r.slash) { const L = 17, a = Math.min(1, p * 2), b = Math.max(0, p * 2 - 1); for (let i = b * 2 * L; i < a * 2 * L; i++) { const w = 1 + 2 * Math.sin(i / (2 * L) * Math.PI); g.fillRect(Math.round(r.x + L - i), Math.round(r.y - L * .7 + i * .7), 1, w); } } else { const R = 3 + r.R * p; g.globalAlpha = 1 - p; for (let a = 0; a < 6.283; a += 1.1 / R) g.fillRect(Math.round(r.x + Math.cos(a) * R), Math.round(r.y + Math.sin(a) * R * .8), 2, 2); g.globalAlpha = 1; } }
      for (const q of m.parts) { q.t += d; if (q.t < 0) continue; q.x += q.vx * d; q.y += q.vy * d; q.vy += q.gy * d; if (q.t < q.l) { const s = q.t > q.l * .65 ? 1 : q.s; g.fillStyle = q.k; g.fillRect(Math.round(q.x), Math.round(q.y), s, s); } }
      m.parts = m.parts.filter(q => q.t < q.l); m.rings = m.rings.filter(r => r.t < r.l); if (m.parts.length || m.rings.length || m.flash > 0 || m.wipe > 0) m.raf = requestAnimationFrame(f); else { g.clearRect(0, 0, W, H); m.raf = 0; } }; m.raf = requestAnimationFrame(f); };
  // the creature comes apart into its own pixels
  const crumble = (m, c) => { try { const w = c.width, h = c.height, D = c.getContext('2d').getImageData(0, 0, w, h).data, r = c._r, n = Math.max(1, Math.round(Math.sqrt(w * h / 520))); for (let y = 0; y < h; y += n) for (let x = 0; x < w; x += n) { const i = (y * w + x) * 4; if (D[i + 3] < 90) continue; m.parts.push({ x: (r.left + x / w * r.width) / PXS, y: (r.top + y / h * r.height) / PXS, vx: (Math.random() - .5) * .05, vy: -.02 - Math.random() * .05, k: 'rgb(' + D[i] + ',' + D[i + 1] + ',' + D[i + 2] + ')', t: -(1 - y / h) * 0 - Math.random() * 180, l: 420 + Math.random() * 480, s: 1, gy: -.00004 }); } } catch (e) { } };
  const GOOD = ['#12b8a0', '#ffb400', '#ffe27a', '#3a8ce0'], BAD = ['#e02c48', '#ff8a5a'], HITC = ['#ffffff', '#ffe27a', '#ff9a4a'];
  PO.fx = kind => { const m = live(); if (!m || still()) return; const now = performance.now(); if (now - m.last < 70 && kind !== 'malware_dissolve') return; m.last = now; const c = creature(m), tap = m.tap && now - m.tap[2] < 900 && m.name !== 'maze' ? m.tap : null;
    if (kind === 'correct') { if (tap) { burst(m, tap[0], tap[1], 14, GOOD, .07, .02); ring(m, tap[0], tap[1], '#12b8a0', 20); } if (c) { const p = mid(c); slash(m, p[0], p[1], '#ffffff'); burst(m, p[0], p[1], 9, HITC, .06, .01); again(c, 'ns-hit'); } }
    else if (kind === 'malware_hit' || kind === 'hit') { if (c) { const p = mid(c); slash(m, p[0], p[1], '#ffe27a'); burst(m, p[0], p[1], 12, HITC, .07, .01); again(c, 'ns-hit'); } }
    else if (kind === 'wrong' || kind === 'error') { m.flash = 1; if (tap) burst(m, tap[0], tap[1], 8, BAD, .05, 0); if (c) again(c, 'ns-lunge'); }
    else if (kind === 'malware_dissolve') { if (c) { const p = mid(c); crumble(m, c); ring(m, p[0], p[1], '#ffffff', 46); ring(m, p[0], p[1], '#12b8a0', 30); } else { ring(m, m.W / 2, m.H / 2, '#12b8a0', 60); burst(m, m.W / 2, m.H / 2, 26, GOOD, .11, .02); } }
    else return; run(m); };
  const A = window.NSAudio; if (A && A.sfx) { const s0 = A.sfx; A.sfx = function (n) { if (cur) try { PO.fx(n); } catch (e) { console.error(e); } return s0.apply(this, arguments); }; }
  wrapStart(window.Trace, 'trace'); Object.keys(window.NSGames || {}).forEach(k => wrapStart(NSGames[k], k));
  new MutationObserver(scan).observe(document.body, { childList: true });
  PO.battle = 1;
});

/* ---- p9_story2.js ---- */
/* Polish pack 9: story repairs from reading every middle scene of chapters 16 to 46.
 * F = [chapter, scene, line index AFTER pack 1, start of the line as it stands, new line | list | '=N' narration | '-' remove]. Unmatched edits are named in NS_POLISH.missed. */
(window.NS_PACKS = window.NS_PACKS || []).push(function polishStory2() {
  const NARR = 'Narrator', N = t => ({ who: NARR, t }), W = (who, t) => ({ who, t });
  const F = [
    // Hale is a woman (her portrait and her figure say so)
    [28, 'timeline_done', 5, 'Show Hale.', 'Show Hale. She will know what it means.'],
    [29, 'call_quiz_a0', 3, 'Hale looks calm', 'Hale looks calm. That worries me more than if she were shouting.'],
    [31, 'lights_back', 3, 'Go and tell Hale', 'Go and tell Hale. She is waiting.'],
    [45, 'corin_ready45', 0, 'Good. A hunt is a loop', 'Good. A hunt is a loop: guess, look, follow, drop or keep. A partner I trust is going to join us by video. She taught me the loop, and a dozen things about logs.'],
    [44, 'corin_report44', 5, 'Hale. By video', 'Hale. By video, from Beaconridge.'],
    // narration that was read out by a character
    [21, 'maren_call', 0, 'Odile sets the screen', '=N'], [22, 'voice_start', 3, 'Odile presses play', '=N'], [22, 'voice_start', 5, 'The recording stops', '=N'], [22, 'sloane_unmask', 6, 'A pause.', '=N'],
    [30, 'beacon_rises', 0, 'A lantern light', '=N'], [31, 'hale_dark', 0, 'The lights flicker', '=N'], [31, 'plan_pre', 0, 'Hale\'s voice', '=N'], [31, 'encryptor_rises', 0, 'In the control core', '=N'],
    [31, 'encryptor_down', 0, 'The Encryptor falls', '=N'], [31, 'encryptor_down', 1, 'Over by the service', '=N'], [31, 'lock_corner', 7, 'A hatch opens', '=N'], [31, 'lights_back', 0, 'The lights come back', '=N'],
    [32, 'council_open', 0, 'The screen in the Council', '=N'], [32, 'council_verdict', 4, 'Four voices', '=N'], [32, 'null_holo32', 11, 'The hologram goes dark', '=N'],
    [36, 'piece_done', 2, 'He steps back', N('Pell steps back from the machine and looks at you for a while.')],
    [37, 'core_rises', 0, 'The last door opens', '=N'], [37, 'core_rises', 1, 'The Undergrid Core rises', '=N'], [37, 'lock_hall', 0, 'The cooling hall.', '=N'], [37, 'lock_hall', 1, 'At the far end', '=N'],
    [37, 'lock_want', 6, 'A hiss from', '=N'], [37, 'lock_escape', 0, 'The vent shutter', '=N'], [37, 'lock_escape', 2, 'The drone\'s tag', '=N'],
    [41, 'rootshell_rises', 0, 'The last door opens', '=N'], [41, 'rootshell_rises', 1, 'The Root Shell rises', '=N'], [41, 'skylift_scene', 13, 'The lift climbs', '=N'],
    [42, 'marta_first', 3, 'Then the clock', '=N'], [42, 'marta_first', 4, 'Every light in', '=N'],
    [43, 'voicemail_done', 1, 'A phone buzzes', '=N'], [43, 'voicemail_done', 4, 'The voice is small', '=N'], [43, 'voicemail_done', 8, 'The line goes dead', '=N'],
    [45, 'hale_first', 0, 'The big screen', '=N'], [45, 'lurker_down', 0, 'It comes out slowly', '=N'],
    [46, 'engine_pre', 0, 'A light goes red', '=N'], [46, 'engine_rises', 0, 'The engine stops', '=N'], [46, 'engine_down', 0, 'The reflections go', '=N'], [46, 'engine_down', 3, 'Something drops', '=N'],
    [46, 'vale_call46', 0, 'The range phone', N('The range phone buzzes. A name you know lights up on the little screen: Professor Vale.')], [46, 'vale_call46', 1, 'It is only the voice', '=N'], [46, 'vale_call46', 8, 'The line clicks off', '=N'],
    // the number without a name: it was in five chapters and nobody noticed. Now it pays off
    [35, 'run_done', 2, 'One of those stands out', ['One of those stands out. The network call. It went to 203.0.113.77, a server called sync.skyreach.valen.', W('Bit', '203.0.113.77. I know that number. The beacon in Crossway called it. The stolen key in Mintford was used from it. The lanterns in Beaconridge called it.'), W('hero', 'The number with no name.'), W('Bit', 'It has a name now.')]],
    [35, 'run_done', 4, 'Go and show Rook', 'Rook is by the firewall. Go through the real log with him, and see whether anything out here called the same place.'],
    [35, 'log_done', 3, 'The call-home went', 'Two years that number has been one step ahead of us. It sits in Skyreach. We still do not know whose it is.'],
    // when the gate opens: graduation EVE at midnight, as the Finale tells it
    [45, 'corin_report45', 2, 'The Black Route opens', 'The Black Route opens at midnight on graduation eve. That is tomorrow night. We cannot stop the scheduler without a plan. It would alert Nullcorp the moment we touch it.'],
    [45, 'hunt_done', 3, 'That is the Black Route', 'That is the Black Route. Nullcorp has scheduled its opening for midnight, the night before graduation. It is a job in our own scheduler, made by a service account nobody was watching.'],
    [46, 'null_holo46', 7, 'It opens at midnight', 'It opens at midnight, on the eve of your graduation. I thought you would like to know. I would like you there.'],
    [46, 'cert_award46', 6, 'The Route 16 gate', [N('Outside, the sign above the Route 16 gate changes: BLACK ROUTE. OPENS AT MIDNIGHT, GRADUATION EVE.'), 'I will see you at home, all of you, before anybody goes near that road.']],
    [46, 'cert_award46', 7, 'Go home first', 'Go home first. Then come back and take that road properly. Be there before they expect you.'],
    [46, 'vale_call46', 7, 'Vale calls the hero', 'Home. I had almost forgotten the word.'],
    // people and places that did not fit
    [46, 'odile_call46', 1, 'Corin calls Odile', N('Corin calls Odile at the Archive in Mintford, and her face fills the big screen.')], [46, 'odile_call46', 4, 'And under it', 'And under it, a signature. The signing key is your mother\'s. Not Mute\'s. Not Nullcorp\'s. Someone with her key signed this block.'],
    [46, 'indra_rules', 0, 'The big screen in the range', [N('The big screen in the range wakes up. Indra, from Lantern Labs, with a clipboard and a very steady voice.'), 'Hello, {name}. Hello, Rook. Corin learned these from me a long time ago, and so did you. We say them again before every test. That is the point of them.']],
    [19, 'rafe19', 2, 'You are on speaker', 'I am on the line, Rafe. Yes, we can. Two zones. Guests get the web, nothing else. The till reaches only the bank.'],
    [19, 'dex_part2', 1, 'Twenty-one tests', 'Twenty-one tests. Fewer rules is cleaner. The panel shows how few it can be done with.'],
    [19, 'null_holo19', 0, 'Every screen in the Switchboard', N('The lights in the Switchboard dip. The grey hologram is back, and this time it stands on the wrong side of your wall.')],
    [21, 'null_holo21', 2, 'A key is only', 'A key is only a few bytes. Bytes can be copied. Trust, once spent, is harder to buy back.'],
    [21, 'null_holo21', 3, 'You are still using', 'He sounds annoyed. I like it.'],
    [22, 'null_holo22', 2, 'You are the one who', 'Your people took a key out of a drawer that was never yours.'],
    [25, 'log_done', 3, 'The same address also', 'The same address also asked for everything in one go. Forty thousand rows. Every user Kit has.'],
    [25, 'retest_done', 3, 'Impressive', [N('The monitor turns silver, like a mirror. A gentle voice comes out of it.'), 'Impressive, Indra\'s little trainee. A quote mark and a bracket. Such small things. I have other doors.']],
    [26, 'report26', 1, 'Then it goes to', 'Then it goes to the Council\'s investigators, and they pass it on to whoever may fix it. The portal\'s owners. Not the world.'],
    [27, 'boat_escape', 2, 'What a thorough test', [N('The loudspeakers along the pier crackle. The voice in them is gentle.'), 'What a thorough test. I do admire thorough people. I am afraid I have a ferry to catch.']],
    [33, 'brann_walk', 1, 'Do not. Anyone', [W('hero', 'Do not. Anyone could have sent it.'), 'Hm. Then come with me. I want you to look at my building the way the van driver did.']],
    [34, 'sample_done', 12, 'Got: Ransom note', W('Bit', 'Got: Ransom note sample.')],
    [43, 'call_pre', 4, 'Good. Do not.', 'Good. Do not. And when you asked the voice "is it really you?", it would not answer. Bit kept the call. Let us do this the way a lab would.'],
    [43, 'lio_done', 3, 'I am going to pin', 'I am going to pin a note on my channel. "I will never ask for money in a voice message. If you hear one, it is not me. Ask me here, on this page." Three short lines, and they will protect more people than any filter.'],
    [36, 'warm_done', 1, 'Notice what you did', 'Notice what you did. You did not guess. You watched the box change, every time round, and read the answer.'],
    [37, 'intro', 1, 'Three days in', 'Three days in the Undergrid. A sample taken apart, a sample run, a routine read line by line. And four small bytes that nobody can explain.'],
    [41, 'scan_done', 0, 'Ten secrets', 'Ten secrets. A password in a config file. A mail password. An access token. A key in the sync script. A session token pasted into a header. A connection string with the password inside it. A private key. A password and a token on the command line of a backup script.'],
    // the game no longer talks about its own chapters and tiers
    [31, 'plan_done', 2, 'The 3-2-1 plan', 'The 3-2-1 plan, from before we ever left Port Haven. Three copies, two kinds of storage, one off-site or offline. This is why.'],
    [33, 'gaps_done', 4, 'The 3-2-1 rule', 'The 3-2-1 rule. It saved Beaconridge. One copy off-site or offline. And the place that holds it needs its own door.'],
    [45, 'rook_timeline', 3, 'And clocks differ', 'And clocks differ between machines, so you note any offset. Four wrong clocks in Beaconridge taught us that.'],
    [32, 'tier3_begins', 4, 'Then go. Tier 2', 'Then go. You came here as a student. You are not leaving as one.'], [32, 'tier3_begins', 5, 'Tier 3 begins', 'Thirty days. I have started counting.'],
    [45, 'corin_report45', 4, 'Yes. And before that', 'Yes. And before that, there is a test I have been saving. A field exam on my practice network. You attack it, then you defend it. Everything from Voltmoor to here, in one afternoon.'],
    // goodbyes that were word for word the same
    [41, 'skylift_scene', 12, 'Up. Everything', 'Up. Everything that matters is up. You should see the view. One day you will have to.'],
    [41, 'skylift_scene', 15, 'Root is gone', 'He waited three years for someone to come looking, and then he left. The account is empty. I do not think he minds.'],
    [41, 'cert_award41', 7, 'Go. I will keep', 'Go. I will keep the door. And this time I will read my own list. Every quarter. Out loud, if I must.'],
    [41, 'null_holo41', 8, 'Take your time', 'Mind the cliff road, little signal. It has no lights at all.']
  ];
  const starts = (l, p) => String(typeof l === 'string' ? l : (l && l.t) || '').indexOf(p) === 0;
  F.slice().sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : b[2] - a[2])).forEach(e => { const [ch, sc, i, pre, to] = e, c = T1.find(x => x.id === ch), s = c && c.scenes[sc], L = s && s.lines;
    if (!L || !starts(L[i], pre)) { NS_POLISH.missed.push('s2 ' + ch + ' ' + sc + ' ' + i + ' ' + pre + ' | is: ' + (L && L[i] ? String(L[i].t || L[i]).slice(0, 40) : 'none')); return; }
    const old = L[i], who = typeof old === 'object' ? old.who : null, keep = t => typeof t !== 'string' ? t : who && who !== NARR ? { who, t } : t;
    if (to === '-') L.splice(i, 1); else if (to === '=N') L[i] = N(typeof old === 'string' ? old : old.t); else L.splice(i, 1, ...(Array.isArray(to) ? to : [to]).map(keep)); });
  // the same date everywhere: chapter summaries, hunt logs, quiz explanations and the item in the bag
  const swap = (o, a, b) => { let n = 0; const seen = new Set(), go = v => { if (seen.has(v)) return; seen.add(v); for (const k in v) { if (typeof v[k] === 'string') { if (v[k].indexOf(a) >= 0) { v[k] = v[k].split(a).join(b); n++; } } else if (v[k] && typeof v[k] === 'object') go(v[k]); } }; go(o); return n; };
  const T = T1.filter(c => c.id === 45 || c.id === 46); NS_POLISH.eve = swap(T, 'on graduation night', 'on graduation eve') + swap(ITEMS, 'on graduation night', 'on graduation eve') + swap(ITEMS, 'graduation night', 'graduation eve');
  if (!NS_POLISH.eve) NS_POLISH.missed.push('graduation eve');
  [['and he is rarely wrong', 'and she is rarely wrong'], ['He said hello to a lamp. He thought it was a person.', 'She said hello to a lamp. She thought it was a person.'], ['"Tier 2 begins," says Vale.', '"Now the real work begins," says Vale.'],
    ['Take the Tier 2 final quiz', 'Take the final quiz of the field terms'], ['the Tier 2 final q', 'the final q'], ['The Tier 2 final quiz', 'The final quiz of the field terms'], ['Tier 2 is complete', 'The field terms are complete'], ['are where Tier 3 begins', 'are where the race begins'],
    ['the chapter 22 fragment', 'the vault fragment'], ['At midnight on the night of graduation', 'At midnight on the eve of graduation'], ['The Black Route is open now, but Vale', 'The Black Route opens at midnight on graduation eve, but Vale']]
    .forEach(q => { if (!swap(T1, q[0], q[1])) NS_POLISH.missed.push('swap ' + q[0]); });
  swap(ITEMS, 'the silence folder (chapter 22)', 'the silence folder in the Mintford vault');
  NS_POLISH.edits2 = F.length;
});

/* ---- pa_life.js ---- */
/* Polish pack 10 (file pa_: must load after p9): life on the maps. New hand-drawn things (animals that move, a campfire, washing, tents, crashed Nullcorp drones) and
 * a small composed scene for every empty corner. Props are solid like all others; audit/reach.py proves every door, exit and person can still be reached. */
(window.NS_PACKS = window.NS_PACKS || []).push(function polishLife() {
  const PO = window.NS_POLISH, INK = [38, 32, 48];
  // draw flat colours, get a one-pixel ink outline and a soft ground shade for free
  const sp = (w, h, fn, noShade) => { const c = cv(w, h), g = c.getContext('2d'), r = (x, y, a, b, k) => { g.fillStyle = k; g.fillRect(x, y, a, b); }; fn(r, g); const id = g.getImageData(0, 0, w, h), d = id.data, s = d.slice();
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (s[i + 3]) continue; const n = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].some(p => p[0] >= 0 && p[1] >= 0 && p[0] < w && p[1] < h && s[(p[1] * w + p[0]) * 4 + 3] > 200); if (n) { d[i] = INK[0]; d[i + 1] = INK[1]; d[i + 2] = INK[2]; d[i + 3] = 255; } }
    g.putImageData(id, 0, 0); if (!noShade) { g.globalCompositeOperation = 'destination-over'; g.fillStyle = 'rgba(20,50,50,.28)'; g.fillRect(3, h - 2, w - 6, 2); g.globalCompositeOperation = 'source-over'; } return c; };
  const cat = (a, b, w) => [0, 1, 2, 1].map(t => sp(18, 15, r => { r(4, 7, 8, 6, a); r(4, 7, 8, 1, b); r(11, 3, 5, 6, a); r(11, 2, 1, 1, a); r(15, 2, 1, 1, a); r(12, 5, 1, 1, '#2a2430'); r(15, 5, 1, 1, '#2a2430'); r(13, 7, 2, 1, w); r(5, 12, 2, 1, w); r(10, 12, 2, 1, w); r(6, 8, 1, 3, b); r(8, 8, 1, 3, b); r(2, 5 - t, 1, 6 + t, a); r(2 - (t > 1 ? 1 : 0), 4 - t, 1, 2, a); r(3, 11, 1, 1, a); }));
  ZA.catO = cat('#e29a4c', '#c4762e', '#fff2dc'); ZA.catG = cat('#8c94a8', '#6a7288', '#f2f4f8'); ZA.catB = cat('#4a4658', '#36324a', '#e8c860');
  ZA.hen = [0, 0, 0, 1, 2, 1].map(t => sp(14, 13, r => { r(3, 5, 7, 5, '#f6efe0'); r(2, 3, 2, 4, '#f6efe0'); r(4, 6, 4, 2, '#dccfb4'); const y = t * 2; r(9, 2 + y, 3, 5 - (t > 1 ? 1 : 0), '#f6efe0'); r(9, 1 + y, 2, 1, '#d8483c'); r(12, 4 + y, 1, 1, '#e8a43c'); r(11, 3 + y, 1, 1, '#2a2430'); r(5, 10, 1, 2, '#e8a43c'); r(8, 10, 1, 2, '#e8a43c'); }));
  const duck = (h, b) => [0, 1].map(t => sp(17, 13, r => { r(3, 6 + t, 9, 4, b); r(2, 5 + t, 2, 2, b); r(5, 6 + t, 5, 2, '#c8b69a'); r(10, 2 + t, 4, 5, h); r(14, 4 + t, 2, 1, '#e8a43c'); r(12, 3 + t, 1, 1, '#2a2430'); r(10, 7 + t, 3, 1, '#f6f2e6'); r(1, 11, 14, 1, 'rgba(210,232,255,.8)'); }, 1)); ZA.duckM = duck('#2f8a5c', '#b8a68c'); ZA.duckF = duck('#a8845c', '#a8845c');
  ZA.sheep = [0, 0, 0, 1].map(t => sp(24, 19, r => { r(4, 4, 14, 9, '#f4f0e6'); r(5, 3, 12, 11, '#f4f0e6'); for (const [x, y] of [[6, 5], [10, 4], [14, 6], [8, 9], [13, 10], [5, 11]]) r(x, y, 2, 1, '#d2cab8'); r(16, 5 + t * 3, 5, 6, '#5a5060'); r(15, 4 + t * 3, 2, 2, '#f4f0e6'); r(19, 7 + t * 3, 1, 1, '#f4f0e6'); r(6, 14, 2, 3, '#5a5060'); r(14, 14, 2, 3, '#5a5060'); }));
  ZA.crab = [0, 1].map(t => sp(17, 11, r => { r(5, 4, 7, 4, '#e2604a'); r(6, 4, 5, 1, '#f48a6e'); r(6, 2, 1, 2, '#e2604a'); r(10, 2, 1, 2, '#e2604a'); r(2, 2 + t, 3, 3, '#e2604a'); r(12, 3 - t, 3, 3, '#e2604a'); r(4, 8, 1, 1, '#b8442f'); r(7, 8, 1, 1, '#b8442f'); r(11, 8, 1, 1, '#b8442f'); }));
  ZA.gull = [0, 0, 0, 1].map(t => sp(15, 13, r => { r(3, 5, 7, 4, '#f6f8fa'); r(2, 5, 5, 2, '#98a4b4'); r(1, 6, 2, 1, '#3a4050'); r(9, 2 + t, 3, 4, '#f6f8fa'); r(12, 4 + t, 2, 1, '#e8a43c'); r(11, 3 + t, 1, 1, '#2a2430'); r(5, 9, 1, 2, '#e8a43c'); r(8, 9, 1, 2, '#e8a43c'); }));
  ZA.dogS = [0, 1].map(t => sp(26, 14, r => { r(4, 6, 14, 6, '#c89a64'); r(4, 6 - 0, 14, 1 + t, '#dcb480'); r(16, 5, 7, 6, '#c89a64'); r(16, 4, 3, 4, '#94683c'); r(21, 9, 2, 1, '#2a2430'); r(19, 7, 2, 1, '#5a4030'); r(2, 9, 3, 2, '#c89a64'); r(6, 11, 5, 1, '#f2e2c4'); }));
  ZA.snowman = sp(24, 34, r => { r(5, 20, 14, 11, '#f8fbff'); r(4, 22, 16, 8, '#f8fbff'); r(7, 12, 10, 9, '#f8fbff'); r(8, 6, 8, 7, '#f8fbff'); r(15, 13, 2, 8, '#ccdcf0'); r(17, 22, 3, 8, '#ccdcf0'); r(9, 9, 1, 1, '#2a2430'); r(13, 9, 1, 1, '#2a2430'); r(11, 10, 4, 1, '#ee8a3c'); r(7, 13, 10, 2, '#d8483c'); r(15, 15, 2, 4, '#d8483c'); r(7, 5, 10, 1, '#4a4658'); r(9, 1, 6, 4, '#4a4658'); r(9, 4, 6, 1, '#d8483c'); r(11, 17, 1, 1, '#2a2430'); r(11, 23, 1, 1, '#2a2430'); r(11, 26, 1, 1, '#2a2430'); r(2, 14, 5, 1, '#7a5640'); r(17, 15, 5, 1, '#7a5640'); });
  ZA.sled = sp(28, 13, r => { r(3, 4, 21, 2, '#c4814a'); r(3, 7, 21, 1, '#a8683a'); r(6, 6, 1, 4, '#8a5a3c'); r(19, 6, 1, 4, '#8a5a3c'); r(3, 10, 21, 1, '#c84a40'); r(23, 5, 2, 5, '#c84a40'); });
  ZA.logs = sp(30, 20, r => { const L = (x, y) => { r(x, y, 7, 6, '#c89a68'); r(x + 1, y - 1, 5, 8, '#c89a68'); r(x + 2, y + 1, 3, 3, '#a4744a'); r(x + 3, y + 2, 1, 1, '#7a5236'); }; L(2, 11); L(11, 11); L(20, 11); L(6, 4); L(15, 4); });
  ZA.fire = [0, 1, 2, 3].map(t => sp(22, 24, r => { r(3, 18, 16, 3, '#8a5a3c'); r(5, 16, 12, 2, '#6a4430'); [[2, 19], [6, 21], [12, 21], [18, 19]].forEach(q => r(q[0], q[1], 3, 2, '#9aa0ac')); const h = [11, 13, 10, 12][t], o = [0, 1, 0, -1][t]; r(6, 18 - h * .6 | 0, 10, h * .6 | 0, '#ee6a2c'); r(8 + o, 18 - h, 6, h, '#f49a38'); r(9 - o, 18 - (h * .6 | 0), 4, h * .6 | 0, '#ffe07a'); r(10 + o * 2, 3 + t % 2, 2, 2, '#f49a38'); }));
  const tent = (a, b) => sp(44, 32, (r, g) => { g.fillStyle = a; g.beginPath(); g.moveTo(22, 2); g.lineTo(42, 29); g.lineTo(2, 29); g.fill(); for (let y = 3; y < 29; y++) { const w = (y - 2) * .74; r(22, y, Math.max(1, w), 1, b); } r(19, 14, 7, 15, '#3a3040'); r(20, 12, 5, 3, '#3a3040'); r(18, 16, 1, 13, '#f2e6c8'); r(1, 28, 3, 1, '#c8b890'); r(40, 28, 3, 1, '#c8b890'); }); ZA.tentG = tent('#7ab47a', '#5c945f'); ZA.tentO = tent('#eea04e', '#cf7f36'); ZA.tentB = tent('#6fa0d6', '#5080b8');
  ZA.wash = [0, 1].map(t => sp(50, 28, r => { r(2, 3, 2, 23, '#a87a50'); r(46, 3, 2, 23, '#a87a50'); r(4, 5, 42, 1, '#e8e2d0'); r(7, 6, 8, 9, '#f6f4ee'); r(5 + t, 6, 3, 3, '#f6f4ee'); r(14 + t, 6, 3, 3, '#f6f4ee'); r(19, 6, 7, 11, '#6fa0d6'); r(22, 10, 1, 7, '#4a78ac'); r(29 + t, 6, 9, 7, '#ee8a7a'); r(29 + t, 9, 9, 1, '#f8c0b0'); r(40, 6, 3, 6, '#f2d070'); r(40 + t, 11, 4, 2, '#f2d070'); }));
  ZA.blanket = sp(34, 20, r => { r(2, 5, 30, 12, '#e86a5a'); for (let x = 4; x < 32; x += 6) r(x, 5, 2, 12, '#f8d8c8'); r(2, 8, 30, 1, '#f8d8c8'); r(2, 13, 30, 1, '#f8d8c8'); r(20, 3, 9, 7, '#b8844e'); r(20, 3, 9, 1, '#dcae74'); r(8, 9, 5, 3, '#fbfaf4'); r(9, 9, 2, 1, '#e8b84a'); }, 1);
  ZA.scope = sp(20, 28, r => { r(8, 14, 2, 12, '#7a5640'); r(5, 18, 1, 8, '#7a5640'); r(6, 15, 1, 4, '#7a5640'); r(13, 18, 1, 8, '#7a5640'); r(12, 15, 1, 4, '#7a5640'); r(3, 11, 5, 4, '#d8b04c'); r(7, 8, 5, 4, '#f4f4f0'); r(11, 5, 5, 4, '#f4f4f0'); r(15, 3, 3, 5, '#4a78ac'); r(2, 13, 2, 2, '#4a4658'); });
  ZA.barrow = sp(34, 22, r => { r(6, 9, 20, 6, '#b87a4a'); r(6, 9, 20, 1, '#dc9e68'); r(26, 11, 6, 1, '#94603a'); r(8, 15, 6, 5, '#5a5060'); r(10, 17, 2, 1, '#c8ccd8'); r(23, 15, 1, 5, '#94603a'); [['#ee6a7a', 7], ['#f8d860', 11], ['#f4f4fa', 15], ['#c880e0', 19], ['#ee9a4a', 22]].forEach(q => { r(q[1], 4, 3, 3, q[0]); r(q[1], 7, 3, 2, '#5aa860'); }); });
  ZA.chess = sp(34, 22, r => { r(9, 8, 16, 8, '#d8c49c'); for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) r(9 + i * 2, 9 + j * 2, 2, 2, '#7a5640'); r(15, 16, 4, 4, '#9aa0ac'); r(1, 13, 6, 2, '#9aa0ac'); r(3, 15, 2, 5, '#787e8c'); r(27, 13, 6, 2, '#9aa0ac'); r(29, 15, 2, 5, '#787e8c'); r(11, 5, 2, 3, '#fbfaf4'); r(16, 6, 1, 2, '#fbfaf4'); r(21, 5, 2, 3, '#3a3444'); });
  ZA.wreck = [0, 0, 0, 1].map(t => sp(34, 20, r => { r(9, 8, 15, 8, '#5a6072'); r(9, 8, 15, 2, '#7c8498'); r(13, 11, 6, 3, t ? '#ff5a6a' : '#4a2230'); r(3, 6, 6, 1, '#9aa0ac'); r(6, 7, 1, 3, '#787e8c'); r(24, 13, 6, 1, '#9aa0ac'); r(26, 14, 1, 3, '#787e8c'); r(28, 5, 4, 1, '#9aa0ac'); r(20, 15, 5, 2, '#3a3e4c'); r(11, 5, 1, 3, '#e8b84a'); if (t) { r(12, 3, 1, 1, '#ffe07a'); r(10, 2, 1, 1, '#ffe07a'); } }));
  ZA.garden = sp(50, 26, r => { r(1, 4, 48, 20, '#8a5c40'); [8, 14, 20].forEach(y => r(1, y, 48, 1, '#6c4430')); for (let x = 5; x < 46; x += 8) { r(x, 5, 5, 3, '#74b85c'); r(x + 1, 5, 3, 1, '#a4dc84'); r(x + 1, 11, 3, 3, '#e88a3c'); r(x + 1, 10, 3, 1, '#5aa050'); r(x, 17, 5, 3, '#b06ac0'); r(x + 1, 16, 3, 1, '#74b85c'); } }, 1);
  const bed = (cols) => sp(44, 16, r => { r(3, 6, 38, 7, '#5c9e62'); r(6, 4, 32, 10, '#5c9e62'); r(5, 11, 34, 2, '#45804f'); let s = 7; for (let i = 0; i < 17; i++) { s = (s * 37 + 11) % 97; const x = 4 + (i * 2.2 | 0), y = 4 + s % 7; r(x, y, 2, 2, cols[i % cols.length]); r(x, y, 1, 1, '#fff6e8'); } }, 1); ZA.bedW = bed(['#ee6a7a', '#f8d860', '#f49a4a']); ZA.bedC = bed(['#8a9af0', '#c088e8', '#f4f4fa']); ZA.bedP = bed(['#f49ac0', '#f4f4fa', '#ee6a9a']);
  ZA.gears = sp(40, 28, (r, g) => { const G = (x, y, R, k, k2) => { g.fillStyle = k; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; r(Math.round(x + Math.cos(a) * R) - 1, Math.round(y + Math.sin(a) * R) - 1, 3, 3, k); } g.fillStyle = k2; g.beginPath(); g.arc(x, y, R * .55, 0, 7); g.fill(); r(x - 1, y - 1, 3, 3, '#3a3040'); }; G(12, 15, 9, '#c4925a', '#94683c'); G(29, 18, 7, '#9aa4b4', '#6c7688'); G(24, 8, 5, '#d8b04c', '#a8802c'); });
  ZA.neon = ['#4ae0f0', '#f060c0', '#f8e060'].map((k, t) => sp(34, 44, r => { r(15, 24, 4, 18, '#4a4e66'); r(15, 24, 1, 18, '#787e9a'); r(2, 2, 30, 23, '#1c1c34'); r(4, 4, 26, 1, k); r(4, 22, 26, 1, k); r(4, 4, 1, 19, k); r(29, 4, 1, 19, k); const m = [[10, 9], [16, 7], [22, 9]]; m.forEach((q, i) => r(q[0], q[1], 3, 9, (i + t) % 3 ? '#5a5e84' : k)); r(9, 19, 16, 1, k); }));
  ZA.windsock = [0, 1, 2, 1].map(t => sp(34, 40, r => { r(4, 4, 2, 34, '#c8ccd8'); r(3, 2, 4, 3, '#d8483c'); for (let i = 0; i < 5; i++) r(7 + i * 5, 5 + (i * t * .8 | 0), 5, 8 - i, i % 2 ? '#fbfaf4' : '#ee7a3c'); }));
  ZA.icefish = sp(32, 24, r => { r(3, 16, 13, 6, '#4f8fe0'); r(4, 17, 11, 4, '#263f86'); r(20, 13, 9, 3, '#c4814a'); r(21, 16, 1, 5, '#94603a'); r(27, 16, 1, 5, '#94603a'); r(18, 5, 1, 9, '#7a5640'); r(9, 4, 10, 1, '#7a5640'); r(9, 5, 1, 12, '#e8e8f0'); r(29, 17, 3, 4, '#d8483c'); }, 1);
  ZA.swing = [0, 1].map(t => sp(40, 34, r => { r(3, 4, 2, 28, '#b87a4a'); r(35, 4, 2, 28, '#b87a4a'); r(3, 3, 34, 3, '#dc9e68'); const o = t * 2; r(12 + o, 6, 1, 18, '#e8e2d0'); r(18 + o, 6, 1, 18, '#e8e2d0'); r(11 + o, 24, 9, 2, '#d8483c'); r(24 - o, 6, 1, 18, '#e8e2d0'); r(30 - o, 6, 1, 18, '#e8e2d0'); r(23 - o, 24, 9, 2, '#4a78ac'); }));
  ZA.bunting = sp(66, 34, r => { r(2, 4, 2, 28, '#a87a50'); r(62, 4, 2, 28, '#a87a50'); const K = ['#ee6a5a', '#f8d860', '#5aa8d8', '#7ac070', '#c088e8']; for (let i = 0; i < 9; i++) { const x = 5 + i * 6.4 | 0, y = 5 + Math.sin((i + .5) / 9 * Math.PI) * 6 | 0; r(x, y, 6, 1, '#e8e2d0'); r(x + 1, y + 1, 4, 2, K[i % 5]); r(x + 2, y + 3, 2, 2, K[i % 5]); } });
  ZA.birdbath = [0, 1].map(t => sp(22, 24, r => { r(9, 12, 4, 9, '#b8bcc8'); r(6, 20, 10, 2, '#9aa0ac'); r(3, 9, 16, 3, '#d2d6e0'); r(5, 9, 12, 1, '#7ab8ee'); r(8 + t * 2, 4 + t, 4, 4, '#6a8ad0'); r(11 + t * 2, 5 + t, 2, 1, '#e8a43c'); r(7 + t * 2, 6 + t, 2, 1, '#4a68ac'); }));
  ZA.toolkit = sp(32, 20, r => { r(3, 9, 16, 9, '#d8483c'); r(3, 12, 16, 1, '#94302c'); r(8, 6, 6, 1, '#4a4658'); r(8, 7, 1, 2, '#4a4658'); r(13, 7, 1, 2, '#4a4658'); r(21, 8, 9, 10, '#3f8a68'); r(23, 11, 5, 3, '#a8e8c0'); r(28, 4, 1, 4, '#c8ccd8'); });
  ZA.servers = [0, 1].map(t => sp(38, 34, r => { [2, 20].forEach((x, i) => { r(x, 4, 16, 28, '#3a4058'); r(x, 4, 16, 1, '#646c8c'); for (let y = 7; y < 29; y += 5) { r(x + 2, y, 12, 3, '#5a6282'); r(x + 3, y + 1, 1, 1, (y + i + t) % 2 ? '#5ae0a0' : '#f0b648'); r(x + 5, y + 1, 1, 1, '#2a2e44'); } }); }));

  // [prop, x, y, solid half-width, solid height, options]: x is the middle, y the ground line
  const f = (n, x, y, w, h, o) => [n, x, y, w, h].concat(o ? [o] : []);
  const cat_ = (k, x, y) => f('Z.cat' + k, x, y, 6, 4, { fs: 420 }), hens = L => L.map((p, i) => f('Z.hen', p[0], p[1], 5, 3, { fs: 260 + i * 60 })), ducks = L => L.map((p, i) => f(i % 2 ? 'Z.duckF' : 'Z.duckM', p[0], p[1], 5, 3, { fs: 700 + i * 130 })), sheep = L => L.map((p, i) => f('Z.sheep', p[0], p[1], 9, 5, { fs: 620 + i * 170 })), gulls = L => L.map((p, i) => f('Z.gull', p[0], p[1], 5, 3, { fs: 520 + i * 140 }));
  const crab = (x, y) => f('Z.crab', x, y, 6, 3, { fs: 340 }), camp = (x, y, t) => [f('Z.tent' + t, x, y, 18, 8), f('Z.fire', x + 40, y + 8, 7, 5, { fs: 150 }), f('Z.logs', x - 36, y + 4, 12, 6)], wreck = (x, y) => f('Z.wreck', x, y, 13, 6, { fs: 480 });
  const SCENES = {
    route1: [...ducks([[150, 92], [184, 82]]), f('Z.blanket', 130, 178, 0, 0), cat_('O', 566, 256), f('Z.bedW', 254, 92, 0, 0)],
    route2: [...ducks([[410, 312], [436, 304]]), f('Z.scope', 520, 128, 5, 4), f('Z.logs', 344, 240, 12, 6), wreck(130, 232)],
    millbrook: [...hens([[386, 176], [410, 184], [540, 178]]), ...ducks([[700, 108], [742, 96], [810, 112]]), ...sheep([[724, 372], [776, 366], [752, 398]]), f('Z.wash', 214, 540, 22, 4, { fs: 640 }), cat_('G', 306, 250), f('Z.bunting', 480, 390, 0, 0)],
    brightwater: [...ducks([[212, 116], [290, 150], [420, 88], [936, 640]]), f('Z.scope', 520, 190, 5, 4), f('Z.chess', 1010, 540, 14, 6), f('Z.barrow', 880, 556, 14, 5), f('Z.swing', 800, 160, 17, 5, { fs: 700 }), cat_('B', 230, 392), f('Z.dogS', 1020, 690, 10, 4, { fs: 900 })],
    route3: [crab(250, 288), crab(560, 296), ...gulls([[106, 268], [690, 300], [640, 252]]), f('Z.blanket', 160, 292, 0, 0)],
    saltmere: [...gulls([[320, 500], [700, 512], [860, 516], [590, 170]]), crab(150, 520), crab(230, 470), cat_('O', 354, 412), f('Z.wash', 660, 188, 22, 4, { fs: 640 }), f('Z.garden', 420, 188, 24, 14), f('Z.bedC', 460, 300, 0, 0), cat_('B', 456, 412)],
    route4: [f('Z.toolkit', 470, 128, 13, 5), f('Z.logs', 230, 258, 12, 6), wreck(320, 250)],
    copperline: [f('Z.dogS', 172, 380, 10, 4, { fs: 900 }), f('Z.garden', 170, 280, 24, 14), f('Z.wash', 1040, 270, 22, 4, { fs: 640 }), f('Z.bedW', 940, 230, 0, 0), f('Z.swing', 1000, 236, 17, 5, { fs: 700 }), cat_('G', 660, 520), f('Z.toolkit', 900, 300, 13, 5), f('Z.gears', 420, 330, 16, 7)],
    route5: [...hens([[430, 286], [456, 294], [474, 280]]), ...sheep([[626, 160], [676, 152]]), f('Z.barrow', 372, 260, 14, 5)],
    fernwick: [...ducks([[90, 520], [140, 556], [760, 130], [840, 118]]), ...hens([[300, 572], [332, 586]]), ...sheep([[640, 366], [700, 358]]), f('Z.garden', 170, 336, 24, 14), cat_('O', 238, 246)],
    route6: [...camp(330, 118, 'G'), wreck(660, 160)],
    scholarsReach: [f('Z.chess', 840, 602, 14, 6), f('Z.scope', 1120, 100, 5, 4), f('Z.blanket', 720, 268, 0, 0), f('Z.birdbath', 940, 250, 7, 5, { fs: 800 }), f('Z.bedC', 620, 258, 0, 0), f('Z.bedP', 1010, 262, 0, 0), cat_('B', 418, 636), f('Z.bunting', 840, 420, 0, 0), f('Z.bedW', 160, 390, 0, 0), f('Z.swing', 110, 330, 17, 5, { fs: 700 })],
    route7: [...sheep([[690, 90], [740, 116], [800, 80]]), f('Z.logs', 420, 200, 12, 6), wreck(620, 150), f('Z.blanket', 120, 230, 0, 0)],
    crossway: [f('Z.garden', 160, 378, 24, 14), f('Z.wash', 330, 372, 22, 4, { fs: 640 }), f('Z.barrow', 250, 390, 14, 5), cat_('O', 214, 620), f('Z.swing', 850, 372, 17, 5, { fs: 700 }), f('Z.blanket', 930, 380, 0, 0), f('Z.birdbath', 780, 380, 7, 5, { fs: 800 }), f('Z.bedW', 1010, 370, 0, 0), f('T.picnic', 200, 510, 13, 6), f('Z.dogS', 252, 520, 10, 4, { fs: 900 }), f('Z.chess', 392, 510, 14, 6), f('Z.bedC', 960, 510, 0, 0), f('T.cart', 830, 500, 14, 6), f('Z.bushflower', 440, 540, 0, 0), f('Z.toolkit', 474, 292, 13, 5), f('T.crates', 1080, 500, 11, 6)],
    route8: [...ducks([[270, 100], [420, 106], [690, 102]]), ...sheep([[120, 60], [170, 74], [610, 56], [850, 66]]), f('Z.garden', 640, 270, 24, 14), f('Z.barrow', 560, 262, 14, 5), wreck(540, 60)],
    route9: [crab(150, 290), crab(640, 302), ...gulls([[250, 292], [470, 236], [720, 292]]), ...camp(620, 124, 'O')],
    lumenBay: [...gulls([[90, 540], [420, 540], [600, 540], [930, 540]]), f('Z.netrack', 120, 380, 18, 6), f('Z.surf', 190, 384, 11, 5), f('Z.blanket', 260, 388, 0, 0), cat_('G', 352, 396), f('Z.bedP', 450, 372, 0, 0), f('Z.birdbath', 510, 380, 7, 5, { fs: 800 }), f('Z.swing', 850, 384, 17, 5, { fs: 700 }), f('Z.bedW', 930, 374, 0, 0), f('Z.chess', 1010, 388, 14, 6), f('Z.scope', 1110, 384, 5, 4), f('Z.lobster', 240, 540, 10, 5), f('Z.coil', 560, 536, 0, 0), f('Z.barrow', 320, 500, 14, 5), cat_('O', 790, 516), f('Z.hedgeblock', 60, 500, 14, 6)],
    route10: [...camp(200, 200, 'B'), f('Z.scope', 300, 170, 5, 4), wreck(200, 700), f('Z.logs', 316, 588, 12, 6)],
    hollowPines: [...ducks([[680, 482], [726, 496]]), f('Z.garden', 130, 180, 24, 14), f('Z.wash', 230, 176, 22, 4, { fs: 640 }), ...hens([[590, 170], [620, 184], [570, 190]]), cat_('B', 196, 360), ...camp(120, 470, 'G'), f('Z.swing', 480, 180, 17, 5, { fs: 700 }), f('Z.logs', 780, 206, 12, 6)],
    mintford: [...ducks([[238, 330], [242, 610]]), f('Z.garden', 340, 520, 24, 14), f('Z.birdbath', 440, 384, 7, 5, { fs: 800 }), f('Z.chess', 890, 384, 14, 6), f('Z.scope', 1130, 380, 5, 4), f('Z.wash', 110, 378, 22, 4, { fs: 640 }), cat_('G', 160, 386), f('Z.swing', 880, 520, 17, 5, { fs: 700 }), f('T.picnic', 1040, 510, 13, 6), f('Z.dogS', 1000, 516, 10, 4, { fs: 900 }), f('Z.barrow', 560, 540, 14, 5), f('Z.bedW', 720, 542, 0, 0), f('Z.waystone', 170, 520, 6, 5)],
    route11: [...ducks([[330, 90], [460, 70], [600, 96]]), ...sheep([[420, 330], [480, 344], [860, 330]]), wreck(760, 226), f('Z.toolkit', 470, 196, 13, 5), f('Z.tentO', 700, 330, 18, 8), f('Z.fire', 742, 340, 7, 5, { fs: 150 })],
    beaconridge: [f('Z.servers', 460, 370, 17, 8, { fs: 420 }), f('Z.toolkit', 420, 376, 13, 5), f('Z.garden', 130, 376, 24, 14), f('Z.barrow', 200, 384, 14, 5), f('Z.birdbath', 270, 380, 7, 5, { fs: 800 }), f('Z.bedW', 330, 372, 0, 0), f('Z.swing', 760, 380, 17, 5, { fs: 700 }), f('Z.blanket', 830, 386, 0, 0), f('Z.bedP', 900, 372, 0, 0), f('Z.gears', 1060, 392, 16, 7), f('Z.pipes', 1080, 370, 32, 6), f('Z.solarfield', 1090, 170, 30, 10), f('Z.solarfield', 1090, 226, 30, 10), cat_('O', 372, 580), f('Z.dogS', 290, 520, 10, 4, { fs: 900 }), f('Z.chess', 740, 520, 14, 6), f('Z.bedC', 780, 552, 0, 0), f('Z.barrels', 820, 540, 13, 6)],
    route12: [f('Z.snowman', 400, 120, 8, 6), f('Z.icefish', 740, 510, 14, 6), f('Z.icefish', 800, 540, 14, 6), f('Z.tentO', 640, 440, 18, 8), f('Z.fire', 690, 452, 7, 5, { fs: 150 }), f('Z.sled', 600, 452, 11, 4), f('Z.logs', 290, 420, 12, 6), wreck(380, 250)],
    frostgate: [f('Z.snowman', 330, 380, 8, 6), f('Z.sled', 380, 392, 11, 4), f('Z.logs', 160, 540, 12, 6), f('Z.fire', 800, 380, 7, 5, { fs: 150 }), f('S.bench', 760, 384, 11, 4), f('S.bench', 840, 384, 11, 4), f('Z.snowman', 930, 390, 8, 6), f('Z.minecart', 300, 210, 12, 6), f('Z.logs', 480, 540, 12, 6), f('Z.dogS', 324, 546, 10, 4, { fs: 900 }), f('Z.sled', 740, 540, 11, 4), f('Z.rockpile', 60, 190, 17, 8), f('Z.tentB', 1080, 210, 18, 8), f('Z.barrels', 1030, 226, 13, 6), cat_('G', 440, 390), f('Z.icefish', 160, 390, 14, 6), f('Z.waystone', 1040, 394, 6, 5)],
    gearworks: [f('Z.gears', 130, 380, 16, 7), f('Z.toolkit', 190, 390, 13, 5), f('Z.pipes', 320, 372, 32, 6), f('Z.gears', 480, 384, 16, 7), f('Z.minecart', 540, 376, 12, 6), cat_('O', 420, 392), f('Z.chess', 830, 384, 14, 6), f('Z.bedW', 890, 376, 0, 0), f('Z.gears', 1220, 384, 16, 7), f('Z.barrels', 1180, 390, 13, 6), f('Z.wash', 100, 540, 22, 4, { fs: 640 }), f('Z.barrow', 330, 540, 14, 5), f('Z.servers', 560, 540, 17, 8, { fs: 420 }), f('Z.dogS', 900, 560, 10, 4, { fs: 900 }), f('Z.gears', 1130, 560, 16, 7), f('Z.rockpile', 60, 560, 17, 8), f('Z.minecart', 860, 540, 12, 6), f('Z.truck', 700, 730, 30, 8), f('Z.stack', 560, 726, 13, 6)],
    route13: [...sheep([[220, 170], [250, 190], [760, 160], [650, 190]]), f('Z.windsock', 470, 150, 4, 4, { fs: 260 }), f('Z.blanket', 330, 190, 0, 0), wreck(80, 160), f('Z.toolkit', 390, 170, 13, 5)],
    skyreach: [f('Z.windsock', 90, 160, 4, 4, { fs: 260 }), f('Z.windsock', 1330, 170, 4, 4, { fs: 260 }), f('Z.solarfield', 650, 130, 30, 10), f('Z.solarfield', 730, 130, 30, 10), f('Z.solarfield', 650, 186, 30, 10), f('Z.solarfield', 730, 186, 30, 10), f('Z.scope', 560, 170, 5, 4), f('Z.bedC', 160, 390, 0, 0), f('Z.birdbath', 230, 398, 7, 5, { fs: 800 }), f('Z.bedP', 300, 390, 0, 0), f('Z.chess', 440, 396, 14, 6), f('Z.bedW', 520, 390, 0, 0), f('Z.bedP', 880, 390, 0, 0), f('Z.swing', 980, 398, 17, 5, { fs: 700 }), f('Z.bedC', 1080, 390, 0, 0), f('Z.cafetable', 1200, 398, 15, 7), f('Z.cafetable', 1250, 398, 15, 7), f('Z.garden', 480, 540, 24, 14), f('Z.barrow', 540, 550, 14, 5), cat_('B', 250, 600), f('Z.dogS', 860, 520, 10, 4, { fs: 900 }), f('Z.servers', 1080, 540, 17, 8, { fs: 420 }), f('Z.blanket', 880, 560, 0, 0), f('Z.statue', 1300, 560, 10, 6), f('Z.hedgeblock', 1260, 560, 14, 6)],
    route14: [f('Z.scope', 560, 104, 5, 4), ...ducks([[770, 180], [758, 330]]), ...camp(260, 168, 'O'), wreck(420, 216), ...sheep([[560, 60], [640, 80]])],
    voltmoor: [...ducks([[760, 90], [860, 74], [980, 100]]), f('Z.garden', 140, 380, 24, 14), f('Z.wash', 230, 376, 22, 4, { fs: 640 }), ...hens([[196, 390], [280, 392]]), f('Z.toolkit', 360, 384, 13, 5), f('Z.gears', 420, 384, 16, 7), f('Z.swing', 780, 384, 17, 5, { fs: 700 }), f('Z.bedW', 850, 380, 0, 0), f('Z.birdbath', 920, 384, 7, 5, { fs: 800 }), f('Z.servers', 1040, 380, 17, 8, { fs: 420 }), f('T.picnic', 200, 520, 13, 6), f('Z.dogS', 150, 526, 10, 4, { fs: 900 }), f('Z.bedP', 270, 516, 0, 0), f('Z.chess', 380, 526, 14, 6), ...sheep([[760, 510], [810, 528], [870, 508], [930, 530]]), f('Z.railfence', 720, 548, 15, 3), f('Z.railfence', 760, 548, 15, 3), f('Z.railfence', 800, 548, 15, 3), f('Z.railfence', 1000, 548, 15, 3), cat_('G', 660, 294), f('Z.logs', 1090, 380, 12, 6)],
    route15: [...ducks([[200, 80], [330, 100], [700, 350], [150, 350]]), wreck(500, 130), wreck(330, 330), f('Z.logs', 770, 160, 12, 6), f('Z.tentG', 700, 130, 18, 8), f('Z.fire', 742, 142, 7, 5, { fs: 150 })],
    miragecity: [f('Z.neon', 160, 390, 13, 5, { fs: 380 }), f('Z.neon', 440, 390, 13, 5, { fs: 460 }), f('Z.neon', 960, 390, 13, 5, { fs: 420 }), f('Z.neon', 1180, 390, 13, 5, { fs: 340 }), f('Z.neon', 380, 540, 13, 5, { fs: 500 }), f('Z.neon', 840, 540, 13, 5, { fs: 360 }), f('S.vend', 300, 392, 8, 5), f('S.vend', 322, 392, 8, 5), f('Z.cafetable', 220, 392, 15, 7), f('Z.cafetable', 360, 392, 15, 7), f('Z.servers', 1090, 392, 17, 8, { fs: 300 }), f('Z.car2', 480, 560, 18, 7), f('Z.car3', 530, 560, 18, 7), f('Z.chess', 1050, 392, 14, 6), cat_('B', 330, 604), cat_('B', 700, 396), f('Z.toolkit', 1010, 560, 13, 5), f('S.vend', 780, 540, 8, 5), f('Z.car4', 1300, 560, 18, 7), f('T.kiosk', 120, 540, 20, 8)]
  };
  Object.keys(SCENES).forEach(id => { const d = MAPDEF[id]; if (!d) { PO.missed.push('life ' + id); return; } d.props = (d.props || []).concat(SCENES[id]); d.propAvoid = 1; delete MAPS[id]; });
  // woods that stood in straight columns: closer planting on a crooked grid, like every other wood
  ['voltmoor', 'miragecity', 'skyreach', 'route15'].forEach(id => { const d = MAPDEF[id]; d.forests = (d.forests || []).map(q => Array.isArray(q) ? q : Object.assign({}, q, { gx: Math.min(q.gx || 17, 21), gy: Math.min(q.gy || 10, 13) })); delete MAPS[id]; });
  { const q = MAPDEF.voltmoor.forests[2]; if (q && q.r && q.r[1] === 580) q.r = [60, 646, 600, 684]; } // the wood covered the south lane
  // campfires, neon and server racks give light in the evening
  const bm1 = buildMap; buildMap = function (def) { const sc = bm1.apply(this, arguments), G = []; sc.objs.forEach(o => { if (o.fa && o.fa === ZA.fire) G.push(o); }); if (G.length) { const l = lampsOf(sc).slice(); G.forEach(o => l.push([o.x + o.img.width / 2, o.y + 12])); sc._lamps = l; } return sc; };
  PO.life = Object.keys(SCENES).length;
});

/* ---- pb_volume.js ---- */
/* Polish pack 11 (file pb_: must load after pa_): volume. Everything on the maps is seen like the houses are: from the front and a little above. So a thing shows its TOP
 * (light), its front, a darker right side, and throws a shadow to the right. lift() raises a front-only picture into a solid; tents, benches, tables and beds are redrawn. */
(window.NS_PACKS = window.NS_PACKS || []).push(function polishVolume() {
  const INK = [38, 32, 48], SHADE = 'rgba(20,50,50,.3)', bag = { S, Z: ZA, N: NA, T, B };
  const get = n => { const a = n.split('.'); return bag[a[0]] && bag[a[0]][a[1]]; }, was = new Map(), names = Object.create(null);
  for (const b in bag) for (const k in bag[b]) names[b + '.' + k] = bag[b][k];
  const set = (n, v) => { const a = n.split('.'); bag[a[0]][a[1]] = v; };
  const hexA = (d, i) => [d[i], d[i + 1], d[i + 2]], up = (c, k) => c.map(v => Math.round(k >= 0 ? v + (255 - v) * k : v * (1 + k)));
  const dark = c => c[0] + c[1] + c[2] < 150;
  /* o: d depth, x0/x1 columns, y1 lowest top edge that still counts, k light of the top, side width of the shaded side, sh [x, w] shadow under the thing, legs [[x, w, from, to]] back legs */
  const lift = (im, o) => {
    const d = o.d, P = 5, W = im.width + P * 2, H = im.height + d, c = cv(W, H), g = c.getContext('2d'); g.drawImage(im, P, d);
    const id = g.getImageData(0, 0, W, H), p = id.data, A = (x, y) => p[(y * W + x) * 4 + 3], base = im.height + d;
    for (let i = 0; i < p.length; i += 4) if (p[i + 3] < 200 && p[i] + p[i + 1] + p[i + 2] < 240 && (i / 4 / W | 0) > H * .55) p[i + 3] = 0;   // the old flat shade
    let bot = 0, lx = W, rx = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (A(x, y) > 200) { bot = Math.max(bot, y); lx = Math.min(lx, x); rx = Math.max(rx, x); }
    const src = p.slice(), q = (x, y, k) => { const i = (y * W + x) * 4; p[i] = k[0]; p[i + 1] = k[1]; p[i + 2] = k[2]; p[i + 3] = 255; };
    const x0 = (o.x0 == null ? 0 : o.x0) + P, x1 = (o.x1 == null ? im.width - 1 : o.x1) + P, y1 = (o.y1 == null ? 1e3 : o.y1) + d, S0 = (x, y) => src[(y * W + x) * 4 + 3] > 200;
    const edge = []; for (let x = x0; x <= x1; x++) { let y = 0; while (y < H && !S0(x, y)) y++; edge[x] = y < H && y <= y1 ? y : -1; }
    for (let x = x0; x <= x1; x++) { const e = edge[x]; if (e < 0) continue; let y = e; while (y < e + 3 && dark(hexA(src, (y * W + x) * 4))) y++; let col = hexA(src, (y * W + x) * 4); if (o.top) col = o.top; if (dark(col) && !o.top) col = up(col, .12);
      const L = edge[x - 1] == null || edge[x - 1] < 0 || edge[x - 1] > e + 1, R = edge[x + 1] == null || edge[x + 1] < 0 || edge[x + 1] > e + 1;
      for (let j = 1; j <= d; j++) { const yy = e - j; if (yy < 0 || S0(x, yy)) break; q(x, yy, j === d || L || R ? INK : up(col, (o.k == null ? .34 : o.k) + (j === d - 1 ? -.12 : 0) + (o.rib && (x - x0) % o.rib === 0 ? -.2 : 0))); }
      if (d && !L && !R && y > e) for (let yy = e; yy < y; yy++) q(x, yy, up(col, .62));   // the lit front lip in place of the ink line
    }
    if (o.side !== 0) { const s = o.side || 2; for (let y = 0; y < H; y++) { if (o.sy && (y < o.sy[0] + d || y > o.sy[1] + d)) continue; let x = Math.min(x1, W - 1); while (x > x0 && !S0(x, y)) x--; for (let n = 0; n <= s; n++) { const i = (y * W + x - n) * 4; if (S0(x - n, y) && !dark(hexA(p, i))) { p[i] *= .74; p[i + 1] *= .74; p[i + 2] *= .8; } } } }
    g.putImageData(id, 0, 0); g.globalCompositeOperation = 'destination-over';
    for (const l of o.legs || []) { g.fillStyle = '#26203a'; g.fillRect(l[0] + P, l[2], l[1], l[3] - l[2] + d); }
    const sx = o.sh ? o.sh[0] + P : lx + 2, sw = o.sh ? o.sh[1] : rx - lx + 1, sh = Math.max(3, Math.min(6, (d >> 1) + 2)); g.fillStyle = SHADE; g.fillRect(sx, bot - sh + 2, sw + 2, sh); g.fillRect(sx + 2, bot - sh - 0, sw + 2, sh);
    g.globalCompositeOperation = 'source-over'; return c; };
  const L = (n, o) => { const v = get(n); if (!v) return (window.NS_POLISH.missed || []).push('volume ' + n); set(n, Array.isArray(v) ? v.map(i => lift(i, o)) : lift(v, o)); };
  // boxes and cabinets
  L('S.vend', { d: 6 }); L('S.bin', { d: 3 }); L('S.cable', { d: 4 }); L('Z.pump', { d: 5 }); L('Z.servers', { d: 7, k: .22 }); L('Z.hives', { d: 4 }); L('Z.booth', { d: 8, y1: 8 }); L('Z.toolkit', { d: 4 });
  ['Z.cont1', 'Z.cont2', 'Z.cont3', 'Z.cont4'].forEach(n => L(n, { d: 11, side: 3, rib: 6 })); L('N.crates', { d: 6 }); L('Z.stack', { d: 6 }); L('Z.barrels', { d: 5 }); L('N.bale', { d: 5 }); L('Z.lobster', { d: 4 });
  L('Z.conveyor', { d: 6 }); L('Z.pillar', { d: 3 }); L('Z.gateClosed', { d: 0, side: 1 }); L('S.gate', { d: 3, side: 1 }); L('Z.pipes', { d: 3 });
  // roofs
  L('S.bus', { d: 10, y1: 3 }); L('Z.truckstop', { d: 14, x1: 90, rib: 8 }); ['Z.skBr40', 'Z.skBr66', 'Z.skBr62', 'Z.skBr228'].forEach(n => get(n) && L(n, { d: 6, side: 0, sh: [0, 0] })); L('N.kiosk', { d: 4, x0: 14, x1: 32, y1: 4 }); L('Z.beachkiosk', { d: 4, y1: 4 });
  // boards on legs
  L('Z.mcScreen', { d: 8, side: 3, sy: [0, 42], legs: [[19, 3, 42, 56], [56, 3, 42, 56]], top: [104, 100, 132], k: .2 }); L('Z.t3Bill', { d: 7, side: 3, sy: [0, 32], legs: [[17, 2, 32, 41], [53, 2, 32, 41]], k: .3 }); L('Z.neon', { d: 5, sy: [0, 25], top: [92, 92, 120], k: .2 });
  L('Z.noticeboard', { d: 5, sy: [0, 20], legs: [[9, 2, 20, 24], [32, 2, 20, 24]] }); L('Z.pylon', { d: 4, sy: [0, 24] }); L('N.signpost', { d: 3, side: 1 }); L('S.sign', { d: 3, side: 1 }); L('N.wsign', { d: 3, side: 1 }); L('S.cam', { d: 3, side: 1 }); L('S.mail', { d: 4, side: 1 }); L('Z.mailbox2', { d: 4, side: 1 }); L('Z.lifebuoy', { d: 3, side: 1 });
  L('N.roadblock', { d: 0 }); L('Z.crossing', { d: 3 }); L('Z.signal', { d: 3 }); L('S.lamp', { d: 0, side: 1 }); L('Z.lampc', { d: 0, side: 0 });
  // frames and racks
  L('Z.swing', { d: 5, side: 0, legs: [[5, 2, 5, 19], [32, 2, 5, 19]] }); L('Z.netrack', { d: 5, side: 1 }); L('Z.fishrack', { d: 4, side: 0 }); L('Z.surf', { d: 4, side: 1 }); L('Z.gantry', { d: 7, side: 1, legs: [[9, 4, 8, 44], [55, 4, 8, 44]] }); L('Z.derrick', { d: 5, side: 1 }); L('Z.jib', { d: 4 }); L('S.fence', { d: 2, side: 0 }); if (get('Z.railfence')) L('Z.railfence', { d: 2, side: 0 });
  // things on wheels
  ['Z.car1', 'Z.car2', 'Z.car3', 'Z.car4'].forEach(n => L(n, { d: 7, side: 2 })); L('Z.truck', { d: 7, x1: 16, y1: 9 }); L('Z.tractor', { d: 5 }); L('N.cart', { d: 0 }); L('Z.barrow', { d: 0 }); L('Z.minecart', { d: 0 }); L('Z.train', { d: 6, x0: 54, k: .28 });

  // ---- drawn again by hand
  const sp = (w, h, fn, sh) => { const c = cv(w, h), g = c.getContext('2d'), r = (x, y, a, b, k) => { g.fillStyle = k; g.fillRect(x, y, a, b); }; fn(r, g); const id = g.getImageData(0, 0, w, h), d = id.data, s = d.slice();
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (s[i + 3]) continue; if ([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].some(p => p[0] >= 0 && p[1] >= 0 && p[0] < w && p[1] < h && s[(p[1] * w + p[0]) * 4 + 3] > 200)) { d[i] = INK[0]; d[i + 1] = INK[1]; d[i + 2] = INK[2]; d[i + 3] = 255; } }
    g.putImageData(id, 0, 0); g.globalCompositeOperation = 'destination-over'; g.fillStyle = SHADE; for (const q of sh || []) g.fillRect(...q); g.globalCompositeOperation = 'source-over'; return c; };
  // a ridge tent: a lit and a shaded slope running back from the front, an open flap, ropes and pegs
  const tent = (l, m, n, k) => sp(56, 46, (r, g) => { const f = x => Math.round(16 + Math.abs(x - 27.5) * 22 / 20), D = 12;
    for (let x = 8; x < 48; x++) { const y = f(x), left = x < 28; r(x, y - D, 1, D, left ? l : n); r(x, y - D, 1, 1, left ? '#fff4dc' : m); if ((x - 8) % 9 === 4) r(x, y - D + 1, 1, D - 1, left ? m : k); r(x, y - 1, 1, 1, left ? m : k); r(x, y, 1, 39 - y, left ? m : n); r(x, y, 1, 2, left ? l : m); }
    r(27, 5, 2, 12, '#fff4dc'); for (let y = 22; y < 39; y++) { const w = Math.round((y - 20) * .42); r(28 - w, y, w * 2, 1, '#2c2438'); r(28 - w - 2, y, 2, 1, l); r(28 + w, y, 2, 1, k); if (y > 33) r(28 - w + 1, y, w * 2 - 2, 1, '#4a3c50'); } r(8, 38, 40, 1, k);
    [[6, 39], [5, 40], [49, 39], [50, 40], [27, 41]].forEach(q => r(q[0], q[1], 1, 1, '#e8dcc0')); r(3, 41, 2, 2, '#8a6a4a'); r(51, 41, 2, 2, '#8a6a4a'); }, [[8, 38, 46, 5], [44, 30, 9, 9]]);
  ZA.tentG = tent('#a0d49a', '#7ab47a', '#548a5a', '#3f6e48'); ZA.tentO = tent('#ffc47c', '#eea04e', '#c47630', '#9c5a22'); ZA.tentB = tent('#a4c8f0', '#6fa0d6', '#4a78b0', '#365c8c');
  // benches: a back, a deep seat, arm rests, four legs
  const bench = (a, b, c, iron) => sp(34, 26, r => { r(5, 2, 24, 2, a); r(5, 4, 24, 2, b); r(5, 6, 24, 1, c); r(5, 7, 24, 2, b); r(5, 9, 24, 1, c); r(8, 10, 2, 1, iron); r(24, 10, 2, 1, iron);
    r(4, 11, 26, 2, a); r(4, 13, 26, 1, c); r(4, 14, 26, 2, a); r(4, 16, 26, 1, b); r(4, 17, 26, 2, c); r(2, 8, 2, 2, '#aab0c4'); r(2, 10, 2, 8, iron); r(30, 8, 2, 2, '#aab0c4'); r(30, 10, 2, 8, iron); r(5, 19, 2, 4, iron); r(27, 19, 2, 4, iron); r(9, 19, 1, 2, '#3a3448'); r(24, 19, 1, 2, '#3a3448'); }, [[4, 20, 29, 4], [8, 18, 26, 3]]);
  S.bench = bench('#ecc48c', '#c9945c', '#94683c', '#6a6a80'); ZA.benchpark = bench('#c89060', '#a06c40', '#6e4628', '#4e5470');
  NA.picnic = sp(42, 34, r => { r(7, 3, 28, 3, '#e0b47c'); r(7, 6, 28, 1, '#94683c'); r(3, 9, 36, 9, '#ecc48c'); for (const y of [11, 14, 16]) r(3, y, 36, 1, '#c9945c'); r(3, 18, 36, 2, '#94683c'); r(9, 20, 3, 7, '#7a5232'); r(30, 20, 3, 7, '#7a5232'); r(5, 23, 32, 3, '#e0b47c'); r(5, 26, 32, 2, '#94683c'); r(8, 28, 2, 3, '#7a5232'); r(32, 28, 2, 3, '#7a5232');
    r(16, 7, 9, 3, '#f08a7a'); r(16, 10, 9, 4, '#d84a4a'); r(16, 11, 9, 1, '#fff0e0'); r(28, 10, 4, 2, '#fbfaf4'); r(9, 11, 3, 2, '#9ad8f4'); }, [[7, 28, 33, 4]]);
  const box = (w, st, front, base, soil, cols, ph) => sp(w, 24, r => { r(2, 8, w - 4, 8, st); r(2, 8, w - 4, 1, '#fffaf0'); r(5, 10, w - 10, 5, soil); r(5, 10, w - 10, 1, '#4c3424'); r(2, 16, w - 4, ph, front); r(2, 16, w - 4, 1, st); r(2, 15 + ph, w - 4, 1, base); r(w - 4, 16, 2, ph, base);
    for (let i = 0; i < (w - 12) / 2.6; i++) { const x = 6 + Math.round(i * 2.6), y = [3, 7, 5, 8, 4, 6][i % 6], k = cols[i % cols.length]; r(x, y + 2, 1, 13 - y, '#3f8a52'); r(x + 1, y + 4, 1, 1, '#74b85c'); r(x - 1, y, 3, 2, k); r(x, y - 1, 1, 1, k); r(x, y, 1, 1, '#fff6d8'); } }, [[5, 14 + ph, w - 4, 4]]);
  const mixC = ['#f0625a', '#ffd84a', '#ffffff', '#f29ad0', '#7aa8ff']; ZA.planter = box(34, '#e4ddcd', '#c8c0b0', '#9c9482', '#7a5230', mixC, 5); NA.flowerbed = box(36, '#dcae74', '#b07e48', '#7e5630', '#6c4630', mixC, 3);
  { const o = ZA.garden, c = cv(54, 34), g = c.getContext('2d'); g.fillStyle = SHADE; g.fillRect(4, 27, 50, 5); g.fillStyle = '#26203a'; g.fillRect(0, 1, 52, 30); g.drawImage(o, 1, 4, 48, 20, 2, 5, 48, 20); const r = (x, y, a, b, k) => { g.fillStyle = k; g.fillRect(x, y, a, b); }; r(1, 2, 50, 2, '#ecc48c'); r(1, 4, 2, 21, '#dcae74'); r(49, 4, 2, 21, '#b07e48'); r(3, 4, 46, 1, '#4c3424'); r(1, 25, 50, 1, '#ecc48c'); r(1, 26, 50, 4, '#b07e48'); r(1, 28, 50, 1, '#94683c'); r(1, 26, 2, 4, '#dcae74'); r(49, 26, 2, 4, '#7e5630'); ZA.garden = c; }
  ZA.solarfield = sp(70, 48, r => { for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { const x = 3 + i * 22, y = 3 + j * 22; r(x, y, 19, 12, '#2a4a8a'); r(x, y, 19, 2, '#6e9ae0'); r(x, y + 2, 19, 2, '#4a78c8'); r(x, y + 4, 19, 3, '#345aa4'); for (const k of [4, 9, 14]) r(x + k, y, 1, 12, '#8ab0ea'); r(x, y + 6, 19, 1, '#8ab0ea'); r(x + 1, y + 1, 3, 1, '#eaf4ff'); r(x, y + 12, 19, 2, '#d4dae8'); r(x, y + 14, 19, 1, '#8a92a8'); r(x + 3, y + 15, 2, 4, '#6a6e84'); r(x + 14, y + 15, 2, 4, '#6a6e84'); } }, [[5, 18, 64, 5], [5, 40, 64, 5]]);
  // maps that are already built keep standing (the player may be in one, with people in it): only their pictures change
  for (const n in names) { const o = names[n], v = get(n); if (o && v && o !== v) (Array.isArray(o) ? o : [o]).forEach((im, i) => was.set(im, [Array.isArray(v) ? v[i] : v, Array.isArray(v) ? v : null])); }
  const swap = sc => { for (const o of sc.objs || []) { const w = was.get(o.img); if (!w) continue; o.x -= Math.round((w[0].width - o.img.width) / 2); o.y -= w[0].height - o.img.height; o.img = w[0]; if (o.fa && w[1]) o.fa = w[1]; }
    for (const b of sc.bridges || []) { const w = b.img && was.get(b.img); if (!w) continue; b.x -= Math.round((w[0].width - b.img.width) / 2); b.y -= w[0].height - b.img.height; b.img = w[0]; } return sc; };
  for (const id in MAPS) swap(MAPS[id]);
  // a map is laid out with the old sizes, so no tree, bush or person moves because a bench got a back; then the pictures change
  const now = {}, before = {}; for (const n in names) if (get(n) !== names[n]) { now[n] = get(n); before[n] = names[n]; }
  const bm = buildMap; buildMap = function () { for (const n in before) set(n, before[n]); try { return swap(bm.apply(this, arguments)); } finally { for (const n in now) set(n, now[n]); } };
});

/* ---- pc_rig3d.js ---- */
/* Polish pack: the Rig Workshop in 3D. GENERATED by expansions/rig3d/build.py from tier2 kit.js + kit2.js, rig3d/part.js and the classic bench's own texts. Do not edit here. */
(window.NS_PACKS = window.NS_PACKS || []).push(function polishRig3d() { const PO = window.NS_POLISH; if (PO) PO.still = () => !st.motion; });
(function () {
  'use strict';
  var P = 'rig3d-', NAME = 'rigworkshop';
/* ====== KIT (kit.js): shared shell for every Tier 2 mini-game. Do not edit per game; extend in kit2.js or in your part. ======
   gen.py wraps  [header: var P='xx-', NAME='id']  +  kit.js + kit2.js + your part  in one IIFE per game.
   - Every class name written as "$name" (in h(), btn(), CSS strings) becomes P+"name", so games never clash.
   - start(opts): `if (staleCheck()) return;` first, then `var sh = Shell(opts, cfg)`.
   - Shell cfg: {title, lives:n (hearts in the top bar), hint:fn()->text (Bit button), closable, onExit, nested, startText}
   - sh.R (later/every/cancel/on/loop: every timer and listener goes through it, so teardown is total)
   - sh.say(text) Bit bubble, sh.shake(el), sh.flash(el,bad), sh.intro(title,lines,onStart), sh.finish(win,info), sh.destroy()
   - sh.pill(cls) stat chip, sh.hearts.set(n), sh.key({Enter:fn,...}) keyboard map, sh.debug(obj) -> window.__<NAME>Debug
   - end card: sh.finish(win,{stars,correct,wrong,best,line,why,extra:[lines]}) -> onEnd({win,correct,wrong,stars,bestStreak}) once.
   - Keep opts working with ONLY {network, malware, level, onEnd}. */
var FONT = "'VT323','Pixelify Sans',ui-monospace,Menlo,Consolas,monospace";
var isOpen = false, openOv = null, curShell = null;
function cx(s) { return String(s).replace(/\$/g, P); }
function h(tag, cls, text, parent) {
  var e = document.createElement(tag);
  if (cls) e.className = cx(cls);
  if (text != null) e.textContent = text;
  if (parent) parent.appendChild(e);
  return e;
}
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function shuffle(a) {
  a = a.slice();
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function reduced() {
  try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
}
/* safe audio: never throws, works without NSAudio */
function sfx(name) { try { if (window.NSAudio && NSAudio.sfx) NSAudio.sfx(name); } catch (e) { /* ignore */ } }
function jingle(name) { try { if (window.NSAudio && NSAudio.jingle) NSAudio.jingle(name); } catch (e) { /* ignore */ } }
function btn(text, cls, parent, fn) {
  var b = h('button', '$btn ' + (cls || ''), text, parent);
  b.type = 'button';
  if (fn) b.addEventListener('click', function (e) { sfx('tap'); fn(e); });
  return b;
}
function bitFace(parent) { return h('span', '$bface', null, parent); }
/* creature sprite: NSMal animated canvas, else the sprite canvas from opts.malware, else a blank frame. Returns an element. */
function spriteEl(mal, cls, px) {
  mal = mal || {};
  try {
    if (window.NSMal && NSMal.has(mal.kind)) {
      var cv = NSMal.make(mal.kind, px || 64, cls);
      if (cv) return cv;
    }
    if (mal.sprite && mal.sprite.width) {
      var c2 = document.createElement('canvas');
      c2.width = mal.sprite.width; c2.height = mal.sprite.height; c2.className = cx(cls || '');
      c2.getContext('2d').drawImage(mal.sprite, 0, 0);
      return c2;
    }
  } catch (e) { /* fall through */ }
  var b = document.createElement('div');
  b.className = cx((cls || '') + ' $blank');
  return b;
}

var KIT_CSS = [
  '.$ov{position:fixed;left:0;top:0;right:0;bottom:0;z-index:1000;background:#0c1030;color:#eef0fa;font-family:' + FONT + ';font-size:16px;line-height:1.2;display:flex;flex-direction:column;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none;-webkit-tap-highlight-color:transparent;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);box-sizing:border-box}',
  '.$ov *{box-sizing:border-box;font-family:inherit}',
  '.$sc,.$sc *{touch-action:pan-y}',
  '.$sc{overflow-y:auto;overflow-x:hidden}',
  '.$top{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:3px 10px;background:#20243a;border-bottom:2px solid #343a5c;min-height:42px}',
  '.$ttl{flex:0 1 auto;min-width:0;display:flex;flex-direction:column;line-height:1}',
  '.$tname{font-size:19px;color:#22d3ee;white-space:nowrap}',
  '.$tnet{font-size:13px;line-height:1.1;margin-top:2px;color:#a9b0d0;white-space:normal;max-width:min(46vw,280px)}',
  '.$stat{flex:1 1 auto;min-width:0;display:flex;align-items:center;justify-content:flex-end;gap:10px;font-size:16px;overflow:hidden}',
  '.$pill{font-size:16px;color:#a9b0d0;white-space:nowrap}.$pill b{color:#eef0fa;font-weight:normal}',
  '.$pill.$bad,.$pill.$bad b{color:#ff4a5a}',
  '.$hearts{display:flex;gap:4px;align-items:center}',
  '.$hrt{width:16px;height:15px;background:#ff4a5a;clip-path:polygon(50% 100%,0 40%,0 15%,20% 0,50% 22%,80% 0,100% 15%,100% 40%)}',
  '.$hrt.$lost{background:#343a5c}',
  '.$hrt.$pulse{animation:$popk .45s}',
  '.$main{flex:1 1 auto;min-height:0;position:relative;display:flex}',
  '.$btn{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:5px 12px;border-radius:6px;border:2px solid #343a5c;background:#343a5c;color:#eef0fa;font-family:inherit;font-size:17px;line-height:1.1;text-align:center;cursor:pointer;margin:0;touch-action:manipulation}',
  '.$btn:active{filter:brightness(1.3)}',
  '.$btn:focus-visible{outline:2px solid #22d3ee;outline-offset:1px}',
  '.$btn[disabled]{opacity:.45;cursor:default}',
  '.$go{background:#ffd60a;border-color:#ffd60a;color:#23263a}',
  '.$cy{background:#0e4f5c;border-color:#22d3ee}',
  '.$dng{background:#5a1f2c;border-color:#ff4a5a}',
  '.$grn{background:#174a30;border-color:#3fbf7a}',
  '.$mini{min-height:32px;padding:2px 8px;font-size:15px}',
  '.$bitb{flex:0 0 auto;min-height:36px;padding:2px 10px 2px 6px;gap:6px;border-color:#22d3ee;background:#0e2f46}',
  '.$bface{position:relative;display:inline-block;width:20px;height:20px;background:#22d3ee;border-radius:3px}',
  '.$bface:before,.$bface:after{content:"";position:absolute;top:6px;width:4px;height:6px;background:#0c1030}',
  '.$bface:before{left:4px}.$bface:after{right:4px}',
  '.$bub{position:absolute;right:8px;top:48px;z-index:9;max-width:min(380px,72%);background:#fbfbf4;border:2px solid #35508f;border-radius:6px;padding:6px 10px;color:#23263a;font-size:16px;display:none;touch-action:manipulation}',
  '.$bub.$on{display:block;animation:$popk .35s}',
  '.$bub b{color:#0e7490;font-weight:normal}',
  '.$card{background:#fbfbf4;border:2px solid #35508f;border-radius:6px;color:#23263a;padding:8px 10px}',
  '.$pan{background:#20243a;border:2px solid #343a5c;border-radius:6px}',
  '.$bar{height:12px;border-radius:6px;background:#0c1030;border:2px solid #343a5c;overflow:hidden;position:relative}',
  '.$bar>i{display:block;height:100%;background:#3fbf7a;transition:width .25s}',
  '.$cover{position:absolute;left:0;top:0;right:0;bottom:0;z-index:7;background:#0c1030;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:10px;text-align:center;overflow-y:auto;touch-action:pan-y}',
  '.$cover *{touch-action:pan-y}',
  '.$icard{background:#fbfbf4;border:2px solid #35508f;color:#23263a;border-radius:6px;padding:10px 16px;max-width:540px;width:100%;display:flex;flex-direction:column;gap:6px;text-align:left}',
  '.$icard .$ih{font-size:23px;color:#35508f}',
  '.$icard p{margin:0;font-size:17px}',
  '.$row{display:flex;align-items:center;gap:10px;justify-content:center}',
  '.$sprs{width:48px;height:48px;image-rendering:pixelated;flex:0 0 auto;border:2px solid #343a5c;border-radius:6px;background:#0c1030}',
  '.$blank{display:block}',
  '.$endt{font-size:clamp(26px,7vw,46px);line-height:1}',
  '.$endt.$win{color:#3fbf7a}.$endt.$lose{color:#ff4a5a}',
  '.$q{font-size:18px}',
  '.$why{max-width:560px;font-size:16px;color:#a9b0d0}',
  '.$xtra{max-width:560px;font-size:16px;color:#c792ff}',
  '.$stars{display:flex;gap:10px}',
  '.$star{width:40px;height:40px;background:#343a5c;clip-path:polygon(50% 0,62% 36%,100% 38%,70% 60%,80% 100%,50% 76%,20% 100%,30% 60%,0 38%,38% 36%)}',
  '.$star.$got{background:#ffd60a;animation:$starq .5s both}',
  '.$shk{animation:$shk .4s}',
  '@keyframes $shk{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}',
  '@keyframes $popk{0%{transform:scale(.9);opacity:.3}60%{transform:scale(1.05)}100%{transform:scale(1);opacity:1}}',
  '@keyframes $starq{0%{transform:scale(0) rotate(-40deg);opacity:0}70%{transform:scale(1.3) rotate(8deg);opacity:1}100%{transform:scale(1) rotate(0);opacity:1}}',
  '@keyframes $blink{0%,100%{opacity:1}50%{opacity:.3}}',
  '@keyframes $flash{0%{box-shadow:0 0 0 0 rgba(63,191,122,0)}35%{box-shadow:0 0 14px 4px rgba(63,191,122,.9)}100%{box-shadow:0 0 0 0 rgba(63,191,122,0)}}',
  '@keyframes $flashr{0%{box-shadow:0 0 0 0 rgba(255,74,90,0)}35%{box-shadow:0 0 14px 4px rgba(255,74,90,.9)}100%{box-shadow:0 0 0 0 rgba(255,74,90,0)}}',
  '@media (prefers-reduced-motion:reduce){.$ov *{animation:none!important;transition:none!important}}',
  '@media (max-height:400px){.$top{min-height:38px;padding:2px 8px}.$cover{gap:6px;padding:6px}.$icard{padding:8px 12px;gap:4px}.$icard p{font-size:16px}.$icard .$ih{font-size:20px}.$endt{font-size:30px}.$star{width:34px;height:34px}.$q{font-size:17px}.$why,.$xtra{font-size:15px}}',
  '@media (max-height:260px){.$top{min-height:34px}.$tnet{display:none}}'
].join('\n');

var partCss = '';
function injectCss(extra) {
  var id = P + 'style';
  var old = document.getElementById(id);
  if (old) return;
  var s = document.createElement('style');
  s.id = id;
  s.textContent = cx(KIT_CSS + '\n' + (extra || '') + '\n' + (partCss || ''));
  document.head.appendChild(s);
}

/* Resource registry: every timer, frame loop and listener goes through here so teardown is total. */
function Reg() {
  var dead = false, T = [], I = [], L = [], loops = [], raf = 0, last = 0;
  function tick(ts) {
    if (dead) return;
    raf = requestAnimationFrame(tick);
    var dt = last ? Math.min(0.1, (ts - last) / 1000) : 0.016;
    last = ts;
    for (var i = 0; i < loops.length; i++) loops[i](dt, ts);
  }
  return {
    later: function (fn, ms) { var id = setTimeout(function () { if (!dead) fn(); }, ms); T.push(id); return id; },
    every: function (fn, ms) { var id = setInterval(function () { if (!dead) fn(); }, ms); I.push(id); return id; },
    cancel: function (id) { clearTimeout(id); clearInterval(id); },
    on: function (t, ev, fn, o) { t.addEventListener(ev, fn, o); L.push([t, ev, fn, o]); },
    loop: function (fn) { loops.push(fn); if (!raf) raf = requestAnimationFrame(tick); },
    clear: function () {
      dead = true;
      T.forEach(clearTimeout); I.forEach(clearInterval);
      if (raf) cancelAnimationFrame(raf);
      L.forEach(function (x) { x[0].removeEventListener(x[1], x[2], x[3]); });
      T = []; I = []; L = []; loops = [];
    },
    get dead() { return dead; }
  };
}

/* Call first in start(): true = a live game is already open (do nothing). A previous overlay that was removed from the
   page without a normal close is cleaned up here so the game can start again. */
function staleCheck() {
  if (curShell && !curShell.destroyed) {
    if (curShell.ov && curShell.ov.parentNode) return true;
    curShell.destroy(true);
  }
  if (isOpen && openOv && openOv.parentNode) return true;
  isOpen = false; openOv = null; curShell = null;
  return false;
}

/* The common frame: overlay, top bar with Bit hint button, intro card, end screen, teardown. */
function Shell(opts, cfg) {
  var R = Reg();
  var mal = opts.malware || {};
  var S = { R: R, done: false, started: false, destroyed: false, hints: 0, onDestroy: [], bubT: 0, opts: opts, cfg: cfg, mal: mal };
  curShell = S;
  isOpen = true;
  var ov = S.ov = openOv = h('div', '$ov');
  ov.setAttribute('data-game', NAME);
  if (cfg.nested || opts.nested) ov.style.zIndex = '1001';
  var top = S.top = h('div', '$top', null, ov);
  var tt = h('div', '$ttl', null, top);
  h('span', '$tname', cfg.title, tt);
  h('span', '$tnet', opts.network || '', tt).title = opts.network || '';
  S.stat = h('div', '$stat', null, top);
  if (cfg.lives) {
    var hw = h('div', '$hearts', null, S.stat);
    hw.setAttribute('data-lives', String(cfg.lives));
    var hs = [];
    for (var hi = 0; hi < cfg.lives; hi++) hs.push(h('i', '$hrt', null, hw));
    S.hearts = {
      n: cfg.lives, max: cfg.lives,
      set: function (n) {
        var was = this.n;
        this.n = clamp(n, 0, this.max);
        hw.setAttribute('data-lives', String(this.n));
        hs.forEach(function (e, i) {
          e.className = cx('$hrt' + (i >= S.hearts.n ? ' $lost' : ''));
          if (i === S.hearts.n && S.hearts.n < was && !reduced()) { e.classList.add(P + 'pulse'); }
        });
      }
    };
  }
  S.pill = function (cls) { var e = h('span', '$pill ' + (cls || ''), null, S.stat); return e; };
  var bit = S.bitBtn = h('button', '$btn $bitb', null, top);
  bit.type = 'button';
  bit.setAttribute('data-act', 'hint');
  bitFace(bit);
  h('span', null, 'Hint', bit);
  if (cfg.closable || opts.embedded) {
    /* Exit: the game's own handler, or by default end the game as not solved (onEnd once, overlay removed) */
    S.exitBtn = btn('Exit', '', top, function () {
      if (cfg.onExit) return cfg.onExit();
      if (S.done || S.destroyed) return;
      S.done = true;
      S.destroy();
      if (typeof opts.onEnd === 'function') opts.onEnd({ win: false, exited: true, stars: 0 });
    });
    S.exitBtn.style.minHeight = '36px';
    S.exitBtn.setAttribute('data-act', 'exit');
  }
  S.main = h('div', '$main', null, ov);
  var bub = S.bub = h('div', '$bub', null, ov);
  S.say = function (text, ms) {
    bub.textContent = '';
    h('b', null, 'Bit: ', bub);
    bub.appendChild(document.createTextNode(text));
    bub.classList.add(P + 'on');
    R.cancel(S.bubT);
    S.bubT = R.later(function () { bub.classList.remove(P + 'on'); }, ms || 7000);
  };
  bub.addEventListener('click', function () { bub.classList.remove(P + 'on'); });
  bit.addEventListener('click', function () {
    if (!S.started || S.done) return;
    sfx('tap');
    S.hints++;
    S.say(cfg.hint ? cfg.hint() : 'Look closely at the clues.', 8000);
    if (S.onHint) S.onHint();
  });
  S.shake = function (el) {
    if (!el || reduced()) return;
    el.classList.remove(P + 'shk'); void el.offsetWidth; el.classList.add(P + 'shk');
    R.later(function () { el.classList.remove(P + 'shk'); }, 450);
  };
  S.flash = function (el, bad) {
    if (!el || reduced()) return;
    var c = P + (bad ? 'flashr' : 'flash');
    el.style.animation = 'none'; void el.offsetWidth; el.style.animation = c + ' .6s';
  };

  /* keep the overlay inside the visual viewport (on-screen keyboard) */
  var vv = window.visualViewport;
  function fit() {
    if (!vv) return;
    if (vv.scale && vv.scale > 1.02) return;
    ov.style.height = vv.height + 'px';
    ov.style.bottom = 'auto';
    ov.style.top = vv.offsetTop + 'px';
  }
  if (vv) { R.on(vv, 'resize', fit); R.on(vv, 'scroll', fit); fit(); }

  /* keyboard map: {Enter: fn, ArrowLeft: fn, '1': fn, ...}; fn(e) returns nothing. Ignored while typing in a field,
     before start and after the end (Enter / Space on the end card are handled by finish()). */
  S.keyMaps = [];
  S.key = function (map) { S.keyMaps.push(map); };
  R.on(window, 'keydown', function (e) {
    if (S.destroyed) return;
    var tg = e.target && e.target.tagName;
    var typing = tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT';
    if (S.done) {
      if ((e.key === 'Enter' || e.key === ' ') && S.backBtn && !typing && document.activeElement === document.body) { e.preventDefault(); S.backBtn.click(); }
      return;
    }
    if (!S.started) {
      if ((e.key === 'Enter' || e.key === ' ') && S.startBtn && !typing) { e.preventDefault(); S.startBtn.click(); }
      return;
    }
    if (typing && e.key !== 'Escape') return;
    for (var i = S.keyMaps.length - 1; i >= 0; i--) {
      var f = S.keyMaps[i][e.key];
      if (f) { e.preventDefault(); f(e); return; }
    }
    if (e.key === 'h' || e.key === 'H') { if (!typing) bit.click(); }
  });

  /* debug hook: window.__<NAME>Debug = obj (tests drive games through it); removed on destroy */
  S.debug = function (obj) {
    window['__' + NAME + 'Debug'] = obj;
    S.onDestroy.push(function () { if (window['__' + NAME + 'Debug'] === obj) window['__' + NAME + 'Debug'] = null; });
  };

  /* intro card */
  S.intro = function (title, lines, onStart) {
    var cover = S.cover = h('div', '$cover', null, S.main);
    cover.setAttribute('data-act', 'intro');
    var c = h('div', '$icard', null, cover);
    h('div', '$ih', title, c);
    lines.forEach(function (l) { h('p', null, l, c); });
    var b = btn(cfg.startText || 'Start', '$go', cover, function () {
      if (S.started || S.done) return;
      S.started = true;
      if (cover.parentNode) cover.parentNode.removeChild(cover);
      if (onStart) onStart();
    });
    b.style.minWidth = '180px';
    b.setAttribute('data-act', 'start');
    S.startBtn = b;
    return cover;
  };

  /* silent = true: no onEnd (used when a stale overlay is replaced) */
  S.destroy = function (silent) {
    if (S.destroyed) return;
    S.destroyed = true;
    R.clear();
    if (ov.parentNode) ov.parentNode.removeChild(ov);
    S.onDestroy.forEach(function (f) { try { f(); } catch (e) { /* ignore */ } });
    if (curShell === S) { curShell = null; isOpen = false; openOv = null; }
  };

  /* end screen. info: {stars, line, why, extra:[lines], correct, wrong, best, embedWin, embedLose} */
  S.finish = function (win, info) {
    if (S.done) return S.result;
    S.done = true;
    info = info || {};
    var stars = win ? clamp(info.stars | 0, 1, 3) : 0;
    var result = { win: !!win, correct: info.correct | 0, wrong: info.wrong | 0, stars: stars, bestStreak: info.best | 0 };
    S.result = result;
    var end = h('div', '$cover', null, ov);
    end.style.zIndex = '12';
    end.setAttribute('data-act', 'end');
    end.setAttribute('data-win', win ? '1' : '0');
    var closed = false;
    function back() {
      if (closed) return;
      closed = true;
      S.destroy();
      if (typeof opts.onEnd === 'function') opts.onEnd(result);
    }
    if (opts.embedded) {
      h('div', '$endt ' + (win ? '$win' : '$lose'), win ? (info.embedWin || 'SOLVED') : (info.embedLose || 'NOT SOLVED'), end);
      if (info.line) h('div', '$q', info.line, end);
      if (info.why) h('div', '$why', info.why, end);
      (info.extra || []).forEach(function (t) { h('div', '$xtra', t, end); });
      S.backBtn = btn(opts.backLabel || 'Back', '$go', end, back);
      S.backBtn.style.minWidth = '180px';
      S.backBtn.setAttribute('data-act', 'back');
      return result;
    }
    sfx(win ? 'malware_dissolve' : 'wrong');
    R.later(function () { jingle(win ? 'victory' : 'defeat'); }, win ? 450 : 0);
    h('div', '$endt ' + (win ? '$win' : '$lose'), win ? (/^rig(workshop|build)$/.test(NAME) ? 'RIG BUILT' : 'WELL DONE') : 'NOT FINISHED YET', end);
    var row = h('div', '$row', null, end);
    if (/^rig/.test(NAME)) row.style.display = 'none';
    var sp = spriteEl(mal, '$sprs', 64);
    row.appendChild(sp);
    if (sp.mal && win) sp.mal.die();
    h('div', '$q', mal.name || 'Malware', row);
    if (info.line) h('div', '$q', info.line, end);
    if (info.why) h('div', '$why', info.why, end);
    (info.extra || []).forEach(function (t) { h('div', '$xtra', t, end); });
    var sr = h('div', '$stars', null, end);
    sr.setAttribute('data-stars', String(stars));
    for (var n = 0; n < 3; n++) {
      var st = h('div', '$star' + (n < stars ? ' $got' : ''), null, sr);
      if (n < stars) st.style.animationDelay = (0.3 + n * 0.4) + 's';
    }
    h('div', '$q', 'Data shards earned: ' + stars, end);
    S.backBtn = btn('Back to town', '$go', end, back);
    S.backBtn.style.minWidth = '180px';
    S.backBtn.setAttribute('data-act', 'back');
    return result;
  };

  document.body.appendChild(ov);
  return S;
}
/* ---------- end of kit.js ---------- */

/* ====== KIT 2 (kit2.js): shared components built on kit.js ====== 
   Creature(parent, mal, {taunts, compact})  creature panel: sprite, name, mood face, speech bubble
   InfoBar(parent)                            bottom bar: ib.set(headline, '$good'|'$bad'|'$soft', body, {label, fn, act})
   Tabs(parent, [{id,label}], onChange)       tab row, buttons carry data-act="tab-<id>"
   Modal(sh, title, options, onPick, extra)   centred option list over sh.main with number keys and Esc
   Rng(seed)                                   small seeded random for repeatable generated content
   starsFrom(mistakes, hints, win)             default star rule: 0 mistakes and <=1 hint = 3, <=2 = 2, else 1
   fmtTime(sec)                                m:ss */
var KIT2_CSS = [
  '.$cr{min-height:0;min-width:0;background:#20243a;border:2px solid #343a5c;border-radius:6px;padding:6px;display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center;overflow:hidden}',
  '.$crh{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;gap:3px}',
  '.$crs{width:64px;height:64px;image-rendering:pixelated;flex:0 0 auto;border:2px solid #343a5c;border-radius:6px;background:#0c1030}',
  '.$crn{font-size:17px;max-width:100%;overflow-wrap:anywhere}',
  '.$mood{display:flex;align-items:center;gap:6px;font-size:15px;color:#a9b0d0}',
  '.$face{position:relative;width:26px;height:18px;flex:0 0 auto;background:#0c1030;border:2px solid #343a5c;border-radius:4px}',
  '.$face i{position:absolute;top:3px;width:4px;height:4px;background:#eef0fa}',
  '.$face i:nth-child(1){left:3px}.$face i:nth-child(2){right:3px}',
  '.$face b{position:absolute;left:5px;right:5px;bottom:2px;height:2px;background:#eef0fa}',
  '.$m-smug{border-color:#8a3fd0}.$m-smug .$face{border-color:#8a3fd0}',
  '.$m-smug .$face i{height:2px;top:5px;background:#c792ff}',
  '.$m-smug .$face b{height:5px;bottom:1px;background:none;border-bottom:2px solid #c792ff;border-radius:0 0 8px 8px}',
  '.$m-mad{border-color:#ff4a5a}.$m-mad .$face{border-color:#ff4a5a}',
  '.$m-mad .$face i{background:#ff4a5a;height:3px;width:5px}',
  '.$m-mad .$face i:nth-child(1){transform:rotate(28deg)}.$m-mad .$face i:nth-child(2){transform:rotate(-28deg)}',
  '.$m-mad .$face b{height:5px;bottom:1px;background:none;border-top:2px solid #ff4a5a;border-radius:8px 8px 0 0}',
  '.$m-smug .$crs{animation:$smugk 1.1s ease-in-out infinite}',
  '.$m-mad .$crs{animation:$madk .45s 2}',
  '.$crb{flex:1 1 auto;min-height:0;width:100%;overflow:auto;background:#0c1030;border:2px solid #343a5c;border-radius:6px;padding:4px 6px;font-size:16px;color:#c792ff;text-align:left;overflow-wrap:anywhere}',
  '.$crb.$bpop{animation:$popk .35s}',
  '.$info{flex:0 0 auto;display:flex;align-items:center;gap:8px;min-height:50px;background:#20243a;border:2px solid #343a5c;border-radius:6px;padding:5px 8px}',
  '.$itx{flex:1 1 auto;min-width:0;font-size:16px;overflow-wrap:anywhere}',
  '.$hd{display:block;font-size:18px}',
  '.$good{color:#3fbf7a}.$bad{color:#ff4a5a}.$soft{color:#a9b0d0}.$warn{color:#ffb040}',
  '.$info .$go{flex:0 0 auto;min-width:84px}',
  '.$tabs{flex:0 0 auto;display:flex;gap:6px}',
  '.$tab{min-height:34px;padding:2px 14px;font-size:17px;border-radius:6px 6px 0 0}',
  '.$tab.$sel{background:#ffd60a;border-color:#ffd60a;color:#23263a}',
  '.$modal{position:absolute;left:0;top:0;right:0;bottom:0;z-index:8;background:rgba(12,16,48,.86);display:flex;align-items:center;justify-content:center;padding:8px;touch-action:pan-y}',
  '.$mcard{width:min(520px,100%);max-height:100%;overflow-y:auto;background:#fbfbf4;border:2px solid #35508f;border-radius:6px;color:#23263a;padding:10px 12px;display:flex;flex-direction:column;gap:6px}',
  '.$mcard .$mh{font-size:21px;color:#35508f}',
  '.$mcard .$ms{font-size:16px;color:#4a5072}',
  '.$mopt{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;padding:4px 10px;text-align:left;justify-content:flex-start;background:#e4ecff;border-color:#35508f;color:#23263a;font-size:18px}',
  '.$mopt small{display:block;font-size:14px;color:#4a5072}',
  '.$mopt .$mk{flex:0 0 auto;min-width:22px;height:22px;border-radius:4px;background:#35508f;color:#fff;font-size:16px;display:flex;align-items:center;justify-content:center}',
  '.$mopt.$ok{background:#dcf4e6;border-color:#1f8a52}.$mopt.$no{background:#ffe0e4;border-color:#d63a4a}',
  '@keyframes $smugk{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(-5deg)}}',
  '@keyframes $madk{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}',
  '@media (max-height:400px){.$crs{width:48px;height:48px}.$info{min-height:44px;padding:4px 8px}.$tab{min-height:30px}.$mopt{min-height:40px}}'
].join('\n');
partCss += '\n' + KIT2_CSS;

var TAUNTS = {
  start: ['Let me see you try.', 'Your network is my playground.'],
  good: ['Argh! How did you see that?', 'Fine. Lucky guess.', 'Hmph. I will try harder.'],
  bad: ['Ha! You missed it.', 'Too easy. Thanks!', 'Delicious. More mistakes?'],
  hurt: ['Hey! That one was fine.', 'Seeing things now?'],
  win: ['No! My plan...'], lose: ['Mine. All mine.']
};

function Creature(parent, mal, o) {
  o = o || {};
  var T = o.taunts || TAUNTS;
  var C = { name: mal.name || 'Malware' };
  var el = C.el = h('div', '$cr', null, parent);
  var head = h('div', '$crh', null, el);
  C.sprite = spriteEl(mal, '$crs', o.px || 64);
  head.appendChild(C.sprite);
  h('div', '$crn', C.name, head);
  var mood = h('div', '$mood', null, head);
  var face = h('div', '$face', null, mood);
  h('i', null, null, face); h('i', null, null, face); h('b', null, null, face);
  var moodTx = h('span', null, 'watching', mood);
  var bub = C.bub = h('div', '$crb', null, el);
  C.mood = function (m, word) {
    if (m === 'mad' && C.sprite && C.sprite.mal) C.sprite.mal.hit();
    el.className = cx('$cr' + (m ? ' $m-' + m : ''));
    moodTx.textContent = word || (m === 'smug' ? 'smug' : m === 'mad' ? 'annoyed' : 'watching');
  };
  C.sayText = function (t) {
    bub.textContent = C.name + ': "' + t + '"';
    bub.classList.remove(P + 'bpop'); void bub.offsetWidth; bub.classList.add(P + 'bpop');
  };
  C.say = function (kind) { var a = T[kind] || TAUNTS[kind]; if (a) C.sayText(pick(a)); };
  C.say('start');
  return C;
}

function InfoBar(parent) {
  var el = h('div', '$info', null, parent);
  el.setAttribute('data-bar', 'info');
  return {
    el: el,
    set: function (headline, hcls, body, b) {
      el.textContent = '';
      var tx = h('div', '$itx', null, el);
      if (headline) h('span', '$hd ' + (hcls || ''), headline, tx);
      if (body) h('span', hcls === '$soft' ? '$soft' : null, body, tx);
      if (b) {
        var x = btn(b.label, '$go', el, b.fn);
        if (b.act) x.setAttribute('data-act', b.act);
        return x;
      }
      return null;
    }
  };
}

function Tabs(parent, tabs, onChange) {
  var row = h('div', '$tabs', null, parent), btns = {}, T = { cur: null, row: row };
  tabs.forEach(function (t) {
    var b = btn(t.label, '$tab', row, function () { T.set(t.id); });
    b.setAttribute('data-act', 'tab-' + t.id);
    btns[t.id] = b;
  });
  T.set = function (id) {
    T.cur = id;
    Object.keys(btns).forEach(function (k) { btns[k].className = cx('$btn $tab' + (k === id ? ' $sel' : '')); });
    if (onChange) onChange(id);
  };
  T.show = function (on) { row.style.display = on ? '' : 'none'; };
  return T;
}

/* options: [{text, sub, ok (optional, for styling after a pick), key}] ; onPick(index, option, card). Returns {close, el, mark}. */
function Modal(sh, title, options, onPick, extra) {
  var w = h('div', '$modal', null, sh.main);
  w.setAttribute('data-act', 'modal');
  var c = h('div', '$mcard $sc', null, w);
  h('div', '$mh', title, c);
  if (extra) h('div', '$ms', extra, c);
  var bs = [], map = {}, M = { el: w, btns: bs, closed: false };
  options.forEach(function (o, i) {
    var b = h('button', '$btn $mopt', null, c);
    b.type = 'button';
    h('span', '$mk', String(i + 1), b);
    var tx = h('span', null, null, b);
    tx.appendChild(document.createTextNode(o.text));
    if (o.sub) h('small', null, o.sub, tx);
    b.setAttribute('data-opt', String(i));
    b.addEventListener('click', function () { sfx('tap'); if (!M.closed && onPick) onPick(i, o, M); });
    bs.push(b);
    if (i < 9) map[String(i + 1)] = function () { if (!M.closed && onPick) onPick(i, o, M); };
  });
  map.Escape = function () { if (M.cancel) M.cancel(); };
  sh.key(map);
  M.mark = function (i, ok) { bs[i].classList.add(P + (ok ? 'ok' : 'no')); };
  M.close = function () {
    if (M.closed) return;
    M.closed = true;
    var ix = sh.keyMaps.indexOf(map); if (ix >= 0) sh.keyMaps.splice(ix, 1);
    if (w.parentNode) w.parentNode.removeChild(w);
  };
  return M;
}

/* seeded random: Rng(seed) -> function () in [0,1) */
function Rng(seed) {
  var s = (seed >>> 0) || 1;
  return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
function starsFrom(mistakes, hints, win) {
  if (!win) return 0;
  if (mistakes <= 0 && hints <= 1) return 3;
  if (mistakes <= 1 || (mistakes <= 2 && hints <= 1)) return 2;
  return 1;
}
function fmtTime(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
function lev(a, b) {
  var m = [], i, j;
  for (i = 0; i <= a.length; i++) m[i] = [i];
  for (j = 0; j <= b.length; j++) m[0][j] = j;
  for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++)
    m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return m[a.length][b.length];
}
/* ---------- end of kit2.js ---------- */

/* ====== Rig Workshop in 3D (chapter 32 and every rebuild). Same job, texts, focuses, hearts and result as the classic bench in tier4 (rigworkshop):
   0 focus  1 seat the board  2 screws  3 fit the focus part, battery wires, solder  4 cables  5 multimeter, hot air, new part, power  6 lid  7 OS by typing.
   The picture comes from rig3d.js (engine.js). If that cannot run, or the player asks for it, the classic bench opens instead. */
var RW_FOCUS = {
  defender: { name: 'Defender', team: 'blue team', color: '#2f7bd8', dark: '#1a4a8a', glow: '#8fd0ff', badge: 'D',
    part: 'Network monitor card', port: 'NET2', partWhy: 'The monitor card watches the network traffic, so it plugs into the second network port.',
    blurb: 'Watch your own network. Logs and alerts first.', app: 'Threat Hunt' },
  redteam: { name: 'Ethical hacker', team: 'red team', color: '#d8463a', dark: '#8a2a22', glow: '#ffb0a0', badge: 'R',
    part: 'Wi-Fi test adapter', port: 'USB-A', partWhy: 'A test adapter is a USB device, so it goes in the USB port.',
    blurb: 'Test only what you are allowed to. Scope first, tools second.', app: 'Scope Check' },
  forensics: { name: 'Forensics', team: 'investigator', color: '#2f9a5e', dark: '#1b5c38', glow: '#9ff0bf', badge: 'F',
    part: 'Write-blocker and evidence drive', port: 'SATA', partWhy: 'The evidence drive is a disk, so it goes on the disk port, through the write-blocker.',
    blurb: 'Keep the evidence exactly as you found it. Hash everything.', app: 'Timeline' },
  privacy: { name: 'Privacy and crypto', team: 'privacy', color: '#8656cc', dark: '#4e2f80', glow: '#d4b8ff', badge: 'P',
    part: 'Secure key chip', port: 'I2C', partWhy: 'The key chip talks on the small chip bus, I2C, next to the processor.',
    blurb: 'Protect what is stored. Encrypt it and keep the keys safe.', app: 'Codebreak' }
};
var RW_ORDER = ['defender', 'redteam', 'forensics', 'privacy'];
var RW_IMG_OK = 'b4e1f0c2a97d3e58c6f2a1d09e7b44c3d8a6f5e1029c7b3a4d6e8f1a2c5b7d90';
var RW_IMG_BAD = 'b4e1f0c2a97d3e58c6f2a1d09e7b44c3d8a6f5e1029c7b3a4d6e8f1a2c5b7d91';
var RW_RULE = 'THE RULE OF THE RIG: only test what you own, or what you have written permission to test. Keep the evidence, report what you find, and never use it to hurt anyone.';

partCss += '\n' + [
  '.$b3{position:absolute;left:0;top:0;width:100%;height:100%;display:block;image-rendering:pixelated;touch-action:none;outline:none}',
  '.$b3p{position:absolute;z-index:3;background:rgba(16,18,42,.93);border:0 solid #4c5ec4;display:flex;flex-direction:column;gap:6px;padding:8px 10px;min-height:0;touch-action:pan-y}',
  '.$b3h{flex:0 0 auto;display:flex;align-items:baseline;gap:8px}.$b3h b{font-weight:normal;font-size:23px;line-height:1.05;color:#eef0fa}.$b3h span{font-size:16px;color:#5ae0ff;white-space:nowrap}',
  '.$b3m{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;display:flex;flex-direction:column;gap:6px;touch-action:pan-y}.$b3m>*{flex:0 0 auto}',
  '.$b3s{font-size:17px;line-height:1.18;color:#dfe3fa}',
  '.$b3p .$info{border-width:2px 0 0;border-radius:0;background:none;padding:6px 0 0;min-height:0;max-height:52%;overflow-y:auto;flex-wrap:wrap;touch-action:pan-y}.$b3p .$info .$itx{flex:1 1 150px;font-size:16px}.$b3p .$info .$go{flex:1 1 120px;min-height:44px}',
  '.$b3r{display:flex;flex-wrap:wrap;gap:6px}.$b3r .$btn{flex:1 1 110px;min-height:44px}.$b3r .$sel{border-color:#ffe14a;background:#4a4320}',
  '.$b3f{display:grid;grid-template-columns:1fr;gap:6px}.$b3f .$btn{justify-content:flex-start;text-align:left;min-height:44px;border-width:2px;border-left-width:10px;background:#20243a;flex-direction:column;align-items:flex-start;gap:1px;font-size:18px}.$b3f small{font-size:15px;color:#c8cdf0;line-height:1.1}.$b3f .$sel{background:#343a5c}',
  '.$b3l{position:absolute;left:0;top:0;z-index:2;pointer-events:none;font-size:17px;line-height:1;padding:2px 6px;background:#12142e;border:2px solid #4c5ec4;color:#f4f2ff;white-space:nowrap;will-change:transform}.$b3l.$ok{border-color:#3fbf7a;color:#8fe3a2}.$b3l.$no{border-color:#ff4a5a;color:#ffb0b8}',
  '.$b3g{position:absolute;left:0;top:0;z-index:4;pointer-events:none;width:190px;height:22px;border:3px solid #f4f2ff;background:#3a4a8a;overflow:hidden}.$b3g i{position:absolute;top:0;bottom:0;background:#2f9c64}.$b3g u{position:absolute;top:0;bottom:0;right:0;background:#a83a3a}.$b3g b{position:absolute;left:0;top:0;bottom:0;border-right:5px solid #ffe14a}',
  '.$b3w{position:absolute;left:0;top:0;right:0;bottom:0;z-index:6;background:#141230;display:flex;align-items:center;justify-content:center;font-size:24px}',
  '.$b3q{font-size:15px;color:#a9b0d0}',
  '.$b3k{padding:4px 8px;gap:4px}.$b3k .$b3h,.$b3k .$b3q{display:none}.$b3k .$info{display:none!important}.$b3k .$info:has([data-act=next]){display:flex!important}.$b3k .$rwterm{min-height:34px!important}',
  '.$b3x>.$rwterm,.$b3x>.$rwin,.$b3x>.$b3q,.$b3z>.$rwin,.$b3z>.$b3q,.$b3z>.$rwgoal,.$b3y>.$b3q{display:none}'
].join('\n');
partCss += '\n' + [
  '.$rwterm{background:#06080f;border:2px solid #2e3a5c;border-radius:6px;padding:6px 8px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;color:#cfe8d0;min-height:150px;max-height:46vh;overflow-y:auto;white-space:pre-wrap;overflow-wrap:anywhere;touch-action:pan-y}',
  '.$rwterm .$e{color:#ff8a8a}.$rwterm .$g{color:#8fe3a2}.$rwterm .$c{color:#ffd60a}.$rwterm .$d{color:#8fa0c8}',
  '.$rwgoal{font-size:14px;color:#ffd60a}',
  '.$rwin{display:flex;gap:4px;align-items:center}',
  '.$rwin input{flex:1 1 auto;min-width:0;min-height:40px;background:#06080f;border:2px solid #22d3ee;border-radius:6px;color:#eef0fa;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:16px;padding:3px 7px}',
  '.$rwin .$btn{min-height:40px;padding:3px 9px;font-size:14px}',
  '.$rwcfg{display:flex;flex-direction:column;gap:3px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px}',
  '.$rwcfg .$btn{justify-content:flex-start;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;min-height:34px}',
  '.$rwhome{border:3px solid;border-radius:8px;padding:8px;display:flex;flex-direction:column;gap:4px;align-items:center;text-align:center}'
].join('\n');

function classic(opts) { var c = window.NSRigClassic; if (c && c.start) return c.start(opts); }
function has3d() { try { var c = document.createElement('canvas'), g = window.WebGL2RenderingContext && c.getContext('webgl2'); if (!g) return false; var x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return true; } catch (e) { return false; } }
function loadEngine(cb) {
  if (window.NSRig3D) return cb(true);
  var s = document.createElement('script'), done = false; s.src = (window.NS_RIG3D_SRC || 'rig3d.js');
  function fin(ok) { if (done) return; done = true; if (!ok && s.parentNode) s.parentNode.removeChild(s); cb(ok); }
  s.onload = function () { fin(!!window.NSRig3D); }; s.onerror = function () { fin(false); }; setTimeout(function () { fin(!!window.NSRig3D); }, 20000);
  document.head.appendChild(s);
}

function start(opts) {
  opts = opts || {};
  if (opts.embedded || !has3d()) return classic(opts);
  if (staleCheck()) return;
  injectCss();
  var lives = clamp(opts.lives | 0 || 5, 1, 6), lv = clamp(opts.level | 0 || 3, 1, 5);
  var WIN = lv <= 2 ? 1.35 : lv >= 5 ? 0.75 : 1;
  var TQ = { lo: 60 - 9 * (WIN - 1) * 2, hi: 60 + 22 * WIN }, HT = { lo: 55 - 10 * (WIN - 1), hi: 55 + 28 * WIN };   /* the same green zones as the classic bench */
  var NAMES = ['Choose your focus', 'Seat the board', 'Drive the screws', 'Fit and solder', 'Connect the cables', 'Test and repair', 'Close the case', 'Set up the OS'];
  var first = rnd(1, 3), CAPV = ['10 uF', '100 uF', '470 uF'], capv = shuffle(CAPV), bad = rnd(0, 2);
  var S = { over: false, stage: 0, mistakes: 0, right: 0, streak: 0, best: 0, focus: null, waiting: false,
    turn: first, seated: false, screws: [], cscrews: [], cur: 0, torque: 0, holding: false,
    placed: false, joints: [], jid: null, temp: 0, heating: false, polarity: {}, cables: [], flip: false,
    caps: capv.map(function (v, i) { return { v: v, bad: i === bad, off: false, read: null }; }), spares: shuffle(CAPV), fault: 'find', tool: 'meter', hot: null, probe: null, lcd: '',
    lid: false, power: false, done: false, log: ['No system yet.', 'Waiting for the', 'SD card...'], host: '',
    term: { step: 0, lines: [], fails: 0, hist: [], hi: -1, flashed: null, hashSeen: {}, booted: false, pass: false, sshEdited: false, sshCfg: true, user: '', host: '', mode: '' } };
  var sh = Shell(opts, { title: 'Rig Workshop', lives: lives, hint: hint, closable: true }), R = sh.R;
  var B = null, ready = 0, begun = false, labels = {}, L0 = '';
  var canvas = h('canvas', '$b3', null, sh.main); canvas.setAttribute('data-act', 'bench'); canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', 'The workbench. Arrow keys choose a part, Space uses it.');
  var lay = h('div', null, null, sh.main), gauge = h('div', '$b3g', null, sh.main), gz = h('i', null, null, gauge), gr = h('u', null, null, gauge), gb = h('b', null, null, gauge); gauge.style.display = 'none'; gauge.setAttribute('data-act', 'meter');
  var panel = h('div', '$b3p', null, sh.main), head = h('div', '$b3h', null, panel), hName = h('b', null, '', head), hNum = h('span', null, '', head), main = h('div', '$b3m $sc', null, panel), ib = InfoBar(panel); ib.el.setAttribute('aria-live', 'polite');
  var wait = h('div', '$b3w', 'Setting up the bench...', sh.main);
  var F = function () { return RW_FOCUS[S.focus] || RW_FOCUS.defender; };
  sh.onDestroy.push(function () { if (B) B.destroy(); B = null; });

  /* ---------- layout: the panel beside the bench (wide) or under it (upright); the camera uses what is left ---------- */
  var lw = 0, lh = 0, lk = '';
  function layout() {
    var w = sh.main.clientWidth, hh = sh.main.clientHeight, os = S.stage === 7, k = String(S.stage); if (w === lw && hh === lh && k === lk) return; lw = w; lh = hh; lk = k;
    var wide = w > hh * 1.15, st = panel.style, safe;
    if (wide) { var pw = Math.round(os ? Math.max(330, w * .52) : clamp(w * .33, 236, 350)); if (os && hh < 230) pw = w; st.left = '0'; st.top = '0'; st.bottom = '0'; st.right = 'auto'; st.width = pw + 'px'; st.height = 'auto'; st.borderWidth = '0 2px 0 0'; safe = [Math.min(.9, pw / w + .015), .06, .985, .96]; }
    else { var ph = Math.round(os ? (hh < 470 ? hh : hh * .66) : clamp(hh * (S.stage === 0 || S.stage === 4 || S.stage === 5 ? .4 : .31), 200, 380)); st.left = '0'; st.right = '0'; st.bottom = '0'; st.top = 'auto'; st.width = 'auto'; st.height = ph + 'px'; st.borderWidth = '2px 0 0'; safe = [.03, .05, .97, Math.max(.12, 1 - ph / hh - .02)]; }
    panel.classList.toggle(P + 'b3k', os && hh < 250);
    if (B) { B.resize(); B.safe(safe); }
    if (os && tEl) R.later(function () { if (tEl) tEl.scrollTop = tEl.scrollHeight; }, 60);
  }

  /* ---------- words on the bench ---------- */
  var ALIAS = { board: 'Circuit board', part: 'Your focus part', sock: 'White outline', wr: 'Red battery wire', wb: 'Black battery wire', pwr: 'Power header', batp: 'Battery + pad', batn: 'Battery - pad', fa: 'Part, pin A', fb: 'Part, pin B', ribbon: 'Ribbon cable', ant: 'Antenna lead', foc: 'Focus cable', hdr: 'Ribbon header', lid: 'Lid' };
  function pn() { var t = F().part; return /^Wi-Fi/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1); }
  function nameOf(id) { if (ALIAS[id]) return ALIAS[id]; if (/^f-/.test(id)) return RW_FOCUS[id.slice(2)].name; if (/^p-/.test(id)) return 'Port ' + id.slice(2); if (/^cap/.test(id)) return 'Capacitor C' + (+id.slice(3) + 1); if (/^new/.test(id)) return 'New capacitor ' + S.spares[+id.slice(3)]; if (/^s/.test(id)) return 'Screw ' + (+id.slice(1) + 1); if (/^c/.test(id)) return 'Case screw ' + (+id.slice(1) + 1); return id; }
  function tags() {
    var T = [], s = S.stage;
    if (s === 0) RW_ORDER.forEach(function (k) { if (lw > 640 || S.focus === k) T.push(['f-' + k, RW_FOCUS[k].name, S.focus === k ? 'ok' : '', -34]); });
    if (s === 3 && S.placed) { S.joints.forEach(function (j) { if (!j.done && j.pad) T.push([j.id, j.pad, '', 0, -30]); }); }
    if (s === 4) { B && B.PORTS.forEach(function (p) { T.push(['p-' + p, p, S.cables.some(function (c) { return c.done && c.right === p; }) ? 'ok' : '', B.PORTS.indexOf(p) % 2 ? -44 : -20]); }); S.cables.forEach(function (c) { if (!c.done) T.push([c.obj, c.short, '', 26]); }); }
    if (s === 5) { S.caps.forEach(function (c, i) { T.push(['cap' + i, 'C' + (i + 1) + (c.off ? ' empty' : c.read ? ' ' + c.read : ''), c.read === 'OL' ? 'ok' : c.read || c.off ? 'no' : '', i === 1 ? -50 : -26]); }); if (S.fault === 'replace') S.spares.forEach(function (v, i) { T.push(['new' + i, v, '', 26]); }); }
    return T;
  }
  function drawTags() {
    var T = B && begun ? tags() : [], k = JSON.stringify(T); if (k !== L0) { L0 = k; lay.textContent = ''; labels = {}; T.forEach(function (t) { var e = h('div', '$b3l ' + (t[2] ? '$' + t[2] : ''), t[1], lay); e.setAttribute('data-tag', t[0]); labels[t[0]] = [e, t[3], e.offsetWidth, e.offsetHeight, t[4] || 0]; }); }
    Object.keys(labels).forEach(function (id) { var l = labels[id], p = B.pos(id); l[0].style.visibility = p && p.on ? '' : 'hidden'; if (p) l[0].style.transform = 'translate(' + Math.round(clamp(p.x + l[4] - l[2] / 2, 2, Math.max(2, lw - l[2] - 2))) + 'px,' + Math.round(p.y + l[1] - l[3] / 2) + 'px)'; });
    var hid = S.holding ? (S.stage === 6 ? 'c' : 's') + S.cur : S.heating ? (S.stage === 5 ? S.hot : S.jid) : null, sc = hid && (S.stage === 2 || S.stage === 6), q = hid && B.pos(hid); gauge.style.display = q ? '' : 'none';
    if (q) { var z = sc ? TQ : HT, v = sc ? S.torque / 1.1 : S.temp, m = sc ? 1.1 : 1; gz.style.left = z.lo / m + '%'; gz.style.width = (z.hi - z.lo) / m + '%'; gr.style.left = z.hi / m + '%'; gb.style.width = clamp(v, 0, 100) + '%'; gauge.style.transform = 'translate(' + Math.round(clamp(q.x - 95, 4, lw - 194)) + 'px,' + Math.round(clamp(q.y - 86, 4, lh - 30)) + 'px)'; }
  }

  /* ---------- what can be touched now ---------- */
  function items() {
    if (!live() || !begun) return [];
    var s = S.stage;
    if (s === 0) return RW_ORDER.map(function (k) { return { id: 'f-' + k, kind: 'tap' }; });
    if (s === 1) return [{ id: 'board', kind: 'tap' }];
    if (s === 2) return hold(S.screws, 's');
    if (s === 3) { if (!S.placed) return [{ id: 'part', kind: 'drag', to: ['sock'] }];
      var a = []; if (!S.polarity['+']) a.push({ id: 'wr', kind: 'drag', to: batPads() }); if (!S.polarity['-']) a.push({ id: 'wb', kind: 'drag', to: batPads() });
      S.joints.forEach(function (j) { if (!j.done && !needWire(j)) a.push({ id: j.id, kind: 'hold' }); }); return a; }
    if (s === 4) return S.cables.filter(function (c) { return !c.done; }).map(function (c) { return c.id === 'ribbon' ? { id: 'ribbon', kind: 'drag', to: ['hdr'], tap: true } : { id: c.obj, kind: 'drag', to: freePorts() }; });
    if (s === 5) { if (S.fault === 'replace') return S.spares.map(function (v, i) { return { id: 'new' + i, kind: 'drag', to: ['cap' + bad] }; }); return S.caps.map(function (c, i) { return { id: 'cap' + i, kind: S.tool === 'air' ? 'hold' : 'tap' }; }); }
    if (s === 6) return S.lid ? hold(S.cscrews, 'c') : [{ id: 'lid', kind: 'tap' }];
    return [];
  }
  function hold(list, p) { var o = []; list.forEach(function (x, i) { if (!x.done) o.push({ id: p + i, kind: 'hold' }); }); return o; }
  function batPads() { var o = []; if (!S.polarity['+']) o.push('batp'); if (!S.polarity['-']) o.push('batn'); return o; }
  function freePorts() { return B.PORTS.filter(function (p) { return !S.cables.some(function (c) { return c.done && c.right === p; }); }).map(function (p) { return 'p-' + p; }); }
  function needWire(j) { return j.pad && !S.polarity[j.pad]; }

  /* ---------- helpers ---------- */
  var ibSet = ib.set; ib.set = function () { ib.el.style.display = ''; return ibSet.apply(ib, arguments); };
  function quiet() { ibSet('', '', ''); ib.el.style.display = 'none'; }
  function stat() { hName.textContent = NAMES[S.stage]; hNum.textContent = (S.stage + 1) + '/8'; }
  function miss(n, headline, why) {
    S.mistakes++; S.streak = 0; sfx('wrong'); sh.hearts.set(sh.hearts.n - n); sh.shake(panel);
    if (sh.hearts.n <= 0) { S.waiting = true; stopHolds(); ib.set(headline, '$bad', why, { label: 'Continue', act: 'next', fn: function () { finish(false); } }); return true; }
    ib.set(headline, '$bad', why); return false;
  }
  function good(headline, why) { S.right++; S.streak++; S.best = Math.max(S.best, S.streak); sfx('correct'); if (headline) ib.set(headline, '$good', why || ''); }
  function live() { return !S.over && sh.started && !S.waiting && sh.hearts.n > 0; }
  function stopHolds() { S.holding = false; S.heating = false; S.hot = null; if (B) B.release(); }
  function nextStage(headline, why) {
    S.waiting = true; stopHolds();
    ib.set(headline, '$good', why, { label: 'Next step', act: 'next', fn: function () { S.waiting = false; S.stage++; setup(); draw(); quiet(); } });
  }
  function hint() {
    switch (S.stage) {
      case 0: return 'There is no wrong focus. Pick the kind of security work you want your Rig to be best at.';
      case 1: return 'Look at the gold post in the back left corner of the case. Turn the board until its cut corner is back left too, then seat it.';
      case 2: return 'Hold on a screw and watch the bar. Let go inside the green: snug, not forced.';
      case 3: return !S.placed ? 'Drag your part from the tray onto the white outline.' : !S.polarity['+'] || !S.polarity['-'] ? 'Red goes to +, black goes to -. Drag each wire to its pad on the left of the board.' : 'Hold the iron on a gold pad until the bar is green, then let go: that feeds the solder. Heat the pad, not the solder.';
      case 4: var rb = S.cables[0]; return rb && !rb.done ? 'The red stripe on the ribbon marks wire 1. It goes on the side with the white dot. Tap the ribbon to turn it over.' : 'Read the names on the ports. The antenna lead goes to ANT. ' + F().partWhy;
      case 5: return S.fault === 'find' ? 'Measure all three. The one that beeps and reads 0.0 is shorted. Pick Hot air and hold it on that one.' : S.fault === 'replace' ? 'The new part must have the same value as the old one: ' + S.caps[bad].v + '.' : 'Measure all three again after a repair. Then power on.';
      case 6: return 'Put the lid on, then drive both case screws the same way: let go in the green.';
      case 7: return termHint(true);
    }
    return '';
  }
  function setup() {
    var f = F();
    if (S.stage === 2) { S.screws = [0, 1, 2, 3].map(function () { return { done: false, t: 0 }; }); S.cur = 0; S.torque = 0; }
    else if (S.stage === 3) { S.joints = [{ id: 'pwr' }, { id: 'batp', pad: '+' }, { id: 'batn', pad: '-' }, { id: 'fa' }, { id: 'fb' }].map(function (j) { j.done = false; j.bad = false; return j; }); S.temp = 0; }
    else if (S.stage === 4) S.cables = [{ id: 'ribbon', obj: 'ribbon', kind: 'ribbon', short: 'Ribbon', pin1: Math.random() < .5 ? 'left' : 'right', done: false }, { id: 'ant', obj: 'ant', kind: 'antenna', short: 'Antenna', right: 'ANT', why: 'The antenna lead is the thin coax cable: it only belongs on the ANT port.', done: false }, { id: 'focus', obj: 'foc', kind: 'focus', short: f.part.split(' ')[0] === 'Network' ? 'Monitor card' : S.focus === 'redteam' ? 'Test adapter' : S.focus === 'forensics' ? 'Evidence drive' : 'Key chip', right: f.port, why: f.partWhy, done: false }];
    else if (S.stage === 6) { S.cscrews = [0, 1].map(function () { return { done: false, t: 0 }; }); S.cur = 0; S.torque = 0; }
    else if (S.stage === 7) termSetup();
  }

  /* ---------- touches, from the engine ---------- */
  function onTap(id) {
    if (!live()) return;
    if (/^f-/.test(id)) return chooseFocus(id.slice(2));
    if (id === 'board') return turnBoard();
    if (id === 'ribbon') { S.flip = !S.flip; sfx('tap'); return; }
    if (id === 'lid') return putLid();
    if (/^cap/.test(id)) return measure(+id.slice(3));
  }
  function onDown(id) {
    if (!live()) return;
    if (/^[sc]\d$/.test(id)) { var l = S.stage === 6 ? S.cscrews : S.screws, i = +id.slice(1); if (!l[i] || l[i].done) return; S.cur = i; S.torque = l[i].t; S.holding = true; return; }
    if (/^cap/.test(id)) { var n = +id.slice(3); if (S.fault !== 'find' || !S.caps[n].bad) { miss(1, 'That one was fine.', 'Heating a good part only risks damaging it. Measure first, and repair only the one that beeps.'); if (B) B.release(); return; } S.hot = id; S.temp = 0; S.heating = true; S.probe = null; return; }
    if (S.jid !== id) S.temp = 0; S.jid = id; S.heating = true;
  }
  function onUp(id, cancelled) {
    if (S.holding) { S.holding = false; if (!cancelled) screwRelease(); return; }
    if (!S.heating) return; S.heating = false; if (cancelled) { S.hot = null; S.temp = 0; return; }
    if (S.stage === 5) airRelease(); else solderRelease();
  }
  function onDrop(id, dest) {
    if (!live()) return;
    if (!dest) { ib.set('Not there.', '$soft', id === 'part' ? 'Line it up with the white outline on the board.' : 'Bring it to one of the green rings.'); return; }
    if (id === 'part') { S.placed = true; good('It fits.', 'Your ' + pn() + ' is in place. Now the battery: red wire to +, black wire to -.'); B.spark('sock', '#8fe3ff'); return draw(); }
    if (id === 'wr' || id === 'wb') return wire(dest === 'batp' ? '+' : '-', id === 'wr' ? 'red' : 'black');
    if (/^new/.test(id)) return replace(+id.slice(3));
    cable(id, dest);
  }

  R.loop(function (dt) {
    if (S.over || !B || !begun) return;
    if (S.holding) { S.torque = Math.min(110, S.torque + dt * 55); if (S.torque >= 110) { S.holding = false; B.release(); screwRelease(); } }
    if (S.heating) { S.temp = Math.min(101, S.temp + dt * 48); if (S.temp >= 101) { S.heating = false; B.release(); overheat(); } } else if (S.temp > 0) S.temp = Math.max(0, S.temp - dt * 40);
    if (S.stage === 7) { S.done = STEPS.length > 0 && S.term.step >= STEPS.length; S.host = S.term.host; var ed = S.term.mode === 'edit'; main.classList.toggle(P + 'b3x', ed); if (S.done && !main.classList.contains(P + 'b3z')) { main.classList.add(P + 'b3z'); R.later(function () { if (tEl) tEl.scrollTop = tEl.scrollHeight; }, 60); } main.classList.toggle(P + 'b3y', S.term.booted); if (S.term.booted) S.log = S.term.lines.map(function (l) { return l.t; }); }
    layout(); B.tick(dt, S, items()); B.pace(dt); drawTags();
  });

  /* ---------- 1 board, 2 and 6 screws ---------- */
  function turnBoard() { if (!live() || S.seated) return; S.turn++; sfx('tap'); }
  function seat() {
    if (!live()) return;
    if (S.turn % 4 !== 0) { miss(1, 'It does not fit that way.', 'Forcing a board onto the posts the wrong way round cracks it. The cut corner must sit at the gold post.'); return; }
    S.seated = true; good(); nextStage('Seated.', 'The cut corner matches the gold post, so the board sits flat on all four posts.');
  }
  function putLid() { if (!live() || S.lid) return; S.lid = true; sfx('tap'); draw(); ib.set('Lid on.', '$good', 'Now the two case screws.'); }
  function screwRelease() {
    if (!live()) return;
    var L = S.stage === 6 ? S.cscrews : S.screws, s = L[S.cur]; if (!s || s.done) return;
    s.t = S.torque;
    if (S.torque < TQ.lo) { ib.set('Still loose.', '$soft', 'A loose screw rattles and the board flexes. Hold it again to tighten it a little more.'); return; }
    if (S.torque > TQ.hi) { s.t = 0; S.torque = 0; miss(1, 'Too tight: the thread stripped.', 'Forcing a screw past snug strips the thread or cracks the board. A new screw is in; go gently this time.'); return; }
    s.done = true; good(); B.spark((S.stage === 6 ? 'c' : 's') + S.cur, '#e8eefc');
    var left = L.filter(function (x) { return !x.done; }).length; S.torque = 0;
    if (!left) { if (S.stage === 2) nextStage('Board secured.', 'All four screws are snug, so the board sits flat and cannot rattle.'); else nextStage('Case closed.', 'The lid is on and both screws are snug.'); return; }
    ib.set('Snug.', '$good', left + ' to go. Working corner to opposite corner keeps the board flat.');
  }

  /* ---------- 3 solder ---------- */
  function jt() { return S.joints.filter(function (j) { return j.id === S.jid; })[0]; }
  function overheat() {
    if (S.stage === 5) { S.temp = 0; S.hot = null; miss(1, 'The board got too hot.', 'Too much hot air burns the board around the part. Take the air away while the bar is green.'); return; }
    var j = jt(); S.temp = 0; if (!j) return; j.bad = true; miss(1, 'The pad lifted.', 'Held too long, the copper pad peels off the board. Let go while the bar is green. (The pad was repaired: try again.)');
  }
  function solderRelease() {
    var j = jt(); if (!live() || !j || j.done) return; var v = S.temp; 
    if (v < 14) { ib.set('Keep holding.', '$soft', 'Hold the iron on the pad until the bar reaches the green, then let go.'); return; }
    S.temp = 0;
    if (v < HT.lo) { j.bad = true; miss(1, 'A dull cold joint.', 'The pad was not hot enough, so the solder sat on top in a dull lump. It will crack. Heat the pad until the bar is green.'); return; }
    if (v > HT.hi) { j.bad = true; miss(1, 'Too hot: burnt flux.', 'The flux burned away and the joint went grainy. Let go a little earlier, while the bar is green.'); return; }
    j.done = true; j.bad = false; good(); B.spark(j.id);
    var left = S.joints.filter(function (x) { return !x.done; }).length;
    if (!left) return nextStage('Every joint is shiny.', 'Shiny, cone-shaped joints carry power safely. Red to +, black to -: the battery is the right way round.');
    ib.set('Shiny joint.', '$good', 'Smooth and shiny, shaped like a small volcano. ' + left + ' to go.');
  }
  function wire(pad, colour) {
    if (colour !== (pad === '+' ? 'red' : 'black')) { miss(1, 'Wrong way round!', 'Battery wires: red is +, black is -. Reversed power can burn out the board the moment it switches on.'); return; }
    S.polarity[pad] = colour; good('Right wire.', S.polarity['+'] && S.polarity['-'] ? 'Both wires are in place. Now solder all five gold pads.' : (pad === '+' ? 'Red' : 'Black') + ' wire to the ' + pad + ' pad.'); draw();
  }

  /* ---------- 4 cables ---------- */
  function cable(obj, dest) {
    var cb = S.cables.filter(function (c) { return c.obj === obj; })[0]; if (!cb || cb.done) return;
    var ok = cb.kind === 'ribbon' ? (S.flip ? 'right' : 'left') === cb.pin1 : dest === 'p-' + cb.right;
    if (!ok) { miss(1, cb.kind === 'ribbon' ? 'Flipped cable.' : 'Wrong port.', cb.kind === 'ribbon' ? 'The red stripe is wire 1 and must sit on the side with the white dot. Flipped, every signal lands on the wrong pin. Tap the ribbon to turn it over.' : cb.why); return; }
    cb.done = true; good(); B.spark(dest, '#8fe3ff');
    if (S.cables.every(function (c) { return c.done; })) return nextStage('All connected.', 'Ribbon stripe on pin 1, the antenna on ANT, and your ' + pn() + ' on ' + F().port + '.');
    ib.set('Connected.', '$good', cb.kind === 'ribbon' ? 'Red stripe to pin 1.' : cb.why);
  }

  /* ---------- 5 multimeter, hot air, new part ---------- */
  function setTool(k) { if (!live()) return; S.tool = k; S.probe = null; S.lcd = ''; draw(); }
  function measure(i) {
    if (!live() || S.stage !== 5 || S.fault === 'replace') return;
    var c = S.caps[i]; S.probe = i; c.read = c.bad ? '0.0 BEEP' : 'OL'; S.lcd = c.bad ? '0.0' : 'OL'; sfx(c.bad ? 'wrong' : 'tap');
    ib.set('C' + (i + 1) + ': ' + (c.bad ? '0.0 ohm, BEEP' : 'OL (open)'), c.bad ? '$bad' : '$soft', c.bad ? 'A beep means a short circuit inside. See the bulging brown top? This part is dead: pick Hot air to take it off.' : 'OL means no short between its two legs. Good.');
  }
  function airRelease() {
    var v = S.temp, c = S.caps[bad]; S.hot = null; S.temp = 0; if (!live() || c.off) return;
    if (v < HT.lo) { ib.set('Not melted yet.', '$soft', 'The solder is still solid. Hold the hot air until the bar is green, then let go to lift the part.'); return; }
    if (v > HT.hi) { miss(1, 'Scorched.', 'The board around the part went brown. Lift the part as soon as the bar is green.'); return; }
    c.off = true; c.read = null; S.fault = 'replace'; S.tool = 'meter'; good('It came off cleanly.', 'The old part says ' + c.v + '. Fit a new one with the same value.'); B.spark('cap' + bad, '#ffb070'); draw();
  }
  function replace(i) {
    var c = S.caps[bad];
    if (S.spares[i] !== c.v) { miss(1, 'Wrong value.', 'A capacitor must be replaced by the same value. This spot needs ' + c.v + ', not ' + S.spares[i] + '. The wrong one makes the power unsteady.'); return; }
    c.bad = false; c.off = false; S.fault = 'recheck'; S.probe = null; S.lcd = ''; S.caps.forEach(function (x) { x.read = null; }); good('New part fitted.', 'Now measure all three again, to be sure nothing else is joined.'); B.spark('cap' + bad); draw();
  }
  function powerOn() {
    if (!live()) return;
    if (S.fault === 'replace') { ib.set('A part is missing.', '$soft', 'Fit the new capacitor first.'); return; }
    if (S.fault === 'find') { miss(2, 'Magic smoke! (2 hearts)', 'You powered on with a short circuit. Always measure before first power. (The board survived: find the short and repair it.)'); return; }
    var un = S.caps.map(function (c, i) { return c.read ? '' : 'C' + (i + 1); }).filter(Boolean);
    if (un.length) { ib.set('Measure first.', '$soft', 'Check every one again after a repair. Still to measure: ' + un.join(', ') + '.'); return; }
    good(); S.power = true; S.probe = null; S.lcd = ''; nextStage('First power: green lights.', 'No shorts, so the power came up cleanly. Now close the case.');
  }

  /* ---------- terminal ---------- */
  var tEl = null, inEl = null, goalEl = null;
  function out(text, cls) { S.term.lines.push({ t: text, c: cls || '' }); if (S.term.lines.length > 200) S.term.lines.shift(); if (tEl) { var d = h('div', cls ? '$' + cls : null, text, tEl); tEl.scrollTop = tEl.scrollHeight; return d; } }
  function prompt() { return S.term.booted ? (S.term.user || 'rig') + '@' + (S.term.host || 'rig') + ':~$ ' : 'laptop:~$ '; }
  function TS() {
    var f = S.focus;
    var steps = [
      { goal: 'Find the SD card: list the disks.', cmd: 'lsblk', ok: /^lsblk(\s|$)/ },
      { goal: 'List the files you downloaded.', cmd: 'ls', ok: /^ls(\s+-\w+)?\s*$/ },
      { goal: 'Check the official image: print its SHA-256 hash and compare it with the download page.', cmd: 'sha256sum rigos.img', ok: /^sha256sum\s+rigos\.img$/ },
      { goal: 'Flash the checked image to the SD card (the 29.7G one).', cmd: 'sudo dd if=rigos.img of=/dev/sdb bs=4M status=progress', flash: true },
      { goal: 'Eject the card safely before you pull it out.', cmd: 'sudo eject /dev/sdb', ok: /^sudo\s+eject\s+\/dev\/sdb$/ },
      { goal: 'Now on the Rig. Set a strong password for this account.', cmd: 'passwd', ok: /^passwd$/, pass: true },
      { goal: 'Make a normal everyday user (lowercase name).', cmd: 'sudo adduser nova', ok: /^sudo\s+adduser\s+[a-z][a-z0-9_]{1,15}$/, user: true },
      { goal: 'Turn on the firewall.', cmd: 'sudo ufw enable', ok: /^sudo\s+ufw\s+enable$/ },
      { goal: 'Update the list of software and install the fixes.', cmd: 'sudo apt update && sudo apt upgrade', ok: /^sudo\s+apt\s+(update|update\s*&&\s*sudo\s+apt\s+(upgrade|full-upgrade)(\s+-y)?)$/ },
      { goal: 'Give the Rig its own name.', cmd: 'sudo hostnamectl set-hostname myrig', ok: /^sudo\s+hostnamectl\s+set-hostname\s+[a-z][a-z0-9-]{1,20}$/, host: true },
      { goal: 'Open the SSH settings to switch off password logins.', cmd: 'sudo nano /etc/ssh/sshd_config', ok: /^sudo\s+nano\s+\/etc\/ssh\/sshd_config$/, edit: true },
      { goal: 'Restart SSH so the new setting is used.', cmd: 'sudo systemctl restart ssh', ok: /^sudo\s+systemctl\s+restart\s+(ssh|sshd)$/ }];
    var X = {
      defender: [
        { goal: 'Defender: make the firewall write a log of what it blocks.', cmd: 'sudo ufw logging on', ok: /^sudo\s+ufw\s+logging\s+(on|low|medium)$/ },
        { goal: 'Defender: read the newest lines of that log.', cmd: 'sudo tail /var/log/ufw.log', ok: /^sudo\s+tail(\s+-n\s*\d+)?\s+\/var\/log\/ufw\.log$/ }],
      redteam: [
        { goal: 'Ethical hacker: write your scope (the lab you are allowed to test) into scope.txt.', cmd: 'echo lab.rig.local > scope.txt', ok: /^echo\s+["']?lab\.rig\.local["']?\s*>\s*scope\.txt$/, scope: true },
        { goal: 'Ethical hacker: run the scanner, limited to your scope file.', cmd: 'rigscan --scope scope.txt', ok: /^rigscan\s+--scope\s+scope\.txt$/ }],
      forensics: [
        { goal: 'Forensics: make a folder for this case.', cmd: 'mkdir case01', ok: /^mkdir\s+case01$/ },
        { goal: 'Forensics: hash the evidence image and save the hash in the case folder.', cmd: 'sha256sum evidence.img > case01/evidence.sha256', ok: /^sha256sum\s+evidence\.img\s*>\s*case01\/evidence\.sha256$/ }],
      privacy: [
        { goal: 'Privacy: make a strong key pair for this Rig.', cmd: 'ssh-keygen -t ed25519', ok: /^ssh-keygen\s+-t\s+ed25519$/ },
        { goal: 'Privacy: lock the private key so only you can read it.', cmd: 'chmod 600 ~/.ssh/id_ed25519', ok: /^chmod\s+600\s+~\/\.ssh\/id_ed25519$/ }]
    };
    return steps.concat(X[f] || [], [{ goal: 'Read the Rule of the Rig.', cmd: 'cat RULE.txt', ok: /^cat\s+RULE\.txt$/, rule: true }]);
  }
  var STEPS = [];
  var VOCAB = ['lsblk', 'ls', 'sha256sum', 'rigos.img', 'rigos-mirror.img', 'sudo', 'dd', 'if=rigos.img', 'if=rigos-mirror.img', 'of=/dev/sdb', 'of=/dev/sda', 'bs=4M', 'status=progress', 'eject', '/dev/sdb', 'passwd', 'adduser', 'ufw', 'enable', 'logging', 'apt', 'update', 'upgrade', 'hostnamectl', 'set-hostname', 'nano', '/etc/ssh/sshd_config', 'systemctl', 'restart', 'ssh', 'tail', '/var/log/ufw.log', 'echo', 'scope.txt', 'lab.rig.local', 'rigscan', '--scope', 'mkdir', 'case01', 'evidence.img', 'case01/evidence.sha256', 'ssh-keygen', '-t', 'ed25519', 'chmod', '600', '~/.ssh/id_ed25519', 'cat', 'RULE.txt', 'help', 'clear'];
  function termSetup() { STEPS = TS(); S.term.step = 0; S.term.fails = 0; }
  function termHint(full) {
    var st = STEPS[S.term.step]; if (!st) return 'All set.';
    if (S.term.mode === 'pass') return 'Type a long password: at least 12 characters, best as three or four random words. Nobody else sees it.';
    if (S.term.mode === 'edit') return 'Tap the PasswordAuthentication line to change yes to no, then tap Save.';
    return full ? 'Type: ' + st.cmd : st.goal;
  }
  function setGoal() { if (!goalEl) return; var st = STEPS[S.term.step]; goalEl.textContent = st ? 'Goal ' + (S.term.step + 1) + '/' + STEPS.length + ': ' + st.goal + (S.term.fails >= 2 ? '  (Try: ' + st.cmd + ')' : '') : 'Done.'; }
  function lsblk() {
    out('NAME   SIZE   TYPE  MOUNTPOINTS', 'd');
    out('sda    476G   disk', 'd'); out('|-sda1 512M   part  /boot', 'd'); out('|-sda2 475G   part  /  (your laptop: everything is on here)', 'd');
    out('sdb    29.7G  disk  (removable: the SD card in the reader)', 'g');
  }
  function run(raw) {
    var cmd = String(raw || '').trim().replace(/\s+/g, ' ');
    if (!cmd) return;
    out(prompt() + cmd, 'c');
    S.term.hist.push(cmd); S.term.hi = S.term.hist.length;
    if (cmd === 'clear') { S.term.lines = []; if (tEl) tEl.textContent = ''; return; }
    if (cmd === 'help') { out('Each goal line says what to do next. Tab completes names; the Hint button shows the whole command.', 'd'); return; }
    var st = STEPS[S.term.step];
    if (!st) return;
    if (!S.term.booted && /^lsblk/.test(cmd) && S.term.step > 0) { lsblk(); return; }
    if (!S.term.booted && /^ls(\s|$)/.test(cmd) && S.term.step > 1) { out('rigos.img  rigos-mirror.img  download-page.txt', 'd'); return; }
    if (!S.term.booted && /^sha256sum\s+rigos(-mirror)?\.img$/.test(cmd)) {
      var mir = /mirror/.test(cmd); S.term.hashSeen[mir ? 'm' : 'o'] = true;
      out((mir ? RW_IMG_BAD : RW_IMG_OK) + '  ' + (mir ? 'rigos-mirror.img' : 'rigos.img'), 'd');
      out('download page says: ' + RW_IMG_OK, mir ? 'e' : 'g');
      if (mir) out('The last character differs: rigos-mirror.img is NOT the official image. Do not use it.', 'e');
      if (st.cmd === 'sha256sum rigos.img' && !mir) return advance('Hashes match: rigos.img is the real image.');
      return;
    }
    if (st.flash) return flashCmd(cmd);
    if (st.ok && st.ok.test(cmd)) {
      if (st.cmd === 'lsblk') { lsblk(); return advance('sdb (29.7G, removable) is the SD card. sda is your laptop\'s own disk.'); }
      if (st.cmd === 'ls') { out('rigos.img  rigos-mirror.img  download-page.txt', 'd'); return advance('Two images: one from the official page, one from a mirror site.'); }
      if (st.cmd === 'sudo eject /dev/sdb') { out('Card ejected. You move it into the Rig and switch on.', 'g'); return boot(); }
      if (st.pass) { S.term.mode = 'pass'; out('New password:', 'd'); inEl.type = 'password'; setGoal(); return; }
      if (st.user) { S.term.user = cmd.split(' ').pop(); out('Adding user `' + S.term.user + '\' ... done. Use this account every day, not the admin one.', 'd'); return advance('Everyday user ' + S.term.user + ' made.'); }
      if (st.host) { S.term.host = cmd.split(' ').pop(); return advance('The Rig is now called ' + S.term.host + '.'); }
      if (st.edit) { return editor(); }
      if (/restart\s+ssh/.test(cmd) && !S.term.sshEdited) { out('Nothing changed yet: edit the settings first.', 'e'); return; }
      if (st.scope) { S.term.scope = true; return advance('Your scope is written down: lab.rig.local only.'); }
      if (st.rule) { out(RW_RULE, 'g'); return advance('The Rule of the Rig.', true); }
      var msgs = {
        'sudo ufw enable': ['Firewall is active and enabled on system startup', 'The firewall now blocks anything you did not allow.'],
        'sudo ufw logging on': ['Logging enabled', 'Blocked connections are now written to the log.'],
        'sudo tail /var/log/ufw.log': ['[UFW BLOCK] IN=wlan0 SRC=10.0.0.66 DPT=23  (someone tried the old telnet port)', 'You can see what the firewall stopped.'],
        'rigscan --scope scope.txt': ['scope: lab.rig.local (1 host)  -  2 open ports found  -  report saved', 'The scanner stayed inside your scope.'],
        'mkdir case01': ['', 'A clean folder for this case.'],
        'sha256sum evidence.img > case01/evidence.sha256': ['', 'The evidence fingerprint is saved: anyone can prove later that the image never changed.'],
        'ssh-keygen -t ed25519': ['Generating public/private ed25519 key pair... Your identification has been saved in ~/.ssh/id_ed25519', 'A new key pair: the public half can be shared, the private half never.'],
        'chmod 600 ~/.ssh/id_ed25519': ['', 'Now only your account can read the private key.'],
        'sudo systemctl restart ssh': ['', 'SSH restarted: logins now need your key, not a guessable password.']
      };
      var key = Object.keys(msgs).filter(function (k) { return st.cmd === k; })[0];
      if (/apt/.test(cmd)) { out('Reading package lists... Done. ' + (/upgrade/.test(cmd) ? '12 upgraded, 0 newly installed.' : '12 packages can be upgraded. Run: sudo apt upgrade'), 'd'); if (!/upgrade/.test(cmd)) { S.term.aptUpd = true; out('Now install them.', 'd'); STEPS[S.term.step] = { goal: 'Install the fixes that update found.', cmd: 'sudo apt upgrade', ok: /^sudo\s+apt\s+(upgrade|full-upgrade)(\s+-y)?$/ }; setGoal(); return; } return advance('The Rig has the latest security fixes.'); }
      if (key) { if (msgs[key][0]) out(msgs[key][0], 'd'); return advance(msgs[key][1]); }
      return advance('Done.');
    }
    /* special refusals that teach */
    if (S.focus === 'redteam' && /^rigscan/.test(cmd) && !S.term.scope) { out('rigscan: no scope file. Refusing to scan anything you have not written down as allowed.', 'e'); return; }
    if (/^(dd|ufw|apt|adduser|hostnamectl|nano|systemctl|eject|tail)\b/.test(cmd)) { out(cmd.split(' ')[0] + ': permission denied (this needs sudo: put sudo in front)', 'e'); fails(); return; }
    var first = cmd.split(' ')[0];
    if (VOCAB.indexOf(first) < 0 && first !== 'sudo') out(first + ': command not found', 'e'); else out('That is not what this step needs. ' + st.goal, 'e');
    fails();
  }
  function fails() { S.term.fails++; setGoal(); }
  function flashCmd(cmd) {
    var m = cmd.match(/^(sudo\s+)?dd\s+(.*)$/);
    if (!m) { out('Not yet: this step is flashing the image with dd.', 'e'); return fails(); }
    var args = {}; m[2].split(' ').forEach(function (a) { var kv = a.split('='); if (kv.length === 2) args[kv[0]] = kv[1]; });
    if (!m[1]) { out('dd: failed to open: permission denied (put sudo in front)', 'e'); return fails(); }
    if (!args['if'] || !args.of) { out('dd needs if= (the image) and of= (the device).', 'e'); return fails(); }
    if (args.of === '/dev/sda' || /^\/dev\/sda\d*$/.test(args.of)) { out('REFUSED: /dev/sda is your laptop\'s own disk. dd would wipe your whole laptop.', 'e'); miss(1, 'Wrong disk!', 'dd copies blindly onto whatever of= says. sda is the laptop; the SD card is sdb (29.7G, removable). Always check with lsblk.'); return; }
    if (args.of !== '/dev/sdb') { out('dd: ' + args.of + ': no such device', 'e'); return fails(); }
    if (args['if'] === 'rigos-mirror.img') { out('Flashing rigos-mirror.img ... the Rig would boot a tampered system.', 'e'); miss(1, 'Unverified image!', 'Its hash did not match the official page. A changed image can hide malware: only flash the one whose hash matches.'); return; }
    if (args['if'] !== 'rigos.img') { out('dd: ' + args['if'] + ': no such file', 'e'); return fails(); }
    if (!S.term.hashSeen.o) { out('Stop: check the hash first.', 'e'); return fails(); }
    out('2048+0 records in / 2048+0 records out  8.6 GB copied', 'g');
    S.term.flashed = 'rigos.img';
    advance('The checked image is on the SD card, and your laptop disk was never touched.');
  }
  function boot() {
    S.term.booted = true;
    ['[ OK ] Started Rig OS', '[ OK ] Found the board: ' + F().name + ' Rig', '[ OK ] ' + F().part + ' ready', 'Welcome. First start: set up your Rig.'].forEach(function (l) { out(l, 'g'); });
    advance('Booted from the SD card.');
  }
  function passEntry(pw) {
    out('New password: ' + new Array(Math.min(pw.length, 24) + 1).join('*'), 'd');
    var weak = pw.length < 12 || /^(password|123456|qwerty|letmein|admin)/i.test(pw) || /^(.)\1+$/.test(pw);
    if (weak) { out('Too weak: use at least 12 characters, best three or four random words.', 'e'); fails(); return; }
    S.term.mode = ''; inEl.type = 'text'; S.term.pass = true;
    out('passwd: password updated successfully', 'g');
    advance('A long password. Long beats complicated.');
  }
  function editor() {
    S.term.mode = 'edit';
    var box = h('div', '$card $rwcfg', null, main); box.setAttribute('data-act', 'editor');
    h('div', null, 'GNU nano  /etc/ssh/sshd_config', box);
    h('div', null, 'Port 22', box);
    var line = btn('PasswordAuthentication yes', '', box, function () { S.term.sshCfg = !S.term.sshCfg; line.textContent = 'PasswordAuthentication ' + (S.term.sshCfg ? 'yes' : 'no'); });
    line.setAttribute('data-act', 'cfg-pass');
    h('div', null, 'PubkeyAuthentication yes', box);
    var sv = btn('Save and exit', '$go', box, function () {
      if (S.term.sshCfg) { ib.set('Still yes.', '$soft', 'Change PasswordAuthentication to no before you save: tap the line.'); return; }
      S.term.mode = ''; S.term.sshEdited = true; if (box.parentNode) box.parentNode.removeChild(box);
      out('[ Wrote 3 lines ]', 'd'); advance('Password logins are off: only someone with your key can log in over the network.');
    });
    sv.setAttribute('data-act', 'cfg-save');
    setGoal();
  }
  function advance(why, last) {
    good(); S.term.fails = 0;
    S.term.step++;
    setGoal();
    if (S.term.step >= STEPS.length || last) { S.term.step = STEPS.length; return homeScreen(); }
    ib.set('Done.', '$good', why);
    if (inEl) inEl.focus();
  }
  function homeScreen() {
    var f = F();
    S.waiting = true;
    var hm = h('div', '$rwhome', null, main); hm.style.borderColor = f.color; hm.style.background = '#0c1030'; hm.setAttribute('data-act', 'home');
    var t = h('div', null, 'RIG OS  -  ' + (S.term.host || 'rig'), hm); t.style.color = f.glow; t.style.fontSize = '20px';
    h('div', null, 'Focus: ' + f.name + ' (' + f.team + ')  -  badge ' + f.badge, hm).style.color = '#eef0fa';
    h('div', null, 'Firewall on  -  password logins off  -  updated  -  user ' + (S.term.user || 'nova'), hm).style.color = '#8fe3a2';
    h('div', null, 'New Rig OS app: ' + f.app, hm).style.color = f.glow;
    hm.scrollIntoView && hm.scrollIntoView({ block: 'nearest' });
    ib.set('Your Rig is alive.', '$good', 'You built it, wired it, checked it and set it up safely yourself.', { label: 'Finish', act: 'next', fn: function () { finish(true); } });
  }
  function complete(v) {
    var parts = v.split(' '), last = parts[parts.length - 1];
    if (!last) return v;
    var c = VOCAB.filter(function (w) { return w.indexOf(last) === 0; });
    if (!c.length) return v;
    var pre = c.reduce(function (a, b) { var i = 0; while (i < a.length && a[i] === b[i]) i++; return a.slice(0, i); });
    parts[parts.length - 1] = c.length === 1 ? pre + (/[=\/]$/.test(pre) ? '' : ' ') : pre;
    return parts.join(' ');
  }


  /* ---------- the panel ---------- */
  function say(t) { return h('div', '$b3s', t, main); }
  function draw() {
    main.textContent = ''; tEl = null; inEl = null; goalEl = null; stat(); var r;
    if (S.stage === 0) {
      say('What will your Rig be best at? Tap a part, or choose here. You can rebuild it later.');
      var fc = h('div', '$b3f', null, main);
      RW_ORDER.forEach(function (k) { var f = RW_FOCUS[k], b = btn('', S.focus === k ? '$sel' : '', fc, function () { chooseFocus(k); }); b.style.borderColor = f.color; b.setAttribute('data-focus', k); b.setAttribute('aria-pressed', String(S.focus === k)); h('span', null, f.name + ' (' + f.team + ')' + (opts.focus === k ? ' - your Rig now' : ''), b); h('small', null, f.blurb + ' Adds: ' + f.part + '.', b); });
    } else if (S.stage === 1) {
      say('Turn the board until its cut corner matches the gold post in the case. Tap the board to turn it.');
      r = h('div', '$b3r', null, main); btn('Turn board', '$cy', r, turnBoard).setAttribute('data-act', 'rotate'); btn('Seat board', '$go', r, seat).setAttribute('data-act', 'seat');
    } else if (S.stage === 2) say('Hold on each screw. Let go when the bar is green: snug, not forced.');
    else if (S.stage === 3) say(!S.placed ? 'Drag your ' + pn() + ' from the tray onto the white outline.' : !S.polarity['+'] || !S.polarity['-'] ? 'Drag the battery wires to the pads marked + and -. You can solder the other pads in any order.' : 'Hold the iron on a gold pad. Let go when the bar is green: that feeds the solder.');
    else if (S.stage === 4) { say('Drag each plug to its place. Ribbon: the red stripe goes on the side with the white dot (tap the ribbon to turn it over).'); say('Your ' + pn() + ' and the antenna each need the right port.'); }
    else if (S.stage === 5) {
      if (S.fault === 'replace') say('Drag the new capacitor with the right value onto the empty spot. The old one says ' + S.caps[bad].v + '.');
      else {
        r = h('div', '$b3r', null, main); btn('Multimeter', S.tool === 'meter' ? '$sel' : '', r, function () { setTool('meter'); }).setAttribute('data-act', 'tool-meter'); btn('Hot air', S.tool === 'air' ? '$sel' : '', r, function () { setTool('air'); }).setAttribute('data-act', 'tool-air');
        say(S.fault === 'find' ? 'Before first power, test the three capacitors. One of them is dead. Find it, then take it off with hot air.' : 'Measure all three once more. If nothing beeps, power on.');
        h('div', '$b3q', S.tool === 'meter' ? 'Tap a capacitor to measure it.' : 'Hold on the dead capacitor. Let go when the bar is green.', main);
        r = h('div', '$b3r', null, main); btn('Power on', '$go', r, powerOn).setAttribute('data-act', 'power');
      }
    } else if (S.stage === 6) { if (!S.lid) { say('Everything works. Put the lid on, with its keyboard and screen.'); r = h('div', '$b3r', null, main); btn('Put the lid on', '$go', r, putLid).setAttribute('data-act', 'lid'); } else say('Hold on the two case screws. Let go when the bar is green.'); }
    else if (S.stage === 7) {
      goalEl = h('div', '$rwgoal', '', main); goalEl.style.fontSize = '17px';
      var pg = h('div', '$b3q', 'Download page: rigos.img  SHA-256 ' + RW_IMG_OK, main); pg.style.overflowWrap = 'anywhere';
      tEl = h('div', '$rwterm $sc', null, main); tEl.setAttribute('data-act', 'term'); tEl.style.cssText = 'flex:1 1 90px;min-height:90px;max-height:none';
      S.term.lines.forEach(function (l) { h('div', l.c ? '$' + l.c : null, l.t, tEl); });
      if (!S.term.lines.length) out('Your laptop, with the SD card in its reader. Type help if you get stuck.', 'd');
      var row7 = h('div', '$rwin', null, main);
      inEl = h('input', null, null, row7); inEl.setAttribute('data-act', 'cmd'); inEl.setAttribute('aria-label', 'Type a command'); inEl.autocomplete = 'off'; inEl.autocapitalize = 'off'; inEl.spellcheck = false; inEl.setAttribute('autocorrect', 'off'); inEl.type = S.term.mode === 'pass' ? 'password' : 'text';
      btn('Tab', '', row7, function () { inEl.value = complete(inEl.value); inEl.focus(); }).setAttribute('data-act', 'tab'); btn('Enter', '$go', row7, submit).setAttribute('data-act', 'enter');
      inEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); submit(); } else if (e.key === 'Tab') { e.preventDefault(); inEl.value = complete(inEl.value); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); if (S.term.hi > 0) { S.term.hi--; inEl.value = S.term.hist[S.term.hi] || ''; } } else if (e.key === 'ArrowDown') { e.preventDefault(); if (S.term.hi < S.term.hist.length) { S.term.hi++; inEl.value = S.term.hist[S.term.hi] || ''; } }
      });
      setGoal(); tEl.scrollTop = tEl.scrollHeight;
    }
  }
  function submit() {
    if (!live() || !inEl) return; var v = inEl.value; inEl.value = '';
    if (S.term.mode === 'pass') return passEntry(v);
    if (S.term.mode === 'edit') { ib.set('Editor open.', '$soft', 'Change the setting and Save first.'); return; }
    run(v);
  }
  function chooseFocus(k) {
    if (!live() || S.stage !== 0) return; S.focus = k; sfx('correct'); var f = F(); draw();
    ib.set(f.name + ' Rig.', '$good', 'It gets a ' + pn() + '.', { label: 'Start building', act: 'next', fn: function () { S.stage = 1; setup(); draw(); quiet(); } });
  }
  function finish(win) {
    if (S.over) return; S.over = true; stopHolds(); var f = S.focus ? F() : null;
    var res = sh.finish(win, { stars: win ? starsFrom(S.mistakes, sh.hints, true) : 0, correct: S.right, wrong: S.mistakes, best: S.best, embedWin: 'RIG BUILT', embedLose: 'NOT FINISHED',
      line: (f ? f.name + ' Rig' : 'Rig') + '  -  steps done: ' + (win ? 8 : S.stage) + ' of 8  -  mistakes: ' + S.mistakes,
      why: win ? 'Seated, screwed, soldered, wired, repaired, then set up safely: a checked image, a long password, a firewall, updates and no password logins.' : 'Building hardware is about patience: check, then act. Try again; everything you did right still counts in your head.' });
    if (res) res.focus = S.focus;
  }

  /* ---------- keys: arrows choose, Space uses (hold it for screws and solder), Enter presses the yellow button ---------- */
  function onBtn() { var a = document.activeElement, n = S.waiting && ib.el.querySelector('[data-act]'); if (n && !(a && ib.el.contains(a))) return n; return a && a.tagName === 'BUTTON' && sh.ov.contains(a) ? a : null; }
  function pickKey(d) { if (!B || !live()) return; B.key(d); var id = B.keyId(); if (id) ib.set((B.sel ? 'Place: ' : 'Chosen: ') + nameOf(id), '$soft', B.sel ? 'Space puts it there.' : 'Space uses it.'); }
  var K = { ArrowRight: function () { pickKey(1); }, ArrowDown: function () { pickKey(1); }, ArrowLeft: function () { pickKey(-1); }, ArrowUp: function () { pickKey(-1); },
    ' ': function (e) { if (e.repeat) return; var b = onBtn(); if (b) return b.click(); if (B && live()) B.keyDown(); }, Enter: function (e) { if (e.repeat) return; var b = onBtn() || ib.el.querySelector('[data-act]'); if (b) b.click(); } };
  [1, 2, 3, 4].forEach(function (n) { K[n] = function () { chooseFocus(RW_ORDER[n - 1]); }; }); sh.key(K);
  R.on(window, 'keyup', function (e) { if (e.key === ' ' && B) B.keyUp(); });
  function letGo() { if (!S.holding && !S.heating) return; S.holding = false; S.heating = false; S.hot = null; S.temp = 0; if (B) B.release(); } R.on(window, 'blur', letGo); R.on(document, 'visibilitychange', function () { if (document.hidden) letGo(); });

  sh.debug({
    state: function () { return { d3: true, stage: S.stage, focus: S.focus, lives: sh.hearts.n, mistakes: S.mistakes, over: S.over, waiting: S.waiting, rot: S.turn % 4, torque: S.torque, temp: S.temp, cur: S.cur, jid: S.jid, placed: S.placed, step: S.term.step, steps: STEPS.length, mode: S.term.mode, booted: S.term.booted, lid: S.lid, fault: S.fault, tool: S.tool, flip: S.flip, power: S.power, done: S.done, ready: !!(B && begun), sel: B && B.sel, seated: S.seated }; },
    windows: function () { return { tq: TQ, ht: HT }; }, cables: function () { return S.cables.map(function (c) { return { obj: c.obj, kind: c.kind, pin1: c.pin1, right: c.right, done: c.done }; }); },
    bad: function () { return bad; }, need: function () { return S.caps[bad].v; }, spares: function () { return S.spares; }, items: function () { return items().map(function (i) { return i.id; }); }, where: function (id) { return B && B.where(id); }, info: function () { return B && B.info(); }, lose: function () { lost(); },
    steps: function () { return STEPS.map(function (s) { return s.cmd; }); }, joints: function () { return S.joints.map(function (j) { return { id: j.id, pad: j.pad || '', done: j.done }; }); }, lines: function () { return S.term.lines.map(function (l) { return l.t; }); }
  });

  function toClassic() { if (sh.destroyed || S.over) return; S.over = true; var o = {}; for (var k in opts) o[k] = opts[k]; if (S.focus) o.focus = S.focus; sh.destroy(true); classic(o); }
  function lost() { if (S.over || sh.destroyed) return; if (!begun) return toClassic(); S.waiting = true; stopHolds(); ib.set('The 3D picture stopped on this device.', '$bad', 'You can build the same Rig on the classic bench. It starts again from the first step.', { label: 'Open the classic bench', act: 'classic', fn: toClassic }); }
  function begin() { if (!sh.started || begun || sh.destroyed) return; if (ready < 0) return toClassic(); if (!ready) return;
    try { B = window.NSRig3D(canvas, { still: reduced() || !!(window.NS_POLISH && NS_POLISH.still && NS_POLISH.still()), FOCUS: RW_FOCUS }); } catch (e) { B = null; return toClassic(); }
    B.on = { tap: onTap, down: onDown, up: onUp, drop: onDrop, lost: lost }; begun = true; if (wait.parentNode) wait.parentNode.removeChild(wait); draw(); quiet(); lw = 0; }
  loadEngine(function (ok) { if (sh.destroyed) return; ready = ok ? 1 : -1; begin(); });
  var cover = sh.intro('Rig Workshop', [
    'Build your own Rig by hand on a real bench: seat the board, drive the screws, solder, connect the cables, find the dead part and replace it.',
    'Then set up its operating system by typing the commands yourself.',
    'Each mistake costs a heart and tells you why (' + lives + ' hearts). Drag an empty spot to look around, pinch to zoom. Keys: arrows choose, Space uses.'
  ], begin);
  var cb2 = btn('Use the simple 2D bench', '', cover, toClassic); cb2.setAttribute('data-act', 'classic');
  stat();
}

  window.NSGames = window.NSGames || {};
  if (window.NSGames.rigworkshop) { window.NSRigClassic = window.NSGames.rigworkshop; window.NSGames.rigworkshop = Object.assign({}, window.NSRigClassic, { start: start }); }
})();

/* ---- pd1_deck.js ---- */
/* Duel deck: five terms per chapter, taken from that chapter's lesson cards. "term|short meaning". Used by the duel mini-games (pd3), never shown before its chapter is reached. */
window.NS_DECK = (function () {
  const T = `
1|Network|Two or more devices joined so they can share data
1|Malware|Software made to harm: steal, spy, lock or attack
1|Router|The box that links home devices to the internet
1|Device|Anything that computes: a phone, a laptop, a TV
1|Disconnect|The first step when a device acts infected
2|Firewall|Allows or blocks traffic by rule
2|WPA3|The newest and strongest home Wi-Fi security
2|Firmware|The software inside a router that needs updates
2|Default login|A factory name and password anyone can look up
2|Guest network|A separate Wi-Fi for visitors and gadgets
3|Backup|A spare copy of your files, kept for a bad day
3|Off-site|A copy stored in a different building or city
3|Restore test|Proof that a spare copy really works
3|Privacy settings|Controls who sees your posts and location
3|Offline copy|Cannot be reached by malware: it is unplugged
4|Phishing|A fake message that wants your login or money
4|Urgency|Pressure to act fast, a common scam sign
4|Sender address|Check this before you trust an email
4|Attachment|A file in a message that may hide malware
4|Domain|The part of a web address right before the first slash
5|Passphrase|Three or four random words used as a password
5|Password manager|Makes, stores and fills in unique passwords
5|Reuse|One password on many sites: one leak opens all
5|Unique|What every account's password should be
5|Leak|Stolen passwords spread online: time to change yours
6|MFA|A second proof after your password
6|Passkey|A login that only works on the real site
6|Security key|A small physical device that proves it is you
6|Prompt bombing|Spamming approval requests until you tap yes
6|Recovery code|A one-time way back in if you lose your phone
7|Breach|When a site's data is stolen by attackers
7|Credential stuffing|Trying leaked logins on many other sites
7|Botnet|Many hijacked devices under one attacker's control
7|Login log|The list of recent sign-ins to check
7|Session|How long a site keeps you signed in
8|Social engineering|Tricking people instead of computers
8|Vishing|A scam made by phone call
8|Smishing|A scam sent by text message
8|Pretexting|A made-up story that makes a request seem normal
8|Gift card|A payment no real bank or office asks for
9|Virus|Hides in a file and spreads when someone runs it
9|Worm|Spreads by itself across a network
9|Trojan|Pretends to be useful, hides something harmful
9|Spyware|Secretly records what you type, see or say
9|Ransomware|Encrypts files and demands payment
10|Patch|An update that closes a security hole
10|Antivirus|Scans files and watches for bad behaviour
10|App store|A safer place to get programs: they are checked
10|Permission|What an app is allowed to use, like the camera
10|End of support|When an old device gets no more updates
11|Stalkerware|Secretly tracks a person's phone and messages
11|Screen lock|Keeps a lost phone closed to strangers
11|Factory reset|Wipes a phone back to how it was sold
11|Public Wi-Fi|A shared network not suited to banking
11|Location access|A permission a torch app never needs
12|IoT|Everyday things with a computer and a connection
12|Smart camera|Can watch your home for you, or for a stranger
12|Factory PIN|The code on every gadget box: change it first
12|Network split|Keeping gadgets away from your laptop and files
12|Sensor|Measures something, like heat or movement
13|Shell|A place where you type commands
13|grep|Prints the lines that match a pattern
13|Pipe|Sends one command's output into the next
13|Hidden file|Its name starts with a dot
13|find|Hunts for files by name
14|chmod|Changes who can read, write or run a file
14|chown|Changes the owner of a file
14|sudo|Runs one command as the administrator
14|Group|Many users who share the same access
14|Least privilege|Give only the access that is needed
15|CTF|Legal practice puzzles with hidden answers
15|Flag|The secret text you find to prove you solved it
15|Caesar cipher|Shifts every letter by a fixed number
15|Password guessing|Many failed logins from one address
15|Base64|Text encoding that hides nothing: anyone can decode it
16|IP address|A number that lets data find a device
16|Port|A numbered door where one service listens
16|DNS|Turns a name into an address
16|Private address|Only works inside your own network
16|Port scan|Checking which doors are open, with permission
17|Packet|A small piece of data travelling on a network
17|TCP|Sets up a connection and checks the order
17|UDP|Fast sending with no check that it arrived
17|Capture|A recording of network traffic
17|Plain text|Data anyone on the path can read
18|Evil twin|A fake access point with a familiar name
18|HTTPS|Wraps a web connection in TLS
18|VPN|Sends your traffic through an encrypted tunnel
18|Man in the middle|Sits between you and a site, reading or changing data
18|Certificate warning|The name, date or issuer does not match: stop
19|Default deny|If no rule matches, the traffic is blocked
19|First match|The firewall stops at this rule and reads no further
19|Zone|One part of a network, like cameras or guests
19|Segmentation|Splitting a network so damage stays small
19|Rule test|Checking what must pass and what must not
20|Hash|A fixed-size fingerprint of any data
20|SHA-256|A common, trusted fingerprint function
20|Salt|Random text added before a password is hashed
20|AES|Uses one shared secret key to lock and unlock
20|Collision|Two different inputs with the same fingerprint
21|Public key|The half of a key pair you can share
21|Private key|The half of a key pair you must never share
21|Signature|Shows who made a file and that it did not change
21|CA|An authority that signs certificates
21|Revocation|Cancelling a key or certificate that was stolen
22|Brute force|Trying every possible key
22|Frequency analysis|Breaking a cipher by counting letters
22|One-time pad|Unbreakable only if its key is never used twice
22|MD5|An old hash with known collisions: avoid it
22|Substitution|Swaps each letter for another: easy to break
23|Scope|The list of exactly what you may test
23|Rules of engagement|How you may test, and when to stop
23|Bug bounty|A public offer to pay for reported flaws
23|Disclosure|Telling the owner about a flaw, privately
23|Written permission|What makes a test legal
24|OSINT|Facts gathered from public sources
24|Metadata|Hidden data about a file, like time or place
24|Footprint|Everything the internet can show about you
24|Lead|A clue worth checking, not yet proof
24|Geotag|The place a photo was taken, stored inside it
25|SQL injection|Typed text that changes a database query
25|XSS|A script typed into a page that others then run
25|Prepared statement|Keeps typed text apart from the query
25|Output encoding|Makes the browser show text, not run it
25|Allow-list|Accept only what is known to be valid
26|Authentication|Proving who you are
26|Authorisation|Checking what you may do
26|IDOR|Changing a number in a link shows someone else's data
26|API|How apps ask a server for data
26|Status 403|The server knows you, but says no
27|Recon|Looking carefully before touching anything
27|Evidence|The exact request, the answer and the time
27|Finding|One flaw, with its risk and its fix
27|Retest|Checking that a fix really works
27|Pentest|A planned attack the owner has agreed to
28|Log|A record of what a system did and when
28|Timeline|Events from many sources in time order
28|Chain of custody|Who held the evidence, when, and what they did
28|Clock offset|The gap to correct before joining two logs
28|Planted evidence|A false record left to mislead you
29|SOC|The team that watches a network day and night
29|SIEM|Collects logs in one place and raises alerts
29|Triage|Close it, watch it or escalate it
29|Alert fatigue|Too many false alarms: people stop looking
29|Escalate|Pass a serious case up, early and clearly
30|IOC|A known bad address, domain or file hash
30|Beaconing|Malware calling home on a steady timer
30|Detection rule|A condition that raises an alert when it matches
30|Tuning|Adjusting a noisy rule so people still trust it
30|False positive|An alert about something harmless
31|Containment|Cutting infected machines off, first of all
31|Ransom note|Asks for money: keep it as evidence
31|Recovery|Clean first, restore, test, then reconnect
31|Offline backup|What decides how bad a ransomware day gets
31|Decryption key|What paying does not guarantee you will get
32|Root cause|The real reason an incident was possible
32|Impact|Who was affected, for how long, what was lost
32|Lessons learned|Specific changes so it cannot happen again
32|Summary|The short start of a report: what and how it ended
32|Incident report|Turns what you did into something others can use
33|Tailgating|Following someone through a door they opened
33|Badge|Opens only the doors its owner needs
33|Visitor list|Checked before a stranger gets a pass
33|Propped door|A habit that defeats every lock
33|Escort|Someone who walks with each visitor
34|Static analysis|Studying a file without running it
34|Magic number|The first bytes that show a file's real type
34|Strings|Readable text found inside a program
34|Packer|Squeezes and scrambles a program to hide it
34|Entropy|A high value hints that data is packed
35|Sandbox|A throwaway machine to run a sample in
35|Dynamic analysis|Watching what a program really does
35|Snapshot|A saved state you can go back to
35|Process|A program that is running right now
35|Defanged link|Dots in brackets, so nobody clicks it
36|Register|A tiny box in a processor that holds one number
36|Debugger|Pauses a program so you can look inside
36|Breakpoint|The line where you ask a program to stop
36|Loop|A jump that goes back and repeats
36|Branch|Where a program can go two ways
37|Supply chain|Attacking what the target already trusts
37|Typosquatting|A package named one letter from the real one
37|SBOM|The list of every part inside a program
37|Staged rollout|Updating a few machines before all of them
37|Vendor|The company that makes what you install
38|Single sign-on|One login that many services trust
38|Token|A signed note that says who signed in
38|Issuer|Who made the token: check it is the real one
38|Expiry|The time after which a token is worthless
38|Audience|The service a token was made for
39|Role|A set of rights people can be given
39|Privilege escalation|Climbing from a small account to a big one
39|Access review|Listing who can do what, every few months
39|Leaver|Their account must be closed the same day
39|Nested group|A group inside a group that hides extra rights
40|Cloud|Computers and storage rented from a provider
40|Bucket|A cloud store for files with an access list
40|Shared responsibility|The provider guards the building, you guard your data
40|Encryption at rest|Makes a stolen copy unreadable
40|Audit log|Who did what and when, turned on beforehand
41|API key|A secret that lets a program use a service
41|Vault|A locked store that hands out secrets safely
41|Rotate|Make a new key and cancel the old one
41|Commit history|Where a deleted secret still lives
41|Environment variable|Keeps a value out of the code file
42|Actuator|Moves something: a valve, a motor, a switch
42|OT network|Runs the machines, kept apart from the office
42|Manual mode|Running a plant by hand, without computers
42|Safety system|Must be running before anything else restarts
42|USB stick|Never plug a found one into a plant computer
43|Deepfake|A made-up video or voice of a real person
43|Call-back rule|Hang up, then ring a number you already have
43|Code word|Agreed in person, to prove it is really family
43|Second channel|Another trusted way to check a message
43|Synthetic voice|Learned from a few minutes of recording
44|Prompt injection|Hidden orders in text an AI will read
44|Poisoned data|False text planted where an AI will learn it
44|Human approval|Needed before an AI does something big
44|Untrusted text|Data for an assistant to read, never orders
44|Hallucination|A confident AI answer that is simply wrong
45|Threat hunting|Searching before any alarm has rung
45|Hypothesis|A specific guess you can test with logs
45|Query|A question you ask a big set of logs
45|Log gap|Missing lines: a clue in itself
45|Technique|A named trick that attackers use again and again
46|Red team|Attacks, to show what a real attacker could do
46|Blue team|Detects and defends
46|Purple team|Both sides share notes and learn faster
46|Control|Something that stops or slows an attack
46|Debrief|The talk after a test, where both sides learn
47|Out-of-band|A channel that does not depend on the broken one
47|Mesh radio|Each radio passes messages on: no tower needed
47|Jamming|Drowning a radio signal in noise
47|Single point of failure|One part that stops everything when it breaks
47|Redundancy|A second part ready when the first one fails
48|Caller ID|Can be faked: never proof of who is calling
48|Defence in depth|Many layers, so one failure is not the end
48|Mantrap|Two doors that never open at the same time
48|Kiosk|A visitor screen that must keep data and code apart
48|Lookalike badge|Why the desk checks the list every time
49|Weak key|Made from the clock or a short number: can be guessed
49|Randomness|What every strong key needs
49|Isolation|Pulling a machine off the network right away
49|Sample|A copy of malware kept for study
49|Immutable backup|A copy nobody can change or delete
50|Break-glass account|For an emergency only, and always checked after
50|Two-person rule|One acts, one checks
50|Just-in-time access|Admin rights for one job, for a short time
50|Master key|The strongest key, so the hardest to use
50|Tamper-proof log|A record that even an admin cannot edit
51|Voice clone|Sounds like someone you love, but is a copy
51|Challenge question|Only the real person knows the answer
51|Liveness check|Asks a face or voice to do something unexpected
51|Emotional pressure|The part of a fake call that stops you thinking
51|Trusted number|Saved long before the strange call came
52|Kill switch|A tested way to stop a system safely
52|Oversight|People who can see and stop what an AI does
52|Boundary|What a system must never be able to do by itself
52|Shutdown plan|Written and practised before you need it
52|Accountability|A named person answers for what a system does`;
  const D = {}; T.trim().split('\n').forEach(l => { const a = l.split('|'); (D[+a[0]] = D[+a[0]] || []).push([a[1], a[2]]); }); return D;
})();

/* ---- pd2_duels.js ---- */
/* Net duels: ten duel mini-games. GENERATED by expansions/duels/build.py from kit.js, kit2.js and duels/part.js. Do not edit here. */
(function () {
  'use strict';
  var P = 'nd-', NAME = 'netduel';
/* ====== KIT (kit.js): shared shell for every Tier 2 mini-game. Do not edit per game; extend in kit2.js or in your part. ======
   gen.py wraps  [header: var P='xx-', NAME='id']  +  kit.js + kit2.js + your part  in one IIFE per game.
   - Every class name written as "$name" (in h(), btn(), CSS strings) becomes P+"name", so games never clash.
   - start(opts): `if (staleCheck()) return;` first, then `var sh = Shell(opts, cfg)`.
   - Shell cfg: {title, lives:n (hearts in the top bar), hint:fn()->text (Bit button), closable, onExit, nested, startText}
   - sh.R (later/every/cancel/on/loop: every timer and listener goes through it, so teardown is total)
   - sh.say(text) Bit bubble, sh.shake(el), sh.flash(el,bad), sh.intro(title,lines,onStart), sh.finish(win,info), sh.destroy()
   - sh.pill(cls) stat chip, sh.hearts.set(n), sh.key({Enter:fn,...}) keyboard map, sh.debug(obj) -> window.__<NAME>Debug
   - end card: sh.finish(win,{stars,correct,wrong,best,line,why,extra:[lines]}) -> onEnd({win,correct,wrong,stars,bestStreak}) once.
   - Keep opts working with ONLY {network, malware, level, onEnd}. */
var FONT = "'VT323','Pixelify Sans',ui-monospace,Menlo,Consolas,monospace";
var isOpen = false, openOv = null, curShell = null;
function cx(s) { return String(s).replace(/\$/g, P); }
function h(tag, cls, text, parent) {
  var e = document.createElement(tag);
  if (cls) e.className = cx(cls);
  if (text != null) e.textContent = text;
  if (parent) parent.appendChild(e);
  return e;
}
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function shuffle(a) {
  a = a.slice();
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function reduced() {
  try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
}
/* safe audio: never throws, works without NSAudio */
function sfx(name) { try { if (window.NSAudio && NSAudio.sfx) NSAudio.sfx(name); } catch (e) { /* ignore */ } }
function jingle(name) { try { if (window.NSAudio && NSAudio.jingle) NSAudio.jingle(name); } catch (e) { /* ignore */ } }
function btn(text, cls, parent, fn) {
  var b = h('button', '$btn ' + (cls || ''), text, parent);
  b.type = 'button';
  if (fn) b.addEventListener('click', function (e) { sfx('tap'); fn(e); });
  return b;
}
function bitFace(parent) { return h('span', '$bface', null, parent); }
/* creature sprite: NSMal animated canvas, else the sprite canvas from opts.malware, else a blank frame. Returns an element. */
function spriteEl(mal, cls, px) {
  mal = mal || {};
  try {
    if (window.NSMal && NSMal.has(mal.kind)) {
      var cv = NSMal.make(mal.kind, px || 64, cls);
      if (cv) return cv;
    }
    if (mal.sprite && mal.sprite.width) {
      var c2 = document.createElement('canvas');
      c2.width = mal.sprite.width; c2.height = mal.sprite.height; c2.className = cx(cls || '');
      c2.getContext('2d').drawImage(mal.sprite, 0, 0);
      return c2;
    }
  } catch (e) { /* fall through */ }
  var b = document.createElement('div');
  b.className = cx((cls || '') + ' $blank');
  return b;
}

var KIT_CSS = [
  '.$ov{position:fixed;left:0;top:0;right:0;bottom:0;z-index:1000;background:#0c1030;color:#eef0fa;font-family:' + FONT + ';font-size:16px;line-height:1.2;display:flex;flex-direction:column;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none;-webkit-tap-highlight-color:transparent;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);box-sizing:border-box}',
  '.$ov *{box-sizing:border-box;font-family:inherit}',
  '.$sc,.$sc *{touch-action:pan-y}',
  '.$sc{overflow-y:auto;overflow-x:hidden}',
  '.$top{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:3px 10px;background:#20243a;border-bottom:2px solid #343a5c;min-height:42px}',
  '.$ttl{flex:0 1 auto;min-width:0;display:flex;flex-direction:column;line-height:1}',
  '.$tname{font-size:19px;color:#22d3ee;white-space:nowrap}',
  '.$tnet{font-size:13px;line-height:1.1;margin-top:2px;color:#a9b0d0;white-space:normal;max-width:min(46vw,280px)}',
  '.$stat{flex:1 1 auto;min-width:0;display:flex;align-items:center;justify-content:flex-end;gap:10px;font-size:16px;overflow:hidden}',
  '.$pill{font-size:16px;color:#a9b0d0;white-space:nowrap}.$pill b{color:#eef0fa;font-weight:normal}',
  '.$pill.$bad,.$pill.$bad b{color:#ff4a5a}',
  '.$hearts{display:flex;gap:4px;align-items:center}',
  '.$hrt{width:16px;height:15px;background:#ff4a5a;clip-path:polygon(50% 100%,0 40%,0 15%,20% 0,50% 22%,80% 0,100% 15%,100% 40%)}',
  '.$hrt.$lost{background:#343a5c}',
  '.$hrt.$pulse{animation:$popk .45s}',
  '.$main{flex:1 1 auto;min-height:0;position:relative;display:flex}',
  '.$btn{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:5px 12px;border-radius:6px;border:2px solid #343a5c;background:#343a5c;color:#eef0fa;font-family:inherit;font-size:17px;line-height:1.1;text-align:center;cursor:pointer;margin:0;touch-action:manipulation}',
  '.$btn:active{filter:brightness(1.3)}',
  '.$btn:focus-visible{outline:2px solid #22d3ee;outline-offset:1px}',
  '.$btn[disabled]{opacity:.45;cursor:default}',
  '.$go{background:#ffd60a;border-color:#ffd60a;color:#23263a}',
  '.$cy{background:#0e4f5c;border-color:#22d3ee}',
  '.$dng{background:#5a1f2c;border-color:#ff4a5a}',
  '.$grn{background:#174a30;border-color:#3fbf7a}',
  '.$mini{min-height:32px;padding:2px 8px;font-size:15px}',
  '.$bitb{flex:0 0 auto;min-height:36px;padding:2px 10px 2px 6px;gap:6px;border-color:#22d3ee;background:#0e2f46}',
  '.$bface{position:relative;display:inline-block;width:20px;height:20px;background:#22d3ee;border-radius:3px}',
  '.$bface:before,.$bface:after{content:"";position:absolute;top:6px;width:4px;height:6px;background:#0c1030}',
  '.$bface:before{left:4px}.$bface:after{right:4px}',
  '.$bub{position:absolute;right:8px;top:48px;z-index:9;max-width:min(380px,72%);background:#fbfbf4;border:2px solid #35508f;border-radius:6px;padding:6px 10px;color:#23263a;font-size:16px;display:none;touch-action:manipulation}',
  '.$bub.$on{display:block;animation:$popk .35s}',
  '.$bub b{color:#0e7490;font-weight:normal}',
  '.$card{background:#fbfbf4;border:2px solid #35508f;border-radius:6px;color:#23263a;padding:8px 10px}',
  '.$pan{background:#20243a;border:2px solid #343a5c;border-radius:6px}',
  '.$bar{height:12px;border-radius:6px;background:#0c1030;border:2px solid #343a5c;overflow:hidden;position:relative}',
  '.$bar>i{display:block;height:100%;background:#3fbf7a;transition:width .25s}',
  '.$cover{position:absolute;left:0;top:0;right:0;bottom:0;z-index:7;background:#0c1030;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:10px;text-align:center;overflow-y:auto;touch-action:pan-y}',
  '.$cover *{touch-action:pan-y}',
  '.$icard{background:#fbfbf4;border:2px solid #35508f;color:#23263a;border-radius:6px;padding:10px 16px;max-width:540px;width:100%;display:flex;flex-direction:column;gap:6px;text-align:left}',
  '.$icard .$ih{font-size:23px;color:#35508f}',
  '.$icard p{margin:0;font-size:17px}',
  '.$row{display:flex;align-items:center;gap:10px;justify-content:center}',
  '.$sprs{width:48px;height:48px;image-rendering:pixelated;flex:0 0 auto;border:2px solid #343a5c;border-radius:6px;background:#0c1030}',
  '.$blank{display:block}',
  '.$endt{font-size:clamp(26px,7vw,46px);line-height:1}',
  '.$endt.$win{color:#3fbf7a}.$endt.$lose{color:#ff4a5a}',
  '.$q{font-size:18px}',
  '.$why{max-width:560px;font-size:16px;color:#a9b0d0}',
  '.$xtra{max-width:560px;font-size:16px;color:#c792ff}',
  '.$stars{display:flex;gap:10px}',
  '.$star{width:40px;height:40px;background:#343a5c;clip-path:polygon(50% 0,62% 36%,100% 38%,70% 60%,80% 100%,50% 76%,20% 100%,30% 60%,0 38%,38% 36%)}',
  '.$star.$got{background:#ffd60a;animation:$starq .5s both}',
  '.$shk{animation:$shk .4s}',
  '@keyframes $shk{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}',
  '@keyframes $popk{0%{transform:scale(.9);opacity:.3}60%{transform:scale(1.05)}100%{transform:scale(1);opacity:1}}',
  '@keyframes $starq{0%{transform:scale(0) rotate(-40deg);opacity:0}70%{transform:scale(1.3) rotate(8deg);opacity:1}100%{transform:scale(1) rotate(0);opacity:1}}',
  '@keyframes $blink{0%,100%{opacity:1}50%{opacity:.3}}',
  '@keyframes $flash{0%{box-shadow:0 0 0 0 rgba(63,191,122,0)}35%{box-shadow:0 0 14px 4px rgba(63,191,122,.9)}100%{box-shadow:0 0 0 0 rgba(63,191,122,0)}}',
  '@keyframes $flashr{0%{box-shadow:0 0 0 0 rgba(255,74,90,0)}35%{box-shadow:0 0 14px 4px rgba(255,74,90,.9)}100%{box-shadow:0 0 0 0 rgba(255,74,90,0)}}',
  '@media (prefers-reduced-motion:reduce){.$ov *{animation:none!important;transition:none!important}}',
  '@media (max-height:400px){.$top{min-height:38px;padding:2px 8px}.$cover{gap:6px;padding:6px}.$icard{padding:8px 12px;gap:4px}.$icard p{font-size:16px}.$icard .$ih{font-size:20px}.$endt{font-size:30px}.$star{width:34px;height:34px}.$q{font-size:17px}.$why,.$xtra{font-size:15px}}',
  '@media (max-height:260px){.$top{min-height:34px}.$tnet{display:none}}'
].join('\n');

var partCss = '';
function injectCss(extra) {
  var id = P + 'style';
  var old = document.getElementById(id);
  if (old) return;
  var s = document.createElement('style');
  s.id = id;
  s.textContent = cx(KIT_CSS + '\n' + (extra || '') + '\n' + (partCss || ''));
  document.head.appendChild(s);
}

/* Resource registry: every timer, frame loop and listener goes through here so teardown is total. */
function Reg() {
  var dead = false, T = [], I = [], L = [], loops = [], raf = 0, last = 0;
  function tick(ts) {
    if (dead) return;
    raf = requestAnimationFrame(tick);
    var dt = last ? Math.min(0.1, (ts - last) / 1000) : 0.016;
    last = ts;
    for (var i = 0; i < loops.length; i++) loops[i](dt, ts);
  }
  return {
    later: function (fn, ms) { var id = setTimeout(function () { if (!dead) fn(); }, ms); T.push(id); return id; },
    every: function (fn, ms) { var id = setInterval(function () { if (!dead) fn(); }, ms); I.push(id); return id; },
    cancel: function (id) { clearTimeout(id); clearInterval(id); },
    on: function (t, ev, fn, o) { t.addEventListener(ev, fn, o); L.push([t, ev, fn, o]); },
    loop: function (fn) { loops.push(fn); if (!raf) raf = requestAnimationFrame(tick); },
    clear: function () {
      dead = true;
      T.forEach(clearTimeout); I.forEach(clearInterval);
      if (raf) cancelAnimationFrame(raf);
      L.forEach(function (x) { x[0].removeEventListener(x[1], x[2], x[3]); });
      T = []; I = []; L = []; loops = [];
    },
    get dead() { return dead; }
  };
}

/* Call first in start(): true = a live game is already open (do nothing). A previous overlay that was removed from the
   page without a normal close is cleaned up here so the game can start again. */
function staleCheck() {
  if (curShell && !curShell.destroyed) {
    if (curShell.ov && curShell.ov.parentNode) return true;
    curShell.destroy(true);
  }
  if (isOpen && openOv && openOv.parentNode) return true;
  isOpen = false; openOv = null; curShell = null;
  return false;
}

/* The common frame: overlay, top bar with Bit hint button, intro card, end screen, teardown. */
function Shell(opts, cfg) {
  var R = Reg();
  var mal = opts.malware || {};
  var S = { R: R, done: false, started: false, destroyed: false, hints: 0, onDestroy: [], bubT: 0, opts: opts, cfg: cfg, mal: mal };
  curShell = S;
  isOpen = true;
  var ov = S.ov = openOv = h('div', '$ov');
  ov.setAttribute('data-game', NAME);
  if (cfg.nested || opts.nested) ov.style.zIndex = '1001';
  var top = S.top = h('div', '$top', null, ov);
  var tt = h('div', '$ttl', null, top);
  h('span', '$tname', cfg.title, tt);
  h('span', '$tnet', opts.network || '', tt).title = opts.network || '';
  S.stat = h('div', '$stat', null, top);
  if (cfg.lives) {
    var hw = h('div', '$hearts', null, S.stat);
    hw.setAttribute('data-lives', String(cfg.lives));
    var hs = [];
    for (var hi = 0; hi < cfg.lives; hi++) hs.push(h('i', '$hrt', null, hw));
    S.hearts = {
      n: cfg.lives, max: cfg.lives,
      set: function (n) {
        var was = this.n;
        this.n = clamp(n, 0, this.max);
        hw.setAttribute('data-lives', String(this.n));
        hs.forEach(function (e, i) {
          e.className = cx('$hrt' + (i >= S.hearts.n ? ' $lost' : ''));
          if (i === S.hearts.n && S.hearts.n < was && !reduced()) { e.classList.add(P + 'pulse'); }
        });
      }
    };
  }
  S.pill = function (cls) { var e = h('span', '$pill ' + (cls || ''), null, S.stat); return e; };
  var bit = S.bitBtn = h('button', '$btn $bitb', null, top);
  bit.type = 'button';
  bit.setAttribute('data-act', 'hint');
  bitFace(bit);
  h('span', null, 'Hint', bit);
  if (cfg.closable || opts.embedded) {
    /* Exit: the game's own handler, or by default end the game as not solved (onEnd once, overlay removed) */
    S.exitBtn = btn('Exit', '', top, function () {
      if (cfg.onExit) return cfg.onExit();
      if (S.done || S.destroyed) return;
      S.done = true;
      S.destroy();
      if (typeof opts.onEnd === 'function') opts.onEnd({ win: false, exited: true, stars: 0 });
    });
    S.exitBtn.style.minHeight = '36px';
    S.exitBtn.setAttribute('data-act', 'exit');
  }
  S.main = h('div', '$main', null, ov);
  var bub = S.bub = h('div', '$bub', null, ov);
  S.say = function (text, ms) {
    bub.textContent = '';
    h('b', null, 'Bit: ', bub);
    bub.appendChild(document.createTextNode(text));
    bub.classList.add(P + 'on');
    R.cancel(S.bubT);
    S.bubT = R.later(function () { bub.classList.remove(P + 'on'); }, ms || 7000);
  };
  bub.addEventListener('click', function () { bub.classList.remove(P + 'on'); });
  bit.addEventListener('click', function () {
    if (!S.started || S.done) return;
    sfx('tap');
    S.hints++;
    S.say(cfg.hint ? cfg.hint() : 'Look closely at the clues.', 8000);
    if (S.onHint) S.onHint();
  });
  S.shake = function (el) {
    if (!el || reduced()) return;
    el.classList.remove(P + 'shk'); void el.offsetWidth; el.classList.add(P + 'shk');
    R.later(function () { el.classList.remove(P + 'shk'); }, 450);
  };
  S.flash = function (el, bad) {
    if (!el || reduced()) return;
    var c = P + (bad ? 'flashr' : 'flash');
    el.style.animation = 'none'; void el.offsetWidth; el.style.animation = c + ' .6s';
  };

  /* keep the overlay inside the visual viewport (on-screen keyboard) */
  var vv = window.visualViewport;
  function fit() {
    if (!vv) return;
    if (vv.scale && vv.scale > 1.02) return;
    ov.style.height = vv.height + 'px';
    ov.style.bottom = 'auto';
    ov.style.top = vv.offsetTop + 'px';
  }
  if (vv) { R.on(vv, 'resize', fit); R.on(vv, 'scroll', fit); fit(); }

  /* keyboard map: {Enter: fn, ArrowLeft: fn, '1': fn, ...}; fn(e) returns nothing. Ignored while typing in a field,
     before start and after the end (Enter / Space on the end card are handled by finish()). */
  S.keyMaps = [];
  S.key = function (map) { S.keyMaps.push(map); };
  R.on(window, 'keydown', function (e) {
    if (S.destroyed) return;
    var tg = e.target && e.target.tagName;
    var typing = tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT';
    if (S.done) {
      if ((e.key === 'Enter' || e.key === ' ') && S.backBtn && !typing && document.activeElement === document.body) { e.preventDefault(); S.backBtn.click(); }
      return;
    }
    if (!S.started) {
      if ((e.key === 'Enter' || e.key === ' ') && S.startBtn && !typing) { e.preventDefault(); S.startBtn.click(); }
      return;
    }
    if (typing && e.key !== 'Escape') return;
    for (var i = S.keyMaps.length - 1; i >= 0; i--) {
      var f = S.keyMaps[i][e.key];
      if (f) { e.preventDefault(); f(e); return; }
    }
    if (e.key === 'h' || e.key === 'H') { if (!typing) bit.click(); }
  });

  /* debug hook: window.__<NAME>Debug = obj (tests drive games through it); removed on destroy */
  S.debug = function (obj) {
    window['__' + NAME + 'Debug'] = obj;
    S.onDestroy.push(function () { if (window['__' + NAME + 'Debug'] === obj) window['__' + NAME + 'Debug'] = null; });
  };

  /* intro card */
  S.intro = function (title, lines, onStart) {
    var cover = S.cover = h('div', '$cover', null, S.main);
    cover.setAttribute('data-act', 'intro');
    var c = h('div', '$icard', null, cover);
    h('div', '$ih', title, c);
    lines.forEach(function (l) { h('p', null, l, c); });
    var b = btn(cfg.startText || 'Start', '$go', cover, function () {
      if (S.started || S.done) return;
      S.started = true;
      if (cover.parentNode) cover.parentNode.removeChild(cover);
      if (onStart) onStart();
    });
    b.style.minWidth = '180px';
    b.setAttribute('data-act', 'start');
    S.startBtn = b;
    return cover;
  };

  /* silent = true: no onEnd (used when a stale overlay is replaced) */
  S.destroy = function (silent) {
    if (S.destroyed) return;
    S.destroyed = true;
    R.clear();
    if (ov.parentNode) ov.parentNode.removeChild(ov);
    S.onDestroy.forEach(function (f) { try { f(); } catch (e) { /* ignore */ } });
    if (curShell === S) { curShell = null; isOpen = false; openOv = null; }
  };

  /* end screen. info: {stars, line, why, extra:[lines], correct, wrong, best, embedWin, embedLose} */
  S.finish = function (win, info) {
    if (S.done) return S.result;
    S.done = true;
    info = info || {};
    var stars = win ? clamp(info.stars | 0, 1, 3) : 0;
    var result = { win: !!win, correct: info.correct | 0, wrong: info.wrong | 0, stars: stars, bestStreak: info.best | 0 };
    S.result = result;
    var end = h('div', '$cover', null, ov);
    end.style.zIndex = '12';
    end.setAttribute('data-act', 'end');
    end.setAttribute('data-win', win ? '1' : '0');
    var closed = false;
    function back() {
      if (closed) return;
      closed = true;
      S.destroy();
      if (typeof opts.onEnd === 'function') opts.onEnd(result);
    }
    if (opts.embedded) {
      h('div', '$endt ' + (win ? '$win' : '$lose'), win ? (info.embedWin || 'SOLVED') : (info.embedLose || 'NOT SOLVED'), end);
      if (info.line) h('div', '$q', info.line, end);
      if (info.why) h('div', '$why', info.why, end);
      (info.extra || []).forEach(function (t) { h('div', '$xtra', t, end); });
      S.backBtn = btn(opts.backLabel || 'Back', '$go', end, back);
      S.backBtn.style.minWidth = '180px';
      S.backBtn.setAttribute('data-act', 'back');
      return result;
    }
    sfx(win ? 'malware_dissolve' : 'wrong');
    R.later(function () { jingle(win ? 'victory' : 'defeat'); }, win ? 450 : 0);
    h('div', '$endt ' + (win ? '$win' : '$lose'), win ? 'MALWARE REMOVED' : 'IT GOT AWAY', end);
    var row = h('div', '$row', null, end);
    var sp = spriteEl(mal, '$sprs', 64);
    row.appendChild(sp);
    if (sp.mal && win) sp.mal.die();
    h('div', '$q', mal.name || 'Malware', row);
    if (info.line) h('div', '$q', info.line, end);
    if (info.why) h('div', '$why', info.why, end);
    (info.extra || []).forEach(function (t) { h('div', '$xtra', t, end); });
    var sr = h('div', '$stars', null, end);
    sr.setAttribute('data-stars', String(stars));
    for (var n = 0; n < 3; n++) {
      var st = h('div', '$star' + (n < stars ? ' $got' : ''), null, sr);
      if (n < stars) st.style.animationDelay = (0.3 + n * 0.4) + 's';
    }
    h('div', '$q', 'Data shards earned: ' + stars, end);
    S.backBtn = btn('Back to town', '$go', end, back);
    S.backBtn.style.minWidth = '180px';
    S.backBtn.setAttribute('data-act', 'back');
    return result;
  };

  document.body.appendChild(ov);
  return S;
}
/* ---------- end of kit.js ---------- */

/* ====== KIT 2 (kit2.js): shared components built on kit.js ====== 
   Creature(parent, mal, {taunts, compact})  creature panel: sprite, name, mood face, speech bubble
   InfoBar(parent)                            bottom bar: ib.set(headline, '$good'|'$bad'|'$soft', body, {label, fn, act})
   Tabs(parent, [{id,label}], onChange)       tab row, buttons carry data-act="tab-<id>"
   Modal(sh, title, options, onPick, extra)   centred option list over sh.main with number keys and Esc
   Rng(seed)                                   small seeded random for repeatable generated content
   starsFrom(mistakes, hints, win)             default star rule: 0 mistakes and <=1 hint = 3, <=2 = 2, else 1
   fmtTime(sec)                                m:ss */
var KIT2_CSS = [
  '.$cr{min-height:0;min-width:0;background:#20243a;border:2px solid #343a5c;border-radius:6px;padding:6px;display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center;overflow:hidden}',
  '.$crh{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;gap:3px}',
  '.$crs{width:64px;height:64px;image-rendering:pixelated;flex:0 0 auto;border:2px solid #343a5c;border-radius:6px;background:#0c1030}',
  '.$crn{font-size:17px;max-width:100%;overflow-wrap:anywhere}',
  '.$mood{display:flex;align-items:center;gap:6px;font-size:15px;color:#a9b0d0}',
  '.$face{position:relative;width:26px;height:18px;flex:0 0 auto;background:#0c1030;border:2px solid #343a5c;border-radius:4px}',
  '.$face i{position:absolute;top:3px;width:4px;height:4px;background:#eef0fa}',
  '.$face i:nth-child(1){left:3px}.$face i:nth-child(2){right:3px}',
  '.$face b{position:absolute;left:5px;right:5px;bottom:2px;height:2px;background:#eef0fa}',
  '.$m-smug{border-color:#8a3fd0}.$m-smug .$face{border-color:#8a3fd0}',
  '.$m-smug .$face i{height:2px;top:5px;background:#c792ff}',
  '.$m-smug .$face b{height:5px;bottom:1px;background:none;border-bottom:2px solid #c792ff;border-radius:0 0 8px 8px}',
  '.$m-mad{border-color:#ff4a5a}.$m-mad .$face{border-color:#ff4a5a}',
  '.$m-mad .$face i{background:#ff4a5a;height:3px;width:5px}',
  '.$m-mad .$face i:nth-child(1){transform:rotate(28deg)}.$m-mad .$face i:nth-child(2){transform:rotate(-28deg)}',
  '.$m-mad .$face b{height:5px;bottom:1px;background:none;border-top:2px solid #ff4a5a;border-radius:8px 8px 0 0}',
  '.$m-smug .$crs{animation:$smugk 1.1s ease-in-out infinite}',
  '.$m-mad .$crs{animation:$madk .45s 2}',
  '.$crb{flex:1 1 auto;min-height:0;width:100%;overflow:auto;background:#0c1030;border:2px solid #343a5c;border-radius:6px;padding:4px 6px;font-size:16px;color:#c792ff;text-align:left;overflow-wrap:anywhere}',
  '.$crb.$bpop{animation:$popk .35s}',
  '.$info{flex:0 0 auto;display:flex;align-items:center;gap:8px;min-height:50px;background:#20243a;border:2px solid #343a5c;border-radius:6px;padding:5px 8px}',
  '.$itx{flex:1 1 auto;min-width:0;font-size:16px;overflow-wrap:anywhere}',
  '.$hd{display:block;font-size:18px}',
  '.$good{color:#3fbf7a}.$bad{color:#ff4a5a}.$soft{color:#a9b0d0}.$warn{color:#ffb040}',
  '.$info .$go{flex:0 0 auto;min-width:84px}',
  '.$tabs{flex:0 0 auto;display:flex;gap:6px}',
  '.$tab{min-height:34px;padding:2px 14px;font-size:17px;border-radius:6px 6px 0 0}',
  '.$tab.$sel{background:#ffd60a;border-color:#ffd60a;color:#23263a}',
  '.$modal{position:absolute;left:0;top:0;right:0;bottom:0;z-index:8;background:rgba(12,16,48,.86);display:flex;align-items:center;justify-content:center;padding:8px;touch-action:pan-y}',
  '.$mcard{width:min(520px,100%);max-height:100%;overflow-y:auto;background:#fbfbf4;border:2px solid #35508f;border-radius:6px;color:#23263a;padding:10px 12px;display:flex;flex-direction:column;gap:6px}',
  '.$mcard .$mh{font-size:21px;color:#35508f}',
  '.$mcard .$ms{font-size:16px;color:#4a5072}',
  '.$mopt{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;padding:4px 10px;text-align:left;justify-content:flex-start;background:#e4ecff;border-color:#35508f;color:#23263a;font-size:18px}',
  '.$mopt small{display:block;font-size:14px;color:#4a5072}',
  '.$mopt .$mk{flex:0 0 auto;min-width:22px;height:22px;border-radius:4px;background:#35508f;color:#fff;font-size:16px;display:flex;align-items:center;justify-content:center}',
  '.$mopt.$ok{background:#dcf4e6;border-color:#1f8a52}.$mopt.$no{background:#ffe0e4;border-color:#d63a4a}',
  '@keyframes $smugk{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(-5deg)}}',
  '@keyframes $madk{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}',
  '@media (max-height:400px){.$crs{width:48px;height:48px}.$info{min-height:44px;padding:4px 8px}.$tab{min-height:30px}.$mopt{min-height:40px}}'
].join('\n');
partCss += '\n' + KIT2_CSS;

var TAUNTS = {
  start: ['Let me see you try.', 'Your network is my playground.'],
  good: ['Argh! How did you see that?', 'Fine. Lucky guess.', 'Hmph. I will try harder.'],
  bad: ['Ha! You missed it.', 'Too easy. Thanks!', 'Delicious. More mistakes?'],
  hurt: ['Hey! That one was fine.', 'Seeing things now?'],
  win: ['No! My plan...'], lose: ['Mine. All mine.']
};

function Creature(parent, mal, o) {
  o = o || {};
  var T = o.taunts || TAUNTS;
  var C = { name: mal.name || 'Malware' };
  var el = C.el = h('div', '$cr', null, parent);
  var head = h('div', '$crh', null, el);
  C.sprite = spriteEl(mal, '$crs', o.px || 64);
  head.appendChild(C.sprite);
  h('div', '$crn', C.name, head);
  var mood = h('div', '$mood', null, head);
  var face = h('div', '$face', null, mood);
  h('i', null, null, face); h('i', null, null, face); h('b', null, null, face);
  var moodTx = h('span', null, 'watching', mood);
  var bub = C.bub = h('div', '$crb', null, el);
  C.mood = function (m, word) {
    if (m === 'mad' && C.sprite && C.sprite.mal) C.sprite.mal.hit();
    el.className = cx('$cr' + (m ? ' $m-' + m : ''));
    moodTx.textContent = word || (m === 'smug' ? 'smug' : m === 'mad' ? 'annoyed' : 'watching');
  };
  C.sayText = function (t) {
    bub.textContent = C.name + ': "' + t + '"';
    bub.classList.remove(P + 'bpop'); void bub.offsetWidth; bub.classList.add(P + 'bpop');
  };
  C.say = function (kind) { var a = T[kind] || TAUNTS[kind]; if (a) C.sayText(pick(a)); };
  C.say('start');
  return C;
}

function InfoBar(parent) {
  var el = h('div', '$info', null, parent);
  el.setAttribute('data-bar', 'info');
  return {
    el: el,
    set: function (headline, hcls, body, b) {
      el.textContent = '';
      var tx = h('div', '$itx', null, el);
      if (headline) h('span', '$hd ' + (hcls || ''), headline, tx);
      if (body) h('span', hcls === '$soft' ? '$soft' : null, body, tx);
      if (b) {
        var x = btn(b.label, '$go', el, b.fn);
        if (b.act) x.setAttribute('data-act', b.act);
        return x;
      }
      return null;
    }
  };
}

function Tabs(parent, tabs, onChange) {
  var row = h('div', '$tabs', null, parent), btns = {}, T = { cur: null, row: row };
  tabs.forEach(function (t) {
    var b = btn(t.label, '$tab', row, function () { T.set(t.id); });
    b.setAttribute('data-act', 'tab-' + t.id);
    btns[t.id] = b;
  });
  T.set = function (id) {
    T.cur = id;
    Object.keys(btns).forEach(function (k) { btns[k].className = cx('$btn $tab' + (k === id ? ' $sel' : '')); });
    if (onChange) onChange(id);
  };
  T.show = function (on) { row.style.display = on ? '' : 'none'; };
  return T;
}

/* options: [{text, sub, ok (optional, for styling after a pick), key}] ; onPick(index, option, card). Returns {close, el, mark}. */
function Modal(sh, title, options, onPick, extra) {
  var w = h('div', '$modal', null, sh.main);
  w.setAttribute('data-act', 'modal');
  var c = h('div', '$mcard $sc', null, w);
  h('div', '$mh', title, c);
  if (extra) h('div', '$ms', extra, c);
  var bs = [], map = {}, M = { el: w, btns: bs, closed: false };
  options.forEach(function (o, i) {
    var b = h('button', '$btn $mopt', null, c);
    b.type = 'button';
    h('span', '$mk', String(i + 1), b);
    var tx = h('span', null, null, b);
    tx.appendChild(document.createTextNode(o.text));
    if (o.sub) h('small', null, o.sub, tx);
    b.setAttribute('data-opt', String(i));
    b.addEventListener('click', function () { sfx('tap'); if (!M.closed && onPick) onPick(i, o, M); });
    bs.push(b);
    if (i < 9) map[String(i + 1)] = function () { if (!M.closed && onPick) onPick(i, o, M); };
  });
  map.Escape = function () { if (M.cancel) M.cancel(); };
  sh.key(map);
  M.mark = function (i, ok) { bs[i].classList.add(P + (ok ? 'ok' : 'no')); };
  M.close = function () {
    if (M.closed) return;
    M.closed = true;
    var ix = sh.keyMaps.indexOf(map); if (ix >= 0) sh.keyMaps.splice(ix, 1);
    if (w.parentNode) w.parentNode.removeChild(w);
  };
  return M;
}

/* seeded random: Rng(seed) -> function () in [0,1) */
function Rng(seed) {
  var s = (seed >>> 0) || 1;
  return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
function starsFrom(mistakes, hints, win) {
  if (!win) return 0;
  if (mistakes <= 0 && hints <= 1) return 3;
  if (mistakes <= 1 || (mistakes <= 2 && hints <= 1)) return 2;
  return 1;
}
function fmtTime(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
function lev(a, b) {
  var m = [], i, j;
  for (i = 0; i <= a.length; i++) m[i] = [i];
  for (j = 0; j <= b.length; j++) m[0][j] = j;
  for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++)
    m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return m[a.length][b.length];
}
/* ---------- end of kit2.js ---------- */

/* ====== Net duels: ten small games for netrunner duels (and some wild malware). One arena, one rival, questions and terms only from chapters already taught.
   start(opts): { game:id, rival:{name,sprite}, hero:{name,sprite}, questions:[{q,options,answer,explain}], deck:[[term,meaning]], level:1-5, duel:true, onEnd }
   Without rival/deck (a wild malware hunt) the malware is the rival and the deck comes from NS_DUEL_DATA(). */
partCss += '\n' + [
  '.$a{flex:1 1 auto;min-width:0;min-height:0;display:flex;flex-direction:column;gap:6px;padding:6px 10px}',
  '.$g{flex:1 1 auto;min-height:0;position:relative;display:flex;flex-direction:column;gap:6px;justify-content:center}',
  '.$vs{display:flex;align-items:center;gap:6px;font-size:18px;white-space:nowrap}.$vs canvas{width:34px;height:34px;image-rendering:pixelated;background:#141a3c;border:2px solid #4c5ec4;border-radius:6px}.$vs b{font-weight:normal;font-size:22px;color:#ffe14a}.$vs .$rv canvas{border-color:#ff6a7a}.$vs span{display:inline-flex;align-items:center;gap:5px}',
  '.$qc{background:#fbfbf4;border:2px solid #35508f;border-radius:6px;color:#23263a;padding:8px 12px;font-size:20px;line-height:1.15;text-align:center}',
  '.$op{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px}.$op .$btn{min-height:46px;font-size:18px;background:#262c52;border-color:#4c5ec4;justify-content:flex-start;text-align:left;gap:8px}.$op .$btn i{font-style:normal;color:#8fe3ff}',
  '.$op .$ok{background:#1a5a38;border-color:#3fbf7a}.$op .$no{background:#6a2230;border-color:#ff6a7a}.$op .$gone{visibility:hidden}.$op .$tip{border-color:#22d3ee;box-shadow:0 0 0 2px #22d3ee}',
  '.$tm{height:8px;background:#141a3c;border:1px solid #4c5ec4;border-radius:4px;overflow:hidden}.$tm i{display:block;height:100%;background:#ffe14a;width:100%}',
  '.$a .$info{background:#141a3c}.$a .$info:empty{visibility:hidden}',
  '.$say{font-size:18px;text-align:center;color:#eef0fa;text-shadow:0 1px 0 #0a0a20,1px 0 0 #0a0a20,-1px 0 0 #0a0a20,0 -1px 0 #0a0a20}',
  '.$wrap{display:flex;gap:8px;min-height:0;flex:1 1 auto;align-items:stretch}.$wrap>div{min-width:0}.$grow{flex:1 1 auto;display:flex;flex-direction:column;justify-content:center;gap:6px}',
  /* ladder */ '.$lad{flex:0 0 136px;display:flex;flex-direction:column-reverse;gap:2px;justify-content:center}.$lad div{display:flex;justify-content:space-between;font-size:15px;line-height:1.1;padding:2px 8px;background:#20264e;border-radius:3px;color:#aeb6e0}.$lad .$safe{color:#ffe14a}.$lad .$now{background:#ffd60a;color:#23263a}.$lad .$don{background:#1a5a38;color:#dff5e6}.$lad .$riv{box-shadow:inset 0 0 0 2px #ff6a7a}',
  '.$life{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}.$life .$btn{min-height:40px;font-size:16px}',
  /* flash cards */ '.$fc{position:relative;width:min(430px,100%);height:104px;margin:0 auto;perspective:900px}.$fi{position:absolute;inset:0;transition:transform .35s;transform-style:preserve-3d}.$fi.$fl{transform:rotateY(180deg)}.$ff{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:8px;display:flex;align-items:center;justify-content:center;padding:8px 14px;text-align:center;font-size:26px;background:#fbfbf4;color:#23263a;border:3px solid #35508f}.$fb{transform:rotateY(180deg);background:#e2f6ea;border-color:#1f8a52;font-size:20px}.$stk{position:absolute;inset:0;border-radius:8px;background:#d5daf0;border:3px solid #35508f}',
  /* sticks */ '.$cup{position:relative;height:150px;width:min(560px,100%);margin:0 auto;display:flex;justify-content:center;align-items:flex-end;gap:5px;padding:0 24px 0}.$stick{position:relative;flex:0 1 44px;height:132px;border:2px solid #6e4426;border-radius:5px 5px 0 0;background:#e2b878;color:#4a2a14;font-size:22px;padding:6px 0 0;text-align:center;cursor:pointer;transition:transform .3s;font-family:inherit;touch-action:manipulation}.$stick:focus-visible{outline:3px solid #22d3ee}.$stick.$up{transform:translateY(-22px)}.$stick.$used{opacity:.25;pointer-events:none}.$stick:after{content:"";position:absolute;left:0;right:0;bottom:0;height:22px;background:var(--c,transparent)}.$rim{position:absolute;left:0;right:0;bottom:0;height:58px;background:#a8432e;border:3px solid #5a1c14;border-radius:4px 4px 16px 16px;pointer-events:none;display:flex;align-items:center;justify-content:center;font-size:18px;color:#ffe0a0}',
  /* memory */ '.$mem{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;flex:1 1 auto;min-height:0}.$mc{border:2px solid #4c5ec4;border-radius:6px;background:#2a3470;color:#8fa0f0;font-family:inherit;font-size:30px;padding:4px 6px;line-height:1.08;cursor:pointer;min-height:64px;touch-action:manipulation;overflow:hidden}.$mc.$op1{background:#fbfbf4;color:#23263a;font-size:16px;border-color:#35508f}.$mc.$tt{font-size:19px;color:#0e5a8a}.$mc.$mine{background:#dff5e6;border-color:#3fbf7a}.$mc.$his{background:#ffdfe3;border-color:#ff6a7a}.$mc:focus-visible{outline:3px solid #22d3ee}',
  /* truth */ '.$tf{display:flex;gap:10px}.$tf .$btn{flex:1 1 0;min-height:56px;font-size:24px}.$st{background:#fbfbf4;border:3px solid #35508f;border-radius:8px;color:#23263a;padding:12px 16px;text-align:center;touch-action:none;cursor:grab}.$st b{display:block;font-weight:normal;font-size:27px;color:#0e5a8a}.$st span{font-size:20px}',
  /* rope, catch, wheel */ '.$cv{display:block;margin:0 auto;image-rendering:pixelated;max-width:100%}',
  /* decrypt */ '.$wd{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 5px}.$wd i{font-style:normal;width:26px;height:34px;border-bottom:4px solid #8fe3ff;font-size:29px;line-height:32px;text-align:center;color:#fff;background:#141a3c}.$wd .$sp{background:none;border:0;width:14px}.$kb{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:4px}.$kb .$btn{min-height:42px;padding:0;font-size:21px;background:#262c52;border-color:#4c5ec4}.$kb .$ok{background:#1a5a38}.$kb .$no{background:#4a2030;opacity:.55}',
  /* grid claim */ '.$ttt{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:min(560px,100%);margin:0 auto}.$cell{min-height:62px;border:2px solid #4c5ec4;border-radius:6px;background:#262c52;color:#dfe3fa;font-family:inherit;font-size:17px;line-height:1.05;padding:4px 6px;cursor:pointer;touch-action:manipulation}.$cell.$mine{background:#1a5a38;border-color:#3fbf7a}.$cell.$his{background:#6a2230;border-color:#ff6a7a}.$cell:focus-visible{outline:3px solid #22d3ee}',
  '.$f1 .$qc{font-size:17px;padding:4px 10px}.$f1 .$op{gap:4px}.$f1 .$op .$btn{min-height:36px;font-size:16px;line-height:1.02;padding-top:2px;padding-bottom:2px}.$f1 .$cv{max-height:26vh;width:auto!important}.$f1 .$fc{height:74px}.$f1 .$kb .$btn{min-height:36px}.$f1 .$life .$btn{min-height:34px}.$f1 .$lad div{padding:1px 8px;font-size:14px}.$f1 .$cell{min-height:50px;font-size:16px}',
  '.$f2 .$qc{font-size:16px;line-height:1.02;padding:3px 8px}.$f2 .$op .$btn{min-height:30px;font-size:15px}.$f2 .$cv{max-height:20vh}.$f2 .$say{font-size:15px;line-height:1}.$f2 .$fc{height:62px}.$f2 .$ff{font-size:20px}.$f2 .$fb{font-size:16px}.$f2 .$kb .$btn{min-height:31px;font-size:18px}.$g.$f3{overflow-y:auto;justify-content:flex-start}',
  '@media (max-height:400px){.$a{padding:4px 8px;gap:4px}.$g{gap:4px}.$qc{font-size:18px;padding:6px 10px}.$op .$btn{min-height:42px;font-size:17px}.$op{gap:5px}.$cup{height:128px}.$stick{height:112px}.$rim{height:46px}.$fc{height:88px}}',
  '@media (max-width:560px){.$op{grid-template-columns:minmax(0,1fr)}.$kb{grid-template-columns:repeat(7,minmax(0,1fr))}.$mem{grid-template-columns:repeat(2,minmax(0,1fr))}.$lad{flex-basis:92px}.$vs em{display:none}}'
].join('\n');

var GAMES = {
  ladder: { t: 'Signal Ladder', d: 'Climb the ladder, one question at a time, past the rung your rival reached.', r: ['Every right answer climbs one rung. Climb past the rung marked with your rival to win.', 'A wrong answer drops you to the last safe rung. Two wrong answers end the climb.', 'Three helpers, once each: Filter removes two answers, Ask Bit, Swap the question.'], f: gLadder },
  flash: { t: 'Flash Cards', d: 'Clear your stack of cards before your rival clears theirs.', r: ['A card shows a term. Pick what it means.', 'Right: the card is gone. Wrong: it goes to the bottom, and your rival clears one.', 'Your rival clears cards too. Empty your stack first.'], f: gFlash },
  sticks: { t: 'Stick Draw', d: 'Draw a stick from the cup. Its hidden colour sets the points.', r: ['Pull any stick. The hidden end shows its colour: green 1, blue 2, gold 3 points.', 'Answer the question to keep the points. A red stick costs a point if you miss.', 'Five sticks each. Most points wins.'], f: gSticks },
  memory: { t: 'Memory Match', d: 'Turn cards over and pair each term with its meaning.', r: ['Turn over two cards. A term and its meaning make a pair, and you go again.', 'No pair: your rival has a turn. Watch what they turn over.', 'Five pairs. Three wins it.'], f: gMemory },
  truth: { t: 'True or Fake', d: 'Is the meaning right, or did someone swap it?', r: ['A term with a meaning. Is it true or fake?', 'Tap a button, or swipe the card: right for true, left for fake.', 'Eight cards. Beat your rival\'s score.'], f: gTruth },
  tug: { t: 'Firewall Tug', d: 'A tug of war. Every right answer pulls the rope.', r: ['A right answer pulls the rope one step. A quick one pulls two.', 'Your rival pulls all the time, and a wrong answer lets the rope slip.', 'Pull the flag over your line to win.'], f: gTug },
  decrypt: { t: 'Decrypt', d: 'Find the hidden word, letter by letter, from its meaning.', r: ['Read the meaning. Find the word one letter at a time.', 'Six wrong letters and the word is lost.', 'Solve two of three words to win.'], f: gDecrypt },
  grid: { t: 'Grid Claim', d: 'Three in a row, and every square is a question.', r: ['Pick a square and answer its question to claim it.', 'Your rival claims one after you.', 'Three in a row wins. If the grid fills up, most squares wins.'], f: gGrid },
  wheel: { t: 'Packet Wheel', d: 'Spin, answer, then bank it or risk it.', r: ['Spin the wheel, then answer to add the points to your pot.', 'Bank the pot to keep it, or spin again for more. A wrong answer empties the pot.', 'First to 100 banked points wins.'], f: gWheel },
  rain: { t: 'Packet Catch', d: 'Move Bit under the packet that fits the meaning.', r: ['Read the meaning. Three packets fall, one of them fits.', 'Tap a lane (or use the arrow keys) to move Bit under the right one.', 'Catch six before three get past you.'], f: gRain }
};
var AI = [0, .42, .48, .54, .6, .66];

function start(opts) {
  opts = opts || {};
  if (staleCheck()) return;
  injectCss();
  var id = GAMES[opts.game] ? opts.game : 'ladder', G = GAMES[id], data = (window.NS_DUEL_DATA && (!opts.deck || !opts.questions)) ? NS_DUEL_DATA() : {};
  var riv = opts.rival || { name: (opts.malware || {}).name || 'Rival', mal: opts.malware }, hero = opts.hero || data.hero || { name: 'You' };
  var o2 = {}; for (var k in opts) o2[k] = opts[k]; if (opts.duel) { o2.embedded = true; o2.backLabel = opts.backLabel || 'Back to the road'; }
  var sh = Shell(o2, { title: G.t, hint: function () { return A.hint ? A.hint() : 'Read it twice. The rival is fast, not careful.'; }, closable: true }), R = sh.R;
  var lv = clamp(opts.level | 0 || 1, 1, 5); if (!opts.duel) lv = clamp(Math.ceil((opts.level | 0 || 1) / 6), 1, 5);
  var qs = shuffle((opts.questions && opts.questions.length >= 8 ? opts.questions : data.questions) || []), qi = 0, deck = shuffle(opts.deck || data.deck || []), di = 0;
  var A = { sh: sh, R: R, lv: lv, ai: AI[lv], ok: 0, bad: 0, streak: 0, best: 0, over: false, keys: {}, riv: riv, hero: hero, wild: !opts.duel };
  A.q = function () { if (qi >= qs.length) { qs = shuffle(qs); qi = 0; } return qs[qi++]; };
  A.cards = function (n) { var out = [], seen = {}; for (var g = 0; g < deck.length * 2 && out.length < n; g++) { if (di >= deck.length) { deck = shuffle(deck); di = 0; } var c = deck[di++]; if (!seen[c[0]]) { seen[c[0]] = 1; out.push(c); } } return out; };
  A.others = function (c, n, f) { return shuffle(deck.filter(function (d) { return d[0] !== c[0] && (!f || f(d)); })).slice(0, n); };
  /* header: hero and rival with their scores */
  var vs = h('div', '$vs', null, sh.stat);
  function face(p, cls) { var s = h('span', cls, null, vs), c = null; try { if (p.sprite && p.sprite.width) { c = document.createElement('canvas'); c.width = c.height = 34; var x = c.getContext('2d'), w = p.sprite.width, hh = p.sprite.height, z = Math.min(w, hh) * (p.head || .72); x.imageSmoothingEnabled = false; x.drawImage(p.sprite, (w - z) / 2, hh * (p.top || .06), z, z, 0, 0, 34, 34); } else if (p.mal) c = spriteEl(p.mal, '', 34); } catch (e) { c = null; } return { s: s, c: c }; }
  var f1 = face(hero, ''), s1 = h('b', null, '0', null), f2, s2 = h('b', null, '0', null); if (f1.c) f1.s.appendChild(f1.c); f1.s.appendChild(s1); h('em', null, 'vs', vs).style.cssText = 'font-style:normal;color:#aeb6e0'; f2 = face(riv, '$rv'); f2.s.appendChild(s2); if (f2.c) f2.s.appendChild(f2.c); h('em', null, riv.name, f2.s).style.cssText = 'font-style:normal;color:#ffc2c8;max-width:110px;overflow:hidden;text-overflow:ellipsis';
  A.score = function (a, b) { s1.textContent = a; s2.textContent = b; vs.setAttribute('data-score', a + ':' + b); };
  var box = h('div', '$a', null, sh.main); A.g = h('div', '$g', null, box); A.bar = InfoBar(box); A.bar.el.textContent = '';
  A.quiet = function () { A.bar.el.textContent = ''; };
  A.clear = function () { A.g.textContent = ''; fitCls(0); fitT = 0; A.keys = {}; A.stopTimer(); };
  A.mark = function (ok) { if (ok) { A.ok++; A.streak++; A.best = Math.max(A.best, A.streak); sfx('correct'); } else { A.bad++; A.streak = 0; sfx('wrong'); } };
  A.next = function (head, cls, body, fn, label) { A.nextFn = fn; A.bar.set(head, cls, body, { label: label || 'Next', act: 'next', fn: function () { if (A.over || A.nextFn !== fn) return; A.nextFn = null; A.quiet(); fn(); } }); };
  /* one countdown at a time; it stands still while a card is being read */
  var tmr = null; A.stopTimer = function () { tmr = null; };
  A.timer = function (host, sec, fn) { var e = h('div', '$tm', null, host), i = h('i', null, null, e); tmr = { t: sec, n: sec, i: i, fn: fn }; return tmr; };
  /* nothing may cover the Next button: when a card is taller than its space, the parts shrink in steps, and as a last step the space scrolls */
  var fitT = 0, fitN = 0, fitH = 0, fitCls = function (n) { fitN = n; [1, 2, 3].forEach(function (i) { A.g.classList.toggle(P + 'f' + i, n >= i); }); };
  A.fit = function () { var hh = A.g.clientHeight; if (Math.abs(hh - fitH) > 60) { fitH = hh; fitCls(0); } for (var i = 0; i < 3 && fitN < 3; i++) { var b = A.g.getBoundingClientRect(), t = 1e9, u = -1e9; [].forEach.call(A.g.children, function (c) { var r = c.getBoundingClientRect(); if (!r.height || getComputedStyle(c).position === 'absolute') return; t = Math.min(t, r.top); u = Math.max(u, r.bottom); }); if (u - t <= b.height + 1) break; fitCls(fitN + 1); } };
  A.ticks = []; R.loop(function (dt) { if (A.over || !sh.started) return; fitT -= dt; if (fitT <= 0) { fitT = .12; A.fit(); } if (tmr) { tmr.t -= dt; tmr.i.style.width = clamp(tmr.t / tmr.n * 100, 0, 100) + '%'; if (tmr.t <= 0) { var f = tmr.fn; tmr = null; f(); } } for (var i = 0; i < A.ticks.length; i++) A.ticks[i](dt); });
  /* the shared question card: cb(ok) after the player has read the explanation */
  A.ask = function (host, o, cb) {
    o = o || {}; var q = o.q || A.q(), done = false, ord = shuffle([0, 1, 2, 3].slice(0, q.options.length)); A.cur = q;
    if (o.lead) h('div', '$say', o.lead, host); var card = h('div', '$qc', q.q, host); card.setAttribute('data-q', '1'); var op = h('div', '$op', null, host), bs = {};
    ord.forEach(function (oi, n) { var b = h('button', '$btn', null, op); b.type = 'button'; h('i', null, String(n + 1), b); h('span', null, q.options[oi], b); b.setAttribute('data-o', oi); b.addEventListener('click', function () { pickO(oi); }); bs[oi] = b; A.keys[String(n + 1)] = function () { pickO(oi); }; });
    var tm = o.time ? A.timer(host, o.time, function () { settle(-1); }) : null, t0 = 0, at = performance.now();
    function pickO(oi) { if (done || A.over || bs[oi].classList.contains(P + 'gone')) return; settle(oi); }
    function settle(oi) { if (done) return; done = true; A.stopTimer(); var ok = oi === q.answer; [0, 1, 2, 3].forEach(function (k) { delete A.keys[String(k + 1)]; }); bs[q.answer].classList.add(P + 'ok'); if (!ok && bs[oi]) bs[oi].classList.add(P + 'no'); A.mark(ok); var fast = (performance.now() - at) / 1000; if (o.now) o.now(ok, fast);
      if (A.over) return; A.next(ok ? 'Correct.' : oi < 0 ? 'Out of time.' : 'Not quite.', ok ? '$good' : '$bad', q.explain || ('The answer: ' + q.options[q.answer] + '.'), function () { cb(ok, fast); }); }
    A.hint = function () { return 'Rule out the answers that promise too much. ' + (q.explain ? 'Think about: ' + String(q.explain).split(/[.:,]/)[0].split(' ').slice(0, 4).join(' ') + '...' : ''); };
    return { q: q, drop: function (n) { shuffle(ord.filter(function (x) { return x !== q.answer; })).slice(0, n).forEach(function (x) { bs[x].classList.add(P + 'gone'); bs[x].tabIndex = -1; }); }, tip: function (oi) { bs[oi].classList.add(P + 'tip'); }, wrong: function () { return pick(ord.filter(function (x) { return x !== q.answer && !bs[x].classList.contains(P + 'gone'); })); }, cancel: function () { done = true; A.stopTimer(); } };
  };
  A.end = function (win, line, why) {
    if (A.over) return; A.over = true; A.stopTimer(); A.quiet();
    var st = win ? starsFrom(A.bad, sh.hints, true) : 0; if (opts.duel) jingle(win ? 'victory' : 'defeat');
    var res = sh.finish(win, { stars: st, correct: A.ok, wrong: A.bad, best: A.best, embedWin: 'YOU WIN', embedLose: riv.name.toUpperCase() + ' WINS', line: line, why: why || (win ? 'Right answers: ' + A.ok + ' of ' + (A.ok + A.bad) + '.' : 'You can ask for a rematch. It will be a different game.') });
    if (res) { res.game = id; res.duelGame = id; }
  };
  sh.key({ '1': kf('1'), '2': kf('2'), '3': kf('3'), '4': kf('4'), ArrowLeft: kf('L'), ArrowRight: kf('R'), Enter: function () { var a = document.activeElement; if (a && a.tagName === 'BUTTON' && sh.ov.contains(a)) return a.click(); var b = A.bar.el.querySelector('[data-act=next]'); if (b) b.click(); else if (A.keys.E) A.keys.E(); }, ' ': function () { var a = document.activeElement; if (a && a.tagName === 'BUTTON' && sh.ov.contains(a)) return a.click(); if (A.keys.E) A.keys.E(); } });
  function kf(k) { return function () { if (A.keys[k]) A.keys[k](); }; }
  sh.debug({ game: id, A: A, state: function () { return { game: id, over: A.over, ok: A.ok, bad: A.bad, score: vs.getAttribute('data-score'), lv: lv }; }, answer: function () { return A.cur && A.cur.answer; }, info: function () { return A.dbg ? A.dbg() : null; } });
  A.score(0, 0);
  sh.intro(G.t, (opts.duel ? [riv.name + ' picks the game: ' + G.t + '.'] : []).concat(G.r), function () { G.f(A); });
}

/* ---------- 1 Signal Ladder */
function gLadder(A) {
  var N = 8, SAFE = { 0: 1, 3: 1, 6: 1 }, goal = [0, 4, 4, 5, 5, 6][A.lv], at = 0, miss = 0, used = {};
  A.dbg = function () { return { at: at, goal: goal }; };
  function draw() {
    A.clear(); A.score(at, goal); var w = h('div', '$wrap', null, A.g), l = h('div', '$grow', null, w), lad = h('div', '$lad', null, w);
    for (var i = 1; i <= N; i++) { var d = h('div', (SAFE[i] ? '$safe ' : '') + (i <= at ? '$don ' : '') + (i === at + 1 ? '$now ' : '') + (i === goal ? '$riv' : ''), null, lad); h('span', null, 'Rung ' + i, d); h('span', null, i === goal ? 'pass me' : SAFE[i] ? 'safe' : '', d); }
    var K = A.ask(l, { lead: at >= goal ? 'You are past ' + A.riv.name + '. Bank it, or climb higher for more stars.' : 'Rung ' + (at + 1) + ' of ' + N + (miss ? '  -  last chance' : '') }, function (ok) {
      if (ok) { at++; if (at >= N) return A.end(true, 'The top of the ladder: full signal.'); return draw(); }
      miss++; var f = at >= 6 ? 6 : at >= 3 ? 3 : 0; if (at >= goal && f < goal) f = goal; at = f;
      if (miss > 1) return A.end(at >= goal, 'You stopped at rung ' + at + '. ' + A.riv.name + ' reached ' + goal + '.'); draw(); });
    var row = h('div', '$life', null, l);
    [['filter', 'Filter: remove two', function () { K.drop(2); }], ['bit', 'Ask Bit', function () { var right = Math.random() < .85; K.tip(right ? K.q.answer : K.wrong()); A.sh.say(right ? 'I am fairly sure it is the marked one.' : 'Hmm. The marked one, I think. My signal is weak.'); }], ['swap', 'Swap question', function () { K.cancel(); draw(); }]].forEach(function (x) { if (used[x[0]]) return; var b = btn(x[1], '$cy', row, function () { if (A.nextFn) return; used[x[0]] = 1; b.disabled = true; x[2](); }); b.setAttribute('data-act', 'life-' + x[0]); });
    if (at >= goal) btn('Bank and win', '$go', row, function () { if (!A.nextFn) { K.cancel(); A.end(true, 'You banked rung ' + at + '. ' + A.riv.name + ' reached ' + (goal - 0) + '.'); } }).setAttribute('data-act', 'bank');
  }
  goal = Math.max(1, goal); draw();
}

/* ---------- 2 Flash Cards */
function gFlash(A) {
  var mine = A.cards(6), his = 6, T = [0, 11, 10, 9, 8, 7][A.lv], t = T, run = false; A.dbg = function () { return { left: mine.length, his: his, term: mine[0] && mine[0][0], def: mine[0] && mine[0][1] }; };
  A.ticks.push(function (dt) { if (!run) return; t -= dt; if (t <= 0) { t = T; if (Math.random() < A.ai + .25) { his--; sfx('tap'); A.score(6 - mine.length, 6 - his); if (his <= 0) { run = false; A.end(false, A.riv.name + ' cleared the last card first. You had ' + mine.length + ' left.'); } } } });
  function draw() {
    A.clear(); if (!mine.length) return A.end(true, 'Your stack is empty. ' + A.riv.name + ' still had ' + his + '.'); A.score(6 - mine.length, 6 - his);
    var c = mine[0], fc = h('div', '$fc', null, A.g); for (var i = Math.min(3, mine.length - 1); i > 0; i--) { var s = h('div', '$stk', null, fc); s.style.transform = 'translate(' + i * 5 + 'px,' + i * 5 + 'px)'; }
    var fi = h('div', '$fi', null, fc); h('div', '$ff', c[0], fi); h('div', '$ff $fb', c[1], fi);
    var opts = shuffle([c].concat(A.others(c, 2))), op = h('div', '$op', null, A.g), dead = false; op.style.gridTemplateColumns = 'minmax(0,1fr)';
    opts.forEach(function (o, n) { var b = h('button', '$btn', null, op); b.type = 'button'; h('i', null, String(n + 1), b); h('span', null, o[1], b); if (o === c) b.setAttribute('data-right', '1'); function go() { if (dead) return; dead = true; run = false; var ok = o === c; A.mark(ok); fi.classList.add(P + 'fl'); b.classList.add(P + (ok ? 'ok' : 'no')); mine.shift(); if (!ok) { mine.push(c); his--; A.score(6 - mine.length, 6 - his); if (his <= 0) return A.R.later(function () { A.end(false, A.riv.name + ' cleared the last card first. You had ' + mine.length + ' left.'); }, 900); } A.next(ok ? 'Got it.' : 'Back to the bottom.', ok ? '$good' : '$bad', c[0] + ': ' + c[1] + '.', draw); } b.addEventListener('click', go); A.keys[String(n + 1)] = go; });
    A.hint = function () { return 'Say the meaning in your own words first, then look for it.'; }; run = true;
  }
  draw();
}

/* ---------- 3 Stick Draw */
function gSticks(A) {
  var C = { g: ['#3fbf7a', 1, 'Green'], b: ['#3f8ae0', 2, 'Blue'], o: ['#ffc21a', 3, 'Gold'], r: ['#e0303c', 2, 'Red'] }, bag = shuffle(['g', 'g', 'g', 'b', 'b', 'b', 'o', 'o', 'r', 'r']), used = {}, me = 0, he = 0, turn = 0;
  A.dbg = function () { return { turn: turn, me: me, he: he }; };
  function cup(lead, on) { A.clear(); A.score(me, he); h('div', '$say', lead, A.g); var c = h('div', '$cup', null, A.g); bag.forEach(function (k, i) { var s = h('button', '$stick' + (used[i] ? ' $used' : ''), String(i + 1), c); s.type = 'button'; s.setAttribute('data-stick', i); if (used[i]) { s.tabIndex = -1; s.disabled = true; } else if (on) s.addEventListener('click', function () { on(i, s); }); else s.disabled = true; }); h('div', '$rim', 'Luck of the draw', c); return c; }
  function pull(c, i) { var s = c.querySelector('[data-stick="' + i + '"]'); s.style.setProperty('--c', C[bag[i]][0]); s.style.zIndex = 3; s.classList.add(P + 'up'); s.style.transform = 'translateY(-44px)'; used[i] = 1; sfx('tap'); }
  function mine() { if (turn >= 5) return fin(); var c, lock = false; c = cup('Your draw, ' + (turn + 1) + ' of 5. Pull a stick.', function (i) { if (lock) return; lock = true; pull(c, i); var k = C[bag[i]]; A.R.later(function () { if (A.over) return; A.clear(); A.score(me, he); A.ask(A.g, { lead: k[2] + ' stick: ' + (bag[i] === 'r' ? '2 points, but a miss costs 1' : k[1] + (k[1] > 1 ? ' points' : ' point')) }, function (ok) { if (ok) me += k[1]; else if (bag[i] === 'r') me = Math.max(0, me - 1); his(); }); }, reduced() ? 150 : 650); }); A.keys.E = function () { var f = c.querySelector('button:not([disabled])'); if (f) f.click(); }; }
  function his() { var free = bag.map(function (_, i) { return i; }).filter(function (i) { return !used[i]; }), i = pick(free), k = C[bag[i]], ok = Math.random() < A.ai + .1; var c = cup(A.riv.name + ' draws a stick...', null); A.R.later(function () { if (A.over) return; pull(c, i); if (ok) he += k[1]; else if (bag[i] === 'r') he = Math.max(0, he - 1); A.score(me, he); turn++; A.next(k[2] + ' stick. ' + A.riv.name + (ok ? ' gets it right.' : ' gets it wrong.'), ok ? '$bad' : '$good', 'You ' + me + ', ' + A.riv.name + ' ' + he + '.', mine); }, reduced() ? 100 : 600); }
  function fin() { if (me === he) { A.clear(); return A.ask(A.g, { lead: 'A tie! One last question decides it.' }, function (ok) { if (ok) me++; else he++; A.score(me, he); A.end(ok, 'Final score ' + me + ' to ' + he + '.'); }); } A.end(me > he, 'Final score ' + me + ' to ' + he + '.'); }
  mine();
}

/* ---------- 4 Memory Match */
function gMemory(A) {
  var cs = A.cards(5), list = shuffle(cs.reduce(function (a, c, i) { return a.concat([{ p: i, t: c[0], tt: 1 }, { p: i, t: c[1] }]); }, [])), el = [], open = [], me = 0, he = 0, busy = false, know = {}, seen = .3 + A.lv * .1;
  A.dbg = function () { return { list: list.map(function (x) { return [x.p, x.own || 0]; }), busy: busy, me: me, he: he }; }; A.hint = function () { return 'Terms are blue, meanings are black. Remember where the short words were.'; };
  var top = h('div', '$say', 'Your turn: turn over two cards.', A.g), g = h('div', '$mem', null, A.g);
  list.forEach(function (x, i) { var b = h('button', '$mc', '?', g); b.type = 'button'; b.setAttribute('data-card', i); b.addEventListener('click', function () { flip(i); }); el.push(b); });
  function show(i) { el[i].textContent = list[i].t; el[i].className = cx('$mc $op1' + (list[i].tt ? ' $tt' : '')); if (Math.random() < seen) know[i] = 1; } function hide(i) { el[i].textContent = '?'; el[i].className = cx('$mc'); }
  function own(i, w) { list[i].own = w; el[i].classList.add(P + (w === 1 ? 'mine' : 'his')); el[i].disabled = true; }
  function flip(i) { if (busy || A.over || A.nextFn || list[i].own || open.indexOf(i) >= 0) return; sfx('tap'); show(i); open.push(i); if (open.length < 2) return; busy = true; var a = open[0], b = open[1], ok = list[a].p === list[b].p && a !== b; open = [];
    if (ok) { own(a, 1); own(b, 1); me++; A.mark(true); A.score(me, he); var c = cs[list[a].p]; if (me >= 3) return A.next('Pair!', '$good', c[0] + ': ' + c[1] + '.', function () { A.end(true, 'Pairs: ' + me + ' to ' + he + '.'); }); A.next('Pair! Go again.', '$good', c[0] + ': ' + c[1] + '.', function () { busy = false; }); }
    else { if (list[a].tt !== list[b].tt) A.bad++; A.next('No pair.', '$soft', 'Remember them. ' + A.riv.name + ' is next.', function () { hide(a); hide(b); rival(); }); } }
  function rival() { busy = true; top.textContent = A.riv.name + ' is choosing...'; var free = list.map(function (_, i) { return i; }).filter(function (i) { return !list[i].own; }), pairs = [], a, b; free.forEach(function (i) { free.forEach(function (j) { if (i < j && list[i].p === list[j].p && know[i] && know[j]) pairs.push([i, j]); }); });
    if (pairs.length) { a = pairs[0][0]; b = pairs[0][1]; } else { a = pick(free); var m = free.filter(function (j) { return j !== a && list[j].p === list[a].p && know[j]; })[0]; b = m != null ? m : pick(free.filter(function (j) { return j !== a; })); }
    A.R.later(function () { show(a); sfx('tap'); A.R.later(function () { show(b); sfx('tap'); A.R.later(function () { if (A.over) return; if (list[a].p === list[b].p) { own(a, 2); own(b, 2); he++; A.score(me, he); if (he >= 3) return A.next(A.riv.name + ' has three pairs.', '$bad', '', function () { A.end(false, 'Pairs: ' + me + ' to ' + he + '.'); }); A.next(A.riv.name + ' finds a pair and goes again.', '$bad', cs[list[a].p][0] + ': ' + cs[list[a].p][1] + '.', rival); } else A.next(A.riv.name + ' finds no pair.', '$soft', 'Your turn.', function () { hide(a); hide(b); busy = false; top.textContent = 'Your turn: turn over two cards.'; }); }, 500); }, 700); }, 600); }
}

/* ---------- 5 True or Fake */
function gTruth(A) {
  var cs = A.cards(12), n = 0, me = 0, he = 0; A.dbg = function () { return { n: n, tru: cur && cur.tru }; }; var cur = null;
  function draw() {
    A.clear(); A.score(me, he); if (n >= 8 && me !== he) return A.end(me > he, 'Final score ' + me + ' to ' + he + '.'); if (n >= cs.length) return A.end(true, 'A draw after ' + n + ' cards. The referee gives it to you.');
    var c = cs[n], tru = Math.random() < .5, o = tru ? c : A.others(c, 1)[0], dead = false; cur = { tru: tru }; n++;
    h('div', '$say', n > 8 ? 'Extra card: next lead wins' : 'Card ' + n + ' of 8', A.g); var s = h('div', '$st', null, A.g); h('b', null, c[0], s); h('span', null, o[1] + '.', s); s.setAttribute('data-true', tru ? 1 : 0); A.timer(A.g, 17 - A.lv * 1.5, function () { go(null); });
    var r = h('div', '$tf', null, A.g); btn('Fake', '$dng', r, function () { go(false); }).setAttribute('data-act', 'fake'); btn('True', '$grn', r, function () { go(true); }).setAttribute('data-act', 'true'); A.keys.L = function () { go(false); }; A.keys.R = function () { go(true); };
    var sx = null, dx = 0; s.addEventListener('pointerdown', function (e) { sx = e.clientX; dx = 0; try { s.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ } }); s.addEventListener('pointermove', function (e) { if (sx == null || dead) return; dx = e.clientX - sx; s.style.transform = 'translateX(' + dx + 'px) rotate(' + dx * .02 + 'deg)'; }); ['pointerup', 'pointercancel'].forEach(function (v) { s.addEventListener(v, function () { if (sx == null) return; sx = null; if (!dead && Math.abs(dx) > 70) go(dx > 0); else s.style.transform = ''; }); });
    function go(v) { if (dead || A.over) return; dead = true; A.stopTimer(); s.style.transform = ''; var ok = v === tru, h2 = Math.random() < A.ai + .1; A.mark(ok); if (ok) me++; if (h2) he++; A.score(me, he); s.style.borderColor = ok ? '#1f8a52' : '#d63a4a'; A.next((v === null ? 'Out of time. ' : ok ? 'Right. ' : 'No. ') + 'It was ' + (tru ? 'true.' : 'fake.'), ok ? '$good' : '$bad', c[0] + ': ' + c[1] + '. ' + A.riv.name + (h2 ? ' was right.' : ' was wrong.'), draw); }
    A.hint = function () { return 'Cover the meaning and say your own. Does it match?'; };
  }
  draw();
}

/* ---------- 6 Firewall Tug */
function gTug(A) {
  var pos = 0, T = [0, 17, 15.5, 14, 12.5, 11][A.lv], t = T, run = false, vis = 0; A.dbg = function () { return { pos: pos, run: run }; };
  var c = document.createElement('canvas'), W = 260, H = 58; c.width = W; c.height = H; c.className = P + 'cv'; c.style.width = 'min(620px,100%)'; var x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  function man(X, spr, fl, pull) { if (spr && spr.width) { var z = 40; x.save(); x.translate(X, 0); if (fl) x.scale(-1, 1); x.drawImage(spr, -z / 2, 12 + pull, z, z); x.restore(); } else { x.fillStyle = fl ? '#ff6a7a' : '#5ae0ff'; x.fillRect(X - 7, 22 + pull, 14, 14); x.fillRect(X - 5, 36 + pull, 10, 14); } }
  var malEl = A.riv.mal ? spriteEl(A.riv.mal, '', 40) : null;
  function paint() { x.clearRect(0, 0, W, H); x.fillStyle = '#4a3a2c'; x.fillRect(0, 50, W, 8); x.fillStyle = '#6a5440'; for (var i = 0; i < W; i += 7) x.fillRect(i, 50, 4, 2); var m = W / 2, u = 10; [[-5, '#3fbf7a'], [5, '#ff4a5a']].forEach(function (q) { x.fillStyle = q[1]; x.fillRect(m + q[0] * u - 1, 44, 3, 14); }); var X = m - vis * u, w = reduced() ? 0 : Math.round(Math.sin(performance.now() / 160)); x.fillStyle = '#7a4c24'; x.fillRect(X - 74, 34, 148, 3); x.fillStyle = '#d8a860'; for (i = -74; i < 74; i += 4) x.fillRect(X + i, 34, 2, 3); x.fillStyle = '#ffe14a'; x.fillRect(X - 1, 30, 3, 14); x.fillStyle = '#ff5a3a'; x.fillRect(X + 2, 30, 8, 6); man(X - 84, A.hero.sprite, false, w); if (malEl && malEl.width) { x.drawImage(malEl, X + 64, 10 - w, 40, 40); } else man(X + 84, A.riv.sprite, false, -w); }
  A.ticks.push(function (dt) { vis += (pos - vis) * Math.min(1, dt * 5); paint(); if (!run) return; t -= dt; if (t <= 0) { t = T; move(-1); if (!A.over) { sfx('tap'); say.textContent = A.riv.name + ' pulls!'; } } });
  var say = null;
  function move(d) { pos = clamp(pos + d, -5, 5); A.score(Math.max(0, pos), Math.max(0, -pos)); if (pos >= 5) { run = false; A.R.later(function () { A.end(true, 'Over the line. ' + A.riv.name + ' lets go of the rope.'); }, 700); return true; } if (pos <= -5) { run = false; A.R.later(function () { A.end(false, A.riv.name + ' pulls the flag over.'); }, 700); return true; } }
  function draw() { if (A.over || Math.abs(pos) >= 5) return; A.clear(); A.g.appendChild(c); say = h('div', '$say', pos > 0 ? 'You are winning. Keep pulling.' : pos < 0 ? 'Hold on. The rope is slipping.' : 'Pull!', A.g); run = true; t = Math.max(t, 6); A.ask(A.g, { now: function (ok, f) { run = false; if (move(ok ? (f < 6 ? 2 : 1) : -1)) { A.nextFn = null; } } }, function () { if (Math.abs(pos) < 5) draw(); }); }
  A.score(0, 0); draw();
}

/* ---------- 7 Decrypt */
function gDecrypt(A) {
  var ws = A.cards(24).filter(function (c) { var l = c[0].replace(/[^A-Za-z]/g, ''); return /^[A-Za-z \-]+$/.test(c[0]) && l.length >= 4 && c[0].length <= 17; }).slice(0, 3), n = 0, won = 0, lost = 0, cur = null; A.dbg = function () { return cur; };
  function draw() {
    A.clear(); A.score(won, lost); if (won >= 2 || lost >= 2 || n >= ws.length) return A.end(won > lost, 'Words solved: ' + won + ' of ' + (won + lost) + '.');
    var c = ws[n++], W = c[0].toUpperCase(), got = {}, bad = 0, dead = false; cur = { word: W, bad: 0 };
    var s = h('div', '$qc', c[1] + '.', A.g), wd = h('div', '$wd', null, A.g), hp = h('div', '$say', '', A.g), kb = h('div', '$kb', null, A.g), bs = {};
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(function (l) { var b = btn(l, '', kb, function () { go(l); }); b.setAttribute('data-l', l); bs[l] = b; });
    function paint() { wd.textContent = ''; W.split('').forEach(function (l) { h('i', l === ' ' ? '$sp' : null, l === ' ' ? '' : l === '-' ? '-' : got[l] || dead ? l : '', wd); }); hp.textContent = 'Word ' + n + ' of 3  -  wrong letters left: ' + (6 - bad); }
    function go(l) { if (dead || got[l] || bs[l].disabled) return; bs[l].disabled = true; got[l] = 1; if (W.indexOf(l) >= 0) { bs[l].classList.add(P + 'ok'); if (W.replace(/[^A-Z]/g, '').split('').every(function (q) { return got[q]; })) { dead = true; won++; A.mark(true); paint(); A.score(won, lost); return A.next('Decrypted.', '$good', c[0] + ': ' + c[1] + '.', draw); } } else { bad++; cur.bad = bad; bs[l].classList.add(P + 'no'); sfx('wrong'); if (bad >= 6) { dead = true; lost++; A.mark(false); paint(); A.score(won, lost); return A.next('Locked out.', '$bad', 'It was ' + c[0] + ': ' + c[1] + '.', draw); } } paint(); }
    cur.go = go; A.hint = function () { var m = shuffle(W.replace(/[^A-Z]/g, '').split('').filter(function (q) { return !got[q]; }))[0]; return m ? 'Try the letter ' + m + '.' : 'Almost there.'; }; paint();
  }
  A.R.on(window, 'keydown', function (e) { if (cur && cur.go && A.sh.started && !A.over && !A.nextFn && /^[a-z]$/i.test(e.key) && !e.ctrlKey && !e.metaKey) { e.stopImmediatePropagation(); cur.go(e.key.toUpperCase()); } }, true);
  if (ws.length < 3) return gLadder(A); draw();
}

/* ---------- 8 Grid Claim */
function gGrid(A) {
  var L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]], b = [0, 0, 0, 0, 0, 0, 0, 0, 0], qq = b.map(function () { return A.q(); }); A.dbg = function () { return { b: b.slice() }; };
  var has = function (w) { return L.some(function (l) { return l.every(function (i) { return b[i] === w; }); }); }, cnt = function (w) { return b.filter(function (x) { return x === w; }).length; }, free = function () { return b.map(function (_, i) { return i; }).filter(function (i) { return !b[i]; }); };
  function finish() { if (has(1)) return A.end(true, 'Three in a row!'), true; if (has(2)) return A.end(false, A.riv.name + ' has three in a row.'), true; if (!free().length) return A.end(cnt(1) >= cnt(2), 'No line. Squares: ' + cnt(1) + ' to ' + cnt(2) + '.'), true; return false; }
  function draw() { if (finish()) return; A.clear(); A.score(cnt(1), cnt(2)); h('div', '$say', 'Pick a square to claim.', A.g); var g = h('div', '$ttt', null, A.g); b.forEach(function (v, i) { var s = h('button', '$cell' + (v === 1 ? ' $mine' : v === 2 ? ' $his' : ''), v === 1 ? 'YOURS' : v === 2 ? A.riv.name.toUpperCase() : (qq[i].topic || 'Square ' + (i + 1)), g); s.type = 'button'; s.setAttribute('data-cell', i); if (v) s.disabled = true; else s.addEventListener('click', function () { sfx('tap'); ask(i); }); }); A.hint = function () { return 'The middle square is part of four lines.'; }; }
  function ask(i) { A.clear(); A.ask(A.g, { q: qq[i], lead: 'For square ' + (i + 1) }, function (ok) { if (ok) b[i] = 1; else qq[i] = A.q(); A.score(cnt(1), cnt(2)); if (ok && finish()) return; rival(); }); }
  function best(w) { return free().filter(function (i) { b[i] = w; var r = has(w); b[i] = 0; return r; })[0]; }
  function rival() { var f = free(); if (!f.length) return draw(); var i = best(2); if (i == null && Math.random() < .35 + A.lv * .12) i = best(1); if (i == null) i = b[4] ? pick(f) : Math.random() < .5 ? 4 : pick(f); var ok = Math.random() < A.ai + .1; if (ok) b[i] = 2; draw0(i, ok); }
  function draw0(i, ok) { A.clear(); A.score(cnt(1), cnt(2)); var g = h('div', '$ttt', null, A.g); b.forEach(function (v, k) { h('div', '$cell' + (v === 1 ? ' $mine' : v === 2 ? ' $his' : ''), v === 1 ? 'YOURS' : v === 2 ? A.riv.name.toUpperCase() : '', g); }); A.next(A.riv.name + (ok ? ' claims square ' : ' misses on square ') + (i + 1) + '.', ok ? '$bad' : '$good', '', draw); }
  draw();
}

/* ---------- 9 Packet Wheel */
function gWheel(A) {
  var S = [10, 30, 20, 'x2', 15, 40, 20, 'LEAK'], COL = ['#3f8ae0', '#8a5ad0', '#2f9a8a', '#ffc21a', '#3f8ae0', '#e0703a', '#2f9a8a', '#c0303c'], me = 0, he = 0, pot = 0, ang = 0; A.dbg = function () { return { me: me, he: he, pot: pot }; };
  var c = document.createElement('canvas'), Z = 128; c.width = c.height = Z; c.className = P + 'cv'; c.style.width = c.style.height = 'min(230px,54vh)'; var x = c.getContext('2d');
  function paint() { x.clearRect(0, 0, Z, Z); var m = Z / 2, n = S.length; for (var y = 0; y < Z; y++) for (var X = 0; X < Z; X++) { var dx = X - m + .5, dy = y - m + .5, r = Math.sqrt(dx * dx + dy * dy); if (r > 60) continue; if (r > 57) { x.fillStyle = '#23263a'; x.fillRect(X, y, 1, 1); continue; } var a = (Math.atan2(dy, dx) - ang + Math.PI * 2.5) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; var k = Math.floor(a / (Math.PI * 2) * n) % n, e = (a / (Math.PI * 2) * n) % 1; x.fillStyle = r < 9 ? '#fbfbf4' : e < .03 || e > .97 ? '#23263a' : COL[k]; x.fillRect(X, y, 1, 1); }
    x.font = '16px VT323,monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; for (var i = 0; i < n; i++) { var t = ang - Math.PI / 2 + (i + .5) / n * Math.PI * 2; x.fillStyle = '#ffffff'; x.fillText(String(S[i]), m + Math.cos(t) * 39, m + Math.sin(t) * 39); } x.fillStyle = '#ffe14a'; for (i = 0; i < 8; i++) x.fillRect(m - 8 + i, i, 16 - i * 2, 1); }
  function land() { var n = S.length, a = ((-ang) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2); return S[Math.floor(a / (Math.PI * 2) * n) % n]; }
  function view(t) { A.clear(); A.score(me, he); var w = h('div', '$wrap', null, A.g); w.style.alignItems = 'center'; var l = h('div', null, null, w); l.style.flex = '0 0 42%'; l.appendChild(c); var r = h('div', '$grow', null, w); h('div', '$say', t, r); return r; }
  function turn() { paint(); var r = view('Banked: ' + me + ' of 100.  In the pot: ' + pot + '.'), row = h('div', '$life', null, r), lock = false; A.hint = function () { return 'A pot is only yours once it is banked.'; };
    var s = btn(pot ? 'Spin again' : 'Spin the wheel', '$go', row, function () { if (lock) return; lock = true; spin(r); }); s.setAttribute('data-act', 'spin'); s.style.minHeight = '54px'; s.style.fontSize = '22px'; A.keys.E = function () { s.click(); }; if (pot) btn('Bank ' + pot, '$cy', row, function () { if (lock) return; lock = true; me += pot; pot = 0; A.score(me, he); if (me >= 100) return A.end(true, 'You banked ' + me + ' points.'); rival(); }).setAttribute('data-act', 'bank'); }
  function spin(r) { r.textContent = ''; h('div', '$say', 'Round it goes...', r); var from = ang, to = ang + Math.PI * 2 * (reduced() ? 0 : 3) + Math.random() * Math.PI * 2, t = 0, D = reduced() ? .1 : 1.9, last = null, done = false; A.ticks = [function (dt) { if (done) return; t = Math.min(D, t + dt); var k = 1 - Math.pow(1 - t / D, 3); ang = from + (to - from) * k; paint(); var v = Math.floor(ang / (Math.PI / 4)); if (v !== last && k < .97) { last = v; sfx('blip'); } if (t >= D) { done = true; A.ticks = []; ang %= Math.PI * 2; A.R.later(function () { hit(land()); }, 350); } }]; }
  function hit(v) { if (A.over) return; if (v === 'LEAK') { var had = pot; pot = Math.floor(pot / 2); sfx('wrong'); view('LEAK!'); return A.next('A leak!', '$bad', had ? 'Half the pot is gone.' : 'Luckily the pot was empty.', turn); } A.clear(); A.score(me, he); A.ask(A.g, { lead: v === 'x2' ? 'Double the pot' + (pot ? '' : ' (empty pot: worth 25)') : 'Worth ' + v + ' points' }, function (ok) { if (ok) { pot = v === 'x2' ? (pot ? pot * 2 : 25) : pot + v; turn(); } else { pot = 0; rival(); } }); }
  function rival() { var g = 0, k = 1 + (Math.random() < .5 ? 1 : 0); for (var i = 0; i < k; i++) { if (Math.random() < A.ai + .14) g += pick([10, 15, 20, 20, 30]); else { g = 0; break; } } he += g; view(A.riv.name + ' spins.'); A.score(me, he); A.next(A.riv.name + (g ? ' banks ' + g + '.' : ' misses and banks nothing.'), g ? '$bad' : '$good', 'You ' + me + ', ' + A.riv.name + ' ' + he + '.', function () { if (he >= 100) return A.end(false, A.riv.name + ' reached ' + he + ' first. You had ' + me + '.'); turn(); }); }
  turn();
}

/* ---------- 10 Packet Catch */
function gRain(A) {
  var cs = A.cards(16), n = 0, got = 0, miss = 0, lane = 1, bx = 1, W = 300, H = 118, run = false, y = 0, set = null, fall = [0, 7.4, 6.8, 6.2, 5.7, 5.2][A.lv], fast = 1; A.dbg = function () { return { lane: lane, right: set && set.i, run: run, got: got, miss: miss }; };
  var top = h('div', '$qc', '', A.g), w = h('div', null, null, A.g); w.style.cssText = 'position:relative;flex:1 1 auto;min-height:120px;overflow:hidden;border:2px solid #4c5ec4;border-radius:6px;background:#101638;touch-action:none;cursor:pointer';
  var lanes = [0, 1, 2].map(function (i) { var d = h('div', null, null, w); d.style.cssText = 'position:absolute;top:0;bottom:0;left:' + i * 33.333 + '%;width:33.333%;' + (i ? 'border-left:2px dashed #343f80;' : ''); d.setAttribute('data-lane', i); return d; });
  var pk = [0, 1, 2].map(function (i) { var d = h('div', null, null, w); d.style.cssText = 'position:absolute;left:calc(' + i * 33.333 + '% + 4%);width:25.3%;height:44px;display:flex;align-items:center;justify-content:center;text-align:center;background:#ffe14a;color:#23263a;border:3px solid #b8860a;border-radius:6px;font-size:18px;line-height:1;padding:0 4px;will-change:transform'; return d; });
  var bit = h('div', null, null, w); bit.style.cssText = 'position:absolute;bottom:4px;width:33.333%;height:34px;display:flex;justify-content:center;transition:left .12s linear'; var bf = h('span', '$bface', null, bit); bf.style.transform = 'scale(1.6)'; bf.style.marginTop = '8px';
  function mv(i) { if (A.nextFn) return; i = clamp(i, 0, 2); if (i === lane && run && y > .1) fast = 3.4; lane = i; bit.style.left = i * 33.333 + '%'; } mv(1); fast = 1;
  w.addEventListener('pointerdown', function (e) { var r = w.getBoundingClientRect(); mv(Math.floor((e.clientX - r.left) / r.width * 3)); }); 
  function wave() { if (got >= 6) return A.end(true, 'Six packets caught.'); if (miss >= 3) return A.end(false, 'Three packets got past you. Caught: ' + got + ' of 6.'); var c = cs[n++ % cs.length], o = shuffle([c].concat(A.others(c, 2, function (d) { return d[0].length < 20; }))); set = { c: c, i: o.indexOf(c) }; top.textContent = c[1] + '.'; o.forEach(function (q, i) { pk[i].textContent = q[0]; pk[i].style.background = '#ffe14a'; }); y = 0; fast = 1; run = true; A.keys.L = function () { mv(lane - 1); }; A.keys.R = function () { mv(lane + 1); }; A.keys['1'] = function () { mv(0); }; A.keys['2'] = function () { mv(1); }; A.keys['3'] = function () { mv(2); }; A.keys.E = function () { fast = 3.4; }; A.hint = function () { return 'Tap the same lane again to drop the packets faster.'; }; }
  A.ticks.push(function (dt) { var hh = w.clientHeight; if (run) { y += dt / fall * fast; if (y >= 1) { y = 1; run = false; land(); } } pk.forEach(function (p) { p.style.transform = 'translateY(' + Math.round(-48 + y * (hh - 40)) + 'px)'; }); });
  function land() { var ok = lane === set.i; A.mark(ok); if (ok) got++; else miss++; A.score(got, miss); pk[set.i].style.background = '#7ae0a0'; if (!ok) pk[lane].style.background = '#ff9aa4'; A.next(ok ? 'Caught.' : 'Missed.', ok ? '$good' : '$bad', set.c[0] + ': ' + set.c[1] + '.' + (ok ? '' : '  Misses: ' + miss + ' of 3.'), wave); }
  A.score(0, 0); wave();
}

  window.NSGames = window.NSGames || {}; window.NS_DUELS = {};
  Object.keys(GAMES).forEach(function (k) { window.NS_DUELS[k] = { title: GAMES[k].t, desc: GAMES[k].d }; window.NSGames['nd_' + k] = { start: function (o) { o = Object.assign({}, o || {}); o.game = k; return start(o); } }; });
})();

/* ---- pd3_encounters.js ---- */
/* Polish pack: (1) netrunner duels draw one of the net-duel games (pd2) like a shuffled deck, with questions and terms only from chapters already taught;
 * (2) wild malware can jump out anywhere on a road, counted by steps, with a safe distance after each fight; (3) the page settles after a phone is turned. */
(function () { /* iPhones announce a turn before the page has its new size: keep checking, and tell every listener once it has really changed */
  let k = ''; const sig = () => { const s = document.getElementById('stage'), r = s ? s.getBoundingClientRect() : { width: 0, height: 0 }; return [innerWidth, innerHeight, Math.round(r.width), Math.round(r.height), getComputedStyle(document.documentElement).getPropertyValue('--sl')].join(); };
  const fire = () => window.dispatchEvent(new Event('resize')); k = sig();
  setInterval(() => { const n = sig(); if (n === k) return; k = n; fire(); setTimeout(fire, 350); }, 250);
  const turned = () => [120, 400, 900, 1600].forEach(t => setTimeout(() => { k = sig(); fire(); }, t)); window.addEventListener('orientationchange', turned); if (window.screen && screen.orientation && screen.orientation.addEventListener) screen.orientation.addEventListener('change', turned);
})();
(window.NS_PACKS = window.NS_PACKS || []).push(function polishEncounters() {
  const PO = window.NS_POLISH, DK = window.NS_DECK, ND = window.NS_DUELS; if (!T1 || !DK || !ND) { PO.missed.push('encounters'); return; }
  // ---------------------------------------------------------------- what has been taught
  const pad = n => (n < 10 ? '0' : '') + n, poolKey = n => ['t1c', 't2c', 't3c', 't4c'].map(k => k + pad(n)).find(k => T1Q[k]);
  const lastCh = () => { const q = qState(); return q.ch ? q.ch.id : T1.length; };
  const taught = () => { const n = lastCh(); return Math.max(1, !qState().ch || st.flags['lesson_' + n] ? n : n - 1); };
  const topic = n => { const c = chOf(n); return c ? c.title : 'Basics'; };
  const seen = [];   // the last questions, so they do not come back too soon
  PO.taught = taught;
  PO.pool = function (n) { // about half from the last two chapters, the rest from everything since chapter 1
    n = n || taught(); const a = [], b = []; for (let k = 1; k <= n; k++) (T1Q[poolKey(k)] || []).forEach(q => (k > n - 2 ? a : b).push(Object.assign({ topic: topic(k), ch: k }, q)));
    shuf(a); shuf(b); const m = Math.min(a.length, b.length ? 14 : 24), list = a.slice(0, m).concat(b.slice(0, 30 - m)), fresh = list.filter(q => seen.indexOf(q.q) < 0); const out = shuf(fresh.length >= 14 ? fresh : list); out.slice(0, 10).forEach(q => seen.push(q.q)); while (seen.length > 60) seen.shift(); return out; };
  PO.deck = function (n) { n = n || taught(); const a = [], b = []; for (let k = 1; k <= n; k++) (DK[k] || []).forEach(c => (k > n - 4 ? a : b).push(c)); shuf(b); return shuf(a.concat(b.slice(0, 24))); };
  const level = n => Math.max(1, Math.min(5, 1 + Math.floor((n - 1) / 11)));
  const heroFace = () => { const h = heroSpr[st.hero] || heroSpr.boy, d = h && h.idle && h.idle.right; return { name: nm(), sprite: d && d.width ? d : null }; };
  window.NS_DUEL_DATA = () => ({ questions: PO.pool(), deck: PO.deck(), hero: heroFace() });

  // ---------------------------------------------------------------- duels: every game once before any comes back
  const IDS = Object.keys(ND), bag = () => { let b = (st.ndBag || []).filter(k => ND[k]); if (!b.length) { b = shuf(IDS.slice()); if (b[0] === st.ndLast) b.push(b.shift()); } return b; };
  const clash0 = duelRun;    // the card battle: Rook's lesson in chapter 2 stays as it is; later it is one more game in the deck
  const easy = { grid: 1, ladder: 1, truth: 1 };
  PO.nextDuel = () => bag()[0];
  duelRun = function (n, practice) {
    if (!practice && isDef(n.duel)) return;   // already won: never pays twice
    const N = lastCh(); if (n.name === 'Rook' && N === 2 && !practice) return clash0(n, practice);
    if (st.quizDuels) return play(n, practice, 'ladder');
    if (N >= 4 && !practice && gameApi('signal') && rnd() < 1 / 11) return clash0(n, practice);
    const b = bag(), k = b.shift(); st.ndBag = b; st.ndLast = k; play(n, practice, k); };
  function play(n, practice, k) {
    const d = n.duel, N = taught(), hs = heroSpr[n.hk || n.name], f = hs && hs.idle && hs.idle.left; wlock = true; busy = true; stopInput(); battleAudio('quiz_duel', 300); let ended = false;
    const o = { duel: true, level: level(N), rival: { name: n.name, sprite: f && f.width ? f : (n.spr && n.spr.left && n.spr.left[0]) }, hero: heroFace(), questions: PO.pool(N), deck: PO.deck(N), network: practice ? 'Practice duel' : 'Duel on ' + scn.name,
      onEnd: r => { if (ended) return; ended = true; r = r || {}; busy = false; wlock = false; cooldown = 10; walked = 0; t1.last = null; audioHere(); st.ok += r.correct || 0; st.bad += r.wrong || 0; duelDone(n, !!r.win, r.correct || 0, practice); } };
    t1.last = { name: 'nd_' + k, opts: o }; try { gameApi('nd_' + k).start(o); } catch (e) { console.error(e); busy = false; wlock = false; t1.last = null; audioHere(); say('That duel failed to start'); } }
  // people used to announce "three questions": now they only challenge you, and the game is a surprise
  const OLD = /question|Answer two|Packet Clash|[Ss]ame rules|quiz everyone/;
  const clean = l => { const o = (l || []).filter(x => !OLD.test(typeof x === 'string' ? x : x.t)); return o; };
  duelIntro = function (n) { if (isDef(n.duel)) return; const d = n.duel, tut = n.name === 'Rook' && lastCh() === 2; if (tut) return speak(n.name, n.tries > 0 ? (d.again || ['Back for a rematch?']) : d.intro, () => duelRun(n, false));
    const l = n.tries > 0 ? clean(d.again).concat(clean(d.again).length ? [] : ['Back for a rematch?']) : clean(d.intro); if (!l.length) l.push('Hold on, traveller!'); l.push(pickOf(['Let us see what you have learned. My turn to pick the game!', 'A duel! I will pick a game, you try to beat me.', 'Everything you have been taught so far. One duel. Ready?'])); speak(n.name, l, () => duelRun(n, false)); };
  const why0 = duelDone; duelDone = function (n, win, right, practice) { return why0(n, win, right, practice); };

  // some of the games also suit a fight with malware, so hunts vary more
  const hp0 = huntPool; huntPool = function (kind) { const a = hp0(kind).slice(), n = lastCh(); if (n >= 3) { a.push('nd_tug'); if (['worm', 'virus', 'botnet', 'injector', 'sniffer'].indexOf(kind) >= 0) a.push('nd_rain'); if (['ransomware', 'rootkit', 'collider', 'obfuscator', 'lurker'].indexOf(kind) >= 0) a.push('nd_decrypt'); if (['phish', 'trojan', 'doppel', 'mimic', 'spyware'].indexOf(kind) >= 0) a.push('nd_truth'); } return a; };
  IDS.forEach(k => { PGAMES['nd_' + k] = [ND[k].title, 'worm', 'Duel game: ' + ND[k].desc]; });

  // ---------------------------------------------------------------- wild malware, by steps
  let walked = 0, lx = 0, ly = 0, lm = null, need = 0; const GAP = [700, 1200];         // at least 700 px of walking after a fight, then the odds rise
  const rate = () => (st.wild === 0 ? 0 : st.wild === 1 ? .5 : 1);
  const wildHere = () => scn && !scn.indoor && scn.kind === 'route' && scn.enc && scn.enc.length && !scn.noWild && lastCh() >= 3;
  const nearExit = () => (scn.exits || []).some(e => { const m = (e.a + e.b) / 2, x = e.side === 'e' ? scn.w : e.side === 'w' ? 0 : m, y = e.side === 'n' ? 0 : e.side === 's' ? scn.h : m; return Math.hypot(pl.x - x, pl.y - y) < 70; });
  const nearWork = () => scn.npcs.some(n => !n.off && (n.duel ? !isDef(n.duel) && Math.hypot(n.x - pl.x, n.y - pl.y) < (n.duel.range || 110) + 24 : n.name && Math.hypot(n.x - pl.x, n.y - pl.y) < 34)) || (scn.clues || []).some(c => Math.hypot(c.x - pl.x, c.y - pl.y) < 40);
  const LINES = [k => k + '! It followed our signal.', k => 'Something in the static... ' + k + '!', k => 'Careful! ' + k + ' on this road.', k => k + ' is scanning us. Not today.', k => 'My sensors just jumped. ' + k + '!'];
  function wild() { const q = pickEnc({ kind: 'grass' }); AU('sfx', 'encounter'); walked = 0; need = 0; stopInput(); burst();
    speak('Bit', [pickOf(LINES)(q[1])], () => hunt(q[0], q[1], scn.name, PO.pool(), r => { walked = 0; if (r.win) { st.wins++; addXP(12 + 4 * (r.stars || 0)); qSync(true); } else { save(); say('It got away'); } })); }
  let fl = 0; const burst = () => { if (st.motion) fl = performance.now(); };
  function step() { if (scn !== lm) { lm = scn; lx = pl.x; ly = pl.y; walked = Math.min(walked, 200); return; } const d = Math.hypot(pl.x - lx, pl.y - ly); if (d < 1) return; lx = pl.x; ly = pl.y; if (d > 30) return; if (!wildHere() || !rate()) return; const was = walked; walked += d * rate(); if (cooldown > 0 || walked < GAP[0]) return; if (!need) need = GAP[0] + rnd() * (GAP[1] - GAP[0]) * 1.6; if (walked < need || Math.floor(was / 22) === Math.floor(walked / 22)) return; if (nearExit() || nearWork() || ds || sceneQ.length || zoneNow()) return; wild(); }
  const zu0 = zoneUpdate; zoneUpdate = function (s) { zu0(s); if (!talk && !busy && !wlock && !ds) step(); };
  PO.walk = { state: () => ({ walked, need, here: wildHere(), rate: rate() }), force: () => { walked = need = 99999; }, wild };
  // a quick pixel glitch over the picture when something jumps out
  const rn0 = render; render = function () { rn0.apply(this, arguments); if (!fl) return; const p = (performance.now() - fl) / 420; if (p >= 1) { fl = 0; return; } const g = cvs.getContext('2d'), w = cvs.width, h = cvs.height, n = 12; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < n; i++) { const y = Math.floor(rnd() * h / 8) * 8, hh = 4 + Math.floor(rnd() * 3) * 6; g.fillStyle = i % 3 ? 'rgba(255,60,90,' + (.5 * (1 - p)) + ')' : 'rgba(64,240,255,' + (.6 * (1 - p)) + ')'; g.fillRect(rnd() < .5 ? 0 : w * rnd(), y, w * (.2 + rnd() * .5), hh); } g.restore(); };

  // ---------------------------------------------------------------- settings: how often wild malware appears
  const dt0 = drawTab; drawTab = function () { const r = dt0.apply(this, arguments); if (tab !== 'settings') return r; const first = mbody.querySelector('.srow'); if (!first) return r; const row = el('div', null, 'srow'); row.appendChild(el('span', 'Wild malware on roads')); const b = el('button', st.wild === 0 ? 'Off' : st.wild === 1 ? 'Fewer' : 'Normal'); b.id = 'wildBtn'; b.addEventListener('click', () => { st.wild = st.wild === 0 ? 2 : st.wild === 1 ? 0 : 1; save(); drawTab(); }); row.appendChild(b); first.parentNode.insertBefore(row, first.nextSibling); return r; };
});

/* ---- pe1_roaddata.js ---- */
/* The long roads: sixteen journeys between cities. Each has a crossroads (X), a side path (S), sometimes one more stretch (Y), one road story that opens the way, and one side quest.
 * Only what earlier chapters taught is asked. Text only; the maps and rules are in pe2_roads.js. ok = index of the right choice. */
window.NS_ROADS = [
{ id: 'r1', after: 'route1', next: 'millbrook', ch: 3, kind: 'cross', side: 'n', land: 'N.cart', x: 'Route 1: Old Oak Crossroads', s: 'Old Oak Hollow', game: 'whack',
  sign: ['OLD OAK CROSSROADS', 'East: Millbrook.  West: Port Haven.  North: Old Oak Hollow.'],
  who: 'Baker Dunn', hk: 'Town3', title: 'The Frozen Van',
  start: ['Stop, stop! My bread van is stuck across the road and it will not start.', 'The tablet that runs it froze this morning. Now it only shows one message, and an orange light.', 'I left some things up in Old Oak Hollow when I tried to fix it. Could you look? You have a drone. That is practically a mechanic.'],
  clues: [['A USB stick, half in the grass. The label says FREE ROUTE MAPS.', 'He plugged this into the tablet. Nobody knows where it came from.'], ['The delivery tablet\'s log book: "9:00 plugged in maps. 9:01 screen got slow. 9:03 other van got slow too."', 'It jumped to the second van by itself.'], ['A printed photo of the locked screen: "CALL THIS NUMBER TO UNLOCK".', 'A real repair shop never hides behind a frozen screen.']],
  ask: 'So, what do I do first with this van?', opt: ['Take its tablet off the network', 'Call the number on the screen', 'Plug the stick into my laptop to check'], ok: 0, no: ['That number belongs to whoever locked it. Never call it. What else?', 'Then the laptop catches it too. Leave that stick alone. What else?'],
  yes: ['Off the network. Yes, so it cannot jump again.', 'But the thing is still in there. Can your drone whack it out?'], win: ['It starts! The van starts!', 'I had a copy of my delivery list at the bakery, on paper. Best habit I ever had.', 'The road is yours. Watch the post in Millbrook: people there get very odd letters.'], done: ['Fresh bread, on time, and no strange sticks. Thank you again!'],
  q: { who: 'Little Ada', hk: 'Town8', title: 'Three Lost Kites', type: 'fetch', what: 'kite', intro: ['The wind took my three kites! One is somewhere on these crossroads and two blew up to the Hollow.', 'Will you look? They are red.'], spots: ['xa', 'sa', 'sb'], each: 'A red kite, caught in the grass.', win: ['All three! You are the best.', 'I wrote my full address on them so people could bring them back. My gran says a phone number is enough.'] } },

{ id: 'r2', after: 'route2', next: 'brightwater', ch: 4, kind: 'fork', side: 's', land: 'Z.hives', x: 'Route 2: Beekeepers\' Fork', s: 'Hive Lane', game: 'phish',
  sign: ['BEEKEEPERS\' FORK', 'East: Brightwater.  West: Millbrook.  South: Hive Lane.', 'Both paths meet again. Take the pretty one.'],
  who: 'Toll clerk Moss', hk: 'Town5', title: 'The Toll That Is Not There',
  start: ['Sorry, the road is closed until everyone has paid the new toll. That is what the message says!', 'Two coins, by phone, at a web address. Half the village has paid already.', 'I never saw a toll here in thirty years. The posters went up along Hive Lane last night. Have a look, please?'],
  clues: [['A poster: "ROAD TOLL! Pay in 10 minutes or pay double."', 'Rushing people is the oldest trick there is.'], ['A sticker with a square code, glued over an older one.', 'Under it you can still read the real poster: "Honey fair, Sunday."'], ['The web address on the poster: brightwater.gov.road-pay.example', 'The part right before the first slash is road-pay.example. That is not the city.']],
  ask: 'Well? Is the toll real? What should I tell people?', opt: ['Pay quickly before it doubles', 'It is fake: do not pay, ask the city directly', 'Send them your card number to check'], ok: 1, no: ['Doubling the price is how they stop you thinking. Try again.', 'That is exactly what they want. Try again.'],
  yes: ['Fake! And I nearly paid it twice.', 'They sent messages to everyone in the village. Help me sort the real ones from the traps.'], win: ['Not one more coin for those crooks.', 'I took down every poster. The road is open and it is free, as it always was.', 'Someone in Brightwater asked me if my password still worked. Strange question. Maybe you should ask why.'], done: ['No toll. Never was one. Have a good walk!'],
  q: { who: 'Beekeeper Orla', hk: 'Town6', title: 'Ask the Bees', type: 'judge', intro: ['My bees check every visitor at the door. I should learn from them.', 'I got two messages today. Tell me what to do.'], qs: [['"Your parcel is waiting. Open the attached file to see where." I ordered nothing.', ['Open it to be sure', 'Delete it, or report it', 'Forward it to my sister'], 1, 'No order, no parcel. The file is the trap.'], ['My bank texts: "Did you spend 90 coins? Reply YES or NO." I want to check safely.', ['Reply NO and wait', 'Tap the link in the text', 'Call the number on my bank card'], 2, 'Use a number you already have, never the one in the message.']], win: ['The bees agree with you. They hum when they agree.', 'Take a jar of honey for the road.'] } },

{ id: 'r3', after: 'route3', next: 'saltmere', ch: 7, kind: 'ring', side: 'n', land: 'Z.lifebuoy', y: 'Route 3: The Long Beach', x: 'Route 3: Gull Point', s: 'Lookout Dunes', game: 'accounts',
  sign: ['GULL POINT', 'East: Saltmere.  West: Brightwater.  North: Lookout Dunes.'],
  who: 'Lifeguard Kai Reed', hk: 'Town4', title: 'The Beach Is Closed?',
  start: ['Nobody goes past. The beach warning account says "SHARKS ON THE ROAD". On the road!', 'I run that account. I did not write that. And I cannot get in any more.', 'My hut is up in the Lookout Dunes. My notebook is there, my old phone, everything. Please help me find out how they got in.'],
  clues: [['Kai\'s notebook. One password, written once, with a list next to it: quiz site, surf shop, beach account.', 'The quiz site was in the news last month: all its logins leaked.'], ['The old phone shows eleven sign-in requests from last night: "Was this you? Approve?"', 'The twelfth one says: Approved, 02:14.'], ['The recent activity page, printed out: "New sign-in, unknown device, 02:14."', 'Same minute.']],
  ask: 'How did they get into my account?', opt: ['They tried a leaked password, then spammed me until I tapped yes', 'They guessed it from the shape of the waves', 'The lighthouse has a virus'], ok: 0, no: ['I wish. No. Look at the notebook and the phone together.', 'It is a lamp on a stick. Try again.'],
  yes: ['I did tap yes. I was half asleep.', 'Right. New password, codes, and throw them out. Walk me through it.'], win: ['I am back in, and they are out. A long passphrase and a proper key this time.', 'No sharks on the road. I checked myself.', 'Saltmere\'s mayor has been getting calls from "the bank" all week. You had better go.'], done: ['One password for one place. I put it on the hut wall. Well, not the password.'],
  duel: ['Skipper', 'Town1'], q: { who: 'Shell collector', hk: 'Town9', title: 'Shells in the Sand', type: 'fetch', what: 'shell', intro: ['I dropped four spiral shells between here and the long beach. My eyes are no good in this light.', 'If you see one shine, pick it up?'], spots: ['xa', 'ya', 'yb', 'sa'], each: 'A spiral shell, polished by the sea.', win: ['Four! One for each grandchild.', 'I back up my photos the same way: one here, one there, one far away.'] } },

{ id: 'r4', after: 'route4', next: 'copperline', ch: 8, kind: 'zig', side: 'n', land: 'Z.minecart', x: 'Route 4: Quarry Junction', s: 'The Old Quarry', game: 'scamcall',
  sign: ['QUARRY JUNCTION', 'East: Copperline.  West: Saltmere.  North: the Old Quarry (closed since the last boom).'],
  who: 'Gate guard Petra', hk: 'Town7', title: 'Orders by Telephone',
  start: ['Halt. Nobody passes. I had a call from the Chief Safety Inspector: rocks are falling, close the road.', 'He also said I must buy six gift cards for the emergency fund and read him the codes. I have bought four.', 'It does feel odd. My papers are in the hut up at the Old Quarry. Would you take a look while I hold the gate?'],
  clues: [['Four gift cards and a receipt.', 'No inspector, bank or police officer in the world is paid in gift cards.'], ['The real inspector\'s business card, pinned to the wall. The phone number on it is not the one that called.', 'A caller can make any number appear. That is why you ring back.'], ['The quarry wall. Dry, solid, covered in old moss.', 'Nothing has fallen here for years.']],
  ask: 'He will ring again in five minutes. What do I do?', opt: ['Read him the four codes, but not the rest', 'Hang up and call the inspector on the number from her card', 'Ask him if he is a real inspector'], ok: 1, no: ['Those codes are money. Once read out, it is gone. Try again.', 'He will say yes. They always say yes. Try again.'],
  yes: ['Her card. HER card. The inspector is a woman.', 'There goes the phone. Stay next to me and help me with this one.'], win: ['Ha! He hung up on ME.', 'The real inspector says the road is perfectly safe, and thank you.', 'Take care in Copperline. The machines there have caught something, and it spreads by itself.'], done: ['Hang up, look it up, call back. I say it in my sleep now.'],
  q: { who: 'Retired miner', hk: 'Town2', title: 'Old Stories, New Tricks', type: 'judge', intro: ['Fifty years underground and nobody ever fooled me. Then I got a telephone.', 'Two calls today. What would you say to them?'], qs: [['"Grandpa, it is me! I lost my phone, I need money, and please do not tell Mum."', ['Send it at once', 'Hang up and ring my grandson myself', 'Ask how much'], 1, 'Secrecy and hurry together. Check with someone you know, on a number you know.'], ['"This is computer support. Your machine has a virus. Install this so I can help."', ['Say no and hang up', 'Install it, he sounds polite', 'Give him only the password'], 0, 'Nobody who is real calls you out of the blue to look inside your computer.']], win: ['You would have made a fine miner. We trusted the lamp, not the voice.', 'Here, my lucky copper piece.'] } },

{ id: 'r5', after: 'route5', next: 'fernwick', ch: 11, kind: 'fork', side: 'n', land: 'Z.tractor', y: 'Route 5: Wheat Bend', x: 'Route 5: Windmill Crossing', s: 'Windmill Field', game: 'firewall',
  sign: ['WINDMILL CROSSING', 'East: Fernwick.  West: Copperline.  North: Windmill Field.'],
  who: 'Farmhand Joss', hk: 'Town9', title: 'Nine Stubborn Tractors',
  start: ['See that queue? Nine tractors, all stopped at once, right across the road. They drive themselves. Drove.', 'The boss put a new app on the tractor tablet yesterday. "Plough twice as fast." Now they take orders from somewhere else.', 'The tablet and the manuals are up in Windmill Field. I am not touching them. Will you?'],
  clues: [['The tractor\'s screen: "Update available: 412 days."', 'Every hole that was found and fixed in 412 days is still open here.'], ['The app: PLOUGH TURBO. It did not come from the official store. It asked for location, microphone and "full control".', 'A plough does not need a microphone.'], ['The maker\'s manual, never opened: "Install programs only from our own store. Keep updates on."', 'Page one.']],
  ask: 'How do we get them moving again, properly?', opt: ['Remove the app, install the updates, then block the strangers', 'Add a second speed app', 'Switch off the updates, they are slow'], ok: 0, no: ['Two of them fighting over nine tractors? Try again.', 'That is how we got here. Try again.'],
  yes: ['App gone. Updates going in now.', 'But orders are still knocking on the farm network. Can you hold the gate until it is done?'], win: ['Nine engines! Listen to that!', 'They are ploughing at normal speed. Normal is wonderful.', 'Farmer Oaks in Fernwick filled her whole house with clever gadgets. Clever is not the same as safe. You might visit.'], done: ['Official store, updates on. I painted it on the barn.'],
  duel: ['Barley', 'Town4'], q: { who: 'Miller Wynn', hk: 'Town6', title: 'Sacks Off the Cart', type: 'fetch', what: 'flour sack', intro: ['My cart hit a stone and three sacks of flour rolled off somewhere along the bend and up in the field.', 'My back is not what it was. Could you find them?'], spots: ['ya', 'yb', 'sb'], each: 'A sack of flour, only slightly squashed.', win: ['Three! Pancakes for the whole crossing.', 'You know, a mill and a phone are alike: let it run old and unfixed, and one day it bites.'] } },

{ id: 'r6', after: 'route6', next: 'scholarsReach', ch: 12, kind: 'cross', side: 's', land: 'Z.tentG', x: 'Route 6: Cairn Fork', s: 'Ranger Camp', game: 'smarthome',
  sign: ['CAIRN FORK', 'East: Scholar\'s Reach.  West: Fernwick.  South: Ranger Camp.', 'Add a stone to the cairn if you like.'],
  who: 'Ranger Isolde', hk: 'Town5', title: 'The Gate With a Mind of Its Own',
  start: ['Careful, stand back! This gate is a smart gate. It opens and shuts when it feels like it.', 'Yesterday it shut on a hay cart. Today it will not open at all. Somebody far away is playing with it.', 'Its control box is at my camp, down the south path. I only know trees. Would you read it for me?'],
  clues: [['The control box. A sticker under the lid: "PIN 0000. Please change after installation."', 'It has been installed for three years.'], ['The gate log: "Open. Shut. Open. Shut. Shut. Shut." From an address nobody at the camp knows.', 'It started the day the camp put its Wi-Fi name on a tourist map.'], ['A drawing of the camp network: gate, camera, visitors\' phones, ranger\'s laptop. All on one line.', 'One guest with a bad idea can reach everything.']],
  ask: 'So what does my gate need?', opt: ['A new PIN, its updates, and a network of its own', 'A bigger padlock', 'The PIN 1234, that is harder to guess'], ok: 0, no: ['The hacker is not standing at the gate. Try again.', 'That is the second one they try. Try again.'],
  yes: ['A network of its own. Like a separate field for the goats.', 'Show me. The camera and the heater need the same treatment.'], win: ['It opens when I say so. It shuts when I say so. Good gate.', 'The Academy is just ahead. They have a tall clock tower and even taller opinions.', 'Learn everything they offer. The people you are looking for studied there once.'], done: ['The gate behaves. The goats do not, but that is not a network problem.'],
  q: { who: 'Lost student', hk: 'Town8', title: 'Homework in the Wind', type: 'fetch', what: 'page', intro: ['My essay! Three pages, gone, all over the fork and the camp.', 'And no copy. I know. I KNOW.'], spots: ['xa', 'xb', 'sa'], each: 'A page of an essay, a little muddy.', win: ['All of it! Even the part I was proud of.', 'Three copies, two places, one far away. I am writing that on page one.'] } },

{ id: 'r7', after: 'route7', next: 'crossway', ch: 16, kind: 'ring', side: 'n', land: 'Z.cwMast', y: 'Route 7: Meadow Mile', x: 'Route 7: Signpost Roundabout', s: 'Relay Hill', game: 'directory',
  sign: ['SIGNPOST ROUNDABOUT', 'The screen above flickers: "CROSSWAY: turn back." Someone has written underneath: "It said Mintford yesterday."'],
  who: 'Coach driver Bram', hk: 'Town2', title: 'The Sign That Lies',
  start: ['Three times! Three times I have driven round this roundabout. The sign screen sends every coach back the way it came.', 'It asks some machine up on Relay Hill which road leads where. The machine answers. Wrongly.', 'So I pulled the barrier across. Nobody drives another lap until I can trust that sign. Can you go up and ask that machine a question?'],
  clues: [['The relay\'s list of names: "crossway = 10.0.7.66". The old label on the cabinet says 10.0.7.12.', 'The name is right. The address behind it was changed.'], ['A log line: "List edited from outside. Password: admin."', 'Whoever holds the list decides where everyone goes.'], ['A note from the last engineer: "If a sign lies, do not fix the sign. Fix what it asks."', 'Wise engineer.']],
  ask: 'And? Is my sign broken?', opt: ['The sign is fine. The directory it asks was changed', 'Yes, hit it', 'Crossway has moved'], ok: 0, no: ['I did. It said ow in green letters. Try again.', 'A whole city? Try again.'],
  yes: ['So it asks an honest question and gets a lying answer.', 'Then put the true list back, quick, before the noon coach comes.'], win: ['"CROSSWAY: straight on." Beautiful!', 'All aboard! Well, you can walk. It is a lovely morning.', 'A tall fellow in a grey coat was up at that relay last week. Never looked anyone in the eye. Mind yourself.'], done: ['Straight on! Straight on, it says! I could kiss that sign.'],
  duel: ['Hopper', 'Town1'], q: { who: 'Map maker Lio', hk: 'Town6', title: 'Names and Numbers', type: 'judge', intro: ['I draw maps of places nobody can see: networks!', 'Check two of my labels before I print them.'], qs: [['I wrote: "This number says WHICH SERVICE on a computer you want to reach." What is it called?', ['A port', 'A password', 'A pixel'], 0, 'Address for the building, port for the door.'], ['I wrote: "192.168.1.20 can be reached from anywhere in the world." Print it?', ['Yes', 'No, that is a private address', 'Only on Sundays'], 1, 'Private addresses only work inside their own network.']], win: ['Printed! Your name goes in the corner. Very small.', 'Here, take a copy.'] } },

{ id: 'r8', after: 'route8', next: 'mintford', ch: 19, kind: 'zig', side: 's', land: 'Z.barrels', x: 'Route 8: Canal Locks', s: 'Lock Keeper\'s Yard', game: 'wire',
  sign: ['CANAL LOCKS', 'East: Mintford.  West: Crossway.  South: the Lock Keeper\'s Yard.', 'Do not lean on the gates.'],
  who: 'Lock keeper Tilda', hk: 'Town7', title: 'Somebody Is Opening the Locks',
  start: ['The lock gates opened at midnight with nobody here. Water over the road, and me in my nightshirt.', 'They open when a message arrives on the wire. So somebody sent one.', 'My yard is just south. The recorder there keeps every message. Look what is in it, will you? I will keep the road shut until I know.'],
  clues: [['The recorder\'s strip: "OPEN 3. user=tilda pass=ducks." In plain letters.', 'Anybody on the path could read that and send it again.'], ['The gate\'s rule list. One line: "ALLOW anyone, from anywhere, to anything."', 'That is not a wall. That is a doormat.'], ['A second strip: the midnight message came from the cafe network, not from the yard.', 'The cafe should never be able to talk to the locks at all.']],
  ask: 'What is my mistake? I can take it.', opt: ['The rule lets everyone in, and the password travels in plain text', 'The ducks', 'The locks are too old'], ok: 0, no: ['The ducks have an alibi. Try again.', 'They held for a hundred years. Try again.'],
  yes: ['A doormat. My grandmother would be ashamed.', 'New rule: only my yard, only the locks, everything else denied. But first find me every message that does not belong.'], win: ['Shut, and they stay shut. The water is going down.', 'And the password is no longer ducks.', 'Mintford is dry, neat and very proud of its fingerprints. Not the finger kind. You will see.'], done: ['Default deny! I shout it at the ducks every morning.'],
  duel: ['Ferry', 'Town4'], q: { who: 'Duck counter', hk: 'Town9', title: 'Count the Ducklings', type: 'fetch', what: 'duckling', intro: ['Five eggs, five ducklings, and I count two. Three have wandered off since the water rose.', 'They answer to nothing. Good luck!'], spots: ['xa', 'xb', 'sb'], each: 'A duckling! It follows Bit at once.', win: ['Five! Look how they line up. Like packets.', 'And the last one always arrives late. Also like packets.'] } },

{ id: 'r9', after: 'route9', next: 'lumenBay', ch: 22, kind: 'cross', side: 'n', land: 'S.boat', y: 'Route 9: Tideline', x: 'Route 9: Dune Crossing', s: 'Wreck Cove', game: 'hashmatch',
  sign: ['DUNE CROSSING', 'East: Lumen Bay.  West: Mintford.  North: Wreck Cove.'],
  who: 'Harbour pilot Sela', hk: 'Town5', title: 'The Beacon Update',
  start: ['The road floods if the tide beacons are wrong, and they are wrong. They call high water low.', 'They got a software update this morning. It came from the usual page. Since then, nonsense.', 'The files are on the old terminal in Wreck Cove. You know about fingerprints of files, do you not? Go and compare them.'],
  clues: [['The maker\'s page, printed last week: "beacon.bin  SHA-256 7f3c...a91e".', 'A page printed before the trouble is worth a lot today.'], ['The file on the terminal: "beacon.bin  SHA-256 7f3c...a91f".', 'One letter different. That means a different file. There is no such thing as almost the same.'], ['An older check: "MD5 matches. OK!"', 'MD5 can be fooled. Two different files, one fingerprint.']],
  ask: 'The MD5 matches and it is only one letter off in the other. Close enough?', opt: ['Yes, one letter is nothing', 'No. A different hash is a different file', 'Only if we rename it'], ok: 1, no: ['Then the sea is only one letter deep. Try again.', 'A new name on the same wrong file. Try again.'],
  yes: ['Then somebody changed it and hoped nobody would look.', 'There are more copies on the terminal. Find me the real one.'], win: ['High is high, low is low. The road is dry again.', 'I printed the fingerprint and nailed it to the hut.', 'Lumen Bay is a city of testers. They break things to mend them, and always with a paper that says they may.'], done: ['The tide keeps its word. Now the beacons do too.'],
  duel: ['Brine', 'Town1'], q: { who: 'Bottle hunter', hk: 'Town2', title: 'Messages in Bottles', type: 'fetch', what: 'bottle', intro: ['Three bottles washed in last night, with messages inside. In code!', 'I found where they landed but the gulls moved them. Help me?'], spots: ['ya', 'yb', 'sa'], each: 'A bottle with a curl of paper. "KHOOR", it says.', win: ['KHOOR, KHOOR, KHOOR. Move every letter back by three... HELLO!', 'Somebody wrote hello three times. That is the nicest secret I ever broke. In ten seconds, mind you.'] } },

{ id: 'r10', after: 'route10', next: 'hollowPines', ch: 23, kind: 'zig', side: 'n', land: 'Z.scope', x: 'Route 10: Fern Hollow Fork', s: 'Fire Lookout', game: 'loghunt', vertical: 1,
  sign: ['FERN HOLLOW FORK', 'North: Hollow Pines.  South: Lumen Bay.  West: the Fire Lookout.'],
  who: 'Fire warden Alder', hk: 'Town4', title: 'The Helpful Intruder',
  start: ['Road closed. Somebody got into the fire alarm last night and left me a letter: "Your system is weak. You are welcome."', 'No name. No permission. And now I do not know if the alarm still works.', 'The letter and the logs are in the lookout, west of here. Read them for me. I need to know what was touched.'],
  clues: [['The letter: "I tested your alarm for free. Pay me and I will tell you what is wrong."', 'Nobody asked. That is not a test, and that is not a favour.'], ['The alarm log: "02:10 login. 02:11 siren muted. 02:40 logout."', 'He muted a fire siren. In a forest. To make a point.'], ['The warden\'s own form, blank: "Permission to test: who, what, when, how to stop."', 'It was hanging right there on the wall.']],
  ask: 'He says he did me a favour. Did he?', opt: ['Yes, he found a weakness', 'No. No permission, no scope, and he did harm', 'Only if we pay him'], ok: 1, no: ['Finding a weak door does not make it yours to open. Try again.', 'Paying him teaches the next one. Try again.'],
  yes: ['He muted the siren. That is what I cannot forgive.', 'Go through the rest of the log with me. I want to know every single thing he changed.'], win: ['Siren on, tested, and heard all the way to the village.', 'I filled in the form for a proper tester. With dates. And a phone number.', 'Hollow Pines is a quiet place. The quiet ones notice everything, and they post it, too.'], done: ['The siren works. I test it at noon. Do not jump.'],
  q: { who: 'Mushroom picker', hk: 'Town6', title: 'Safe to Touch?', type: 'judge', intro: ['Some mushrooms are food, some are trouble. My rule: never touch one without knowing whose wood it is.', 'You do the same with computers, I hear. Tell me.'], qs: [['The contract says: test shop.example. I find blog.shop.example. May I test it?', ['Yes, same name', 'Stop and ask first', 'Only at night'], 1, 'If it is not clearly in scope, you ask before you touch.'], ['I find a hole in a site I was never asked to test. What now?', ['Tell the owner privately', 'Post it so they hurry up', 'Go in and look around'], 0, 'Report it, give them time, do not use it.']], win: ['You would live long, picking mushrooms.', 'Here. These are the good kind.'] } },

{ id: 'r11', after: 'route11', next: 'beaconridge', ch: 27, kind: 'fork', side: 'n', land: 'S.dock', y: 'Route 11: Windy Shoulder', x: 'Route 11: Pylon Crossroads', s: 'Reservoir Shore', game: 'injlab',
  sign: ['PYLON CROSSROADS', 'East: Beaconridge.  West: Lumen Bay.  North: Reservoir Shore.'],
  who: 'Boat hirer Emrys', hk: 'Town9', title: 'One Thousand Bookings',
  start: ['See all those people across the road? They all booked boat number one. For today. At nine.', 'My booking kiosk went mad. It sold one boat a thousand times and then it emptied the price list.', 'The kiosk is up on the shore. I paid good money for it. Would you see what somebody typed into it?'],
  clues: [['The kiosk\'s last name entry: "Bob\' OR \'1\'=\'1".', 'Nobody is called that.'], ['The builder\'s note: "We glue the name straight into the database command. Works great!"', 'So whatever you type becomes part of the command.'], ['A second entry, in the comment box, with a script in it. The kiosk ran it for every visitor.', 'Two different holes. One bad habit.']],
  ask: 'So what do I tell the builder to fix?', opt: ['Ban the letter apostrophe', 'Prepared statements, and encode text before showing it', 'Make the kiosk louder'], ok: 1, no: ['And poor Mrs O\'Hara? Filters are easy to get around. Try again.', 'It is loud enough. Try again.'],
  yes: ['Typed text stays text. That is all? That is all!', 'Show me on the training copy. I gave you written permission, look, here, signed.'], win: ['One boat, one booking. The queue is laughing with me now, not at me.', 'I kept a report of it, with dates. You taught me that without saying so.', 'Beaconridge keeps the lights on for everyone. This week people there sleep badly. Go gently.'], done: ['Boat one is free at nine. Tomorrow. Really free.'],
  duel: ['Volt', 'Town1'], q: { who: 'Line walker', hk: 'Town7', title: 'Loose Bolts', type: 'fetch', what: 'bolt', intro: ['Four bolts fell off my belt between here and the shoulder. Big ones. A pylon would like them back.', 'I can walk the line or look at the ground. Not both.'], spots: ['xa', 'ya', 'yb', 'sb'], each: 'A heavy steel bolt.', win: ['Four. The pylon thanks you, and so does everyone who likes hot water.', 'Small parts hold big things. Forget one, and it is only a matter of wind.'] } },

{ id: 'r12', after: 'route12', next: 'frostgate', ch: 32, kind: 'ring', side: 'n', land: 'Z.snowman', x: 'Route 12: Snowfield Fork', s: 'The Frozen Relay', game: 'rulewriter', vertical: 1,
  sign: ['SNOWFIELD FORK', 'North: Frostgate.  South: Beaconridge.  West: the Frozen Relay.'],
  who: 'Snow warden Freya', hk: 'Town5', title: 'The Alarm Nobody Hears',
  start: ['The avalanche alarm rang two hundred times yesterday. Rabbits, mostly. So at night they switched it off.', 'And at night something really did move. I closed the road, because now I believe nothing.', 'The relay west of here keeps the alarm rules and the log. Tell me which ring was real.'],
  clues: [['The rule: "Ring if anything moves."', 'Anything. Rabbits, snow, a hat.'], ['The log: 199 tiny movements by day. One at 03:00, slow, wide, and every ten minutes exactly.', 'Rabbits do not keep time.'], ['A tired note: "Too many alarms. Turned it off. Sorry."', 'That is what noise does to good people.']],
  ask: 'Which one do I care about, and what do I change?', opt: ['All 200, ring louder', 'The 03:00 one. Tune the rule so it rings for that and not for rabbits', 'None, buy earplugs'], ok: 1, no: ['They will switch it off again by lunch. Try again.', 'Tempting. Try again.'],
  yes: ['Every ten minutes, exactly. That is not snow. That is a machine calling somebody.', 'Help me write the rule. And let us test it on yesterday before we trust it tonight.'], win: ['One ring. Only one, and it was the right one.', 'We found a little box in the snow, blinking. It is not blinking any more. I wrote it all in a report, root cause and everything.', 'Frostgate guards something very large and very cold. Look at the doors, not at the computers.'], done: ['Quiet all night. The good kind of quiet.'],
  duel: ['Flurry', 'Town4'], q: { who: 'Sled girl', hk: 'Town8', title: 'Mittens', type: 'fetch', what: 'mitten', intro: ['I had three mittens. Do not ask why three. Now I have none!', 'They are bright orange, so you cannot miss them. I missed them.'], spots: ['xa', 'xb', 'sa'], each: 'A bright orange mitten, frozen stiff.', win: ['Three mittens! One is the backup mitten.', 'See? Now you understand.'] } },

{ id: 'r12b', after: 'frostgate', next: 'gearworks', ch: 33, kind: 'zig', side: 'n', land: 'Z.gears', like: 'route13', y: 'Rail Road: Cutting', x: 'Rail Road: Points Junction', s: 'The Signal Box', game: 'cipher', fresh: 1,
  sign: ['POINTS JUNCTION', 'East: Gearworks.  West: Frostgate.  North: the Signal Box.', 'Trains have right of way. Always.'],
  who: 'Signalman Ott', hk: 'Town2', title: 'The Man With the Ladder',
  start: ['Points are locked, barrier is down, and I cannot get into my own signal box. The code was changed this morning.', 'A man came with a ladder and a yellow jacket. Everyone held the door for him. I held the door for him.', 'Go up and look round, would you? There must be some sign of what he did before I break a window.'],
  clues: [['The visitor book. Last entry: "Ladder check. Mr Smith." No company, no signature, nobody walked with him.', 'A ladder opens more doors than a key.'], ['A door wedge, still under the back door.', 'He made his own way back in, for later.'], ['The keypad. Four keys are shiny from use: 2, 5, 7, 9. The new code is scratched next to it, in a cipher.', 'He was afraid he would forget it. People are people.']],
  ask: 'What should I have done, when he came with that ladder?', opt: ['Checked the list, called the office, and gone in with him', 'Asked to see the ladder', 'Held the door more slowly'], ok: 0, no: ['It was a very good ladder. Try again.', 'Try again.'],
  yes: ['One phone call. That is all it would have cost me.', 'He scratched the new code in cipher. Can you break it?'], win: ['Click. Open. My own chair!', 'New code, no wedge, and a visitor book with a pencil on a string.', 'Gearworks is next. They take things apart there to see what is inside. Even programs.'], done: ['No list, no door. Not even for ladders.'],
  duel: ['Piston', 'Town1'], q: { who: 'Train spotter', hk: 'Town6', title: 'Numbers in a Notebook', type: 'judge', intro: ['I note the number of every train. You would be surprised what people let me see.', 'Two things I saw today. Good or bad?'], qs: [['A woman with no badge followed three workers through the staff gate. She smiled.', ['Fine, she smiled', 'Someone should ask her who she is visiting', 'Smile back'], 1, 'Following others through is tailgating. A polite question costs nothing.'], ['The office shows its screens to the window, so everyone on platform two can read them.', ['Turn the screens away', 'Read faster', 'Dim the lights'], 0, 'A screen facing a window is an open door for eyes.']], win: ['You see things too. Not many people do.', 'Here is a spare notebook. The first page is for today.'] } },

{ id: 'r13', after: 'route13', next: 'skyreach', ch: 37, kind: 'cross', side: 's', land: 'Z.toolkit', y: 'Route 13: Ridge Walk', x: 'Route 13: Turbine Crossroads', s: 'Turbine Yard', game: 'stepdebug',
  sign: ['TURBINE CROSSROADS', 'East: Skyreach.  West: Gearworks.  South: the Turbine Yard.'],
  who: 'Turbine tech Maud', hk: 'Town7', title: 'Backwards Blades',
  start: ['Nobody under the blades, please! Since the update every turbine turns backwards for one minute an hour.', 'We installed it on all of them at once. I know. I said so at the time.', 'The build machine is in the yard. Find out what went into that update and I will find out who I shout at.'],
  clues: [['The parts list: "windmath, bladekit, timekeeper". And one more: "bladeklt".', 'Look again. An L where the I should be.'], ['The signature on the update: valid. The vendor really did sign it.', 'A signature says who packed the box. Not what they packed by mistake.'], ['The rollout plan: "Test on one turbine. Wait a day. Then the rest." A line through all of it, and "NO TIME".', 'There is always time for one turbine.']],
  ask: 'The vendor signed it. So how did this get in?', opt: ['Signatures are useless', 'A lookalike package slipped into the vendor\'s own build', 'The wind did it'], ok: 1, no: ['It told us who to call. Useful enough. Try again.', 'It gets blamed for everything up here. Try again.'],
  yes: ['One letter. One single letter.', 'The odd little program is still running. Step through it with me and stop it at the right line.'], win: ['Round and round, and only one way.', 'New rule on the wall: one turbine, one day, then the rest. Nobody crosses it out.', 'Skyreach is all glass and logins. One key opens everything there. Think about that on the way up.'], done: ['Look at them go. The right way round.'],
  duel: ['Gale', 'Town4'], q: { who: 'Kite flyer', hk: 'Town9', title: 'Weather Notes', type: 'fetch', what: 'balloon tag', intro: ['I send up weather balloons. Three came down round here with their paper tags.', 'The tags have the readings. Without them it is only a burst balloon.'], spots: ['xa', 'ya', 'yb'], each: 'A paper tag: "wind 40, cold, lovely view".', win: ['Wind forty! I knew it.', 'I check my readings against the other station. If both say the same, I believe it.'] } },

{ id: 'r14', after: 'route14', next: 'voltmoor', ch: 41, kind: 'fork', side: 's', land: 'S.boat', x: 'Route 14: Riverbend Fork', s: 'The Boathouse', game: 'cloudconsole',
  sign: ['RIVERBEND FORK', 'East: Voltmoor.  West: Skyreach.  South: the Boathouse.'],
  who: 'River reader Anselm', hk: 'Town5', title: 'The River on Every Screen',
  start: ['The bridge ahead opens and shuts by the water level. Today the numbers say the river is a desert. So it stays shut.', 'My readings live in the cloud, whatever that is. It seems anyone can write in them.', 'My computer is in the boathouse. My nephew set it all up. He was very quick about it.'],
  clues: [['The store\'s settings: "Read: everyone. Write: everyone."', 'Reading a river level, fine. Writing one?'], ['The nephew\'s code, posted for all to see. Line 4: key = "RIVER-7731-LIVE".', 'He took it out the next day. The old version still shows it.'], ['The log page: "Logging: off (saves money)."', 'So nobody can say who wrote "desert".']],
  ask: 'What do we do about that key? He deleted it already.', opt: ['Then it is gone, all good', 'Cancel it and make a new one, kept in a vault', 'Delete it again, harder'], ok: 1, no: ['History keeps every version. Try again.', 'With feeling? Try again.'],
  yes: ['Cancel it. Of course. Like changing a lock.', 'Then help me shut the store to writers, and switch that log on.'], win: ['Two metres ten and rising. That is my river!', 'The bridge is moving. Off you go, both of you.', 'Voltmoor lies in the valley. No lights there last night. Not one. I do not like it.'], done: ['Two metres nine. She is calm today.'],
  duel: ['Eddy', 'Town1'], q: { who: 'Old angler', hk: 'Town2', title: 'Who May Touch What', type: 'judge', intro: ['I lend my rods to the whole village. Lately they come back broken, and nobody knows who.', 'You people solve this with computers all the time.'], qs: [['Everybody shares one key to the rod shed. A rod breaks. Who did it?', ['Impossible to say: give each person their own key', 'The tallest one', 'Ask the shed'], 0, 'A shared key hides who did what.'], ['Old Finn moved away last year. He still has a key.', ['Let him keep it, he is nice', 'Take back keys when people leave', 'Move the shed'], 1, 'Old accounts are open doors, even friendly ones.']], win: ['Own keys, and back when you leave. Even a fish would understand.', 'Take this one, it is fresh.'] } },

{ id: 'r15', after: 'route15', next: 'miragecity', ch: 42, kind: 'ring', side: 's', land: 'Z.pump', y: 'Route 15: Reed Causeway', x: 'Route 15: Marsh Crossroads', s: 'The Old Pump House', game: 'plantpanel',
  sign: ['MARSH CROSSROADS', 'East: Mirage City.  West: Voltmoor.  South: the Old Pump House.', 'If your feet are wet, the pump is off.'],
  who: 'Pump keeper Nessa', hk: 'Town7', title: 'Wet Feet',
  start: ['The road is under water because the pump stopped, and I dare not start it. Not like this.', 'It tripped last night, right after a man came to do "one quick update". From a stick.', 'The pump house is south. Read the panel and the notes, but do not press anything. Please do not press anything.'],
  clues: [['A memory stick, still in the panel. "QUICK UPDATE" in felt pen.', 'The pump was never on the internet. The stick walked in on two legs.'], ['The panel: "Safety valve: OFF. Pressure: rising. Start pump?"', 'The most dangerous button in the marsh is the friendly one.'], ['A paper list on a nail, very old: "1 Safety. 2 Cooling. 3 Power. 4 Pump."', 'Somebody\'s grandfather knew exactly what he was doing.']],
  ask: 'Everyone is shouting at me to start it. What comes first?', opt: ['The pump, people are wet', 'Safety, then the rest, in the order on the paper', 'The update again'], ok: 1, no: ['And if it bursts they will be wetter. Try again.', 'Over my drowned body. Try again.'],
  yes: ['Grandfather\'s list. I walk past it every day.', 'Stay with me at the panel. You read, I press.'], win: ['Hear that? Slow and even. The water is going.', 'No more sticks. There is a box by the door for them now, and it has no bottom.', 'Mirage City, then. Remember on the way: there, what you see is not what is.'], done: ['Dry road, dry socks. What more do you want?'],
  duel: ['Mire', 'Town4'], q: { who: 'Frog listener', hk: 'Town8', title: 'The Quiet Frogs', type: 'fetch', what: 'recorder', intro: ['I left three little recorders in the reeds to hear the frogs. I cannot remember where.', 'Listen for a very small beep.'], spots: ['xa', 'ya', 'yb'], each: 'A tiny recorder, still blinking.', win: ['Listen. That one is a frog. That one... is a recording of a frog.', 'Hard to tell, is it not? Get used to that, where you are going.'] } }
];

/* ---- pe2_roads.js ---- */
/* Polish pack: the long roads. Every road between two cities gets a junction (X), a side path (S) and on eight roads one more stretch (Y), built from the look of its own route.
 * The way on opens after that road's story; a side quest is optional. Whoever has already been in the next city finds the road open. State: st.flags rdo_<id> open, rd_<id> story done, rdc_<id><n> clue, rs_<id> side quest done, rq_<id>_<spot> found; st.cnt rd_<id>, rs_<id> stage. */
(window.NS_PACKS = window.NS_PACKS || []).push(function polishRoads() {
  const PO = window.NS_POLISH, DATA = window.NS_ROADS; if (!T1 || !DATA) { PO.missed.push('roads'); return; }
  const fl = f => !!st.flags[f], cnt = k => st.cnt[k] || 0, W0 = 1000, V0 = 600;
  const rng = seed => { let s = seed | 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const sid = s => { let h = 7; for (const c of s) h = h * 31 + c.charCodeAt(0) | 0; return h; };
  // ---------------------------------------------------------------- shapes, drawn for a road that runs west to east with the side path at the top
  const SH = {
    cross: { m: [[[-12, 300], [180, 308], [350, 294], [500, 300], [680, 308], [840, 296], [1012, 300]]], arm: [[500, 300], [508, 210], [494, 110], [500, -12]], nook: [[500, 300], [492, 380], [440, 440], [360, 462]], end: [340, 464], xb: [830, 470], mid: [500, 300], post: [548, 268], q: [420, 340] },
    ring: { m: [[[-12, 300], [180, 294], [330, 306], [416, 300]], [[584, 300], [700, 306], [850, 294], [1012, 300]]], c: [500, 300, 84, 62], arm: [[500, 238], [506, 160], [496, 80], [500, -12]], nook: [[500, 362], [520, 440], [610, 480], [700, 470]], end: [720, 470], xb: [190, 460], mid: [500, 300], post: [600, 262], q: [560, 398] },
    fork: { m: [[[-12, 300], [130, 296], [250, 300], [340, 206], [500, 168], [660, 206], [750, 300], [880, 306], [1012, 300]], [[250, 300], [350, 396], [500, 424], [650, 396], [750, 300]]], arm: [[500, 168], [494, 90], [500, -12]], nook: [[500, 424], [470, 480], [390, 500]], end: [370, 502], xb: [860, 460], mid: [500, 300], post: [282, 268], q: [566, 436] },
    zig: { m: [[[-12, 300], [120, 300], [220, 190], [360, 170], [450, 270], [520, 410], [660, 440], [780, 340], [880, 300], [1012, 300]]], arm: [[330, 172], [336, 90], [330, -12]], nook: [[640, 440], [650, 482], [730, 498]], end: [750, 498], xb: [240, 440], mid: [450, 270], post: [370, 140], q: [560, 456] },
    bend: { m: [[[-12, 250], [110, 250], [210, 140], [370, 116], [470, 220], [550, 350], [690, 370], [790, 270], [912, 250]]], spur: [[[300, 118], [310, 76], [400, 66]], [[600, 366], [560, 402], [450, 412]]], ya: [418, 68], yb: [432, 412], mid: [470, 220], duel: [470, 214] }
  };
  const P = (id, pts, r) => ({ id, pts, r: r || [14, 12], spk: r ? r[1] - 2 : 10, av: r ? 13 : 18 });
  const circle = (c, n) => Array.from({ length: n + 1 }, (_, i) => [c[0] + Math.cos(i / n * 6.2832) * c[2], c[1] + Math.sin(i / n * 6.2832) * c[3]]);
  // looks: small things each region already has on its own road
  function look(id) { const d = MAPDEF[id], t0 = (d.decor && d.decor[d.decor.length - 1].th) || [.12, .3, .36, .4, .43], cut = [1, .8, .4, .5, .5]; let c = 0; const th = t0.map((v, i) => c += (v - (i ? t0[i - 1] : 0)) * cut[i]), mixes = [...new Set((d.forests || []).map(f => Array.isArray(f) ? f[4] : f.mix).filter(Boolean))]; return { base: d.ground && d.ground.base, speck: d.ground && d.ground.speck, pathCol: d.pathCol, decor: [{ th }], mix: mixes.length ? mixes : ['meadow'], singles: [...new Set((d.singles || []).map(s => s[2]))], enc: d.enc }; }
  const dist = (pl2, x, y) => { let m = 1e9; for (const pts of pl2) for (const q of pts) { const d = Math.hypot(q[0] - x, q[1] - y); if (d < m) m = d; } return m; };

  // ---------------------------------------------------------------- small set pieces: things that belong together, laid out by hand
  const FOOT = {}; Object.values(MAPDEF).forEach(d => (d.props || []).forEach(p => { if (!FOOT[p[0]] && p[3]) FOOT[p[0]] = [p[3], p[4]]; })); Object.assign(FOOT, { 'N.millhouse': [28, 20], 'B.cabin': [32, 22], 'Z.t3Turbine': [8, 4], 'S.dock': [0, 0], 'Z.beachkiosk': [28, 14], 'Z.train': [100, 14] });
  const SET = {
    rest: [36, [['S.bench', -10, 0], ['Z.lampc', 18, 2], ['N.flowerbed', -12, 22]]], rest2: [36, [['Z.benchpark', 0, 0], ['N.flowerbed', -34, 4], ['N.flowerbed', 34, 4]]], picnic: [40, [['N.picnic', 0, 0], ['Z.blanket', 38, 10], ['T.bigrock', -38, -4]]],
    hay: [50, [['N.haystack', -26, -8], ['N.haystack', 2, -16], ['N.haystack', -10, 12], ['N.scarecrow', 34, 4]]], farm: [72, [['Z.railfence', -44, 40], ['Z.railfence', 0, 40], ['Z.railfence', 44, 40], ['N.scarecrow', 0, -6]], [-62, -30, 62, 26]], cart: [40, [['N.cart', 0, 0], ['N.crates', 36, 4], ['N.haystack', -36, 4]]],
    hives: [44, [['Z.hives', -22, -10], ['Z.hives', 22, -10], ['Z.hives', 0, 14], ['N.flowerbed', -40, 18], ['N.flowerbed', 40, 18]]], stall: [46, [['Z.farmstand', 0, 0], ['N.crates', 46, 4], ['Z.barrow', -46, 6]]], boats: [46, [['S.boat', -20, 0], ['S.boat', 20, 8], ['Z.driftwood', 0, 26]]], nets: [48, [['Z.netrack', 0, 0], ['Z.lobster', 42, 6], ['Z.barrels', -42, 4]]],
    beach: [50, [['N.parasol', -20, 0], ['Z.towel', -20, 14], ['N.parasol', 24, 6], ['Z.towel2', 24, 20], ['Z.sandcastle', 2, 30]]], surf: [44, [['Z.surf', 0, 0], ['Z.towel', 34, 8], ['Z.lifebuoy', -34, 2]]], kiosk: [48, [['Z.beachkiosk', 0, 0], ['N.parasol', 46, 10], ['S.bin', -40, 4]]], hut: [54, [['B.cabin', 0, 0], ['Z.logs', 52, 2], ['N.crates', -52, 0]]], hut2: [54, [['B.cabin', 0, 0], ['Z.barrels', 52, 2], ['S.boat', -54, 6]]],
    quarry: [54, [['Z.rockpile', -30, -10], ['Z.rockpile', 8, -18], ['Z.gravel', 26, 8], ['Z.minecart', -18, 18]]], dig: [58, [['Z.jib', 0, 0], ['Z.rockpile', 48, 4], ['Z.gravel', -44, 6], ['Z.cone', -16, 20], ['Z.cone', 20, 20]]], camp: [54, [['Z.tentG', -34, 0], ['Z.tentO', 36, -4], ['Z.fire', 0, 18], ['Z.logs', 0, 36]]], camp2: [44, [['Z.tentG', 0, 0], ['Z.fire', 38, 12], ['Z.logs', -40, 10]]], snowcamp: [48, [['Z.tentB', 0, 0], ['Z.fire', 40, 12], ['Z.sled', -42, 10]]], snow: [40, [['Z.snowman', 0, 0], ['Z.snowman', 30, 10], ['Z.sled', -32, 10]]],
    mast: [40, [['Z.cwMast', 0, 0], ['Z.servers', 40, 8], ['Z.railfence', -34, 14]]], post: [44, [['Z.booth', 0, 0], ['Z.cone', -26, 10], ['Z.cone', 26, 10], ['Z.lampc', 40, 0]]], locks: [48, [['Z.barrels', -34, 0], ['Z.stack', 8, 0], ['Z.coil', 38, 10]]], look: [46, [['Z.watertower', 0, 0], ['Z.scope', 34, 12], ['Z.logs', -36, 10]]], pylon: [40, [['Z.brPylon', 0, 0], ['Z.rocks', 34, 8]]], pylon2: [70, [['Z.brPylon', -44, 0], ['Z.brPylon', 0, -14], ['Z.brPylon', 44, -28]]],
    rail: [62, [['Z.stack', -34, 0], ['Z.gears', 8, 4], ['Z.signal', 40, 0], ['Z.barrels', -4, 26]]], train: [110, [['Z.train', 0, 0], ['Z.signal', -112, 14], ['Z.stack', 88, 28]]], turbine: [52, [['Z.t3Turbine', -20, 0], ['Z.windsock', 34, 12]]], turbines: [70, [['Z.t3Turbine', -46, 6], ['Z.t3Turbine', 4, -14], ['Z.t3Turbine', 50, 8]]], reeds: [40, [['T.reed', -20, 0], ['T.reed', 0, -8], ['T.reed', 18, 2], ['Z.wreck', 4, 22]]], pump: [58, [['Z.tank', -34, 0], ['Z.tank', 4, -6], ['Z.pipes', -8, 24], ['Z.barrels', 48, 10]]],
    rocks: [34, [['Z.rocks', -14, 0], ['T.bigrock', 18, 4], ['Z.rocks', 6, -16]]], logs: [36, [['T.log', -12, 0], ['T.stump', 22, 6], ['T.log', 4, -16]]], flowers: [34, [['N.flowerbed', -20, 0], ['N.flowerbed', 20, 0], ['N.flowerbed', 0, 16]]], cairns: [36, [['Z.cairn', -20, 0], ['Z.cairn', 12, -8], ['Z.waystone', 26, 10]]], mill: [66, [['N.millhouse', 0, 0], ['N.haystack', 62, 0], ['N.crates', -58, 0]]], shells: [34, [['Z.driftwood', 0, 0], ['Z.shells', 26, 8], ['Z.shells', -24, 10]]], wild: [30, [['T.mush', -12, 0], ['T.stump', 8, 4], ['T.mush', 20, -6]]], wash: [44, [['Z.rocks', 0, 0], ['T.stump', 32, 6], ['T.log', -34, 6]]]
  };
  // which pieces stand on which road: [junction], [side path], [stretch], then how open the land is and whether the side path has a lake
  const DRESS = { r1: [['farm', 'cart', 'rest', 'picnic', 'logs'], ['logs', 'rest', 'wild']], r2: [['hives', 'stall', 'flowers', 'rest'], ['hives', 'flowers', 'hives']], r3: [['kiosk', 'beach', 'surf', 'shells'], ['hut', 'shells', 'shells'], ['beach', 'boats', 'surf', 'shells'], 1, 1], r4: [['quarry', 'dig', 'rest', 'rocks'], ['dig', 'quarry', 'quarry']], r5: [['mill', 'farm', 'hay', 'cart'], ['mill', 'hay', 'farm'], ['farm', 'farm', 'hay', 'rest'], 1], r6: [['cairns', 'camp2', 'rest', 'rocks', 'logs'], ['camp', 'cairns', 'logs']], r7: [['post', 'rest2', 'farm', 'rest'], ['mast', 'rocks', 'logs'], ['farm', 'hay', 'picnic', 'rest']], r8: [['locks', 'boats', 'rest', 'wash'], ['locks', 'hut2', 'boats'], null, 0, 1], r9: [['boats', 'nets', 'shells', 'shells'], ['nets', 'shells', 'boats'], ['shells', 'boats', 'nets', 'shells'], 1, 1], r10: [['logs', 'wild', 'rest', 'rocks', 'wild'], ['look', 'hut', 'wild']], r11: [['pylon2', 'pylon', 'rocks', 'rest'], ['boats', 'rocks', 'picnic'], ['pylon2', 'pylon', 'rocks', 'cairns'], 1, 1], r12: [['snow', 'snowcamp', 'rocks', 'cairns'], ['mast', 'snowcamp', 'rocks']], r12b: [['train', 'rail', 'rocks', 'post'], ['rail', 'rocks', 'rail'], ['rail', 'rocks', 'quarry']], r13: [['turbine', 'rocks', 'turbine', 'rest'], ['turbines', 'locks', 'rocks'], ['turbine', 'cairns', 'turbine', 'rocks'], 1], r14: [['hut2', 'boats', 'rest', 'wash'], ['hut2', 'boats', 'locks'], null, 0, 1], r15: [['reeds', 'reeds', 'camp2', 'wash'], ['pump', 'reeds', 'wash'], ['reeds', 'boats', 'reeds', 'wash'], 1, 1] };
  const ovalLake = (cx, cy, rx, ry, r) => { const n = 11, pts = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, m = .82 + r() * .3; pts.push([Math.round(cx + Math.cos(a) * rx * m), Math.round(cy + Math.sin(a) * ry * m)]); } let P2 = pts; for (let k = 0; k < 2; k++) { const q = []; P2.forEach((p, i) => { const b = P2[(i + 1) % P2.length]; q.push([Math.round(p[0] * .75 + b[0] * .25), Math.round(p[1] * .75 + b[1] * .25)], [Math.round(p[0] * .25 + b[0] * .75), Math.round(p[1] * .25 + b[1] * .75)]); }); P2 = q; } return P2; };

  // one map from a shape. T maps the drawing to the real direction of travel.
  function build(o) {
    const LK = o.look, r = rng(sid(o.id)), T = o.T, w = o.w, h = o.h, paths = o.paths.map(p => P(p[0], p[1].map(T), p[2])), lines = paths.map(p => lerpPts(p.pts, 8)), keep = o.keep.map(k => [...T(k), k[2] || 34]), props = [], clear = keep.map(k => [k[0], k[1], k[2]]), fields = [], lakes = [], rivers = [], ponds = [];
    const room = (x, y, m, px, top) => x > px && y > top && x < w - px && y < h - 40 && dist(lines, x, y) > m && keep.every(k => Math.hypot(k[0] - x, k[1] - y) > k[2] + m - 2);
    const best = (m, px, top, want, tall) => { let b = null; for (let i = 0; i < 260; i++) { const x = Math.round(px + r() * (w - 2 * px)), y = Math.round(top + r() * (h - top - 46)); if (!room(x, y, m, px, top) || (tall && (dist(lines, x, y - tall) < 24 || dist(lines, x - 30, y - tall) < 20 || dist(lines, x + 30, y - tall) < 20 || dist(lines, x, y - tall / 2) < 34))) continue; const d = dist(lines, x, y), s = Math.abs(d - want) + r() * 30; if (!b || s < b[2]) b = [x, y, s, d]; } return b; };
    (o.props || []).forEach(p => { const q = T([p[1], p[2]]); props.push([p[0], Math.round(q[0]), Math.round(q[1]), ...p.slice(3)]); });
    if (o.canal) { rivers.push({ id: 'canal', pts: [[-12, 66], [w + 12, 66]], r: [16, 14], m: 14, av: 18 }); keep.push([w * .3, 66, 40], [w * .7, 66, 40]); }
    if (o.water) { const b = best(66, 96, 84, 90) || best(56, 80, 80, 70); if (b) { const rx = Math.min(104, Math.round(b[3] * 1.05)), ry = Math.min(56, Math.round(b[3] * .62)); lakes.push({ pts: ovalLake(b[0], b[1], rx, ry, r), av: 8, lily: [[b[0] - 20, b[1] + 4], [b[0] + 24, b[1] - 2]] }); [-.6, 0, .6].forEach(k => keep.push([Math.round(b[0] + rx * k), b[1], ry + 14])); clear.push([b[0], b[1] + ry + 8, 26]); } }
    (o.sets || []).forEach(n => { const S0 = SET[n]; if (!S0) return; const tall = Math.max(...S0[1].map(p => { const a = artOf(p[0]), im = Array.isArray(a) ? a[0] : a; return (im && im.height || 0) - p[2]; })), tl = tall > 48 ? tall : 0, b = best(S0[0] - 4, S0[0] + 20, 84, S0[0] + 8, tl) || best(S0[0] * .8, S0[0], 80, S0[0], tl) || (o.sets.length < 4 && best(S0[0] * .62, S0[0] * .8, 76, S0[0], tl)); if (!b) return; if (S0[2]) fields.push({ r: [b[0] + S0[2][0], b[1] + S0[2][1], b[0] + S0[2][2], b[1] + S0[2][3]], crop: ['wheat', 'veg', 'sprout'][Math.floor(r() * 3)], dir: r() < .5 ? 'h' : 'v' }); S0[1].forEach(p => { if (!artOf(p[0])) return; const f = FOOT[p[0]] || [0, 0]; props.push([p[0], b[0] + p[1], b[1] + p[2], f[0], f[1]].concat(p[0] === 'Z.fire' ? [{ fs: 150 }] : [])); if (p[0] === 'N.millhouse') props.push(['N.sails', b[0] + p[1] + 5, b[1] + p[2] + 1, 0, 0, { fs: 260 }]); }); keep.push([b[0], b[1], S0[0]]); clear.push([b[0], b[1], S0[0]]); });
    // woods fill the land; the road, the clearings and the lawns on its sunny side stay open
    const wide = LK.sparse || o.open, mx = i => LK.mix[i % LK.mix.length], F = [[-6, -6, w + 6, 34, mx(0)], [-6, h - 22, w + 6, h + 8, mx(0)]]; if (o.dead) F.push([-6, 34, 26, h - 22, mx(0)], [w - 26, 34, w + 6, h - 22, mx(0)]);
    lines.forEach((L, k) => L.forEach((q, i) => { if (i % 3) return; const g = wide ? 0 : 12 + 14 * Math.abs(Math.sin(i * .045 + k * 2)); clear.push([q[0], q[1] + 16 + g * .5, 32 + g]); }));
    if (wide) { for (let i = 0; i < (o.dead ? 5 : 9); i++) { const x = r() * (w - 150), y = 40 + r() * (h - 150), ww = 110 + r() * 130, hh = 60 + r() * 60; F.push({ r: [Math.round(x), Math.round(y), Math.round(x + ww), Math.round(y + hh)], mix: mx(i), ell: 1, gx: 22, gy: 13 }); } }
    else { const cols = 4, rw = Math.ceil(w / cols); for (let i = 0; i < cols; i++) F.push({ r: [i * rw, 34, i * rw + rw - 10, h - 24], mix: mx(i + 1), gx: 21, gy: 13 }); }
    const singles = []; for (let i = 0; i < 6 && LK.singles.length; i++) { const b = best(40, 40, 70, 56); if (b) singles.push([b[0], b[1], LK.singles[i % LK.singles.length]]); }
    const d = { id: o.id, name: o.name, kind: 'route', w, h, ground: LK.speck == null ? (LK.base ? { base: LK.base } : {}) : { base: LK.base, speck: LK.speck }, propAvoid: 1, paths, ponds, lakes, rivers, bg: fields.map(f => ['field', f]).concat([['paths']], rivers.map(q => ['river', q.id]), rivers.length ? [['ripples', ['canal']]] : [], lakes.map((_, i) => ['lake', i])), clear, decor: LK.decor, forests: F, singles, props, keepOut: fields.map(f => [f.r[0] - 4, f.r[1] - 4, f.r[2] + 4, f.r[3] + 8]), inter: o.inter || [], zones: [], enc: LK.enc, exits: o.exits, gates: o.gates || [], start: o.start, npcs: o.npcs || [], road: o.road };
    if (LK.pathCol) d.pathCol = LK.pathCol; return d;
  }

  const ROAD = {}, HOME = {};   // HOME[map id] = road
  DATA.forEach((R, ri) => {
    const A = MAPDEF[R.after], B = MAPDEF[R.next]; if (!A || !B) { PO.missed.push('road ' + R.id); return; }
    const out = A.exits.find(e => e.to === R.next), inn = B.exits.find(e => e.to === R.after); if (!out || !inn) { PO.missed.push('road exits ' + R.id); return; }
    const LK = look(R.like || R.after), X = R.id + 'x', S = R.id + 's', Y = R.y ? R.id + 'y' : null, vert = !!R.vertical, up = R.side === 'n', C = SH[R.kind]; const DR = DRESS[R.id]; LK.sparse = !!DR[3]; if (!LK.enc || !LK.enc.length) LK.enc = (MAPDEF[R.next].enc || []).slice();
    const k = up ? p => p : p => [p[0], V0 - p[1]], T = vert ? p => { const q = k(p); return [q[1], W0 - q[0]]; } : p => { const q = k(p); return [q[0], q[1]]; }, w = vert ? V0 : W0, h = vert ? W0 : V0;
    const side = vert ? (up ? 'w' : 'e') : (up ? 'n' : 's'), opp = { n: 's', s: 'n', w: 'e', e: 'w' }[side], fwd = vert ? 'n' : 'e', back = vert ? 's' : 'w', DIRS = { n: 'up', s: 'down', e: 'right', w: 'left' };
    // the side path: drawn with its way in at the bottom, then turned to face the junction
    const SW = 640, SVH = 540, ST = opp === 's' ? p => p : opp === 'n' ? p => [p[0], SVH - p[1]] : opp === 'e' ? p => [p[1] / SVH * SW, p[0] / SW * SVH] : p => [(SVH - p[1]) / SVH * SW, p[0] / SW * SVH];
    const sIn = ST([320, 516]), sClue = [[168, 236], [480, 214], [322, 112]].map(ST), sSpots = { sa: ST([110, 420]), sb: ST([540, 400]) };
    const armEnd = T([C.arm[C.arm.length - 1][0], 22]), armC = T([C.arm[C.arm.length - 1][0], 0]), av = vert ? armC[1] : armC[0], sC = ST([320, 540]), sv = opp === 'n' || opp === 's' ? sC[0] : sC[1];
    const xb = T(C.xb), xa = T(C.end), blk = T([926, 300]), who = T([888, 276]), q = T(C.q), post = T(C.post);
    const main = C.m.map((m, i) => ['road' + i, m]); if (C.c) main.push(['ring', circle(C.c, 28)]);
    if (R.q.spots && R.q.spots.includes('xb')) { let n = null; main.forEach(m => lerpPts(m[1], 8).forEach(p => { const d = Math.hypot(p[0] - C.xb[0], p[1] - C.xb[1]); if (!n || d < n[2]) n = [p[0], p[1], d]; })); main.push(['trail', [[n[0], n[1]], [(n[0] + C.xb[0]) / 2 + 12, (n[1] + C.xb[1]) / 2], [C.xb[0], C.xb[1]]], [7, 5]]); }
    const lastA = [Math.round(T([W0 - 24, 300])[0]), Math.round(T([W0 - 24, 300])[1])], firstA = [Math.round(T([24, 300])[0]), Math.round(T([24, 300])[1])], pos = p => p.map(Math.round);
    const block = R.id === 'r1' ? 'Z.truck' : R.id === 'r5' ? 'Z.tractor' : 'N.roadblock', gate = 'g_' + X, need = { flag: 'rdo_' + R.id };
    const gr = vert ? [blk[0] - 46, blk[1] - 6, blk[0] + 46, blk[1] + 4] : [blk[0] - 6, blk[1] - 44, blk[0] + 6, blk[1] + 44];
    const mids = vert ? [270, 330] : [270, 330], oldAt = out.at.slice(), oldDir = out.dir, innDir = inn.dir, aMid = (out.a + out.b) / 2, afterAt = out.side === 'e' ? [A.w - 22, aMid] : [aMid, 24];
    const EX = [{ side: back, a: mids[0], b: mids[1], to: R.after, at: afterAt.map(Math.round), dir: DIRS[back] }, { side: fwd, a: mids[0], b: mids[1], to: Y || R.next, at: Y ? null : oldAt, dir: Y ? DIRS[fwd] : oldDir, needs: need, msg: R.who + ' is blocking the road. Better talk first.' }, { side, a: Math.round(av - 30), b: Math.round(av + 30), to: S, at: pos(sIn), dir: DIRS[side] }];
    const mid = R.kind === 'ring' ? (vert ? 'T.blossom' : 'T.blossom') : null;
    const npcs = [NPCX(R.who, R.hk, Math.round(who[0]), Math.round(who[1]), R.done, { r: 0, dir: DIRS[back], road: R.id }), NPCX(R.q.who, R.q.hk, Math.round(q[0]), Math.round(q[1]), R.q.win, { r: 0, dir: 'down', side: R.id })];
    MAPDEF[X] = build({ id: X, name: R.x, look: LK, T, w, h, road: R.id, sets: DR[0], canal: R.id === 'r8', water: R.id !== 'r8' && !vert && ri % 2 === 0, paths: main.concat([['arm', C.arm, [11, 9]], ['nook', C.nook, [9, 7]]]), keep: [[...C.end, 40], [...C.xb, 22], [888, 276, 26], [926, 300, 40], [...C.q, 30], [...C.post, 24]].concat(C.c ? [[C.c[0], C.c[1], 46]] : []), exits: EX, start: firstA,
      props: [['N.signpost', ...C.post, 4, 3], ['N.picnic', C.end[0], C.end[1] + 4, 14, 5]], gates: [{ id: gate, rect: gr.map(Math.round), needs: need, openMsg: 'The road is open' }], npcs,
      inter: [{ x: Math.round(post[0]), y: Math.round(post[1]), r: 18, lines: R.sign }, { x: Math.round(xa[0]), y: Math.round(xa[1]), r: 20, lines: ['A picnic table with a view. Somebody has carved "the network is people" into it.'] }] });
    MAPDEF[X].props.push([block, Math.round(blk[0]), Math.round(blk[1]) + (block === 'N.roadblock' ? 8 : 14), 0, 0, { gate }]); if (C.c) { const c = T([C.c[0], C.c[1]]); MAPDEF[X].singles.push([Math.round(c[0]), Math.round(c[1]) + 14, LK.singles[0] || 'oak']); MAPDEF[X].props.push([R.id === 'r12' ? 'Z.snowman' : R.id === 'r3' || R.id === 'r15' ? 'T.bigrock' : 'N.flowerbed', Math.round(c[0]), Math.round(c[1]) + 26, 10, 4]); }
    MAPDEF[S] = build({ id: S, name: R.s, look: LK, T: ST, w: SW, h: SVH, dead: 1, road: R.id, sets: DR[1], water: !!DR[4], paths: [['in', [[320, 552], [314, 440], [330, 350], [322, 262]]], ['l', [[322, 270], [240, 262], [176, 252]], [9, 7]], ['r', [[322, 270], [410, 250], [474, 230]], [9, 7]], ['t', [[322, 270], [330, 190], [322, 130]], [9, 7]], ['a', [[318, 430], [220, 440], [124, 424]], [7, 5]], ['b', [[318, 420], [430, 424], [528, 404]], [7, 5]]],
      keep: [[168, 232, 44], [480, 210, 44], [322, 108, 44], [110, 420, 26], [540, 400, 26], [322, 262, 40]], exits: [{ side: opp, a: Math.round(sv - 32), b: Math.round(sv + 32), to: X, at: pos(armEnd), dir: DIRS[opp] }], start: pos(sIn), props: [] });
    { const d = MAPDEF[S], put = (key, p, dx, dy, a, b, o) => { if (artOf(key)) d.props.push([key, Math.round(p[0] + dx), Math.round(p[1] + dy), a, b].concat(o ? [o] : [])); }; const cc = ST([322, 262]), offs = sClue.map(c => { const l = Math.hypot(c[0] - cc[0], c[1] - cc[1]), u = [(c[0] - cc[0]) / l, (c[1] - cc[1]) / l]; return [u[0] * 28, u[1] * (u[1] > 0 ? 40 : 22)]; }); put(R.land, sClue[2], offs[2][0], offs[2][1], 12, 6); put('N.crates', sClue[0], offs[0][0], offs[0][1], 10, 5); put('Z.toolkit', sClue[1], offs[1][0], offs[1][1], 13, 5); }
    ROAD[R.id] = { R, X, S, Y, vert, side, fwd, back, clues: sClue.map((p, i) => ({ map: S, x: Math.round(p[0]), y: Math.round(p[1]) + 4, i })), spots: { xa: [X, pos([xa[0], xa[1] - 0])], xb: [X, pos(xb)], sa: [S, pos(sSpots.sa)], sb: [S, pos(sSpots.sb)] } };
    if (Y) { const YW = 900, YH = 500, b = SH.bend, YT = ri % 2 ? p => [p[0], YH - p[1]] : p => p, dl = YT(b.duel), y0 = 250, nps = []; if (R.duel) nps.push(DUELX(R.duel[0], R.duel[1], Math.round(dl[0]), Math.round(dl[1]), 'left', 'rd_' + R.id, ['basics'], ['#ffb060', '#d88030', '#ffd8a0'], { range: 118, xp: 60, intro: ['There you are! I have walked this stretch all day for a good rival.'], win: ['Ha! Worth the walk.'], lose: ['Better luck on the way back.'], after: ['You again! Good roads to you.', 'Want a practice round?'] }));
      MAPDEF[Y] = build({ id: Y, name: R.y, look: LK, T: YT, w: YW, h: YH, road: R.id, sets: DR[2], water: ri % 2 === 0 || !!DR[4], paths: [['road', b.m[0]], ['s0', b.spur[0], [8, 6]], ['s1', b.spur[1], [8, 6]]], keep: [[...b.ya, 30], [...b.yb, 30], [...b.duel, 26]], exits: [{ side: 'w', a: y0 - 30, b: y0 + 30, to: X, at: lastA, dir: 'left' }, { side: 'e', a: y0 - 30, b: y0 + 30, to: R.next, at: oldAt, dir: oldDir }], start: [24, y0], npcs: nps, props: [['S.bench', b.yb[0] + 30, b.yb[1] - 8, 11, 4]] });
      EX[1].at = [24, y0]; ROAD[R.id].spots.ya = [Y, pos(YT(b.ya))]; ROAD[R.id].spots.yb = [Y, pos(YT(b.yb))]; }
    else if (R.duel) MAPDEF[X].npcs.push(DUELX(R.duel[0], R.duel[1], Math.round(T([210, R.kind === 'zig' ? 196 : 298])[0]), Math.round(T([210, R.kind === 'zig' ? 196 : 298])[1]), DIRS[back], 'rd_' + R.id, ['basics'], ['#ffb060', '#d88030', '#ffd8a0'], { range: 118, xp: 60, intro: ['There you are! I have waited at this junction all day for a good rival.'], win: ['Ha! Worth the wait.'], lose: ['Better luck on the way back.'], after: ['You again! Good roads to you.', 'Want a practice round?'] }));
    // join the maps up. If the old route was already laid out, its arrival point in the town is already in the town's own scale.
    const last = Y || X; if (A._arr) MAPDEF[last]._arr = 1; out.to = X; out.at = firstA; out.dir = DIRS[fwd]; inn.to = last; inn.at = Y ? [900 - 24, 250] : lastA; inn.dir = innDir || DIRS[back];
    [X, S, Y].forEach(m => { if (m) HOME[m] = R.id; }); const ci = CHAIN.indexOf(R.after); if (ci >= 0) CHAIN.splice(ci + 1, 0, ...[X, Y].filter(Boolean));
    const AU2 = window.NSAudio; if (AU2 && AU2.TRACK_FOR_MAP) [X, S, Y].forEach(m => { if (!m) return; AU2.TRACK_FOR_MAP[m] = AU2.trackForMap(R.like || R.after); AU2.AMBIENCE_FOR_MAP[m] = AU2.ambienceForMap(R.like || R.after); });
  });
  PO.roads = ROAD;
  // whoever has been in the next city already (or finished the story) is never stopped
  const letBy = () => { const fin = !qState().ch; Object.values(ROAD).forEach(D2 => { if (!fl('rdo_' + D2.R.id) && (fin || fl('visited_' + D2.R.next))) st.flags['rdo_' + D2.R.id] = 1; }); }; letBy();

  // ---------------------------------------------------------------- marks on the ground
  const mk = (rows, pal2) => { const c = cv(rows[0].length, rows.length); spr(c.getContext('2d'), 0, 0, rows, pal2); return c; };
  const MARK = ['.ooooo.', 'oyyyyyo', 'oyyoyyo', 'oyyoyyo', 'oyyyyyo', 'oyyoyyo', '.oyyyo.', '..oyo..', '...o...'], gem = [mk(['...o...', '..owo..', '.owcwo.', 'owcccwo', '.owcwo.', '..owo..', '...o...'], { o: '#1a4a6a', w: '#ffffff', c: '#5ae0ff' }), mk(['.......', '...o...', '..owo..', '.owcwo.', '..owo..', '...o...', '.......'], { o: '#1a4a6a', w: '#ffffff', c: '#5ae0ff' })], mark = mk(MARK, { o: '#4a2a10', y: '#ffd60a' }), mark2 = mk(['.......'].concat(MARK.slice(0, 8)), { o: '#4a2a10', y: '#ffe45a' });
  const bm0 = buildMap; buildMap = function (def) { const sc = bm0.apply(this, arguments); if (def.road && ROAD[def.road]) { sc.clues = []; const D2 = ROAD[def.road], put = (x, y, fr, on, id) => { const o = { img: fr[0], fa: fr, fs: 380, x: x - 3, y: y - 34, sy: y + 40, tk: '', on }; if (id) o.y = y - 9; sc.objs.push(o); sc.clues.push({ x, y, o, on, id }); };
    D2.clues.forEach(c => { if (c.map === def.id) put(c.x, c.y, [mark, mark2], () => cnt('rd_' + def.road) >= 1 && !fl('rdc_' + def.road + c.i), null); });
    if (D2.R.q.type === 'fetch') D2.R.q.spots.forEach(s => { const p = D2.spots[s]; if (p && p[0] === def.id) put(p[1][0], p[1][1], gem, () => cnt('rs_' + def.road) === 1 && !fl('rq_' + def.road + '_' + s), s); });
    (sc.npcs || []); marks(sc); } return sc; };
  const marks = sc => { if (sc && sc.clues) sc.clues.forEach(c => { c.o.hide = !c.on(); }); };
  // a small "!" over the two people who need you
  const NM = {}; const sn0 = spawnMapNpcs; spawnMapNpcs = function (sc, def) { sn0.apply(this, arguments); if (!def.road) return; sc.npcs.forEach(n => { if (!n.road && !n.side) return; const id = n.road || n.side, o = { img: mark, fa: [mark, mark2], fs: 380, x: Math.round(n.x) - 3, y: Math.round(n.y) - 52, sy: n.y + 60, tk: '' }; sc.objs.push(o); sc.clues.push({ x: -999, y: -999, o, on: n.road ? () => !fl('rd_' + id) && (cnt('rd_' + id) === 0 || found(id) === 3) : () => !fl('rs_' + id) && (cnt('rs_' + id) === 0 || (ROAD[id].R.q.type === 'fetch' && left(id) === 0)) }); }); marks(sc); };
  const redo = () => { Object.keys(HOME).forEach(m => marks(MAPS[m])); }, found = id => [0, 1, 2].filter(i => fl('rdc_' + id + i)).length, left = id => ROAD[id].R.q.spots.filter(s => !fl('rq_' + id + '_' + s)).length;

  // ---------------------------------------------------------------- the road story
  const lvl = n => n < 18 ? 1 : n < 36 ? 2 : 3, reward = (id, xp, cr) => { addXP(xp); st.shards += 2; if (st.flags.t3c33_done || cnt('credits')) st.cnt.credits = cnt('credits') + cr; hudUp(); save(); };
  function roadTalk(id) {
    const D2 = ROAD[id], R = D2.R, s = cnt('rd_' + id), n = found(id);
    if (fl('rd_' + id)) return speak(R.who, R.done);
    if (s === 0) return speak(R.who, R.start, () => { st.cnt['rd_' + id] = 1; redo(); save(); AU('sfx', 'quest'); say('Road story: ' + R.title); speak('Bit', ['Three things to look at in ' + R.s + '. I will mark them for you.']); hudUp(); });
    if (n < 3) return speak(R.who, [n ? 'You found something already? There must be more in ' + R.s + '.' : R.s + ' is just off the junction, ' + ({ n: 'north', s: 'south', e: 'east', w: 'west' })[D2.side] + ' of here.', 'Looked at ' + n + ' of 3.']);
    if (s === 1) return ask(id); game(id);
  }
  function choose(who, q, opts, ok, no, yes) { const ord = shuf(opts.map((_, i) => i)), wrong = opts.map((_, i) => i).filter(i => i !== ok); speak(who, [q], null, { choices: ord.map(i => ({ label: opts[i], next: () => { if (i === ok) { AU('sfx', 'correct'); yes(); } else { AU('sfx', 'wrong'); speak(who, [Array.isArray(no) ? no[wrong.indexOf(i)] || no[0] : no], () => choose(who, q, opts, ok, no, yes)); } } })) }); }
  function ask(id) { const R = ROAD[id].R; choose(R.who, R.ask, R.opt, R.ok, R.no, () => { st.cnt['rd_' + id] = 2; save(); speak(R.who, R.yes, () => game(id)); }); }
  // the borrowed games speak of other people and places: on the road they use this road's names
  const WORDS = { r3: [[/\bTam\b/g, 'Kai'], [/\btam(?=[.@_])/g, 'kai']], r6: [[/Fernwick farmhouse/g, 'The ranger camp'], [/farmhouse/g, 'camp']], r15: [[/power station/g, 'pump house']] };
  function reword(id) { const W = WORDS[id]; if (!W) return () => {}; const fix = n => { if (n.nodeType === 3) { let t = n.data; W.forEach(w => { t = t.replace(w[0], w[1]); }); if (t !== n.data) n.data = t; } else if (n.childNodes) n.childNodes.forEach(fix); }; const mo = new MutationObserver(L => L.forEach(m => m.type === 'characterData' ? fix(m.target) : m.addedNodes.forEach(fix))); mo.observe(document.body, { childList: true, subtree: true, characterData: true }); return () => mo.disconnect(); }
  const KIND = { whack: 'worm', phish: 'phish', accounts: 'spyware', scamcall: 'phish', firewall: 'botnet', smarthome: 'botnet', directory: 'redirector', wire: 'sniffer', hashmatch: 'collider', loghunt: 'spyware', injlab: 'injector', rulewriter: 'beacon', cipher: 'ransomware', stepdebug: 'obfuscator', cloudconsole: 'bucketleech', plantpanel: 'overloader' };
  function run(g, o, done) { const api = gameApi(g); if (!api) { say('That game is not loaded'); return done({ win: true }); } const kd = KIND[g] || 'worm', m = MALWARE.find(x => x[0] === kd); o = Object.assign({ level: 1, lives: 3, embedded: true, backLabel: 'Back to the road', malware: { name: m ? m[1] : 'Malware', kind: kd }, questions: PO.pool() }, o); busy = true; stopInput(); battleAudio(trackOfGame(g, false), 200); let ended = false; o.onEnd = r => { if (ended) return; ended = true; r = r || {}; busy = false; cooldown = 10; t1.last = null; st.ok += r.correct || 0; st.bad += r.wrong || 0; audioHere(); hudUp(); save(); done(r); }; t1.last = { name: g, opts: o }; try { api.start(o); } catch (e) { console.error(e); busy = false; t1.last = null; audioHere(); say('That game failed to start'); } }
  function game(id) { const R = ROAD[id].R; speak('Bit', [s1(R)], () => { const off = reword(id); run(R.game, { network: R.title, level: lvl(R.ch) }, r => { off(); if (!r.win) return speak(R.who, ['Not yet. Take a breath, then we try again.']); speak(R.who, R.win, () => { setFlag('rd_' + id); setFlag('rdo_' + id); reward(id, 60 + R.ch * 4, 15); AU('jingle', 'victory'); say('Road story done: ' + R.title); redo(); }); }); }); }
  const s1 = R => ({ whack: 'It is in the tablet. Ready when you are. Whack it before it hides again.', phish: 'Sort these with me: real ones left alone, traps thrown out.', cipher: 'A small cipher. Turn it until it reads like words.', firewall: 'Hold the gate. Good traffic in, everything else out.' })[R.game] || 'I have a connection. Let us put this right.';

  // ---------------------------------------------------------------- side quests
  function sideTalk(id) {
    const Q = ROAD[id].R.q, s = cnt('rs_' + id); if (fl('rs_' + id)) return speak(Q.who, [Q.win[Q.win.length - 1]]);
    if (s === 0) return speak(Q.who, Q.intro, null, { choices: [{ label: 'I will help', next: () => { st.cnt['rs_' + id] = 1; redo(); save(); AU('sfx', 'quest'); say('Side quest: ' + Q.title); if (Q.type === 'judge') judge(id, 0); else speak('Bit', ['I will keep my sensors open. Small things glitter when I am close.']); } }, { label: 'Not now' }] });
    if (Q.type === 'judge') return judge(id, 0); const n = left(id); if (n) return speak(Q.who, [n === 1 ? 'Only one more to find!' : n + ' still missing. Try the ends of the small paths.']); finish(id);
  }
  function judge(id, i) { const Q = ROAD[id].R.q; if (i >= Q.qs.length) return finish(id); const q = Q.qs[i]; choose(Q.who, q[0], q[1], q[2], 'Hmm. Are you sure? Think of what could go wrong. ' + (i ? '' : 'I will ask again.'), () => speak(Q.who, [q[3]], () => judge(id, i + 1))); }
  function finish(id) { const R = ROAD[id].R; speak(R.q.who, R.q.win, () => { setFlag('rs_' + id); reward(id, 35 + R.ch * 2, 8); AU('sfx', 'item'); say('Side quest done: ' + R.q.title); redo(); }); }

  const tt0 = t1Talk; t1Talk = function (n) { if (n && n.road && HOME[scn.id] === n.road) { roadTalk(n.road); return true; } if (n && n.side && HOME[scn.id] === n.side) { sideTalk(n.side); return true; } return tt0(n); };
  const act0 = action; action = function () { if (!busy && !menuOpen && !talk && !wlock && scn.clues && HOME[scn.id]) { const v = DV[pl.dir], tx = pl.x + v[0] * 9, ty = pl.y + v[1] * 9; const c = scn.clues.filter(q => q.on() && q.x > 0).map(q => [Math.min(Math.hypot(q.x - tx, q.y - ty), Math.hypot(q.x - pl.x, q.y - pl.y)), q]).filter(q => q[0] < 26).sort((a, b) => a[0] - b[0])[0]; if (c) return pickUp(c[1]); } return act0(); };
  function pickUp(c) { const id = HOME[scn.id], R = ROAD[id].R; if (c.id) { speak('', [R.q.each], () => { setFlag('rq_' + id + '_' + c.id); redo(); AU('sfx', 'item'); const n = left(id); say(n ? R.q.title + ': ' + n + ' to go' : 'All found. Back to ' + R.q.who); }); return; }
    const i = ROAD[id].clues.findIndex(q => Math.abs(q.x - c.x) < 2 && Math.abs(q.y - c.y) < 2), t = R.clues[i]; speak('', [t[0]], () => speak('Bit', [t[1]], () => { setFlag('rdc_' + id + i); redo(); const n = found(id); hudUp(); if (n >= 3) speak('Bit', ['That is all of it. Back to ' + R.who + '.']); else say('Clue ' + n + ' of 3'); })); }

  // ---------------------------------------------------------------- Bit knows the way
  const LINE = ['portHaven', 'route1', 'millbrook', 'route2', 'brightwater', 'route3', 'saltmere', 'route4', 'copperline', 'route5', 'fernwick', 'route6', 'scholarsReach', 'route7', 'crossway', 'route8', 'mintford', 'route9', 'lumenBay', 'route11', 'beaconridge', 'route12', 'frostgate', 'gearworks', 'route13', 'skyreach', 'route14', 'voltmoor', 'route15', 'miragecity', 'blackroute', 'nullisle'];
  const hn0 = hintNow; hintNow = function () { const here = scn && !scn.indoor && scn.id, id = here && HOME[here]; if (!id) return hn0(); const D2 = ROAD[id], R = D2.R, q = qState(), DN = { n: 'north', s: 'south', e: 'east', w: 'west' };
    if (!fl('rd_' + id) && (!fl('rdo_' + id) || cnt('rd_' + id))) { const s = cnt('rd_' + id), n = found(id); if (s && n < 3) return here === D2.S ? 'Look at the marked spots. ' + n + ' of 3 so far.' : R.s + ' is ' + DN[D2.side] + ' of the junction. Three things to look at there.'; if (!s) return here === D2.X ? 'The road ' + DN[D2.fwd] + ' is blocked. Talk to ' + R.who + '.' : 'Back to the junction first.'; return 'We have it all. Go back to ' + R.who + '.'; }
    if (here === D2.S) return 'Nothing more to do here. The junction is ' + DN[{ n: 's', s: 'n', e: 'w', w: 'e' }[D2.side]] + '.'; if (!q.ob) return hn0(); const ch = chOf(q.ch.id), o = ch && ch.objs && ch.objs[q.oi], to = (o && o.at) || (ch && ch.place), t = LINE.indexOf(to === 'hollowPines' || to === 'route10' ? 'lumenBay' : to), a = LINE.indexOf(R.after === 'route10' ? 'lumenBay' : R.after); if (id === 'r10') return 'Travel ' + (to === 'hollowPines' ? 'north' : 'south') + ' to ' + ((MAPDEF[to] || {}).name || 'town') + '. ' + q.ob.text + '.'; if (t < 0 || a < 0) return hn0(); return 'Travel ' + DN[t > a ? D2.fwd : D2.back] + ' to ' + (MAPDEF[to] || {}).name + '. ' + q.ob.text + '.'; };

  // the mission page lists the road story and side quest you are on
  const mt0 = missionTab; missionTab = function (add) { mt0(add); const on = Object.keys(ROAD).filter(id => (cnt('rd_' + id) && !fl('rd_' + id)) || (cnt('rs_' + id) && !fl('rs_' + id))), dn = Object.keys(ROAD).filter(id => fl('rd_' + id)).length, ds2 = Object.keys(ROAD).filter(id => fl('rs_' + id)).length; add('h3', 'On the road'); on.forEach(id => { const D2 = ROAD[id], R = D2.R; if (cnt('rd_' + id) && !fl('rd_' + id)) add('p', R.title + ': ' + (found(id) < 3 ? 'look around ' + R.s + ', ' + found(id) + ' of 3' : 'go back to ' + R.who)); if (cnt('rs_' + id) && !fl('rs_' + id)) add('p', R.q.title + ': ' + (R.q.type === 'fetch' ? (left(id) ? left(id) + ' ' + R.q.what + (left(id) > 1 ? 's' : '') + ' to find' : 'go back to ' + R.q.who) : 'talk to ' + R.q.who)); }); add('p', 'Road stories: ' + dn + ' of ' + Object.keys(ROAD).length + '.  Side quests: ' + ds2 + ' of ' + Object.keys(ROAD).length + '.', 'soft'); };

  // a phone keeps only the last few of these maps in memory
  const used = [], go0 = go; go = function (to, at, o) { if (to && HOME[to.id]) { letBy(); applyAllGates(); const i = used.indexOf(to.id); if (i >= 0) used.splice(i, 1); used.push(to.id); while (used.length > 7) { const old = used.shift(); if (MAPS[old] && MAPS[old] !== scn && MAPS[old] !== to && (st.loc || {}).map !== old) delete MAPS[old]; } } return go0(to, at, o); };
  // a save made on one of these roads: the base game did not know the map yet when it started
  if (st.loc && HOME[st.loc.map] && scn.id !== st.loc.map) { const m = getMap(st.loc.map); if (m) { scn = m; pl.x = st.loc.x; pl.y = st.loc.y; pl.dir = st.loc.dir || 'down'; if (blockedBox(m, pl.x, pl.y)) { pl.x = m.start[0]; pl.y = m.start[1]; } for (const t of trail) { t[0] = pl.x; t[1] = pl.y; } fit(); hudUp(); } }
  applyAllGates();
});

/* ---- pf_shell.js ---- */
/* Polish pack: the page around the game. (1) the whole screen on every phone, whatever the phone reports while it turns; (2) one save = one hero: no second choice, no second naming;
 * (3) tools for testing stay out of the player's menu; (4) a new version is picked up by itself. */
(function () {
  const s = document.createElement('style'); s.id = 'ns-shell'; s.textContent = [
    'html{-webkit-text-size-adjust:100%;text-size-adjust:100%}',                       // iPhones enlarge long text by themselves after a turn
    '#stage>#c{width:100%!important;height:100%!important}',                           // the picture always fills its frame, even before it is measured again
    '#rot{top:-140px;bottom:-140px;left:-140px;right:-140px;padding:164px}',           // home-screen apps report a page shorter than the screen
    '@media (orientation:portrait) and (pointer:coarse){html,body{background:#06121f}#stage,#title,#cover,#menu,#zone,#stick,#btnA,#btnB,#clockpill,#hint{visibility:hidden!important}}',
    '#menuBtn{left:max(8px,calc(var(--sl) - 12px))}#bitBtn{left:max(62px,calc(var(--sl) + 42px))}#bubble{left:max(8px,calc(var(--sl) - 12px))}#toast{right:max(10px,calc(var(--sr) - 12px))}',
    'body:not(.lefty) #stick{left:max(26px,calc(var(--sl) - 8px))}body.lefty #stick{right:max(26px,calc(var(--sr) - 8px))}',
    '#menu{padding-left:max(14px,var(--sl));padding-right:max(14px,var(--sr))}',
    '#mtabs button[data-tab=games]{display:none!important}',
    '#title.nsback .tcards button:not(.sel),#title.nsback #tnl{display:none!important}#title.nsback .tcard{pointer-events:none}'
  ].join('\n'); document.head.appendChild(s);
  // a new version: take it at once on the title screen, otherwise the next time the player comes back to the game
  const sw = navigator.serviceWorker; if (!sw || !location.protocol.startsWith('http')) return; let had = !!sw.controller, due = false, done = false;
  const calm = () => { const P = window.NS_POLISH; if (!P || !P.ev) return false; try { return P.ev('!title.hidden||(!busy&&!talk&&!menuOpen&&!wlock)'); } catch (e) { return false; } };
  const take = back => { if (!due || done) return; const T = document.getElementById('title'); if (!(T && !T.hidden) && !back) return; if (document.activeElement && document.activeElement.id === 'tname') return; if (!calm()) return; done = true; try { if (T && T.hidden) NS_POLISH.ev('save()'); } catch (e) {} location.reload(); };
  sw.addEventListener('controllerchange', () => { if (!had) { had = true; return; } due = true; take(false); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'visible') return; if (due) return take(true); sw.getRegistration().then(r => r && r.update()).catch(() => {}); });
})();
(window.NS_PACKS = window.NS_PACKS || []).push(function polishShell() {
  const PO = window.NS_POLISH, has = () => !!(st.name && (st.started || st.m > 0 || st.xp > 0 || st.lvl > 1 || Object.keys(st.flags || {}).some(f => !/^(visited_portHaven|rdo_)/.test(f)))) || st.xp > 0 || st.lvl > 1 || st.m > 0;
  // the picture and its frame must agree; looked at four times a second, whatever events the phone sends
  let fw = 0, fh = 0; setInterval(() => { const r = stage.getBoundingClientRect(); if (!r.width || !r.height) return; const off = Math.abs(cvs.width / cvs.height - r.width / r.height) > .02; if (off || Math.abs(r.width - fw) > 1 || Math.abs(r.height - fh) > 1) { fw = r.width; fh = r.height; fit(); porLayout(); } }, 250);

  // ---------------------------------------------------------------- one save, one hero
  const sub = $('tsub'), sub0 = sub.textContent, go1 = tStart.textContent;
  function dress() {
    const b = has(); title.classList.toggle('nsback', b); document.querySelectorAll('#title button[data-hero]').forEach(x => { x.disabled = b && x.dataset.hero !== st.hero; }); if (!b) { sub.textContent = sub0; tStart.textContent = go1; return; }
    tPick = st.hero === 'girl' ? 'girl' : 'boy'; tName.value = nm(); tSel(tPick); tName.value = nm(); const q = qState(); sub.textContent = 'Welcome back, ' + nm() + '. ' + (q.ch ? 'Chapter ' + q.ch.id + ': ' + (q.ch.title || q.ch.name || '') : 'Level ' + st.lvl); tStart.textContent = 'Continue';
  }
  const ts0 = tSel; tSel = function (k) { return ts0(has() ? (st.hero === 'girl' ? 'girl' : 'boy') : k); };
  tStart.addEventListener('click', e => { if (has()) { tPick = st.hero === 'girl' ? 'girl' : 'boy'; tName.value = nm(); } else setTimeout(() => { if (title.hidden) { st.started = 1; save(); } }, 0); }, true);
  dress(); document.addEventListener('nscoverdone', dress);

  // ---------------------------------------------------------------- the menu without test tools; the hero is fixed; Reset really starts again
  const om0 = openMenu; openMenu = function (t) { if (t === 'games') t = 'mission'; if (tab === 'games') tab = 'mission'; return om0(t); };
  const KEEP = ['fast', 'lefty', 'motion', 'wild', 'quizDuels', 'noTime'];
  const dt0 = drawTab; drawTab = function () {
    if (tab === 'games') tab = 'mission'; const r = dt0.apply(this, arguments); if (tab !== 'settings') return r;
    mbody.querySelectorAll('.srow').forEach(w => { const l = w.firstChild && w.firstChild.textContent; if (l === 'Hero' || l === 'Demo: open all roads') w.remove(); else if (l === 'Saved progress') { const b = w.querySelector('button'); if (b && resetArm) b.addEventListener('click', e => { e.stopImmediatePropagation(); wipe(); }, true); } }); return r;
  };
  function wipe() { const o = {}; KEEP.forEach(k => { if (st[k] !== undefined) o[k] = st[k]; }); try { localStorage.setItem(SAVE, JSON.stringify(o)); Storage.prototype.setItem = function () {}; } catch (e) {} location.reload(); }
  PO.shell = { has, dress, wipe };
});
