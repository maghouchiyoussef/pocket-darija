// Builds www/js/content.js from content/darija.json.
// Default (debug/test APK): includes draft phrases (reviewed: false), shown with a "draft" badge.
// --prod (Play release): only phrases/tips with reviewed: true.
import fs from 'node:fs';
const prod = process.argv.includes('--prod');
const src = JSON.parse(fs.readFileSync(new URL('../content/darija.json', import.meta.url)));
const keep = (x) => !prod || x.reviewed === true;
// Pro content (plan B: each topic's Pro phrases and each dialogue unlock with an opt-in rewarded ad)
const readOpt = (f) => { const u = new URL('../content/pro/' + f, import.meta.url); return fs.existsSync(u) ? JSON.parse(fs.readFileSync(u)) : null; };
const proP = readOpt('phrases.json'), proD = readOpt('dialogues.json');
const allPhrases = src.phrases.concat(proP ? proP.phrases.map(p => ({ ...p, pro: true })) : []);
const out = { ...src, phrases: allPhrases.filter(keep), tips: (src.tips || []).filter(keep) };
delete out.audio_reviewed;
out.dialogues = proD ? proD.dialogues.filter(d => !prod || d.darija_reviewed === true) : [];
// number words: keep all, the app hides unreviewed ones in release builds
out.numbers = src.numbers;
const used = new Set(out.phrases.map(p => p.topic));
out.topics = src.topics.filter(t => used.has(t.id));
// audio files present in www/audio/<id>.m4a or .mp3
const audioDir = new URL('../www/audio/', import.meta.url);
const audio = {};
if (fs.existsSync(audioDir)) for (const f of fs.readdirSync(audioDir)) { const m = f.match(/^(.+)\.(m4a|mp3)$/); if (m) audio[m[1]] = f; }
// release: only recordings Youssef has approved (content.audio_reviewed)
if (prod) { const ok = new Set(src.audio_reviewed || []); for (const k of Object.keys(audio)) if (!ok.has(k)) delete audio[k]; }
out.audio = audio;
out.build = prod ? 'release' : 'test';
fs.writeFileSync(new URL('../www/js/content.js', import.meta.url), 'window.CONTENT = ' + JSON.stringify(out) + ';\n');
console.log(`content.js: ${out.phrases.length} phrases (${prod ? 'release, reviewed only' : 'test, with drafts'}), ${Object.keys(audio).length} audio files`);
