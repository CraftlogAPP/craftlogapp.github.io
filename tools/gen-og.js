/* Dexware - Generator fuer das OG-/Social-Bild (1200x630).
 * Blaue Farbwelt wie dexware.app und das Zeichen „Eis & Indigo“ (seit 10.12.2026): Navy-Grund,
 * Wortmarke Eisblau -> Indigo, Umlaufbahn mit App-Kugeln, blauer Planet und Sterne; Schrift Inter (assets/).
 * Rendert via Edge headless (gleiche Technik wie PruefDex/dexware/gen-brand.js).
 *
 *   node tools/gen-og.js [ziel.png]
 *
 * Voraussetzung: Microsoft Edge (Windows). Pfad ueber $EDGE ueberschreibbar.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const OUT = process.argv[2] || path.join(__dirname, '..', 'assets', 'og-image.png');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'dexware-og-'));
const EDGE =
  process.env.EDGE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

const W = 1200;
const H = 630;

const DEFS = `
  <linearGradient id="tile" x1="0" y1="0" x2="0.5" y2="1">
    <stop offset="0%"  stop-color="#5B8DF7"/>
    <stop offset="42%" stop-color="#2563EB"/>
    <stop offset="100%" stop-color="#16225C"/>
  </linearGradient>
  <linearGradient id="sheen" x1="0" y1="0" x2="0.5" y2="1">
    <stop offset="0%"  stop-color="#FFFFFF" stop-opacity="0.20"/>
    <stop offset="46%" stop-color="#FFFFFF" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="dwhite" x1="0.1" y1="0" x2="0.5" y2="1">
    <stop offset="0%"  stop-color="#FFFFFF"/>
    <stop offset="100%" stop-color="#DCE6FB"/>
  </linearGradient>
  <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%"  stop-color="#FCD34D"/>
    <stop offset="100%" stop-color="#F59E0B"/>
  </linearGradient>`;

/** 4-Punkt-Funken (Sparkle) um (cx,cy) mit Radius r. */
function sparkle(cx, cy, r, fill) {
  const k = r * 0.16;
  const d = `M${cx},${cy - r} Q${cx + k},${cy - k} ${cx + r},${cy} Q${cx + k},${cy + k} ${cx},${cy + r} Q${cx - k},${cy + k} ${cx - r},${cy} Q${cx - k},${cy - k} ${cx},${cy - r} Z`;
  return `<path d="${d}" fill="${fill}"/>`;
}

/** Dexware-Markenzeichen „Aufbruch“ in Blau (Stil 12/2026) aus der Sammel-App: dexware-app/assets/brand/dexware-mark.svg (viewBox 0 0 100 100). */
function markSvg(px) {
  // DEXWARE_MARK=<svg> ueberschreibt die Quelle (z. B. Worktree der Sammel-App vor dem Zusammenfuehren)
  const quelle = fs.readFileSync(process.env.DEXWARE_MARK || 'C:/Users/2easy/Desktop/dexware-app/assets/brand/dexware-mark.svg', 'utf8');
  return quelle.replace(/<!--[^]*?-->\s*/, '').replace('<svg ', `<svg width="${px}" height="${px}" `);
}

/** Deko wie dexware.app: gekippte Umlaufbahn mit den App-Kugeln des Zeichens, blauer Planet, Sterne. */
function deko() {
  const kugel = { blau: ['#93C5FD', '#2563EB'], violett: ['#DDD6FE', '#8B5CF6'], eis: ['#A5F3FC', '#06B6D4'], gelb: ['#FFE08A', '#F59E0B'] };
  const bahn = (cx, cy, rx, ry, rot, w, op, kugeln) => {
    const a = (rot * Math.PI) / 180;
    const auf = (t) => { const x = rx * Math.cos(t), y = ry * Math.sin(t); return [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]; };
    return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="url(#bahn)" stroke-width="${w}" opacity="${op}" transform="rotate(${rot} ${cx} ${cy})"/>`
      + kugeln.map(([grad, farbe, r]) => { const [x, y] = auf((grad * Math.PI) / 180); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r * 2.4}" fill="url(#hof)" opacity=".5"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="url(#k-${farbe})"/>`; }).join('');
  };
  const sterne = [[60, 70, 9, 0.6], [470, 60, 6, 0.5], [880, 560, 7, 0.5], [1150, 330, 6, 0.45], [70, 560, 7, 0.55], [700, 120, 5, 0.4]];
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0"><defs>
    <linearGradient id="bahn" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${W}" y2="0"><stop offset="0" stop-color="#DCE8FF" stop-opacity=".1"/><stop offset=".6" stop-color="#EAF1FF" stop-opacity=".6"/><stop offset="1" stop-color="#EAF1FF" stop-opacity=".2"/></linearGradient>
    <radialGradient id="pl" cx="34%" cy="30%" r="74%"><stop offset="0" stop-color="#F2F6FF"/><stop offset=".16" stop-color="#A9C4FF"/><stop offset=".48" stop-color="#5B86FF"/><stop offset=".8" stop-color="#5B45E0"/><stop offset="1" stop-color="#221A5C"/></radialGradient>
    <radialGradient id="pls" cx="70%" cy="74%" r="70%"><stop offset="0" stop-color="#0A0A3A" stop-opacity=".55"/><stop offset=".6" stop-color="#0A0A3A" stop-opacity="0"/></radialGradient>
    <radialGradient id="hof"><stop offset="0" stop-color="#7FA6FF" stop-opacity=".3"/><stop offset="1" stop-color="#7FA6FF" stop-opacity="0"/></radialGradient>
    ${Object.entries(kugel).map(([k, [h, d]]) => `<radialGradient id="k-${k}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="${h}"/><stop offset="1" stop-color="${d}"/></radialGradient>`).join('')}
  </defs>
    ${bahn(600, 350, 570, 205, -7, 2, 0.75, [[200, 'blau', 9], [150, 'eis', 7], [340, 'violett', 7]])}
    <circle cx="1040" cy="132" r="110" fill="url(#hof)"/>
    ${bahn(1040, 132, 96, 28, -16, 1.6, 0.9, [[205, 'gelb', 5]])}
    <circle cx="1040" cy="132" r="44" fill="url(#pl)"/><circle cx="1040" cy="132" r="44" fill="url(#pls)"/>
    ${sterne.map(([x, y, r, o]) => sparkle(x, y, r, `rgba(232,238,255,${o})`)).join('')}
  </svg>`;
}

function ogHtml() {
  const schrift = 'file:///' + path.join(__dirname, '..', 'assets', 'inter-latin-var.woff2').split(String.fromCharCode(92)).join('/');
  return `<!DOCTYPE html><html><head><meta charset="utf-8"/>
  <style>
    @font-face{font-family:Inter;src:url('${schrift}') format('woff2');font-weight:100 900}
    *{margin:0;padding:0;box-sizing:border-box}
    html,body{width:${W}px;height:${H}px;overflow:hidden;background:#070A1C}
    .stage{position:relative;width:${W}px;height:${H}px;overflow:hidden;
      font-family:Inter,'Segoe UI',system-ui,Arial,sans-serif;
      background:
        radial-gradient(660px 470px at 78% 18%, rgba(79,124,255,.30), transparent 68%),
        radial-gradient(600px 440px at 96% 100%, rgba(124,92,246,.24), transparent 66%),
        radial-gradient(480px 380px at 4% 0%, rgba(56,189,248,.10), transparent 66%),
        linear-gradient(165deg,#141C44 0%,#0C1231 46%,#070A1C 100%);}
    .row{position:absolute;left:110px;top:222px;display:flex;align-items:flex-start;gap:43px}
    .tile{width:180px;height:180px;border-radius:40px;overflow:hidden;
      box-shadow:0 22px 48px rgba(3,5,26,.6), 0 0 60px rgba(79,124,255,.2);}
    .copy{padding-top:4px}
    .word{font-size:86px;font-weight:800;letter-spacing:-3px;line-height:1;color:#fff}
    .word span{background:linear-gradient(100deg,#CFE2FF,#8FB0FF 48%,#9D8CFF);-webkit-background-clip:text;background-clip:text;color:transparent;padding-right:4px}
    .tag{margin-top:24px;font-size:29px;font-weight:600;color:#C3CCE6;letter-spacing:-.2px}
    .pill{margin-top:36px;display:inline-flex;align-items:center;height:48px;padding:0 26px;
      border:1.5px solid rgba(160,185,255,.5);border-radius:26px;
      background:rgba(79,124,255,.14);
      font-size:21px;font-weight:700;color:#fff;letter-spacing:.2px}
    .bar{position:absolute;left:0;right:0;bottom:0;height:12px;
      background:linear-gradient(90deg,#7FA6FF 0%,#4F7CFF 50%,#7C5CF6 100%)}
  </style></head>
  <body><div class="stage">
    ${deko()}
    <div class="row">
      <div class="tile">${markSvg(180)}</div>
      <div class="copy">
        <div class="word">Dex<span>ware</span></div>
        <div class="tag">Eine App f&uuml;r jede Aufgabe &middot; Alles unter einem Dach</div>
        <div><span class="pill">dexware.app</span></div>
      </div>
    </div>
    <div class="bar"></div>
  </div></body></html>`;
}

const htmlPath = path.join(TMP, 'og.html');
fs.writeFileSync(htmlPath, ogHtml());
const args = [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  `--window-size=${W},${H}`,
  `--screenshot=${path.resolve(OUT)}`,
  'file:///' + htmlPath.split(String.fromCharCode(92)).join('/'),
];
try {
  execFileSync(EDGE, args, { stdio: 'ignore' });
} catch {
  /* Edge schreibt harmlose Stderr-Warnungen; PNG entsteht trotzdem. */
}
console.log('wrote', path.resolve(OUT), `(${W}x${H})`);
