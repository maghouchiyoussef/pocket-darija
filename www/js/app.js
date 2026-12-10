(function(){
'use strict';
const $ = (s) => document.querySelector(s);
const N = window.Native;
const C = window.CONTENT;
const KEY = 'pd_save_v1';

// ---------- save ----------
let S = { lang:null, theme:'auto', fs:1, sfx:'on', fav:[], known:[], quiz:{}, unlocked:[] };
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
  driver:['🚕 Show to driver','🚕 Mostrar al conductor','🚕 Montrer au chauffeur','🚕 Mostrar ao motorista','🚕 Dem Fahrer zeigen'],
  tapClose:['Tap to close','Toca para cerrar','Touchez pour fermer','Toque para fechar','Tippen zum Schließen'],
  play:['🔊 Listen','🔊 Escuchar','🔊 Écouter','🔊 Ouvir','🔊 Anhören'],
  addFav:['☆ Save','☆ Guardar','☆ Enregistrer','☆ Guardar','☆ Merken'],
  isFav:['⭐ Saved','⭐ Guardada','⭐ Enregistrée','⭐ Guardada','⭐ Gemerkt'],
  noFav:['No favorites yet. Tap ☆ on a phrase to save it here.','Aún no hay favoritos. Toca ☆ en una frase para guardarla aquí.','Pas encore de favoris. Touche ☆ sur une phrase pour l\'enregistrer ici.','Ainda sem favoritos. Toque ☆ numa frase para a guardar aqui.','Noch keine Favoriten. Tippe bei einem Satz auf ☆.'],
  noRes:['No phrase found.','No se encontró ninguna frase.','Aucune phrase trouvée.','Nenhuma frase encontrada.','Kein Satz gefunden.'],
  draft:['draft','borrador','brouillon','rascunho','Entwurf'],
  language:['Language','Idioma','Langue','Idioma','Sprache'],
  sfx:['🔔 Sound & vibration','🔔 Sonido y vibración','🔔 Son et vibreur','🔔 Som e vibração','🔔 Ton & Vibration'],
  on:['On','Sí','Oui','Sim','An'],
  off:['Off','No','Non','Não','Aus'],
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
  flash:['🃏 Flashcards','🃏 Tarjetas','🃏 Cartes mémo','🃏 Cartões','🃏 Lernkarten'],
  flashAll:['🃏 Practice all','🃏 Practicar todo','🃏 Tout réviser','🃏 Praticar tudo','🃏 Alles üben'],
  quiz:['📝 Quiz','📝 Quiz','📝 Quiz','📝 Quiz','📝 Quiz'],
  tapReveal:['Tap to see the Darija','Toca para ver el darija','Touche pour voir la darija','Toque para ver o darija','Tippen, um Darija zu sehen'],
  know:['✓ I know it','✓ La sé','✓ Je sais','✓ Já sei','✓ Kann ich'],
  again:['↻ Again','↻ Otra vez','↻ Encore','↻ De novo','↻ Nochmal'],
  doneFlash:['Well done! You went through all the cards.','¡Bien hecho! Has repasado todas las tarjetas.','Bravo ! Tu as revu toutes les cartes.','Muito bem! Reviste todos os cartões.','Super! Du hast alle Karten geübt.'],
  knownCount:['known','sabidas','connues','sabidas','gekonnt'],
  qAsk:['How do you say…','¿Cómo se dice…?','Comment dit-on…','Como se diz…','Wie sagt man…'],
  qScore:['Your score','Tu puntuación','Ton score','A tua pontuação','Dein Ergebnis'],
  hint:['🎬 50/50 hint (short video)','🎬 Pista 50/50 (vídeo corto)','🎬 Indice 50/50 (courte vidéo)','🎬 Dica 50/50 (vídeo curto)','🎬 50/50-Tipp (kurzes Video)'],
  qRetry:['Try again','Repetir','Recommencer','Repetir','Nochmal'],
  qBack:['Back to the list','Volver a la lista','Retour à la liste','Voltar à lista','Zurück zur Liste'],
  best:['Best','Mejor','Meilleur','Melhor','Bestes'],
  conv:['💰 Price converter','💰 Conversor de precios','💰 Convertir un prix','💰 Conversor de preços','💰 Preisrechner'],
  convLab:['Type a price in dirhams','Escribe un precio en dírhams','Tape un prix en dirhams','Escreve um preço em dirrãs','Preis in Dirham eingeben'],
  convSay:['In Darija','En darija','En darija','Em darija','Auf Darija'],
  convFrank:['In frank (how many sellers count)','En frank (como cuentan muchos vendedores)','En frank (comme comptent beaucoup de vendeurs)','Em frank (como contam muitos vendedores)','In Frank (so rechnen viele Händler)'],
  convNA:['(Darija for this number is coming soon)','(el darija de este número llegará pronto)','(la darija de ce nombre arrive bientôt)','(o darija deste número chega em breve)','(Darija für diese Zahl kommt bald)'],
  dialogs:['💬 Dialogues','💬 Diálogos','💬 Dialogues','💬 Diálogos','💬 Dialoge'],
  proMore:['more phrases (Pro)','frases más (Pro)','phrases en plus (Pro)','frases a mais (Pro)','weitere Sätze (Pro)'],
  unlock:['🎬 Unlock for free (short video)','🎬 Desbloquear gratis (vídeo corto)','🎬 Débloquer gratuitement (courte vidéo)','🎬 Desbloquear grátis (vídeo curto)','🎬 Kostenlos freischalten (kurzes Video)'],
  unlockWhy:['Watch one short video and these phrases stay unlocked on this phone.','Mira un vídeo corto y estas frases quedan desbloqueadas en este teléfono.','Regarde une courte vidéo et ces phrases restent débloquées sur ce téléphone.','Vê um vídeo curto e estas frases ficam desbloqueadas neste telemóvel.','Sieh dir ein kurzes Video an, dann bleiben diese Sätze auf diesem Handy freigeschaltet.'],
  unlockDlg:['Watch one short video to unlock this dialogue for good.','Mira un vídeo corto para desbloquear este diálogo para siempre.','Regarde une courte vidéo pour débloquer ce dialogue pour toujours.','Vê um vídeo curto para desbloquear este diálogo para sempre.','Sieh dir ein kurzes Video an, um diesen Dialog dauerhaft freizuschalten.'],
  unlocked:['Unlocked! ✓','¡Desbloqueado! ✓','Débloqué ! ✓','Desbloqueado! ✓','Freigeschaltet! ✓'],
  noVideo:['No video available right now. Check your internet and try again.','No hay vídeo disponible ahora. Revisa tu internet e inténtalo de nuevo.','Pas de vidéo disponible pour le moment. Vérifie ta connexion et réessaie.','Nenhum vídeo disponível agora. Verifica a internet e tenta de novo.','Gerade kein Video verfügbar. Prüfe dein Internet und versuche es erneut.'],
  playAll:['▶ Play the whole dialogue','▶ Escuchar todo el diálogo','▶ Écouter tout le dialogue','▶ Ouvir o diálogo todo','▶ Ganzen Dialog anhören'],
  stop:['■ Stop','■ Parar','■ Arrêter','■ Parar','■ Stopp'],
  you:['You','Tú','Toi','Tu','Du'],
  local:['Local','Local','Local','Local','Einheimische/r'],
  tapLine:['Tap a line to hear it.','Toca una línea para escucharla.','Touche une ligne pour l\'écouter.','Toque numa linha para a ouvir.','Tippe auf eine Zeile, um sie zu hören.'],
  lines:['lines','líneas','répliques','falas','Zeilen'],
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
const isOpen = (key) => S.unlocked.includes(key);
const avail = (p) => !p.pro || isOpen('t_' + p.topic);
const allByTopic = (tp) => C.phrases.filter(p => p.topic === tp);
const byTopic = (tp) => allByTopic(tp).filter(avail);
const lockedIn = (tp) => allByTopic(tp).filter(p => !avail(p));
const DLG = C.dialogues || [];
// opt-in rewarded ad: the user taps the button, watches, and the content stays unlocked (saved on the phone)
let unlocking = false;
async function unlock(key, done){
  if(unlocking) return;
  let ok = false;
  if(Ads.rewardedAvailable()){ unlocking = true; try{ ok = await Ads.showRewarded(); } finally { unlocking = false; } }
  else if(isTest && !Ads.isNative) ok = true; // browser preview of the test build: no ads, unlock directly
  else { toast(t('noVideo')); return; }
  if(!ok) return;
  if(!isOpen(key)){ S.unlocked.push(key); save(); }
  sfx('win'); toast(t('unlocked')); done();
}

// ---------- home ----------
function renderHome(){
  applyTheme();
  $('#hSub').textContent = t('sub');
  $('#q').placeholder = t('search');
  $('#hFav').textContent = t('fav') + (S.fav.length ? ' (' + S.fav.length + ')' : '');
  $('#hSet').textContent = t('settings');
  $('#hConv').textContent = t('conv');
  $('#hFlashAll').textContent = t('flashAll');
  $('#hTopics').textContent = t('topics');
  $('#hDlg').textContent = t('dialogs');
  $('#hDlg').style.display = DLG.length ? '' : 'none';
  $('#topics').innerHTML = C.topics.map(tp => { const lk = lockedIn(tp.id).length;
    return `<button class="tile" data-t="${tp.id}"><span class="ic">${tp.icon}</span><b>${esc(topicName(tp.id))}</b><small>${byTopic(tp.id).length} ${t('phrases')}${lk ? ` · 🔒 +${lk}` : ''}</small></button>`; }).join('');
  document.querySelectorAll('.tile').forEach(b => b.onclick = () => openList('topic', b.dataset.t));
}
$('#hFav').onclick = () => openList('fav');
$('#hSet').onclick = openSettings;
$('#hConv').onclick = openConv;
$('#hFlashAll').onclick = () => openFlash(C.phrases.filter(avail).map(p => p.id), t('flashAll'), 'home');
$('#hDlg').onclick = openDlgList;

// search in the user's language + Darija
const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9؀-ۿ ]/g, ' ');
$('#q').oninput = () => {
  const q = norm($('#q').value).trim();
  const box = $('#results');
  $('#homeMain').style.display = q ? 'none' : '';
  if(!q){ box.innerHTML = ''; return; }
  const hits = C.phrases.filter(avail).filter(p => norm(p.tr[S.lang] + ' ' + p.darija + ' ' + p.tr.en).includes(q));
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
const listKey = () => listMode === 'fav' ? 'fav' : listTopic;
function openList(mode, topic){
  listMode = mode; listTopic = topic;
  const arr = mode === 'fav' ? C.phrases.filter(p => isFav(p.id) && avail(p)) : byTopic(topic);
  const locked = mode === 'fav' ? [] : lockedIn(topic);
  listTitle = mode === 'fav' ? t('fav') : topicName(topic);
  $('#lTitle').textContent = listTitle;
  const tips = mode === 'fav' ? [] : (C.tips || []).filter(x => x.topic === topic);
  const body = $('#lBody');
  const tools = arr.length ? `<div class="tools"><button class="btn ghost" id="lFlash">${t('flash')}</button>${arr.length >= 4 ? `<button class="btn" id="lQuiz">${t('quiz')}${S.quiz[listKey()] != null ? ' · ' + t('best') + ' ' + S.quiz[listKey()] + '/' + Math.min(arr.length, 8) : ''}</button>` : ''}</div>` : '';
  body.innerHTML = tools + tips.map(x => `<div class="tip">💡 ${esc(x.text[S.lang])}${x.reviewed ? '' : ` <span class="badge">⚠️ ${t('draft')}</span>`}</div>`).join('')
    + (arr.length ? arr.map(rowHTML).join('') : `<div class="empty">${t('noFav')}</div>`)
    + (locked.length ? `<div class="pro"><div class="sec" style="margin-top:4px">🔒 ${locked.length} ${t('proMore')}</div>`
        + locked.slice(0, 3).map(p => `<div class="ph lockrow"><div class="t"><div class="m">${esc(p.tr[S.lang])}</div></div><span>🔒</span></div>`).join('')
        + `<p class="note">${t('unlockWhy')}</p><button class="btn green" id="lUnlock" style="width:100%">${t('unlock')}</button></div>` : '');
  bindRows(body, arr);
  const ub = $('#lUnlock'); if(ub) ub.onclick = () => unlock('t_' + topic, () => openList(mode, topic));
  const fb = $('#lFlash'); if(fb) fb.onclick = () => openFlash(arr.map(p => p.id), listTitle, 'list');
  const qb = $('#lQuiz'); if(qb) qb.onclick = () => startQuiz(arr);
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
    + `<div class="acts">${audio ? `<button class="btn green" id="cPlay">${t('play')}</button>` : ''}${p.arabic ? `<button class="btn" id="cDrv">${t('driver')}</button>` : ''}<button class="btn ghost" id="cFav">${isFav(p.id) ? t('isFav') : t('addFav')}</button></div>`;
  $('#cFav').onclick = () => { toggleFav(p.id); renderCard(); };
  const db = $('#cDrv'); if(db) db.onclick = () => openDriver(p);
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


// ---------- flashcards ----------
let fIds = [], fi = 0, fShown = false, fFrom = 'list';
const shuffle = (a) => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
function openFlash(ids, title, from){
  // unknown cards first
  fIds = shuffle(ids.filter(id => !S.known.includes(id))).concat(shuffle(ids.filter(id => S.known.includes(id))));
  fi = 0; fShown = false; fFrom = from; $('#fTitle').textContent = title;
  $('#fAgain').textContent = t('again'); $('#fKnow').textContent = t('know');
  renderFlash(); show('flash');
}
function renderFlash(){
  if(fi >= fIds.length){
    $('#fCard').innerHTML = `<div class="big">🎉</div><div class="mn">${t('doneFlash')}</div>`;
    $('#fBtns').style.display = 'none'; $('#fPos').textContent = '';
    sfx(qScore >= qs.length/2 ? 'win' : 'bad');
    setTimeout(() => { try{ Ads.maybeInterstitial(); }catch(e){} }, 900);
    return;
  }
  $('#fBtns').style.display = fShown ? 'flex' : 'none';
  const p = C.phrases.find(x => x.id === fIds[fi]);
  $('#fPos').textContent = (fi+1) + '/' + fIds.length;
  $('#fCard').innerHTML = `<div class="lab">${t('means')}</div><div class="big">${esc(p.tr[S.lang])}</div>`
    + (fShown ? `<div class="dar" style="margin-top:12px">${esc(p.darija)}</div><div class="pr">🗣️ ${esc(p.pron[S.lang])}</div>`
              : `<div class="hint">👆 ${t('tapReveal')}</div>`);
}
$('#fCard').onclick = () => {
  if(fi >= fIds.length) return;
  fShown = true; renderFlash();
  const id = fIds[fi]; if(C.audio && C.audio[id]){ const a = $('#player'); a.src = 'audio/' + C.audio[id]; a.play().catch(() => {}); }
};
$('#fKnow').onclick = () => { const id = fIds[fi]; if(!S.known.includes(id)){ S.known.push(id); save(); } fi++; fShown = false; renderFlash(); };
$('#fAgain').onclick = () => { const id = fIds[fi]; S.known = S.known.filter(x => x !== id); save(); fIds.push(id); fi++; fShown = false; renderFlash(); };
$('#fBack').onclick = () => { if(fFrom === 'list') openList(listMode, listTopic); else { renderHome(); show('home'); } };

// ---------- sound + vibration (synthesized, no audio files) ----------
let AC = null;
function tone(f, start, dur, type, vol){
  const o = AC.createOscillator(), g = AC.createGain(), t0 = AC.currentTime + start;
  o.type = type; o.frequency.setValueAtTime(f, t0);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(AC.destination); o.start(t0); o.stop(t0 + dur + 0.05);
}
function sfx(kind){
  if(S.sfx === 'off') return;
  try{
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if(AC.state === 'suspended') AC.resume();
    if(kind === 'ok'){ tone(880, 0, 0.18, 'sine', 0.35); tone(1318.5, 0.09, 0.35, 'sine', 0.3); }
    else if(kind === 'bad'){ tone(196, 0, 0.32, 'square', 0.12); tone(155.6, 0.12, 0.38, 'square', 0.12); }
    else if(kind === 'win'){ [523.3, 659.3, 784, 1046.5].forEach((f, i) => tone(f, i * 0.12, 0.4, 'triangle', 0.3)); }
  }catch(e){}
  try{
    if(N && N.isNative){
      // vibrate() uses the vibration motor directly (impact() depends on the phone's touch-feedback setting)
      N.Haptics.vibrate({ duration: kind === 'bad' ? 400 : kind === 'win' ? 250 : 80 }).catch(() => {});
    } else if(navigator.vibrate){ navigator.vibrate(kind === 'bad' ? 350 : 60); }
  }catch(e){}
}

// ---------- quiz ----------
let qs = [], qi = 0, qScore = 0, qLock = false, qPool = [];
function startQuiz(arr){
  qPool = arr;
  qs = shuffle(arr).slice(0, 8).map(p => {
    const others = shuffle(C.phrases.filter(avail).filter(x => x.id !== p.id && x.darija !== p.darija && x.topic === p.topic)).slice(0, 3);
    const more = others.length < 3 ? shuffle(C.phrases.filter(avail).filter(x => x.id !== p.id && !others.includes(x))).slice(0, 3 - others.length) : [];
    const opts = shuffle([p, ...others, ...more]);
    return { p, opts, c: opts.indexOf(p) };
  });
  qi = 0; qScore = 0; $('#qTitle').textContent = listTitle; renderQ(); show('quiz');
}
function renderQ(){
  qLock = false;
  if(qi >= qs.length){
    const k = listKey(); if(S.quiz[k] == null || qScore > S.quiz[k]){ S.quiz[k] = qScore; save(); }
    $('#qPos').textContent = '';
    $('#qQ').innerHTML = `<div class="lab">${t('qScore')}</div><div class="dar">${qScore} / ${qs.length}</div><div style="font-size:2.5rem">${qScore === qs.length ? '🏆' : qScore >= qs.length/2 ? '👏' : '💪'}</div>`;
    $('#qOpts').innerHTML = `<button class="btn" id="qRe" style="width:100%;margin-bottom:10px">${t('qRetry')}</button><button class="btn ghost" id="qList" style="width:100%">${t('qBack')}</button>`;
    $('#qRe').onclick = () => startQuiz(qPool);
    $('#qList').onclick = () => openList(listMode, listTopic);
    try{ Ads.maybeInterstitial(); }catch(e){}
    return;
  }
  const q = qs[qi];
  $('#qPos').textContent = (qi+1) + '/' + qs.length;
  $('#qQ').innerHTML = `<div class="lab">${t('qAsk')}</div><div class="mn" style="font-size:1.5rem;font-weight:700">${esc(q.p.tr[S.lang])}</div>`;
  $('#qOpts').innerHTML = q.opts.map((o, k) => `<button class="opt2" data-k="${k}">${esc(o.darija)}</button>`).join('')
    + (Ads.rewardedAvailable() ? `<button class="btn ghost" id="qHint" style="width:100%;margin-top:4px">${t('hint')}</button>` : '');
  const hb = $('#qHint');
  if(hb) hb.onclick = async () => {
    if(qLock) return; hb.disabled = true;
    const ok = await Ads.showRewarded();
    if(!ok || qs[qi] !== q){ hb.disabled = false; return; }
    const all = document.querySelectorAll('#qOpts .opt2');
    shuffle(q.opts.map((_, k) => k).filter(k => k !== q.c)).slice(0, 2).forEach(k => { all[k].disabled = true; all[k].style.opacity = '.3'; });
    hb.remove();
  };
  document.querySelectorAll('#qOpts .opt2').forEach(b => b.onclick = () => {
    if(qLock || b.disabled) return; qLock = true;
    const k = +b.dataset.k, all = document.querySelectorAll('#qOpts .opt2');
    all[q.c].classList.add('ok');
    if(k === q.c){ qScore++; sfx('ok'); }
    else { b.classList.add('bad'); sfx('bad'); }
    setTimeout(() => { qi++; renderQ(); }, 1100);
  });
}
$('#qBack').onclick = () => openList(listMode, listTopic);

// ---------- price converter ----------
const NW = {}; ((C.numbers && C.numbers.words) || []).forEach(x => { NW[x.n] = x; });
const RULE = (C.numbers && C.numbers.rules) || {};
function word(n){ const x = NW[n]; return x ? { w: x.w, ok: x.reviewed } : null; }
function join(a, b){ const u = RULE.and || {w:'u', reviewed:false}; return { w: a.w + ' ' + u.w + ' ' + b.w.toLowerCase(), ok: a.ok && b.ok && u.reviewed }; }
function numText(n){
  if(n < 0 || n > 10000 || n !== Math.floor(n)) return null;
  const direct = word(n); if(direct) return direct;
  if(n < 100){ const tens = word(n - n % 10), unit = word(n % 10); return tens && unit ? join(unit, tens) : null; }
  if(n < 1000){ const h = word(n - n % 100), rest = numText(n % 100); return h && rest ? join(h, rest) : null; }
  const th = word(n - n % 1000), rest = numText(n % 1000); return th && rest ? join(th, rest) : null;
}
function dhText(n){
  if(n === 1){ const r = RULE.dh1 || {}; return { w: r.w || 'Derhem', ok: !!r.reviewed }; }
  if(n === 2){ const r = RULE.dh2 || {}; return { w: r.w, ok: !!r.reviewed }; }
  const num = numText(n); if(!num) return null;
  const unit = n <= 10 ? RULE.dh3_10 : (n % 100 >= 11 && n % 100 <= 19 && n < 100) ? RULE.dh11_19 : RULE.dh20;
  return { w: num.w + ' ' + unit.w, ok: num.ok && unit.reviewed };
}
function openConv(){
  $('#vTitle').textContent = t('conv').replace(/^\S+\s/, '');
  $('#vLab').textContent = t('convLab');
  const tips = Object.fromEntries((C.tips || []).map(x => [x.id, x]));
  $('#vTip1').textContent = tips.tip_dirham_words ? '💡 ' + tips.tip_dirham_words.text[S.lang] : '';
  $('#vTip2').textContent = tips.tip_frank ? '💡 ' + tips.tip_frank.text[S.lang] : '';
  if(!$('#vIn').value) $('#vIn').value = 20;
  renderConv(); show('conv');
}
function lineHTML(label, r){
  if(!r || (!r.ok && !isTest)) return `<div class="conv-line"><div class="lab">${label}</div><div class="note">${t('convNA')}</div></div>`;
  return `<div class="conv-line"><div class="lab">${label}</div><div class="dar">${esc(r.w)}</div>${r.ok ? '' : `<span class="badge">⚠️ ${t('draft')}</span>`}</div>`;
}
function renderConv(){
  const n = parseInt($('#vIn').value, 10);
  if(!(n >= 1 && n <= 1000)){ $('#vOut').innerHTML = ''; return; }
  const fr = n * 100 <= 10000 ? numText(n * 100) : null;
  $('#vOut').innerHTML = lineHTML(t('convSay') + ' · ' + n + ' DH', dhText(n))
    + `<div class="conv-line"><div class="lab">${t('convFrank')}</div><div class="mn"><b>${(n*100).toLocaleString()} frank</b> = ${n} DH</div></div>`
    + (fr ? lineHTML('', { w: fr.w + ' ' + (RULE.frank ? RULE.frank.w : 'frank'), ok: fr.ok && (!RULE.frank || RULE.frank.reviewed) }) : '');
}
$('#vIn').oninput = renderConv;
$('#vBack').onclick = () => { renderHome(); show('home'); };

// ---------- settings + about ----------
function openSettings(){
  $('#sTitle').textContent = t('settings').replace(/^\S+\s/, '');
  const opt = (k, v, label) => `<button class="opt${S[k] === v ? ' on' : ''}" data-k="${k}" data-v="${v}">${label}${S[k] === v ? ' <span>✓</span>' : ''}</button>`;
  $('#sBody').innerHTML =
    `<div class="sec">${t('language')}</div>` + LANGS.map(l => opt('lang', l, LANG_NAMES[l])).join('')
    + `<div class="sec">${t('theme')}</div>` + opt('theme','auto',t('auto')) + opt('theme','light',t('light')) + opt('theme','dark',t('dark'))
    + `<div class="sec">${t('sfx')}</div>` + opt('sfx','on',t('on')) + opt('sfx','off',t('off'))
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

// ---------- dialogues (Pro) ----------
let dCur = null, dPlaying = false;
const lineAudio = (d, i) => C.audio && C.audio[d.id + '_' + String(i + 1).padStart(2, '0')];
function stopDlg(){ dPlaying = false; const a = $('#player'); a.onended = null; try{ a.pause(); }catch(e){} document.querySelectorAll('.bub.on').forEach(x => x.classList.remove('on')); const b = $('#dAll'); if(b) b.textContent = t('playAll'); }
function playLine(i, chain){
  const d = dCur, f = lineAudio(d, i), a = $('#player');
  document.querySelectorAll('.bub').forEach((x, k) => x.classList.toggle('on', k === i));
  const nextOrStop = () => { if(chain && dPlaying && i + 1 < d.lines.length) playLine(i + 1, true); else stopDlg(); };
  if(!f){ nextOrStop(); return; }
  a.onended = () => setTimeout(nextOrStop, 350);
  a.src = 'audio/' + f; a.play().catch(stopDlg);
  const el = document.querySelectorAll('.bub')[i]; if(el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function openDlgList(){
  stopDlg(); dCur = null;
  $('#dTitle').textContent = t('dialogs').replace(/^\S+\s/, '');
  $('#dBody').innerHTML = DLG.map(d => `<button class="ph" data-d="${d.id}"><div class="t"><div class="d">${esc(d.title[S.lang])}</div><div class="m">${d.lines.length} ${t('lines')}</div></div><span>${isOpen(d.id) ? '▶' : '🔒'}</span></button>`).join('');
  document.querySelectorAll('#dBody .ph').forEach(b => b.onclick = () => openDlg(DLG.find(d => d.id === b.dataset.d)));
  show('dlg');
}
function openDlg(d){
  stopDlg(); dCur = d;
  $('#dTitle').textContent = d.title[S.lang];
  if(!isOpen(d.id)){
    $('#dBody').innerHTML = `<div class="card" style="text-align:center"><div style="font-size:2.5rem">💬🔒</div>`
      + `<div class="mn">${esc(d.title[S.lang])}</div><div class="bub you" style="text-align:start;filter:blur(3px)"><div class="m">${esc(d.lines[0].tr[S.lang])}</div></div>`
      + `<p class="note">${t('unlockDlg')}</p><button class="btn green" id="dUnlock">${t('unlock')}</button></div>`;
    $('#dUnlock').onclick = () => unlock(d.id, () => openDlg(d));
    show('dlg'); return;
  }
  const names = { tourist: t('you'), local: t('local') };
  $('#dBody').innerHTML = `<button class="btn green" id="dAll" style="width:100%;margin-bottom:6px">${t('playAll')}</button><p class="note" style="margin:4px 2px 10px">${t('tapLine')}</p>`
    + d.lines.map((l, i) => `<button class="bub ${l.who === 'tourist' ? 'you' : 'loc'}" data-i="${i}"><div class="who">${names[l.who] || l.who}${lineAudio(d, i) ? ' 🔊' : ''}</div><div class="d">${esc(l.darija)}</div><div class="pr">🗣️ ${esc(l.pron[S.lang])}</div><div class="m">${esc(l.tr[S.lang])}</div></button>`).join('');
  document.querySelectorAll('#dBody .bub').forEach(b => b.onclick = () => { dPlaying = false; playLine(+b.dataset.i, false); });
  $('#dAll').onclick = () => { if(dPlaying){ stopDlg(); return; } dPlaying = true; $('#dAll').textContent = t('stop'); playLine(0, true); };
  show('dlg');
}
$('#dBack').onclick = () => { if(dCur) openDlgList(); else { stopDlg(); renderHome(); show('home'); } };

// ---------- show to driver ----------
function openDriver(p){
  $('#drvAr').textContent = p.arabic; $('#drvLat').textContent = p.darija; $('#drvHint').textContent = t('tapClose');
  $('#drv').classList.add('show');
}
function closeDriver(){ $('#drv').classList.remove('show'); }
$('#drv').onclick = closeDriver;

// ---------- back button ----------
try{
  if(N && N.isNative){
    N.App.addListener('backButton', () => {
      if($('#drv').classList.contains('show')) closeDriver();
      else if(cur === 'card') $('#cBack').click();
      else if(cur === 'flash') $('#fBack').click();
      else if(cur === 'quiz') $('#qBack').click();
      else if(cur === 'conv') $('#vBack').click();
      else if(cur === 'dlg') $('#dBack').click();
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
