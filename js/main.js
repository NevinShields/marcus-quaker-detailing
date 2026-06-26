/* ============================================================
   Marcus Quaker Detailing LLC — interactions
   ============================================================ */
'use strict';

/* Reusable Unsplash car imagery (stable photo IDs) */
const IMG = {
  exotic:  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80',
  porsche: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=1200&q=80',
  blackcar:'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&q=80',
  interior:'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=1200&q=80',
  redcar:  'https://images.unsplash.com/photo-1542362567-b07e54358753?w=1200&q=80',
  suv:     'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80',
  truck:   'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
  wash:    'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=1200&q=80',
  detail:  'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1200&q=80',
  mclaren: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=1200&q=80',
  benz:    'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=80',
  wheel:   'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=1200&q=80',
  engine:  'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&q=80',
  classic: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=80'
};
const grad = (a,b)=>`linear-gradient(160deg,${a},${b})`;
const bg = (url,fallback)=>`${grad('rgba(0,0,0,.15)','rgba(0,0,0,.45)')},url('${url}'),${fallback}`;

/* ---------- loader ---------- */
window.addEventListener('load',()=>{
  setTimeout(()=>{
    document.getElementById('loader').classList.add('is-done');
    document.body.classList.remove('locked');
  },1400);
});
document.body.classList.add('locked');

/* ---------- custom cursor + magnetic ---------- */
(function(){
  const c=document.getElementById('cursor'), d=document.getElementById('cursorDot');
  if(!c) return;
  let cx=0,cy=0,tx=0,ty=0;
  window.addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY;d.style.left=tx+'px';d.style.top=ty+'px';});
  (function loop(){cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;c.style.left=cx+'px';c.style.top=cy+'px';requestAnimationFrame(loop);})();
  const hov='a,button,.svc-card,.gtile,.opt,.chip,.faq__q,.hotspot,[data-magnetic]';
  document.addEventListener('mouseover',e=>{if(e.target.closest(hov))c.classList.add('is-hover')});
  document.addEventListener('mouseout',e=>{if(e.target.closest(hov))c.classList.remove('is-hover')});

  // magnetic
  document.querySelectorAll('[data-magnetic]').forEach(el=>{
    el.addEventListener('mousemove',e=>{
      const r=el.getBoundingClientRect();
      const mx=e.clientX-r.left-r.width/2, my=e.clientY-r.top-r.height/2;
      el.style.transform=`translate(${mx*.3}px,${my*.45}px)`;
    });
    el.addEventListener('mouseleave',()=>{el.style.transform='';});
  });
})();

/* ---------- nav scroll + progress ---------- */
(function(){
  const nav=document.getElementById('nav'), prog=document.getElementById('scrollProgress'), dock=document.getElementById('dock');
  const onScroll=()=>{
    const y=window.scrollY;
    nav.classList.toggle('is-scrolled',y>40);
    dock.classList.toggle('is-visible',y>600);
    const h=document.documentElement.scrollHeight-window.innerHeight;
    prog.style.width=(y/h*100)+'%';
  };
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
})();

/* ---------- mobile menu ---------- */
(function(){
  const b=document.getElementById('burger'), m=document.getElementById('mobileMenu');
  b.addEventListener('click',()=>m.classList.toggle('is-open'));
  m.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>m.classList.remove('is-open')));
})();

/* ---------- reveal on scroll ---------- */
const revealIO=new IntersectionObserver((es)=>{
  es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');revealIO.unobserve(e.target);}});
},{threshold:.12});
// observe existing + any injected later
function scanReveals(){document.querySelectorAll('[data-reveal]:not(.is-in)').forEach(el=>revealIO.observe(el));}
scanReveals();

/* ---------- animated counters ---------- */
(function(){
  const io=new IntersectionObserver((es)=>{
    es.forEach(e=>{
      if(!e.isIntersecting) return;
      const el=e.target, end=parseFloat(el.dataset.count), dec=parseInt(el.dataset.decimals||0), suf=el.dataset.suffix||'';
      let t0=null, dur=1600;
      const step=(t)=>{
        if(!t0)t0=t; const p=Math.min((t-t0)/dur,1); const ease=1-Math.pow(1-p,3);
        let v=end*ease;
        el.textContent=(dec?v.toFixed(dec):Math.floor(v).toLocaleString())+suf;
        if(p<1)requestAnimationFrame(step); else el.textContent=(dec?end.toFixed(dec):end.toLocaleString())+suf;
      };
      requestAnimationFrame(step); io.unobserve(el);
    });
  },{threshold:.5});
  document.querySelectorAll('[data-count]').forEach(el=>io.observe(el));
})();

/* ---------- hero particles ---------- */
(function(){
  const cv=document.getElementById('heroParticles'); if(!cv)return;
  const ctx=cv.getContext('2d'); let w,h,parts=[];
  const resize=()=>{w=cv.width=cv.offsetWidth;h=cv.height=cv.offsetHeight;};
  const make=()=>{parts=[];const n=Math.min(90,Math.floor(w/14));for(let i=0;i<n;i++)parts.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+.4,s:Math.random()*.5+.15,o:Math.random()*.5+.2});};
  resize();make();window.addEventListener('resize',()=>{resize();make();});
  (function draw(){
    ctx.clearRect(0,0,w,h);
    parts.forEach(p=>{
      p.y-=p.s;p.x+=Math.sin(p.y*.01)*.3;if(p.y<-5){p.y=h+5;p.x=Math.random()*w;}
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);
      ctx.fillStyle=`rgba(${Math.random()>.5?'0,174,239':'255,255,255'},${p.o})`;ctx.fill();
    });
    requestAnimationFrame(draw);
  })();
})();

/* ---------- hero parallax (mouse) ---------- */
(function(){
  const media=document.querySelector('.hero__media'), panel=document.querySelector('.hero__panel');
  document.querySelector('.hero').addEventListener('mousemove',e=>{
    const x=(e.clientX/window.innerWidth-.5), y=(e.clientY/window.innerHeight-.5);
    if(media)media.style.transform=`translate(${x*-26}px,${y*-26}px) scale(1.08)`;
    if(panel)panel.style.transform=`translate(${x*12}px,${y*12}px)`;
  });
})();
/* scroll parallax */
window.addEventListener('scroll',()=>{
  const m=document.querySelector('.hero__media');
  if(m)m.style.marginTop=(window.scrollY*0.25)+'px';
},{passive:true});

/* ---------- trust marquee ---------- */
(function(){
  const items=['CERAMIC PRO','GTECHNIQ','XPEL','GYEON','3M CERTIFIED','MERIDIAN MOTORS','APEX AUTO GROUP','RIVERSIDE EXOTICS','CARFAX','SONAX','RUPES','THE CAR CLUB'];
  const t=document.getElementById('marqueeTrack');
  const html=items.map(i=>`<span class="marquee__item">${i}</span>`).join('');
  t.innerHTML=html+html;
})();

/* ---------- before/after ---------- */
(function(){
  const sets=[
    {b:'assets/gallery/ceramic-before.jpg',   a:'assets/gallery/ceramic-after.jpg'},
    {b:'assets/gallery/IMG_0217.jpeg',         a:'assets/gallery/IMG_0218.jpeg'},
    {b:'assets/gallery/headlight-before.jpg', a:'assets/gallery/headlight-after.jpg'}
  ];
  const before=document.getElementById('baBefore'), after=document.getElementById('baAfter'),
        handle=document.getElementById('baHandle'), ba=document.getElementById('ba');
  const fb=grad('#1a1f24','#000');
  function load(i){
    after.style.backgroundImage=bg(sets[i].a,fb);
    before.style.backgroundImage=bg(sets[i].b,fb);
  }
  load(0);
  let pos=50;
  const set=(p)=>{pos=Math.max(2,Math.min(98,p));before.style.clipPath=`inset(0 ${100-pos}% 0 0)`;handle.style.left=pos+'%';};
  let drag=false;
  const xToPct=(x)=>{const r=ba.getBoundingClientRect();return (x-r.left)/r.width*100;};
  ba.addEventListener('mousedown',e=>{drag=true;set(xToPct(e.clientX));});
  window.addEventListener('mousemove',e=>{if(drag)set(xToPct(e.clientX));});
  window.addEventListener('mouseup',()=>drag=false);
  ba.addEventListener('touchstart',e=>{drag=true;set(xToPct(e.touches[0].clientX));},{passive:true});
  ba.addEventListener('touchmove',e=>{if(drag)set(xToPct(e.touches[0].clientX));},{passive:true});
  ba.addEventListener('touchend',()=>drag=false);

  document.getElementById('showcaseTabs').addEventListener('click',e=>{
    const btn=e.target.closest('.chip'); if(!btn)return;
    document.querySelectorAll('#showcaseTabs .chip').forEach(c=>c.classList.remove('is-active'));
    btn.classList.add('is-active'); load(+btn.dataset.ba); set(50);
  });
})();

/* ---------- services ---------- */
(function(){
  const ic=(file,alt)=>`<img class="svc-icon" src="assets/icons/${file}" alt="${alt}" />`;
  const G=f=>'assets/gallery/'+f;
  const data=[
    {ic:ic('ceramic-coating.png','Ceramic Coating'),name:'Ceramic Coating',
     img:G('IMG_9296.jpg'),imgs:[G('IMG_9296.jpg'),G('IMG_9760.jpg'),G('IMG_0142.jpg')],
     desc:'Multi-year, glass-hard protection with surreal gloss and hydrophobic performance.',price:'$1,200 – $3,500',
     long:'Our partnership with System X offers a 2-year Crystal + Permanent 9H coating. We also offer a 6-year Pro + Permanent 9H coating. These coatings also come with Glass + Ceramic Nano Coating for the windows/glass for full vehicle protection and longevity.',
     faqs:[['How long does it last?','From 2 to 6 years depending on the package and maintenance.'],['Is paint correction included?','A single-stage polish is included; deeper correction is add-on.']]},
    {ic:ic('paint-correction.png','Paint Correction'),name:'Paint Correction',
     img:G('IMG_9785.jpg'),imgs:[G('IMG_9785.jpg'),G('IMG_0142.jpg'),G('IMG_9296.jpg')],
     desc:'Machine polishing that erases swirls, scratches, and oxidation for a liquid-mirror finish.',price:'$450 – $1,800',
     long:'Using calibrated tools and refined compounds, we level microscopic imperfections to restore true depth and clarity. Available as one, two, or three-stage correction based on paint condition.',
     faqs:[['Will it remove all scratches?','Most swirls and light scratches; deep ones are refined, not removed.'],['How long does it take?','From 6 to 16 hours depending on stages.']]},
    {ic:ic('interior-detailing.png','Interior Detailing'),name:'Interior Detailing',
     img:G('IMG_0220.jpeg'),imgs:[G('IMG_0220.jpeg'),G('IMG_0146.jpg'),G('IMG_9751.jpg')],
     desc:'Steam extraction, leather conditioning, and surface sealing — restored to showroom-fresh.',price:'$180 – $650',
     long:'Every vent, stitch, and crevice. We steam-clean, extract, condition leather, and apply fabric/leather protectants. Pet hair and odor removal available.',
     faqs:[['Do you remove odors?','Yes — ozone and enzyme treatments available.'],['Is it safe for premium leather?','We use pH-balanced, leather-specific products.']]},
    {ic:ic('exterior-detailing.png','Exterior Detailing'),name:'Exterior Detailing',
     img:G('IMG_0066.jpg'),imgs:[G('IMG_0066.jpg'),G('IMG_0068.jpg'),G('IMG_9760.jpg')],
     desc:'Foam bath, decontamination, clay treatment, and a high-gloss protective seal.',price:'$160 – $450',
     long:'A complete exterior reset: pre-rinse, foam soak, contact wash, iron and tar removal, clay bar, and a durable sealant or wax for instant shine.',
     faqs:[['How often should I do this?','Every 4–8 weeks for best results.'],['Is it touchless?','We use a safe contact wash for a deeper clean.']]},
    {ic:ic('engine-bay-cleaning.png','Engine Bay Cleaning'),name:'Engine Bay Cleaning',
     img:G('IMG_9785.jpg'),imgs:[G('IMG_9785.jpg'),G('IMG_9296.jpg'),G('IMG_0066.jpg')],
     desc:'Safe degreasing and dressing for a concours-clean, presentation-ready bay.',price:'$120 – $280',
     long:'Sensitive components are protected before a controlled degrease, agitation, and rinse. Finished with a non-greasy dressing for a factory-fresh look.',
     faqs:[['Is it safe for electronics?','Yes — we cover and protect all sensitive areas.'],['Does it help resale?','A clean bay signals a well-maintained vehicle.']]},
    {ic:ic('headlight-restoration.png','Headlight Restoration'),name:'Headlight Restoration',
     img:G('headlight-after.jpg'),imgs:[G('headlight-before.jpg'),G('headlight-after.jpg'),G('IMG_9785.jpg')],
     desc:'Wet-sanding and UV sealing to clear yellowed, hazed lenses for safer night driving.',price:'$90 – $220',
     long:'We wet-sand oxidation, polish to optical clarity, and apply a UV-stable coating so your lights stay clear far longer than DIY kits.',
     faqs:[['How long does the clarity last?','12–24 months with our UV sealant.'],['Both headlights?','Pricing covers the pair.']]},
    {ic:ic('maintenance-plans.png','Maintenance Plans'),name:'Maintenance Plans',
     img:G('IMG_0146.jpg'),imgs:[G('IMG_0146.jpg'),G('IMG_9751.jpg'),G('IMG_9293.jpg')],
     desc:'Membership programs that keep your coating and finish flawless year-round.',price:'From $89 / mo',
     long:'Scheduled maintenance washes, coating boosters, and priority booking. Protect your investment and lock in member-only rates.',
     faqs:[['Can I pause it?','Yes — flexible monthly memberships.'],['Does it include interiors?','Tiered plans include interior refreshes.']]},
    {ic:ic('fleet-detailing.png','Fleet Detailing'),name:'Fleet Detailing',
     img:G('IMG_0066.jpg'),imgs:[G('IMG_0066.jpg'),G('IMG_0068.jpg'),G('IMG_9296.jpg')],
     desc:'Volume programs for dealerships, exotics collections, and commercial fleets.',price:'Custom quote',
     long:'On-site or studio servicing for multiple vehicles, with consolidated billing and flexible scheduling tailored to your operation.',
     faqs:[['Do you come to us?','Yes — mobile fleet service available.'],['Minimum vehicles?','Programs start at 5 vehicles.']]}
  ];
  const fb=grad('#161a1e','#000');
  const grid=document.getElementById('servicesGrid');
  grid.innerHTML=data.map((s,i)=>`
    <article class="svc-card" data-svc="${i}" data-reveal>
      <div class="svc-card__shine"></div>
      <span class="svc-card__icon">${s.ic}</span>
      <h3>${s.name}</h3>
      <p>${s.desc}</p>
      <span class="svc-card__more">Explore →</span>
    </article>`).join('');

  // modal
  const modal=document.getElementById('modal'), body=document.getElementById('modalBody');
  function open(i){
    const s=data[i];
    body.innerHTML=`
      <div class="modal__hero" style="background-image:${bg(s.img,fb)}"><span class="modal__icon">${s.ic}</span></div>
      <div class="modal__content">
        <h3>${s.name}</h3>
        <span class="modal__price">${s.price}</span>
        <p>${s.long}</p>
        <div class="modal__gallery">
          ${s.imgs.map(u=>`<div style="background-image:${bg(u,fb)}"></div>`).join('')}
        </div>
        <div class="modal__sub">Frequently asked</div>
        ${s.faqs.map(f=>`<div class="modal__faq"><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}
      </div>
      <div class="modal__cta"><a href="#contact" class="btn btn--primary btn--block" data-close>Get a Quote for ${s.name}</a></div>`;
    modal.classList.add('is-open');document.body.classList.add('locked');
  }
  grid.addEventListener('click',e=>{const c=e.target.closest('.svc-card');if(c)open(+c.dataset.svc);});
  modal.addEventListener('click',e=>{if(e.target.closest('[data-close]')){modal.classList.remove('is-open');document.body.classList.remove('locked');}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){modal.classList.remove('is-open');document.body.classList.remove('locked');}});
})();

/* ---------- package builder ---------- */
(function(){
  const vehOpts=document.getElementById('vehicleOpts'), svcOpts=document.getElementById('serviceOpts');
  const sumPrice=document.getElementById('sumPrice'), sumTime=document.getElementById('sumTime'),
        sumVeh=document.getElementById('sumVeh'), sumRec=document.getElementById('sumRec'),
        sumChips=document.getElementById('sumChips'), dashFill=document.getElementById('dashFill'),
        dashTier=document.getElementById('dashTier');
  let mult=1, veh='Sedan';
  const svcPrice=o=>{const ov=o.dataset['price'+veh];return ov!==undefined?+ov:Math.round(+o.dataset.price*mult);};
  function calc(){
    let price=0,tmin=0,tmax=0,chips=[];
    svcOpts.querySelectorAll('.opt.is-active').forEach(o=>{
      price+=svcPrice(o);
      tmin+=+(o.dataset.timeMin||o.dataset.time);
      tmax+=+(o.dataset.timeMax||o.dataset.time);
      chips.push(o.dataset.svc);
    });
    price=Math.round(price);
    const fmtHrs=n=>+n.toFixed(1)+'';
    const timeLabel=tmin===tmax?fmtHrs(tmin):fmtHrs(tmin)+'–'+fmtHrs(tmax);
    svcOpts.querySelectorAll('.opt').forEach(o=>{
      const b=o.querySelector('b');if(!b)return;
      b.textContent='$'+svcPrice(o);
    });
    sumPrice.textContent='$'+price.toLocaleString();
    sumTime.textContent=timeLabel+' hrs';
    sumVeh.textContent=veh;
    sumChips.innerHTML=chips.length?chips.map(c=>`<span>${c}</span>`).join(''):'<span>Select a service</span>';
    let tier='Essential', rec='Express Refresh';
    if(price>=1800){tier='Concours';rec='Concours Protection';}
    else if(price>=900){tier='Pinnacle';rec='Pinnacle Coating Package';}
    else if(price>=400){tier='Signature';rec='Signature Refresh';}
    dashTier.textContent=tier;
    sumRec.innerHTML=`Recommended: <b>${rec}</b>`;
    const pct=Math.min(price/3000,1); dashFill.style.strokeDashoffset=327-(327*pct);
  }
  vehOpts.addEventListener('click',e=>{const o=e.target.closest('.opt');if(!o)return;
    vehOpts.querySelectorAll('.opt').forEach(x=>x.classList.remove('is-active'));o.classList.add('is-active');
    mult=+o.dataset.mult;veh=o.dataset.veh;calc();});
  svcOpts.addEventListener('click',e=>{const o=e.target.closest('.opt');if(!o)return;
    if(o.dataset.group){const willActivate=!o.classList.contains('is-active');
      svcOpts.querySelectorAll(`.opt[data-group="${o.dataset.group}"]`).forEach(x=>x.classList.remove('is-active'));
      if(willActivate)o.classList.add('is-active');
    }else{o.classList.toggle('is-active');}
    calc();});
  calc();
})();

/* video rail removed — section now uses live Instagram embeds */

/* ---------- process timeline scroll ---------- */
(function(){
  const tl=document.getElementById('timeline'), prog=document.getElementById('timelineProgress'),
        steps=[...document.querySelectorAll('.step')];
  window.addEventListener('scroll',()=>{
    const r=tl.getBoundingClientRect(), vh=window.innerHeight;
    const total=r.height; const seen=Math.min(Math.max(vh*.6-r.top,0),total);
    prog.style.height=(seen/total*100)+'%';
    steps.forEach(s=>{const sr=s.getBoundingClientRect();s.classList.toggle('is-active',sr.top<vh*.6);});
  },{passive:true});
})();


/* ---------- reviews ---------- */
(function(){
  const colors=['#00AEEF','#7c5cff','#ff6b6b','#23c98b','#ffb020','#ff5ca8'];
  const data=[
    {n:'Gretchen Pugh',   v:'Kia Telluride',    t:'Marcus did an amazing job on the interior of my Telluride! My 2020 vehicle looks brand new again! Excellent customer service & meticulous work! A great perk was that he comes right to your house! I didn\'t have to waste part of my day sitting at a shop waiting for my vehicle!',r:5},
    {n:'Terrance Quaker', v:'Google Review',    t:'Marcus did a great job and the attention to detail was outstanding. The car looked better than it did when I first bought it. Every surface was spotless, the paint had an amazing shine, and the interior looked brand new! Would highly recommend.',r:5},
    {n:'Josh Wilson',     v:'Google Review',    t:'If you neglect your car like I have and need it looking new again, give Marcus a call. You won\'t find someone with more attention to detail and meticulous precision for a more reasonable price around.',r:5},
    {n:'Jennifer Zakis',  v:'Google Review',    t:'Marcus Quaker the Owner did an Absolutely Amazing job on our vehicles!! They look brand new!! He is also the hardest working and kindest young man!! I highly recommend him and his business!!',r:5},
    {n:'Jill Quaker',     v:'Google Review',    t:'Marcus did a fabulous job on cleaning the inside of my vehicle, it looks better than when I first bought it at the dealership. Every nook and cranny were cleaned as well! Highly recommend him. It\'s worth every penny! You won\'t be disappointed!! Thanks so much.',r:5},
    {n:'Brady Deneen',    v:'Pet Hair Removal', t:'He did a very good job cleaning my cars and trucks. There was no hair left at all and I have 2 dogs that shed a lot. I\'m very grateful for the work he did!',r:5},
    {n:'Brad Hockenberry',v:'Bugatti',          t:'Marcus detailed my Bugatti last weekend and did an amazing job getting the cereal stains off the leather seats.',r:5},
    {n:'Nash Ranck',      v:'Google Review',    t:'Marky showed up on time with a great personality! He really put in time and effort as if it was his own vehicle. I one hundred percent recommend to everyone!',r:5},
    {n:'Chloe Greene',    v:'Interior Detail',  t:'Marcus did a great job on my interior detail. I had a large coffee stain on my seat and there is no trace left. Every surface was meticulously cleaned, and he comes to you! I recommend!',r:5},
    {n:'Daryl Bartlett',  v:'Pet Hair Removal', t:'Marcus did an amazing job on my car! It has been covered in pet hair since the day I got it and he got every piece out! I highly recommend him and will be using him in the future!',r:5},
    {n:'Debra Nyce',      v:'Google Review',    t:'So happy I reached out to Marcus! He scheduled my detailing right away, was very professional in providing all details about his services. Showed up right on time and worked really hard. My car is five years old and now looks "squeaky clean, like new!" Thank you Marcus.',r:5},
    {n:'Jaylon Rain',     v:'Toyota 4Runner',   t:'Marcus did a fantastic job on my 4Runner, there is no trace of dog hair or my outdoor hobbies!',r:5},
    {n:'Betsy Page',      v:'Google Review',    t:'Easy scheduling. Awesome service. Car looks great! I highly recommend them.',r:5},
    {n:'Stacee Trapp',    v:'Jeep',             t:'I\'ve used MAQ detailing twice to clean the interior of my Jeep; and she was filthy. I couldn\'t believe how immaculate Marcus left my car. Highly recommend this very professional outfit.',r:5}
  ];
  const grid=document.getElementById('reviewsGrid');
  grid.innerHTML=data.map((d,i)=>`
    <article class="review">
      <div class="review__top">
        <div class="review__av" style="background:${colors[i%colors.length]}">${d.n[0]}</div>
        <div>
          <div class="review__name">${d.n}<span class="review__verified">★ Google</span></div>
          <div class="review__meta">${d.v}</div>
        </div>
      </div>
      <div class="review__stars">${'★'.repeat(d.r)}</div>
      <p class="review__text">${d.t}</p>
    </article>`).join('');
})();

/* ---------- gallery + lightbox ---------- */
(function(){
  const base=[
    {img:'assets/gallery/IMG_0066.jpg',  cat:'Truck',  cap:'GMC Sierra · Front Quarter',   h:220},
    {img:'assets/gallery/IMG_0068.jpg',  cat:'Truck',  cap:'GMC Sierra · Rear Quarter',    h:240},
    {img:'assets/gallery/IMG_0070.jpg',  cat:'Truck',  cap:'GMC Denali · Interior Detail', h:280},
    {img:'assets/gallery/IMG_0072.jpg',  cat:'Truck',  cap:'GMC Truck · Cabin Detail',     h:260},
    {img:'assets/gallery/IMG_0142.jpg',  cat:'Luxury', cap:'Silver Sedan · Exterior',      h:220},
    {img:'assets/gallery/IMG_0146.jpg',  cat:'Luxury', cap:'Lexus · Interior Detail',      h:300},
    {img:'assets/gallery/IMG_0215.jpeg', cat:'Truck',  cap:'F-150 · Interior Before',      h:260},
    {img:'assets/gallery/IMG_0216.jpeg', cat:'Truck',  cap:'F-150 · Cabin Restored',       h:200},
    {img:'assets/gallery/IMG_0217.jpeg', cat:'Truck',  cap:'Tacoma · Interior Before',     h:260},
    {img:'assets/gallery/IMG_0218.jpeg', cat:'Truck',  cap:'Tacoma · Interior Detail',     h:280},
    {img:'assets/gallery/IMG_0219.jpeg', cat:'Luxury', cap:'Acura · Before Interior',      h:240},
    {img:'assets/gallery/IMG_0220.jpeg', cat:'Luxury', cap:'Acura · Interior Detail',      h:300},
    {img:'assets/gallery/IMG_9287.jpg',  cat:'SUV',    cap:'Luxury SUV · Rear Cabin',      h:220},
    {img:'assets/gallery/IMG_9293.jpg',  cat:'SUV',    cap:'SUV Interior · Full Detail',   h:260},
    {img:'assets/gallery/IMG_9295.jpg',  cat:'Luxury', cap:'Infiniti · Interior Detail',   h:280},
    {img:'assets/gallery/IMG_9296.jpg',  cat:'SUV',    cap:'Acura MDX · Full Detail',      h:200},
    {img:'assets/gallery/IMG_9751.jpg',  cat:'Luxury', cap:'Luxury SUV · Leather Seats',   h:300},
    {img:'assets/gallery/IMG_9760.jpg',  cat:'SUV',    cap:'White SUV · Exterior Detail',  h:220},
    {img:'assets/gallery/IMG_9785.jpg',  cat:'Sports', cap:'Dodge Charger · Exterior',     h:240}
  ];
  let pool=[...base];
  let shown=9, filter='all';
  const fb=grad('#16181b','#000');
  const grid=document.getElementById('galleryGrid');
  function visible(){return (filter==='all'?pool:pool.filter(p=>p.cat===filter)).slice(0,shown);}
  function render(){
    grid.innerHTML=visible().map((g,i)=>`
      <figure class="gtile" data-lb="${i}">
        <div class="gtile__img" style="background-image:${bg(g.img,fb)};height:${g.h}px"></div>
        <figcaption class="gtile__cap">${g.cap}</figcaption>
      </figure>`).join('');
  }
  render();
  document.getElementById('galleryFilters').addEventListener('click',e=>{
    const b=e.target.closest('.chip');if(!b)return;
    document.querySelectorAll('#galleryFilters .chip').forEach(c=>c.classList.remove('is-active'));
    b.classList.add('is-active');filter=b.dataset.gf;shown=8;render();
  });
  document.getElementById('loadMore').addEventListener('click',()=>{shown+=4;render();});

  // lightbox
  const lb=document.getElementById('lightbox'), stage=document.getElementById('lightboxStage');
  let cur=0;
  function show(i){const v=visible();cur=(i+v.length)%v.length;stage.style.backgroundImage=bg(v[cur].img,fb);lb.classList.add('is-open');document.body.classList.add('locked');}
  grid.addEventListener('click',e=>{const t=e.target.closest('.gtile');if(t)show(+t.dataset.lb);});
  lb.addEventListener('click',e=>{
    if(e.target.closest('[data-lbclose]')||e.target===lb){lb.classList.remove('is-open');document.body.classList.remove('locked');}
    if(e.target.closest('[data-lbnext]'))show(cur+1);
    if(e.target.closest('[data-lbprev]'))show(cur-1);
  });
  document.addEventListener('keydown',e=>{if(!lb.classList.contains('is-open'))return;
    if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1);
    if(e.key==='Escape'){lb.classList.remove('is-open');document.body.classList.remove('locked');}});
})();


/* ---------- FAQ ---------- */
(function(){
  const data=[
    ['How long does detailing take?','A standard detail takes 3–5 hours. Paint correction and ceramic coatings can take 1–2 full days depending on condition and package.'],
    ['What is ceramic coating?','A liquid polymer that chemically bonds to your paint, creating a durable, hydrophobic layer of protection with extreme gloss.'],
    ['How long does ceramic coating last?','Our coatings range from 2 to 6 years depending on the system chosen and ongoing maintenance.'],
    ['Do you detail trucks and SUVs?','Absolutely. We service everything from compact sedans to lifted trucks, exotics, and commercial fleets.'],
    ['Mobile or shop service?','Both. Complimentary mobile service within 25 miles, plus our climate-controlled studio for correction and coatings.'],
    ['How often should I detail my vehicle?','We recommend a maintenance wash every 4–8 weeks, with a full detail twice a year to preserve your finish.']
  ];
  document.getElementById('faqList').innerHTML=data.map(f=>`
    <div class="faq__item">
      <button class="faq__q">${f[0]}<span class="faq__ic"></span></button>
      <div class="faq__a"><p>${f[1]}</p></div>
    </div>`).join('');
  document.getElementById('faqList').addEventListener('click',e=>{
    const q=e.target.closest('.faq__q');if(!q)return;
    const item=q.parentElement, a=item.querySelector('.faq__a'), open=item.classList.contains('is-open');
    document.querySelectorAll('.faq__item').forEach(it=>{it.classList.remove('is-open');it.querySelector('.faq__a').style.maxHeight=null;});
    if(!open){item.classList.add('is-open');a.style.maxHeight=a.scrollHeight+'px';}
  });
})();

/* ---------- booking slots + form ---------- */
(function(){
  const slots=document.getElementById('slots');
  const days=['Today','Tomorrow','Thu','Fri','Sat','Mon'];
  const full=[2,4];
  slots.innerHTML=days.map((d,i)=>`<button type="button" class="slot ${full.includes(i)?'is-full':''} ${i===0?'is-active':''}">${d}</button>`).join('');
  slots.addEventListener('click',e=>{const s=e.target.closest('.slot');if(!s||s.classList.contains('is-full'))return;
    slots.querySelectorAll('.slot').forEach(x=>x.classList.remove('is-active'));s.classList.add('is-active');});
  /* ---- Autobidder lead integration ---- */
  const AB_ENDPOINT='https://rep.autobidder.org/api/headless/estimate/ab_pub_EBPmnZpautOeRtyj5i2oLG-i95S6';
  const AB_SERVICE_ID='2304';
  const pkgMap={
    'Interior Detailing':'Interior Detail',
    'Full Detail Package':'Full Detail (Interior + Exterior)',
    'Ceramic Coating':'Full Detail (Interior + Exterior)',
    'Paint Correction':'Full Detail (Interior + Exterior)',
    'Fleet / Multiple Vehicles':'Full Detail (Interior + Exterior)'
  };
  const vehType=txt=>{
    const t=(txt||'').toLowerCase();
    if(/\bvan\b/.test(t)) return 'Van / Large Truck';
    if(/truck|pickup|f-?150|f-?250|silverado|sierra|\bram\b|tundra|tacoma|ranger/.test(t)) return 'Mid Size SUV / Truck';
    if(/suv|tahoe|suburban|expedition|explorer|highlander|pilot|4runner|3rd row/.test(t)) return 'Large SUV / 3rd Row SUV';
    if(/hatchback|crossover|cr-?v|rav4|rogue|escape/.test(t)) return 'Small SUV / Hatchback';
    if(/coupe|2-?door|two door|convertible/.test(t)) return 'Coupe / Small Sedan';
    return 'Sedan';
  };
  const form=document.getElementById('bookingForm');
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const msg=document.getElementById('formSuccess');
    const btn=form.querySelector('button[type="submit"]');
    const data=Object.fromEntries(new FormData(form).entries());
    const svc=data.service||'';
    const payload={
      serviceId:AB_SERVICE_ID,
      answers:{
        vehicleType:vehType(data.vehicle),
        servicePackage:pkgMap[svc]||'Full Detail (Interior + Exterior)',
        vehicleCondition:'Moderate Dirt',
        petHairLevel:'No Pet Hair',
        addOnServices:svc==='Ceramic Coating'?['Ceramic Spray Sealant']:[],
        excessContaminationServices:'none'
      },
      customer:{name:data.name||'',email:data.email||'',phone:data.phone||''}
    };
    const orig=btn.textContent;
    btn.disabled=true; btn.textContent='Sending…';
    try{
      const res=await fetch(AB_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
      const json=await res.json().catch(()=>({}));
      if(!res.ok||!json.success) throw new Error((json.error&&json.error.message)||'Request failed');
      msg.style.color=''; msg.textContent='✓ Request received — a specialist will confirm shortly.';
      msg.hidden=false;
      form.querySelectorAll('input').forEach(i=>i.value='');
    }catch(err){
      msg.style.color='#ff6b6b';
      msg.textContent='⚠ Couldn’t send your request — please call (717) 636-4330.';
      msg.hidden=false;
    }finally{
      btn.disabled=false; btn.textContent=orig;
      setTimeout(()=>{msg.hidden=true;},6000);
    }
  });
})();

/* feature video lightbox removed — section now uses live Instagram embeds */

/* ---------- re-scan reveals for dynamically injected content ---------- */
scanReveals();
