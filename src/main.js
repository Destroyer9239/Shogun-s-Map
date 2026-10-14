import {tracks} from './audio';
import './style.css';
import './table.css';
import provinces from './provinces.json' with {type:'json'};
import { eras, eraById, collections } from './eras';
import { japanDate,puzzleIndex,storageKey,newState,restoreState,guess,direction,shareText,MAX_GUESSES } from './engine';
import { createMap } from './map';
import { createEnvironment } from './environment';
import { showTutorial as runTutorial } from './tutorial';
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ids=provinces.map(p=>p.id), byId=Object.fromEntries(provinces.map(p=>[p.id,p]));
let storageAvailable=true;
function read(key){try{return localStorage.getItem(key);}catch{storageAvailable=false;return null;}}
function write(key,value){try{localStorage.setItem(key,value);}catch{storageAvailable=false;$('#save-status').textContent='Saving unavailable · keep this tab open';}}
let eraId=read('shogun:era');if(!eraById[eraId])eraId='muromachi';
let puzzles=collections[eraId];
const defaults={season:'auto',motion:'system',quality:'auto'};
let settings={...defaults};try{const saved=JSON.parse(read('shogun:settings'));for(const k of Object.keys(defaults)){const valid={season:['auto','spring','summer','autumn','winter'],motion:['system','reduce'],quality:['auto','full','light']};if(valid[k].includes(saved?.[k]))settings[k]=saved[k];}}catch{}
function loadDailyState(day){
  const dailyIndex=puzzleIndex(day,puzzles.length);
  const current=read(storageKey(day,eraId));
  // Carry an old save forward only when that date still has the same destination.
  const saved=current??(eraId==='muromachi'&&dailyIndex===puzzleIndex(day,15)?read(`shogun:1450-v1:${day}`):null);
  return restoreState(saved,puzzles[dailyIndex].answer,ids);
}
let date=japanDate(),mode='daily',index=puzzleIndex(date,puzzles.length),puzzle=puzzles[index],state=loadDailyState(date),selection=null,cluePage=Math.min(state.guesses.length,4),map,env;
let practiceStates=new Map(),practiceIndex=0;
const practiceIndices=new Map(),memoryDaily=new Map();
const practiceKey=()=>`${eraId}:${index}`;
const icon=(name)=>({flag:'⚑',sun:'☼',sound:'♫',help:'?',settings:'◌'}[name]);
$('#app').innerHTML=`
  <div class="environment" aria-hidden="true"><div id="landscape"></div><div class="light-wash"></div><div class="mist mist-one"></div><div class="mist mist-two"></div><div id="particles"></div></div>
  <a class="skip-link" href="#province-picker">Skip to province selection</a>
  <header class="masthead"><a class="brand" href="/" aria-label="The Shogun’s Map home"><img src="/assets/seal.svg" alt=""/><div><h1>The Shogun’s Map</h1><span>A JOURNEY THROUGH JAPAN</span></div></a><nav aria-label="Game controls"><button id="sound" class="round" aria-label="Enable music and sounds" aria-pressed="false">${icon('sound')}<span class="sound-label">Listen</span></button><button id="scene-button" class="round" aria-label="Scene settings">${icon('sun')}</button><button id="help" class="round" aria-label="How to play">?</button><button id="about" class="text-button">Field notes <span aria-hidden="true">↗</span></button></nav></header>
  <div class="scene-caption" role="region" aria-label="Historical period"><span class="era-glyph" id="era-glyph" aria-hidden="true"></span><div class="era-choice"><label for="era-picker">CHOOSE YOUR AGE</label><select id="era-picker" aria-label="Historical era">${eras.map(era=>`<option value="${era.id}">${era.name} · ${era.year}</option>`).join('')}</select><p id="era-caption"></p></div><nav class="era-timeline" aria-label="Timeline of playable eras">${eras.map(era=>`<button data-era-choice="${era.id}" aria-label="Travel to ${era.name}, ${era.years}"><span class="timeline-dot"></span><span>${era.name}</span><small>${era.years}</small></button>`).join('')}</nav></div>
  <main id="table-scene">

    <div class="journey-bar"><div class="mode-tabs" aria-label="Game mode"><button id="daily-mode" class="active" aria-pressed="true">Daily journey</button><button id="practice-mode" aria-pressed="false">Practice</button></div><div class="journey-meta"><span id="journey-number"></span><span id="puzzle-date"></span></div></div>
    <p id="mobile-clue" class="mobile-clue"></p><div class="game-table">
      <section class="parchment" aria-label="Interactive province map"><div class="paper-grain" aria-hidden="true"></div><div class="map-heading"><div><span class="eyebrow">THE SIXTY-EIGHT PROVINCES</span><h2 aria-label="Map of Japan"><span class="map-calligraphy" lang="ja">日本國圖</span><span id="map-year">circa 1450</span></h2></div><span class="map-era" id="map-era"></span></div>
        <div class="compass" aria-label="North is toward the upper right on this rotated map"><span>北</span><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5 39 29 59 32 39 36 32 59 25 36 5 32 25 29Z" fill="none" stroke="currentColor"/><path d="M32 5 39 29 32 32Z" fill="currentColor"/><circle cx="32" cy="32" r="18" fill="none" stroke="currentColor" opacity=".4"/></svg></div>
        <p id="fullscreen-clue" class="fullscreen-clue"></p><div id="map-host"></div><div id="map-hover" aria-live="off">Explore the provinces</div>
        <div class="map-toolbar"><label><input id="names" type="checkbox" checked/> Names</label><button id="fullscreen-place" disabled>Place banner</button><div class="map-view-actions"><button id="fullscreen-map" aria-label="Expand map" title="Expand map">⛶</button><output id="zoom-level" aria-label="Map zoom">1.0×</output></div><div class="zoom-controls"><button id="zoom-out" aria-label="Zoom out">−</button><button id="reset-view" aria-label="Reset map view">Reset</button><button id="zoom-in" aria-label="Zoom in">+</button></div></div>
        <div class="map-footnote"><span>Inspect freely. Place a banner when you’re ready.</span><button id="map-notes">About this map</button></div>
      </section>
      <aside class="clue-scroll" aria-label="Clues and guesses"><div class="scroll-cap" aria-hidden="true"></div><div class="scroll-content"><div class="clue-top"><span class="eyebrow" id="journey-label">TODAY’S JOURNEY</span><span class="tiny-seal" aria-hidden="true">探</span></div>
        <div id="practice-controls" hidden><label for="practice-puzzle">Practice journey</label><select id="practice-puzzle">${puzzles.map((p,i)=>`<option value="${i}">${String(i+1).padStart(2,'0')} · ${p.title}</option>`).join('')}</select><button id="restart-practice" class="text-button">Start this practice again</button></div>
        <h2 id="puzzle-title"></h2><p class="intro">Five markers. One hidden province.</p>
        <div id="clue-region"><div class="clue-counter"><span id="clue-label">CLUE 01</span><div id="clue-dots" aria-label="Revealed clues"></div></div><p id="clue-text"></p></div>
        <div class="guess-count"><span id="remaining"></span><span id="banner-count" aria-hidden="true"></span></div>
        <ol id="guess-history" aria-label="Guess history"></ol>
        <div id="selection-controls"><label for="province-picker">Your destination</label><select id="province-picker"><option value="">Choose a province…</option>${[...provinces].sort((a,b)=>a.name.localeCompare(b.name)).map(p=>`<option value="${p.id}">${p.name}</option>`).join('')}</select><p id="selection-hint">Choose on the map or below.</p><button id="place-banner" class="primary" disabled><span aria-hidden="true">⚑</span> Place banner</button></div>
        <div id="result" hidden></div><p id="feedback" role="status" aria-live="polite"></p><p id="save-status" class="sr-only">${storageAvailable?'Daily progress saved on this device':'Saving unavailable · keep this tab open'}</p>
      </div><div class="scroll-cap bottom" aria-hidden="true"></div></aside>
    </div>
    <footer><button id="scene-footer"><span class="scene-dot"></span><span id="scene-label"></span></button><span id="asset-status"></span><button id="sources-footer">History & sources</button></footer>
  </main>
  <button id="skip-intro" class="skip-intro">Skip opening movement</button>
  <dialog id="modal" aria-labelledby="modal-title"><button class="close-modal" aria-label="Close dialog">×</button><div id="modal-content"></div></dialog>
`;
map=createMap($('#map-host'),selectProvince,name=>{$('#map-hover').textContent=name|| (selection?byId[selection].name:'Explore the provinces');});
env=createEnvironment(settings);
function announce(text){$('#feedback').textContent=text;if(document.body.classList.contains('map-expanded'))$('#map-hover').textContent=text;}
function selectProvince(id){selection=id||null;$('#province-picker').value=id||'';updateSelection();map.update(state,puzzle.answer,selection,eraId);}
function updateSelection(){const duplicated=state.guesses.includes(selection);$('#place-banner').disabled=!selection||duplicated||state.status!=='playing';$('#fullscreen-place').disabled=$('#place-banner').disabled;$('#selection-hint').textContent=duplicated?'A banner already stands here. Choose another province.':selection?`${byId[selection].name} · ready to place`:'Choose on the map or below.';}
function render(){
  const era=eraById[eraId];document.body.dataset.era=eraId;
  $('#era-picker').value=eraId;$('#era-glyph').textContent=era.kanji;$('#era-caption').textContent=era.subtitle;
  $('#map-era').textContent=`${era.name.toUpperCase()} · ${era.year}`;$('#map-year').textContent=`${era.name} · ${era.year}`;
  env.sound.setEra(eraId);
  document.querySelectorAll('[data-era-choice]').forEach(button=>{button.setAttribute('aria-pressed',String(button.dataset.eraChoice===eraId));});
  $('#journey-number').textContent=`JOURNEY ${String(index+1).padStart(2,'0')} / ${puzzles.length}`;
  document.body.dataset.journey=String(index+1);
  $('#puzzle-date').textContent=mode==='daily'?date:'Free exploration';
  $('#journey-label').textContent=mode==='daily'?'TODAY’S JOURNEY':'A PRACTICE JOURNEY';
  $('#puzzle-title').textContent=puzzle.title;$('#practice-controls').hidden=mode!=='practice';$('#practice-puzzle').value=String(index);
  $('#daily-mode').classList.toggle('active',mode==='daily');$('#practice-mode').classList.toggle('active',mode==='practice');$('#daily-mode').setAttribute('aria-pressed',String(mode==='daily'));$('#practice-mode').setAttribute('aria-pressed',String(mode==='practice'));
  const revealed=state.status==='playing'?Math.min(5,state.guesses.length+1):5;
  cluePage=Math.min(cluePage,revealed-1);$('#clue-label').textContent=`CLUE ${String(cluePage+1).padStart(2,'0')} / 05`;
  $('#clue-text').textContent=puzzle.clues[cluePage];$('#fullscreen-clue').textContent=`${era.name} · ${era.year} — ${puzzle.clues[cluePage]}`;$('#mobile-clue').textContent=`Clue ${cluePage+1} · ${puzzle.clues[cluePage]}`;$('#clue-dots').innerHTML=Array.from({length:5},(_,i)=>`<button aria-label="${i<revealed?'Read':'Locked'} clue ${i+1}" ${i>=revealed?'disabled':''} aria-pressed="${i===cluePage}" data-clue="${i}" class="${i===cluePage?'active':''}"></button>`).join('');
  $('#remaining').textContent=state.status==='playing'?`${MAX_GUESSES-state.guesses.length} banners remaining`:`${state.guesses.length} of 5 banners placed`;
  $('#banner-count').innerHTML=Array.from({length:5},(_,i)=>`<span class="${i<state.guesses.length?'used':''}">⚑</span>`).join('');
  $('#guess-history').innerHTML=state.guesses.map((id,i)=>{const d=direction(byId[id].center,byId[puzzle.answer].center);const won=id===puzzle.answer;return `<li><span class="guess-number">${i+1}</span><span>${esc(byId[id].name)}</span><span class="guess-direction">${won?'Found ✓':`<span aria-hidden="true">${d.arrow}</span> ${d.short}`}<span class="sr-only">${won?'':` · seek ${d.name}`}</span></span></li>`;}).join('');
  $('#selection-controls').hidden=state.status!=='playing';$('#result').hidden=state.status==='playing';
  if(state.status!=='playing'){
    $('#result').innerHTML=`<div class="result-heading"><div class="victory-seal ${state.status==='won'?'stamp':''}" aria-hidden="true">${state.status==='won'?'見<br>事':'旅<br>終'}</div><div><span class="eyebrow">${state.status==='won'?'PROVINCE DISCOVERED':'THE JOURNEY REVEALED'}</span><h3>${esc(byId[puzzle.answer].name)}</h3><p>${state.status==='won'?`Found in ${state.guesses.length} of 5 guesses.`:'Five banners placed. A new place learned.'}</p></div></div><p class="explanation">${esc(puzzle.explanation)}</p><button id="result-sources" class="text-button">Read the historical sources ↗</button><button id="share" class="primary">Copy ${mode==='practice'?'practice ':''}result <span aria-hidden="true">↗</span></button><p class="share-note">Your shared result keeps the answer a mystery.</p><div id="share-fallback" hidden><label for="share-text">Select and copy your result</label><textarea id="share-text" readonly></textarea></div>`;
    $('#share').onclick=async()=>{const text=shareText(date,state,mode,eraById[eraId].name);try{await navigator.clipboard.writeText(text);announce('Result copied. The province name is kept secret.');}catch{$('#share-fallback').hidden=false;$('#share-text').value=text;$('#share-text').focus();$('#share-text').select();announce('Select and copy the result below.');}};
    $('#result-sources').onclick=showSources;
  }
  $('#save-status').textContent=!storageAvailable?'Saving unavailable · keep this tab open':mode==='practice'?'Practice only · daily progress is untouched':'Daily progress saved on this device';
  updateSelection();map.update(state,puzzle.answer,selection,eraId);
}
function persist(){if(mode==='daily'){memoryDaily.set(`${eraId}:${date}`,structuredClone(state));write(storageKey(date,eraId),JSON.stringify(state));}else practiceStates.set(practiceKey(),structuredClone(state));}
$('#province-picker').onchange=e=>selectProvince(e.target.value);
$('.era-timeline').onclick=e=>{const button=e.target.closest('[data-era-choice]');if(button){$('#era-picker').value=button.dataset.eraChoice;$('#era-picker').dispatchEvent(new Event('change'));}};
$('#place-banner').onclick=()=>{
  if(checkDate())return;
  if(mode==='daily'&&storageAvailable)state=loadDailyState(date);
  const result=guess(state,selection,puzzle.answer,ids);if(result.error){announce(result.error);render();return;}
  state=result.state;env.playPlacement(state.status==='won');persist();cluePage=Math.min(state.guesses.length,4);render();
  if(state.status!=='playing'){
    const content=$('.scroll-content'),resultPanel=$('#result');
    content.scrollTo({top:resultPanel.offsetTop-content.offsetTop-12,behavior:settings.motion==='reduce'||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    resultPanel.setAttribute('tabindex','-1');resultPanel.focus({preventScroll:true});
  }
  const d=direction(byId[selection].center,byId[puzzle.answer].center);
  announce(state.status==='won'?`You found ${byId[puzzle.answer].name} in ${state.guesses.length} guesses.`:state.status==='lost'?`The answer is ${byId[puzzle.answer].name}. Read its story below.`:`Your destination lies ${d.name} of ${byId[selection].name}. A new clue is open.`);
  $('#clue-region').classList.remove('unroll');void $('#clue-region').offsetWidth;$('#clue-region').classList.add('unroll');
};
$('#clue-dots').onclick=e=>{const b=e.target.closest('[data-clue]');if(b&&!b.disabled){cluePage=Number(b.dataset.clue);render();$(`[data-clue="${cluePage}"]`).focus();}};
memoryDaily.set(`${eraId}:${date}`,state);
function switchMode(next){checkDate();persist();mode=next;index=mode==='daily'?puzzleIndex(date,puzzles.length):practiceIndex;puzzle=puzzles[index];state=mode==='daily'?(storageAvailable?loadDailyState(date):memoryDaily.get(`${eraId}:${date}`)||newState()):practiceStates.get(practiceKey())||newState();selection=null;cluePage=Math.min(state.guesses.length,4);$('#province-picker').value='';announce('');render();}
function switchEra(next){
  if(!eraById[next]||next===eraId)return;
  checkDate();persist();practiceIndices.set(eraId,practiceIndex);
  eraId=next;puzzles=collections[eraId];write('shogun:era',eraId);
  practiceIndex=practiceIndices.get(eraId)||0;
  index=mode==='daily'?puzzleIndex(date,puzzles.length):practiceIndex;puzzle=puzzles[index];
  state=mode==='daily'?(storageAvailable?loadDailyState(date):memoryDaily.get(`${eraId}:${date}`)||newState()):practiceStates.get(practiceKey())||newState();
  selection=null;cluePage=Math.min(state.guesses.length,4);$('#province-picker').value='';
  $('#practice-puzzle').innerHTML=puzzles.map((p,i)=>`<option value="${i}">${String(i+1).padStart(2,'0')} · ${esc(p.title)}</option>`).join('');
  map.reset();render();announce(`${eraById[eraId].name} · ${eraById[eraId].year}`);
}
$('#era-picker').onchange=e=>switchEra(e.target.value);
$('#daily-mode').onclick=()=>switchMode('daily');$('#practice-mode').onclick=()=>switchMode('practice');
$('#practice-puzzle').onchange=e=>{persist();practiceIndex=Number(e.target.value);index=practiceIndex;puzzle=puzzles[index];state=practiceStates.get(practiceKey())||newState();selection=null;cluePage=Math.min(state.guesses.length,4);$('#province-picker').value='';announce('');render();};
$('#restart-practice').onclick=()=>{if(mode!=='practice')return;state=newState();persist();selection=null;cluePage=0;$('#province-picker').value='';announce('Practice journey restarted.');render();};
function checkDate(){const next=japanDate();if(next===date)return false;date=next;if(mode==='daily'){index=puzzleIndex(date,puzzles.length);puzzle=puzzles[index];state=loadDailyState(date);selection=null;cluePage=Math.min(state.guesses.length,4);$('#province-picker').value='';render();announce('A new day has begun in Japan. Your new journey is ready.');return true;}return false;}
setInterval(()=>{checkDate();env.update();},60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){checkDate();env.update();}});
window.addEventListener('storage',e=>{if(mode==='daily'&&e.key===storageKey(date,eraId)){state=restoreState(e.newValue,puzzle.answer,ids);cluePage=Math.min(state.guesses.length,4);render();announce('Daily progress updated from another tab.');}});
$('#fullscreen-place').onclick=()=>$('#place-banner').click();
const mapPaper=$('.parchment');
let fullscreenFallback=false;
function syncFullscreen(){const active=!!document.fullscreenElement||fullscreenFallback;document.body.classList.toggle('map-expanded',active);document.querySelectorAll('.masthead,.scene-caption,.journey-bar,.mobile-clue,.clue-scroll,footer,.skip-link').forEach(el=>el.inert=active);$('#fullscreen-map').setAttribute('aria-label',active?'Exit full screen map':'Expand map');$('#fullscreen-map').textContent=active?'×':'⛶';}
$('#fullscreen-map').onclick=async()=>{
  if(document.fullscreenElement){await document.exitFullscreen();return;}
  if(fullscreenFallback){fullscreenFallback=false;syncFullscreen();return;}
  try{if(!mapPaper.requestFullscreen)throw Error();await mapPaper.requestFullscreen();}catch{fullscreenFallback=true;syncFullscreen();}
};
document.addEventListener('fullscreenchange',syncFullscreen);
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&fullscreenFallback){fullscreenFallback=false;syncFullscreen();}});
$('#zoom-in').onclick=map.zoomIn;$('#zoom-out').onclick=map.zoomOut;$('#reset-view').onclick=map.reset;$('#names').onchange=e=>map.names(e.target.checked);
const modal=$('#modal');let previousFocus;
function openModal(html){if(!modal.open)previousFocus=document.activeElement;$('#modal-content').innerHTML=html;if(!modal.open)modal.showModal();}
function closeModal(){modal.close();previousFocus?.focus();}
$('.close-modal').onclick=closeModal;modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal();}});
function showTutorial(){runTutorial(openModal,closeModal,()=>write('shogun:tutorial','table-v2'));}
const soundOptions={music:true,effects:true,volume:.32};
function showSettings(){openModal(`<span class="eyebrow">PREFERENCES</span><h2 id="modal-title">Scene & sound</h2><p></p><div class="settings-grid"><label>Season<select id="season-setting"><option value="auto">Follow the seasons</option><option value="spring">Spring · cherry blossoms</option><option value="summer">Summer · green foliage</option><option value="autumn">Autumn · red & gold</option><option value="winter">Winter · frost & snow</option></select></label><label>Motion<select id="motion-setting"><option value="system">Follow device preference</option><option value="reduce">Reduced motion</option></select></label><label>Landscape detail<select id="quality-setting"><option value="auto">Automatic</option><option value="full">Full image</option><option value="light">Lightweight</option></select></label></div><div class="sound-settings"><label><input type="checkbox" id="music-setting" checked> Quiet music</label><label><input type="checkbox" id="effects-setting" checked> Marker sounds</label><label for="volume-setting">Volume</label><input id="volume-setting" type="range" min="0" max="100" value="32"></div><div class="playlist"><span id="now-playing" role="status">${esc(env.sound.track.title)}</span><button id="next-track" class="text-button" aria-label="Next music track">Next track →</button></div><details class="music-credits"><summary>Recording credits</summary><p>Two instrumental pieces rotate automatically. Koto, flute and strings accompany the journey. Contemporary compositions; unmodified recordings.</p>${tracks.map(track=>`<p><a href="${track.source}" target="_blank" rel="noopener">${track.title}</a> — ${track.author} · <a href="${track.licenseUrl}" target="_blank" rel="noopener">${track.license}</a>. Unmodified recording.</p>`).join('')}</details><button id="replay-opening" class="text-button">Replay the arrival at the table ↗</button><p class="note">Use Listen to invite music into the garden. Reduced motion keeps the scene still.</p>`);
  for(const k of Object.keys(defaults)){$(`#${k}-setting`).value=settings[k];$(`#${k}-setting`).onchange=e=>{settings[k]=e.target.value;write('shogun:settings',JSON.stringify(settings));env.update();if(k==='motion'&&settings.motion==='reduce')endIntro();};}
  for(const key of ['music','effects']){$(`#${key}-setting`).checked=soundOptions[key];$(`#${key}-setting`).onchange=e=>{soundOptions[key]=e.target.checked;env.sound.configure(soundOptions);};}
  $('#volume-setting').value=String(soundOptions.volume*100);$('#volume-setting').oninput=e=>{soundOptions.volume=Number(e.target.value)/100;env.sound.configure(soundOptions);};
  $('#next-track').onclick=()=>env.sound.next();
  $('#replay-opening').onclick=()=>{closeModal();startIntro(false);};
}
function showSources(){const era=eraById[eraId];openModal(`<span class="eyebrow">FIELD NOTES</span><h2 id="modal-title">${era.name} · ${era.year}</h2><p>${era.description}</p><h3>${state.status==='playing'?'A story yet to be found':esc(byId[puzzle.answer].name)}</h3>${state.status==='playing'?'<p>The explanation and source links unlock at the end of the journey.</p>':`<p>${esc(puzzle.explanation)}</p><ul class="source-list">${puzzle.sources.map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ↗</a></li>`).join('')}</ul>`}<h3>About the map</h3><p>A playable interpretation of an ink-and-wash province map. The ${era.name} collection pairs geographical journeys with stories appropriate to ${era.year}. The provincial outline remains shared across the five ages; it does not show changing clan control or claim exact boundaries for every year.</p><p>Paper, ink and wooden markers evoke historical materials. The markers are original game pieces, not replicas of documented map pins. Readable coastlines and province selection take priority over reproducing a particular surviving manuscript.</p><ul class="source-list"><li><a target="_blank" rel="noopener" href="${era.source}">The ${era.name} setting ↗</a></li><li><a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:Provinces_of_Japan.svg">Cartography · Ash Crow, based on 百楽兎 ↗</a></li><li><a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by/2.5/">Map attribution · CC BY 2.5 ↗</a></li><li><a target="_blank" rel="noopener" href="https://blogs.loc.gov/loc/2023/08/the-scenic-route-the-librarys-117-foot-map-from-17th-century-japan/">Historical ink-map reference · Library of Congress ↗</a></li></ul><h3>Roads and voyages</h3><p>Close zoom reveals simplified travel corridors for the chosen age. They follow province-level geography, not surveyed road alignments. Sailing, port trading and packhorse scenes are decorative. Sengoku overlaps late Muromachi; dates mark a conventional span.</p><ul class="source-list"><li><a href="https://www.japan.travel/en/my/story/nakasendo-trail-train-guide/" target="_blank" rel="noopener">Edo roads · JNTO</a></li><li><a href="https://www.rekihaku.ac.jp/assets/upload/book_kenkyu_202402_houkoku_245_pdf_en_245002.pdf" target="_blank" rel="noopener">Medieval Tōkaidō · National Museum of Japanese History</a></li></ul><h3>Returning tomorrow</h3><p>Each age has thirty journeys, repeating in order. A new daily journey begins at midnight in Japan. Progress is kept separately for each age. Practice is a place to explore freely.</p>`);}
$('#help').onclick=()=>{tutorialAfterIntro=false;endIntro();showTutorial();};$('#scene-button').onclick=showSettings;$('#scene-footer').onclick=showSettings;$('#about').onclick=showSources;$('#map-notes').onclick=showSources;$('#sources-footer').onclick=showSources;
$('#sound').onclick=async()=>{try{const enabled=await env.toggleSound();$('#sound').setAttribute('aria-pressed',String(enabled));$('#sound').setAttribute('aria-label',`${enabled?'Mute':'Enable'} music and sounds`);$('#sound .sound-label').textContent=enabled?'Mute':'Listen';announce(enabled?'Music and marker sounds on.':'The garden is quiet.');}catch(e){announce(e.message);}};
window.addEventListener('soundtrackchange',event=>{const label=$('#now-playing');if(label)label.textContent=event.detail.failed?'Recordings unavailable. Try Next track.':event.detail.title;});
let introTimer;
let tutorialAfterIntro=false;
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
function endIntro(){
  clearTimeout(introTimer);
  document.body.classList.remove('opening');$('#skip-intro').hidden=true;
  if(tutorialAfterIntro){tutorialAfterIntro=false;if(!modal.open)showTutorial();}
}
function startIntro(withTutorial=false){
  clearTimeout(introTimer);tutorialAfterIntro=withTutorial;
  if(settings.motion==='reduce'||motionPreference.matches){endIntro();return;}
  document.body.classList.remove('opening');void document.body.offsetWidth;
  document.body.classList.add('opening');$('#skip-intro').hidden=false;
  introTimer=setTimeout(endIntro,2800);
}
$('#skip-intro').onclick=endIntro;
motionPreference.addEventListener('change',()=>{if(motionPreference.matches)endIntro();});
render();startIntro(read('shogun:tutorial')!=='table-v2');
