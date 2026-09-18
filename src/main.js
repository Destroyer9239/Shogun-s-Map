import './style.css';
import provinces from './provinces.json';
import { puzzles } from './puzzles';
import { japanDate,puzzleIndex,storageKey,newState,restoreState,guess,direction,shareText,MAX_GUESSES } from './engine';
import { createMap } from './map';
import { createEnvironment } from './environment';
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ids=provinces.map(p=>p.id), byId=Object.fromEntries(provinces.map(p=>[p.id,p]));
let storageAvailable=true;
function read(key){try{return localStorage.getItem(key);}catch{storageAvailable=false;return null;}}
function write(key,value){try{localStorage.setItem(key,value);}catch{storageAvailable=false;$('#save-status').textContent='Saving unavailable · keep this tab open';}}
const defaults={season:'auto',time:'auto',motion:'system',quality:'auto'};
let settings={...defaults};try{const saved=JSON.parse(read('shogun:settings'));for(const k of Object.keys(defaults)){const valid={season:['auto','spring','summer','autumn','winter'],time:['auto','morning','afternoon','evening','night'],motion:['system','reduce'],quality:['auto','full','light']};if(valid[k].includes(saved?.[k]))settings[k]=saved[k];}}catch{}
let date=japanDate(),mode='daily',index=puzzleIndex(date,puzzles.length),puzzle=puzzles[index],state=restoreState(read(storageKey(date)),puzzle.answer,ids),selection=null,cluePage=Math.min(state.guesses.length,4),map,env;
let practiceStates=new Map(),practiceIndex=0;
const icon=(name)=>({flag:'⚑',sun:'☼',sound:'♫',help:'?',settings:'◌'}[name]);
$('#app').innerHTML=`
  <div class="environment" aria-hidden="true"><div id="landscape"></div><div class="light-wash"></div><div class="mist mist-one"></div><div class="mist mist-two"></div><div id="particles"></div></div>
  <a class="skip-link" href="#province-picker">Skip to province selection</a>
  <header class="masthead"><a class="brand" href="/" aria-label="The Shogun’s Map home"><img src="/assets/seal.svg" alt=""/><div><h1>The Shogun’s Map</h1><span>A DAILY GEOGRAPHY MYSTERY</span></div></a><nav aria-label="Game controls"><button id="sound" class="round" aria-label="Enable ambient sound" aria-pressed="false">${icon('sound')}</button><button id="scene-button" class="round" aria-label="Scene settings">${icon('sun')}</button><button id="help" class="round" aria-label="How to play">?</button><button id="about" class="text-button">Field notes <span aria-hidden="true">↗</span></button></nav></header>
  <div class="scene-caption"><span class="hairline"></span><p>Let the landscape guide you.</p><span class="hairline"></span></div>
  <main>
    <div class="journey-bar"><div class="mode-tabs" aria-label="Game mode"><button id="daily-mode" class="active" aria-pressed="true">Daily journey</button><button id="practice-mode" aria-pressed="false">Practice</button></div><span id="puzzle-date"></span></div>
    <p id="mobile-clue" class="mobile-clue"></p><div class="game-table">
      <section class="parchment" aria-label="Interactive province map"><div class="paper-grain" aria-hidden="true"></div><div class="map-heading"><div><span class="eyebrow">THE SIXTY-EIGHT PROVINCES</span><h2>Japan <span>circa 1450</span></h2></div><span class="map-era">MUROMACHI PERIOD</span></div>
        <div class="compass" aria-label="North is toward the upper right on this rotated map"><span>N</span><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5 39 29 59 32 39 36 32 59 25 36 5 32 25 29Z" fill="none" stroke="currentColor"/><path d="M32 5 39 29 32 32Z" fill="currentColor"/><circle cx="32" cy="32" r="18" fill="none" stroke="currentColor" opacity=".4"/></svg></div>
        <div id="map-host"></div><div id="map-hover" aria-live="off">Explore the provinces</div>
        <div class="map-toolbar"><label><input id="names" type="checkbox" checked/> Names</label><div class="zoom-controls"><button id="zoom-out" aria-label="Zoom out">−</button><button id="reset-view" aria-label="Reset map view">Reset</button><button id="zoom-in" aria-label="Zoom in">+</button></div></div>
        <div class="map-footnote"><span>Inspect freely. Place a banner when you’re ready.</span><button id="map-notes">About this map</button></div>
      </section>
      <aside class="clue-scroll" aria-label="Clues and guesses"><div class="scroll-cap" aria-hidden="true"></div><div class="scroll-content"><div class="clue-top"><span class="eyebrow" id="journey-label">TODAY’S JOURNEY</span><span class="tiny-seal" aria-hidden="true">探</span></div>
        <div id="practice-controls" hidden><label for="practice-puzzle">Practice journey</label><select id="practice-puzzle">${puzzles.map((p,i)=>`<option value="${i}">${String(i+1).padStart(2,'0')} · ${p.title}</option>`).join('')}</select><button id="restart-practice" class="text-button">Start this practice again</button></div>
        <h2 id="puzzle-title"></h2><p class="intro">One province. Five banners.<br> Follow the clues to find your place.</p>
        <div id="clue-region"><div class="clue-counter"><span id="clue-label">CLUE 01</span><div id="clue-dots" aria-label="Revealed clues"></div></div><p id="clue-text"></p></div>
        <div class="guess-count"><span id="remaining"></span><span id="banner-count" aria-hidden="true"></span></div>
        <ol id="guess-history" aria-label="Guess history"></ol>
        <div id="selection-controls"><label for="province-picker">Your destination</label><select id="province-picker"><option value="">Choose a province…</option>${[...provinces].sort((a,b)=>a.name.localeCompare(b.name)).map(p=>`<option value="${p.id}">${p.name}</option>`).join('')}</select><p id="selection-hint">Click the map or choose from the list.</p><button id="place-banner" class="primary" disabled><span aria-hidden="true">⚑</span> Place banner</button></div>
        <div id="result" hidden></div><p id="feedback" role="status" aria-live="polite"></p><p id="save-status">${storageAvailable?'Daily progress saved on this device':'Saving unavailable · keep this tab open'}</p>
      </div><div class="scroll-cap bottom" aria-hidden="true"></div></aside>
    </div>
    <footer><button id="scene-footer"><span class="scene-dot"></span><span id="scene-label"></span></button><span id="asset-status">A Kyoto-inspired garden · no time limit</span><button id="sources-footer">History & sources</button></footer>
  </main>
  <button id="skip-intro" class="skip-intro">Skip opening movement</button>
  <dialog id="modal" aria-labelledby="modal-title"><button class="close-modal" aria-label="Close dialog">×</button><div id="modal-content"></div></dialog>
`;
map=createMap($('#map-host'),selectProvince,name=>{$('#map-hover').textContent=name|| (selection?byId[selection].name:'Explore the provinces');});
env=createEnvironment(settings);
function announce(text){$('#feedback').textContent=text;}
function selectProvince(id){selection=id||null;$('#province-picker').value=id||'';updateSelection();map.update(state,puzzle.answer,selection);}
function updateSelection(){const duplicated=state.guesses.includes(selection);$('#place-banner').disabled=!selection||duplicated||state.status!=='playing';$('#selection-hint').textContent=duplicated?'A banner already stands here. Choose another province.':selection?`${byId[selection].name} selected. Confirm to use one banner.`:'Click the map or choose from the list.';}
function render(){
  $('#puzzle-date').textContent=mode==='daily'?`${date} · Japan Standard Time`:'PRESENTATION & PRACTICE · separate from daily';
  $('#journey-label').textContent=mode==='daily'?'TODAY’S JOURNEY':'A PRACTICE JOURNEY';
  $('#puzzle-title').textContent=puzzle.title;$('#practice-controls').hidden=mode!=='practice';$('#practice-puzzle').value=String(index);
  $('#daily-mode').classList.toggle('active',mode==='daily');$('#practice-mode').classList.toggle('active',mode==='practice');$('#daily-mode').setAttribute('aria-pressed',String(mode==='daily'));$('#practice-mode').setAttribute('aria-pressed',String(mode==='practice'));
  const revealed=state.status==='playing'?Math.min(5,state.guesses.length+1):5;
  cluePage=Math.min(cluePage,revealed-1);$('#clue-label').textContent=`CLUE ${String(cluePage+1).padStart(2,'0')} / 05`;
  $('#clue-text').textContent=puzzle.clues[cluePage];$('#mobile-clue').textContent=`Clue ${cluePage+1} · ${puzzle.clues[cluePage]}`;$('#clue-dots').innerHTML=Array.from({length:5},(_,i)=>`<button aria-label="${i<revealed?'Read':'Locked'} clue ${i+1}" ${i>=revealed?'disabled':''} aria-pressed="${i===cluePage}" data-clue="${i}" class="${i===cluePage?'active':''}"></button>`).join('');
  $('#remaining').textContent=state.status==='playing'?`${MAX_GUESSES-state.guesses.length} banners remaining`:`${state.guesses.length} of 5 banners placed`;
  $('#banner-count').innerHTML=Array.from({length:5},(_,i)=>`<span class="${i<state.guesses.length?'used':''}">⚑</span>`).join('');
  $('#guess-history').innerHTML=state.guesses.map((id,i)=>{const d=direction(byId[id].center,byId[puzzle.answer].center);const won=id===puzzle.answer;return `<li><span class="guess-number">${i+1}</span><span>${esc(byId[id].name)}</span><span class="guess-direction">${won?'Found ✓':`<span aria-hidden="true">${d.arrow}</span> ${d.short}`}<span class="sr-only">${won?'':` · seek ${d.name}`}</span></span></li>`;}).join('');
  $('#selection-controls').hidden=state.status!=='playing';$('#result').hidden=state.status==='playing';
  if(state.status!=='playing'){
    $('#result').innerHTML=`<div class="result-heading"><div class="victory-seal ${state.status==='won'?'stamp':''}" aria-hidden="true">${state.status==='won'?'見<br>事':'旅<br>終'}</div><div><span class="eyebrow">${state.status==='won'?'PROVINCE DISCOVERED':'THE JOURNEY REVEALED'}</span><h3>${esc(byId[puzzle.answer].name)}</h3><p>${state.status==='won'?`Found in ${state.guesses.length} of 5 guesses.`:'Five banners placed. A new place learned.'}</p></div></div><p class="explanation">${esc(puzzle.explanation)}</p><button id="result-sources" class="text-button">Read the historical sources ↗</button><button id="share" class="primary">Copy ${mode==='practice'?'practice ':''}result <span aria-hidden="true">↗</span></button><p class="share-note">Your shared result keeps the answer a mystery.</p><div id="share-fallback" hidden><label for="share-text">Select and copy your result</label><textarea id="share-text" readonly></textarea></div>`;
    $('#share').onclick=async()=>{const text=shareText(date,state,mode);try{await navigator.clipboard.writeText(text);announce('Result copied. The province name is kept secret.');}catch{$('#share-fallback').hidden=false;$('#share-text').value=text;$('#share-text').focus();$('#share-text').select();announce('Select and copy the result below.');}};
    $('#result-sources').onclick=showSources;
  }
  $('#save-status').textContent=!storageAvailable?'Saving unavailable · keep this tab open':mode==='practice'?'Practice only · daily progress is untouched':'Daily progress saved on this device';
  updateSelection();map.update(state,puzzle.answer,selection);
}
function persist(){if(mode==='daily')write(storageKey(date),JSON.stringify(state));else practiceStates.set(index,structuredClone(state));}
$('#province-picker').onchange=e=>selectProvince(e.target.value);
$('#place-banner').onclick=()=>{
  if(checkDate())return;
  if(mode==='daily'&&storageAvailable)state=restoreState(read(storageKey(date)),puzzle.answer,ids);
  const result=guess(state,selection,puzzle.answer,ids);if(result.error){announce(result.error);render();return;}
  state=result.state;persist();cluePage=Math.min(state.guesses.length,4);render();
  const d=direction(byId[selection].center,byId[puzzle.answer].center);
  announce(state.status==='won'?`You found ${byId[puzzle.answer].name} in ${state.guesses.length} guesses.`:state.status==='lost'?`The answer is ${byId[puzzle.answer].name}. Read its story below.`:`Your destination lies ${d.name} of ${byId[selection].name}. A new clue is open.`);
  $('#clue-region').classList.remove('unroll');void $('#clue-region').offsetWidth;$('#clue-region').classList.add('unroll');
};
$('#clue-dots').onclick=e=>{const b=e.target.closest('[data-clue]');if(b&&!b.disabled){cluePage=Number(b.dataset.clue);render();$(`[data-clue="${cluePage}"]`).focus();}};
let unsavedDaily=state;
function switchMode(next){checkDate();persist();if(mode==='daily')unsavedDaily=state;mode=next;index=mode==='daily'?puzzleIndex(date,puzzles.length):practiceIndex;puzzle=puzzles[index];state=mode==='daily'?(storageAvailable?restoreState(read(storageKey(date)),puzzle.answer,ids):unsavedDaily):practiceStates.get(index)||newState();selection=null;cluePage=Math.min(state.guesses.length,4);$('#province-picker').value='';announce('');render();}
$('#daily-mode').onclick=()=>switchMode('daily');$('#practice-mode').onclick=()=>switchMode('practice');
$('#practice-puzzle').onchange=e=>{persist();practiceIndex=Number(e.target.value);index=practiceIndex;puzzle=puzzles[index];state=practiceStates.get(index)||newState();selection=null;cluePage=Math.min(state.guesses.length,4);$('#province-picker').value='';announce('');render();};
$('#restart-practice').onclick=()=>{if(mode!=='practice')return;state=newState();persist();selection=null;cluePage=0;$('#province-picker').value='';announce('Practice journey restarted.');render();};
function checkDate(){const next=japanDate();if(next===date)return false;date=next;if(mode==='daily'){index=puzzleIndex(date,puzzles.length);puzzle=puzzles[index];state=restoreState(read(storageKey(date)),puzzle.answer,ids);selection=null;cluePage=Math.min(state.guesses.length,4);$('#province-picker').value='';render();announce('A new day has begun in Japan. Your new journey is ready.');return true;}return false;}
setInterval(()=>{checkDate();env.update();},60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){checkDate();env.update();}});
window.addEventListener('storage',e=>{if(mode==='daily'&&e.key===storageKey(date)){state=restoreState(e.newValue,puzzle.answer,ids);cluePage=Math.min(state.guesses.length,4);render();announce('Daily progress updated from another tab.');}});
$('#zoom-in').onclick=map.zoomIn;$('#zoom-out').onclick=map.zoomOut;$('#reset-view').onclick=map.reset;$('#names').onchange=e=>map.names(e.target.checked);
const modal=$('#modal');let previousFocus;
function openModal(html){previousFocus=document.activeElement;$('#modal-content').innerHTML=html;modal.showModal();}
function closeModal(){modal.close();previousFocus?.focus();}
$('.close-modal').onclick=closeModal;modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal();}});
function showTutorial(){openModal(`<span class="eyebrow">WELCOME, TRAVELER</span><h2 id="modal-title">A small mystery.<br>A whole world to explore.</h2><p>You have five banners to find a province in Japan, circa 1450. There is no clock to race.</p><ol class="tutorial-steps"><li><b>Read the landscape.</b><span>Each clue narrows your search. New clues appear after a wrong guess.</span></li><li><b>Explore without spending a guess.</b><span>Select any province on the map or in the list. Zoom with + and −; drag to pan.</span></li><li><b>Place your banner.</b><span>Only “Place banner” spends a guess. A wrong banner points you toward the answer.</span></li></ol><p class="note">Arrows use compass directions between province centers. The map is rotated; follow its north arrow. Keyboard: Tab to inspect, Enter to select, then Tab to Place banner.</p><button class="primary" id="begin">Unfold the map <span aria-hidden="true">→</span></button>`);$('#begin').onclick=()=>{write('shogun:tutorial','seen');closeModal();};}
function showSettings(){openModal(`<span class="eyebrow">YOUR QUIET CORNER</span><h2 id="modal-title">Change the light.</h2><p>A garden inspired by Kyoto’s foothills. Choose a season, or let the scene follow your local calendar and clock.</p><button class="primary" id="spring-sunrise">✿ Demonstrate Spring Sunrise</button><div class="settings-grid"><label>Season<select id="season-setting"><option value="auto">Automatic · local calendar</option><option value="spring">Spring · cherry blossoms</option><option value="summer">Summer · green foliage</option><option value="autumn">Autumn · red & gold</option><option value="winter">Winter · frost & snow</option></select></label><label>Light<select id="time-setting"><option value="auto">Automatic · local time</option><option value="morning">Morning · sunrise</option><option value="afternoon">Afternoon</option><option value="evening">Evening</option><option value="night">Night</option></select></label><label>Motion<select id="motion-setting"><option value="system">Follow device preference</option><option value="reduce">Reduced motion</option></select></label><label>Scenery quality<select id="quality-setting"><option value="auto">Automatic</option><option value="full">Full image</option><option value="light">Lightweight</option></select></label></div><p class="note">Illustrative Kyoto bloom window: March 25–April 10. Green foliage: April 11–September; autumn: October–November; bare branches: December–March 24. Actual bloom and snow vary. Light changes are artistic color treatments, not astronomical simulation.</p>`);
  for(const k of Object.keys(defaults)){$(`#${k}-setting`).value=settings[k];$(`#${k}-setting`).onchange=e=>{settings[k]=e.target.value;write('shogun:settings',JSON.stringify(settings));env.update();};}
  $('#spring-sunrise').onclick=()=>{settings.season='spring';settings.time='morning';write('shogun:settings',JSON.stringify(settings));env.update();closeModal();};
}
function showSources(){openModal(`<span class="eyebrow">THE HISTORIAN’S NOTEBOOK</span><h2 id="modal-title">Places, not prefectures.</h2><p>Our setting is <b>circa 1450, in the Muromachi period</b>: before the Ōnin War and the later unification campaigns. Provinces are enduring geographical divisions, not a picture of clan control.</p><h3>${state.status==='playing'?'Your puzzle’s sources':'The story of '+esc(byId[puzzle.answer].name)}</h3>${state.status==='playing'?'<p>The explanation and its source links unlock at the end of the journey, to keep the answer a mystery.</p>':`<p>${esc(puzzle.explanation)}</p><ul class="source-list">${puzzle.sources.map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ↗</a></li>`).join('')}</ul>`}<h3>A carefully simplified map</h3><p>The boundaries come from Ash Crow’s historical province map, based on work by 百楽兎, licensed CC BY 2.5. Labels were checked against a second labeled map and the Murdoch–Yamagata historical atlas. Coastlines are simplified and are not a cadastral reconstruction of a particular year. Mutsu and Dewa remain undivided; Ezo and Ryūkyū are outside the playable map.</p><p>Raised shading and miniature hills are decorative, not measured elevation. Generic banners and the red discovery seal are original game symbols, not authenticated clan emblems. The garden is imaginative scenery.</p><ul class="source-list"><li><a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:Provinces_of_Japan.svg">Map · Ash Crow / 百楽兎 ↗</a></li><li><a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by/2.5/">Map license · CC BY 2.5 ↗</a></li><li><a target="_blank" rel="noopener" href="https://maproom.org/00/05/present.php?m=0001">Murdoch–Yamagata · Historical province atlas ↗</a></li><li><a target="_blank" rel="noopener" href="https://www.metmuseum.org/essays/muromachi-period-1392-1573">The Met · Muromachi period ↗</a></li></ul><h3>The daily calendar</h3><p>Everyone receives the same puzzle on the same Japan Standard Time date. Our ${puzzles.length} researched journeys repeat in order every ${puzzles.length} days, beginning September 18, 2026. There are no generated daily clues. Practice progress is separate and lasts for this tab’s session.</p><p class="note">Scenery: original AI-generated images with layered mist, drift, and light effects. Source images are 1672 × 941, not native 4K. No video generation was available. Full research notes, credits, and classroom instructions are included in the project’s docs folder.</p>`);}
$('#help').onclick=showTutorial;$('#scene-button').onclick=showSettings;$('#scene-footer').onclick=showSettings;$('#about').onclick=showSources;$('#map-notes').onclick=showSources;$('#sources-footer').onclick=showSources;
$('#sound').onclick=async()=>{try{const enabled=await env.toggleSound();$('#sound').setAttribute('aria-pressed',String(enabled));$('#sound').setAttribute('aria-label',`${enabled?'Disable':'Enable'} ambient sound`);announce(enabled?'Ambient wind enabled.':'Ambient sound off.');}catch(e){announce(e.message);}};
function endIntro(){document.body.classList.remove('opening');$('#skip-intro').hidden=true;}
$('#skip-intro').onclick=endIntro;document.body.classList.add('opening');setTimeout(endIntro,2000);
render();if(!read('shogun:tutorial'))showTutorial();
