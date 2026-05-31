const CONFIG={password:'240506',partnerName:'Reaa',galleryPhotos:[{src:'assets/images/photo1.jpg',caption:'Moment terindeh 💕'},{src:'assets/images/photo2.jpg',caption:'Bersama selalu 🌸'},{src:'assets/images/photo3.jpg',caption:'Tawa bahagia ✨'},{src:'assets/images/photo4.jpg',caption:'Cinta kita 💖'}]};

const canvas=document.getElementById('starCanvas'),ctx=canvas.getContext('2d');let stars=[];
function initCanvas(){canvas.width=innerWidth;canvas.height=innerHeight;stars=[];const n=Math.floor(canvas.width*canvas.height/7000);for(let i=0;i<n;i++)stars.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*1.8+.3,o:Math.random()*.8+.2,speed:Math.random()*.015+.003,offset:Math.random()*Math.PI*2,drift:(Math.random()-.5)*.08})}
function drawStars(){ctx.clearRect(0,0,canvas.width,canvas.height);const t=Date.now()*.001;stars.forEach(s=>{const op=s.o*(.5+.5*Math.sin(t*s.speed*60+s.offset));s.x+=s.drift*.3;if(s.x>canvas.width+5)s.x=-5;if(s.x<-5)s.x=canvas.width+5;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(200,225,255,${op})`;ctx.fill();if(s.r>1.5){ctx.beginPath();ctx.arc(s.x,s.y,s.r*3,0,Math.PI*2);ctx.fillStyle=`rgba(200,225,255,${op*.08})`;ctx.fill()}});requestAnimationFrame(drawStars)}
initCanvas();drawStars();addEventListener('resize',initCanvas);

(function(){const c=document.getElementById('floatingHearts'),h=['💙','💕','💖','💗','✨','🌟','🩵'];setInterval(()=>{const el=document.createElement('span');el.className='floating-heart';el.textContent=h[Math.floor(Math.random()*h.length)];el.style.left=Math.random()*100+'%';el.style.fontSize=(Math.random()*16+12)+'px';const dur=(Math.random()*5+7)+'s';el.style.setProperty('--dur',dur);el.style.animationDuration=dur;el.style.animationDelay=Math.random()*2+'s';el.style.setProperty('--sw1',(Math.random()*30-15)+'px');el.style.setProperty('--sw2',(Math.random()*30-15)+'px');c.appendChild(el);setTimeout(()=>{if(el.parentNode)el.remove()},15000)},1000)})();

(function(){const eyes=document.querySelectorAll('.stitch-eye-l,.stitch-eye-r');function blink(){eyes.forEach(e=>{e.style.transition='transform .08s ease-in';e.style.transform='scaleY(.08)';setTimeout(()=>{e.style.transition='transform .12s ease-out';e.style.transform='scaleY(1)'},100)})}(function loop(){setTimeout(()=>{blink();if(Math.random()>.5)setTimeout(blink,280);loop()},1800+Math.random()*3500)})()})();

let isTyping=false;
document.addEventListener('mousemove',e=>{if(isTyping)return;const mx=(e.clientX/innerWidth-.5)*2,my=(e.clientY/innerHeight-.5)*2;document.querySelectorAll('.stitch-pupil').forEach(p=>{if(!p.dataset.bx){p.dataset.bx=p.getAttribute('cx');p.dataset.by=p.getAttribute('cy')}p.setAttribute('cx',parseFloat(p.dataset.bx)+mx*4);p.setAttribute('cy',parseFloat(p.dataset.by)+my*3)});const ch=document.querySelector('.page.active .stitch-character');if(ch){ch.style.transform=`translate(${mx*8}px,${my*5}px)`;ch.style.transition='transform .25s ease-out'}});

document.querySelectorAll('.stitch-character').forEach(ch=>{ch.addEventListener('click',e=>{const w=ch.querySelector('.stitch-whole');if(w){w.style.transition='transform .12s ease-in';w.style.transform='scale(1.2,.85)';setTimeout(()=>{w.style.transition='transform .4s cubic-bezier(.34,1.56,.64,1)';w.style.transform='scale(1)'},120);setTimeout(()=>{w.style.transition=''},600)}const ht=document.createElement('span');ht.className='heart-particle';ht.textContent=['💙','💕','💖'][Math.floor(Math.random()*3)];ht.style.left=e.clientX+'px';ht.style.top=e.clientY+'px';ht.style.setProperty('--tx',(Math.random()*50-25)+'px');ht.style.setProperty('--ty',-(50+Math.random()*50)+'px');ht.style.fontSize='20px';document.body.appendChild(ht);setTimeout(()=>ht.remove(),1300);ch.querySelectorAll('.stitch-blush').forEach(b=>{b.style.transition='opacity .15s ease';b.style.opacity='.9';setTimeout(()=>{b.style.opacity='';b.style.transition=''},700)})})});

let curPage='pageOpening';
function navigateTo(id){const cur=document.getElementById(curPage),tgt=document.getElementById(id);if(!cur||!tgt)return;cur.classList.add('exit');cur.classList.remove('active');setTimeout(()=>{cur.classList.remove('exit');tgt.classList.add('active');curPage=id;if(id==='pageLetter'){tgt.scrollTop=0;initScrollAnim()}},600)}

function burstHP(x,y,n=14){const em=['💙','💕','💖','✨','💗'];for(let i=0;i<n;i++){const p=document.createElement('span');p.className='heart-particle';p.textContent=em[Math.floor(Math.random()*em.length)];const a=Math.PI*2*i/n,d=70+Math.random()*90;p.style.left=x+'px';p.style.top=y+'px';p.style.setProperty('--tx',Math.cos(a)*d+'px');p.style.setProperty('--ty',(Math.sin(a)*d-50)+'px');p.style.fontSize=(Math.random()*12+14)+'px';document.body.appendChild(p);setTimeout(()=>p.remove(),1300)}}

// OPENING
document.getElementById('btnOpening').addEventListener('click',function(){const r=this.getBoundingClientRect();burstHP(r.left+r.width/2,r.top+r.height/2,18);setTimeout(()=>navigateTo('pagePassword'),650)});

// PASSWORD
const pwI=document.getElementById('passwordInput'),pwB=document.getElementById('btnPassword'),pwE=document.getElementById('passwordError');
pwI.addEventListener('focus',()=>{isTyping=true});
pwI.addEventListener('blur',()=>{isTyping=false});
document.getElementById('pagePassword').addEventListener('click',e=>{if(e.target.closest('.glass-card')&&!e.target.closest('button'))pwI.focus()});
function checkPW(){if(pwI.value.trim().toUpperCase()===CONFIG.password){pwE.classList.add('hidden');pwB.style.boxShadow='0 0 50px rgba(123,203,255,.7)';pwB.textContent='Benar Sayang! 💙';pwB.style.transform='scale(1.1)';pwB.style.pointerEvents='none';pwI.disabled=true;const r=pwB.getBoundingClientRect();burstHP(r.left+r.width/2,r.top+r.height/2,20);setTimeout(()=>{navigateTo('pageWelcome');setTimeout(startWelcome,700)},1000)}else{pwE.classList.remove('hidden');pwE.classList.remove('shake');void pwE.offsetWidth;pwE.classList.add('shake');pwI.value='';pwI.focus();setTimeout(()=>pwE.classList.add('hidden'),2800)}}
pwB.addEventListener('click',checkPW);
pwI.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key==='Go'||e.key==='Done'){e.preventDefault();checkPW()}});

// WELCOME
const wT=document.getElementById('welcomeTitle'),wS1=document.getElementById('welcomeSub1'),wS2=document.getElementById('welcomeSub2'),wB=document.getElementById('btnWelcome');
function typeText(el,txt,spd=55){return new Promise(res=>{let i=0;el.textContent='';el.classList.remove('hidden');const t=setInterval(()=>{el.textContent+=txt[i];i++;if(i>=txt.length){clearInterval(t);res()}},spd)})}
async function startWelcome(){if(!wT)return;await typeText(wT,'Selamat Datang Cantikku 💖',65);await new Promise(r=>setTimeout(r,350));wS1.textContent='Terima kasih sudah meluangkan waktumu untuk membuka pesan ini.';wS1.classList.remove('hidden');wS1.style.cssText='opacity:0;transform:translateY(15px);transition:all .8s cubic-bezier(.16,1,.3,1)';requestAnimationFrame(()=>requestAnimationFrame(()=>{wS1.style.opacity='1';wS1.style.transform='translateY(0)'}));await new Promise(r=>setTimeout(r,500));wS2.textContent='Aku harap setelah membaca semuanya nanti, kamu bisa merasakan betapa berharganya dirimu di hidupku.';wS2.classList.remove('hidden');wS2.style.cssText='opacity:0;transform:translateY(15px);transition:all .8s cubic-bezier(.16,1,.3,1)';requestAnimationFrame(()=>requestAnimationFrame(()=>{wS2.style.opacity='1';wS2.style.transform='translateY(0)'}));await new Promise(r=>setTimeout(r,500));wB.classList.remove('hidden');wB.style.cssText='opacity:0;transform:translateY(20px) scale(.9);transition:all .7s cubic-bezier(.34,1.56,.64,1)';requestAnimationFrame(()=>requestAnimationFrame(()=>{wB.style.opacity='1';wB.style.transform='translateY(0) scale(1)'}))}
wB.addEventListener('click',()=>navigateTo('pageEnvelope'));

// ============================================
// AMPLOP + SURAT JATUH-BERDIRI-BUKA
// ============================================
const env=document.getElementById('envelope');
const envWrap=document.querySelector('.env-wrap');
const envHint=document.querySelector('.env-hint');
const letterCard=document.getElementById('letterCard');
const lcCard=document.getElementById('lcCard');

let envOpened=false;
let cardStanding=false;
let cardOpened=false;

// Step 1: Klik amplop → buka flap
function openEnv(){
    if(envOpened) return;
    envOpened=true;
    env.classList.add('opened');

    // Step 2: Setelah flap buka, surat jatuh!
    setTimeout(()=>{
        // Sembunyikan amplop & hint
        envWrap.classList.add('shrink');
        envHint.classList.add('shrink');

        // Tampilkan kartu surat
        letterCard.classList.add('visible');
        lcCard.classList.add('falling');
    }, 1200);

    // Step 3: Setelah jatuh, surat berdiri
    setTimeout(()=>{
        lcCard.classList.remove('falling');
        lcCard.classList.add('standing');
        cardStanding=true;
    }, 2800);
}

env.addEventListener('click', openEnv);
env.addEventListener('keydown', e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();openEnv()}
});

// Step 4: Klik kartu surat → buka cover
lcCard.addEventListener('click', ()=>{
    if(!cardStanding || cardOpened) return;
    cardOpened=true;
    lcCard.classList.remove('standing');
    lcCard.classList.add('opened');

    // Burst hearts
    const r=lcCard.getBoundingClientRect();
    burstHP(r.left+r.width/2, r.top+r.height/2, 20);

    // Step 5: Navigate ke halaman surat
    setTimeout(()=>{
        navigateTo('pageLetter');
    }, 1800);
});

// SCROLL
function initScrollAnim(){document.querySelectorAll('.scroll-reveal').forEach(el=>{new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('revealed')})},{threshold:.1,rootMargin:'0px 0px -40px 0px'}).observe(el)});document.querySelectorAll('.letter-paragraph').forEach((p,i)=>{p.style.transitionDelay=`${i*.07}s`;new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:.2}).observe(p)});document.querySelectorAll('.reason-card').forEach(c=>{new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:.15}).observe(c)})}

// LIGHTBOX
const lb=document.getElementById('lightbox'),lbImg=document.getElementById('lightboxImg');let curLB=0;
function openLB(i){curLB=i;lbImg.src=CONFIG.galleryPhotos[i].src;lbImg.alt=CONFIG.galleryPhotos[i].caption;lb.classList.remove('hidden');requestAnimationFrame(()=>requestAnimationFrame(()=>lb.classList.add('show')))}
function closeLB(){lb.classList.remove('show');setTimeout(()=>lb.classList.add('hidden'),500)}
function navLB(d){curLB=(curLB+d+CONFIG.galleryPhotos.length)%CONFIG.galleryPhotos.length;lbImg.style.opacity='0';lbImg.style.transform='scale(.9)';setTimeout(()=>{lbImg.src=CONFIG.galleryPhotos[curLB].src;lbImg.alt=CONFIG.galleryPhotos[curLB].caption;lbImg.style.opacity='1';lbImg.style.transform='scale(1)'},250)}
document.querySelectorAll('.polaroid').forEach(p=>p.addEventListener('click',()=>openLB(parseInt(p.dataset.index))));
document.getElementById('lightboxClose').addEventListener('click',closeLB);
document.getElementById('lightboxNext').addEventListener('click',()=>navLB(1));
document.getElementById('lightboxPrev').addEventListener('click',()=>navLB(-1));
lb.addEventListener('click',e=>{if(e.target===lb)closeLB()});
document.addEventListener('keydown',e=>{if(!lb.classList.contains('show'))return;if(e.key==='Escape')closeLB();if(e.key==='ArrowRight')navLB(1);if(e.key==='ArrowLeft')navLB(-1)});

// ENDING
const btnHug=document.getElementById('btnHug'),popup=document.getElementById('popupRomantic');
btnHug.addEventListener('click',()=>{btnHug.style.transform='scale(.9)';setTimeout(()=>btnHug.style.transform='',150);makeConfetti(70);setTimeout(()=>{popup.classList.remove('hidden');requestAnimationFrame(()=>requestAnimationFrame(()=>popup.classList.add('show')))},400)});
document.getElementById('btnClosePopup').addEventListener('click',()=>{popup.classList.remove('show');setTimeout(()=>popup.classList.add('hidden'),600);makeConfetti(35)});
popup.addEventListener('click',e=>{if(e.target===popup){popup.classList.remove('show');setTimeout(()=>popup.classList.add('hidden'),600)}});

function makeConfetti(n=50){const c=document.getElementById('heartConfetti'),hs=['💙','💕','💖','💗','❤️','🩷','🩵','✨','💝'];for(let i=0;i<n;i++){const h=document.createElement('span');h.className='confetti-heart';h.textContent=hs[Math.floor(Math.random()*hs.length)];const dur=Math.random()*2.5+2,delay=Math.random()*1.8;h.style.left=Math.random()*100+'%';h.style.fontSize=(Math.random()*20+12)+'px';h.style.setProperty('--duration',dur+'s');h.style.setProperty('--rotate',(Math.random()*1200-600)+'deg');h.style.setProperty('--sway',(Math.random()*100-50)+'px');h.style.animationDuration=dur+'s';h.style.animationDelay=delay+'s';c.appendChild(h);setTimeout(()=>{if(h.parentNode)h.remove()},(dur+delay)*1000+500)}}

window.addEventListener('load',()=>{document.getElementById('pageOpening').classList.add('active')});