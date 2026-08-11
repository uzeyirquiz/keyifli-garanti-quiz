const $=s=>document.querySelector(s);
const KEY="kg_quiz_demo_v1";
let state={name:"",store:"",items:[],answers:[],i:0,start:0};
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
function renderStart(){
$("#app").innerHTML=`<section class="hero"><div style="font-size:52px">🏆</div><h1>Keyifli Garanti<br>Eğitim Challenge</h1><p>Eğitim sonunda 10 soruyu cevapla. En yüksek doğru sayısı, eşitlikte en kısa süre kazanır.</p></section>
<div class="card"><div class="field"><label>Ad Soyad</label><input id="name" autocomplete="name" placeholder="Ad Soyad"></div>
<div class="field"><label>Mağaza</label><input id="store" placeholder="Mağaza adı"></div>
<button class="btn" id="start">TESTE BAŞLA</button><p class="small">Her personel testi yalnızca 1 kez çözebilir.</p></div>`;
$("#start").onclick=()=>{
 const name=$("#name").value.trim(),store=$("#store").value.trim();
 if(!name||!store)return alert("Lütfen ad soyad ve mağaza bilgilerini gir.");
 state={name,store,items:shuffle(QUESTIONS).slice(0,10),answers:Array(10).fill(null),i:0,start:Date.now()};
 renderQ();
}}
function renderQ(){
const q=state.items[state.i];
const elapsed=Math.floor((Date.now()-state.start)/1000);
$("#app").innerHTML=`<div class="progress"><span>Soru ${state.i+1} / 10</span><span class="timer" id="timer">${fmt(elapsed)}</span></div>
<div class="card"><div class="question">${esc(q.q)}</div><div id="opts"></div><button class="btn" id="next" disabled>${state.i===9?"TESTİ BİTİR":"SONRAKİ SORU"}</button></div>`;
q.o.forEach((x,k)=>{const b=document.createElement("button");b.className="option";b.innerHTML=`<b>${String.fromCharCode(65+k)})</b> ${esc(x)}`;b.onclick=()=>{state.answers[state.i]=k;document.querySelectorAll(".option").forEach(z=>z.classList.remove("selected"));b.classList.add("selected");$("#next").disabled=false};$("#opts").appendChild(b)});
const iv=setInterval(()=>{if(!$("#timer"))return clearInterval(iv);$("#timer").textContent=fmt(Math.floor((Date.now()-state.start)/1000))},250);
$("#next").onclick=()=>{if(state.i<9){state.i++;renderQ()}else finish()};
}
function finish(){
const seconds=Math.floor((Date.now()-state.start)/1000);
const correct=state.items.reduce((n,q,i)=>n+(state.answers[i]===q.a?1:0),0);
const result={name:state.name,store:state.store,correct,seconds,at:new Date().toISOString()};
const previous=JSON.parse(localStorage.getItem(KEY)||"[]");
previous.push(result);localStorage.setItem(KEY,JSON.stringify(previous));
previous.sort((a,b)=>b.correct-a.correct||a.seconds-b.seconds);
const rank=previous.findIndex(x=>x===result)+1;
$("#app").innerHTML=`<section class="result"><div style="font-size:58px">🎉</div><h1>Test Tamamlandı!</h1><div class="score">${correct}/10</div><p><b>${esc(state.name)}</b> • ${esc(state.store)}</p><p class="muted">Süre: ${fmt(seconds)}</p><div class="card rank"><h3>Bu cihazdaki demo sıralaması</h3><table><thead><tr><th>#</th><th>Personel</th><th>Doğru</th><th>Süre</th></tr></thead><tbody>${previous.slice(0,10).map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x.name)}</td><td>${x.correct}/10</td><td>${fmt(x.seconds)}</td></tr>`).join("")}</tbody></table></div><p class="small">Not: Şu an demo sürümündesiniz. Gerçek ortak leaderboard için ücretsiz Google Sheets bağlantısını bir sonraki adımda ekleyeceğiz.</p></section>`;
}
function fmt(s){return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}
function esc(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
renderStart();