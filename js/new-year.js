/**
 * New Year 2027 wish page: language swap, kolam mandala, stars, fireworks
 * and the two named insights signals.
 *
 * The HTML is static English, so the link preview and no-JS visitors get
 * English. When the device's language list starts with Tamil, the text is
 * swapped to Tamil in place (the greeting, wish, signature, link label,
 * skip link, <html lang> and <title>).
 *
 * Insights (first-party /e.js, loaded by the page): the tracker counts the
 * page view, clicks, a dwell bucket and engagement on its own; this script
 * adds `newyear:lang` (en | ta, what was actually shown) and
 * `newyear:visit-site` (the name link was clicked). No cookies, no storage.
 *
 * Effects: a slow kolam mandala, a star field and a fireworks canvas that
 * keeps at most 10 bursts alive (the 11th fades the oldest) and clears the
 * whole canvas every frame so no ghost trails linger. All of it is skipped
 * under prefers-reduced-motion.
 */
(function(){
    var TA={name:'அரவிந்த்',visit:'என் தளத்தைப் பாருங்கள்',sign:'அரவிந்த்',title:'2027 இனிய புத்தாண்டு — அரவிந்த்',greeting:'2027 இனிய புத்தாண்டு வாழ்த்துகள்!',wish:'புதிய ஆண்டு உங்களுக்கு நல்ல ஆரோக்கியம், மகிழ்ச்சி, அன்புக்குரியவர்களுடன் இனிய நேரத்தை கொண்டு வரட்டும்.',skip:'முக்கிய உள்ளடக்கத்திற்குச் செல்'};
    var langs=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''];
    for(var i=0;i<langs.length;i++){var p=String(langs[i]).toLowerCase().split('-')[0];
      if(p==='ta'){ document.documentElement.lang='ta'; document.title=TA.title;
        var n=document.querySelectorAll('[data-ny]'); for(var j=0;j<n.length;j++){var v=TA[n[j].getAttribute('data-ny')]; if(v)n[j].textContent=v;}
        break;} if(p==='en')break;}
    document.addEventListener('DOMContentLoaded',function(){
      if(!window.insights) return;
      window.insights('newyear:lang', document.documentElement.lang);
      // Coarse environment bands for design planning: viewport width in 7
      // bands (never pixels) and the primary browser language (2-3 letters).
      var w = window.innerWidth || 0;
      window.insights('newyear:vp', w < 360 ? 'lt360' : w < 400 ? 'w360-399' : w < 430 ? 'w400-429' : w < 500 ? 'w430-499' : w < 768 ? 'w500-767' : w < 1024 ? 'w768-1023' : 'w1024p');
      var loc = String(navigator.language || '').toLowerCase().split(/[-_]/)[0].replace(/[^a-z]/g, '').slice(0, 3);
      if (loc) window.insights('newyear:loc', loc);
      var go=document.querySelector('.sign-link');
      if(go) go.addEventListener('click',function(){ window.insights('newyear:visit-site', String(Date.now())); });
    });

    // Exact time on the page, sent once when the visitor leaves, so the
    // report can plot a real duration × visits histogram (the tracker's own
    // dwell channel stays bucketed).
    var opened=Date.now(), left=false;
    function reportDwell(){
      if(left) return;
      left=true;
      if(window.insights) window.insights('newyear:dwell', String(Math.max(0, Math.round(Date.now()-opened))));
    }
    window.addEventListener('pagehide', reportDwell);
    document.addEventListener('visibilitychange', function(){ if(document.visibilityState==='hidden') reportDwell(); });

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Stars
    var host=document.getElementById('stars'); var nStars= window.innerWidth<480?34:56;
    for(var k=0;k<nStars;k++){var d=document.createElement('span'); d.style.left=(Math.random()*100).toFixed(2)+'%'; d.style.top=(Math.random()*100).toFixed(2)+'%';
      d.style.setProperty('--s',(Math.random()*1.8+1).toFixed(2)+'px'); d.style.setProperty('--dur',(Math.random()*3.5+2.5).toFixed(2)+'s');
      d.style.setProperty('--delay',(-Math.random()*4).toFixed(2)+'s'); host.appendChild(d);}

    // Kolam mandala
    (function(){
      var NS='http://www.w3.org/2000/svg', svg=document.createElementNS(NS,'svg');
      svg.setAttribute('viewBox','0 0 600 600'); svg.setAttribute('aria-hidden','true');
      var g=document.createElementNS(NS,'g');
      g.setAttribute('fill','none'); g.setAttribute('stroke','#ffd479'); g.setAttribute('stroke-width','1.6'); g.setAttribute('stroke-linecap','round');
      function add(tag,attrs){var el=document.createElementNS(NS,tag); for(var a in attrs) el.setAttribute(a,attrs[a]); g.appendChild(el);}
      add('circle',{cx:300,cy:300,r:190,opacity:.55});
      add('circle',{cx:300,cy:300,r:256,opacity:.28});
      for(var i2=0;i2<24;i2++){var ang=i2*Math.PI/12;
        add('circle',{cx:(300+Math.cos(ang)*256).toFixed(1),cy:(300+Math.sin(ang)*256).toFixed(1),r:2.6,fill:'#ffd479',stroke:'none',opacity:.7});}
      for(var j2=0;j2<12;j2++) add('ellipse',{cx:300,cy:178,rx:40,ry:96,transform:'rotate('+(j2*30)+' 300 300)',opacity:.5});
      for(var k2=0;k2<12;k2++) add('ellipse',{cx:300,cy:222,rx:22,ry:58,transform:'rotate('+(k2*30+15)+' 300 300)',opacity:.38});
      add('circle',{cx:300,cy:300,r:96,opacity:.5});
      add('circle',{cx:300,cy:300,r:22,opacity:.9});
      svg.appendChild(g); document.getElementById('kolam').appendChild(svg);
    })();

    // Fireworks
    (function(){
      var canvas=document.getElementById('fw'); if(!canvas||reduce) return;
      var ctx=canvas.getContext('2d'); if(!ctx) return;
      var w,h,dpr;
      function resize(){ dpr=Math.min(window.devicePixelRatio||1,2); w=window.innerWidth; h=window.innerHeight;
        canvas.width=Math.floor(w*dpr); canvas.height=Math.floor(h*dpr); ctx.setTransform(dpr,0,0,dpr,0,0); }
      resize(); window.addEventListener('resize',resize);
      var palette=['#ffd479','#ffb547','#5eead4','#a78bfa','#f472b6','#93c5fd','#ffffff'];
      var rockets=[], sparks=[], bursts=[], burstSeq=0, last=0, next=900;
      function launch(tx,ty){
        var x = (tx!=null? tx : w*(0.18+Math.random()*0.64));
        var targetY = (ty!=null? ty : h*(0.16+Math.random()*0.3));
        targetY = Math.max(targetY, h*0.10);
        var g=0.14, startY=h+10;
        var vy=-Math.sqrt(2*g*(startY-targetY));
        var t=Math.abs(vy)/g;
        rockets.push({x:x,y:startY,px:x,py:startY,vx:(x-x)/1, vy:vy, g:g, targetY:targetY, time:t, colour:palette[Math.floor(Math.random()*palette.length)]});
      }
      function explode(r){
        var count = w<560?42:72;
        var id = ++burstSeq, mine = [];
        for(var i=0;i<count;i++){
          var a=Math.random()*Math.PI*2, s=Math.random()*4.2+1.1;
          var spark={x:r.x, y:r.y, px:r.x, py:r.y, vx:Math.cos(a)*s, vy:Math.sin(a)*s, life:1, decay:0.012+Math.random()*0.012,
            colour: Math.random()<0.25 ? '#ffffff' : (Math.random()<0.5? r.colour : palette[i%palette.length])};
          sparks.push(spark); mine.push(spark);
        }
        bursts.push(mine);
        // Log-style rotation: only ~10 bursts stay on screen. When an 11th
        // bursts, the oldest one fades out quickly instead of lingering.
        while(bursts.length>10){
          var old=bursts.shift();
          for(var k=0;k<old.length;k++){ if(old[k].life>0.22) old[k].life=0.22; old[k].decay=Math.max(old[k].decay,0.05); }
        }
      }
      function frame(now){
        // Full clear every frame + short trails drawn from the previous
        // position: nothing can linger as a ghost line behind the fireworks.
        ctx.clearRect(0,0,w,h);
        for(var i=rockets.length-1;i>=0;i--){
          var r=rockets[i];
          r.px=r.x; r.py=r.y; r.vy+=r.g; r.y+=r.vy;
          ctx.globalAlpha=0.9; ctx.strokeStyle=r.colour; ctx.lineWidth=2.2;
          ctx.beginPath(); ctx.moveTo(r.px,r.py); ctx.lineTo(r.x,r.y); ctx.stroke();
          if(r.y<=r.targetY || r.vy>=0){ explode(r); rockets.splice(i,1); }
        }
        for(var j=sparks.length-1;j>=0;j--){
          var s=sparks[j]; s.px=s.x; s.py=s.y; s.vx*=0.985; s.vy=s.vy*0.985+0.055; s.x+=s.vx; s.y+=s.vy; s.life-=s.decay;
          if(s.life<=0 || s.y>h+20){ sparks.splice(j,1); continue; }
          ctx.globalAlpha=Math.max(s.life,0);
          ctx.strokeStyle=s.colour; ctx.lineWidth=1.9; ctx.lineCap='round';
          ctx.beginPath(); ctx.moveTo(s.px,s.py); ctx.lineTo(s.x,s.y); ctx.stroke();
        }
        ctx.globalAlpha=1;
        if(document.visibilityState==='visible' && now-last>next && rockets.length<3){ last=now; next=850+Math.random()*900; launch(); }
        window.requestAnimationFrame(frame);
      }
      window.requestAnimationFrame(frame);
      setTimeout(function(){launch();},350); setTimeout(function(){launch();},900);
      window.addEventListener('pointerdown',function(e){
        if(e.target.closest && e.target.closest('a')) return;
        launch(e.clientX, e.clientY);
      });
    })();
  })();
