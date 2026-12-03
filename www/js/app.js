(function(){
'use strict';
const $ = (s) => document.querySelector(s);
const N = window.Native;
const C = window.CONTENT;
const KEY = 'pd_save_v1';

// ---------- save ----------
let S = { lang:null, theme:'auto', fs:1, fav:[] };
try{ const r = localStorage.getItem(KEY); if(r) S = Object.assign(S, JSON.parse(r)); }catch(e){}
const save = () => { try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} };

// ---------- languages ----------
const LANGS = ['en','es','fr','pt','de'];
const LANG_NAMES = { en:'English', es:'Español', fr:'Français', pt:'Português', de:'Deutsch' };
if(!LANGS.includes(S.lang)){
  const nav = (navigator.language || 'en').toLowerCase().slice(0,2);
  S.lang = LANGS.includes(nav) ? nav : 'en';
}
// [en, es, fr, pt, de]
const T = {
  sub:['Moroccan Arabic for travelers · works offline','Árabe marroquí para viajeros · sin internet','L\'arabe marocain pour voyageurs · sans internet','Árabe marroquino para viajantes · sem internet','Marokkanisches Arabisch für Reisende · offline'],
  search:['Search a phrase…','Buscar una frase…','Chercher une phrase…','Procurar uma frase…','Satz suchen…'],
  topics:['Situations','Situaciones','Situations','Situações','Situationen'],
  fav:['⭐ Favorites','⭐ Favoritos','⭐ Favoris','⭐ Favoritos','⭐ Favoriten'],
  settings:['⚙️ Settings','⚙️ Ajustes','⚙️ Réglages','⚙️ Definições','⚙️ Einstellungen'],
  phrases:['phrases','frases','phrases','frases','Sätze'],
  say:['Darija','Darija','Darija','Darija','Darija'],
  pron:['Say it like','Pronunciación','Prononciation','Pronúncia','Aussprache'],
  means:['Meaning','Significado','Sens','Significado','Bedeutung'],
  arabic:['Arabic script','Escritura árabe','Écriture arabe','Escrita árabe','Arabische Schrift'],
  play:['🔊 Listen','🔊 Escuchar','🔊 Écouter','🔊 Ouvir','🔊 Anhören'],
  addFav:['☆ Save','☆ Guardar','☆ Enregistrer','☆ Guardar','☆ Merken'],
  isFav:['⭐ Saved','⭐ Guardada','⭐ Enregistrée','⭐ Guardada','⭐ Gemerkt'],
  noFav:['No favorites yet. Tap ☆ on a phrase to save it here.','Aún no hay favoritos. Toca ☆ en una frase para guardarla aquí.','Pas encore de favoris. Touche ☆ sur une phrase pour l\'enregistrer ici.','Ainda sem favoritos. Toque ☆ numa frase para a guardar aqui.','Noch keine Favoriten. Tippe bei einem Satz auf ☆.'],
  noRes:['No phrase found.','No se encontró ninguna frase.','Aucune phrase trouvée.','Nenhuma frase encontrada.','Kein Satz gefunden.'],
  draft:['draft','borrador','brouillon','rascunho','Entwurf'],
  language:['Language','Idioma','Langue','Idioma','Sprache'],
  theme:['Theme','Tema','Thème','Tema','Design'],
  auto:['Automatic','Automático','Automatique','Automático','Automatisch'],
  light:['Light','Claro','Clair','Claro','Hell'],
  dark:['Dark','Oscuro','Sombre','Escuro','Dunkel'],
  size:['Text size','Tamaño del texto','Taille du texte','Tamanho do texto','Textgröße'],
  normal:['Normal','Normal','Normal','Normal','Normal'],
  large:['Large','Grande','Grand','Grande','Groß'],
  xl:['Extra large','Muy grande','Très grand','Muito grande','Sehr groß'],
  privacy:['🔒 Privacy options','🔒 Opciones de privacidad','🔒 Options de confidentialité','🔒 Opções de privacidade','🔒 Datenschutz-Optionen'],
  about:['About','Acerca de','À propos','Sobre','Über'],
  aboutTxt:['Pocket Darija helps you speak simple Moroccan Arabic (Darija) during your trip: in the taxi, the café, the souk and the hotel. All phrases were checked by a native speaker from Tangier. No account, no data collected by us, works offline.',
    'Pocket Darija te ayuda a hablar árabe marroquí sencillo (darija) en tu viaje: en el taxi, el café, el zoco y el hotel. Todas las frases las revisó un hablante nativo de Tánger. Sin cuenta, no recogemos tus datos y funciona sin internet.',
    'Pocket Darija t\'aide à parler un arabe marocain simple (darija) pendant ton voyage : dans le taxi, au café, au souk et à l\'hôtel. Toutes les phrases ont été vérifiées par un locuteur natif de Tanger. Sans compte, aucune donnée collectée par nous, fonctionne sans internet.',
    'O Pocket Darija ajuda-te a falar árabe marroquino simples (darija) na tua viagem: no táxi, no café, no souk e no hotel. Todas as frases foram verificadas por um falante nativo de Tânger. Sem conta, não recolhemos dados e funciona sem internet.',
    'Pocket Darija hilft dir, auf deiner Reise einfaches marokkanisches Arabisch (Darija) zu sprechen: im Taxi, im Café, im Souk und im Hotel. Alle Sätze wurden von einem Muttersprachler aus Tanger geprüft. Kein Konto, keine Datenerfassung durch uns, funktioniert offline.'],
  more:['More travel tips:','Más consejos de viaje:','Plus de conseils de voyage :','Mais dicas de viagem:','Mehr Reisetipps:'],
  version:['Version','Versión','Version','Versão','Version'],
  testBuild:['Test build: draft phrases are visible.','Versión de prueba: se ven las frases borrador.','Version de test : les phrases brouillon sont visibles.','Versão de teste: as frases rascunho estão visíveis.','Testversion: Entwürfe sind sichtbar.'],
};
const TOPICS = {
  greetings:['Hello & basics','Saludos y básicos','Salutations & bases','Cumprimentos e básico','Begrüßung & Basics'],
  polite_no:['Saying no politely','Decir no con educación','Dire non poliment','Dizer não com educação','Höflich Nein sagen'],
  shopping:['Shopping & bargaining','Compras y regateo','Achats & marchandage','Compras e regatear','Einkaufen & Handeln'],
  prices:['Prices in dirhams','Precios en dírhams','Prix en dirhams','Preços em dirrãs','Preise in Dirham'],
  numbers:['Numbers','Números','Nombres','Números','Zahlen'],
  getting_around:['Getting around','Moverse','Se déplacer','Deslocar-se','Unterwegs'],
  taxi:['Taxi','Taxi','Taxi','Táxi','Taxi'],
  directions:['Directions','Direcciones','Directions','Direções','Wegbeschreibung'],
  cafe:['Café & food','Café y comida','Café & repas','Café e comida','Café & Essen'],
  hotel:['Hotel & riad','Hotel y riad','Hôtel & riad','Hotel e riad','Hotel & Riad'],
  emergency:['Emergencies','Emergencias','Urgences','Emergências','Notfälle'],
  time:['Time & days','Hora y días','Heure & jours','Horas e dias','Zeit & Tage'],
  culture:['Culture & customs','Cultura y costumbres','Culture & coutumes','Cultura e costumes','Kultur & Bräuche'],
};
const L = () => Math.max(0, LANGS.indexOf(S.lang));
const t = (k) => (T[k] || [k])[L()];
const topicName = (id) => (TOPICS[id] || [id])[L()];
const isTest = C.build !== 'release';

// ---------- theme / font ----------
function applyTheme(){
  const dark = S.theme === 'dark' || (S.theme === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.style.setProperty('--fs', S.fs);
  document.documentElement.lang = S.lang;
  try{ if(N && N.isNative){ N.StatusBar.setStyle({ style: dark ? N.Style.Dark : N.Style.Light }); } }catch(e){}
}
try{ matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme); }catch(e){}

// ---------- utils ----------
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(m){ const e = $('#toast'); e.textContent = m; e.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('show'), 1800); }
let cur = 'home';
function show(id){ document.querySelectorAll('.scr').forEach(s => s.classList.remove('show')); $('#'+id).classList.add('show'); cur = id; }
const isFav = (id) => S.fav.includes(id);
function toggleFav(id){ if(isFav(id)) S.fav = S.fav.filter(x => x !== id); else S.fav.push(id); save(); }
const byTopic = (tp) => C.phrases.filter(p => p.topic === tp);

// ---------- home ----------
function renderHome(){
  applyTheme();
  $('#hSub').textContent = t('sub');
  $('#q').placeholder = t('search');
  $('#hFav').textContent = t('fav') + (S.fav.length ? ' (' + S.fav.length + ')' : '');
  $('#hSet').textContent = t('settings');
  $('#hTopics').textContent = t('topics');
  $('#topics').innerHTML = C.topics.map(tp => `<button class="tile" data-t="${tp.id}"><span class="ic">${tp.icon}</span><b>${esc(topicName(tp.id))}</b><small>${byTopic(tp.id).length} ${t('phrases')}</small></button>`).join('');
  document.querySelectorAll('.tile').forEach(b => b.onclick = () => openList('topic', b.dataset.t));
}
$('#hFav').onclick = () => openList('fav');
$('#hSet').onclick = openSettings;

// search in the user's language + Darija
const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9؀-ۿ ]/g, ' ');
$('#q').oninput = () => {
  const q = norm($('#q').value).trim();
  const box = $('#results');
  $('#homeMain').style.display = q ? 'none' : '';
  if(!q){ box.innerHTML = ''; return; }
  const hits = C.phrases.filter(p => norm(p.tr[S.lang] + ' ' + p.darija + ' ' + p.tr.en).includes(q));
  box.innerHTML = hits.length ? hits.map(rowHTML).join('') : `<div class="empty">${t('noRes')}</div>`;
  bindRows(box, hits);
};

// ---------- list ----------
let listIds = [], listTitle = '';
function rowHTML(p){
  return `<button class="ph" data-id="${p.id}"><div class="t"><div class="d">${esc(p.darija)}</div><div class="m">${esc(p.tr[S.lang])}</div></div>`
    + (p.reviewed ? '' : `<span class="badge">⚠️ ${t('draft')}</span>`)
    + `<span class="star${isFav(p.id) ? ' on' : ''}">${isFav(p.id) ? '⭐' : '☆'}</span></button>`;
}
function bindRows(box, arr){
  box.querySelectorAll('.ph').forEach(b => b.onclick = () => openCard(arr.map(p => p.id), b.dataset.id, listTitle || t('search')));
}
let listMode = null, listTopic = null;
function openList(mode, topic){
  listMode = mode; listTopic = topic;
  const arr = mode === 'fav' ? C.phrases.filter(p => isFav(p.id)) : byTopic(topic);
  listTitle = mode === 'fav' ? t('fav') : topicName(topic);
  $('#lTitle').textContent = listTitle;
  const tips = mode === 'fav' ? [] : (C.tips || []).filter(x => x.topic === topic);
  const body = $('#lBody');
  body.innerHTML = tips.map(x => `<div class="tip">💡 ${esc(x.text[S.lang])}${x.reviewed ? '' : ` <span class="badge">⚠️ ${t('draft')}</span>`}</div>`).join('')
    + (arr.length ? arr.map(rowHTML).join('') : `<div class="empty">${t('noFav')}</div>`);
  bindRows(body, arr);
  show('list');
}
$('#lBack').onclick = () => { renderHome(); show('home'); };

// ---------- card ----------
let cardIds = [], ci = 0, cardFrom = 'list';
function openCard(ids, id, title){ cardIds = ids; ci = Math.max(0, ids.indexOf(id)); cardFrom = cur; $('#cTitle').textContent = title; renderCard(); show('card'); }
function renderCard(){
  const p = C.phrases.find(x => x.id === cardIds[ci]);
  const audio = C.audio && C.audio[p.id];
  $('#cPos').textContent = (ci+1) + '/' + cardIds.length;
  $('#cBody').innerHTML = (p.reviewed ? '' : `<span class="badge" style="align-self:flex-start">⚠️ ${t('draft')}</span>`)
    + `<div><div class="lab">${t('say')}</div><div class="dar">${esc(p.darija)}</div></div>`
    + `<div><div class="lab">${t('pron')}</div><div class="pr">🗣️ ${esc(p.pron[S.lang])}</div></div>`
    + `<div><div class="lab">${t('means')}</div><div class="mn">${esc(p.tr[S.lang])}</div></div>`
    + (p.note ? `<div class="note">💡 ${esc(p.note[S.lang])}</div>` : '')
    + (isTest && p.arabic ? `<div><div class="lab">${t('arabic')} (test)</div><div class="ar">${esc(p.arabic)}</div></div>` : '')
    + `<div class="acts">${audio ? `<button class="btn green" id="cPlay">${t('play')}</button>` : ''}<button class="btn ghost" id="cFav">${isFav(p.id) ? t('isFav') : t('addFav')}</button></div>`;
  $('#cFav').onclick = () => { toggleFav(p.id); renderCard(); };
  const pb = $('#cPlay');
  if(pb) pb.onclick = () => { const a = $('#player'); a.src = 'audio/' + audio; a.play().catch(() => {}); };
  $('#cPrev').style.visibility = ci > 0 ? 'visible' : 'hidden';
  $('#cNext').style.visibility = ci < cardIds.length-1 ? 'visible' : 'hidden';
}
$('#cPrev').onclick = () => { if(ci > 0){ ci--; renderCard(); } };
$('#cNext').onclick = () => { if(ci < cardIds.length-1){ ci++; renderCard(); } };
$('#cBack').onclick = () => {
  if(cardFrom === 'list') openList(listMode, listTopic);
  else { renderHome(); show('home'); $('#q').oninput(); }
};

// ---------- settings + about ----------
function openSettings(){
  $('#sTitle').textContent = t('settings').replace(/^\S+\s/, '');
  const opt = (k, v, label) => `<button class="opt${S[k] === v ? ' on' : ''}" data-k="${k}" data-v="${v}">${label}${S[k] === v ? ' <span>✓</span>' : ''}</button>`;
  $('#sBody').innerHTML =
    `<div class="sec">${t('language')}</div>` + LANGS.map(l => opt('lang', l, LANG_NAMES[l])).join('')
    + `<div class="sec">${t('theme')}</div>` + opt('theme','auto',t('auto')) + opt('theme','light',t('light')) + opt('theme','dark',t('dark'))
    + `<div class="sec">${t('size')}</div>` + opt('fs',1,t('normal')) + opt('fs',1.15,t('large')) + opt('fs',1.3,t('xl'))
    + (Ads.privacyRequired ? `<div class="sec"></div><button class="opt" id="sPriv">${t('privacy')}</button>` : '')
    + `<div class="sec">${t('about')}</div><div class="about">${esc(t('aboutTxt'))}<p>${t('more')} <a href="https://tangierinsider.com" id="sLink">TangierInsider.com</a></p>`
    + `<p style="color:var(--muted)">${t('version')} <span id="sVer"></span>${isTest ? '<br>⚠️ ' + t('testBuild') : ''}</p></div>`;
  document.querySelectorAll('#sBody .opt[data-k]').forEach(b => b.onclick = () => {
    const k = b.dataset.k; S[k] = k === 'fs' ? parseFloat(b.dataset.v) : b.dataset.v; save(); applyTheme(); openSettings();
  });
  const pv = $('#sPriv'); if(pv) pv.onclick = () => Ads.showPrivacyOptions();
  $('#sLink').onclick = (e) => { e.preventDefault(); window.open('https://tangierinsider.com', '_system'); };
  try{ if(N && N.isNative) N.App.getInfo().then(i => { $('#sVer').textContent = i.version; }); }catch(e){}
  show('settings');
}
$('#sBack').onclick = () => { renderHome(); show('home'); };

// ---------- back button ----------
try{
  if(N && N.isNative){
    N.App.addListener('backButton', () => {
      if(cur === 'card') $('#cBack').click();
      else if(cur === 'list') $('#lBack').click();
      else if(cur === 'settings') $('#sBack').click();
      else if($('#q').value){ $('#q').value = ''; $('#q').oninput(); }
      else N.App.exitApp();
    });
  }
}catch(e){}

// ---------- boot ----------
renderHome(); show('home');
Ads.init().finally(() => { Ads.showBanner(); try{ N && N.isNative && N.SplashScreen.hide(); }catch(e){} });
})();
