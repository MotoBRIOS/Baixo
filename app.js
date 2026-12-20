'use strict';
const $=s=>document.querySelector(s), app=$('#app');
const NOTES=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const PT={C:'Dó','C#':'Dó#',D:'Ré','D#':'Ré#',E:'Mi',F:'Fá','F#':'Fá#',G:'Sol','G#':'Sol#',A:'Lá','A#':'Lá#',B:'Si'};
const name=m=>NOTES[m%12], freq=m=>440*Math.pow(2,(m-69)/12);
let S=JSON.parse(localStorage.getItem('bassmaster')||'{}');
S=Object.assign({xp:0,done:{},minutes:0,week:0,streak:0,lastDay:'',last:'',score:0,total:0,history:[],goal:15,strings:4},S);
const today=new Date().toISOString().slice(0,10);
if(S.lastDay!==today){const y=new Date(Date.now()-864e5).toISOString().slice(0,10);S.streak=S.lastDay===y?S.streak+1:1;S.lastDay=today;S.week=S.week||0}
function save(){localStorage.setItem('bassmaster',JSON.stringify(S))}
function addMin(m){S.minutes+=m;S.week+=m;save()}
let AC;function audio(){AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}
function bass(midi,when=0,dur=.9,vol=.5){const a=audio(),t=a.currentTime+when,o=a.createOscillator(),o2=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain();
o.type='triangle';o.frequency.value=freq(midi);o2.type='sawtooth';o2.frequency.value=freq(midi);f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.exponentialRampToValueAtTime(220,t+dur);
const g2=a.createGain();g2.gain.value=.25;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+dur);
o.connect(f);o2.connect(g2);g2.connect(f);f.connect(g);g.connect(a.destination);o.start(t);o2.start(t);o.stop(t+dur);o2.stop(t+dur)}
function click(when=0,accent=false){const a=audio(),t=a.currentTime+when,o=a.createOscillator(),g=a.createGain();o.frequency.value=accent?1560:1040;g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.08)}
function drum(type,when=0){const a=audio(),t=a.currentTime+when;if(type==='kick'){const o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(45,t+.18);g.gain.setValueAtTime(.8,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.25);return}
const len=a.sampleRate*.08,b=a.createBuffer(1,len,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
const src=a.createBufferSource();src.buffer=b;const f=a.createBiquadFilter();f.type=type==='hat'?'highpass':'bandpass';f.frequency.value=type==='hat'?7000:1800;const g=a.createGain();g.gain.value=type==='hat'?.18:.5;src.connect(f);f.connect(g);g.connect(a.destination);src.start(t)}
const strings=()=>S.strings===5?[23,28,33,38,43]:[28,33,38,43];
const MODULES=[
['Conhecendo o baixo','Partes do instrumento, postura, correia, amplificador e cuidados.','Segure o baixo com a correia ajustada, costas retas e punho relaxado. Toque cada corda solta devagar.'],
['Cordas e afinação','Mi, Lá, Ré e Sol. Nota limpa, uma corda por vez.','Abra o afinador e confira E, A, D e G. Toque perto da ponte, sem abafar.'],
['Notas e casas','Notas no braço, sustenidos e oitavas. A casa 12 repete a corda solta uma oitava acima.','No braço interativo, ache todos os Mi e toque cada um.'],
['Coordenação','Alternância de dedos indicador e médio, precisão antes de velocidade.','Toque 1-2-3-4 em cada corda a 60 BPM, alternando os dedos.'],
['Ritmo e tempo','Pulso, compassos, subdivisões e pausas. Quem manda é o tempo.','Metrônomo a 70 BPM: toque a tônica nos tempos 1 e 3, depois em todos.'],
['Escalas e harmonia','Maior, menor, pentatônica e arpejos ligados aos acordes.','No braço, escolha Lá menor pentatônica e suba e desça devagar.'],
['Grooves e estilos','Rock, blues, funk e reggae: cada estilo respira diferente.','No Modo banda, toque só a tônica no blues e sinta o espaço.'],
['Técnicas','Fingerstyle, palheta, abafamento, slides, hammer-on, pull-off e slap.','Pratique slide da casa 3 para a 5 na corda A, sem perder o tempo.'],
['Tocar músicas','Aplicar tudo em linhas completas, por trechos e com loop.','Em Músicas, estude um groove a 50% e só acelere quando sair limpo.']];
const SONGS=[
{name:'Groove Rock Original',style:'Rock • exercício original',bpm:96,notes:[[28,0],[28,0],[31,3],[28,0],[33,0],[33,0],[31,3],[28,0],[28,0],[28,0],[31,3],[28,0],[36,3],[35,2],[33,0],[31,3]]},
{name:'Blues de 12 Compassos (base)',style:'Blues • progressão clássica de domínio comum',bpm:84,notes:[[33,0],[36,3],[40,2],[36,3],[38,0],[41,3],[45,2],[41,3],[33,0],[36,3],[40,2],[36,3],[40,2],[38,0],[36,3],[33,0]]},
{name:'Funk na Tônica',style:'Funk • exercício original',bpm:104,notes:[[28,0],null,[28,0],[40,2],null,[31,3],null,[28,0],[28,0],null,[33,0],[35,2],null,[31,3],[28,0],null]}];
let timers=[];function clearTimers(){timers.forEach(clearInterval);timers=[];stopMic()}
const TABS=[['inicio','🏠 Início'],['afinador','🎯 Afinador'],['braco','🎸 Braço'],['aprender','📚 Aprender'],['praticar','🏋️ Praticar'],['metronomo','⏱️ Metrônomo'],['musicas','🎵 Músicas'],['professor','👂 Professor'],['banda','🥁 Banda'],['progresso','📈 Progresso']];
$('#nav').innerHTML=TABS.map(t=>`<button data-t="${t[0]}">${t[1]}</button>`).join('');
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>show(b.dataset.t));
function show(t){clearTimers();document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('active',b.dataset.t===t));S.last=t;save();({inicio,afinador,braco,aprender,praticar,metronomo,musicas,professor,banda,progresso}[t]||inicio)()}
function inicio(){const lvl=1+Math.floor(S.xp/100),pct=Math.min(100,S.minutes%60/ S.goal*100);
app.innerHTML=`<div class="card"><h1>Olá, baixista! 🎸</h1><p class="muted">Nível ${lvl} • ${S.xp} XP • sequência de ${S.streak} dia(s)</p>
<div class="grid"><div class="card"><div class="big">${S.goal}<small> min</small></div>Meta diária<div class="bar"><i style="width:${pct}%"></i></div></div>
<div class="card"><div class="big">${S.week}</div>Minutos na semana</div><div class="card"><div class="big">${Object.keys(S.done).length}/9</div>Módulos concluídos</div></div>
<p><button class="primary" onclick="show('${S.last&&S.last!=='inicio'?S.last:'aprender'}')">▶ Continuar de onde parou</button>
<button onclick="show('afinador')">Afinar agora</button> <button onclick="show('praticar')">Exercício recomendado</button></p>
<label>Meta diária (min) <input id="goal" type="number" min="5" max="120" value="${S.goal}" style="width:80px"></label> <button id="savegoal">Salvar</button></div>`;
$('#savegoal').onclick=()=>{S.goal=+$('#goal').value||15;save();inicio()}}
/* ---- Microfone / afinador ---- */
let micStream,micAnalyser,micRAF;
function autoCorrelate(buf,sr){let rms=0;for(const v of buf)rms+=v*v;rms=Math.sqrt(rms/buf.length);if(rms<.01)return -1;
let r1=0,r2=buf.length-1;while(r1<buf.length/2&&Math.abs(buf[r1])<.2)r1++;while(r2>buf.length/2&&Math.abs(buf[r2])<.2)r2--;buf=buf.slice(r1,r2);
const c=new Float32Array(buf.length);for(let lag=0;lag<buf.length;lag++){let s=0;for(let i=0;i<buf.length-lag;i++)s+=buf[i]*buf[i+lag];c[lag]=s}
let d=0;while(d<c.length-1&&c[d]>c[d+1])d++;let max=-1,lag=-1;for(let i=d;i<c.length;i++)if(c[i]>max){max=c[i];lag=i}
if(lag<=0)return -1;const y1=c[lag-1]||0,y2=c[lag],y3=c[lag+1]||0,shift=(y3-y1)/(2*(2*y2-y1-y3)||1);return sr/(lag+shift)}
async function startMic(cb){try{micStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false}});const a=audio(),src=a.createMediaStreamSource(micStream);micAnalyser=a.createAnalyser();micAnalyser.fftSize=4096;src.connect(micAnalyser);
const buf=new Float32Array(micAnalyser.fftSize);const loop=()=>{micAnalyser.getFloatTimeDomainData(buf);const f=autoCorrelate(buf,a.sampleRate);cb(f);micRAF=requestAnimationFrame(loop)};loop();return true}catch(e){return false}}
function stopMic(){if(micRAF)cancelAnimationFrame(micRAF);if(micStream)micStream.getTracks().forEach(t=>t.stop());micStream=null}
function afinador(){app.innerHTML=`<div class="card"><h2>🎯 Afinador</h2><p class="muted">Toque uma corda por vez, perto do microfone, sem distorção. O microfone só é usado com sua permissão e nada é gravado ou enviado.</p>
<div class="row"><label>Cordas <select id="ns"><option value="4">4 cordas (E A D G)</option><option value="5">5 cordas (B E A D G)</option></select></label>
<button class="primary" id="mic">🎤 Ativar microfone</button></div>
<div style="text-align:center"><div class="big" id="note">—</div><div id="hz" class="muted">aguardando…</div><div class="needle"><i id="needle"></i></div><div id="cents" class="purple">0 cents</div></div>
<h3>Referência sonora (sem microfone)</h3><div class="row" id="refs"></div><p class="muted" id="micmsg">No celular, o microfone exige página em HTTPS (ou app instalado de origem segura). No PC, localhost também funciona.</p></div>`;
$('#ns').value=S.strings;const drawRefs=()=>{$('#refs').innerHTML=strings().map(m=>`<button onclick="bass(${m})">🔊 ${name(m)} (${PT[name(m)]})</button>`).join('')};drawRefs();
$('#ns').onchange=e=>{S.strings=+e.target.value;save();drawRefs()};
$('#mic').onclick=async()=>{const ok=await startMic(f=>{if(f<25||f>500)return;const m=Math.round(69+12*Math.log2(f/440)),cents=Math.round(1200*Math.log2(f/freq(m)));
$('#note').textContent=name(m)+' • '+PT[name(m)];$('#hz').textContent=f.toFixed(1)+' Hz';$('#cents').textContent=(cents>0?'+':'')+cents+' cents '+(Math.abs(cents)<=5?'✅ afinado':cents<0?'⬆ aperte a tarraxa':'⬇ afrouxe a tarraxa');
$('#needle').style.left=`calc(${50+Math.max(-50,Math.min(50,cents))}% - 3px)`});
if(!ok)$('#micmsg').innerHTML='<span class="bad">Microfone indisponível ou permissão negada.</span> Use a referência sonora acima, ou abra via HTTPS/localhost.';else $('#micmsg').textContent='Ouvindo… toque uma corda.'}}
/* ---- Braço ---- */
function braco(){app.innerHTML=`<div class="card"><h2>🎸 Braço interativo</h2><div class="row">
<label>Tônica <select id="root">${NOTES.map(n=>`<option ${n==='A'?'selected':''}>${n}</option>`).join('')}</select></label>
<label>Escala <select id="scale"><option value="0,2,4,5,7,9,11">Maior</option><option value="0,2,3,5,7,8,10">Menor natural</option><option value="0,3,5,7,10" selected>Pentatônica menor</option><option value="0,4,7">Arpejo maior</option><option value="0,3,7">Arpejo menor</option><option value="">Nenhuma</option></select></label>
<label>Cordas <select id="ns"><option value="4">4</option><option value="5">5</option></select></label></div>
<p class="muted">Toque numa casa para ouvir. Roxo forte = tônica, roxo = nota da escala.</p><div class="fretwrap"><div class="fret" id="fret"></div></div></div>`;
$('#ns').value=S.strings;
const draw=()=>{const root=NOTES.indexOf($('#root').value),scale=$('#scale').value?$('#scale').value.split(',').map(Number):[];
const f=$('#fret');f.style.gridTemplateColumns='52px repeat(13,1fr)';let h='<div class="cell open">corda</div>'+Array.from({length:13},(_,i)=>`<div class="cell open">${i===0?'solta':i}</div>`).join('');
[...strings()].reverse().forEach(m=>{h+=`<div class="cell open"><b>${name(m)}</b></div>`;for(let fr=0;fr<13;fr++){const mm=m+fr,rel=((mm-root)%12+12)%12;
h+=`<div class="cell ${rel===0?'root':scale.includes(rel)?'scale':''}" onclick="bass(${mm})">${name(mm)}</div>`}});f.innerHTML=h};
['root','scale'].forEach(id=>$('#'+id).onchange=draw);$('#ns').onchange=e=>{S.strings=+e.target.value;save();draw()};draw()}
/* ---- Aprender ---- */
function aprender(){app.innerHTML='<h2>📚 Trilha de aprendizagem</h2>'+MODULES.map((m,i)=>`<div class="card lesson ${S.done[i]?'done':''}">
<h3>Módulo ${i+1} — ${m[0]} ${S.done[i]?'✅':''}</h3><p>${m[1]}</p><p class="muted"><b>Exercício guiado:</b> ${m[2]}</p>
<button onclick="bass(${28+i})">🔊 Ouvir referência</button> <button class="primary" onclick="complete(${i})">${S.done[i]?'Concluído':'Marcar como concluído (+20 XP)'}</button></div>`).join('')}
window.complete=i=>{if(!S.done[i]){S.done[i]=1;S.xp+=20;addMin(5);S.history.unshift(`Módulo ${i+1} concluído`)}save();aprender()};
/* ---- Praticar ---- */
let quiz;
function praticar(){newQuiz();app.innerHTML=`<div class="card"><h2>🏋️ Praticar notas</h2><p>Qual nota é esta posição? Ouça e responda.</p>
<div class="big" id="qpos"></div><p><button onclick="bass(quiz.midi)">🔊 Ouvir de novo</button></p><div class="row" id="opts"></div><p id="feed"></p>
<p class="muted">Pontuação da sessão e total salvos no progresso.</p></div>
<div class="card"><h3>Coordenação 1-2-3-4</h3><p>Alterne indicador e médio, casas 1 a 4, subindo as cordas.</p><button class="primary" id="coord">▶ Tocar exercício a 60 BPM</button></div>
<div class="card"><h3>Ritmo</h3><p>Use o metrônomo e toque só nos tempos 1 e 3, depois nas subdivisões.</p><button onclick="show('metronomo')">Abrir metrônomo</button></div>`;
drawQuiz();$('#coord').onclick=()=>{let i=0;const seq=[];strings().forEach(m=>[1,2,3,4].forEach(f=>seq.push(m+f)));
const iv=setInterval(()=>{if(i>=seq.length){clearInterval(iv);S.xp+=5;addMin(2);save();return}bass(seq[i++],0,.45,.4)},500);timers.push(iv)}}
function newQuiz(){const s=strings()[Math.floor(Math.random()*strings().length)],f=Math.floor(Math.random()*13);quiz={midi:s+f,string:name(s),fret:f}}
function drawQuiz(){$('#qpos').textContent=`Corda ${quiz.string}, casa ${quiz.fret}`;const correct=name(quiz.midi);let opts=new Set([correct]);while(opts.size<4)opts.add(NOTES[Math.floor(Math.random()*12)]);
$('#opts').innerHTML=[...opts].sort(()=>Math.random()-.5).map(n=>`<button onclick="answer('${n}')">${n} (${PT[n]})</button>`).join('');bass(quiz.midi)}
window.answer=n=>{S.total++;const ok=n===name(quiz.midi);if(ok){S.score++;S.xp+=2}$('#feed').innerHTML=ok?'<span class="ok">✅ Correto!</span>':`<span class="bad">❌ Era ${name(quiz.midi)} (${PT[name(quiz.midi)]}).</span>`;save();setTimeout(()=>{newQuiz();drawQuiz()},1100)};
/* ---- Metrônomo ---- */
function metronomo(){app.innerHTML=`<div class="card"><h2>⏱️ Metrônomo</h2><div class="big"><span id="bpmv">80</span> BPM</div>
<input type="range" id="bpm" min="40" max="200" value="80">
<div class="row"><label>Subdivisão <select id="sub"><option value="1">Semínimas (1)</option><option value="2">Colcheias (2)</option><option value="4">Semicolcheias (4)</option></select></label>
<label><input type="checkbox" id="accent" checked> Acento no tempo 1</label><label><input type="checkbox" id="countin" checked> Contagem de entrada (4)</label></div>
<p><button class="primary" id="play">▶ Iniciar</button> <span class="big" id="beat">•</span></p></div>`;
let iv=null;$('#bpm').oninput=e=>$('#bpmv').textContent=e.target.value;
$('#play').onclick=()=>{if(iv){clearInterval(iv);iv=null;$('#play').textContent='▶ Iniciar';return}
const bpm=+$('#bpm').value,sub=+$('#sub').value;let step=-($('#countin').checked?4*sub:0);$('#play').textContent='⏹ Parar';
const tick=()=>{const beat=Math.floor(step/sub);$('#beat').textContent=step<0?Math.abs(Math.floor(step/sub)):(beat%4)+1;click(0,$('#accent').checked&&step% (4*sub)===0);step++};tick();iv=setInterval(tick,60000/bpm/sub);timers.push(iv)}}
/* ---- Músicas ---- */
function musicas(){app.innerHTML='<h2>🎵 Músicas e grooves</h2><p class="muted">Biblioteca inicial só com exercícios originais e progressões de domínio comum — nada de tablatura comercial sem licença.</p>'+
SONGS.map((s,i)=>`<div class="card"><h3>${s.name}</h3><p class="muted">${s.style} • ${s.bpm} BPM</p>
<div class="row"><label>Velocidade <select id="sp${i}"><option value=".5">50%</option><option value=".75">75%</option><option value="1" selected>100%</option></select></label>
<label>Loop <select id="lp${i}"><option value="all">Tudo</option><option value="half">Primeira metade</option></select></label>
<button class="primary" onclick="playSong(${i})">▶ Tocar com tablatura</button><button onclick="clearTimers()">⏹ Parar</button></div>
<div id="steps${i}">${s.notes.map((n,j)=>`<span class="step" id="st${i}-${j}">${n?n[1]:'–'}</span>`).join('')}</div>
<div class="tab">${tabText(s)}</div></div>`).join('')}
function tabText(s){return [...strings()].reverse().map(m=>' '+name(m)+' |'+s.notes.map(n=>n&&Math.floor(n[0]/5)===Math.floor(m/5)?String(n[1]).padStart(2,'-'):'--').join('-')+'|').join('\n')}
window.playSong=i=>{clearTimers();const s=SONGS[i],sp=+$('#sp'+i).value,half=$('#lp'+i).value==='half',notes=half?s.notes.slice(0,8):s.notes;let j=0;
click(0,true);const iv=setInterval(()=>{document.querySelectorAll(`#steps${i} .step`).forEach(e=>e.classList.remove('on'));const el=$('#st'+i+'-'+j);if(el)el.classList.add('on');
const n=notes[j];if(n)bass(n[0],0,.5,.5);j=(j+1)%notes.length;if(j===0){S.xp+=3;addMin(1);save()}},60000/s.bpm/2/sp);timers.push(iv)};
/* ---- Professor ---- */
function professor(){const target=[28,33,38,43,31,36][Math.floor(Math.random()*6)];
app.innerHTML=`<div class="card"><h2>👂 Professor que escuta (base)</h2><p>Toque a nota pedida no seu baixo. O app compara pelo microfone.</p>
<div class="big">${name(target)} <small>(${PT[name(target)]})</small></div><p><button onclick="bass(${target})">🔊 Ouvir a nota</button>
<button class="primary" id="listen">🎤 Ouvir minha execução</button> <button onclick="professor()">Nova nota</button></p><p id="pfeed" class="muted">Estimativa: ruído, distorção e outros instrumentos podem atrapalhar. Não é avaliação absoluta.</p></div>`;
$('#listen').onclick=async()=>{let done=false;const ok=await startMic(f=>{if(done||f<25||f>500)return;const m=Math.round(69+12*Math.log2(f/440));
if(Math.abs(m-target)<=0||name(m)===name(target)){done=true;S.score++;S.total++;S.xp+=5;save();$('#pfeed').innerHTML='<span class="ok">✅ Correto! Nota detectada: '+name(m)+'</span>';stopMic()}
else{$('#pfeed').innerHTML='Ouvi <b>'+name(m)+'</b> — tente de novo, uma nota limpa por vez.'}});
if(!ok)$('#pfeed').innerHTML='<span class="bad">Microfone indisponível.</span> No celular exige HTTPS; no PC, localhost. Você ainda pode ouvir a referência e tocar junto.'}}
/* ---- Banda ---- */
function banda(){app.innerHTML=`<div class="card"><h2>🥁 Modo banda (base)</h2><p class="muted">Base sintetizada de bateria para você tocar o baixo junto. Escolha estilo, andamento e tonalidade.</p>
<div class="row"><label>Estilo <select id="style"><option>rock</option><option>blues</option><option>funk</option><option>reggae</option></select></label>
<label>Tonalidade <select id="key">${NOTES.map(n=>`<option ${n==='A'?'selected':''}>${n}</option>`).join('')}</select></label>
<label>BPM <input id="bbpm" type="number" value="96" min="50" max="180" style="width:80px"></label>
<label><input type="checkbox" id="guide" checked> Guia de tônica</label></div>
<p><button class="primary" id="bplay">▶ Tocar base</button> <button onclick="clearTimers()">⏹ Parar</button></p></div>`;
$('#bplay').onclick=()=>{clearTimers();const style=$('#style').value,bpm=+$('#bbpm').value,root=28+((NOTES.indexOf($('#key').value)-4+12)%12);let step=0;click(0,true);
const iv=setInterval(()=>{const s=step%16;if(style==='rock'){if(s%8===0||s===10)drum('kick');if(s===4||s===12)drum('snare');if(s%2===0)drum('hat')}
if(style==='blues'){if(s===0||s===8)drum('kick');if(s===4||s===12)drum('snare');if(s%4===0)drum('hat')}
if(style==='funk'){if([0,7,10].includes(s))drum('kick');if(s===4||s===12)drum('snare');drum('hat')}
if(style==='reggae'){if(s===8)drum('kick');if(s===8)drum('snare');if(s%4===2)drum('hat')}
if($('#guide').checked&&(s===0||s===8))bass(root,0,.6,.28);step++},60000/bpm/4);timers.push(iv);addMin(2)}};
/* ---- Progresso ---- */
function progresso(){const acc=S.total?Math.round(S.score/S.total*100):0;
app.innerHTML=`<div class="card"><h2>📈 Meu progresso</h2><div class="grid">
<div class="card"><div class="big">${S.xp}</div>XP total</div><div class="card"><div class="big">${acc}%</div>Precisão (${S.score}/${S.total})</div>
<div class="card"><div class="big">${S.minutes}</div>Minutos estudados</div><div class="card"><div class="big">${S.streak}</div>Dias de sequência</div></div>
<h3>Histórico</h3><p class="muted">${S.history.slice(0,10).join('<br>')||'Conclua um módulo para começar o histórico.'}</p>
<button onclick="if(confirm('Apagar todo o progresso deste aparelho?')){localStorage.removeItem('bassmaster');location.reload()}">Apagar progresso</button></div>`}
window.show=show;window.bass=bass;window.clearTimers=clearTimers;
show(S.last&&TABS.some(t=>t[0]===S.last)?S.last:'inicio');
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
