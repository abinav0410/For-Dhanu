const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const el=(t,p,txt='',cls='')=>{const e=document.createElement(t);e.textContent=txt;e.className=cls;p.append(e);return e};
const pick=a=>a[Math.random()*a.length|0];

function burst(x=innerWidth/2,y=innerHeight/2,n=30,set=['❤️','💗','🌸','✨']){if(still)return;
 for(let i=0;i<n;i++){const e=el('span',document.body,pick(set),'p');
 e.style.cssText=`left:${x}px;top:${y}px;font-size:${12+Math.random()*24}px;--x:${(Math.random()-.5)*innerWidth}px;--y:${(Math.random()-.6)*innerHeight}px;--t:${1+Math.random()*2}s`;
 setTimeout(()=>e.remove(),3000)}}
const confetti=()=>burst(innerWidth/2,innerHeight/2,80,['🎉','🎊','💖','✨','🌸']);
function modal(text,src){const b=$('#box');b.textContent='';if(src)el('img',b).src=src;el('p',b,text);$('#modal').hidden=false;$('#close').focus()}
$('#close').onclick=()=>$('#modal').hidden=true;
addEventListener('keydown',e=>{if(e.key==='Escape')$('#modal').hidden=true});

const caps=['My favourite notification in human form.','Pretty girl, beautiful heart, endless drama. My perfect combination.','That smile should honestly be illegal.','Traditional Dhanu deserves a separate fan club.','My favourite face on my favourite days.','How can someone be this cute without even trying?','Even your random selfies are masterpieces.','Traditional Dhanu, part two. The fan club is growing.','My gallery clearly has a favourite person.','Yes, I could look at this one for a while.','Caught mid-giggle. My favourite kind.','That little smile again. Unfair.','Earrings: lovely. Girl wearing them: lovelier.','Messy hair, still my pretty girl.'];
caps.forEach((c,i)=>{const f=el('figure',$('#gallery'),'','pol'),img=el('img',f);img.src=`photos/p${i+1}.jpg`;img.alt='Photo of Dhanu';img.loading='lazy';el('figcaption',f,c);f.tabIndex=0;f.onclick=()=>modal(c,img.src);f.onkeydown=e=>{if(e.key==='Enter')f.onclick()}});

`You make ordinary moments feel special.
Your smile can change my entire mood.
You make me feel loved in your own beautiful way.
Even your silly conversations mean so much to me.
I love how comfortable I can be around you.
Your little efforts never go unnoticed.
You are beautiful even when you don’t believe it.
You make me want to become a better person.
Your happiness genuinely matters to me.
I love your playful, cute and dramatic side.
You don’t have to be perfect to be loved by me.
Being yourself is more than enough.
Why only 12 reasons? Because if I wrote everything, this website would never end.`.split('\n').forEach((r,i)=>{
 const b=el('button',$('#reasons'),'',i==12?'wide':''),label=i==12?'One more…':'Reason '+(i+1);
 const front=()=>{b.textContent='';el('span',b,'♥');b.append(label)};front();
 b.onclick=()=>{b.classList.toggle('on')?b.textContent=r:front()}});

`My dear Dhanu,
I don’t know if I tell you this enough, but you really are an amazing girlfriend.
Sometimes you might wonder whether you’re doing enough, whether you’re a good girlfriend, or whether your little efforts even matter to me.
They do, pappaa. More than you realize.
You don’t have to be perfect. You don’t have to be happy every single day. You don’t have to hide your emotions or pretend everything is okay.
I love the real you.
The smiling you, the sleepy you, the overthinking you, the talkative you, the silent you, and even the little angry version of you.
And if there are times when I fail to express my love properly, please don’t mistake that for a lack of love.
I may not always find the perfect words, but I want you to know that your presence in my life means so much to me.
I’m proud of you, not just because you’re my girlfriend, but because of the person you are.
I hope you learn to see yourself with the same kindness and love that I see in you.
You’re not just a great girlfriend, Dhanu. You’re a wonderful person who deserves happiness, respect, care and all the beautiful things life has to offer.
Never forget that.
With lots and lots of love,
Your Abi ❤️`.split('\n').forEach(t=>el('p',$('#letter'),t));

[['Cuteness','1000/100'],['Beautiful smile','Unlimited'],['Traditional outfit slaying','100/100'],['Drama department','Distinction'],['Stealing my attention','Expert level'],['Making Abi smile','Natural talent'],['Girlfriend rating','Beyond the grading system']].forEach(([a,b])=>{const d=el('div',$('#report'));el('dt',d,a);el('dd',d,b)});
$('#certbtn').onclick=()=>{$('#cert').hidden=false;confetti();$('#cert').scrollIntoView({block:'center'})};

[['sad','You don’t have to smile all the time, pappaa. It’s okay to have difficult days. I’m here to listen whenever you need me.'],['you miss me','Sending you one extra-long virtual hug until I can give you a real one.'],['you’re angry with me','Okay, okay, your idiot boyfriend is reporting for duty. Tell me what’s wrong. I want to understand you.'],['you feel insecure','You don’t need to compare yourself with anyone. Your beauty and your worth are entirely your own.'],['you’re overthinking','You don’t have to figure everything out right now. We can talk about whatever is bothering you.'],['you’re happy','Keep smiling, pretty girl. Your happiness deserves to be celebrated.']].forEach(([k,m],i)=>{
 const t='Open when '+(i?k:'you’re sad');el('button',$('#when'),'💌 '+t).onclick=()=>modal(m)});

const hugs=['One hug delivered successfully.','Extra tight hug unlocked.','Unlimited hugs available. No subscription required.','Warning: Excessive cuteness detected.','Squeeeeze. Stay here a second, pappaa.','This one comes with a forehead pat.','Abi-approved hug, freshly packed.'];
let n=0;$('#hug').onclick=()=>{const b=$('#bear');b.classList.remove('hug');void b.offsetWidth;b.classList.add('hug');setTimeout(()=>b.classList.remove('hug'),1600);$('#count').textContent=++n;$('#hugmsg').textContent=n<5?hugs[n-1]:pick(hugs);burst(innerWidth/2,innerHeight/2,12)};

['Dhanu','Dhanuuu','His pretty pappaa','All of the above'].forEach(o=>el('button',$('#quiz'),o).onclick=()=>{$('#answer').textContent='Correct! Wow, what a difficult examination. Your prize is unlimited virtual hugs.';confetti()});
['🌅 Watching sunsets together','🧳 Going on spontaneous trips','🎤 Singing songs for you','🤪 Taking silly photographs','🏆 Celebrating each other’s achievements','🤝 Supporting each other through difficult days','📸 Making more beautiful memories together'].forEach(w=>el('li',$('#wishes'),w));
['If you ever forget how special you are…','Come back to this little corner of the internet.','Because somewhere in this world, there’s an idiot named Abi who thinks your smile is one of the most beautiful things ever.','Thank you for being you.','Thank you for being my Dhanu.','I love you, pappaa. ❤️'].forEach(t=>el('p',$('#lines'),t));

const love=['Your smile is my favourite notification.','Reminder: you are enough today too.','Somebody named Abi is a fan. A big one.','Pretty pappaa detected.','Be as gentle with yourself as I’d be with you.','Drama allowed. Affection guaranteed.','I’m proud of you.'];
$('#love').onclick=()=>modal(pick(love));
document.querySelectorAll('.note').forEach(b=>{b.setAttribute('aria-label','Hidden note');b.onclick=()=>modal(b.dataset.note)});
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>$(b.dataset.go).scrollIntoView());
$('#last').onclick=()=>{modal('YOU ARE LOVED.\nYOU ARE APPRECIATED.\nYOU ARE ENOUGH.\n\nForever cheering for you,\nAbi.');$('#box').style.whiteSpace='pre-line';el('div',$('#box'),'♥','heartbig');burst(innerWidth/2,innerHeight/2,140,['❤️','💖','💗','💕'])};
$('#close').addEventListener('click',()=>$('#box').style.whiteSpace='');

// Original music-box loop made in the browser, so no audio file is needed
let ac,gain,timer,step=0,muted=false;
const chords=[[60,64,67,72],[57,60,64,69],[53,57,60,65],[55,59,62,67]];
function tone(){const c=chords[(step/8|0)%4],m=c[[0,1,2,3,2,1,2,1][step%8]]+12,o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;
 o.type='sine';o.frequency.value=440*2**((m-69)/12);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+1.6);o.connect(g).connect(gain);o.start(t);o.stop(t+1.7);step++}
function play(){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;if(!ac){ac=new A();gain=ac.createGain();gain.connect(ac.destination)}ac.resume();clearInterval(timer);timer=setInterval(tone,420);$('#play').textContent='⏸'}
function pause(){clearInterval(timer);timer=0;$('#play').textContent='▶'}
$('#play').onclick=()=>timer?pause():play();
$('#mute').onclick=()=>{muted=!muted;if(gain)gain.gain.value=muted?0:1;$('#mute').textContent=muted?'🔇':'🔊'};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer)pause()});

let typing;
function typewrite(){const t='Heyyy Dhanuuu! ❤️\n\nYes, you. The beautiful girl staring at this screen right now.\n\nBefore you scroll any further, give me that cute little smile of yours.\n\nBecause this entire website exists for one reason — to remind you how special you are to me.',a=[...t],o=$('#type');let i=0;clearInterval(typing);if(still){o.textContent=t;return}
 o.textContent='';typing=setInterval(()=>{o.textContent+=a[i++];if(i>=a.length)clearInterval(typing)},35)}

$('#open').onclick=e=>{e.target.disabled=true;play();$('#env').classList.add('opened');burst(innerWidth/2,innerHeight/2,40);
 setTimeout(()=>{$('#intro').classList.add('gone');document.body.classList.remove('locked');$('#music').hidden=false;typewrite()},still?0:2200)};
$('#replay').onclick=()=>{scrollTo(0,0);$('#intro').classList.remove('gone');$('#env').classList.remove('opened');$('#open').disabled=false;document.body.classList.add('locked');$('#cert').hidden=true;$('#answer').textContent=$('#hugmsg').textContent='';$('#count').textContent=n=0;pause();step=0;
 document.querySelectorAll('.show').forEach(x=>{x.classList.remove('show');io.observe(x)});document.querySelectorAll('#reasons .on').forEach(x=>x.click())};

// reveal letter and final lines one by one; bloom flowers
const io=new IntersectionObserver(es=>{let d=0;es.forEach(x=>{if(!x.isIntersecting)return;io.unobserve(x.target);
 if(x.target.matches('.flowers'))x.target.classList.add('bloom');else setTimeout(()=>x.target.classList.add('show'),d++*700)})},{threshold:.4});
document.querySelectorAll('#letter p,#lines p,.flowers').forEach(x=>io.observe(x));

if(!still){for(let i=0;i<14;i++){const e=el('span',document.body,pick(['♥','🌸','🦋','✨']),'amb');e.style.cssText=`left:${Math.random()*94}%;animation-delay:-${Math.random()*16}s;color:#d9879c`}
 if(matchMedia('(pointer:fine)').matches){let last=0;addEventListener('pointermove',e=>{if(Date.now()-last>110){last=Date.now();burst(e.clientX,e.clientY,1,['♥'])}})}}

// fireworks, only while on screen
const cv=$('#fw'),cx=cv.getContext('2d');let parts=[],on=false,f=0;
function draw(){if(!on)return;if(cv.width!==cv.clientWidth){cv.width=cv.clientWidth;cv.height=cv.clientHeight}
 cx.clearRect(0,0,cv.width,cv.height);cx.fillStyle='#fff';for(let i=0;i<50;i++){cx.globalAlpha=.3+.5*Math.abs(Math.sin(f/40+i));cx.fillRect(i*137%cv.width,i*89%cv.height,2,2)}
 if(f++%45===0){const x=Math.random()*cv.width,y=Math.random()*cv.height*.6,h=Math.random()*360;for(let i=0;i<40;i++){const a=i/40*6.283,s=1+Math.random()*2;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,h,l:1})}}
 parts=parts.filter(p=>p.l>0);parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.02;p.l-=.014;cx.globalAlpha=Math.max(p.l,0);cx.fillStyle=`hsl(${p.h} 90% 72%)`;cx.fillRect(p.x,p.y,3,3)});requestAnimationFrame(draw)}
if(!still)new IntersectionObserver(([x])=>{const was=on;on=x.isIntersecting;if(on&&!was)draw()}).observe($('#ny'));

const hide=()=>$('#loader').classList.add('gone');addEventListener('load',hide);setTimeout(hide,4000);
