const $=id=>document.getElementById(id);function go(n){document.querySelectorAll('.page').forEach(x=>x.classList.remove('active'));$('p'+n).classList.add('active');scrollTo(0,0)}
$('unlock').onclick=()=>{if($('pw').value==='2007'){ $('err').textContent='Correct! Your surprise is waiting 💗';setTimeout(()=>go(2),500)}else $('err').textContent='Try again 🎀'};$('pw').onkeydown=e=>{if(e.key==='Enter')$('unlock').click()};
$('yes').onclick=()=>go(3);function dodge(){let b=$('no');b.style.transform=`translate(${Math.random()*180-90}px,${Math.random()*100-50}px)`}$('no').onpointerenter=dodge;$('no').onclick=dodge;
let count=0;document.querySelectorAll('.balloons button').forEach(b=>b.onclick=()=>{if(b.classList.contains('popped'))return;b.classList.add('popped');$('words').textContent+=($('words').textContent?' ':'')+b.dataset.word;if(++count===4)$('nextCake').hidden=false});$('nextCake').onclick=()=>go(4);
$('blow').onclick=()=>{$('flame').hidden=true;$('cakeText').textContent='Your wish is on its way! ✨';$('blow').hidden=true;$('cut').hidden=false};$('cut').onclick=()=>{$('cakeText').textContent='Cake cut and ready! 🍰';$('cut').hidden=true;$('feed').hidden=false};$('feed').onclick=()=>{$('cakeText').textContent='A sweet birthday bite just for you! 💗';$('feed').hidden=true;$('nextRose').hidden=false};$('nextRose').onclick=()=>go(5);
const lines=['You make ordinary days brighter.','Your smile makes everything better.','Thank you for being you.','Every memory with you is precious.','You deserve all the happiness.','I am lucky to call you my friend.'];$('roses').onclick=()=>{if($('roseNotes').children.length)return;lines.forEach(t=>{let d=document.createElement('div');d.className='note';d.textContent='🌹 '+t;$('roseNotes').append(d)});$('nextPhotos').hidden=false};$('nextPhotos').onclick=()=>go(6);
$('nextLetter').onclick=()=>go(7);$('nextGift').onclick=()=>go(8);$('gift').onclick=()=>{$('gift').hidden=true;$('final').hidden=false;$('again').hidden=false};$('again').onclick=()=>location.reload();

// Happy Birthday tune, generated in the browser (no audio file needed)
const N={G:392,A:440,B:494,C:523,D:587,E:659,F:698,H:784};
const TUNE="G.75 G.25 A1 G1 C1 B2 G.75 G.25 A1 G1 D1 C2 G.75 G.25 H1 E1 C1 B1 A2 F.75 F.25 E1 C1 D1 C2".split(' ');
let ctx,timer,playing=false;
function playTune(){let t=ctx.currentTime+.05;TUNE.forEach(x=>{const d=parseFloat(x.slice(1))*.5,o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.value=N[x[0]];g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.2,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+d);t+=d});timer=setTimeout(playTune,(t-ctx.currentTime+1)*1000)}
function music(on){if(on===playing)return;playing=on;if(on){ctx=new (window.AudioContext||window.webkitAudioContext)();playTune()}else{clearTimeout(timer);ctx.close()}$('musicBtn').textContent=on?'♫ Pause music':'♫ Play music'}
$('musicBtn').onclick=()=>music(!playing);
$('unlock').addEventListener('click',()=>{if($('pw').value==='2007')music(true)});
