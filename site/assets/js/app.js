(()=>{var Zm="matalas-v1",zd={saksi:{ico:"\u{1F30A}",name:"Saksi Sejarah",desc:"Menyimak kasus Alexander L. Kielland sampai habis."},var:{ico:"\u{1F3A5}",name:"Wasit VAR",desc:'Benar \u2265 8 dari 10 di game "Tugas Inspektur atau Bukan?"'},peta:{ico:"\u{1F5FA}\uFE0F",name:"Paham Peta Proyek",desc:"Membuka semua peran di peta organisasi."},bda:{ico:"\u23F1\uFE0F",name:"BDA Master",desc:"Menyortir semua tugas Before\u2013During\u2013After."},heat:{ico:"\u{1F525}",name:"Heat Input Hacker",desc:"Mencoba kalkulator heat input sampai keluar dan masuk rentang WPS."},elang:{ico:"\u{1F985}",name:"Mata Elang",desc:"Menemukan ke-7 cacat di model 3D."},detektif:{ico:"\u{1F575}\uFE0F",name:"Detektif WPS",desc:"Menemukan semua ketidaksesuaian di catatan lapangan."},itp:{ico:"\u{1F6A6}",name:"Penjaga Hold Point",desc:"Menjalankan simulasi ITP sampai selesai."},code:{ico:"\u{1F4D8}",name:"Melek Code",desc:'Menjawab benar semua soal "Pakai code yang mana?"'},integritas:{ico:"\u{1F6E1}\uFE0F",name:"Integritas 100",desc:"Menyelesaikan simulasi chat dengan pilihan profesional."},trainee:{ico:"\u{1F3C5}",name:"Inspector Trainee",desc:"Skor kuis akhir Misi 1 \u2265 80."},hierarki:{ico:"\u{1F524}",name:"Melek Bahasa Code",desc:"Menyortir semua kalimat shall / should / may."},anatomi:{ico:"\u{1F4D6}",name:"Bedah Code",desc:"Membuka semua bagian anatomi dokumen code."},navigator:{ico:"\u{1F9ED}",name:"Code Navigator",desc:"Skor Code Scavenger Hunt \u2265 80."},tq:{ico:"\u2753",name:"Anti Asal Pilih",desc:"Menjawab benar semua kasus konflik dokumen."},reader:{ico:"\u{1F4D8}",name:"Code Reader",desc:"Skor kuis akhir Misi 2 \u2265 80."},ukur:{ico:"\u{1F4CF}",name:"Tangan Presisi",desc:"Menyelesaikan semua simulasi pengukuran."},hakim:{ico:"\u2696\uFE0F",name:"Hakim Las",desc:"Semua keputusan benar di inspeksi 3D FW-07."},ar:{ico:"\u{1F0CF}",name:"Accept/Reject Pro",desc:"Benar \u2265 10 dari 12 di swipe Accept/Reject."},reporter:{ico:"\u{1F5C2}\uFE0F",name:"Laporan Rapi",desc:"Laporan inspeksi lengkap & konsisten."},ready:{ico:"\u{1F3AF}",name:"Acceptance Ready",desc:"Skor kuis akhir Misi 3 \u2265 80."}},Li=Uy(),Jm=new Set;function Uy(){try{let s=JSON.parse(localStorage.getItem(Zm));if(s&&typeof s.xp=="number")return{xp:s.xp,badges:s.badges||[],keys:s.keys||[]}}catch{}return{xp:0,badges:[],keys:[]}}function Hd(){try{localStorage.setItem(Zm,JSON.stringify(Li))}catch{}Jm.forEach(s=>s(Li))}function Fy(s){Jm.add(s),s(Li)}function ht(s,e,t,n=!1){return Li.keys.includes(s)?!1:(Li.keys.push(s),Li.xp+=e,Hd(),n||$n(`<span class="x">+${e} XP</span> ${t||""}`),!0)}function jt(s){if(!zd[s]||Li.badges.includes(s))return;Li.badges.push(s),Hd();let e=zd[s];$n(`<span style="font-size:1.5rem">${e.ico}</span><span>Badge baru: <b>${e.name}</b></span>`,"badge",3800)}function By(){Li={xp:0,badges:[],keys:[]},Hd()}var tr;function $n(s,e="",t=2400){tr||(tr=document.createElement("div"),tr.className="toast-stack",tr.setAttribute("aria-live","polite"),document.body.appendChild(tr));let n=document.createElement("div");for(n.className=`toast ${e}`,n.innerHTML=s,tr.appendChild(n);tr.children.length>3;)tr.firstElementChild.remove();n.animate([{opacity:0,transform:"translateY(16px)"},{opacity:1,transform:"none"}],{duration:250,easing:"ease-out"}),setTimeout(()=>{let i=n.animate([{opacity:1},{opacity:0,transform:"translateY(-10px)"}],{duration:300});i.onfinish=()=>n.remove()},t)}function Qm(){let s=document.querySelector(".xp-pill"),e=document.querySelector("#badge-drawer");if(s){let i=s.querySelector(".xp-num"),r=Li.xp;Fy(a=>{let o=r,l=a.xp;r=l;let c=performance.now(),u=d=>{let h=Math.min(1,(d-c)/600);i.textContent=Math.round(o+(l-o)*h),h<1&&requestAnimationFrame(u)};requestAnimationFrame(u);let f=s.querySelector(".b-count");f&&(f.textContent=a.badges.length)})}if(!e)return;let t=e.querySelector(".badge-grid"),n=()=>{t.innerHTML=Object.entries(zd).map(([i,r])=>`
      <div class="badge-item ${Li.badges.includes(i)?"got":""}">
        <span class="b-ico">${r.ico}</span><b>${r.name}</b><span class="muted">${r.desc}</span>
      </div>`).join(""),e.querySelector(".d-xp").textContent=Li.xp};s==null||s.addEventListener("click",()=>{n(),e.classList.add("open")}),e.addEventListener("click",i=>{(i.target===e||i.target.closest("[data-close]"))&&e.classList.remove("open");let r=i.target.closest("[data-reset]");r&&(r.dataset.armed?(By(),n(),r.textContent="reset",delete r.dataset.armed):(r.dataset.armed="1",r.textContent="yakin? klik lagi"))}),document.addEventListener("keydown",i=>{i.key==="Escape"&&e.classList.remove("open")})}function As(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function lg(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var li={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Wo={duration:.5,overwrite:!1,delay:0},sf,wn,Ft,Ni=1e8,Ct=1/Ni,jd=Math.PI*2,zy=jd/4,Hy=0,cg=Math.sqrt,Gy=Math.cos,Vy=Math.sin,fn=function(e){return typeof e=="string"},Kt=function(e){return typeof e=="function"},Rs=function(e){return typeof e=="number"},Yc=function(e){return typeof e=="undefined"},hs=function(e){return typeof e=="object"},oi=function(e){return e!==!1},rf=function(){return typeof window!="undefined"},Uc=function(e){return Kt(e)||fn(e)},ug=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Dn=Array.isArray,Wy=/random\([^)]+\)/g,Xy=/,\s*/g,eg=/(?:-?\.?\d|\.)+/gi,af=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ur=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Gd=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,of=/[+-]=-?[.\d]+/,qy=/[^,'"\[\]\s]+/gi,$y=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Gt,cs,Kd,lf,_i={},Hc={},hg,dg=function(e){return(Hc=ma(e,_i))&&Nn},jc=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Xo=function(e,t){return!t&&console.warn(e)},fg=function(e,t){return e&&(_i[e]=t)&&Hc&&(Hc[e]=t)||_i},qo=function(){return 0},Yy={suppressEvents:!0,isStart:!0,kill:!1},Fc={suppressEvents:!0,kill:!1},jy={suppressEvents:!0},cf={},ir=[],Zd={},pg,ri={},Vd={},tg=30,Bc=[],uf="",hf=function(e){var t=e[0],n,i;if(hs(t)||Kt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Bc.length;i--&&!Bc[i].targetTest(t););n=Bc[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new mf(e[i],n)))||e.splice(i,1);return e},sr=function(e){return e._gsap||hf(Oi(e))[0]._gsap},df=function(e,t,n){return(n=e[t])&&Kt(n)?e[t]():Yc(n)&&e.getAttribute&&e.getAttribute(t)||n},Yn=function(e,t){return(e=e.split(",")).forEach(t)||e},Zt=function(e){return Math.round(e*1e5)/1e5||0},Ht=function(e){return Math.round(e*1e7)/1e7||0},Fr=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},Ky=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Gc=function(){var e=ir.length,t=ir.slice(0),n,i;for(Zd={},ir.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},ff=function(e){return!!(e._initted||e._startAt||e.add)},mg=function(e,t,n,i){ir.length&&!wn&&Gc(),e.render(t,n,i||!!(wn&&t<0&&ff(e))),ir.length&&!wn&&Gc()},gg=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(qy).length<2?t:fn(e)?e.trim():e},_g=function(e){return e},xi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Zy=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},ma=function(e,t){for(var n in t)e[n]=t[n];return e},ng=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=hs(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},Vc=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Ho=function(e){var t=e.parent||Gt,n=e.keyframes?Zy(Dn(e.keyframes)):xi;if(oi(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Jy=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},xg=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=e[i],o;if(r)for(o=t[r];a&&a[r]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},Kc=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,a=t._next;r?r._next=a:e[n]===t&&(e[n]=a),a?a._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},rr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Dr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Qy=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Jd=function(e,t,n,i){return e._startAt&&(wn?e._startAt.revert(Fc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},ev=function s(e){return!e||e._ts&&s(e.parent)},ig=function(e){return e._repeat?ga(e._tTime,e=e.duration()+e._rDelay)*e:0},ga=function(e,t){var n=Math.floor(e=Ht(e/t));return e&&n===e?n-1:n},Wc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Zc=function(e){return e._end=Ht(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ct)||0))},Jc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Ht(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Zc(e),n._dirty||Dr(n,e)),e},yg=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Wc(e.rawTime(),t),(!t._dur||Ko(0,t.totalDuration(),n)-t._tTime>Ct)&&t.render(n,!0)),Dr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Ct}},us=function(e,t,n,i){return t.parent&&rr(t),t._start=Ht((Rs(n)?n:!n&&Xc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Gt?Di(e,n,t):e._time)+t._delay),t._end=Ht(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),xg(e,t,"_first","_last",e._sort?"_start":0),Xc(t)||(e._recent=t),i||yg(e,t),e._ts<0&&Jc(e,e._tTime),e},vg=function(e,t){return(_i.ScrollTrigger||jc("scrollTrigger",t))&&_i.ScrollTrigger.create(t,e)},bg=function(e,t,n,i,r){if(xf(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!wn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&pg!==ai.frame)return ir.push(e),e._lazy=[r,i],1},tv=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Xc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},nv=function(e,t,n,i){var r=e.ratio,a=t<0||!t&&(!e._start&&tv(e)&&!(!e._initted&&Xc(e))||(e._ts<0||e._dp._ts<0)&&!Xc(e))?0:1,o=e._rDelay,l=0,c,u,f;if(o&&e._repeat&&(l=Ko(0,e._tDur,t),u=ga(l,o),e._yoyo&&u&1&&(a=1-a),u!==ga(e._tTime,o)&&(r=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==r||wn||i||e._zTime===Ct||!t&&e._zTime){if(!e._initted&&bg(e,t,i,n,l))return;for(f=e._zTime,e._zTime=t||(n?Ct:0),n||(n=t&&!f),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Jd(e,t,n,!0),e._onUpdate&&!n&&gi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&gi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&rr(e,1),!n&&!wn&&(gi(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},iv=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},_a=function(e,t,n,i){var r=e._repeat,a=Ht(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=r?r<0?1e10:Ht(a*(r+1)+e._rDelay*r):a,o>0&&!i&&Jc(e,e._tTime=e._tDur*o),e.parent&&Zc(e),n||Dr(e.parent,e),e},sg=function(e){return e instanceof Ln?Dr(e):_a(e,e._dur)},sv={_start:0,endTime:qo,totalDuration:qo},Di=function s(e,t,n){var i=e.labels,r=e._recent||sv,a=e.duration()>=Ni?r.endTime(!1):e._dur,o,l,c;return fn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(Dn(n)?n[0]:n).totalDuration()),o>1?s(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},Go=function(e,t,n){var i=Rs(t[1]),r=(i?2:1)+(e<2?0:1),a=t[r],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=oi(l.vars.inherit)&&l.parent;a.immediateRender=oi(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[r-1]}return new tn(t[0],a,t[r+1])},ar=function(e,t){return e||e===0?t(e):t},Ko=function(e,t,n){return n<e?e:n>t?t:n},En=function(e,t){return!fn(e)||!(t=$y.exec(e))?"":t[1]},rv=function(e,t,n){return ar(n,function(i){return Ko(e,t,i)})},Qd=[].slice,Sg=function(e,t){return e&&hs(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&hs(e[0]))&&!e.nodeType&&e!==cs},av=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return fn(i)&&!t||Sg(i,1)?(r=n).push.apply(r,Oi(i)):n.push(i)})||n},Oi=function(e,t,n){return Ft&&!t&&Ft.selector?Ft.selector(e):fn(e)&&!n&&(Kd||!xa())?Qd.call((t||lf).querySelectorAll(e),0):Dn(e)?av(e,n):Sg(e)?Qd.call(e,0):e?[e]:[]},ef=function(e){return e=Oi(e)[0]||Xo("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Oi(t,n.querySelectorAll?n:n===e?Xo("Invalid scope")||lf.createElement("div"):e)}},Mg=function(e){return e.sort(function(){return .5-Math.random()})},Tg=function(e){if(Kt(e))return e;var t=hs(e)?e:{each:e},n=Nr(t.ease),i=t.from||0,r=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,f=i;return fn(i)?u=f={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],f=i[1]),function(d,h,p){var g=(p||t).length,m=a[g],_,y,b,v,M,E,x,S,k;if(!m){if(k=t.grid==="auto"?0:(t.grid||[1,Ni])[1],!k){for(x=-Ni;x<(x=p[k++].getBoundingClientRect().left)&&k<g;);k<g&&k--}for(m=a[g]=[],_=l?Math.min(k,g)*u-.5:i%k,y=k===Ni?0:l?g*f/k-.5:i/k|0,x=0,S=Ni,E=0;E<g;E++)b=E%k-_,v=y-(E/k|0),m[E]=M=c?Math.abs(c==="y"?v:b):cg(b*b+v*v),M>x&&(x=M),M<S&&(S=M);i==="random"&&Mg(m),m.max=x-S,m.min=S,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(k>g?g-1:c?c==="y"?g/k:k:Math.max(k,g/k))||0)*(i==="edges"?-1:1),m.b=g<0?r-g:r,m.u=En(t.amount||t.each)||0,n=n&&g<0?yv(n):n}return g=(m[d]-m.min)/m.max||0,Ht(m.b+(n?n(g):g)*m.v)+m.u}},tf=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Ht(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Rs(n)?0:En(n))}},wg=function(e,t){var n=Dn(e),i,r;return!n&&hs(e)&&(i=n=e.radius||Ni,e.values?(e=Oi(e.values),(r=!Rs(e[0]))&&(i*=i)):e=tf(e.increment)),ar(t,n?Kt(e)?function(a){return r=e(a),Math.abs(r-a)<=i?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=Ni,u=0,f=e.length,d,h;f--;)r?(d=e[f].x-o,h=e[f].y-l,d=d*d+h*h):d=Math.abs(e[f]-o),d<c&&(c=d,u=f);return u=!i||c<=i?e[u]:a,r||u===a||Rs(a)?u:u+En(a)}:tf(e))},Eg=function(e,t,n,i){return ar(Dn(e)?!t:n===!0?!!(n=0):!i,function(){return Dn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},ov=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,a){return a(r)},i)}},lv=function(e,t){return function(n){return e(parseFloat(n))+(t||En(n))}},cv=function(e,t,n){return Cg(e,t,0,1,n)},Ag=function(e,t,n){return ar(n,function(i){return e[~~t(i)]})},uv=function s(e,t,n){var i=t-e;return Dn(e)?Ag(e,s(0,e.length),t):ar(n,function(r){return(i+(r-e)%i)%i+e})},hv=function s(e,t,n){var i=t-e,r=i*2;return Dn(e)?Ag(e,s(0,e.length-1),t):ar(n,function(a){return a=(r+(a-e)%r)%r||0,e+(a>i?r-a:a)})},ya=function(e){return e.replace(Wy,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(Xy);return Eg(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Cg=function(e,t,n,i,r){var a=t-e,o=i-n;return ar(r,function(l){return n+((l-e)/a*o||0)})},dv=function s(e,t,n,i){var r=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!r){var a=fn(e),o={},l,c,u,f,d;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(Dn(e)&&!Dn(t)){for(u=[],f=e.length,d=f-2,c=1;c<f;c++)u.push(s(e[c-1],e[c]));f--,r=function(p){p*=f;var g=Math.min(d,~~p);return u[g](p-g)},n=t}else i||(e=ma(Dn(e)?[]:{},e));if(!u){for(l in t)gf.call(o,e,l,"get",t[l]);r=function(p){return bf(p,o)||(a?e.p:e)}}}return ar(n,r)},rg=function(e,t,n){var i=e.labels,r=Ni,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},gi=function(e,t,n){var i=e.vars,r=i[t],a=Ft,o=e._ctx,l,c,u;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&ir.length&&Gc(),o&&(Ft=o),u=l?r.apply(c,l):r.call(c),Ft=a,u},Bo=function(e){return rr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!wn),e.progress()<1&&gi(e,"onInterrupt"),e},pa,Rg=[],Pg=function(e){if(e)if(e=!e.name&&e.default||e,rf()||e.headless){var t=e.name,n=Kt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:qo,render:bf,add:gf,kill:Rv,modifier:Cv,rawVars:0},a={targetTest:0,get:0,getSetter:Qc,aliases:{},register:0};if(xa(),e!==i){if(ri[t])return;xi(i,xi(Vc(e,r),a)),ma(i.prototype,ma(r,Vc(e,a))),ri[i.prop=t]=i,e.targetTest&&(Bc.push(i),cf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}fg(t,i),e.register&&e.register(Nn,i,jn)}else Rg.push(e)},Lt=255,zo={aqua:[0,Lt,Lt],lime:[0,Lt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Lt],navy:[0,0,128],white:[Lt,Lt,Lt],olive:[128,128,0],yellow:[Lt,Lt,0],orange:[Lt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Lt,0,0],pink:[Lt,192,203],cyan:[0,Lt,Lt],transparent:[Lt,Lt,Lt,0]},Wd=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Lt+.5|0},kg=function(e,t,n){var i=e?Rs(e)?[e>>16,e>>8&Lt,e&Lt]:0:zo.black,r,a,o,l,c,u,f,d,h,p;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),zo[e])i=zo[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+r+r+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Lt,i&Lt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Lt,e&Lt]}else if(e.substr(0,3)==="hsl"){if(i=p=e.match(eg),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,r=u*2-a,i.length>3&&(i[3]*=1),i[0]=Wd(l+1/3,r,a),i[1]=Wd(l,r,a),i[2]=Wd(l-1/3,r,a);else if(~e.indexOf("="))return i=e.match(af),n&&i.length<4&&(i[3]=1),i}else i=e.match(eg)||zo.transparent;i=i.map(Number)}return t&&!p&&(r=i[0]/Lt,a=i[1]/Lt,o=i[2]/Lt,f=Math.max(r,a,o),d=Math.min(r,a,o),u=(f+d)/2,f===d?l=c=0:(h=f-d,c=u>.5?h/(2-f-d):h/(f+d),l=f===r?(a-o)/h+(a<o?6:0):f===a?(o-r)/h+2:(r-a)/h+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Ig=function(e){var t=[],n=[],i=-1;return e.split(Cs).forEach(function(r){var a=r.match(Ur)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},ag=function(e,t,n){var i="",r=(e+i).match(Cs),a=t?"hsla(":"rgba(",o=0,l,c,u,f;if(!r)return e;if(r=r.map(function(d){return(d=kg(d,t,1))&&a+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=Ig(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Cs,"1").split(Ur),f=c.length-1;o<f;o++)i+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(Cs),f=c.length-1;o<f;o++)i+=c[o]+r[o];return i+c[f]},Cs=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in zo)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),fv=/hsl[a]?\(/,pf=function(e){var t=e.join(" "),n;if(Cs.lastIndex=0,Cs.test(t))return n=fv.test(t),e[1]=ag(e[1],n),e[0]=ag(e[0],n,Ig(e[1])),!0},$o,ai=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,a=r,o=[],l,c,u,f,d,h,p=function g(m){var _=s()-i,y=m===!0,b,v,M,E;if((_>e||_<0)&&(n+=_-t),i+=_,M=i-n,b=M-a,(b>0||y)&&(E=++f.frame,d=M-f.time*1e3,f.time=M=M/1e3,a+=b+(b>=r?0:r-b),v=1),y||(l=c(g)),v)for(h=0;h<o.length;h++)o[h](M,d,E,m)};return f={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){hg&&(!Kd&&rf()&&(cs=Kd=window,lf=cs.document||{},_i.gsap=Nn,(cs.gsapVersions||(cs.gsapVersions=[])).push(Nn.version),dg(Hc||cs.GreenSockGlobals||!cs.gsap&&cs||{}),Rg.forEach(Pg)),u=typeof requestAnimationFrame!="undefined"&&requestAnimationFrame,l&&f.sleep(),c=u||function(m){return setTimeout(m,a-f.time*1e3+1|0)},$o=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),$o=0,c=qo},lagSmoothing:function(m,_){e=m||1/0,t=Math.min(_||33,e)},fps:function(m){r=1e3/(m||240),a=f.time*1e3+r},add:function(m,_,y){var b=_?function(v,M,E,x){m(v,M,E,x),f.remove(b)}:m;return f.remove(m),o[y?"unshift":"push"](b),xa(),b},remove:function(m,_){~(_=o.indexOf(m))&&o.splice(_,1)&&h>=_&&h--},_listeners:o},f})(),xa=function(){return!$o&&ai.wake()},dt={},pv=/^[\d.\-M][\d.\-,\s]/,mv=/["']/g,gv=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(mv,"").trim():+c,i=l.substr(o+1).trim();return t},_v=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},xv=function(e){var t=(e+"").split("("),n=dt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[gv(t[1])]:_v(e).split(",").map(gg)):dt._CE&&pv.test(e)?dt._CE("",e):n},yv=function(e){return function(t){return 1-e(1-t)}},Nr=function(e,t){return e&&(Kt(e)?e:dt[e]||xv(e))||t},Br=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},a;return Yn(e,function(o){dt[o]=_i[o]=r,dt[a=o.toLowerCase()]=n;for(var l in r)dt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=dt[o+"."+l]=r[l]}),r},Lg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Xd=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),a=r/jd*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*Vy((u-a)*r)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:Lg(o);return r=jd/r,l.config=function(c,u){return s(e,c,u)},l},qd=function s(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:Lg(n);return i.config=function(r){return s(e,r)},i};Yn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;Br(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});dt.Linear.easeNone=dt.none=dt.Linear.easeIn;Br("Elastic",Xd("in"),Xd("out"),Xd());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(o){return o<t?s*o*o:o<n?s*Math.pow(o-1.5/e,2)+.75:o<i?s*(o-=2.25/e)*o+.9375:s*Math.pow(o-2.625/e,2)+.984375};Br("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);Br("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Br("Circ",function(s){return-(cg(1-s*s)-1)});Br("Sine",function(s){return s===1?1:-Gy(s*zy)+1});Br("Back",qd("in"),qd("out"),qd());dt.SteppedEase=dt.steps=_i.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,a=1-Ct;return function(o){return((i*Ko(0,a,o)|0)+r)*n}}};Wo.ease=dt["quad.out"];Yn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return uf+=s+","+s+"Params,"});var mf=function(e,t){this.id=Hy++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:df,this.set=t?t.getSetter:Qc},Yo=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,_a(this,+t.duration,1,1),this.data=t.data,Ft&&(this._ctx=Ft,Ft.data.push(this)),$o||ai.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,_a(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(xa(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Jc(this,n),!r._dp||r.parent||yg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&us(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ct||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),mg(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+ig(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+ig(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?ga(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ct?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Wc(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ct?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(Ko(-Math.abs(this._delay),o,r),i!==!1),Zc(this),Qy(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{xa(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Ct,a;if(r)for(this._tTime-=Ct,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+Ct){r=!1;break}a=a._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=Ht(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&us(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(oi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Wc(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=jy);var i=wn;return wn=n,ff(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),wn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,sg(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,sg(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Di(this,n),oi(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,oi(i)),this._dur||(this._zTime=-Ct),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ct:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ct,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Ct)},e.eventCallback=function(n,i,r){var a=this.vars;return arguments.length>1?(i?(a[n]=i,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(a){var o=Kt(n)?n:_g,l=function(){var u=i.then;i.then=null,r&&r(),Kt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Bo(this)},s})();xi(Yo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ct,_prom:0,_ps:!1,_rts:1});var Ln=(function(s){lg(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=oi(n.sortChildren),Gt&&us(n.parent||Gt,As(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&vg(As(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,a){return Go(0,arguments,this),this},t.from=function(i,r,a){return Go(1,arguments,this),this},t.fromTo=function(i,r,a,o){return Go(2,arguments,this),this},t.set=function(i,r,a){return r.duration=0,r.parent=this,Ho(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new tn(i,r,Di(this,a),1),this},t.call=function(i,r,a){return us(this,tn.delayedCall(0,i,r),a)},t.staggerTo=function(i,r,a,o,l,c,u){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new tn(i,a,Di(this,l)),this},t.staggerFrom=function(i,r,a,o,l,c,u){return a.runBackwards=1,Ho(a).immediateRender=oi(a.immediateRender),this.staggerTo(i,r,a,o,l,c,u)},t.staggerFromTo=function(i,r,a,o,l,c,u,f){return o.startAt=a,Ho(o).immediateRender=oi(o.immediateRender),this.staggerTo(i,r,o,l,c,u,f)},t.render=function(i,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Ht(i),f=this._zTime<0!=i<0&&(this._initted||!c),d,h,p,g,m,_,y,b,v,M,E,x;if(this!==Gt&&u>l&&i>=0&&(u=l),u!==this._tTime||a||f){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),d=u,v=this._start,b=this._ts,_=!b,f&&(c||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,a);if(d=Ht(u%m),u===l?(g=this._repeat,d=c):(M=Ht(u/m),g=~~M,g&&g===M&&(d=c,g--),d>c&&(d=c)),M=ga(this._tTime,m),!o&&this._tTime&&M!==g&&this._tTime-M*m-this._dur<=0&&(M=g),E&&g&1&&(d=c-d,x=1),g!==M&&!this._lock){var S=E&&M&1,k=S===(E&&g&1);if(g<M&&(S=!S),o=S?0:u%c?c:u,this._lock=1,this.render(o||(x?0:Ht(g*m)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&gi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,M=g),o&&o!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,k&&(this._lock=2,o=S?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=iv(this,Ht(o),Ht(d)),y&&(u-=d-(d=y._start))),this._tTime=u,this._time=d,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!r&&!M&&(gi(this,"onStart"),this._tTime!==u))return this;if(d>=o&&i>=0)for(h=this._first;h;){if(p=h._next,(h._act||d>=h._start)&&h._ts&&y!==h){if(h.parent!==this)return this.render(i,r,a);if(h.render(h._ts>0?(d-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(d-h._start)*h._ts,r,a),d!==this._time||!this._ts&&!_){y=0,p&&(u+=this._zTime=-Ct);break}}h=p}else{h=this._last;for(var C=i<0?i:d;h;){if(p=h._prev,(h._act||C<=h._end)&&h._ts&&y!==h){if(h.parent!==this)return this.render(i,r,a);if(h.render(h._ts>0?(C-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(C-h._start)*h._ts,r,a||wn&&ff(h)),d!==this._time||!this._ts&&!_){y=0,p&&(u+=this._zTime=C?-Ct:Ct);break}}h=p}}if(y&&!r&&(this.pause(),y.render(d>=o?0:-Ct)._zTime=d>=o?1:-1,this._ts))return this._start=v,Zc(this),this.render(i,r,a);this._onUpdate&&!r&&gi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(v===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&rr(this,1),!r&&!(i<0&&!o)&&(u||o||!l)&&(gi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var a=this;if(Rs(r)||(r=Di(this,r,i)),!(i instanceof Yo)){if(Dn(i))return i.forEach(function(o){return a.add(o,r)}),this;if(fn(i))return this.addLabel(i,r);if(Kt(i))i=tn.delayedCall(0,i);else return this}return this!==i?us(this,i,r):this},t.getChildren=function(i,r,a,o){i===void 0&&(i=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-Ni);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof tn?r&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===i)return r[a]},t.remove=function(i){return fn(i)?this.removeLabel(i):Kt(i)?this.killTweensOf(i):(i.parent===this&&Kc(this,i),i===this._recent&&(this._recent=this._last),Dr(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ht(ai.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=Di(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,a){var o=tn.delayedCall(0,r||qo,a);return o.data="isPause",this._hasPause=1,us(this,o,Di(this,i))},t.removePause=function(i){var r=this._first;for(i=Di(this,i);r;)r._start===i&&r.data==="isPause"&&rr(r),r=r._next},t.killTweensOf=function(i,r,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)nr!==o[l]&&o[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var a=[],o=Oi(i),l=this._first,c=Rs(r),u;l;)l instanceof tn?Ky(l._targets,o)&&(c?(!nr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(u=l.getTweensOf(o,r)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(i,r){r=r||{};var a=this,o=Di(a,i),l=r,c=l.startAt,u=l.onStart,f=l.onStartParams,d=l.immediateRender,h,p=tn.to(a,xi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||Ct,onStart:function(){if(a.pause(),!h){var m=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());p._dur!==m&&_a(p,m,0,1).render(p._time,!0,!0),h=1}u&&u.apply(p,f||[])}},r));return d?p.render(0):p},t.tweenFromTo=function(i,r,a){return this.tweenTo(r,xi({startAt:{time:Di(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),rg(this,Di(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),rg(this,Di(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ct)},t.shiftChildren=function(i,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=Ht(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=i);return Dr(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Dr(this)},t.totalDuration=function(i){var r=0,a=this,o=a._last,l=Ni,c,u,f;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(f=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,us(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(r-=u,(!f&&!a._dp||f&&f.smoothChildTiming)&&(a._start+=Ht(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;_a(a,a===Gt&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(Gt._ts&&(mg(Gt,Wc(i,Gt)),pg=ai.frame),ai.frame>=tg){tg+=li.autoSleep||120;var r=Gt._first;if((!r||!r._ts)&&li.autoSleep&&ai._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||ai.sleep()}}},e})(Yo);xi(Ln.prototype,{_lock:0,_hasPause:0,_forcing:0});var vv=function(e,t,n,i,r,a,o){var l=new jn(this._pt,e,t,0,1,vf,null,r),c=0,u=0,f,d,h,p,g,m,_,y;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=ya(i)),a&&(y=[n,i],a(y,e,t),n=y[0],i=y[1]),d=n.match(Gd)||[];f=Gd.exec(i);)p=f[0],g=i.substring(c,f.index),h?h=(h+1)%5:g.substr(-5)==="rgba("&&(h=1),p!==d[u++]&&(m=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:m,c:p.charAt(1)==="="?Fr(m,p)-m:parseFloat(p)-m,m:h&&h<4?Math.round:0},c=Gd.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(of.test(i)||_)&&(l.e=0),this._pt=l,l},gf=function(e,t,n,i,r,a,o,l,c,u){Kt(i)&&(i=i(r||0,e,a));var f=e[t],d=n!=="get"?n:Kt(f)?c?e[t.indexOf("set")||!Kt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,h=Kt(f)?c?wv:Ng:yf,p;if(fn(i)&&(~i.indexOf("random(")&&(i=ya(i)),i.charAt(1)==="="&&(p=Fr(d,i)+(En(d)||0),(p||p===0)&&(i=p))),!u||d!==i||nf)return!isNaN(d*i)&&i!==""?(p=new jn(this._pt,e,t,+d||0,i-(d||0),typeof f=="boolean"?Av:Og,0,h),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!f&&!(t in e)&&jc(t,i),vv.call(this,e,t,d,i,h,l||li.stringFilter,c))},bv=function(e,t,n,i,r){if(Kt(e)&&(e=Vo(e,r,t,n,i)),!hs(e)||e.style&&e.nodeType||Dn(e)||ug(e))return fn(e)?Vo(e,r,t,n,i):e;var a={},o;for(o in e)a[o]=Vo(e[o],r,t,n,i);return a},_f=function(e,t,n,i,r,a){var o,l,c,u;if(ri[e]&&(o=new ri[e]).init(r,o.rawVars?t[e]:bv(t[e],i,r,a,n),n,i,a)!==!1&&(n._pt=l=new jn(n._pt,r,e,0,1,o.render,o,0,o.priority),n!==pa))for(c=n._ptLookup[n._targets.indexOf(r)],u=o._props.length;u--;)c[o._props[u]]=l;return o},nr,nf,xf=function s(e,t,n){var i=e.vars,r=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,f=i.yoyoEase,d=i.keyframes,h=i.autoRevert,p=e._dur,g=e._startAt,m=e._targets,_=e.parent,y=_&&_.data==="nested"?_.vars.targets:m,b=e._overwrite==="auto"&&!sf,v=e.timeline,M=i.easeReverse||f,E,x,S,k,C,N,L,D,A,U,z,O,j;if(v&&(!d||!r)&&(r="none"),e._ease=Nr(r,Wo.ease),e._rEase=M&&(Nr(M)||e._ease),e._from=!v&&!!i.runBackwards,e._from&&(e.ratio=1),!v||d&&!i.stagger){if(D=m[0]?sr(m[0]).harness:0,O=D&&i[D.prop],E=Vc(i,cf),g&&(g._zTime<0&&g.progress(1),t<0&&u&&o&&!h?g.render(-1,!0):g.revert(u&&p?Fc:Yy),g._lazy=0),a){if(rr(e._startAt=tn.set(m,xi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&oi(l),startAt:null,delay:0,onUpdate:c&&function(){return gi(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(wn||!o&&!h)&&e._startAt.revert(Fc),o&&p&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&p&&!g){if(t&&(o=!1),S=xi({overwrite:!1,data:"isFromStart",lazy:o&&!g&&oi(l),immediateRender:o,stagger:0,parent:_},E),O&&(S[D.prop]=O),rr(e._startAt=tn.set(m,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(wn?e._startAt.revert(Fc):e._startAt.render(-1,!0)),e._zTime=t,!o)s(e._startAt,Ct,Ct);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&oi(l)||l&&!p,x=0;x<m.length;x++){if(C=m[x],L=C._gsap||hf(m)[x]._gsap,e._ptLookup[x]=U={},Zd[L.id]&&ir.length&&Gc(),z=y===m?x:y.indexOf(C),D&&(A=new D).init(C,O||E,e,z,y)!==!1&&(e._pt=k=new jn(e._pt,C,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(G){U[G]=k}),A.priority&&(N=1)),!D||O)for(S in E)ri[S]&&(A=_f(S,E,e,z,C,y))?A.priority&&(N=1):U[S]=k=gf.call(e,C,S,"get",E[S],z,y,0,i.stringFilter);e._op&&e._op[x]&&e.kill(C,e._op[x]),b&&e._pt&&(nr=e,Gt.killTweensOf(C,U,e.globalTime(t)),j=!e.parent,nr=0),e._pt&&l&&(Zd[L.id]=1)}N&&Sf(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!j,d&&t<=0&&v.render(Ni,!0,!0)},Sv=function(e,t,n,i,r,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,d,h;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,h=e._targets.length;h--;){if(u=d[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return nf=1,e.vars[t]="+=0",xf(e,o),nf=0,l?Xo(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)f=c[h],u=f._pt||f,u.s=(i||i===0)&&!r?i:u.s+(i||0)+a*u.c,u.c=n-u.s,f.e&&(f.e=Zt(n)+En(f.e)),f.b&&(f.b=u.s+En(f.b))},Mv=function(e,t){var n=e[0]?sr(e[0]).harness:0,i=n&&n.aliases,r,a,o,l;if(!i)return t;r=ma({},t);for(a in i)if(a in r)for(l=i[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},Tv=function(e,t,n,i){var r=t.ease||i||"power1.inOut",a,o;if(Dn(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:r})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:r})},Vo=function(e,t,n,i,r){return Kt(e)?e.call(t,n,i,r):fn(e)&&~e.indexOf("random(")?ya(e):e},qc=uf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Dg={};Yn(qc+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Dg[s]=1});qc=qc.split(",");var tn=(function(s){lg(e,s);function e(n,i,r,a){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=s.call(this,a?i:Ho(i))||this;var l=o.vars,c=l.duration,u=l.delay,f=l.immediateRender,d=l.stagger,h=l.overwrite,p=l.keyframes,g=l.defaults,m=l.scrollTrigger,_=i.parent||Gt,y=(Dn(n)||ug(n)?Rs(n[0]):"length"in i)?[n]:Oi(n),b,v,M,E,x,S,k,C;if(o._targets=y.length?hf(y):Xo("GSAP target "+n+" not found. https://gsap.com",!li.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=h,p||d||Uc(c)||Uc(u)){i=o.vars;var N=i.easeReverse||i.yoyoEase;if(b=o.timeline=new Ln({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:y}),b.kill(),b.parent=b._dp=As(o),b._start=0,d||Uc(c)||Uc(u)){if(E=y.length,k=d&&Tg(d),hs(d))for(x in d)~qc.indexOf(x)&&(C||(C={}),C[x]=d[x]);for(v=0;v<E;v++)M=Vc(i,Dg),M.stagger=0,N&&(M.easeReverse=N),C&&ma(M,C),S=y[v],M.duration=+Vo(c,As(o),v,S,y),M.delay=(+Vo(u,As(o),v,S,y)||0)-o._delay,!d&&E===1&&M.delay&&(o._delay=u=M.delay,o._start+=u,M.delay=0),b.to(S,M,k?k(v,S,y):0),b._ease=dt.none;b.duration()?c=u=0:o.timeline=0}else if(p){Ho(xi(b.vars.defaults,{ease:"none"})),b._ease=Nr(p.ease||i.ease||"none");var L=0,D,A,U;if(Dn(p))p.forEach(function(z){return b.to(y,z,">")}),b.duration();else{M={};for(x in p)x==="ease"||x==="easeEach"||Tv(x,p[x],M,p.easeEach);for(x in M)for(D=M[x].sort(function(z,O){return z.t-O.t}),L=0,v=0;v<D.length;v++)A=D[v],U={ease:A.e,duration:(A.t-(v?D[v-1].t:0))/100*c},U[x]=A.v,b.to(y,U,L),L+=U.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||o.duration(c=b.duration())}else o.timeline=0;return h===!0&&!sf&&(nr=As(o),Gt.killTweensOf(y),nr=0),us(_,As(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(f||!c&&!p&&o._start===Ht(_._time)&&oi(f)&&ev(As(o))&&_.data!=="nested")&&(o._tTime=-Ct,o.render(Math.max(0,-u)||0)),m&&vg(As(o),m),o}var t=e.prototype;return t.render=function(i,r,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,f=i>l-Ct&&!u?l:i<Ct?0:i,d,h,p,g,m,_,y,b;if(!c)nv(this,i,r,a);else if(f!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=f,b=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,r,a);if(d=Ht(f%g),f===l?(p=this._repeat,d=c):(m=Ht(f/g),p=~~m,p&&p===m?(d=c,p--):d>c&&(d=c)),_=this._yoyo&&p&1,_&&(d=c-d),m=ga(this._tTime,g),d===o&&!a&&this._initted&&p===m)return this._tTime=f,this;p!==m&&this.vars.repeatRefresh&&!_&&!this._lock&&d!==g&&this._initted&&(this._lock=a=1,this.render(Ht(g*p),!0).invalidate()._lock=0)}if(!this._initted){if(bg(this,u?i:d,a,r,f))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,r,a)}if(this._rEase){var v=d<o;if(v!==this._inv){var M=v?o:c-o;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=M?(v?-1:1)/M:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(d/c);if(this._from&&(this.ratio=y=1-y),this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&f&&!r&&!m&&(gi(this,"onStart"),this._tTime!==f))return this;for(h=this._pt;h;)h.r(y,h.d),h=h._next;b&&b.render(i<0?i:b._dur*b._ease(d/this._dur),r,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&Jd(this,i,r,a),gi(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&gi(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&Jd(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&rr(this,1),!r&&!(u&&!o)&&(f||o||_)&&(gi(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,a,o,l){$o||ai.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||xf(this,c),u=this._ease(c/this._dur),Sv(this,i,r,a,o,u,c,l)?this.resetTo(i,r,a,o,1):(Jc(this,0),this.parent||xg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Bo(this):this.scrollTrigger&&this.scrollTrigger.kill(!!wn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,nr&&nr.vars.overwrite!==!0)._first||Bo(this),this.parent&&a!==this.timeline.totalDuration()&&_a(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?Oi(i):o,c=this._ptLookup,u=this._pt,f,d,h,p,g,m,_;if((!r||r==="all")&&Jy(o,l))return r==="all"&&(this._pt=0),Bo(this);for(f=this._op=this._op||[],r!=="all"&&(fn(r)&&(g={},Yn(r,function(y){return g[y]=1}),r=g),r=Mv(o,r)),_=o.length;_--;)if(~l.indexOf(o[_])){d=c[_],r==="all"?(f[_]=r,p=d,h={}):(h=f[_]=f[_]||{},p=r);for(g in p)m=d&&d[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Kc(this,m,"_pt"),delete d[g]),h!=="all"&&(h[g]=1)}return this._initted&&!this._pt&&u&&Bo(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return Go(1,arguments)},e.delayedCall=function(i,r,a,o){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,r,a){return Go(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,a){return Gt.killTweensOf(i,r,a)},e})(Yo);xi(tn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Yn("staggerTo,staggerFrom,staggerFromTo",function(s){tn[s]=function(){var e=new Ln,t=Qd.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var yf=function(e,t,n){return e[t]=n},Ng=function(e,t,n){return e[t](n)},wv=function(e,t,n,i){return e[t](i.fp,n)},Ev=function(e,t,n){return e.setAttribute(t,n)},Qc=function(e,t){return Kt(e[t])?Ng:Yc(e[t])&&e.setAttribute?Ev:yf},Og=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Av=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},vf=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},bf=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Cv=function(e,t,n,i){for(var r=this._pt,a;r;)a=r._next,r.p===i&&r.modifier(e,t,n),r=a},Rv=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Kc(this,t,"_pt"):t.dep||(n=1),t=i;return!n},Pv=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Sf=function(e){for(var t=e._pt,n,i,r,a;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=r},jn=(function(){function s(t,n,i,r,a,o,l,c,u){this.t=n,this.s=r,this.c=a,this.p=i,this.r=o||Og,this.d=l||this,this.set=c||yf,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=Pv,this.m=n,this.mt=r,this.tween=i},s})();Yn(uf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return cf[s]=1});_i.TweenMax=_i.TweenLite=tn;_i.TimelineLite=_i.TimelineMax=Ln;Gt=new Ln({sortChildren:!1,defaults:Wo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});li.stringFilter=pf;var Or=[],zc={},kv=[],og=0,Iv=0,$d=function(e){return(zc[e]||kv).map(function(t){return t()})},jo=function(){var e=Date.now(),t=[];e-og>2&&($d("matchMediaInit"),Or.forEach(function(n){var i=n.queries,r=n.conditions,a,o,l,c;for(o in i)a=cs.matchMedia(i[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),$d("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),og=e,$d("matchMedia"))},Ug=(function(){function s(t,n){this.selector=n&&ef(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Iv++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){Kt(n)&&(r=i,i=n,n=Kt);var a=this,o=function(){var c=Ft,u=a.selector,f;return c&&c!==a&&c.data.push(a),r&&(a.selector=ef(r)),Ft=a,f=i.apply(a,arguments),Kt(f)&&a._r.push(f),Ft=c,a.selector=u,a.isReverted=!1,f};return a.last=o,n===Kt?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=Ft;Ft=null,n(this),Ft=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof tn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Ln?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof tn)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=Or.length;a--;)Or[a].id===this.id&&Or.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(jo):o.removeEventListener("change",jo)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),Lv=(function(){function s(t){this.contexts=[],this.scope=t,Ft&&Ft.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){hs(n)||(n={matches:n});var a=new Ug(0,r||this.scope),o=a.conditions={},l,c,u;Ft&&!a.selector&&(a.selector=Ft.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=cs.matchMedia(n[c]),l&&(Or.indexOf(a)<0&&Or.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(jo):l.addEventListener("change",jo),(a._mqs||(a._mqs=[])).push(l)));return u&&i(a,function(f){return a.add(null,f)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),$c={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Pg(i)})},timeline:function(e){return new Ln(e)},getTweensOf:function(e,t){return Gt.getTweensOf(e,t)},getProperty:function(e,t,n,i){fn(e)&&(e=Oi(e)[0]);var r=sr(e||{}).get,a=n?_g:gg;return n==="native"&&(n=""),e&&(t?a((ri[t]&&ri[t].get||r)(e,t,n,i)):function(o,l,c){return a((ri[o]&&ri[o].get||r)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=Oi(e),e.length>1){var i=e.map(function(u){return Nn.quickSetter(u,t,n)}),r=i.length;return function(u){for(var f=r;f--;)i[f](u)}}e=e[0]||{};var a=ri[t],o=sr(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var f=new a;pa._pt=0,f.init(e,n?u+n:u,pa,0,[e]),f.render(1,f),pa._pt&&bf(1,pa)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,r=Nn.to(e,xi((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return r.resetTo(t,l,c,u)};return a.tween=r,a},isTweening:function(e){return Gt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Nr(e.ease,Wo.ease)),ng(Wo,e||{})},config:function(e){return ng(li,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!ri[o]&&!_i[o]&&Xo(t+" effect requires "+o+" plugin.")}),Vd[t]=function(o,l,c){return n(Oi(o),xi(l||{},r),c)},a&&(Ln.prototype[t]=function(o,l,c){return this.add(Vd[t](o,hs(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){dt[e]=Nr(t)},parseEase:function(e,t){return arguments.length?Nr(e,t):dt},getById:function(e){return Gt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Ln(e),i,r;for(n.smoothChildTiming=oi(e.smoothChildTiming),Gt.remove(n),n._dp=0,n._time=n._tTime=Gt._time,i=Gt._first;i;)r=i._next,(t||!(!i._dur&&i instanceof tn&&i.vars.onComplete===i._targets[0]))&&us(n,i,i._start-i._delay),i=r;return us(Gt,n,0),n},context:function(e,t){return e?new Ug(e,t):Ft},matchMedia:function(e){return new Lv(e)},matchMediaRefresh:function(){return Or.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||jo()},addEventListener:function(e,t){var n=zc[e]||(zc[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=zc[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:uv,wrapYoyo:hv,distribute:Tg,random:Eg,snap:wg,normalize:cv,getUnit:En,clamp:rv,splitColor:kg,toArray:Oi,selector:ef,mapRange:Cg,pipe:ov,unitize:lv,interpolate:dv,shuffle:Mg},install:dg,effects:Vd,ticker:ai,updateRoot:Ln.updateRoot,plugins:ri,globalTimeline:Gt,core:{PropTween:jn,globals:fg,Tween:tn,Timeline:Ln,Animation:Yo,getCache:sr,_removeLinkedListItem:Kc,reverting:function(){return wn},context:function(e){return e&&Ft&&(Ft.data.push(e),e._ctx=Ft),Ft},suppressOverwrites:function(e){return sf=e}}};Yn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return $c[s]=tn[s]});ai.add(Ln.updateRoot);pa=$c.to({},{duration:0});var Dv=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Nv=function(e,t){var n=e._targets,i,r,a;for(i in t)for(r=n.length;r--;)a=e._ptLookup[r][i],a&&(a=a.d)&&(a._pt&&(a=Dv(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[r],i))},Yd=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,a){a._onInit=function(o){var l,c;if(fn(r)&&(l={},Yn(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}Nv(o,r)}}}},Nn=$c.registerPlugin({name:"attr",init:function(e,t,n,i,r){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)wn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Yd("roundProps",tf),Yd("modifiers"),Yd("snap",wg))||$c;tn.version=Ln.version=Nn.version="3.15.1";hg=1;rf()&&xa();var Ov=dt.Power0,Uv=dt.Power1,Fv=dt.Power2,Bv=dt.Power3,zv=dt.Power4,Hv=dt.Linear,Gv=dt.Quad,Vv=dt.Cubic,Wv=dt.Quart,Xv=dt.Quint,qv=dt.Strong,$v=dt.Elastic,Yv=dt.Back,jv=dt.SteppedEase,Kv=dt.Bounce,Zv=dt.Sine,Jv=dt.Expo,Qv=dt.Circ;var Fg,or,ba,Cf,Vr,eb,Bg,Rf,tb=function(){return typeof window!="undefined"},ks={},Gr=180/Math.PI,Sa=Math.PI/180,va=Math.atan2,zg=1e8,Pf=/([A-Z])/g,nb=/(left|right|width|margin|padding|x)/i,ib=/[\s,\(]\S/,ds={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Tf=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},sb=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},rb=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ab=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ob=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Yg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},jg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},lb=function(e,t,n){return e.style[t]=n},cb=function(e,t,n){return e.style.setProperty(t,n)},ub=function(e,t,n){return e._gsap[t]=n},hb=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},db=function(e,t,n,i,r){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},fb=function(e,t,n,i,r){var a=e._gsap;a[t]=n,a.renderTransform(r,a)},Vt="transform",ci=Vt+"Origin",pb=function s(e,t){var n=this,i=this.target,r=i.style,a=i._gsap;if(e in ks&&r){if(this.tfm=this.tfm||{},e!=="transform")e=ds[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=Ps(i,o)}):this.tfm[e]=a.x?a[e]:Ps(i,e),e===ci&&(this.tfm.zOrigin=a.zOrigin);else return ds.transform.split(",").forEach(function(o){return s.call(n,o,t)});if(this.props.indexOf(Vt)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ci,t,"")),e=Vt}(r||t)&&this.props.push(e,t,r[e])},Kg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},mb=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,a;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Pf,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=Rf(),(!r||!r.isStart)&&!n[Vt]&&(Kg(n),i.zOrigin&&n[ci]&&(n[ci]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Zg=function(e,t){var n={target:e,props:[],revert:mb,save:pb};return e._gsap||Nn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Jg,wf=function(e,t){var n=or.createElementNS?or.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):or.createElement(e);return n&&n.style?n:or.createElement(e)},yi=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Pf,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,Ma(t)||t,1)||""},Hg="O,Moz,ms,Ms,Webkit".split(","),Ma=function(e,t,n){var i=t||Vr,r=i.style,a=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Hg[a]+e in r););return a<0?null:(a===3?"ms":a>=0?Hg[a]:"")+e},Ef=function(){tb()&&window.document&&(Fg=window,or=Fg.document,ba=or.documentElement,Vr=wf("div")||{style:{}},eb=wf("div"),Vt=Ma(Vt),ci=Vt+"Origin",Vr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Jg=!!Ma("perspective"),Rf=Nn.core.reverting,Cf=1)},Gg=function(e){var t=e.ownerSVGElement,n=wf("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),ba.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),ba.removeChild(n),r},Vg=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Qg=function(e){var t,n;try{t=e.getBBox()}catch{t=Gg(e),n=1}return t&&(t.width||t.height)||n||(t=Gg(e)),t&&!t.width&&!t.x&&!t.y?{x:+Vg(e,["x","cx","x1"])||0,y:+Vg(e,["y","cy","y1"])||0,width:0,height:0}:t},e0=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Qg(e))},cr=function(e,t){if(t){var n=e.style,i;t in ks&&t!==ci&&(t=Vt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Pf,"-$1").toLowerCase())):n.removeAttribute(t)}},lr=function(e,t,n,i,r,a){var o=new jn(e._pt,t,n,0,1,a?jg:Yg);return e._pt=o,o.b=i,o.e=r,e._props.push(n),o},Wg={deg:1,rad:1,turn:1},gb={grid:1,flex:1},ur=function s(e,t,n,i){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=Vr.style,l=nb.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=i==="px",h=i==="%",p,g,m,_;if(i===a||!r||Wg[i]||Wg[a])return r;if(a!=="px"&&!d&&(r=s(e,t,n,"px")),_=e.getCTM&&e0(e),(h||a==="%")&&(ks[t]||~t.indexOf("adius")))return p=_?e.getBBox()[l?"width":"height"]:e[u],Zt(h?r/p*f:r/100*p);if(o[l?"width":"height"]=f+(d?a:i),g=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,_&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===or||!g.appendChild)&&(g=or.body),m=g._gsap,m&&h&&m.width&&l&&m.time===ai.time&&!m.uncache)return Zt(r/m.width*f);if(h&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=f+i,p=e[u],y?e.style[t]=y:cr(e,t)}else(h||a==="%")&&!gb[yi(g,"display")]&&(o.position=yi(e,"position")),g===e&&(o.position="static"),g.appendChild(Vr),p=Vr[u],g.removeChild(Vr),o.position="absolute";return l&&h&&(m=sr(g),m.time=ai.time,m.width=g[u]),Zt(d?p*r/f:p&&r?f/p*r:0)},Ps=function(e,t,n,i){var r;return Cf||Ef(),t in ds&&t!=="transform"&&(t=ds[t],~t.indexOf(",")&&(t=t.split(",")[0])),ks[t]&&t!=="transform"?(r=Qo(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:tu(yi(e,ci))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=eu[t]&&eu[t](e,t,n)||yi(e,t)||df(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?ur(e,t,r,n)+n:r},_b=function(e,t,n,i){if(!n||n==="none"){var r=Ma(t,e,1),a=r&&yi(e,r,1);a&&a!==n?(t=r,n=a):t==="borderColor"&&(n=yi(e,"borderTopColor"))}var o=new jn(this._pt,e.style,t,0,1,vf),l=0,c=0,u,f,d,h,p,g,m,_,y,b,v,M;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=yi(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=e.style[t],e.style[t]=i,i=yi(e,t)||i,g?e.style[t]=g:cr(e,t)),u=[n,i],pf(u),n=u[0],i=u[1],d=n.match(Ur)||[],M=i.match(Ur)||[],M.length){for(;f=Ur.exec(i);)m=f[0],y=i.substring(l,f.index),p?p=(p+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(p=1),m!==(g=d[c++]||"")&&(h=parseFloat(g)||0,v=g.substr((h+"").length),m.charAt(1)==="="&&(m=Fr(h,m)+v),_=parseFloat(m),b=m.substr((_+"").length),l=Ur.lastIndex-b.length,b||(b=b||li.units[t]||v,l===i.length&&(i+=b,o.e+=b)),v!==b&&(h=ur(e,t,g,b)||0),o._pt={_next:o._pt,p:y||c===1?y:",",s:h,c:_-h,m:p&&p<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?jg:Yg;return of.test(i)&&(o.e=0),this._pt=o,o},Xg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},xb=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Xg[n]||n,t[1]=Xg[i]||i,t.join(" ")},yb=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],ks[o]&&(l=1,o=o==="transformOrigin"?ci:Vt),cr(n,o);l&&(cr(n,Vt),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Qo(n,1),a.uncache=1,Kg(i)))}},eu={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var a=e._pt=new jn(e._pt,t,n,0,0,yb);return a.u=i,a.pr=-10,a.tween=r,e._props.push(n),1}}},Jo=[1,0,0,1,0,0],t0={},n0=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},qg=function(e){var t=yi(e,Vt);return n0(t)?Jo:t.substr(7).match(af).map(Zt)},kf=function(e,t){var n=e._gsap||sr(e),i=e.style,r=qg(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Jo:r):(r===Jo&&!e.offsetParent&&e!==ba&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,ba.appendChild(e)),r=qg(e),l?i.display=l:cr(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):ba.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Af=function(e,t,n,i,r,a){var o=e._gsap,l=r||kf(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,f=o.xOffset||0,d=o.yOffset||0,h=l[0],p=l[1],g=l[2],m=l[3],_=l[4],y=l[5],b=t.split(" "),v=parseFloat(b[0])||0,M=parseFloat(b[1])||0,E,x,S,k;n?l!==Jo&&(x=h*m-p*g)&&(S=v*(m/x)+M*(-g/x)+(g*y-m*_)/x,k=v*(-p/x)+M*(h/x)-(h*y-p*_)/x,v=S,M=k):(E=Qg(e),v=E.x+(~b[0].indexOf("%")?v/100*E.width:v),M=E.y+(~(b[1]||b[0]).indexOf("%")?M/100*E.height:M)),i||i!==!1&&o.smooth?(_=v-c,y=M-u,o.xOffset=f+(_*h+y*g)-_,o.yOffset=d+(_*p+y*m)-y):o.xOffset=o.yOffset=0,o.xOrigin=v,o.yOrigin=M,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[ci]="0px 0px",a&&(lr(a,o,"xOrigin",c,v),lr(a,o,"yOrigin",u,M),lr(a,o,"xOffset",f,o.xOffset),lr(a,o,"yOffset",d,o.yOffset)),e.setAttribute("data-svg-origin",v+" "+M)},Qo=function(e,t){var n=e._gsap||new mf(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=yi(e,ci)||"0",u,f,d,h,p,g,m,_,y,b,v,M,E,x,S,k,C,N,L,D,A,U,z,O,j,G,P,J,Me,Oe,$,ce;return u=f=d=g=m=_=y=b=v=0,h=p=1,n.svg=!!(e.getCTM&&e0(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Vt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Vt]!=="none"?l[Vt]:"")),i.scale=i.rotate=i.translate="none"),x=kf(e,n.svg),n.svg&&(n.uncache?(j=e.getBBox(),c=n.xOrigin-j.x+"px "+(n.yOrigin-j.y)+"px",O=""):O=!t&&e.getAttribute("data-svg-origin"),Af(e,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,x)),M=n.xOrigin||0,E=n.yOrigin||0,x!==Jo&&(N=x[0],L=x[1],D=x[2],A=x[3],u=U=x[4],f=z=x[5],x.length===6?(h=Math.sqrt(N*N+L*L),p=Math.sqrt(A*A+D*D),g=N||L?va(L,N)*Gr:0,y=D||A?va(D,A)*Gr+g:0,y&&(p*=Math.abs(Math.cos(y*Sa))),n.svg&&(u-=M-(M*N+E*D),f-=E-(M*L+E*A))):(ce=x[6],Oe=x[7],P=x[8],J=x[9],Me=x[10],$=x[11],u=x[12],f=x[13],d=x[14],S=va(ce,Me),m=S*Gr,S&&(k=Math.cos(-S),C=Math.sin(-S),O=U*k+P*C,j=z*k+J*C,G=ce*k+Me*C,P=U*-C+P*k,J=z*-C+J*k,Me=ce*-C+Me*k,$=Oe*-C+$*k,U=O,z=j,ce=G),S=va(-D,Me),_=S*Gr,S&&(k=Math.cos(-S),C=Math.sin(-S),O=N*k-P*C,j=L*k-J*C,G=D*k-Me*C,$=A*C+$*k,N=O,L=j,D=G),S=va(L,N),g=S*Gr,S&&(k=Math.cos(S),C=Math.sin(S),O=N*k+L*C,j=U*k+z*C,L=L*k-N*C,z=z*k-U*C,N=O,U=j),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,_=180-_),h=Zt(Math.sqrt(N*N+L*L+D*D)),p=Zt(Math.sqrt(z*z+ce*ce)),S=va(U,z),y=Math.abs(S)>2e-4?S*Gr:0,v=$?1/($<0?-$:$):0),n.svg&&(O=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!n0(yi(e,Vt)),O&&e.setAttribute("transform",O))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(h*=-1,y+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,y+=y<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=f-((n.yPercent=f&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=Zt(h),n.scaleY=Zt(p),n.rotation=Zt(g)+o,n.rotationX=Zt(m)+o,n.rotationY=Zt(_)+o,n.skewX=y+o,n.skewY=b+o,n.transformPerspective=v+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[ci]=tu(c)),n.xOffset=n.yOffset=0,n.force3D=li.force3D,n.renderTransform=n.svg?bb:Jg?i0:vb,n.uncache=0,n},tu=function(e){return(e=e.split(" "))[0]+" "+e[1]},Mf=function(e,t,n){var i=En(t);return Zt(parseFloat(t)+parseFloat(ur(e,"x",n+"px",i)))+i},vb=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,i0(e,t)},zr="0deg",Zo="0px",Hr=") ",i0=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,d=n.skewX,h=n.skewY,p=n.scaleX,g=n.scaleY,m=n.transformPerspective,_=n.force3D,y=n.target,b=n.zOrigin,v="",M=_==="auto"&&e&&e!==1||_===!0;if(b&&(f!==zr||u!==zr)){var E=parseFloat(u)*Sa,x=Math.sin(E),S=Math.cos(E),k;E=parseFloat(f)*Sa,k=Math.cos(E),a=Mf(y,a,x*k*-b),o=Mf(y,o,-Math.sin(E)*-b),l=Mf(y,l,S*k*-b+b)}m!==Zo&&(v+="perspective("+m+Hr),(i||r)&&(v+="translate("+i+"%, "+r+"%) "),(M||a!==Zo||o!==Zo||l!==Zo)&&(v+=l!==Zo||M?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Hr),c!==zr&&(v+="rotate("+c+Hr),u!==zr&&(v+="rotateY("+u+Hr),f!==zr&&(v+="rotateX("+f+Hr),(d!==zr||h!==zr)&&(v+="skew("+d+", "+h+Hr),(p!==1||g!==1)&&(v+="scale("+p+", "+g+Hr),y.style[Vt]=v||"translate(0, 0)"},bb=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,d=n.scaleY,h=n.target,p=n.xOrigin,g=n.yOrigin,m=n.xOffset,_=n.yOffset,y=n.forceCSS,b=parseFloat(a),v=parseFloat(o),M,E,x,S,k;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Sa,c*=Sa,M=Math.cos(l)*f,E=Math.sin(l)*f,x=Math.sin(l-c)*-d,S=Math.cos(l-c)*d,c&&(u*=Sa,k=Math.tan(c-u),k=Math.sqrt(1+k*k),x*=k,S*=k,u&&(k=Math.tan(u),k=Math.sqrt(1+k*k),M*=k,E*=k)),M=Zt(M),E=Zt(E),x=Zt(x),S=Zt(S)):(M=f,S=d,E=x=0),(b&&!~(a+"").indexOf("px")||v&&!~(o+"").indexOf("px"))&&(b=ur(h,"x",a,"px"),v=ur(h,"y",o,"px")),(p||g||m||_)&&(b=Zt(b+p-(p*M+g*x)+m),v=Zt(v+g-(p*E+g*S)+_)),(i||r)&&(k=h.getBBox(),b=Zt(b+i/100*k.width),v=Zt(v+r/100*k.height)),k="matrix("+M+","+E+","+x+","+S+","+b+","+v+")",h.setAttribute("transform",k),y&&(h.style[Vt]=k)},Sb=function(e,t,n,i,r){var a=360,o=fn(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?Gr:1),c=l-i,u=i+c+"deg",f,d;return o&&(f=r.split("_")[1],f==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),f==="cw"&&c<0?c=(c+a*zg)%a-~~(c/a)*a:f==="ccw"&&c>0&&(c=(c-a*zg)%a-~~(c/a)*a)),e._pt=d=new jn(e._pt,t,n,i,c,sb),d.e=u,d.u="deg",e._props.push(n),d},$g=function(e,t){for(var n in t)e[n]=t[n];return e},Mb=function(e,t,n){var i=$g({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,f,d,h,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Vt]=t,o=Qo(n,1),cr(n,Vt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Vt],a[Vt]=t,o=Qo(n,1),a[Vt]=c);for(l in ks)c=i[l],u=o[l],c!==u&&r.indexOf(l)<0&&(h=En(c),p=En(u),f=h!==p?ur(n,l,c,p):parseFloat(c),d=parseFloat(u),e._pt=new jn(e._pt,o,l,f,d-f,Tf),e._pt.u=p||0,e._props.push(l));$g(o,i)};Yn("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",a=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(o){return e<2?s+o:"border"+o+s});eu[e>1?"border"+s:s]=function(o,l,c,u,f){var d,h;if(arguments.length<4)return d=a.map(function(p){return Ps(o,p,c)}),h=d.join(" "),h.split(d[0]).length===5?d[0]:h;d=(u+"").split(" "),h={},a.forEach(function(p,g){return h[p]=d[g]=d[g]||d[(g-1)/2|0]}),o.init(l,h,f)}});var If={name:"css",register:Ef,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var a=this._props,o=e.style,l=n.vars.startAt,c,u,f,d,h,p,g,m,_,y,b,v,M,E,x,S,k;Cf||Ef(),this.styles=this.styles||Zg(e),S=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(ri[g]&&_f(g,t,n,i,e,r)))){if(h=typeof u,p=eu[g],h==="function"&&(u=u.call(n,i,e,r),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=ya(u)),p)p(this,e,g,u,n)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",Cs.lastIndex=0,Cs.test(c)||(m=En(c),_=En(u),_?m!==_&&(c=ur(e,g,c,_)+_):m&&(u+=m)),this.add(o,"setProperty",c,u,i,r,0,0,g),a.push(g),S.push(g,0,o[g]);else if(h!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,e,r):l[g],fn(c)&&~c.indexOf("random(")&&(c=ya(c)),En(c+"")||c==="auto"||(c+=li.units[g]||En(Ps(e,g))||""),(c+"").charAt(1)==="="&&(c=Ps(e,g))):c=Ps(e,g),d=parseFloat(c),y=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),f=parseFloat(u),g in ds&&(g==="autoAlpha"&&(d===1&&Ps(e,"visibility")==="hidden"&&f&&(d=0),S.push("visibility",0,o.visibility),lr(this,o,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),g!=="scale"&&g!=="transform"&&(g=ds[g],~g.indexOf(",")&&(g=g.split(",")[0]))),b=g in ks,b){if(this.styles.save(g),k=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=yi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var C=e.style.perspective;e.style.perspective=u,u=yi(e,"perspective"),C?e.style.perspective=C:cr(e,"perspective")}f=parseFloat(u)}if(v||(M=e._gsap,M.renderTransform&&!t.parseTransform||Qo(e,t.parseTransform),E=t.smoothOrigin!==!1&&M.smooth,v=this._pt=new jn(this._pt,o,Vt,0,1,M.renderTransform,M,0,-1),v.dep=1),g==="scale")this._pt=new jn(this._pt,M,"scaleY",M.scaleY,(y?Fr(M.scaleY,y+f):f)-M.scaleY||0,Tf),this._pt.u=0,a.push("scaleY",g),g+="X";else if(g==="transformOrigin"){S.push(ci,0,o[ci]),u=xb(u),M.svg?Af(e,u,0,E,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==M.zOrigin&&lr(this,M,"zOrigin",M.zOrigin,_),lr(this,o,g,tu(c),tu(u)));continue}else if(g==="svgOrigin"){Af(e,u,1,E,0,this);continue}else if(g in t0){Sb(this,M,g,d,y?Fr(d,y+u):u);continue}else if(g==="smoothOrigin"){lr(this,M,"smooth",M.smooth,u);continue}else if(g==="force3D"){M[g]=u;continue}else if(g==="transform"){Mb(this,u,e);continue}}else g in o||(g=Ma(g)||g);if(b||(f||f===0)&&(d||d===0)&&!ib.test(u)&&g in o)m=(c+"").substr((d+"").length),f||(f=0),_=En(u)||(g in li.units?li.units[g]:m),m!==_&&(d=ur(e,g,c,_)),this._pt=new jn(this._pt,b?M:o,g,d,(y?Fr(d,y+f):f)-d,!b&&(_==="px"||g==="zIndex")&&t.autoRound!==!1?ob:Tf),this._pt.u=_||0,b&&k!==u?(this._pt.b=c,this._pt.e=k,this._pt.r=ab):m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=rb);else if(g in o)_b.call(this,e,g,c,y?y+u:u);else if(g in e)this.add(e,g,c||e[g],y?y+u:u,i,r);else if(g!=="parseTransform"){jc(g,u);continue}b||(g in o?S.push(g,0,o[g]):typeof e[g]=="function"?S.push(g,2,e[g]()):S.push(g,1,c||e[g])),a.push(g)}}x&&Sf(this)},render:function(e,t){if(t.tween._time||!Rf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Ps,aliases:ds,getSetter:function(e,t,n){var i=ds[t];return i&&i.indexOf(",")<0&&(t=i),t in ks&&t!==ci&&(e._gsap.x||Ps(e,"x"))?n&&Bg===n?t==="scale"?hb:ub:(Bg=n||{})&&(t==="scale"?db:fb):e.style&&!Yc(e.style[t])?lb:~t.indexOf("-")?cb:Qc(e,t)},core:{_removeProperty:cr,_getMatrix:kf}};Nn.utils.checkPrefix=Ma;Nn.core.getStyleSaver=Zg;(function(s,e,t,n){var i=Yn(s+","+e+","+t,function(r){ks[r]=1});Yn(e,function(r){li.units[r]="deg",t0[r]=1}),ds[i[13]]=s+","+e,Yn(n,function(r){var a=r.split(":");ds[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Yn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){li.units[s]="px"});Nn.registerPlugin(If);var pt=Nn.registerPlugin(If)||Nn,ZA=pt.core.Tween;function s0(s,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function Tb(s,e,t){return e&&s0(s.prototype,e),t&&s0(s,t),s}var An,su,wb,ui,hr,dr,wa,a0,Wr,Ea,o0,Is,Qi,l0,c0=function(){return An||typeof window!="undefined"&&(An=window.gsap)&&An.registerPlugin&&An},u0=1,Ta=[],Ze=[],es=[],tl=Date.now,Lf=function(e,t){return t},Eb=function(){var e=Ea.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,Ze),i.push.apply(i,es),Ze=n,es=i,Lf=function(a,o){return t[a](o)}},Ds=function(e,t){return~es.indexOf(e)&&es[es.indexOf(e)+1][t]},nl=function(e){return!!~o0.indexOf(e)},Zn=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:i!==!1,capture:!!r})},Kn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},nu="scrollLeft",iu="scrollTop",Df=function(){return Is&&Is.isPressed||Ze.cache++},ru=function(e,t){var n=function i(r){if(r||r===0){u0&&ui.history.scrollRestoration!=="manual"&&(ui.history.scrollRestoration="manual");var a=Is&&Is.isPressed;r=i.v=Math.round(r)||(Is&&Is.iOS?1:0),e(r),i.cacheID=Ze.cache,a&&Lf("ss",r)}else(t||Ze.cache!==i.cacheID||Lf("ref"))&&(i.cacheID=Ze.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},On={s:nu,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:ru(function(s){return arguments.length?ui.scrollTo(s,on.sc()):ui.pageXOffset||hr[nu]||dr[nu]||wa[nu]||0})},on={s:iu,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:On,sc:ru(function(s){return arguments.length?ui.scrollTo(On.sc(),s):ui.pageYOffset||hr[iu]||dr[iu]||wa[iu]||0})},Jn=function(e,t){return(t&&t._ctx&&t._ctx.selector||An.utils.toArray)(e)[0]||(typeof e=="string"&&An.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Ab=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Ls=function(e,t){var n=t.s,i=t.sc;nl(e)&&(e=hr.scrollingElement||dr);var r=Ze.indexOf(e),a=i===on.sc?1:2;!~r&&(r=Ze.push(e)-1),Ze[r+a]||Zn(e,"scroll",Df);var o=Ze[r+a],l=o||(Ze[r+a]=ru(Ds(e,n),!0)||(nl(e)?i:ru(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,o||(l.smooth=An.getProperty(e,"scrollBehavior")==="smooth"),l},au=function(e,t,n){var i=e,r=e,a=tl(),o=a,l=t||50,c=Math.max(500,l*3),u=function(p,g){var m=tl();g||m-a>l?(r=i,i=p,o=a,a=m):n?i+=p:i=r+(p-r)/(m-o)*(a-o)},f=function(){r=i=n?0:i,o=a=0},d=function(p){var g=o,m=r,_=tl();return(p||p===0)&&p!==i&&u(p),a===o||_-o>c?0:(i+(n?m:-m))/((n?_:a)-g)*1e3};return{update:u,reset:f,getVelocity:d}},el=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},r0=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},h0=function(){Ea=An.core.globals().ScrollTrigger,Ea&&Ea.core&&Eb()},d0=function(e){return An=e||c0(),!su&&An&&typeof document!="undefined"&&document.body&&(ui=window,hr=document,dr=hr.documentElement,wa=hr.body,o0=[ui,hr,dr,wa],wb=An.utils.clamp,l0=An.core.context||function(){},Wr="onpointerenter"in wa?"pointer":"mouse",a0=Jt.isTouch=ui.matchMedia&&ui.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ui||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Qi=Jt.eventTypes=("ontouchstart"in dr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in dr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return u0=0},500),su=1),Ea||h0(),su};On.op=on;Ze.cache=0;var Jt=(function(){function s(t){this.init(t)}var e=s.prototype;return e.init=function(n){su||d0(An)||console.warn("Please gsap.registerPlugin(Observer)"),Ea||h0();var i=n.tolerance,r=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,d=n.onStopDelay,h=n.ignore,p=n.wheelSpeed,g=n.event,m=n.onDragStart,_=n.onDragEnd,y=n.onDrag,b=n.onPress,v=n.onRelease,M=n.onRight,E=n.onLeft,x=n.onUp,S=n.onDown,k=n.onChangeX,C=n.onChangeY,N=n.onChange,L=n.onToggleX,D=n.onToggleY,A=n.onHover,U=n.onHoverEnd,z=n.onMove,O=n.ignoreCheck,j=n.isNormalizer,G=n.onGestureStart,P=n.onGestureEnd,J=n.onWheel,Me=n.onEnable,Oe=n.onDisable,$=n.onClick,ce=n.scrollSpeed,ye=n.capture,ve=n.allowClicks,he=n.lockAxis,Ie=n.onLockAxis;this.target=o=Jn(o)||dr,this.vars=n,h&&(h=An.utils.toArray(h)),i=i||1e-9,r=r||0,p=p||1,ce=ce||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ui.getComputedStyle(wa).lineHeight)||22);var Be,Ae,qe,Le,Ue,xt,mt,K=this,st=0,nn=0,Rt=n.passive||!u&&n.passive!==!1,ut=Ls(o,On),qt=Ls(o,on),en=ut(),H=qt(),vt=~a.indexOf("touch")&&!~a.indexOf("pointer")&&Qi[0]==="pointerdown",gt=nl(o),Ve=o.ownerDocument||hr,de=[0,0,0],yt=[0,0,0],De=0,He=function(){return De=tl()},R=function(me,se){return(K.event=me)&&h&&Ab(me.target,h)||se&&vt&&me.pointerType!=="touch"||O&&O(me,se)},T=function(){K._vx.reset(),K._vy.reset(),Ae.pause(),f&&f(K)},W=function(){var me=K.deltaX=r0(de),se=K.deltaY=r0(yt),te=Math.abs(me)>=i,xe=Math.abs(se)>=i;N&&(te||xe)&&N(K,me,se,de,yt),te&&(M&&K.deltaX>0&&M(K),E&&K.deltaX<0&&E(K),k&&k(K),L&&K.deltaX<0!=st<0&&L(K),st=K.deltaX,de[0]=de[1]=de[2]=0),xe&&(S&&K.deltaY>0&&S(K),x&&K.deltaY<0&&x(K),C&&C(K),D&&K.deltaY<0!=nn<0&&D(K),nn=K.deltaY,yt[0]=yt[1]=yt[2]=0),(Le||qe)&&(z&&z(K),qe&&(m&&qe===1&&m(K),y&&y(K),qe=0),Le=!1),xt&&!(xt=!1)&&Ie&&Ie(K),Ue&&(J(K),Ue=!1),Be=0},re=function(me,se,te){de[te]+=me,yt[te]+=se,K._vx.update(me),K._vy.update(se),c?Be||(Be=requestAnimationFrame(W)):W()},ie=function(me,se){he&&!mt&&(K.axis=mt=Math.abs(me)>Math.abs(se)?"x":"y",xt=!0),mt!=="y"&&(de[2]+=me,K._vx.update(me,!0)),mt!=="x"&&(yt[2]+=se,K._vy.update(se,!0)),c?Be||(Be=requestAnimationFrame(W)):W()},ue=function(me){if(!R(me,1)){me=el(me,u);var se=me.clientX,te=me.clientY,xe=se-K.x,ne=te-K.y,we=K.isDragging;K.x=se,K.y=te,(we||(xe||ne)&&(Math.abs(K.startX-se)>=r||Math.abs(K.startY-te)>=r))&&(qe||(qe=we?2:1),we||(K.isDragging=!0),ie(xe,ne))}},_e=K.onPress=function(ae){R(ae,1)||ae&&ae.button||(K.axis=mt=null,Ae.pause(),K.isPressed=!0,ae=el(ae),st=nn=0,K.startX=K.x=ae.clientX,K.startY=K.y=ae.clientY,K._vx.reset(),K._vy.reset(),Zn(j?o:Ve,Qi[1],ue,Rt,!0),K.deltaX=K.deltaY=0,b&&b(K))},X=K.onRelease=function(ae){if(!R(ae,1)){Kn(j?o:Ve,Qi[1],ue,!0);var me=!isNaN(K.y-K.startY),se=K.isDragging,te=se&&(Math.abs(K.x-K.startX)>3||Math.abs(K.y-K.startY)>3),xe=el(ae);!te&&me&&(K._vx.reset(),K._vy.reset(),u&&ve&&An.delayedCall(.08,function(){if(tl()-De>300&&!ae.defaultPrevented){if(ae.target.click)ae.target.click();else if(Ve.createEvent){var ne=Ve.createEvent("MouseEvents");ne.initMouseEvent("click",!0,!0,ui,1,xe.screenX,xe.screenY,xe.clientX,xe.clientY,!1,!1,!1,!1,0,null),ae.target.dispatchEvent(ne)}}})),K.isDragging=K.isGesturing=K.isPressed=!1,f&&se&&!j&&Ae.restart(!0),qe&&W(),_&&se&&_(K),v&&v(K,te)}},ee=function(me){return me.touches&&me.touches.length>1&&(K.isGesturing=!0)&&G(me,K.isDragging)},le=function(){return(K.isGesturing=!1)||P(K)},I=function(me){if(!R(me)){var se=ut(),te=qt();re((se-en)*ce,(te-H)*ce,1),en=se,H=te,f&&Ae.restart(!0)}},Q=function(me){if(!R(me)){me=el(me,u),J&&(Ue=!0);var se=(me.deltaMode===1?l:me.deltaMode===2?ui.innerHeight:1)*p;re(me.deltaX*se,me.deltaY*se,0),f&&!j&&Ae.restart(!0)}},Z=function(me){if(!R(me)){var se=me.clientX,te=me.clientY,xe=se-K.x,ne=te-K.y;K.x=se,K.y=te,Le=!0,f&&Ae.restart(!0),(xe||ne)&&ie(xe,ne)}},fe=function(me){K.event=me,A(K)},oe=function(me){K.event=me,U(K)},pe=function(me){return R(me)||el(me,u)&&$(K)};Ae=K._dc=An.delayedCall(d||.25,T).pause(),K.deltaX=K.deltaY=0,K._vx=au(0,50,!0),K._vy=au(0,50,!0),K.scrollX=ut,K.scrollY=qt,K.isDragging=K.isGesturing=K.isPressed=!1,l0(this),K.enable=function(ae){return K.isEnabled||(Zn(gt?Ve:o,"scroll",Df),a.indexOf("scroll")>=0&&Zn(gt?Ve:o,"scroll",I,Rt,ye),a.indexOf("wheel")>=0&&Zn(o,"wheel",Q,Rt,ye),(a.indexOf("touch")>=0&&a0||a.indexOf("pointer")>=0)&&(Zn(o,Qi[0],_e,Rt,ye),Zn(Ve,Qi[2],X),Zn(Ve,Qi[3],X),ve&&Zn(o,"click",He,!0,!0),$&&Zn(o,"click",pe),G&&Zn(Ve,"gesturestart",ee),P&&Zn(Ve,"gestureend",le),A&&Zn(o,Wr+"enter",fe),U&&Zn(o,Wr+"leave",oe),z&&Zn(o,Wr+"move",Z)),K.isEnabled=!0,K.isDragging=K.isGesturing=K.isPressed=Le=qe=!1,K._vx.reset(),K._vy.reset(),en=ut(),H=qt(),ae&&ae.type&&_e(ae),Me&&Me(K)),K},K.disable=function(){K.isEnabled&&(Ta.filter(function(ae){return ae!==K&&nl(ae.target)}).length||Kn(gt?Ve:o,"scroll",Df),K.isPressed&&(K._vx.reset(),K._vy.reset(),Kn(j?o:Ve,Qi[1],ue,!0)),Kn(gt?Ve:o,"scroll",I,ye),Kn(o,"wheel",Q,ye),Kn(o,Qi[0],_e,ye),Kn(Ve,Qi[2],X),Kn(Ve,Qi[3],X),Kn(o,"click",He,!0),Kn(o,"click",pe),Kn(Ve,"gesturestart",ee),Kn(Ve,"gestureend",le),Kn(o,Wr+"enter",fe),Kn(o,Wr+"leave",oe),Kn(o,Wr+"move",Z),K.isEnabled=K.isPressed=K.isDragging=!1,Oe&&Oe(K))},K.kill=K.revert=function(){K.disable();var ae=Ta.indexOf(K);ae>=0&&Ta.splice(ae,1),Is===K&&(Is=0)},Ta.push(K),j&&nl(o)&&(Is=K),K.enable(g)},Tb(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();Jt.version="3.15.1";Jt.create=function(s){return new Jt(s)};Jt.register=d0;Jt.getAll=function(){return Ta.slice()};Jt.getById=function(s){return Ta.filter(function(e){return e.vars.id===s})[0]};c0()&&An.registerPlugin(Jt);var Ce,Pa,tt,At,Si,Tt,Yf,Su,ml,cl,sl,ou,Un,wu,Hf,ei,f0,p0,ka,P0,Nf,k0,Qn,Gf,I0,L0,fr,Vf,jf,Ia,Kf,pr,Wf,Of,lu=1,Fn=Date.now,Uf=Fn(),Bi=0,rl=0,m0=function(e,t,n){var i=bi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},g0=function(e,t){return t&&(!bi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Cb=function s(){return rl&&requestAnimationFrame(s)},_0=function(){return wu=1},x0=function(){return wu=0},fs=function(e){return e},al=function(e){return Math.round(e*1e5)/1e5||0},D0=function(){return typeof window!="undefined"},N0=function(){return Ce||D0()&&(Ce=window.gsap)&&Ce.registerPlugin&&Ce},Kr=function(e){return!!~Yf.indexOf(e)},O0=function(e){return(e==="Height"?Kf:tt["inner"+e])||Si["client"+e]||Tt["client"+e]},U0=function(e){return Ds(e,"getBoundingClientRect")||(Kr(e)?function(){return bu.width=tt.innerWidth,bu.height=Kf,bu}:function(){return Ns(e)})},Rb=function(e,t,n){var i=n.d,r=n.d2,a=n.a;return(a=Ds(e,"getBoundingClientRect"))?function(){return a()[i]}:function(){return(t?O0(r):e["client"+r])||0}},Pb=function(e,t){return!t||~es.indexOf(e)?U0(e):function(){return bu}},ps=function(e,t){var n=t.s,i=t.d2,r=t.d,a=t.a;return Math.max(0,(n="scroll"+i)&&(a=Ds(e,n))?a()-U0(e)()[r]:Kr(e)?(Si[n]||Tt[n])-O0(i):e[n]-e["offset"+i])},cu=function(e,t){for(var n=0;n<ka.length;n+=3)(!t||~t.indexOf(ka[n+1]))&&e(ka[n],ka[n+1],ka[n+2])},bi=function(e){return typeof e=="string"},Bn=function(e){return typeof e=="function"},ol=function(e){return typeof e=="number"},Xr=function(e){return typeof e=="object"},il=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Aa=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Ca=Math.abs,F0="left",B0="top",Zf="right",Jf="bottom",$r="width",Yr="height",ul="Right",hl="Left",dl="Top",fl="Bottom",ln="padding",Ui="margin",Da="Width",Qf="Height",pn="px",Fi=function(e){return tt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},kb=function(e){var t=Fi(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},y0=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Ns=function(e,t){var n=t&&Fi(e)[Hf]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ce.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Mu=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},z0=function(e){var t=[],n=e.labels,i=e.duration(),r;for(r in n)t.push(n[r]/i);return t},Ib=function(e){return function(t){return Ce.utils.snap(z0(e),t)}},ep=function(e){var t=Ce.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,r){return i-r});return n?function(i,r,a){a===void 0&&(a=.001);var o;if(!r)return t(i);if(r>0){for(i-=a,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=a;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,r,a){a===void 0&&(a=.001);var o=t(i);return!r||Math.abs(o-i)<a||o-i<0==r<0?o:t(r<0?i-e:i+e)}},Lb=function(e){return function(t,n){return ep(z0(e))(t,n.direction)}},uu=function(e,t,n,i){return n.split(",").forEach(function(r){return e(t,r,i)})},bn=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:!i,capture:!!r})},vn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},hu=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},v0={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},du={toggleActions:"play",anticipatePin:0},Tu={top:0,left:0,center:.5,bottom:1,right:1},_u=function(e,t){if(bi(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Tu?Tu[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},fu=function(e,t,n,i,r,a,o,l){var c=r.startColor,u=r.endColor,f=r.fontSize,d=r.indent,h=r.fontWeight,p=At.createElement("div"),g=Kr(n)||Ds(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,_=g?Tt:n.tagName==="IFRAME"?n.contentDocument.body:n,y=e.indexOf("start")!==-1,b=y?c:u,v="border-color:"+b+";font-size:"+f+";color:"+b+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&g?"fixed;":"absolute;"),(m||l||!g)&&(v+=(i===on?Zf:Jf)+":"+(a+parseFloat(d))+"px;"),o&&(v+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),p._isStart=y,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=v,p.innerText=t||t===0?e+"-"+t:e,_.children[0]?_.insertBefore(p,_.children[0]):_.appendChild(p),p._offset=p["offset"+i.op.d2],xu(p,0,i,y),p},xu=function(e,t,n,i){var r={display:"block"},a=n[i?"os2":"p2"],o=n[i?"p2":"os2"];e._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+a+Da]=1,r["border"+o+Da]=0,r[n.p]=t+"px",Ce.set(e,r)},et=[],Xf={},gl,b0=function(){return Fn()-Bi>34&&(gl||(gl=requestAnimationFrame(Os)))},Ra=function(){(!Qn||!Qn.isPressed||Qn.startX>Tt.clientWidth)&&(Ze.cache++,Qn?gl||(gl=requestAnimationFrame(Os)):Os(),Bi||Jr("scrollStart"),Bi=Fn())},Ff=function(){L0=tt.innerWidth,I0=tt.innerHeight},ll=function(e){Ze.cache++,(e===!0||!Un&&!k0&&!At.fullscreenElement&&!At.webkitFullscreenElement&&(!Gf||L0!==tt.innerWidth||Math.abs(tt.innerHeight-I0)>tt.innerHeight*.25))&&Su.restart(!0)},Zr={},Db=[],H0=function s(){return vn(je,"scrollEnd",s)||qr(!0)},Jr=function(e){return Zr[e]&&Zr[e].map(function(t){return t()})||Db},vi=[],G0=function(e){for(var t=0;t<vi.length;t+=5)(!e||vi[t+4]&&vi[t+4].query===e)&&(vi[t].style.cssText=vi[t+1],vi[t].getBBox&&vi[t].setAttribute("transform",vi[t+2]||""),vi[t+3].uncache=1)},V0=function(){Ze.cache++,Ze.forEach(function(e){return Bn(e)&&(e.rec=e())})},tp=function(e,t){var n;for(ei=0;ei<et.length;ei++)n=et[ei],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));pr=!0,t&&G0(t),t||Jr("revert")},W0=function(e,t){Ze.cache++,(t||!ti)&&Ze.forEach(function(n){return Bn(n)&&n.cacheID++&&(n.rec=0)}),bi(e)&&(jf=e,tt.history.scrollRestoration!==e&&(tt.history.scrollRestoration=e))},ti,jr=0,S0,Nb=function(){if(S0!==jr){var e=S0=jr;requestAnimationFrame(function(){return e===jr&&qr(!0)})}},X0=function(){Tt.appendChild(Ia),Kf=!Qn&&Ia.offsetHeight||tt.innerHeight,Tt.removeChild(Ia)},M0=function(e){return ml(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},qr=function(e,t){if(Si=At.documentElement,Tt=At.body,Yf=[tt,At,Si,Tt],Bi&&!e&&!pr){bn(je,"scrollEnd",H0);return}X0(),ti=je.isRefreshing=!0,pr||V0();var n=Jr("refreshInit");P0&&je.sort(),t||tp(),Ze.forEach(function(i){Bn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),et.slice(0).forEach(function(i){return i.refresh()}),pr=!1,et.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",a=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-a),i.refresh()}}),Wf=1,M0(!0),et.forEach(function(i){var r=ps(i.scroller,i._dir),a=i.vars.end==="max"||i._endClamp&&i.end>r,o=i._startClamp&&i.start>=r;(a||o)&&i.setPositions(o?r-1:i.start,a?Math.max(o?r:i.start+1,r):i.end,!0)}),M0(!1),Wf=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),Ze.forEach(function(i){Bn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),W0(jf,1),Su.pause(),jr++,ti=2,Os(2),et.forEach(function(i){return Bn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),ti=je.isRefreshing=!1,Jr("refresh")},qf=0,yu=1,pl,Os=function(e){if(e===2||!ti&&!pr){je.isUpdating=!0,pl&&pl.update(0);var t=et.length,n=Fn(),i=n-Uf>=50,r=t&&et[0].scroll();if(yu=qf>r?-1:1,ti||(qf=r),i&&(Bi&&!wu&&n-Bi>200&&(Bi=0,Jr("scrollEnd")),sl=Uf,Uf=n),yu<0){for(ei=t;ei-- >0;)et[ei]&&et[ei].update(0,i);yu=1}else for(ei=0;ei<t;ei++)et[ei]&&et[ei].update(0,i);je.isUpdating=!1}gl=0},$f=[F0,B0,Jf,Zf,Ui+fl,Ui+ul,Ui+dl,Ui+hl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],vu=$f.concat([$r,Yr,"boxSizing","max"+Da,"max"+Qf,"position",Ui,ln,ln+dl,ln+ul,ln+fl,ln+hl]),Ob=function(e,t,n){La(n);var i=e._gsap;if(i.spacerIsNative)La(i.spacerState);else if(e._gsap.swappedIn){var r=t.parentNode;r&&(r.insertBefore(e,t),r.removeChild(t))}e._gsap.swappedIn=!1},Bf=function(e,t,n,i){if(!e._gsap.swappedIn){for(var r=$f.length,a=t.style,o=e.style,l;r--;)l=$f[r],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[Jf]=o[Zf]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[$r]=Mu(e,On)+pn,a[Yr]=Mu(e,on)+pn,a[ln]=o[Ui]=o[B0]=o[F0]="0",La(i),o[$r]=o["max"+Da]=n[$r],o[Yr]=o["max"+Qf]=n[Yr],o[ln]=n[ln],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Ub=/([A-Z])/g,La=function(e){if(e){var t=e.t.style,n=e.length,i=0,r,a;for((e.t._gsap||Ce.core.getCache(e.t)).uncache=1;i<n;i+=2)a=e[i+1],r=e[i],a?t[r]=a:t[r]&&t.removeProperty(r.replace(Ub,"-$1").toLowerCase())}},pu=function(e){for(var t=vu.length,n=e.style,i=[],r=0;r<t;r++)i.push(vu[r],n[vu[r]]);return i.t=e,i},Fb=function(e,t,n){for(var i=[],r=e.length,a=n?8:0,o;a<r;a+=2)o=e[a],i.push(o,o in t?t[o]:e[a+1]);return i.t=e.t,i},bu={left:0,top:0},T0=function(e,t,n,i,r,a,o,l,c,u,f,d,h,p){Bn(e)&&(e=e(l)),bi(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?_u("0"+e.substr(3),n):0));var g=h?h.time():0,m,_,y;if(h&&h.seek(0),isNaN(e)||(e=+e),ol(e))h&&(e=Ce.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,d,e)),o&&xu(o,n,i,!0);else{Bn(t)&&(t=t(l));var b=(e||"0").split(" "),v,M,E,x;y=Jn(t,l)||Tt,v=Ns(y)||{},(!v||!v.left&&!v.top)&&Fi(y).display==="none"&&(x=y.style.display,y.style.display="block",v=Ns(y),x?y.style.display=x:y.style.removeProperty("display")),M=_u(b[0],v[i.d]),E=_u(b[1]||"0",n),e=v[i.p]-c[i.p]-u+M+r-E,o&&xu(o,E,i,n-E<20||o._isStart&&E>20),n-=n-E}if(p&&(l[p]=e||-.001,e<0&&(e=0)),a){var S=e+n,k=a._isStart;m="scroll"+i.d2,xu(a,S,i,k&&S>20||!k&&(f?Math.max(Tt[m],Si[m]):a.parentNode[m])<=S+1),f&&(c=Ns(o),f&&(a.style[i.op.p]=c[i.op.p]-i.op.m-a._offset+pn))}return h&&y&&(m=Ns(y),h.seek(d),_=Ns(y),h._caScrollDist=m[i.p]-_[i.p],e=e/h._caScrollDist*d),h&&h.seek(g),h?e:Math.round(e)},Bb=/(webkit|moz|length|cssText|inset)/i,w0=function(e,t,n,i){if(e.parentNode!==t){var r=e.style,a,o;if(t===Tt){e._stOrig=r.cssText,o=Fi(e);for(a in o)!+a&&!Bb.test(a)&&o[a]&&typeof r[a]=="string"&&a!=="0"&&(r[a]=o[a]);r.top=n,r.left=i}else r.cssText=e._stOrig;Ce.core.getCache(e).uncache=1,t.appendChild(e)}},q0=function(e,t,n){var i=t,r=i;return function(a){var o=Math.round(e());return o!==i&&o!==r&&Math.abs(o-i)>3&&Math.abs(o-r)>3&&(a=o,n&&n()),r=i,i=Math.round(a),i}},mu=function(e,t,n){var i={};i[t.p]="+="+n,Ce.set(e,i)},E0=function(e,t){var n=Ls(e,t),i="_scroll"+t.p2,r=function a(o,l,c,u,f){var d=a.tween,h=l.onComplete,p={};c=c||n();var g=q0(n,c,function(){d.kill(),a.tween=0});return f=u&&f||0,u=u||o-c,d&&d.kill(),l[i]=o,l.inherit=!1,l.modifiers=p,p[i]=function(){return g(c+u*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){Ze.cache++,a.tween&&Os()},l.onComplete=function(){a.tween=0,h&&h.call(d)},d=a.tween=Ce.to(e,l),d};return e[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},bn(e,"wheel",n.wheelHandler),je.isTouch&&bn(e,"touchmove",n.wheelHandler),r},je=(function(){function s(t,n){Pa||s.register(Ce)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Vf(this),this.init(t,n)}var e=s.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!rl){this.update=this.refresh=this.kill=fs;return}n=y0(bi(n)||ol(n)||n.nodeType?{trigger:n}:n,du);var r=n,a=r.onUpdate,o=r.toggleClass,l=r.id,c=r.onToggle,u=r.onRefresh,f=r.scrub,d=r.trigger,h=r.pin,p=r.pinSpacing,g=r.invalidateOnRefresh,m=r.anticipatePin,_=r.onScrubComplete,y=r.onSnapComplete,b=r.once,v=r.snap,M=r.pinReparent,E=r.pinSpacer,x=r.containerAnimation,S=r.fastScrollEnd,k=r.preventOverlaps,C=n.horizontal||n.containerAnimation&&n.horizontal!==!1?On:on,N=!f&&f!==0,L=Jn(n.scroller||tt),D=Ce.core.getCache(L),A=Kr(L),U=("pinType"in n?n.pinType:Ds(L,"pinType")||A&&"fixed")==="fixed",z=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],O=N&&n.toggleActions.split(" "),j="markers"in n?n.markers:du.markers,G=A?0:parseFloat(Fi(L)["border"+C.p2+Da])||0,P=this,J=n.onRefreshInit&&function(){return n.onRefreshInit(P)},Me=Rb(L,A,C),Oe=Pb(L,A),$=0,ce=0,ye=0,ve=Ls(L,C),he,Ie,Be,Ae,qe,Le,Ue,xt,mt,K,st,nn,Rt,ut,qt,en,H,vt,gt,Ve,de,yt,De,He,R,T,W,re,ie,ue,_e,X,ee,le,I,Q,Z,fe,oe;if(P._startClamp=P._endClamp=!1,P._dir=C,m*=45,P.scroller=L,P.scroll=x?x.time.bind(x):ve,Ae=ve(),pr&&ve.rec==null&&(ve.rec=Ae),P.vars=n,i=i||n.animation,"refreshPriority"in n&&(P0=1,n.refreshPriority===-9999&&(pl=P)),D.tweenScroll=D.tweenScroll||{top:E0(L,on),left:E0(L,On)},P.tweenTo=he=D.tweenScroll[C.p],P.scrubDuration=function(te){ee=ol(te)&&te,ee?X?X.duration(te):X=Ce.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ee,paused:!0,onComplete:function(){return _&&_(P)}}):(X&&X.progress(1).kill(),X=0)},i&&(i.vars.lazy=!1,i._initted&&!P.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),P.animation=i.pause(),i.scrollTrigger=P,P.scrubDuration(f),ue=0,l||(l=i.vars.id)),v&&((!Xr(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in Tt.style&&Ce.set(A?[Tt,Si]:L,{scrollBehavior:"auto"}),Ze.forEach(function(te){return Bn(te)&&te.target===(A?At.scrollingElement||Si:L)&&(te.smooth=!1)}),Be=Bn(v.snapTo)?v.snapTo:v.snapTo==="labels"?Ib(i):v.snapTo==="labelsDirectional"?Lb(i):v.directional!==!1?function(te,xe){return ep(v.snapTo)(te,Fn()-ce<500?0:xe.direction)}:Ce.utils.snap(v.snapTo),le=v.duration||{min:.1,max:2},le=Xr(le)?cl(le.min,le.max):cl(le,le),I=Ce.delayedCall(v.delay||ee/2||.1,function(){var te=ve(),xe=Fn()-ce<500,ne=he.tween;if((xe||Math.abs(P.getVelocity())<10)&&!ne&&!wu&&$!==te){var we=(te-Le)/ut,rt=i&&!N?i.totalProgress():we,$e=xe?0:(rt-_e)/(Fn()-sl)*1e3||0,Ot=Ce.utils.clamp(-we,1-we,Ca($e/2)*$e/.185),sn=we+(v.inertia===!1?0:Ot),Ut,Pt,Mt=v,un=Mt.onStart,kt=Mt.onInterrupt,Pn=Mt.onComplete;if(Ut=Be(sn,P),ol(Ut)||(Ut=sn),Pt=Math.max(0,Math.round(Le+Ut*ut)),te<=Ue&&te>=Le&&Pt!==te){if(ne&&!ne._initted&&ne.data<=Ca(Pt-te))return;v.inertia===!1&&(Ot=Ut-we),he(Pt,{duration:le(Ca(Math.max(Ca(sn-rt),Ca(Ut-rt))*.185/$e/.05||0)),ease:v.ease||"power3",data:Ca(Pt-te),onInterrupt:function(){return I.restart(!0)&&kt&&Aa(P,kt)},onComplete:function(){P.update(),$=ve(),i&&!N&&(X?X.resetTo("totalProgress",Ut,i._tTime/i._tDur):i.progress(Ut)),ue=_e=i&&!N?i.totalProgress():P.progress,y&&y(P),Pn&&Aa(P,Pn)}},te,Ot*ut,Pt-te-Ot*ut),un&&Aa(P,un,he.tween)}}else P.isActive&&$!==te&&I.restart(!0)}).pause()),l&&(Xf[l]=P),d=P.trigger=Jn(d||h!==!0&&h),oe=d&&d._gsap&&d._gsap.stRevert,oe&&(oe=oe(P)),h=h===!0?d:Jn(h),bi(o)&&(o={targets:d,className:o}),h&&(p===!1||p===Ui||(p=!p&&h.parentNode&&h.parentNode.style&&Fi(h.parentNode).display==="flex"?!1:ln),P.pin=h,Ie=Ce.core.getCache(h),Ie.spacer?qt=Ie.pinState:(E&&(E=Jn(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),Ie.spacerIsNative=!!E,E&&(Ie.spacerState=pu(E))),Ie.spacer=vt=E||At.createElement("div"),vt.classList.add("pin-spacer"),l&&vt.classList.add("pin-spacer-"+l),Ie.pinState=qt=pu(h)),n.force3D!==!1&&Ce.set(h,{force3D:!0}),P.spacer=vt=Ie.spacer,ie=Fi(h),He=ie[p+C.os2],Ve=Ce.getProperty(h),de=Ce.quickSetter(h,C.a,pn),Bf(h,vt,ie),H=pu(h)),j){nn=Xr(j)?y0(j,v0):v0,K=fu("scroller-start",l,L,C,nn,0),st=fu("scroller-end",l,L,C,nn,0,K),gt=K["offset"+C.op.d2];var pe=Jn(Ds(L,"content")||L);xt=this.markerStart=fu("start",l,pe,C,nn,gt,0,x),mt=this.markerEnd=fu("end",l,pe,C,nn,gt,0,x),x&&(fe=Ce.quickSetter([xt,mt],C.a,pn)),!U&&!(es.length&&Ds(L,"fixedMarkers")===!0)&&(kb(A?Tt:L),Ce.set([K,st],{force3D:!0}),T=Ce.quickSetter(K,C.a,pn),re=Ce.quickSetter(st,C.a,pn))}if(x){var ae=x.vars.onUpdate,me=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){P.update(0,0,1),ae&&ae.apply(x,me||[])})}if(P.previous=function(){return et[et.indexOf(P)-1]},P.next=function(){return et[et.indexOf(P)+1]},P.revert=function(te,xe){if(!xe)return P.kill(!0);var ne=te!==!1||!P.enabled,we=Un;ne!==P.isReverted&&(ne&&(Q=Math.max(ve(),P.scroll.rec||0),ye=P.progress,Z=i&&i.progress()),xt&&[xt,mt,K,st].forEach(function(rt){return rt.style.display=ne?"none":"block"}),ne&&(Un=P,P.update(ne)),h&&(!M||!P.isActive)&&(ne?Ob(h,vt,qt):Bf(h,vt,Fi(h),R)),ne||P.update(ne),Un=we,P.isReverted=ne)},P.refresh=function(te,xe,ne,we){if(!((Un||!P.enabled)&&!xe)){if(h&&te&&Bi){bn(s,"scrollEnd",H0);return}!ti&&J&&J(P),Un=P,he.tween&&!ne&&(he.tween.kill(),he.tween=0),X&&X.pause(),g&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(V){return V.vars.immediateRender&&V.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var rt=Me(),$e=Oe(),Ot=x?x.duration():ps(L,C),sn=ut<=.01||!ut,Ut=0,Pt=we||0,Mt=Xr(ne)?ne.end:n.end,un=n.endTrigger||d,kt=Xr(ne)?ne.start:n.start||(n.start===0||!d?0:h?"0 0":"0 100%"),Pn=P.pinnedContainer=n.pinnedContainer&&Jn(n.pinnedContainer,P),pi=d&&Math.max(0,et.indexOf(P))||0,$t=pi,rn,hn,mi,fa,dn,Yt,Ii,Fo,Nc,Qs,w,B,Y;for(j&&Xr(ne)&&(B=Ce.getProperty(K,C.p),Y=Ce.getProperty(st,C.p));$t-- >0;)Yt=et[$t],Yt.end||Yt.refresh(0,1)||(Un=P),Ii=Yt.pin,Ii&&(Ii===d||Ii===h||Ii===Pn)&&!Yt.isReverted&&(Qs||(Qs=[]),Qs.unshift(Yt),Yt.revert(!0,!0)),Yt!==et[$t]&&(pi--,$t--);for(Bn(kt)&&(kt=kt(P)),kt=m0(kt,"start",P),Le=T0(kt,d,rt,C,ve(),xt,K,P,$e,G,U,Ot,x,P._startClamp&&"_startClamp")||(h?-.001:0),Bn(Mt)&&(Mt=Mt(P)),bi(Mt)&&!Mt.indexOf("+=")&&(~Mt.indexOf(" ")?Mt=(bi(kt)?kt.split(" ")[0]:"")+Mt:(Ut=_u(Mt.substr(2),rt),Mt=bi(kt)?kt:(x?Ce.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Le):Le)+Ut,un=d)),Mt=m0(Mt,"end",P),Ue=Math.max(Le,T0(Mt||(un?"100% 0":Ot),un,rt,C,ve()+Ut,mt,st,P,$e,G,U,Ot,x,P._endClamp&&"_endClamp"))||-.001,Ut=0,$t=pi;$t--;)Yt=et[$t]||{},Ii=Yt.pin,Ii&&Yt.start-Yt._pinPush<=Le&&!x&&Yt.end>0&&(rn=Yt.end-(P._startClamp?Math.max(0,Yt.start):Yt.start),(Ii===d&&Yt.start-Yt._pinPush<Le||Ii===Pn)&&isNaN(kt)&&(Ut+=rn*(1-Yt.progress)),Ii===h&&(Pt+=rn));if(Le+=Ut,Ue+=Ut,P._startClamp&&(P._startClamp+=Ut),P._endClamp&&!ti&&(P._endClamp=Ue||-.001,Ue=Math.min(Ue,ps(L,C))),ut=Ue-Le||(Le-=.01)&&.001,sn&&(ye=Ce.utils.clamp(0,1,Ce.utils.normalize(Le,Ue,Q))),P._pinPush=Pt,xt&&Ut&&(rn={},rn[C.a]="+="+Ut,Pn&&(rn[C.p]="-="+ve()),Ce.set([xt,mt],rn)),h&&!(Wf&&P.end>=ps(L,C)))rn=Fi(h),fa=C===on,mi=ve(),yt=parseFloat(Ve(C.a))+Pt,!Ot&&Ue>1&&(w=(A?At.scrollingElement||Si:L).style,w={style:w,value:w["overflow"+C.a.toUpperCase()]},A&&Fi(Tt)["overflow"+C.a.toUpperCase()]!=="scroll"&&(w.style["overflow"+C.a.toUpperCase()]="scroll")),Bf(h,vt,rn),H=pu(h),hn=Ns(h,!0),Fo=U&&Ls(L,fa?On:on)(),p?(R=[p+C.os2,ut+Pt+pn],R.t=vt,$t=p===ln?Mu(h,C)+ut+Pt:0,$t&&(R.push(C.d,$t+pn),vt.style.flexBasis!=="auto"&&(vt.style.flexBasis=$t+pn)),La(R),Pn&&et.forEach(function(V){V.pin===Pn&&V.vars.pinSpacing!==!1&&(V._subPinOffset=!0)}),U&&ve(Q)):($t=Mu(h,C),$t&&vt.style.flexBasis!=="auto"&&(vt.style.flexBasis=$t+pn)),U&&(dn={top:hn.top+(fa?mi-Le:Fo)+pn,left:hn.left+(fa?Fo:mi-Le)+pn,boxSizing:"border-box",position:"fixed"},dn[$r]=dn["max"+Da]=Math.ceil(hn.width)+pn,dn[Yr]=dn["max"+Qf]=Math.ceil(hn.height)+pn,dn[Ui]=dn[Ui+dl]=dn[Ui+ul]=dn[Ui+fl]=dn[Ui+hl]="0",dn[ln]=rn[ln],dn[ln+dl]=rn[ln+dl],dn[ln+ul]=rn[ln+ul],dn[ln+fl]=rn[ln+fl],dn[ln+hl]=rn[ln+hl],en=Fb(qt,dn,M),ti&&ve(0)),i?(Nc=i._initted,Nf(1),i.render(i.duration(),!0,!0),De=Ve(C.a)-yt+ut+Pt,W=Math.abs(ut-De)>1,U&&W&&en.splice(en.length-2,2),i.render(0,!0,!0),Nc||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Nf(0)):De=ut,w&&(w.value?w.style["overflow"+C.a.toUpperCase()]=w.value:w.style.removeProperty("overflow-"+C.a));else if(d&&ve()&&!x)for(hn=d.parentNode;hn&&hn!==Tt;)hn._pinOffset&&(Le-=hn._pinOffset,Ue-=hn._pinOffset),hn=hn.parentNode;Qs&&Qs.forEach(function(V){return V.revert(!1,!0)}),P.start=Le,P.end=Ue,Ae=qe=ti?Q:ve(),!x&&!ti&&!pr&&(Ae<Q&&ve(Q),P.scroll.rec=0),P.revert(!1,!0),ce=Fn(),I&&($=-1,I.restart(!0)),Un=0,i&&N&&(i._initted||Z)&&i.progress()!==Z&&i.progress(Z||0,!0).render(i.time(),!0,!0),(sn||ye!==P.progress||x||g||i&&!i._initted)&&(i&&!N&&(i._initted||ye||i.vars.immediateRender!==!1)&&i.totalProgress(x&&Le<-.001&&!ye?Ce.utils.normalize(Le,Ue,0):ye,!0),P.progress=sn||(Ae-Le)/ut===ye?0:ye),h&&p&&(vt._pinOffset=Math.round(P.progress*De)),X&&X.invalidate(),isNaN(B)||(B-=Ce.getProperty(K,C.p),Y-=Ce.getProperty(st,C.p),mu(K,C,B),mu(xt,C,B-(we||0)),mu(st,C,Y),mu(mt,C,Y-(we||0))),sn&&!ti&&P.update(),u&&!ti&&!Rt&&(Rt=!0,u(P),Rt=!1)}},P.getVelocity=function(){return(ve()-qe)/(Fn()-sl)*1e3||0},P.endAnimation=function(){il(P.callbackAnimation),i&&(X?X.progress(1):i.paused()?N||il(i,P.direction<0,1):il(i,i.reversed()))},P.labelToScroll=function(te){return i&&i.labels&&(Le||P.refresh()||Le)+i.labels[te]/i.duration()*ut||0},P.getTrailing=function(te){var xe=et.indexOf(P),ne=P.direction>0?et.slice(0,xe).reverse():et.slice(xe+1);return(bi(te)?ne.filter(function(we){return we.vars.preventOverlaps===te}):ne).filter(function(we){return P.direction>0?we.end<=Le:we.start>=Ue})},P.update=function(te,xe,ne){if(!(x&&!ne&&!te)){var we=ti===!0?Q:P.scroll(),rt=te?0:(we-Le)/ut,$e=rt<0?0:rt>1?1:rt||0,Ot=P.progress,sn,Ut,Pt,Mt,un,kt,Pn,pi;if(xe&&(qe=Ae,Ae=x?ve():we,v&&(_e=ue,ue=i&&!N?i.totalProgress():$e)),m&&h&&!Un&&!lu&&Bi&&(!$e&&Le<we+(we-qe)/(Fn()-sl)*m?$e=1e-4:$e===1&&Ue>we+(we-qe)/(Fn()-sl)*m&&($e=.9999)),$e!==Ot&&P.enabled){if(sn=P.isActive=!!$e&&$e<1,Ut=!!Ot&&Ot<1,kt=sn!==Ut,un=kt||!!$e!=!!Ot,P.direction=$e>Ot?1:-1,P.progress=$e,un&&!Un&&(Pt=$e&&!Ot?0:$e===1?1:Ot===1?2:3,N&&(Mt=!kt&&O[Pt+1]!=="none"&&O[Pt+1]||O[Pt],pi=i&&(Mt==="complete"||Mt==="reset"||Mt in i))),k&&(kt||pi)&&(pi||f||!i)&&(Bn(k)?k(P):P.getTrailing(k).forEach(function(mi){return mi.endAnimation()})),N||(X&&!Un&&!lu?(X._dp._time-X._start!==X._time&&X.render(X._dp._time-X._start),X.resetTo?X.resetTo("totalProgress",$e,i._tTime/i._tDur):(X.vars.totalProgress=$e,X.invalidate().restart())):i&&i.totalProgress($e,!!(Un&&(ce||te)))),h){if(te&&p&&(vt.style[p+C.os2]=He),!U)de(al(yt+De*$e));else if(un){if(Pn=!te&&$e>Ot&&Ue+1>we&&we+1>=ps(L,C),M)if(!te&&(sn||Pn)){var $t=Ns(h,!0),rn=we-Le;w0(h,Tt,$t.top+(C===on?rn:0)+pn,$t.left+(C===on?0:rn)+pn)}else w0(h,vt);La(sn||Pn?en:H),W&&$e<1&&sn||de(yt+($e===1&&!Pn?De:0))}}v&&!he.tween&&!Un&&!lu&&I.restart(!0),o&&(kt||b&&$e&&($e<1||!Of))&&ml(o.targets).forEach(function(mi){return mi.classList[sn||b?"add":"remove"](o.className)}),a&&!N&&!te&&a(P),un&&!Un?(N&&(pi&&(Mt==="complete"?i.pause().totalProgress(1):Mt==="reset"?i.restart(!0).pause():Mt==="restart"?i.restart(!0):i[Mt]()),a&&a(P)),(kt||!Of)&&(c&&kt&&Aa(P,c),z[Pt]&&Aa(P,z[Pt]),b&&($e===1?P.kill(!1,1):z[Pt]=0),kt||(Pt=$e===1?1:3,z[Pt]&&Aa(P,z[Pt]))),S&&!sn&&Math.abs(P.getVelocity())>(ol(S)?S:2500)&&(il(P.callbackAnimation),X?X.progress(1):il(i,Mt==="reverse"?1:!$e,1))):N&&a&&!Un&&a(P)}if(re){var hn=x?we/x.duration()*(x._caScrollDist||0):we;T(hn+(K._isFlipped?1:0)),re(hn)}fe&&fe(-we/x.duration()*(x._caScrollDist||0))}},P.enable=function(te,xe){P.enabled||(P.enabled=!0,bn(L,"resize",ll),A||bn(L,"scroll",Ra),J&&bn(s,"refreshInit",J),te!==!1&&(P.progress=ye=0,Ae=qe=$=ve()),xe!==!1&&P.refresh())},P.getTween=function(te){return te&&he?he.tween:X},P.setPositions=function(te,xe,ne,we){if(x){var rt=x.scrollTrigger,$e=x.duration(),Ot=rt.end-rt.start;te=rt.start+Ot*te/$e,xe=rt.start+Ot*xe/$e}P.refresh(!1,!1,{start:g0(te,ne&&!!P._startClamp),end:g0(xe,ne&&!!P._endClamp)},we),P.update()},P.adjustPinSpacing=function(te){if(R&&te){var xe=R.indexOf(C.d)+1;R[xe]=parseFloat(R[xe])+te+pn,R[1]=parseFloat(R[1])+te+pn,La(R)}},P.disable=function(te,xe){if(te!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,xe||X&&X.pause(),Q=0,Ie&&(Ie.uncache=1),J&&vn(s,"refreshInit",J),I&&(I.pause(),he.tween&&he.tween.kill()&&(he.tween=0)),!A)){for(var ne=et.length;ne--;)if(et[ne].scroller===L&&et[ne]!==P)return;vn(L,"resize",ll),A||vn(L,"scroll",Ra)}},P.kill=function(te,xe){P.disable(te,xe),X&&!xe&&X.kill(),l&&delete Xf[l];var ne=et.indexOf(P);ne>=0&&et.splice(ne,1),ne===ei&&yu>0&&ei--,ne=0,et.forEach(function(we){return we.scroller===P.scroller&&(ne=1)}),ne||ti||pr||(P.scroll.rec=0),i&&(i.scrollTrigger=null,te&&i.revert({kill:!1}),xe||i.kill()),xt&&[xt,mt,K,st].forEach(function(we){return we.parentNode&&we.parentNode.removeChild(we)}),pl===P&&(pl=0),h&&(Ie&&(Ie.uncache=1),ne=0,et.forEach(function(we){return we.pin===h&&ne++}),ne||(Ie.spacer=0)),n.onKill&&n.onKill(P)},et.push(P),P.enable(!1,!1),oe&&oe(P),i&&i.add&&!ut){var se=P.update;P.update=function(){P.update=se,Ze.cache++,Le||Ue||P.refresh()},Ce.delayedCall(.01,P.update),ut=.01,Le=Ue=0}else P.refresh();h&&Nb()},s.register=function(n){return Pa||(Ce=n||N0(),D0()&&window.document&&s.enable(),Pa=rl),Pa},s.defaults=function(n){if(n)for(var i in n)du[i]=n[i];return du},s.disable=function(n,i){rl=0,et.forEach(function(a){return a[i?"kill":"disable"](n)}),vn(tt,"wheel",Ra),vn(At,"scroll",Ra),clearInterval(ou),vn(At,"touchcancel",fs),vn(Tt,"touchstart",fs),uu(vn,At,"pointerdown,touchstart,mousedown",_0),uu(vn,At,"pointerup,touchend,mouseup",x0),Su.kill(),cu(vn);for(var r=0;r<Ze.length;r+=3)hu(vn,Ze[r],Ze[r+1]),hu(vn,Ze[r],Ze[r+2])},s.enable=function(){if(tt=window,At=document,Si=At.documentElement,Tt=At.body,Ce){if(ml=Ce.utils.toArray,cl=Ce.utils.clamp,Vf=Ce.core.context||fs,Nf=Ce.core.suppressOverwrites||fs,jf=tt.history.scrollRestoration||"auto",qf=tt.pageYOffset||0,Ce.core.globals("ScrollTrigger",s),Tt){rl=1,Ia=document.createElement("div"),Ia.style.height="100vh",Ia.style.position="absolute",X0(),Cb(),Jt.register(Ce),s.isTouch=Jt.isTouch,fr=Jt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Gf=Jt.isTouch===1,bn(tt,"wheel",Ra),Yf=[tt,At,Si,Tt],Ce.matchMedia?(s.matchMedia=function(u){var f=Ce.matchMedia(),d;for(d in u)f.add(d,u[d]);return f},Ce.addEventListener("matchMediaInit",function(){V0(),tp()}),Ce.addEventListener("matchMediaRevert",function(){return G0()}),Ce.addEventListener("matchMedia",function(){qr(0,1),Jr("matchMedia")}),Ce.matchMedia().add("(orientation: portrait)",function(){return Ff(),Ff})):console.warn("Requires GSAP 3.11.0 or later"),Ff(),bn(At,"scroll",Ra);var n=Tt.hasAttribute("style"),i=Tt.style,r=i.borderTopStyle,a=Ce.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=Ns(Tt),on.m=Math.round(o.top+on.sc())||0,On.m=Math.round(o.left+On.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(Tt.setAttribute("style",""),Tt.removeAttribute("style")),ou=setInterval(b0,250),Ce.delayedCall(.5,function(){return lu=0}),bn(At,"touchcancel",fs),bn(Tt,"touchstart",fs),uu(bn,At,"pointerdown,touchstart,mousedown",_0),uu(bn,At,"pointerup,touchend,mouseup",x0),Hf=Ce.utils.checkPrefix("transform"),vu.push(Hf),Pa=Fn(),Su=Ce.delayedCall(.2,qr).pause(),ka=[At,"visibilitychange",function(){var u=tt.innerWidth,f=tt.innerHeight;At.hidden?(f0=u,p0=f):(f0!==u||p0!==f)&&ll()},At,"DOMContentLoaded",qr,tt,"load",qr,tt,"resize",ll],cu(bn),et.forEach(function(u){return u.enable(0,1)}),l=0;l<Ze.length;l+=3)hu(vn,Ze[l],Ze[l+1]),hu(vn,Ze[l],Ze[l+2])}else if(At){var c=function u(){s.enable(),At.removeEventListener("DOMContentLoaded",u)};At.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(Of=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(ou)||(ou=i)&&setInterval(b0,i),"ignoreMobileResize"in n&&(Gf=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(cu(vn)||cu(bn,n.autoRefreshEvents||"none"),k0=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=Jn(n),a=Ze.indexOf(r),o=Kr(r);~a&&Ze.splice(a,o?6:2),i&&(o?es.unshift(tt,i,Tt,i,Si,i):es.unshift(r,i))},s.clearMatchMedia=function(n){et.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var a=(bi(n)?Jn(n):n).getBoundingClientRect(),o=a[r?$r:Yr]*i||0;return r?a.right-o>0&&a.left+o<tt.innerWidth:a.bottom-o>0&&a.top+o<tt.innerHeight},s.positionInViewport=function(n,i,r){bi(n)&&(n=Jn(n));var a=n.getBoundingClientRect(),o=a[r?$r:Yr],l=i==null?o/2:i in Tu?Tu[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return r?(a.left+l)/tt.innerWidth:(a.top+l)/tt.innerHeight},s.killAll=function(n){if(et.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=Zr.killAll||[];Zr={},i.forEach(function(r){return r()})}},s})();je.version="3.15.1";je.saveStyles=function(s){return s?ml(s).forEach(function(e){if(e&&e.style){var t=vi.indexOf(e);t>=0&&vi.splice(t,5),vi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ce.core.getCache(e),Vf())}}):vi};je.revert=function(s,e){return tp(!s,e)};je.create=function(s,e){return new je(s,e)};je.refresh=function(s){return s?ll(!0):(Pa||je.register())&&qr(!0)};je.update=function(s){return++Ze.cache&&Os(s===!0?2:0)};je.clearScrollMemory=W0;je.maxScroll=function(s,e){return ps(s,e?On:on)};je.getScrollFunc=function(s,e){return Ls(Jn(s),e?On:on)};je.getById=function(s){return Xf[s]};je.getAll=function(){return et.filter(function(s){return s.vars.id!=="ScrollSmoother"})};je.isScrolling=function(){return!!Bi};je.snapDirectional=ep;je.addEventListener=function(s,e){var t=Zr[s]||(Zr[s]=[]);~t.indexOf(e)||t.push(e)};je.removeEventListener=function(s,e){var t=Zr[s],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};je.batch=function(s,e){var t=[],n={},i=e.interval||.016,r=e.batchMax||1e9,a=function(c,u){var f=[],d=[],h=Ce.delayedCall(i,function(){u(f,d),f=[],d=[]}).pause();return function(p){f.length||h.restart(!0),f.push(p.trigger),d.push(p),r<=f.length&&h.progress(1)}},o;for(o in e)n[o]=o.substr(0,2)==="on"&&Bn(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return Bn(r)&&(r=r(),bn(je,"refresh",function(){return r=e.batchMax()})),ml(s).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,t.push(je.create(c))}),t};var A0=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},zf=function s(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Jt.isTouch?" pinch-zoom":""):"none",e===Si&&s(Tt,t)},gu={auto:1,scroll:1},zb=function(e){var t=e.event,n=e.target,i=e.axis,r=(t.changedTouches?t.changedTouches[0]:t).target,a=r._gsap||Ce.core.getCache(r),o=Fn(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;r&&r!==Tt&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(gu[(l=Fi(r)).overflowY]||gu[l.overflowX]));)r=r.parentNode;a._isScroll=r&&r!==n&&!Kr(r)&&(gu[(l=Fi(r)).overflowY]||gu[l.overflowX]),a._isScrollT=o}(a._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},$0=function(e,t,n,i){return Jt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&zb,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&bn(At,Jt.eventTypes[0],R0,!1,!0)},onDisable:function(){return vn(At,Jt.eventTypes[0],R0,!0)}})},Hb=/(input|label|select|textarea)/i,C0,R0=function(e){var t=Hb.test(e.target.tagName);(t||C0)&&(e._gsapAllow=!0,C0=t)},Gb=function(e){Xr(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,r=t.allowNestedScroll,a=t.onRelease,o,l,c=Jn(e.target)||Si,u=Ce.core.globals().ScrollSmoother,f=u&&u.get(),d=fr&&(e.content&&Jn(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),h=Ls(c,on),p=Ls(c,On),g=1,m=(Jt.isTouch&&tt.visualViewport?tt.visualViewport.scale*tt.visualViewport.width:tt.outerWidth)/tt.innerWidth,_=0,y=Bn(i)?function(){return i(o)}:function(){return i||2.8},b,v,M=$0(c,e.type,!0,r),E=function(){return v=!1},x=fs,S=fs,k=function(){l=ps(c,on),S=cl(fr?1:0,l),n&&(x=cl(0,ps(c,On))),b=jr},C=function(){d._gsap.y=al(parseFloat(d._gsap.y)+h.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},N=function(){if(v){requestAnimationFrame(E);var j=al(o.deltaY/2),G=S(h.v-j);if(d&&G!==h.v+h.offset){h.offset=G-h.v;var P=al((parseFloat(d&&d._gsap.y)||0)-h.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",d._gsap.y=P+"px",h.cacheID=Ze.cache,Os()}return!0}h.offset&&C(),v=!0},L,D,A,U,z=function(){k(),L.isActive()&&L.vars.scrollY>l&&(h()>l?L.progress(1)&&h(l):L.resetTo("scrollY",l))};return d&&Ce.set(d,{y:"+=0"}),e.ignoreCheck=function(O){return fr&&O.type==="touchmove"&&N(O)||g>1.05&&O.type!=="touchstart"||o.isGesturing||O.touches&&O.touches.length>1},e.onPress=function(){v=!1;var O=g;g=al((tt.visualViewport&&tt.visualViewport.scale||1)/m),L.pause(),O!==g&&zf(c,g>1.01?!0:n?!1:"x"),D=p(),A=h(),k(),b=jr},e.onRelease=e.onGestureStart=function(O,j){if(h.offset&&C(),!j)U.restart(!0);else{Ze.cache++;var G=y(),P,J;n&&(P=p(),J=P+G*.05*-O.velocityX/.227,G*=A0(p,P,J,ps(c,On)),L.vars.scrollX=x(J)),P=h(),J=P+G*.05*-O.velocityY/.227,G*=A0(h,P,J,ps(c,on)),L.vars.scrollY=S(J),L.invalidate().duration(G).play(.01),(fr&&L.vars.scrollY>=l||P>=l-1)&&Ce.to({},{onUpdate:z,duration:G})}a&&a(O)},e.onWheel=function(){L._ts&&L.pause(),Fn()-_>1e3&&(b=0,_=Fn())},e.onChange=function(O,j,G,P,J){if(jr!==b&&k(),j&&n&&p(x(P[2]===j?D+(O.startX-O.x):p()+j-P[1])),G){h.offset&&C();var Me=J[2]===G,Oe=Me?A+O.startY-O.y:h()+G-J[1],$=S(Oe);Me&&Oe!==$&&(A+=$-Oe),h($)}(G||j)&&Os()},e.onEnable=function(){zf(c,n?!1:"x"),je.addEventListener("refresh",z),bn(tt,"resize",z),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=p.smooth=!1),M.enable()},e.onDisable=function(){zf(c,!0),vn(tt,"resize",z),je.removeEventListener("refresh",z),M.kill()},e.lockAxis=e.lockAxis!==!1,o=new Jt(e),o.iOS=fr,fr&&!h()&&h(1),fr&&Ce.ticker.add(fs),U=o._dc,L=Ce.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:q0(h,h(),function(){return L.pause()})},onUpdate:Os,onComplete:U.vars.onComplete}),o};je.sort=function(s){if(Bn(s))return et.sort(s);var e=tt.pageYOffset||0;return je.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+tt.innerHeight}),et.sort(s||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};je.observe=function(s){return new Jt(s)};je.normalizeScroll=function(s){if(typeof s=="undefined")return Qn;if(s===!0&&Qn)return Qn.enable();if(s===!1){Qn&&Qn.kill(),Qn=s;return}var e=s instanceof Jt?s:Gb(s);return Qn&&Qn.target===e.target&&Qn.kill(),Kr(e.target)&&(Qn=e),e};je.core={_getVelocityProp:au,_inputObserver:$0,_scrollers:Ze,_proxies:es,bridge:{ss:function(){Bi||Jr("scrollStart"),Bi=Fn()},ref:function(){return Un}}};N0()&&Ce.registerPlugin(je);pt.registerPlugin(je);var Vb={wps:["WPS","Welding Procedure Specification","Resep las tertulis: proses, elektroda, arus, tegangan, posisi, preheat, dll. Welder wajib ngikutin ini."],pqr:["PQR","Procedure Qualification Record","Bukti tes bahwa resep (WPS) itu memang menghasilkan las yang bagus: data aktual pengelasan + hasil uji."],wpq:["WPQ","Welder Performance Qualification","Bukti bahwa SI WELDER mampu ngelas sesuai prosedur, untuk proses & posisi tertentu. (Kamu sudah belajar ini di Paket 2.)"],itp:["ITP","Inspection and Test Plan","Daftar urutan pemeriksaan di proyek: apa yang dicek, kapan, pakai acuan apa, dan siapa yang wajib hadir (H/W/R/M)."],ncr:["NCR","Non-Conformance Report",'Laporan resmi kalau ada pekerjaan yang tidak sesuai persyaratan. Bukan "surat hukuman", tapi alat supaya masalah dibereskan & tercatat.'],qa:["QA","Quality Assurance","Sistem & prosedur untuk MENCEGAH masalah mutu. Fokus ke proses dan sistem."],qc:["QC","Quality Control","Kegiatan MEMERIKSA produk/pekerjaan apakah sesuai persyaratan. Inspeksi las = QC."],hold:["Hold point","Titik tahan","Pekerjaan WAJIB berhenti sampai inspeksi dilakukan dan dilepas (release) oleh pihak yang ditentukan."],witness:["Witness point","Titik saksi","Pihak terkait diundang menyaksikan. Kalau sudah dinotifikasi sesuai aturan dan tidak datang, pekerjaan boleh lanjut."],toe:["Toe","Kaki pertemuan","Garis pertemuan antara permukaan las dan base metal. Titik rawan konsentrasi tegangan."],leg:["Leg (z)","Kaki las fillet","Jarak dari root ke toe pada las fillet. Ukuran fillet di gambar biasanya pakai leg."],throat:["Throat (a)","Tebal leher las","Jarak terpendek dari root ke permukaan las (teoretis). Menentukan kekuatan las fillet."],undercut:["Undercut","Takik tepi","Parit di base metal di sepanjang toe las yang tidak terisi logam las."],porosity:["Porosity","Porositas","Rongga gas yang terperangkap dalam logam las."],overlap:["Overlap","","Logam las yang menumpang di atas base metal tanpa menyatu."],spatter:["Spatter","Percikan","Butiran logam las yang terlempar dan menempel di sekitar las."],arcstrike:["Arc strike","Bekas busur liar","Bekas busur las yang menyala di luar area las."],heatinput:["Heat input","Masukan panas","Energi panas per satuan panjang las (kJ/mm). Pengaruh ke sifat mekanik & distorsi."],preheat:["Preheat","Pemanasan awal","Memanaskan base metal sebelum mengelas sesuai WPS. Mengurangi risiko retak hidrogen."],interpass:["Interpass temperature","Suhu antar-lapis","Suhu base metal/las sebelum lapisan berikutnya dilas. Ada batas min (preheat) dan maks."],code:["Code","",'Dokumen aturan yang "wajib" dipakai kalau ditunjuk kontrak/regulasi. Contoh: AWS D1.1.'],standard:["Standard","","Dokumen kesepakatan teknis (metode, kriteria, istilah). Contoh: ISO 5817, ISO 6520-1."],spec:["Spesifikasi proyek","Project specification","Persyaratan khusus dari klien. Bisa lebih ketat dari code."],fatigue:["Fatigue","Kelelahan logam","Retak yang tumbuh pelan-pelan karena beban naik-turun berulang (ombak, getaran, mesin)."],brace:["Brace","Batang penguat","Pipa/batang yang menghubungkan kolom-kolom pada struktur offshore."],millcert:["Mill certificate","Sertifikat material","Sertifikat dari pabrik baja: komposisi kimia, sifat mekanik, nomor heat. (Paket 2.)"],trace:["Traceability","Ketertelusuran","Kemampuan melacak material/las sampai asal-usulnya: heat number, welder ID, WPS yang dipakai."],consumable:["Consumable","Bahan habis las","Elektroda, kawat, flux, gas pelindung."],ndt:["NDT","Non-Destructive Testing","Uji tanpa merusak: VT, PT, MT, UT, RT."],pwht:["PWHT","Post Weld Heat Treatment","Perlakuan panas setelah pengelasan untuk mengurangi tegangan sisa, kalau disyaratkan."],surveyor:["Surveyor kelas","","Petugas badan klasifikasi (mis. BKI) yang memeriksa kapal/struktur sesuai rules kelas."],shall:["shall / should / may","",'"shall" = wajib. "should" = disarankan. "may" = boleh. Bahasa code itu presisi!'],vt:["VT","Visual Testing","Inspeksi visual: metode NDT paling dasar dan paling banyak dipakai."],lux:["lx (lux)","Satuan iluminasi","Ukuran terang cahaya yang jatuh ke permukaan. Diukur pakai lux meter."]};function Y0(){let s=document.createElement("div");s.className="gloss-pop",s.setAttribute("role","tooltip"),document.body.appendChild(s);let e=null;function t(i){let r=Vb[i.dataset.t];if(!r)return;e=i,s.innerHTML=`<b>${r[0]}</b>${r[1]?`<i>${r[1]}</i><br>`:""}${r[2]}`;let a=i.getBoundingClientRect();s.classList.add("show");let o=s.offsetWidth,l=a.left+window.scrollX+a.width/2-o/2;l=Math.max(10,Math.min(l,window.scrollX+document.documentElement.clientWidth-o-10));let c=a.bottom+window.scrollY+8;a.bottom+s.offsetHeight+16>window.innerHeight&&(c=a.top+window.scrollY-s.offsetHeight-8),s.style.left=`${l}px`,s.style.top=`${c}px`}function n(){s.classList.remove("show"),e=null}document.querySelectorAll(".term").forEach(i=>{i.tabIndex=0,i.addEventListener("mouseenter",()=>t(i)),i.addEventListener("mouseleave",n),i.addEventListener("focus",()=>t(i)),i.addEventListener("blur",n),i.addEventListener("click",r=>{r.stopPropagation(),e===i?n():t(i)})}),document.addEventListener("click",n),window.addEventListener("scroll",()=>{e&&n()},{passive:!0})}function j0(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("reduced");return}pt.utils.toArray(".reveal").forEach(e=>{pt.to(e,{opacity:1,y:0,duration:.8,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 88%",once:!0}})}),pt.utils.toArray("[data-stagger]").forEach(e=>{pt.from(e.children,{opacity:0,y:30,duration:.6,stagger:.08,ease:"power2.out",scrollTrigger:{trigger:e,start:"top 85%",once:!0}})})}function K0(){let s=[...document.querySelectorAll(".chapter[id]")],e=document.querySelector(".chapter-nav"),t=document.querySelector(".progress-fill");e&&(e.innerHTML=s.map(i=>`<a href="#${i.id}" aria-label="${i.dataset.title}"><span>${i.dataset.title}</span></a>`).join(""));let n=e?[...e.querySelectorAll("a")]:[];if(s.forEach((i,r)=>{je.create({trigger:i,start:"top 55%",end:"bottom 55%",onToggle:a=>{a.isActive&&n.forEach((o,l)=>{o.classList.toggle("active",l===r),l<r&&o.classList.add("done")})}}),je.create({trigger:i,start:"bottom 95%",once:!0,onEnter:()=>ht(`read-${i.id}`,5,"",!0)})}),t){let i=()=>{let r=document.documentElement.scrollHeight-window.innerHeight;t.style.width=`${r>0?window.scrollY/r*100:0}%`};window.addEventListener("scroll",i,{passive:!0}),i()}}function Z0(){let s=document.querySelector("[data-present]"),e=()=>[...document.querySelectorAll(".hero, .chapter, .sub, [data-stop]")];function t(){document.body.classList.toggle("present");let n=document.body.classList.contains("present");s&&s.setAttribute("aria-pressed",n),n&&document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{}),!n&&document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),setTimeout(()=>je.refresh(),300)}s==null||s.addEventListener("click",t),document.addEventListener("keydown",n=>{if(n.target.closest("input, textarea, select"))return;if(n.key==="p"||n.key==="P"){t();return}if(!document.body.classList.contains("present"))return;let i=e(),r=window.scrollY+70;if(["ArrowRight","PageDown"," "].includes(n.key)){let a=i.find(o=>o.getBoundingClientRect().top+window.scrollY>r+10);a&&(n.preventDefault(),window.scrollTo({top:a.getBoundingClientRect().top+window.scrollY-60,behavior:"smooth"}))}else if(["ArrowLeft","PageUp"].includes(n.key)){let a=[...i].reverse().find(o=>o.getBoundingClientRect().top+window.scrollY<r-10);a&&(n.preventDefault(),window.scrollTo({top:a.getBoundingClientRect().top+window.scrollY-60,behavior:"smooth"}))}})}function J0(){pt.utils.toArray("svg [data-draw]").forEach(s=>{let e=s.getTotalLength?s.getTotalLength():300;s.style.strokeDasharray=e,s.style.strokeDashoffset=e,pt.to(s,{strokeDashoffset:0,duration:1.4,ease:"power2.inOut",delay:+(s.dataset.draw||0),scrollTrigger:{trigger:s.closest("svg"),start:"top 80%",once:!0}})}),pt.utils.toArray("svg [data-pop]").forEach(s=>{pt.from(s,{opacity:0,scale:.6,transformOrigin:"50% 50%",duration:.5,delay:+(s.dataset.pop||0),ease:"back.out(2)",scrollTrigger:{trigger:s.closest("svg"),start:"top 80%",once:!0}})})}var Er={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ar={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},z_=0,Hp=1,H_=2;var xc=1,G_=2,So=3,Cr=0,Rn=1,Pi=2,oa=0,Mo=1,To=2,Gp=3,Vp=4,V_=5;var la=100,W_=101,X_=102,q_=103,$_=104,Y_=200,j_=201,K_=202,Z_=203,Wp=204,Xp=205,J_=206,Q_=207,ex=208,tx=209,nx=210,ix=211,sx=212,rx=213,ax=214,sh=0,rh=1,ah=2,to=3,oh=4,lh=5,ch=6,uh=7,zh=0,ox=1,lx=2,bs=0,qp=1,$p=2,Yp=3,yc=4,jp=5,Kp=6,Zp=7;var Jp=300,ca=301,wo=302,Hh=303,Gh=304,hh=1e3,gs=1001,dh=1002,Mn=1003,cx=1004;var vc=1005;var ii=1006,Vh=1007;var Ys=1008;var di=1009,Qp=1010,em=1011,Eo=1012,Wh=1013,rs=1014,Xi=1015,as=1016,Xh=1017,qh=1018,ua=1020,tm=35902,nm=35899,im=1021,sm=1022,os=1023,Ws=1026,js=1027,$h=1028,Yh=1029,Rr=1030,jh=1031;var Kh=1033,bc=33776,Sc=33777,Mc=33778,Tc=33779,Zh=35840,Jh=35841,Qh=35842,ed=35843,td=36196,nd=37492,id=37496,sd=37488,rd=37489,wc=37490,ad=37491,od=37808,ld=37809,cd=37810,ud=37811,hd=37812,dd=37813,fd=37814,pd=37815,md=37816,gd=37817,_d=37818,xd=37819,yd=37820,vd=37821,bd=36492,Sd=36494,Md=36495,Td=36283,wd=36284,Ec=36285,Ed=36286;var Ll=2300,fh=2301,nh=2302,Ap=2303,Cp=2400,Rp=2401,Pp=2402;var ux=3200;var Ac=0,hx=1,Ks="",Gn="srgb",Dl="srgb-linear",Nl="linear",wt="srgb";var ih=7680;var dx=519,fx=512,px=513,mx=514,rm=515,gx=516,_x=517,am=518,om=519,lm=35044;var cm="300 es",Hi=2e3,no=2001;function Wb(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Xb(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ol(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xx(){let s=Ol("canvas");return s.style.display="block",s}var Q0={},io=null;function Ul(...s){let e="THREE."+s.shift();io?io("log",e,...s):console.log(e,...s)}function yx(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ze(...s){s=yx(s);let e="THREE."+s.shift();if(io)io("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ge(...s){s=yx(s);let e="THREE."+s.shift();if(io)io("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Cl(...s){let e=s.join(" ");e in Q0||(Q0[e]=!0,ze(...s))}function vx(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var bx={[sh]:sh,[ah]:ch,[oh]:oh,[to]:lh,[rh]:rh,[ch]:ah,[uh]:uh,[lh]:to},ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],e_=1234567,Rl=Math.PI/180,so=180/Math.PI;function Zs(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[s&255]+zn[s>>8&255]+zn[s>>16&255]+zn[s>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function Je(s,e,t){return Math.max(e,Math.min(t,s))}function um(s,e){return(s%e+e)%e}function qb(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function $b(s,e,t){return s!==e?(t-s)/(e-s):0}function Pl(s,e,t){return(1-t)*s+t*e}function Yb(s,e,t,n){return Pl(s,e,1-Math.exp(-t*n))}function jb(s,e=1){return e-Math.abs(um(s,e*2)-e)}function Kb(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Zb(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Jb(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Qb(s,e){return s+Math.random()*(e-s)}function eS(s){return s*(.5-Math.random())}function tS(s){s!==void 0&&(e_=s);let e=e_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function nS(s){return s*Rl}function iS(s){return s*so}function sS(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function rS(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function hm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function aS(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),d=a((e-n)/2),h=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*f,l*d,o*c);break;case"YZY":s.set(l*d,o*u,l*f,o*c);break;case"ZXZ":s.set(l*f,l*d,o*u,o*c);break;case"XZX":s.set(o*u,l*p,l*h,o*c);break;case"YXY":s.set(l*h,o*u,l*p,o*c);break;case"ZYZ":s.set(l*p,l*h,o*u,o*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ad(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dm(s,e){if(e.constructor===Float32Array)return s;let t=Ad(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function fm(s,e){if(e.constructor===Float32Array)return s;let t=Ad(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var pm={DEG2RAD:Rl,RAD2DEG:so,generateUUID:Zs,clamp:Je,euclideanModulo:um,mapLinear:qb,inverseLerp:$b,lerp:Pl,damp:Yb,pingpong:jb,smoothstep:Kb,smootherstep:Zb,randInt:Jb,randFloat:Qb,randFloatSpread:eS,seededRandom:tS,degToRad:nS,radToDeg:iS,isPowerOfTwo:sS,ceilPowerOfTwo:rS,floorPowerOfTwo:hm,setQuaternionFromProperEuler:aS,normalize:fm,denormalize:dm},vm=class vm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vm.prototype.isVector2=!0;var ge=vm,Ei=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],d=r[a+0],h=r[a+1],p=r[a+2],g=r[a+3];if(f!==g||l!==d||c!==h||u!==p){let m=l*d+c*h+u*p+f*g;m<0&&(d=-d,h=-h,p=-p,g=-g,m=-m);let _=1-o;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);_=Math.sin(_*y)/b,o=Math.sin(o*y)/b,l=l*_+d*o,c=c*_+h*o,u=u*_+p*o,f=f*_+g*o}else{l=l*_+d*o,c=c*_+h*o,u=u*_+p*o,f=f*_+g*o;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=r[a],d=r[a+1],h=r[a+2],p=r[a+3];return e[t]=o*p+u*f+l*h-c*d,e[t+1]=l*p+u*d+c*f-o*h,e[t+2]=c*p+u*h+o*d-l*f,e[t+3]=u*p-o*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),f=o(r/2),d=l(n/2),h=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"YXZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"ZXY":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"ZYX":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"YZX":this._x=d*u*f+c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f-d*h*p;break;case"XZY":this._x=d*u*f-c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f+d*h*p;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+o+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-i)*h}else if(n>o&&n>f){let h=2*Math.sqrt(1+n-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(i+a)/h,this._z=(r+c)/h}else if(o>f){let h=2*Math.sqrt(1+o-n-f);this._w=(r-c)/h,this._x=(i+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-o);this._w=(a-i)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bm=class bm{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(t_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(t_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=i+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return np.copy(this).projectOnVector(e),this.sub(np)}reflect(e){return this.sub(np.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bm.prototype.isVector3=!0;var F=bm,np=new F,t_=new Ei,Sm=class Sm{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],p=n[8],g=i[0],m=i[3],_=i[6],y=i[1],b=i[4],v=i[7],M=i[2],E=i[5],x=i[8];return r[0]=a*g+o*y+l*M,r[3]=a*m+o*b+l*E,r[6]=a*_+o*v+l*x,r[1]=c*g+u*y+f*M,r[4]=c*m+u*b+f*E,r[7]=c*_+u*v+f*x,r[2]=d*g+h*y+p*M,r[5]=d*m+h*b+p*E,r[8]=d*_+h*v+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,d=o*l-u*r,h=c*r-a*l,p=t*f+n*d+i*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=f*g,e[1]=(i*c-u*n)*g,e[2]=(o*n-i*a)*g,e[3]=d*g,e[4]=(u*t-i*l)*g,e[5]=(i*r-o*t)*g,e[6]=h*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Cl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ip.makeScale(e,t)),this}rotate(e){return Cl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ip.makeRotation(-e)),this}translate(e,t){return Cl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ip.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sm.prototype.isMatrix3=!0;var We=Sm,ip=new We,n_=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),i_=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oS(){let s={enabled:!0,workingColorSpace:Dl,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(i.r=Vs(i.r),i.g=Vs(i.g),i.b=Vs(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(i.r=Qa(i.r),i.g=Qa(i.g),i.b=Qa(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ks?Nl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Dl]:{primaries:e,whitePoint:n,transfer:Nl,toXYZ:n_,fromXYZ:i_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:n_,fromXYZ:i_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),s}var ct=oS();function Vs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Na,ph=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Na===void 0&&(Na=Ol("canvas")),Na.width=e.width,Na.height=e.height;let i=Na.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Na}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ol("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Vs(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vs(t[n]/255)*255):t[n]=Vs(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lS=0,ro=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lS++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(sp(i[a].image)):r.push(sp(i[a]))}else r=sp(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function sp(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?ph.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var cS=0,rp=new F,si=class s extends ss{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=gs,i=gs,r=ii,a=Ys,o=os,l=di,c=s.DEFAULT_ANISOTROPY,u=Ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cS++}),this.uuid=Zs(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rp).x}get height(){return this.source.getSize(rp).y}get depth(){return this.source.getSize(rp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hh:e.x=e.x-Math.floor(e.x);break;case gs:e.x=e.x<0?0:1;break;case dh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hh:e.y=e.y-Math.floor(e.y);break;case gs:e.y=e.y<0?0:1;break;case dh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=Jp;si.DEFAULT_ANISOTROPY=1;var Mm=class Mm{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(h+1)/2,M=(_+1)/2,E=(u+d)/4,x=(f+g)/4,S=(p+m)/4;return b>v&&b>M?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=E/n,r=x/n):v>M?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=S/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=x/r,i=S/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(f-g)*(f-g)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-g)/y,this.z=(d-u)/y,this.w=Math.acos((c+h+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mm.prototype.isVector4=!0;var Bt=Mm,mh=class extends ss{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new si({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ro(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends mh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fl=class extends si{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gh=class extends si{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bh=class Bh{constructor(e,t,n,i,r,a,o,l,c,u,f,d,h,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,f,d,h,p,g,m)}set(e,t,n,i,r,a,o,l,c,u,f,d,h,p,g,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=u,_[10]=f,_[14]=d,_[3]=h,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Oa.setFromMatrixColumn(e,0).length(),r=1/Oa.setFromMatrixColumn(e,1).length(),a=1/Oa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*u,h=a*f,p=o*u,g=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+p*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=p+h*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,h=l*f,p=c*u,g=c*f;t[0]=d+g*o,t[4]=p*o-h,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=h*o-p,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,h=l*f,p=c*u,g=c*f;t[0]=d-g*o,t[4]=-a*f,t[8]=p+h*o,t[1]=h+p*o,t[5]=a*u,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,h=a*f,p=o*u,g=o*f;t[0]=l*u,t[4]=p*c-h,t[8]=d*c+g,t[1]=l*f,t[5]=g*c+d,t[9]=h*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,h=a*c,p=o*l,g=o*c;t[0]=l*u,t[4]=g-d*f,t[8]=p*f+h,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*f+p,t[10]=d-g*f}else if(e.order==="XZY"){let d=a*l,h=a*c,p=o*l,g=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+g,t[5]=a*u,t[9]=h*f-p,t[2]=p*f-h,t[6]=o*u,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uS,e,hS)}lookAt(e,t,n){let i=this.elements;return Mi.subVectors(e,t),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),mr.crossVectors(n,Mi),mr.lengthSq()===0&&(Math.abs(n.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),mr.crossVectors(n,Mi)),mr.normalize(),Eu.crossVectors(Mi,mr),i[0]=mr.x,i[4]=Eu.x,i[8]=Mi.x,i[1]=mr.y,i[5]=Eu.y,i[9]=Mi.y,i[2]=mr.z,i[6]=Eu.z,i[10]=Mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],p=n[2],g=n[6],m=n[10],_=n[14],y=n[3],b=n[7],v=n[11],M=n[15],E=i[0],x=i[4],S=i[8],k=i[12],C=i[1],N=i[5],L=i[9],D=i[13],A=i[2],U=i[6],z=i[10],O=i[14],j=i[3],G=i[7],P=i[11],J=i[15];return r[0]=a*E+o*C+l*A+c*j,r[4]=a*x+o*N+l*U+c*G,r[8]=a*S+o*L+l*z+c*P,r[12]=a*k+o*D+l*O+c*J,r[1]=u*E+f*C+d*A+h*j,r[5]=u*x+f*N+d*U+h*G,r[9]=u*S+f*L+d*z+h*P,r[13]=u*k+f*D+d*O+h*J,r[2]=p*E+g*C+m*A+_*j,r[6]=p*x+g*N+m*U+_*G,r[10]=p*S+g*L+m*z+_*P,r[14]=p*k+g*D+m*O+_*J,r[3]=y*E+b*C+v*A+M*j,r[7]=y*x+b*N+v*U+M*G,r[11]=y*S+b*L+v*z+M*P,r[15]=y*k+b*D+v*O+M*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],p=e[3],g=e[7],m=e[11],_=e[15],y=l*h-c*d,b=o*h-c*f,v=o*d-l*f,M=a*h-c*u,E=a*d-l*u,x=a*f-o*u;return t*(g*y-m*b+_*v)-n*(p*y-m*M+_*E)+i*(p*b-g*M+_*x)-r*(p*v-g*E+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],p=e[12],g=e[13],m=e[14],_=e[15],y=t*o-n*a,b=t*l-i*a,v=t*c-r*a,M=n*l-i*o,E=n*c-r*o,x=i*c-r*l,S=u*g-f*p,k=u*m-d*p,C=u*_-h*p,N=f*m-d*g,L=f*_-h*g,D=d*_-h*m,A=y*D-b*L+v*N+M*C-E*k+x*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/A;return e[0]=(o*D-l*L+c*N)*U,e[1]=(i*L-n*D-r*N)*U,e[2]=(g*x-m*E+_*M)*U,e[3]=(d*E-f*x-h*M)*U,e[4]=(l*C-a*D-c*k)*U,e[5]=(t*D-i*C+r*k)*U,e[6]=(m*v-p*x-_*b)*U,e[7]=(u*x-d*v+h*b)*U,e[8]=(a*L-o*C+c*S)*U,e[9]=(n*C-t*L-r*S)*U,e[10]=(p*E-g*v+_*y)*U,e[11]=(f*v-u*E-h*y)*U,e[12]=(o*k-a*N-l*S)*U,e[13]=(t*N-n*k+i*S)*U,e[14]=(g*b-p*M-m*y)*U,e[15]=(u*M-f*b+d*y)*U,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,d=r*c,h=r*u,p=r*f,g=a*u,m=a*f,_=o*f,y=l*c,b=l*u,v=l*f,M=n.x,E=n.y,x=n.z;return i[0]=(1-(g+_))*M,i[1]=(h+v)*M,i[2]=(p-b)*M,i[3]=0,i[4]=(h-v)*E,i[5]=(1-(d+_))*E,i[6]=(m+y)*E,i[7]=0,i[8]=(p+b)*x,i[9]=(m-y)*x,i[10]=(1-(d+g))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Oa.set(i[0],i[1],i[2]).length(),o=Oa.set(i[4],i[5],i[6]).length(),l=Oa.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ts.copy(this);let c=1/a,u=1/o,f=1/l;return ts.elements[0]*=c,ts.elements[1]*=c,ts.elements[2]*=c,ts.elements[4]*=u,ts.elements[5]*=u,ts.elements[6]*=u,ts.elements[8]*=f,ts.elements[9]*=f,ts.elements[10]*=f,t.setFromRotationMatrix(ts),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Hi,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-i),d=(t+e)/(t-e),h=(n+i)/(n-i),p,g;if(l)p=r/(a-r),g=a*r/(a-r);else if(o===Hi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===no)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Hi,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-i),d=-(t+e)/(t-e),h=-(n+i)/(n-i),p,g;if(l)p=1/(a-r),g=a/(a-r);else if(o===Hi)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===no)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Bh.prototype.isMatrix4=!0;var ft=Bh,Oa=new F,ts=new ft,uS=new F(0,0,0),hS=new F(1,1,1),mr=new F,Eu=new F,Mi=new F,s_=new ft,r_=new Ei,_s=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],f=i[2],d=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return s_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(s_,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return r_.setFromEuler(this),this.setFromQuaternion(r_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_s.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dS=0,a_=new F,Ua=new Ei,Us=new ft,Au=new F,_l=new F,fS=new F,pS=new Ei,o_=new F(1,0,0),l_=new F(0,1,0),c_=new F(0,0,1),u_={type:"added"},mS={type:"removed"},Fa={type:"childadded",child:null},ap={type:"childremoved",child:null},Xt=class s extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dS++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new _s,n=new Ei,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ft},normalMatrix:{value:new We}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ua.setFromAxisAngle(e,t),this.quaternion.multiply(Ua),this}rotateOnWorldAxis(e,t){return Ua.setFromAxisAngle(e,t),this.quaternion.premultiply(Ua),this}rotateX(e){return this.rotateOnAxis(o_,e)}rotateY(e){return this.rotateOnAxis(l_,e)}rotateZ(e){return this.rotateOnAxis(c_,e)}translateOnAxis(e,t){return a_.copy(e).applyQuaternion(this.quaternion),this.position.add(a_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(o_,e)}translateY(e){return this.translateOnAxis(l_,e)}translateZ(e){return this.translateOnAxis(c_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Us.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Au.copy(e):Au.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Us.lookAt(_l,Au,this.up):Us.lookAt(Au,_l,this.up),this.quaternion.setFromRotationMatrix(Us),i&&(Us.extractRotation(i.matrixWorld),Ua.setFromRotationMatrix(Us),this.quaternion.premultiply(Ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(u_),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mS),ap.child=e,this.dispatchEvent(ap),ap.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Us.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Us.multiply(e.parent.matrixWorld)),e.applyMatrix4(Us),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(u_),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,e,fS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,pS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),h=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xt.DEFAULT_UP=new F(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gi=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},gS={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,p=.005;c.inputState.pinching&&d>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gS)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},Cu={h:0,s:0,l:0};function op(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ct.workingColorSpace){if(e=um(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=op(a,r,e+1/3),this.g=op(a,r,e),this.b=op(a,r,e-1/3)}return ct.colorSpaceToWorking(this,i),this}setStyle(e,t=Gn){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gn){let n=Sx[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}copyLinearToSRGB(e){return this.r=Qa(e.r),this.g=Qa(e.g),this.b=Qa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gn){return ct.workingToColorSpace(Hn.copy(this),e),Math.round(Je(Hn.r*255,0,255))*65536+Math.round(Je(Hn.g*255,0,255))*256+Math.round(Je(Hn.b*255,0,255))}getHexString(e=Gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Hn.copy(this),t);let n=Hn.r,i=Hn.g,r=Hn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Gn){ct.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,n=Hn.g,i=Hn.b;return e!==Gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+t,gr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gr),e.getHSL(Cu);let n=Pl(gr.h,Cu.h,t),i=Pl(gr.s,Cu.s,t),r=Pl(gr.l,Cu.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Xe;Xe.NAMES=Sx;var ia=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _s,this.environmentIntensity=1,this.environmentRotation=new _s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ns=new F,Fs=new F,lp=new F,Bs=new F,Ba=new F,za=new F,h_=new F,cp=new F,up=new F,hp=new F,dp=new Bt,fp=new Bt,pp=new Bt,Gs=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ns.subVectors(e,t),i.cross(ns);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ns.subVectors(i,t),Fs.subVectors(n,t),lp.subVectors(e,t);let a=ns.dot(ns),o=ns.dot(Fs),l=ns.dot(lp),c=Fs.dot(Fs),u=Fs.dot(lp),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-h-p,p,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Bs)===null?!1:Bs.x>=0&&Bs.y>=0&&Bs.x+Bs.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bs.x),l.addScaledVector(a,Bs.y),l.addScaledVector(o,Bs.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return dp.setScalar(0),fp.setScalar(0),pp.setScalar(0),dp.fromBufferAttribute(e,t),fp.fromBufferAttribute(e,n),pp.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(dp,r.x),a.addScaledVector(fp,r.y),a.addScaledVector(pp,r.z),a}static isFrontFacing(e,t,n,i){return ns.subVectors(n,t),Fs.subVectors(e,t),ns.cross(Fs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ns.subVectors(this.c,this.b),Fs.subVectors(this.a,this.b),ns.cross(Fs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Ba.subVectors(i,n),za.subVectors(r,n),cp.subVectors(e,n);let l=Ba.dot(cp),c=za.dot(cp);if(l<=0&&c<=0)return t.copy(n);up.subVectors(e,i);let u=Ba.dot(up),f=za.dot(up);if(u>=0&&f<=u)return t.copy(i);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Ba,a);hp.subVectors(e,r);let h=Ba.dot(hp),p=za.dot(hp);if(p>=0&&h<=p)return t.copy(r);let g=h*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(za,o);let m=u*p-h*f;if(m<=0&&f-u>=0&&h-p>=0)return h_.subVectors(r,i),o=(f-u)/(f-u+(h-p)),t.copy(i).addScaledVector(h_,o);let _=1/(m+g+d);return a=g*_,o=d*_,t.copy(n).addScaledVector(Ba,a).addScaledVector(za,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xs=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(is.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(is.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=is.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,is):is.fromBufferAttribute(r,a),is.applyMatrix4(e.matrixWorld),this.expandByPoint(is);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ru.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ru.copy(n.boundingBox)),Ru.applyMatrix4(e.matrixWorld),this.union(Ru)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,is),is.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xl),Pu.subVectors(this.max,xl),Ha.subVectors(e.a,xl),Ga.subVectors(e.b,xl),Va.subVectors(e.c,xl),_r.subVectors(Ga,Ha),xr.subVectors(Va,Ga),Qr.subVectors(Ha,Va);let t=[0,-_r.z,_r.y,0,-xr.z,xr.y,0,-Qr.z,Qr.y,_r.z,0,-_r.x,xr.z,0,-xr.x,Qr.z,0,-Qr.x,-_r.y,_r.x,0,-xr.y,xr.x,0,-Qr.y,Qr.x,0];return!mp(t,Ha,Ga,Va,Pu)||(t=[1,0,0,0,1,0,0,0,1],!mp(t,Ha,Ga,Va,Pu))?!1:(ku.crossVectors(_r,xr),t=[ku.x,ku.y,ku.z],mp(t,Ha,Ga,Va,Pu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,is).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(is).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zs=[new F,new F,new F,new F,new F,new F,new F,new F],is=new F,Ru=new xs,Ha=new F,Ga=new F,Va=new F,_r=new F,xr=new F,Qr=new F,xl=new F,Pu=new F,ku=new F,ea=new F;function mp(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ea.fromArray(s,r);let o=i.x*Math.abs(ea.x)+i.y*Math.abs(ea.y)+i.z*Math.abs(ea.z),l=e.dot(ea),c=t.dot(ea),u=n.dot(ea);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var cn=new F,Iu=new ge,_S=0,hi=class extends ss{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_S++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lm,this.updateRanges=[],this.gpuType=Xi,this.version=0,this._normalizationScale=e!==void 0?Ad(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Iu.fromBufferAttribute(this,t),Iu.applyMatrix3(e),this.setXY(t,Iu.x,Iu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fm(e,this.array)}};var Bl=class extends hi{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zl=class extends hi{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends hi{constructor(e,t,n){super(new Float32Array(e),t,n)}},xS=new xs,yl=new F,gp=new F,ys=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xS.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yl.subVectors(e,this.center);let t=yl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(yl,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yl.copy(e.center).add(gp)),this.expandByPoint(yl.copy(e.center).sub(gp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yS=0,zi=new ft,_p=new Xt,Wa=new F,Ti=new xs,vl=new xs,Sn=new F,Qt=class s extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yS++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wb(e)?zl:Bl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zi.makeRotationFromQuaternion(e),this.applyMatrix4(zi),this}rotateX(e){return zi.makeRotationX(e),this.applyMatrix4(zi),this}rotateY(e){return zi.makeRotationY(e),this.applyMatrix4(zi),this}rotateZ(e){return zi.makeRotationZ(e),this.applyMatrix4(zi),this}translate(e,t,n){return zi.makeTranslation(e,t,n),this.applyMatrix4(zi),this}scale(e,t,n){return zi.makeScale(e,t,n),this.applyMatrix4(zi),this}lookAt(e){return _p.lookAt(e),_p.updateMatrix(),this.applyMatrix4(_p.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wa).negate(),this.translate(Wa.x,Wa.y,Wa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Ti.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];vl.setFromBufferAttribute(o),this.morphTargetsRelative?(Sn.addVectors(Ti.min,vl.min),Ti.expandByPoint(Sn),Sn.addVectors(Ti.max,vl.max),Ti.expandByPoint(Sn)):(Ti.expandByPoint(vl.min),Ti.expandByPoint(vl.max))}Ti.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Sn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Sn.fromBufferAttribute(o,c),l&&(Wa.fromBufferAttribute(e,c),Sn.add(Wa)),i=Math.max(i,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new hi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new F,l[k]=new F;let u=new F,f=new F,d=new F,h=new ge,p=new ge,g=new ge,m=new F,_=new F;function y(k,C,N){c[k]=c[C]=c[N]=1,u.fromBufferAttribute(n,k),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,N),h.fromBufferAttribute(r,k),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,N),f.sub(u),d.sub(u),p.sub(h),g.sub(h);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(L),_.copy(d).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(L),o[k].add(m),o[C].add(m),o[N].add(m),l[k].add(_),l[C].add(_),l[N].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let k=0,C=b.length;k<C;++k){let N=b[k],L=N.start,D=N.count;for(let A=L,U=L+D;A<U;A+=3)y(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let v=new F,M=new F,E=new F,x=new F;function S(k){E.fromBufferAttribute(i,k),x.copy(E);let C=o[k];v.copy(C),v.sub(E.multiplyScalar(E.dot(C))).normalize(),M.crossVectors(x,C);let L=M.dot(l[k])<0?-1:1;a.setXYZW(k,v.x,v.y,v.z,L)}for(let k=0,C=n.count;k<C;++k)c[k]&&S(k);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new hi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,f=new F;if(e)for(let d=0,h=e.count;d<h;d+=3){let p=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(i,r),u.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),f.subVectors(i,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),h=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?h=l[g]*o.data.stride+o.offset:h=l[g]*u;for(let _=0;_<u;_++)d[p++]=c[h++]}return new hi(d,u,f)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=e(d,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_h=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lm,this.updateRanges=[],this.version=0,this.uuid=Zs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=d_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=d_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function d_(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Zs()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var ni=new F,Hl=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Ad(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix4(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.applyNormalMatrix(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.transformDirection(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ul("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new hi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ul("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fm(e,this.data.array)}},xp=new F,vS=new F,bS=new We,wi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=xp.subVectors(n,t).cross(vS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(xp),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bS.getNormalMatrix(e),i=this.coplanarPoint(xp).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},SS=0,Vi=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:SS++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Mo,this.side=Cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wp,this.blendDst=Xp,this.blendEquation=la,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ih,this.stencilZFail=ih,this.stencilZPass=ih,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new wi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},lo=class extends Vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xa,bl=new F,qa=new F,$a=new F,Ya=new ge,Sl=new ge,Mx=new ft,Lu=new F,Ml=new F,Du=new F,f_=new ge,yp=new ge,p_=new ge,Gl=class extends Xt{constructor(e=new lo){if(super(),this.isSprite=!0,this.type="Sprite",Xa===void 0){Xa=new Qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _h(t,5);Xa.setIndex([0,1,2,0,2,3]),Xa.setAttribute("position",new Hl(n,3,0,!1)),Xa.setAttribute("uv",new Hl(n,2,3,!1))}this.geometry=Xa,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qa.setFromMatrixScale(this.matrixWorld),Mx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$a.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qa.multiplyScalar(-$a.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Nu(Lu.set(-.5,-.5,0),$a,a,qa,i,r),Nu(Ml.set(.5,-.5,0),$a,a,qa,i,r),Nu(Du.set(.5,.5,0),$a,a,qa,i,r),f_.set(0,0),yp.set(1,0),p_.set(1,1);let o=e.ray.intersectTriangle(Lu,Ml,Du,!1,bl);if(o===null&&(Nu(Ml.set(-.5,.5,0),$a,a,qa,i,r),yp.set(0,1),o=e.ray.intersectTriangle(Lu,Du,Ml,!1,bl),o===null))return;let l=e.ray.origin.distanceTo(bl);l<e.near||l>e.far||t.push({distance:l,point:bl.clone(),uv:Gs.getInterpolation(bl,Lu,Ml,Du,f_,yp,p_,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Nu(s,e,t,n,i,r){Ya.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Sl.x=r*Ya.x-i*Ya.y,Sl.y=i*Ya.x+r*Ya.y):Sl.copy(Ya),s.copy(e),s.x+=Sl.x,s.y+=Sl.y,s.applyMatrix4(Mx)}var Hs=new F,vp=new F,Ou=new F,Uu=new F,Xs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hs.copy(this.origin).addScaledVector(this.direction,t),Hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){vp.copy(e).add(t).multiplyScalar(.5),Ou.copy(t).sub(e).normalize(),Uu.copy(this.origin).sub(vp);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ou),o=Uu.dot(this.direction),l=-Uu.dot(Ou),c=Uu.lengthSq(),u=Math.abs(1-a*a),f,d,h,p;if(u>0)if(f=a*l-o,d=a*o-l,p=r*u,f>=0)if(d>=-p)if(d<=p){let g=1/u;f*=g,d*=g,h=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(vp).addScaledVector(Ou,d),h}intersectSphere(e,t){if(e.radius<0)return null;Hs.subVectors(e.center,this.origin);let n=Hs.dot(this.direction),i=Hs.dot(Hs)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Hs)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,d=e.y-a.y,h=e.z-a.z,p=t.x-a.x,g=t.y-a.y,m=t.z-a.z,_=n.x-a.x,y=n.y-a.y,b=n.z-a.z,v=Math.abs(l),M=Math.abs(c),E=Math.abs(u),x,S,k,C,N,L,D,A,U,z,O,j;if(v>=M&&v>=E?(k=l,L=f,U=p,j=_,l>=0?(x=c,S=u,C=d,N=h,D=g,A=m,z=y,O=b):(x=u,S=c,C=h,N=d,D=m,A=g,z=b,O=y)):M>=E?(k=c,L=d,U=g,j=y,c>=0?(x=u,S=l,C=h,N=f,D=m,A=p,z=b,O=_):(x=l,S=u,C=f,N=h,D=p,A=m,z=_,O=b)):(k=u,L=h,U=m,j=b,u>=0?(x=l,S=c,C=f,N=d,D=p,A=g,z=_,O=y):(x=c,S=l,C=d,N=f,D=g,A=p,z=y,O=_)),k===0)return null;let G=x/k,P=S/k,J=1/k,Me=C-G*L,Oe=N-P*L,$=D-G*U,ce=A-P*U,ye=z-G*j,ve=O-P*j,he=ye*ce-ve*$,Ie=Me*ve-Oe*ye,Be=$*Oe-ce*Me;if(i){if(he<0||Ie<0||Be<0)return null}else if((he<0||Ie<0||Be<0)&&(he>0||Ie>0||Be>0))return null;let Ae=he+Ie+Be;if(Ae===0)return null;let qe=J*(he*L+Ie*U+Be*j);return(Ae>0?qe<0:qe>0)?null:this.at(qe/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qs=class extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},m_=new ft,ta=new Xs,Fu=new ys,g_=new F,Bu=new F,zu=new F,Hu=new F,bp=new F,Gu=new F,__=new F,Vu=new F,Ke=class extends Xt{constructor(e=new Qt,t=new qs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Gu.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(bp.fromBufferAttribute(f,e),a?Gu.addScaledVector(bp,u):Gu.addScaledVector(bp.sub(t),u))}t.add(Gu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fu.copy(n.boundingSphere),Fu.applyMatrix4(r),ta.copy(e.ray).recast(e.near),!(Fu.containsPoint(ta.origin)===!1&&(ta.intersectSphere(Fu,g_)===null||ta.origin.distanceToSquared(g_)>(e.far-e.near)**2))&&(m_.copy(r).invert(),ta.copy(e.ray).applyMatrix4(m_),!(n.boundingBox!==null&&ta.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ta)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let m=d[p],_=a[m.materialIndex],y=Math.max(m.start,h.start),b=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let v=y,M=b;v<M;v+=3){let E=o.getX(v),x=o.getX(v+1),S=o.getX(v+2);i=Wu(this,_,e,n,c,u,f,E,x,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,h.start),g=Math.min(o.count,h.start+h.count);for(let m=p,_=g;m<_;m+=3){let y=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);i=Wu(this,a,e,n,c,u,f,y,b,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let m=d[p],_=a[m.materialIndex],y=Math.max(m.start,h.start),b=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=y,M=b;v<M;v+=3){let E=v,x=v+1,S=v+2;i=Wu(this,_,e,n,c,u,f,E,x,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let m=p,_=g;m<_;m+=3){let y=m,b=m+1,v=m+2;i=Wu(this,a,e,n,c,u,f,y,b,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function MS(s,e,t,n,i,r,a,o){let l;if(e.side===Rn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Cr,o),l===null)return null;Vu.copy(o),Vu.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Vu);return c<t.near||c>t.far?null:{distance:c,point:Vu.clone(),object:s}}function Wu(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Bu),s.getVertexPosition(l,zu),s.getVertexPosition(c,Hu);let u=MS(s,e,t,n,Bu,zu,Hu,__);if(u){let f=new F;Gs.getBarycoord(__,Bu,zu,Hu,f),i&&(u.uv=Gs.getInterpolatedAttribute(i,o,l,c,f,new ge)),r&&(u.uv1=Gs.getInterpolatedAttribute(r,o,l,c,f,new ge)),a&&(u.normal=Gs.getInterpolatedAttribute(a,o,l,c,f,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Gs.getNormal(Bu,zu,Hu,d.normal),u.face=d,u.barycoord=f}return u}var Vl=class extends si{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Mn,u=Mn,f,d){super(null,a,o,l,c,u,i,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wl=class extends hi{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ja=new ft,x_=new ft,Xu=[],y_=new xs,TS=new ft,Tl=new Ke,wl=new ys,Xl=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,TS)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ja),y_.copy(e.boundingBox).applyMatrix4(ja),this.boundingBox.union(y_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ja),wl.copy(e.boundingSphere).applyMatrix4(ja),this.boundingSphere.union(wl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Tl.geometry=this.geometry,Tl.material=this.material,Tl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(n),e.ray.intersectsSphere(wl)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ja),x_.multiplyMatrices(n,ja),Tl.matrixWorld=x_,Tl.raycast(e,Xu);for(let a=0,o=Xu.length;a<o;a++){let l=Xu[a];l.instanceId=r,l.object=this,t.push(l)}Xu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Wl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vl(new Float32Array(i*this.count),i,this.count,$h,Xi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},na=new ys,wS=new ge(.5,.5),qu=new F,vr=class{constructor(e=new wi,t=new wi,n=new wi,i=new wi,r=new wi,a=new wi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hi,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],h=r[7],p=r[8],g=r[9],m=r[10],_=r[11],y=r[12],b=r[13],v=r[14],M=r[15];if(i[0].setComponents(c-a,h-u,_-p,M-y).normalize(),i[1].setComponents(c+a,h+u,_+p,M+y).normalize(),i[2].setComponents(c+o,h+f,_+g,M+b).normalize(),i[3].setComponents(c-o,h-f,_-g,M-b).normalize(),n)i[4].setComponents(l,d,m,v).normalize(),i[5].setComponents(c-l,h-d,_-m,M-v).normalize();else if(i[4].setComponents(c-l,h-d,_-m,M-v).normalize(),t===Hi)i[5].setComponents(c+l,h+d,_+m,M+v).normalize();else if(t===no)i[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),na.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),na.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(na)}intersectsSprite(e){na.center.set(0,0,0);let t=wS.distanceTo(e.center);return na.radius=.7071067811865476+t,na.applyMatrix4(e.matrixWorld),this.intersectsSphere(na)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(qu.x=i.normal.x>0?e.max.x:e.min.x,qu.y=i.normal.y>0?e.max.y:e.min.y,qu.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(qu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},v_=new ft,xh=class s{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];v_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new vr),n[i].setFromProjectionMatrix(v_,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new vr),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var co=class extends Vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yh=new F,vh=new F,b_=new ft,El=new Xs,$u=new ys,Sp=new F,S_=new F,ql=class extends Xt{constructor(e=new Qt,t=new co){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)yh.fromBufferAttribute(t,i-1),vh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=yh.distanceTo(vh);e.setAttribute("lineDistance",new at(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$u.copy(n.boundingSphere),$u.applyMatrix4(i),$u.radius+=r,e.ray.intersectsSphere($u)===!1)return;b_.copy(i).invert(),El.copy(e.ray).applyMatrix4(b_);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let h=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=h,m=p-1;g<m;g+=c){let _=u.getX(g),y=u.getX(g+1),b=Yu(this,e,El,l,_,y,g);b&&t.push(b)}if(this.isLineLoop){let g=u.getX(p-1),m=u.getX(h),_=Yu(this,e,El,l,g,m,p-1);_&&t.push(_)}}else{let h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=h,m=p-1;g<m;g+=c){let _=Yu(this,e,El,l,g,g+1,g);_&&t.push(_)}if(this.isLineLoop){let g=Yu(this,e,El,l,p-1,h,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yu(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(yh.fromBufferAttribute(o,i),vh.fromBufferAttribute(o,r),t.distanceSqToSegment(yh,vh,Sp,S_)>n)return;Sp.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Sp);if(!(c<e.near||c>e.far))return{distance:c,point:S_.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var uo=class extends Vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},M_=new ft,kp=new Xs,ju=new ys,Ku=new F,$l=class extends Xt{constructor(e=new Qt,t=new uo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ju.copy(n.boundingSphere),ju.applyMatrix4(i),ju.radius+=r,e.ray.intersectsSphere(ju)===!1)return;M_.copy(i).invert(),kp.copy(e.ray).applyMatrix4(M_);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let p=d,g=h;p<g;p++){let m=c.getX(p);Ku.fromBufferAttribute(f,m),T_(Ku,m,l,i,e,t,this)}}else{let d=Math.max(0,a.start),h=Math.min(f.count,a.start+a.count);for(let p=d,g=h;p<g;p++)Ku.fromBufferAttribute(f,p),T_(Ku,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function T_(s,e,t,n,i,r,a){let o=kp.distanceSqToPoint(s);if(o<t){let l=new F;kp.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Yl=class extends si{constructor(e=[],t=ca,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ho=class extends si{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $s=class extends si{constructor(e,t,n=rs,i,r,a,o=Mn,l=Mn,c,u=Ws,f=1){if(u!==Ws&&u!==js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},jl=class extends $s{constructor(e,t=rs,n=ca,i,r,a=Mn,o=Mn,l,c=Ws){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Kl=class extends si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wi=class s extends Qt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,h=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2));function p(g,m,_,y,b,v,M,E,x,S,k){let C=v/x,N=M/S,L=v/2,D=M/2,A=E/2,U=x+1,z=S+1,O=0,j=0,G=new F;for(let P=0;P<z;P++){let J=P*N-D;for(let Me=0;Me<U;Me++){let Oe=Me*C-L;G[g]=Oe*y,G[m]=J*b,G[_]=A,c.push(G.x,G.y,G.z),G[g]=0,G[m]=0,G[_]=E>0?1:-1,u.push(G.x,G.y,G.z),f.push(Me/x),f.push(1-P/S),O+=1}}for(let P=0;P<S;P++)for(let J=0;J<x;J++){let Me=d+J+U*P,Oe=d+J+U*(P+1),$=d+(J+1)+U*(P+1),ce=d+(J+1)+U*P;l.push(Me,Oe,ce),l.push(Oe,$,ce),j+=6}o.addGroup(h,j,k),h+=j,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Zl=class s extends Qt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,u=new ge;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let h=n+f/t*i;c.x=e*Math.cos(h),c.y=e*Math.sin(h),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},fo=class s extends Qt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],f=[],d=[],h=[],p=0,g=[],m=n/2,_=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(h,2));function y(){let v=new F,M=new F,E=0,x=(t-e)/n;for(let S=0;S<=r;S++){let k=[],C=S/r,N=C*(t-e)+e;for(let L=0;L<=i;L++){let D=L/i,A=D*l+o,U=Math.sin(A),z=Math.cos(A);M.x=N*U,M.y=-C*n+m,M.z=N*z,f.push(M.x,M.y,M.z),v.set(U,x,z).normalize(),d.push(v.x,v.y,v.z),h.push(D,1-C),k.push(p++)}g.push(k)}for(let S=0;S<i;S++)for(let k=0;k<r;k++){let C=g[k][S],N=g[k+1][S],L=g[k+1][S+1],D=g[k][S+1];(e>0||k!==0)&&(u.push(C,N,D),E+=3),(t>0||k!==r-1)&&(u.push(N,L,D),E+=3)}c.addGroup(_,E,0),_+=E}function b(v){let M=p,E=new ge,x=new F,S=0,k=v===!0?e:t,C=v===!0?1:-1;for(let L=1;L<=i;L++)f.push(0,m*C,0),d.push(0,C,0),h.push(.5,.5),p++;let N=p;for(let L=0;L<=i;L++){let A=L/i*l+o,U=Math.cos(A),z=Math.sin(A);x.x=k*z,x.y=m*C,x.z=k*U,f.push(x.x,x.y,x.z),d.push(0,C,0),E.x=U*.5+.5,E.y=z*.5*C+.5,h.push(E.x,E.y),p++}for(let L=0;L<i;L++){let D=M+L,A=N+L;v===!0?u.push(A,A+1,D):u.push(A+1,A,D),S+=3}c.addGroup(_,S,v===!0?1:2),_+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],d=n[i+1]-u,h=(a-u)/d;return(i+h)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new ge:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],r=[],a=[],o=new F,l=new ft;for(let h=0;h<=e;h++){let p=h/e;i[h]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(i[h-1],i[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Je(i[h-1].dot(i[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,p))}a[h].crossVectors(i[h],r[h])}if(t===!0){let h=Math.acos(Je(r[0].dot(r[e]),-1,1));h/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],h*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},po=class extends Ci{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ge){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bh=class extends po{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mm(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,h*=u,i(a,o,d,h)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var w_=new F,E_=new F,Mp=new mm,Tp=new mm,wp=new mm,sa=class extends Ci{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(E_.subVectors(i[0],i[1]).add(i[0]),c=E_);let f=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(w_.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=w_),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Mp.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,p,g,m),Tp.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,p,g,m),wp.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,p,g,m)}else this.curveType==="catmullrom"&&(Mp.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Tp.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),wp.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Mp.calc(l),Tp.calc(l),wp.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function A_(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function ES(s,e){let t=1-s;return t*t*e}function AS(s,e){return 2*(1-s)*s*e}function CS(s,e){return s*s*e}function kl(s,e,t,n){return ES(s,e)+AS(s,t)+CS(s,n)}function RS(s,e){let t=1-s;return t*t*t*e}function PS(s,e){let t=1-s;return 3*t*t*s*e}function kS(s,e){return 3*(1-s)*s*s*e}function IS(s,e){return s*s*s*e}function Il(s,e,t,n,i){return RS(s,e)+PS(s,t)+kS(s,n)+IS(s,i)}var Jl=class extends Ci{constructor(e=new ge,t=new ge,n=new ge,i=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ge){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Il(e,i.x,r.x,a.x,o.x),Il(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sh=class extends Ci{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Il(e,i.x,r.x,a.x,o.x),Il(e,i.y,r.y,a.y,o.y),Il(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ql=class extends Ci{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mh=class extends Ci{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends Ci{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(kl(e,i.x,r.x,a.x),kl(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tc=class extends Ci{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(kl(e,i.x,r.x,a.x),kl(e,i.y,r.y,a.y),kl(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nc=class extends Ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(A_(o,l.x,c.x,u.x,f.x),A_(o,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ge().fromArray(i))}return this}},Ip=Object.freeze({__proto__:null,ArcCurve:bh,CatmullRomCurve3:sa,CubicBezierCurve:Jl,CubicBezierCurve3:Sh,EllipseCurve:po,LineCurve:Ql,LineCurve3:Mh,QuadraticBezierCurve:ec,QuadraticBezierCurve3:tc,SplineCurve:nc}),Th=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ip[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ip[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ic=class extends Th{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ql(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ec(this.currentPoint.clone(),new ge(e,t),new ge(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Jl(this.currentPoint.clone(),new ge(e,t),new ge(n,i),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new nc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new po(e,t,n,i,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},mo=class extends ic{constructor(e){super(e),this.uuid=Zs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ic().fromJSON(i))}return this}};function LS(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Tx(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=FS(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let u=o,f=l;for(let d=t;d<i;d+=t){let h=s[d],p=s[d+1];h<o&&(o=h),p<l&&(l=p),h>u&&(u=h),p>f&&(f=p)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return sc(r,a,t,o,l,c,0),a}function Tx(s,e,t,n,i){let r;if(i===jS(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=C_(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=C_(a/n|0,s[a],s[a+1],r);return r&&go(r,r.next)&&(ac(r),r=r.next),r}function ra(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(go(t,t.next)||Wt(t.prev,t,t.next)===0)){if(ac(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function sc(s,e,t,n,i,r,a){if(!s)return;!a&&r&&VS(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?NS(s,n,i,r):DS(s)){e.push(l.i,s.i,c.i),ac(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=OS(ra(s),e),sc(s,e,t,n,i,r,2)):a===2&&US(s,e,t,n,i,r):sc(ra(s),e,t,n,i,r,1);break}}}function DS(s){let e=s.prev,t=s,n=s.next;if(Wt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(i,r,a),f=Math.min(o,l,c),d=Math.max(i,r,a),h=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=h&&Al(i,o,r,l,a,c,p.x,p.y)&&Wt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function NS(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Wt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,f=r.y,d=a.y,h=Math.min(o,l,c),p=Math.min(u,f,d),g=Math.max(o,l,c),m=Math.max(u,f,d),_=Lp(h,p,e,t,n),y=Lp(g,m,e,t,n),b=s.prevZ,v=s.nextZ;for(;b&&b.z>=_&&v&&v.z<=y;){if(b.x>=h&&b.x<=g&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&Al(o,u,l,f,c,d,b.x,b.y)&&Wt(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=h&&v.x<=g&&v.y>=p&&v.y<=m&&v!==i&&v!==a&&Al(o,u,l,f,c,d,v.x,v.y)&&Wt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=_;){if(b.x>=h&&b.x<=g&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&Al(o,u,l,f,c,d,b.x,b.y)&&Wt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=h&&v.x<=g&&v.y>=p&&v.y<=m&&v!==i&&v!==a&&Al(o,u,l,f,c,d,v.x,v.y)&&Wt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function OS(s,e){let t=s;do{let n=t.prev,i=t.next.next;!go(n,i)&&Ex(n,t,t.next,i)&&rc(n,i)&&rc(i,n)&&(e.push(n.i,t.i,i.i),ac(t),ac(t.next),t=s=i),t=t.next}while(t!==s);return ra(t)}function US(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qS(a,o)){let l=Ax(a,o);a=ra(a,a.next),l=ra(l,l.next),sc(a,e,t,n,i,r,0),sc(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function FS(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=Tx(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(XS(c))}i.sort(BS);for(let r=0;r<i.length;r++)t=zS(i[r],t);return t}function BS(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function zS(s,e){let t=HS(s,e);if(!t)return e;let n=Ax(t,s);return ra(n,n.next),ra(t,t.next)}function HS(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(go(s,t))return t;do{if(go(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&wx(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let f=Math.abs(i-t.y)/(n-t.x);rc(t,s)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&GS(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function GS(s,e){return Wt(s.prev,s,e.prev)<0&&Wt(e.next,s,s.next)<0}function VS(s,e,t,n){let i=s;do i.z===0&&(i.z=Lp(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,WS(i)}function WS(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Lp(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function XS(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function wx(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Al(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&wx(s,e,t,n,i,r,a,o)}function qS(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!$S(s,e)&&(rc(s,e)&&rc(e,s)&&YS(s,e)&&(Wt(s.prev,s,e.prev)||Wt(s,e.prev,e))||go(s,e)&&Wt(s.prev,s,s.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function go(s,e){return s.x===e.x&&s.y===e.y}function Ex(s,e,t,n){let i=Ju(Wt(s,e,t)),r=Ju(Wt(s,e,n)),a=Ju(Wt(t,n,s)),o=Ju(Wt(t,n,e));return!!(i!==r&&a!==o||i===0&&Zu(s,t,e)||r===0&&Zu(s,n,e)||a===0&&Zu(t,s,n)||o===0&&Zu(t,e,n))}function Zu(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ju(s){return s>0?1:s<0?-1:0}function $S(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Ex(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function rc(s,e){return Wt(s.prev,s,s.next)<0?Wt(s,e,s.next)>=0&&Wt(s,s.prev,e)>=0:Wt(s,e,s.prev)<0||Wt(s,s.next,e)<0}function YS(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Ax(s,e){let t=Dp(s.i,s.x,s.y),n=Dp(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function C_(s,e,t,n){let i=Dp(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ac(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Dp(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jS(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Np=class{static triangulate(e,t,n=2){return LS(e,t,n)}},eo=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];R_(e),P_(n,e);let a=e.length;t.forEach(R_);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,P_(n,t[l]);let o=Np.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function R_(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function P_(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var br=class s extends Qt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,f=e/o,d=t/l,h=[],p=[],g=[],m=[];for(let _=0;_<u;_++){let y=_*d-a;for(let b=0;b<c;b++){let v=b*f-r;p.push(v,-y,0),g.push(0,0,1),m.push(b/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<o;y++){let b=y+c*_,v=y+c*(_+1),M=y+1+c*(_+1),E=y+1+c*_;h.push(b,v,E),h.push(v,M,E)}this.setIndex(h),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(g,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},_o=class s extends Qt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],f=e,d=(t-e)/i,h=new F,p=new ge;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let _=r+m/n*a;h.x=f*Math.cos(_),h.y=f*Math.sin(_),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,u.push(p.x,p.y)}f+=d}for(let g=0;g<i;g++){let m=g*(n+1);for(let _=0;_<n;_++){let y=_+m,b=y,v=y+n+1,M=y+n+2,E=y+1;o.push(b,v,E),o.push(v,M,E)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},oc=class s extends Qt{constructor(e=new mo([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new at(i,3)),this.setAttribute("normal",new at(r,3)),this.setAttribute("uv",new at(a,2));function c(u){let f=i.length/3,d=u.extractPoints(t),h=d.shape,p=d.holes;eo.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,_=p.length;m<_;m++){let y=p[m];eo.isClockWise(y)===!0&&(p[m]=y.reverse())}let g=eo.triangulateShape(h,p);for(let m=0,_=p.length;m<_;m++){let y=p[m];h=h.concat(y)}for(let m=0,_=h.length;m<_;m++){let y=h[m];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,_=g.length;m<_;m++){let y=g[m],b=y[0]+f,v=y[1]+f,M=y[2]+f;n.push(b,v,M),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return KS(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function KS(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Sr=class s extends Qt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new F,d=new F,h=[],p=[],g=[],m=[];for(let _=0;_<=n;_++){let y=[],b=_/n,v=a+b*o,M=e*Math.cos(v),E=Math.sqrt(e*e-M*M),x=0;_===0&&a===0?x=.5/t:_===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let k=S/t,C=i+k*r;f.x=-E*Math.cos(C),f.y=M,f.z=E*Math.sin(C),p.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),m.push(k+x,1-b),y.push(c++)}u.push(y)}for(let _=0;_<n;_++)for(let y=0;y<t;y++){let b=u[_][y+1],v=u[_][y],M=u[_+1][y],E=u[_+1][y+1];(_!==0||a>0)&&h.push(b,v,E),(_!==n-1||l<Math.PI)&&h.push(v,M,E)}this.setIndex(h),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(g,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var lc=class s extends Qt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],f=[],d=new F,h=new F,p=new F;for(let g=0;g<=n;g++){let m=a+g/n*o;for(let _=0;_<=i;_++){let y=_/i*r;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(h,d).normalize(),u.push(p.x,p.y,p.z),f.push(_/i),f.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){let _=(i+1)*g+m-1,y=(i+1)*(g-1)+m-1,b=(i+1)*(g-1)+m,v=(i+1)*g+m;l.push(_,y,v),l.push(y,b,v)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var xo=class s extends Qt{constructor(e=new tc(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new ge,u=new F,f=[],d=[],h=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(h,2));function g(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),y(),_()}function m(b){u=e.getPointAt(b/t,u);let v=a.normals[b],M=a.binormals[b];for(let E=0;E<=i;E++){let x=E/i*Math.PI*2,S=Math.sin(x),k=-Math.cos(x);l.x=k*v.x+S*M.x,l.y=k*v.y+S*M.y,l.z=k*v.z+S*M.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function _(){for(let b=1;b<=t;b++)for(let v=1;v<=i;v++){let M=(i+1)*(b-1)+(v-1),E=(i+1)*b+(v-1),x=(i+1)*b+v,S=(i+1)*(b-1)+v;p.push(M,E,S),p.push(E,x,S)}}function y(){for(let b=0;b<=t;b++)for(let v=0;v<=i;v++)c.x=b/t,c.y=v/i,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Ip[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ha(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(k_(i))i.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(k_(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Vn(s){let e={};for(let t=0;t<s.length;t++){let n=ha(s[t]);for(let i in n)e[i]=n[i]}return e}function k_(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ZS(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function gm(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Cx={clone:ha,merge:Vn},JS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,QS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vs=class extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=JS,this.fragmentShader=QS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ha(e.uniforms),this.uniformsGroups=ZS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(i.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Bt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new We().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wh=class extends vs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mn=class extends Vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var cc=class extends Vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=zh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Eh=class extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ux,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ah=class extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ka(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Qu(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Mr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ch=class extends Mr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cp,endingEnd:Cp}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rp:r=e,o=2*t-n;break;case Pp:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rp:a=e,l=2*n-t;break;case Pp:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(n-t)/(i-t),g=p*p,m=g*p,_=-d*m+2*d*g-d*p,y=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*p+1,b=(-1-h)*m+(1.5+h)*g+.5*p,v=h*m-h*g;for(let M=0;M!==o;++M)r[M]=_*a[u+M]+y*a[c+M]+b*a[l+M]+v*a[f+M];return r}},Rh=class extends Mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},Ph=class extends Mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},kh=class extends Mr{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(i-t),g=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*p;return r}let d=o*2,h=e-1;for(let p=0;p!==o;++p){let g=a[c+p],m=a[l+p],_=h*d+p*2,y=f[_],b=f[_+1],v=e*d+p*2,M=u[v],E=u[v+1],x=tM(n,t,y,M,i);r[p]=Rx(x,g,b,E,m)}return r}};function Rx(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function eM(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function tM(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Rx(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=eM(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ri=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ka(t,this.TimeBufferType),this.values=Ka(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ka(e.times,Array),values:Ka(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Qu(e.settings)&&(n.settings={inTangents:Ka(e.settings.inTangents,Array),outTangents:Ka(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new kh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ll:t=this.InterpolantFactoryMethodDiscrete;break;case fh:t=this.InterpolantFactoryMethodLinear;break;case nh:t=this.InterpolantFactoryMethodSmooth;break;case Ap:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ll;case this.InterpolantFactoryMethodLinear:return fh;case this.InterpolantFactoryMethodSmooth:return nh;case this.InterpolantFactoryMethodBezier:return Ap}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Qu(this.settings)&&(I_(this.settings.inTangents,e),I_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Qu(this.settings)&&(L_(this.settings.inTangents,e),L_(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Xb(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===nh,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let f=o*n,d=f-n,h=f+n;for(let p=0;p!==n;++p){let g=t[f+p];if(g!==t[d+p]||g!==t[h+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let h=0;h!==n;++h)t[d+h]=t[f+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Qu(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function I_(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function L_(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Ri.prototype.ValueTypeName="";Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=fh;var Tr=class extends Ri{constructor(e,t,n){super(e,t,n)}};Tr.prototype.ValueTypeName="bool";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=Ll;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ih=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}};Ih.prototype.ValueTypeName="color";var Lh=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}};Lh.prototype.ValueTypeName="number";var Dh=class extends Mr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},uc=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Dh(this.times,this.values,this.getValueSize(),e)}};uc.prototype.ValueTypeName="quaternion";uc.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends Ri{constructor(e,t,n){super(e,t,n)}};wr.prototype.ValueTypeName="string";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=Ll;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Nh=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}};Nh.prototype.ValueTypeName="vector";var Oh=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],p=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Px=new Oh,Uh=class{constructor(e){this.manager=e!==void 0?e:Px,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Uh.DEFAULT_MATERIAL_NAME="__DEFAULT";var yo=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hc=class extends yo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ep=new ft,D_=new F,N_=new F,dc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;D_.setFromMatrixPosition(e.matrixWorld),t.position.copy(D_),N_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(N_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Ep.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ep,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===no||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ep)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eh=new F,th=new Ei,ms=new F,fc=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(eh,th,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eh,th,ms.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(eh,th,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eh,th,ms.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yr=new F,O_=new ge,U_=new ge,Cn=class extends fc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=so*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return so*2*Math.atan(Math.tan(Rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,t){return this.getViewBounds(e,O_,U_),t.subVectors(U_,O_)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rl*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Op=class extends dc{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0}},aa=class extends yo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Op}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},pc=class extends fc{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Up=class extends dc{constructor(){super(new pc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mc=class extends yo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Up}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Za=-90,Ja=1,vo=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Cn(Za,Ja,e,t);i.layers=this.layers,this.add(i);let r=new Cn(Za,Ja,e,t);r.layers=this.layers,this.add(r);let a=new Cn(Za,Ja,e,t);a.layers=this.layers,this.add(a);let o=new Cn(Za,Ja,e,t);o.layers=this.layers,this.add(o);let l=new Cn(Za,Ja,e,t);l.layers=this.layers,this.add(l);let c=new Cn(Za,Ja,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Fh=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _m="\\[\\]\\.:\\/",nM=new RegExp("["+_m+"]","g"),xm="[^"+_m+"]",iM="[^"+_m.replace("\\.","")+"]",sM=/((?:WC+[\/:])*)/.source.replace("WC",xm),rM=/(WCOD+)?/.source.replace("WCOD",iM),aM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xm),oM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xm),lM=new RegExp("^"+sM+rM+aM+oM+"$"),cM=["material","materials","bones","map"],Fp=class{constructor(e,t,n){let i=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nM,"")}static parseTrackName(e){let t=lM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);cM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Fp;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aC=new Float32Array(1);var F_=new ft,gc=class{constructor(e,t,n=0,i=1/0){this.ray=new Xs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ge("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return F_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(F_),this}intersectObject(e,t=!0,n=[]){return Bp(e,this,n,t),n.sort(B_),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Bp(e[i],this,n,t);return n.sort(B_),n}};function B_(s,e){return s.distance-e.distance}function Bp(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Bp(r[a],e,t,!0)}}var bo=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Tm=class Tm{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};Tm.prototype.isMatrix2=!0;var zp=Tm;var _c=class extends ss{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ym(s,e,t,n){let i=uM(n);switch(t){case im:return s*e;case $h:return s*e/i.components*i.byteLength;case Yh:return s*e/i.components*i.byteLength;case Rr:return s*e*2/i.components*i.byteLength;case jh:return s*e*2/i.components*i.byteLength;case sm:return s*e*3/i.components*i.byteLength;case os:return s*e*4/i.components*i.byteLength;case Kh:return s*e*4/i.components*i.byteLength;case bc:case Sc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Mc:case Tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jh:case ed:return Math.max(s,16)*Math.max(e,8)/4;case Zh:case Qh:return Math.max(s,8)*Math.max(e,8)/2;case td:case nd:case sd:case rd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case id:case wc:case ad:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case od:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ld:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case cd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ud:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case hd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case dd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case fd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case pd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case md:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case gd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case _d:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case xd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case yd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case vd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case bd:case Sd:case Md:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Td:case wd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ec:case Ed:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uM(s){switch(s){case di:case Qp:return{byteLength:1,components:1};case Eo:case em:case as:return{byteLength:2,components:1};case Xh:case qh:return{byteLength:2,components:4};case rs:case Wh:case Xi:return{byteLength:4,components:1};case tm:case nm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jx(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function dM(s){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,f=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=s.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)h=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=s.HALF_FLOAT:h=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=s.SHORT;else if(c instanceof Uint32Array)h=s.UNSIGNED_INT;else if(c instanceof Int32Array)h=s.INT;else if(c instanceof Int8Array)h=s.BYTE;else if(c instanceof Uint8Array)h=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,u);else{f.sort((h,p)=>h.start-p.start);let d=0;for(let h=1;h<f.length;h++){let p=f[d],g=f[h];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++d,f[d]=g)}f.length=d+1;for(let h=0,p=f.length;h<p;h++){let g=f[h];s.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var fM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,mM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_M=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,SM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,MM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,TM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,EM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,AM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,CM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,RM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,PM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,IM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,LM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,DM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,NM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,OM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,UM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,FM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,BM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,HM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,GM="gl_FragColor = linearToOutputTexel( gl_FragColor );",VM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,WM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,XM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$M=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,YM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,KM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ZM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,JM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,QM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,e1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,s1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,r1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,u1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,h1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,f1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,S1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,R1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,k1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,N1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,O1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,G1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,K1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Z1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,J1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,eT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,nT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rT=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,aT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,oT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mT=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_T=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,yT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,bT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ST=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,MT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ET=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,AT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,CT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,RT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,IT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,LT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,DT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,NT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,UT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,BT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,HT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,GT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,VT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,WT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,XT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qe={alphahash_fragment:fM,alphahash_pars_fragment:pM,alphamap_fragment:mM,alphamap_pars_fragment:gM,alphatest_fragment:_M,alphatest_pars_fragment:xM,aomap_fragment:yM,aomap_pars_fragment:vM,batching_pars_vertex:bM,batching_vertex:SM,begin_vertex:MM,beginnormal_vertex:TM,bsdfs:wM,iridescence_fragment:EM,bumpmap_pars_fragment:AM,clipping_planes_fragment:CM,clipping_planes_pars_fragment:RM,clipping_planes_pars_vertex:PM,clipping_planes_vertex:kM,color_fragment:IM,color_pars_fragment:LM,color_pars_vertex:DM,color_vertex:NM,common:OM,defaultnormal_vertex:UM,displacementmap_pars_vertex:FM,displacementmap_vertex:BM,emissivemap_fragment:zM,emissivemap_pars_fragment:HM,colorspace_fragment:GM,colorspace_pars_fragment:VM,envmap_fragment:WM,envmap_common_pars_fragment:XM,envmap_pars_fragment:qM,envmap_pars_vertex:$M,envmap_physical_pars_fragment:s1,envmap_vertex:YM,fog_vertex:jM,fog_pars_vertex:KM,fog_fragment:ZM,fog_pars_fragment:JM,gradientmap_pars_fragment:QM,lightmap_pars_fragment:e1,lights_lambert_fragment:t1,lights_lambert_pars_fragment:n1,lights_pars_begin:i1,lights_toon_fragment:r1,lights_toon_pars_fragment:a1,lights_phong_fragment:o1,lights_phong_pars_fragment:l1,lights_physical_fragment:c1,lights_physical_pars_fragment:u1,lights_fragment_begin:h1,lights_fragment_maps:d1,lights_fragment_end:f1,lightprobes_pars_fragment:p1,logdepthbuf_fragment:m1,logdepthbuf_pars_fragment:g1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:x1,map_fragment:y1,map_pars_fragment:v1,map_particle_fragment:b1,map_particle_pars_fragment:S1,metalnessmap_fragment:M1,metalnessmap_pars_fragment:T1,morphinstance_vertex:w1,morphcolor_vertex:E1,morphnormal_vertex:A1,morphtarget_pars_vertex:C1,morphtarget_vertex:R1,normal_fragment_begin:P1,normal_fragment_maps:k1,normal_pars_fragment:I1,normal_pars_vertex:L1,normal_vertex:D1,normalmap_pars_fragment:N1,clearcoat_normal_fragment_begin:O1,clearcoat_normal_fragment_maps:U1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:B1,opaque_fragment:z1,packing:H1,premultiplied_alpha_fragment:G1,project_vertex:V1,dithering_fragment:W1,dithering_pars_fragment:X1,roughnessmap_fragment:q1,roughnessmap_pars_fragment:$1,shadowmap_pars_fragment:Y1,shadowmap_pars_vertex:j1,shadowmap_vertex:K1,shadowmask_pars_fragment:Z1,skinbase_vertex:J1,skinning_pars_vertex:Q1,skinning_vertex:eT,skinnormal_vertex:tT,specularmap_fragment:nT,specularmap_pars_fragment:iT,tonemapping_fragment:sT,tonemapping_pars_fragment:rT,transmission_fragment:aT,transmission_pars_fragment:oT,uv_pars_fragment:lT,uv_pars_vertex:cT,uv_vertex:uT,worldpos_vertex:hT,background_vert:dT,background_frag:fT,backgroundCube_vert:pT,backgroundCube_frag:mT,cube_vert:gT,cube_frag:_T,depth_vert:xT,depth_frag:yT,distance_vert:vT,distance_frag:bT,equirect_vert:ST,equirect_frag:MT,linedashed_vert:TT,linedashed_frag:wT,meshbasic_vert:ET,meshbasic_frag:AT,meshlambert_vert:CT,meshlambert_frag:RT,meshmatcap_vert:PT,meshmatcap_frag:kT,meshnormal_vert:IT,meshnormal_frag:LT,meshphong_vert:DT,meshphong_frag:NT,meshphysical_vert:OT,meshphysical_frag:UT,meshtoon_vert:FT,meshtoon_frag:BT,points_vert:zT,points_frag:HT,shadow_vert:GT,shadow_frag:VT,sprite_vert:WT,sprite_frag:XT},Te={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Ms={basic:{uniforms:Vn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Vn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Vn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Vn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Vn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Vn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Vn([Te.points,Te.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Vn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Vn([Te.common,Te.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Vn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Vn([Te.sprite,Te.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Vn([Te.common,Te.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Vn([Te.lights,Te.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Ms.physical={uniforms:Vn([Ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Cd={r:0,b:0,g:0},qT=new ft,Qx=new We;Qx.set(-1,0,0,0,1,0,0,0,1);function $T(s,e,t,n,i,r){let a=new Xe(0),o=i===!0?0:1,l,c,u=null,f=0,d=null;function h(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let v=y.backgroundBlurriness>0;b=e.get(b,v)}return b}function p(y){let b=!1,v=h(y);v===null?m(a,o):v&&v.isColor&&(m(v,1),b=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,b){let v=h(b);v&&v.isCubeTexture?(c===void 0&&(c=new Ke(new Wi(1,1,1),new vs({name:"BackgroundCubeMaterial",uniforms:ha(Ms.backgroundCube.uniforms),vertexShader:Ms.backgroundCube.vertexShader,fragmentShader:Ms.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qT.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qx),c.material.toneMapped=ct.getTransfer(v.colorSpace)!==wt,(u!==v||f!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ke(new br(2,2),new vs({name:"BackgroundMaterial",uniforms:ha(Ms.background.uniforms),vertexShader:Ms.background.vertexShader,fragmentShader:Ms.background.fragmentShader,side:Cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ct.getTransfer(v.colorSpace)!==wt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,b){y.getRGB(Cd,gm(s)),t.buffers.color.setClear(Cd.r,Cd.g,Cd.b,b,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:g,dispose:_}}function YT(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(N,L,D,A,U){let z=!1,O=f(N,A,D,L);r!==O&&(r=O,c(r.object)),z=h(N,A,D,U),z&&p(N,A,D,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,v(N,L,D,A),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function u(N){return s.deleteVertexArray(N)}function f(N,L,D,A){let U=A.wireframe===!0,z=n[L.id];z===void 0&&(z={},n[L.id]=z);let O=N.isInstancedMesh===!0?N.id:0,j=z[O];j===void 0&&(j={},z[O]=j);let G=j[D.id];G===void 0&&(G={},j[D.id]=G);let P=G[U];return P===void 0&&(P=d(l()),G[U]=P),P}function d(N){let L=[],D=[],A=[];for(let U=0;U<t;U++)L[U]=0,D[U]=0,A[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:A,object:N,attributes:{},index:null}}function h(N,L,D,A){let U=r.attributes,z=L.attributes,O=0,j=D.getAttributes();for(let G in j)if(j[G].location>=0){let J=U[G],Me=z[G];if(Me===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(Me=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(Me=N.instanceColor)),J===void 0||J.attribute!==Me||Me&&J.data!==Me.data)return!0;O++}return r.attributesNum!==O||r.index!==A}function p(N,L,D,A){let U={},z=L.attributes,O=0,j=D.getAttributes();for(let G in j)if(j[G].location>=0){let J=z[G];J===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(J=N.instanceColor));let Me={};Me.attribute=J,J&&J.data&&(Me.data=J.data),U[G]=Me,O++}r.attributes=U,r.attributesNum=O,r.index=A}function g(){let N=r.newAttributes;for(let L=0,D=N.length;L<D;L++)N[L]=0}function m(N){_(N,0)}function _(N,L){let D=r.newAttributes,A=r.enabledAttributes,U=r.attributeDivisors;D[N]=1,A[N]===0&&(s.enableVertexAttribArray(N),A[N]=1),U[N]!==L&&(s.vertexAttribDivisor(N,L),U[N]=L)}function y(){let N=r.newAttributes,L=r.enabledAttributes;for(let D=0,A=L.length;D<A;D++)L[D]!==N[D]&&(s.disableVertexAttribArray(D),L[D]=0)}function b(N,L,D,A,U,z,O){O===!0?s.vertexAttribIPointer(N,L,D,U,z):s.vertexAttribPointer(N,L,D,A,U,z)}function v(N,L,D,A){g();let U=A.attributes,z=D.getAttributes(),O=L.defaultAttributeValues;for(let j in z){let G=z[j];if(G.location>=0){let P=U[j];if(P===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(P=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(P=N.instanceColor)),P!==void 0){let J=P.normalized,Me=P.itemSize,Oe=e.get(P);if(Oe===void 0)continue;let $=Oe.buffer,ce=Oe.type,ye=Oe.bytesPerElement,ve=ce===s.INT||ce===s.UNSIGNED_INT||P.gpuType===Wh;if(P.isInterleavedBufferAttribute){let he=P.data,Ie=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Be=P.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ae=0;Ae<G.locationSize;Ae++)_(G.location+Ae,he.meshPerAttribute);N.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ae=0;Ae<G.locationSize;Ae++)m(G.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Ae=0;Ae<G.locationSize;Ae++)b(G.location+Ae,Me/G.locationSize,ce,J,Ie*ye,(Be+Me/G.locationSize*Ae)*ye,ve)}else{if(P.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)_(G.location+he,P.meshPerAttribute);N.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let he=0;he<G.locationSize;he++)m(G.location+he);s.bindBuffer(s.ARRAY_BUFFER,$);for(let he=0;he<G.locationSize;he++)b(G.location+he,Me/G.locationSize,ce,J,Me*ye,Me/G.locationSize*he*ye,ve)}}else if(O!==void 0){let J=O[j];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(G.location,J);break;case 3:s.vertexAttrib3fv(G.location,J);break;case 4:s.vertexAttrib4fv(G.location,J);break;default:s.vertexAttrib1fv(G.location,J)}}}}y()}function M(){k();for(let N in n){let L=n[N];for(let D in L){let A=L[D];for(let U in A){let z=A[U];for(let O in z)u(z[O].object),delete z[O];delete A[U]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;let L=n[N.id];for(let D in L){let A=L[D];for(let U in A){let z=A[U];for(let O in z)u(z[O].object),delete z[O];delete A[U]}}delete n[N.id]}function x(N){for(let L in n){let D=n[L];for(let A in D){let U=D[A];if(U[N.id]===void 0)continue;let z=U[N.id];for(let O in z)u(z[O].object),delete z[O];delete U[N.id]}}}function S(N){for(let L in n){let D=n[L],A=N.isInstancedMesh===!0?N.id:0,U=D[A];if(U!==void 0){for(let z in U){let O=U[z];for(let j in O)u(O[j].object),delete O[j];delete U[z]}delete D[A],Object.keys(D).length===0&&delete n[L]}}}function k(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:k,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function jT(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function KT(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==os&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===as&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==di&&x!==Xi&&!S&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:M,samples:E}}function ZT(s){let e=this,t=null,n=0,i=!1,r=!1,a=new wi,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||i;return i=d,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let p=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,_=s.get(f);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,b=y*4,v=_.clippingState||null;l.value=v,v=u(p,d,b,h);for(let M=0;M!==b;++M)v[M]=t[M];_.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,p){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let _=h+g*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<_)&&(m=new Float32Array(_));for(let b=0,v=h;b!==g;++b,v+=4)a.copy(f[b]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var Pc=class extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Yl(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Wi(5,5,5),r=new vs({name:"CubemapFromEquirect",uniforms:ha(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:oa});r.uniforms.tEquirect.value=t;let a=new Ke(i,r),o=t.minFilter;return t.minFilter===Ys&&(t.minFilter=ii),new vo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},kx=256,JT=3,QT=20,ey=256,ty=16,ew=3,tw=new F,nw=new Xe,Co=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vo(1,10,null),this._boxMesh=new Ke(new Wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=tw}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(nw));let m=new vo(n,i,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=p,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kx,hm(e))}_fromTexture(e,t){e.mapping===ca||e.mapping===wo?this._setSize(e.image.length===0?kx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ix(e,!1,!1),n=Math.log2(e)-JT;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ix(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ca||e.mapping===wo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dx()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=iw(),this._integrationMaterial=sw());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ty);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-ew)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ey*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rw());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function Ix(s,e,t){return new Pc(s,{minFilter:Ys,generateMipmaps:e,type:as,colorSpace:Dl,depthBuffer:t})}function kc(s,e,t){return new vs({name:s,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:Rn,blending:oa,depthTest:!1,depthWrite:!1})}function iw(){return kc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ey}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sw(){return kc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ty}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rw(){return kc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${QT}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Lx(){return kc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Dx(){return kc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function aw(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===Hh||h===Gh)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let g=new Pc(p.height);return g.fromEquirectangularTexture(s,d),e.set(d,g),d.addEventListener("dispose",c),o(g.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,p=h===Hh||h===Gh,g=h===ca||h===wo;if(p||g){let m=t.get(d),_=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new Co(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||g&&y&&l(y)?(n===null&&(n=new Co(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,h){return h===Hh?d.mapping=ca:h===Gh&&(d.mapping=wo),d}function l(d){let h=0,p=6;for(let g=0;g<p;g++)d[g]!==void 0&&h++;return h===p}function c(d){let h=d.target;h.removeEventListener("dispose",c);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function ow(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Cl("WebGLRenderer: "+n+" extension not supported."),i}}}function lw(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let g=r.get(p);g&&(e.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",o),i[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function u(p){let g=p.attributes;for(let m in g)e.update(g[m],s.ARRAY_BUFFER)}function f(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let y=g!==null?g.array.length:m.array.length/3-1,b=m.count>=65535?zl:Bl,v=new b(Math.ceil(y/3)*6,1),M=v.array;if(g!==null){let x=g.array;_=g.version;for(let S=0,k=0;S<y;S+=3){let C=x[S+0],N=x[S+1],L=x[S+2];M[k++]=C,M[k++]=N,M[k++]=N,M[k++]=L,M[k++]=L,M[k++]=C}}else{_=m.version;for(let x=0,S=0;x<y;x+=3){let k=x+0,C=x+1,N=x+2;M[S++]=k,M[S++]=C,M[S++]=C,M[S++]=N,M[S++]=N,M[S++]=k}}v.version=_;let E=r.get(p);E&&e.remove(E),r.set(p,v)}function d(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&f(p)}else f(p);return r.get(p)}function h(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function cw(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,h){h!==0&&(s.drawElementsInstanced(n,d,r,f*a,h),t.update(d,n,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,h);let g=0;for(let m=0;m<h;m++)g+=d[m];t.update(g,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function uw(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function hw(s,e,t){let n=new WeakMap,i=new Bt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let k=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",k)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;h===!0&&(b=1),p===!0&&(b=2),g===!0&&(b=3);let v=o.attributes.position.count*b,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*M*4*f),x=new Fl(E,v,M,f);x.type=Xi,x.needsUpdate=!0;let S=b*4;for(let C=0;C<f;C++){let N=m[C],L=_[C],D=y[C],A=v*M*4*C;for(let U=0;U<N.count;U++){let z=U*S;h===!0&&(i.fromBufferAttribute(N,U),E[A+z+0]=i.x,E[A+z+1]=i.y,E[A+z+2]=i.z,E[A+z+3]=0),p===!0&&(i.fromBufferAttribute(L,U),E[A+z+4]=i.x,E[A+z+5]=i.y,E[A+z+6]=i.z,E[A+z+7]=0),g===!0&&(i.fromBufferAttribute(D,U),E[A+z+8]=i.x,E[A+z+9]=i.y,E[A+z+10]=i.z,E[A+z+11]=D.itemSize===4?i.w:1)}}d={count:f,texture:x,size:new ge(v,M)},n.set(o,d),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];let p=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function dw(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var fw={[qp]:"LINEAR_TONE_MAPPING",[$p]:"REINHARD_TONE_MAPPING",[Yp]:"CINEON_TONE_MAPPING",[yc]:"ACES_FILMIC_TONE_MAPPING",[Kp]:"AGX_TONE_MAPPING",[Zp]:"NEUTRAL_TONE_MAPPING",[jp]:"CUSTOM_TONE_MAPPING"};function pw(s,e,t,n,i,r){let a=new Ai(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Qt;u.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new at([0,2,0,0,2,0],2));let f=new wh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ke(u,f),h=new pc(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,y=null,b=[],v=!1;this.setSize=function(M,E){a.setSize(M,E),o!==null&&o.setSize(M,E),l!==null&&l.setSize(M,E);for(let x=0;x<b.length;x++){let S=b[x];S.setSize&&S.setSize(M,E)}},this.setEffects=function(M){b=M,v=b.length>0&&b[0].isRenderPass===!0;let E=a.width,x=a.height;b.length>0&&o===null&&(o=new Ai(E,x,{type:as,depthBuffer:!1,stencilBuffer:!1}),l=new Ai(E,x,{type:as,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&b.some(k=>k.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new $s(E,x),r===!0&&(c.format=js,c.type=ua)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let k=0;k<b.length;k++){let C=b[k];C.setSize&&C.setSize(E,x),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,E){if(m||M.toneMapping===bs&&b.length===0)return!1;if(y=E,E!==null){let x=E.width,S=E.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return v===!1&&M.setRenderTarget(a),_=M.toneMapping,M.toneMapping=bs,!0},this.hasRenderPass=function(){return v},this.end=function(M,E){M.toneMapping=_,m=!0;let x=a,S=o;for(let k=0;k<b.length;k++){let C=b[k];C.enabled!==!1&&(C.render(M,S,x,E),C.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(p!==M.outputColorSpace||g!==M.toneMapping){p=M.outputColorSpace,g=M.toneMapping,f.defines={},ct.getTransfer(p)===wt&&(f.defines.SRGB_TRANSFER="");let k=fw[g];k&&(f.defines[k]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(y),M.render(d,h),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var ny=new si,iy=new $s(1,1),sy=new jl(1),ry=new Fl,ay=new gh,oy=new Yl,Nx=[],Ox=[],Ux=new Float32Array(16),Fx=new Float32Array(9),Bx=new Float32Array(4);function Ro(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Nx[i];if(r===void 0&&(r=new Float32Array(i),Nx[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function gn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function _n(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function kd(s,e){let t=Ox[e];t===void 0&&(t=new Int32Array(e),Ox[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function mw(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function gw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2fv(this.addr,e),_n(t,e)}}function _w(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;s.uniform3fv(this.addr,e),_n(t,e)}}function xw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4fv(this.addr,e),_n(t,e)}}function yw(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;Bx.set(n),s.uniformMatrix2fv(this.addr,!1,Bx),_n(t,n)}}function vw(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;Fx.set(n),s.uniformMatrix3fv(this.addr,!1,Fx),_n(t,n)}}function bw(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;Ux.set(n),s.uniformMatrix4fv(this.addr,!1,Ux),_n(t,n)}}function Sw(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Mw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2iv(this.addr,e),_n(t,e)}}function Tw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;s.uniform3iv(this.addr,e),_n(t,e)}}function ww(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4iv(this.addr,e),_n(t,e)}}function Ew(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Aw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2uiv(this.addr,e),_n(t,e)}}function Cw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;s.uniform3uiv(this.addr,e),_n(t,e)}}function Rw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4uiv(this.addr,e),_n(t,e)}}function Id(s){return s.version===0&&(s.compareFunction=om,s.needsUpdate=!0),s}function Pw(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Id(iy):r=ny,t.setTexture2D(e||r,i)}function kw(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ay,i)}function Iw(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Id(sy):r=oy,t.setTextureCube(e||r,i)}function Lw(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ry,i)}function Dw(s){switch(s){case 5126:return mw;case 35664:return gw;case 35665:return _w;case 35666:return xw;case 35674:return yw;case 35675:return vw;case 35676:return bw;case 5124:case 35670:return Sw;case 35667:case 35671:return Mw;case 35668:case 35672:return Tw;case 35669:case 35673:return ww;case 5125:return Ew;case 36294:return Aw;case 36295:return Cw;case 36296:return Rw;case 35678:case 36198:case 36298:case 36306:case 35682:return Pw;case 35679:case 36299:case 36307:return kw;case 35680:case 36300:case 36308:case 36293:return Iw;case 36289:case 36303:case 36311:case 36292:return Lw}}function Nw(s,e){s.uniform1fv(this.addr,e)}function Ow(s,e){let t=Ro(e,this.size,2);s.uniform2fv(this.addr,t)}function Uw(s,e){let t=Ro(e,this.size,3);s.uniform3fv(this.addr,t)}function Fw(s,e){let t=Ro(e,this.size,4);s.uniform4fv(this.addr,t)}function Bw(s,e){let t=Ro(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function zw(s,e){let t=Ro(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Hw(s,e){let t=Ro(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Gw(s,e){s.uniform1iv(this.addr,e)}function Vw(s,e){s.uniform2iv(this.addr,e)}function Ww(s,e){s.uniform3iv(this.addr,e)}function Xw(s,e){s.uniform4iv(this.addr,e)}function qw(s,e){s.uniform1uiv(this.addr,e)}function $w(s,e){s.uniform2uiv(this.addr,e)}function Yw(s,e){s.uniform3uiv(this.addr,e)}function jw(s,e){s.uniform4uiv(this.addr,e)}function Kw(s,e,t){let n=this.cache,i=e.length,r=kd(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),_n(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Id(iy):a=ny;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function Zw(s,e,t){let n=this.cache,i=e.length,r=kd(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||ay,r[a])}function Jw(s,e,t){let n=this.cache,i=e.length,r=kd(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),_n(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Id(sy):a=oy;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function Qw(s,e,t){let n=this.cache,i=e.length,r=kd(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||ry,r[a])}function eE(s){switch(s){case 5126:return Nw;case 35664:return Ow;case 35665:return Uw;case 35666:return Fw;case 35674:return Bw;case 35675:return zw;case 35676:return Hw;case 5124:case 35670:return Gw;case 35667:case 35671:return Vw;case 35668:case 35672:return Ww;case 35669:case 35673:return Xw;case 5125:return qw;case 36294:return $w;case 36295:return Yw;case 36296:return jw;case 35678:case 36198:case 36298:case 36306:case 35682:return Kw;case 35679:case 36299:case 36307:return Zw;case 35680:case 36300:case 36308:case 36293:return Jw;case 36289:case 36303:case 36311:case 36292:return Qw}}var Am=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dw(t.type)}},Cm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eE(t.type)}},Rm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},wm=/(\w+)(\])?(\[|\.)?/g;function zx(s,e){s.seq.push(e),s.map[e.id]=e}function tE(s,e,t){let n=s.name,i=n.length;for(wm.lastIndex=0;;){let r=wm.exec(n),a=wm.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){zx(t,c===void 0?new Am(o,s,e):new Cm(o,s,e));break}else{let f=t.map[o];f===void 0&&(f=new Rm(o),zx(t,f)),t=f}}}var Ao=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);tE(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Hx(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var nE=37297,iE=0;function sE(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Gx=new We;function rE(s){ct._getMatrix(Gx,ct.workingColorSpace,s);let e=`mat3( ${Gx.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(s)){case Nl:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Vx(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+sE(s.getShaderSource(e),o)}else return r}function aE(s,e){let t=rE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var oE={[qp]:"Linear",[$p]:"Reinhard",[Yp]:"Cineon",[yc]:"ACESFilmic",[Kp]:"AgX",[Zp]:"Neutral",[jp]:"Custom"};function lE(s,e){let t=oE[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rd=new F;function cE(){ct.getLuminanceCoefficients(Rd);let s=Rd.x.toFixed(4),e=Rd.y.toFixed(4),t=Rd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rc).join(`
`)}function hE(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dE(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Rc(s){return s!==""}function Wx(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xx(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pm(s){return s.replace(fE,pE)}function pE(s,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pm(t)}var mE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qx(s){return s.replace(mE,gE)}function gE(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function $x(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var _E={[xc]:"SHADOWMAP_TYPE_PCF",[So]:"SHADOWMAP_TYPE_VSM"};function xE(s){return _E[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yE={[wo]:"ENVMAP_MODE_REFRACTION"};function vE(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":yE[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bE={[zh]:"ENVMAP_BLENDING_MULTIPLY",[ox]:"ENVMAP_BLENDING_MIX",[lx]:"ENVMAP_BLENDING_ADD"};function SE(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":bE[s.combine]||"ENVMAP_BLENDING_NONE"}function ME(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=xE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=vE(t),f=SE(t),d=uE(t),h=hE(r),p=i.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Rc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Rc).join(`
`),m.length>0&&(m+=`
`)):(g=[$x(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rc).join(`
`),m=[$x(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bs?"#define TONE_MAPPING":"",t.toneMapping!==bs?Qe.tonemapping_pars_fragment:"",t.toneMapping!==bs?lE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,aE("linearToOutputTexel",t.outputColorSpace),cE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rc).join(`
`)),a=Pm(a),a=Wx(a,t),a=Xx(a,t),o=Pm(o),o=Wx(o,t),o=Xx(o,t),a=qx(a),o=qx(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===cm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+a,b=_+m+o,v=Hx(i,i.VERTEX_SHADER,y),M=Hx(i,i.FRAGMENT_SHADER,b);i.attachShader(p,v),i.attachShader(p,M),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function E(C){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(p)||"",L=i.getShaderInfoLog(v)||"",D=i.getShaderInfoLog(M)||"",A=N.trim(),U=L.trim(),z=D.trim(),O=!0,j=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,v,M);else{let G=Vx(i,v,"vertex"),P=Vx(i,M,"fragment");Ge("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+A+`
`+G+`
`+P)}else A!==""?ze("WebGLProgram: Program Info Log:",A):(U===""||z==="")&&(j=!1);j&&(C.diagnostics={runnable:O,programLog:A,vertexShader:{log:U,prefix:g},fragmentShader:{log:z,prefix:m}})}i.deleteShader(v),i.deleteShader(M),x=new Ao(i,p),S=dE(i,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=i.getProgramParameter(p,nE)),k},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iE++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=M,this}var TE=0,km=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Im(e),t.set(e,n)),n}},Im=class{constructor(e){this.id=TE++,this.code=e,this.usedTimes=0}};function wE(s){return s===Rr||s===wc||s===Ec}function EE(s,e,t,n,i,r){let a=new ao,o=new km,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,k,C,N,L){let D=C.fog,A=N.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=e.get(x.envMap||U,z),j=d[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&ze("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let P=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,J=P!==void 0?P.length:0,Me=0;A.morphAttributes.position!==void 0&&(Me=1),A.morphAttributes.normal!==void 0&&(Me=2),A.morphAttributes.color!==void 0&&(Me=3);let Oe,$,ce,ye;if(j){let ne=Ms[j];Oe=ne.vertexShader,$=ne.fragmentShader}else{Oe=x.vertexShader,$=x.fragmentShader;let ne=o.getVertexShaderStage(x),we=o.getFragmentShaderStage(x);o.update(x,ne,we),ce=ne.id,ye=we.id}let ve=s.getRenderTarget(),he=s.state.buffers.depth.getReversed(),Ie=N.isInstancedMesh===!0,Be=N.isBatchedMesh===!0,Ae=!!x.map,qe=!!x.matcap,Le=!!O,Ue=Le&&O.isPMREMTexture===!0,xt=!!x.aoMap,mt=!!x.lightMap,K=!!x.bumpMap&&x.wireframe===!1,st=!!x.normalMap,nn=!!x.displacementMap,Rt=!!x.emissiveMap,ut=!!x.metalnessMap,qt=!!x.roughnessMap,en=x.anisotropy>0,H=x.clearcoat>0,vt=x.diffuseRoughness>0,gt=x.dispersion>0,Ve=x.retroreflectivity>0,de=x.iridescence>0,yt=x.sheen>0,De=x.transmission>0,He=en&&!!x.anisotropyMap,R=H&&!!x.clearcoatMap,T=H&&!!x.clearcoatNormalMap,W=H&&!!x.clearcoatRoughnessMap,re=vt&&!!x.diffuseRoughnessMap,ie=de&&!!x.iridescenceMap,ue=de&&!!x.iridescenceThicknessMap,_e=yt&&!!x.sheenColorMap,X=yt&&!!x.sheenRoughnessMap,ee=!!x.specularMap,le=!!x.specularColorMap,I=!!x.specularIntensityMap,Q=De&&!!x.transmissionMap,Z=De&&!!x.thicknessMap,fe=!!x.gradientMap,oe=!!x.alphaMap,pe=x.alphaTest>0,ae=!!x.alphaHash,me=!!x.extensions,se=bs;x.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(se=s.toneMapping);let te=Ue?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,xe={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Oe,fragmentShader:$,defines:x.defines,customVertexShaderID:ce,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Be,batchingColor:Be&&N._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&N.instanceColor!==null,instancingMorph:Ie&&N.morphTexture!==null,outputColorSpace:ve===null?s.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ae,matcap:qe,envMap:Le,envMapMode:Le&&O.mapping,envMapPMREM:Ue,envMapMaxLod:Ue?te.length-1:null,envMapSize:Ue?te[0].width:null,aoMap:xt,lightMap:mt,bumpMap:K,normalMap:st,displacementMap:nn,emissiveMap:Rt,normalMapObjectSpace:st&&x.normalMapType===hx,normalMapTangentSpace:st&&x.normalMapType===Ac,packedNormalMap:st&&x.normalMapType===Ac&&wE(x.normalMap.format),metalnessMap:ut,roughnessMap:qt,anisotropy:en,anisotropyMap:He,clearcoat:H,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:vt,diffuseRoughnessMap:re,dispersion:gt,retroreflection:Ve,iridescence:de,iridescenceMap:ie,iridescenceThicknessMap:ue,sheen:yt,sheenColorMap:_e,sheenRoughnessMap:X,specularMap:ee,specularColorMap:le,specularIntensityMap:I,transmission:De,transmissionMap:Q,thicknessMap:Z,gradientMap:fe,opaque:x.transparent===!1&&x.blending===Mo&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:pe,alphaHash:ae,combine:x.combine,mapUv:Ae&&h(x.map.channel),aoMapUv:xt&&h(x.aoMap.channel),lightMapUv:mt&&h(x.lightMap.channel),bumpMapUv:K&&h(x.bumpMap.channel),normalMapUv:st&&h(x.normalMap.channel),displacementMapUv:nn&&h(x.displacementMap.channel),emissiveMapUv:Rt&&h(x.emissiveMap.channel),metalnessMapUv:ut&&h(x.metalnessMap.channel),roughnessMapUv:qt&&h(x.roughnessMap.channel),anisotropyMapUv:He&&h(x.anisotropyMap.channel),clearcoatMapUv:R&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:X&&h(x.sheenRoughnessMap.channel),specularMapUv:ee&&h(x.specularMap.channel),specularColorMapUv:le&&h(x.specularColorMap.channel),specularIntensityMapUv:I&&h(x.specularIntensityMap.channel),transmissionMapUv:Q&&h(x.transmissionMap.channel),thicknessMapUv:Z&&h(x.thicknessMap.channel),alphaMapUv:oe&&h(x.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(st||en),vertexNormals:!!A.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!A.attributes.uv&&(Ae||oe),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||A.attributes.normal===void 0&&st===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:he,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(ne=>ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&k.length>0,shadowMapType:s.shadowMap.type,toneMapping:se,decodeVideoTexture:Ae&&x.map.isVideoTexture===!0&&ct.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:Rt&&x.emissiveMap.isVideoTexture===!0&&ct.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pi,flipSided:x.side===Rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:me&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&x.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function g(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let k in x.defines)S.push(k),S.push(x.defines[k]);return x.isRawShaderMaterial===!1&&(m(S,x),_(S,x),S.push(s.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function _(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=d[x.type],k;if(S){let C=Ms[S];k=Cx.clone(C.uniforms)}else k=x.uniforms;return k}function b(x,S){let k=u.get(S);return k!==void 0?++k.usedTimes:(k=new ME(s,S,x,i),c.push(k),u.set(S,k)),k}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:v,releaseShaderCache:M,programs:c,dispose:E}}function AE(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function CE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Yx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function jx(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,p,g,m,_){let y=s[e];return y===void 0?(y={id:d.id,object:d,geometry:h,material:p,materialVariant:a(d),groupOrder:g,renderOrder:d.renderOrder,z:m,group:_},s[e]=y):(y.id=d.id,y.object=d,y.geometry=h,y.material=p,y.materialVariant=a(d),y.groupOrder=g,y.renderOrder=d.renderOrder,y.z=m,y.group=_),e++,y}function l(d,h,p,g,m,_,y){y.reversedDepth===!0&&(m=-m);let b=o(d,h,p,g,m,_);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):t.push(b)}function c(d,h,p,g,m,_){let y=o(d,h,p,g,m,_);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function u(d,h){t.length>1&&t.sort(d||CE),n.length>1&&n.sort(h||Yx),i.length>1&&i.sort(h||Yx)}function f(){for(let d=e,h=s.length;d<h;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:u}}function RE(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new jx,s.set(n,[a])):i>=r.length?(a=new jx,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function PE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Xe};break;case"SpotLight":t={position:new F,direction:new F,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function kE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var IE=0;function LE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function DE(s){let e=new PE,t=kE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let i=new F,r=new ft,a=new ft;function o(c){let u=0,f=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let h=0,p=0,g=0,m=0,_=0,y=0,b=0,v=0,M=0,E=0,x=0,S=0,k=0,C=0;c.sort(LE);for(let L=0,D=c.length;L<D;L++){let A=c[L],U=A.color,z=A.intensity,O=A.distance,j=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Rr?j=A.shadow.map.texture:j=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=U.r*z,f+=U.g*z,d+=U.b*z;else if(A.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(A.sh.coefficients[G],z);C++}else if(A.isSunLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let P=A.shadow,J=t.get(A);J.shadowIntensity=P.intensity,J.shadowBias=P.bias,J.shadowNormalBias=P.normalBias,J.shadowRadius=P.radius,J.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=j;let Me=P.getViewportCount();for(let Oe=0;Oe<Me;Oe++)n.sunShadowMatrix[g+Oe]=P.getMatrix(Oe),n.sunShadowCascade[g+Oe]=P._cascadeData[Oe];g+=Me,p++}n.sun[h]=G,h++}else if(A.isDirectionalLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let P=A.shadow,J=t.get(A);J.shadowIntensity=P.intensity,J.shadowBias=P.bias,J.shadowNormalBias=P.normalBias,J.shadowRadius=P.radius,J.shadowMapSize=P.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=A.shadow.matrix,M++}n.directional[m]=G,m++}else if(A.isSpotLight){let G=e.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(U).multiplyScalar(z),G.distance=O,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,n.spot[y]=G;let P=A.shadow;if(A.map&&(n.spotLightMap[S]=A.map,S++,P.updateMatrices(A),A.castShadow&&k++),n.spotLightMatrix[y]=P.matrix,A.castShadow){let J=t.get(A);J.shadowIntensity=P.intensity,J.shadowBias=P.bias,J.shadowNormalBias=P.normalBias,J.shadowRadius=P.radius,J.shadowMapSize=P.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=j,x++}y++}else if(A.isRectAreaLight){let G=e.get(A);G.color.copy(U).multiplyScalar(z),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),n.rectArea[b]=G,b++}else if(A.isPointLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){let P=A.shadow,J=t.get(A);J.shadowIntensity=P.intensity,J.shadowBias=P.bias,J.shadowNormalBias=P.normalBias,J.shadowRadius=P.radius,J.shadowMapSize=P.mapSize,J.shadowCameraNear=P.camera.near,J.shadowCameraFar=P.camera.far,n.pointShadow[_]=J,n.pointShadowMap[_]=j,n.pointShadowMatrix[_]=A.shadow.matrix,E++}n.point[_]=G,_++}else if(A.isHemisphereLight){let G=e.get(A);G.skyColor.copy(A.color).multiplyScalar(z),G.groundColor.copy(A.groundColor).multiplyScalar(z),n.hemi[v]=G,v++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let N=n.hash;(N.sunLength!==h||N.directionalLength!==m||N.pointLength!==_||N.spotLength!==y||N.rectAreaLength!==b||N.hemiLength!==v||N.numSunShadows!==p||N.numDirectionalShadows!==M||N.numPointShadows!==E||N.numSpotShadows!==x||N.numSpotMaps!==S||N.numLightProbes!==C)&&(n.sun.length=h,n.directional.length=m,n.spot.length=y,n.rectArea.length=b,n.point.length=_,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-k,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=C,N.sunLength=h,N.directionalLength=m,N.pointLength=_,N.spotLength=y,N.rectAreaLength=b,N.hemiLength=v,N.numSunShadows=p,N.numDirectionalShadows=M,N.numPointShadows=E,N.numSpotShadows=x,N.numSpotMaps=S,N.numLightProbes=C,n.version=IE++)}function l(c,u){let f=0,d=0,h=0,p=0,g=0,m=0,_=u.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let v=c[y];if(v.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(_),f++}else if(v.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(_),d++}else if(v.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(_),M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(_),p++}else if(v.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(_),a.identity(),r.copy(v.matrixWorld),r.premultiply(_),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let M=n.point[h];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(_),h++}else if(v.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:n}}function Kx(s){let e=new DE(s),t=[],n=[],i=[];function r(f){u.camera=f,t.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),i.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function NE(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Kx(s),e.set(i,[o])):r>=a.length?(o=new Kx(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var OE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,FE=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],BE=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Zx=new ft,Cc=new F,Em=new F;function zE(s,e,t){let n=new vr,i=new ge,r=new ge,a=new Bt,o=new Eh,l=new Ah,c={},u=t.maxTextureSize,f={[Cr]:Rn,[Rn]:Cr,[Pi]:Pi},d=new vs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:OE,fragmentShader:UE}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let p=new Qt;p.setAttribute("position",new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ke(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xc;let _=this.type;this.render=function(E,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===G_&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xc);let k=s.getRenderTarget(),C=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),L=s.state;L.setBlending(oa),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=_!==this.type;D&&x.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(U=>U.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,U=E.length;A<U;A++){let z=E[A],O=z.shadow;if(O===void 0){ze("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let j=O.getFrameExtents();i.multiply(j),r.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/j.x),i.x=r.x*j.x,O.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/j.y),i.y=r.y*j.y,O.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===So){if(z.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ai(i.x,i.y,{format:Rr,type:as,minFilter:ii,magFilter:ii,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new $s(i.x,i.y,Xi),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=Ws,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Mn,O.map.depthTexture.magFilter=Mn}else z.isPointLight?(O.map=new Pc(i.x),O.map.depthTexture=new jl(i.x,rs)):(O.map=new Ai(i.x,i.y),O.map.depthTexture=new $s(i.x,i.y,rs)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=Ws,this.type===xc?(O.map.depthTexture.compareFunction=G?am:rm,O.map.depthTexture.minFilter=ii,O.map.depthTexture.magFilter=ii):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Mn,O.map.depthTexture.magFilter=Mn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let P=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();z.isPointLight!==!0&&O.updateMatrices(z,S);let J=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let Me=0;Me<P;Me++){let Oe=O.getCamera(Me);if(z.isPointLight){let $=O.camera,ce=O.matrix,ye=z.distance||$.far;ye!==$.far&&($.far=ye,$.updateProjectionMatrix()),Cc.setFromMatrixPosition(z.matrixWorld),$.position.copy(Cc),Em.copy($.position),Em.add(FE[Me]),$.up.copy(BE[Me]),$.lookAt(Em),$.updateMatrixWorld(),ce.makeTranslation(-Cc.x,-Cc.y,-Cc.z),Zx.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Zx,$.coordinateSystem,$.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,Me),s.clear();else{Me===0&&(s.setRenderTarget(O.map),s.clear());let $=O.getViewport(Me);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),L.viewport(a)}n=O.getFrustum(Me),v(x,S,Oe,z,J,this.type)}O.isPointLightShadow!==!0&&this.type===So&&y(O,S),O.needsUpdate=!1}_=this.type,m.needsUpdate=!1,s.setRenderTarget(k,C,N)};function y(E,x){let S=e.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ai(i.x,i.y,{format:Rr,type:as}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(x,null,S,d,g,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(x,null,S,h,g,null)}function b(E,x,S,k){let C=null,N=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)C=N;else if(C=S.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=C.uuid,D=x.uuid,A=c[L];A===void 0&&(A={},c[L]=A);let U=A[D];U===void 0&&(U=C.clone(),A[D]=U,x.addEventListener("dispose",M)),C=U}if(C.visible=x.visible,C.wireframe=x.wireframe,k===So?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let L=s.properties.get(C);L.light=S}return C}function v(E,x,S,k,C,N){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===So)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let A=e.update(E),U=E.material;if(Array.isArray(U)){let z=A.groups;for(let O=0,j=z.length;O<j;O++){let G=z[O],P=U[G.materialIndex];if(P&&P.visible){let J=b(E,P,k,N);E.onBeforeShadow(s,E,x,S,A,J,G),s.renderBufferDirect(S,null,A,J,E,G),E.onAfterShadow(s,E,x,S,A,J,G)}}}else if(U.visible){let z=b(E,U,k,N);E.onBeforeShadow(s,E,x,S,A,z,null),s.renderBufferDirect(S,null,A,z,E,null),E.onAfterShadow(s,E,x,S,A,z,null)}}let D=E.children;for(let A=0,U=D.length;A<U;A++)v(D[A],x,S,k,C,N)}function M(E){E.target.removeEventListener("dispose",M);for(let S in c){let k=c[S],C=E.target.uuid;C in k&&(k[C].dispose(),delete k[C])}}}function HE(s,e){function t(){let I=!1,Q=new Bt,Z=null,fe=new Bt(0,0,0,0);return{setMask:function(oe){Z!==oe&&!I&&(s.colorMask(oe,oe,oe,oe),Z=oe)},setLocked:function(oe){I=oe},setClear:function(oe,pe,ae,me,se){se===!0&&(oe*=me,pe*=me,ae*=me),Q.set(oe,pe,ae,me),fe.equals(Q)===!1&&(s.clearColor(oe,pe,ae,me),fe.copy(Q))},reset:function(){I=!1,Z=null,fe.set(-1,0,0,0)}}}function n(){let I=!1,Q=!1,Z=null,fe=null,oe=null;return{setReversed:function(pe){if(Q!==pe){let ae=e.get("EXT_clip_control");pe?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),Q=pe;let me=oe;oe=null,this.setClear(me)}},getReversed:function(){return Q},setTest:function(pe){pe?he(s.DEPTH_TEST):Ie(s.DEPTH_TEST)},setMask:function(pe){Z!==pe&&!I&&(s.depthMask(pe),Z=pe)},setFunc:function(pe){if(Q&&(pe=bx[pe]),fe!==pe){switch(pe){case sh:s.depthFunc(s.NEVER);break;case rh:s.depthFunc(s.ALWAYS);break;case ah:s.depthFunc(s.LESS);break;case to:s.depthFunc(s.LEQUAL);break;case oh:s.depthFunc(s.EQUAL);break;case lh:s.depthFunc(s.GEQUAL);break;case ch:s.depthFunc(s.GREATER);break;case uh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}fe=pe}},setLocked:function(pe){I=pe},setClear:function(pe){oe!==pe&&(oe=pe,Q&&(pe=1-pe),s.clearDepth(pe))},reset:function(){I=!1,Z=null,fe=null,oe=null,Q=!1}}}function i(){let I=!1,Q=null,Z=null,fe=null,oe=null,pe=null,ae=null,me=null,se=null;return{setTest:function(te){I||(te?he(s.STENCIL_TEST):Ie(s.STENCIL_TEST))},setMask:function(te){Q!==te&&!I&&(s.stencilMask(te),Q=te)},setFunc:function(te,xe,ne){(Z!==te||fe!==xe||oe!==ne)&&(s.stencilFunc(te,xe,ne),Z=te,fe=xe,oe=ne)},setOp:function(te,xe,ne){(pe!==te||ae!==xe||me!==ne)&&(s.stencilOp(te,xe,ne),pe=te,ae=xe,me=ne)},setLocked:function(te){I=te},setClear:function(te){se!==te&&(s.clearStencil(te),se=te)},reset:function(){I=!1,Q=null,Z=null,fe=null,oe=null,pe=null,ae=null,me=null,se=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,u={},f={},d={},h=new WeakMap,p=[],g=null,m=!1,_=null,y=null,b=null,v=null,M=null,E=null,x=null,S=new Xe(0,0,0),k=0,C=!1,N=null,L=null,D=null,A=null,U=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,j=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=j>=2);let P=null,J={},Me=s.getParameter(s.SCISSOR_BOX),Oe=s.getParameter(s.VIEWPORT),$=new Bt().fromArray(Me),ce=new Bt().fromArray(Oe);function ye(I,Q,Z,fe){let oe=new Uint8Array(4),pe=s.createTexture();s.bindTexture(I,pe),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ae=0;ae<Z;ae++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,fe,0,s.RGBA,s.UNSIGNED_BYTE,oe):s.texImage2D(Q+ae,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,oe);return pe}let ve={};ve[s.TEXTURE_2D]=ye(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=ye(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=ye(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=ye(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(s.DEPTH_TEST),a.setFunc(to),K(!1),st(Hp),he(s.CULL_FACE),xt(oa);function he(I){u[I]!==!0&&(s.enable(I),u[I]=!0)}function Ie(I){u[I]!==!1&&(s.disable(I),u[I]=!1)}function Be(I,Q){return d[I]!==Q?(s.bindFramebuffer(I,Q),d[I]=Q,I===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Q),I===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ae(I,Q){let Z=p,fe=!1;if(I){Z=h.get(Q),Z===void 0&&(Z=[],h.set(Q,Z));let oe=I.textures;if(Z.length!==oe.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,ae=oe.length;pe<ae;pe++)Z[pe]=s.COLOR_ATTACHMENT0+pe;Z.length=oe.length,fe=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,fe=!0);fe&&s.drawBuffers(Z)}function qe(I){return g!==I?(s.useProgram(I),g=I,!0):!1}let Le={[la]:s.FUNC_ADD,[W_]:s.FUNC_SUBTRACT,[X_]:s.FUNC_REVERSE_SUBTRACT};Le[q_]=s.MIN,Le[$_]=s.MAX;let Ue={[Y_]:s.ZERO,[j_]:s.ONE,[K_]:s.SRC_COLOR,[Wp]:s.SRC_ALPHA,[nx]:s.SRC_ALPHA_SATURATE,[ex]:s.DST_COLOR,[J_]:s.DST_ALPHA,[Z_]:s.ONE_MINUS_SRC_COLOR,[Xp]:s.ONE_MINUS_SRC_ALPHA,[tx]:s.ONE_MINUS_DST_COLOR,[Q_]:s.ONE_MINUS_DST_ALPHA,[ix]:s.CONSTANT_COLOR,[sx]:s.ONE_MINUS_CONSTANT_COLOR,[rx]:s.CONSTANT_ALPHA,[ax]:s.ONE_MINUS_CONSTANT_ALPHA};function xt(I,Q,Z,fe,oe,pe,ae,me,se,te){if(I===oa){m===!0&&(Ie(s.BLEND),m=!1);return}if(m===!1&&(he(s.BLEND),m=!0),I!==V_){if(I!==_||te!==C){if((y!==la||M!==la)&&(s.blendEquation(s.FUNC_ADD),y=la,M=la),te)switch(I){case Mo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case To:s.blendFunc(s.ONE,s.ONE);break;case Gp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vp:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ge("WebGLState: Invalid blending: ",I);break}else switch(I){case Mo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case To:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Gp:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vp:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",I);break}b=null,v=null,E=null,x=null,S.set(0,0,0),k=0,_=I,C=te}return}oe=oe||Q,pe=pe||Z,ae=ae||fe,(Q!==y||oe!==M)&&(s.blendEquationSeparate(Le[Q],Le[oe]),y=Q,M=oe),(Z!==b||fe!==v||pe!==E||ae!==x)&&(s.blendFuncSeparate(Ue[Z],Ue[fe],Ue[pe],Ue[ae]),b=Z,v=fe,E=pe,x=ae),(me.equals(S)===!1||se!==k)&&(s.blendColor(me.r,me.g,me.b,se),S.copy(me),k=se),_=I,C=!1}function mt(I,Q){I.side===Pi?Ie(s.CULL_FACE):he(s.CULL_FACE);let Z=I.side===Rn;Q&&(Z=!Z),K(Z),I.blending===Mo&&I.transparent===!1?xt(oa):xt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let fe=I.stencilWrite;o.setTest(fe),fe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Rt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):Ie(s.SAMPLE_ALPHA_TO_COVERAGE)}function K(I){N!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),N=I)}function st(I){I!==z_?(he(s.CULL_FACE),I!==L&&(I===Hp?s.cullFace(s.BACK):I===H_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ie(s.CULL_FACE),L=I}function nn(I){I!==D&&(O&&s.lineWidth(I),D=I)}function Rt(I,Q,Z){I?(he(s.POLYGON_OFFSET_FILL),(A!==Q||U!==Z)&&(A=Q,U=Z,a.getReversed()&&(Q=-Q,Z=-Z),s.polygonOffset(Q,Z))):Ie(s.POLYGON_OFFSET_FILL)}function ut(I){I?he(s.SCISSOR_TEST):Ie(s.SCISSOR_TEST)}function qt(I){I===void 0&&(I=s.TEXTURE0+z-1),P!==I&&(s.activeTexture(I),P=I)}function en(I,Q,Z){Z===void 0&&(P===null?Z=s.TEXTURE0+z-1:Z=P);let fe=J[Z];fe===void 0&&(fe={type:void 0,texture:void 0},J[Z]=fe),(fe.type!==I||fe.texture!==Q)&&(P!==Z&&(s.activeTexture(Z),P=Z),s.bindTexture(I,Q||ve[I]),fe.type=I,fe.texture=Q)}function H(){let I=J[P];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function vt(){try{s.compressedTexImage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function gt(){try{s.compressedTexImage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function Ve(){try{s.texSubImage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function de(){try{s.texSubImage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function yt(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function De(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function He(){try{s.texStorage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function R(){try{s.texStorage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function T(){try{s.texImage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function W(){try{s.texImage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function re(I){return f[I]!==void 0?f[I]:s.getParameter(I)}function ie(I,Q){f[I]!==Q&&(s.pixelStorei(I,Q),f[I]=Q)}function ue(I){$.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function _e(I){ce.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),ce.copy(I))}function X(I,Q){let Z=c.get(Q);Z===void 0&&(Z=new WeakMap,c.set(Q,Z));let fe=Z.get(I);fe===void 0&&(fe=s.getUniformBlockIndex(Q,I.name),s.uniformBlockBinding(Q,fe,fe),Z.set(I,fe))}function ee(I,Q,Z){let oe=c.get(Q).get(I);l[oe]!==Z&&(s.bindBufferBase(s.UNIFORM_BUFFER,oe,Z),l[oe]=Z)}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},f={},P=null,J={},d={},l={},h=new WeakMap,p=[],g=null,m=!1,_=null,y=null,b=null,v=null,M=null,E=null,x=null,S=new Xe(0,0,0),k=0,C=!1,N=null,L=null,D=null,A=null,U=null,$.set(0,0,s.canvas.width,s.canvas.height),ce.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Ie,bindFramebuffer:Be,drawBuffers:Ae,useProgram:qe,setBlending:xt,setMaterial:mt,setFlipSided:K,setCullFace:st,setLineWidth:nn,setPolygonOffset:Rt,setScissorTest:ut,activeTexture:qt,bindTexture:en,unbindTexture:H,compressedTexImage2D:vt,compressedTexImage3D:gt,texImage2D:T,texImage3D:W,pixelStorei:ie,getParameter:re,updateUBOMapping:X,uniformBlockBinding:ee,texStorage2D:He,texStorage3D:R,texSubImage2D:Ve,texSubImage3D:de,compressedTexSubImage2D:yt,compressedTexSubImage3D:De,scissor:ue,viewport:_e,reset:le}}function GE(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,u=new WeakMap,f=new Set,d,h=new WeakMap,p=new Set,g=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,T){return m?new OffscreenCanvas(R,T):Ol("canvas")}function y(R,T,W){let re=1,ie=He(R);if((ie.width>W||ie.height>W)&&(re=W/Math.max(ie.width,ie.height)),re<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let ue=Math.floor(re*ie.width),_e=Math.floor(re*ie.height);d===void 0&&(d=_(ue,_e));let X=T?_(ue,_e):d;return X.width=ue,X.height=_e,X.getContext("2d").drawImage(R,0,0,ue,_e),ze("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ue+"x"+_e+")."),X}else return"data"in R&&ze("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),R;return R}function b(R){return R.generateMipmaps}function v(R){s.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(R,T,W,re,ie,ue=!1){if(R!==null){if(s[R]!==void 0)return s[R];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _e;re&&(_e=e.get("EXT_texture_norm16"),_e||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=T;if(T===s.RED&&(W===s.FLOAT&&(X=s.R32F),W===s.HALF_FLOAT&&(X=s.R16F),W===s.UNSIGNED_BYTE&&(X=s.R8),W===s.UNSIGNED_SHORT&&_e&&(X=_e.R16_EXT),W===s.SHORT&&_e&&(X=_e.R16_SNORM_EXT)),T===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(X=s.R8UI),W===s.UNSIGNED_SHORT&&(X=s.R16UI),W===s.UNSIGNED_INT&&(X=s.R32UI),W===s.BYTE&&(X=s.R8I),W===s.SHORT&&(X=s.R16I),W===s.INT&&(X=s.R32I)),T===s.RG&&(W===s.FLOAT&&(X=s.RG32F),W===s.HALF_FLOAT&&(X=s.RG16F),W===s.UNSIGNED_BYTE&&(X=s.RG8),W===s.UNSIGNED_SHORT&&_e&&(X=_e.RG16_EXT),W===s.SHORT&&_e&&(X=_e.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(X=s.RG8UI),W===s.UNSIGNED_SHORT&&(X=s.RG16UI),W===s.UNSIGNED_INT&&(X=s.RG32UI),W===s.BYTE&&(X=s.RG8I),W===s.SHORT&&(X=s.RG16I),W===s.INT&&(X=s.RG32I)),T===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(X=s.RGB8UI),W===s.UNSIGNED_SHORT&&(X=s.RGB16UI),W===s.UNSIGNED_INT&&(X=s.RGB32UI),W===s.BYTE&&(X=s.RGB8I),W===s.SHORT&&(X=s.RGB16I),W===s.INT&&(X=s.RGB32I)),T===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),W===s.UNSIGNED_INT&&(X=s.RGBA32UI),W===s.BYTE&&(X=s.RGBA8I),W===s.SHORT&&(X=s.RGBA16I),W===s.INT&&(X=s.RGBA32I)),T===s.RGB&&(W===s.UNSIGNED_SHORT&&_e&&(X=_e.RGB16_EXT),W===s.SHORT&&_e&&(X=_e.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),T===s.RGBA){let ee=ue?Nl:ct.getTransfer(ie);W===s.FLOAT&&(X=s.RGBA32F),W===s.HALF_FLOAT&&(X=s.RGBA16F),W===s.UNSIGNED_BYTE&&(X=ee===wt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&_e&&(X=_e.RGBA16_EXT),W===s.SHORT&&_e&&(X=_e.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function x(R,T){let W;return R?T===null||T===rs||T===ua?W=s.DEPTH24_STENCIL8:T===Xi?W=s.DEPTH32F_STENCIL8:T===Eo&&(W=s.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===rs||T===ua?W=s.DEPTH_COMPONENT24:T===Xi?W=s.DEPTH_COMPONENT32F:T===Eo&&(W=s.DEPTH_COMPONENT16),W}function S(R,T){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==Mn&&R.minFilter!==ii?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function k(R){let T=new WeakRef(R);n.get(R).__ref=T,p.add(T),g.register(R,T,T)}function C(R){let T=n.get(R).__ref;T!==void 0&&(p.delete(T),g.unregister(T))}function N(R){D(R.target)}function L(R){A(R.target)}function D(R){R.removeEventListener("dispose",N),C(R),z(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function A(R){R.removeEventListener("dispose",L),C(R),j(R)}function U(){for(let R of p){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?A(T):D(T))}p.clear(),f.clear()}function z(R){let T=n.get(R);if(T.__webglInit===void 0)return;let W=R.source,re=h.get(W);if(re){let ie=re[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&O(R),Object.keys(re).length===0&&h.delete(W)}n.remove(R)}function O(R){let T=n.get(R);s.deleteTexture(T.__webglTexture);let W=R.source,re=h.get(W);delete re[T.__cacheKey],a.memory.textures--}function j(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&D(W),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let ue=0;ue<T.__webglFramebuffer[ie].length;ue++)s.deleteFramebuffer(T.__webglFramebuffer[ie][ue]);else s.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)s.deleteFramebuffer(T.__webglFramebuffer[ie]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let re=R.textures;for(let ie=0,ue=re.length;ie<ue;ie++){let _e=n.get(re[ie]);_e.__webglTexture&&(s.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(re[ie])}n.remove(R)}let G=0;function P(){G=0}function J(){return G}function Me(R){G=R}function Oe(){let R=G;return R>=i.maxTextures&&ze("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,R}function $(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function ce(R,T){let W=n.get(R);if(R.isVideoTexture&&yt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let re=R.image;if(re===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(W,R,T);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+T)}function ye(R,T){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){mt(W,R,T);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+T)}function ve(R,T){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){mt(W,R,T);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+T)}function he(R,T){let W=n.get(R);if(R.version>0&&W.__version!==R.version){K(W,R,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+T)}let Ie={[hh]:s.REPEAT,[gs]:s.CLAMP_TO_EDGE,[dh]:s.MIRRORED_REPEAT},Be={[Mn]:s.NEAREST,[cx]:s.NEAREST_MIPMAP_NEAREST,[vc]:s.NEAREST_MIPMAP_LINEAR,[ii]:s.LINEAR,[Vh]:s.LINEAR_MIPMAP_NEAREST,[Ys]:s.LINEAR_MIPMAP_LINEAR},Ae={[fx]:s.NEVER,[om]:s.ALWAYS,[px]:s.LESS,[rm]:s.LEQUAL,[mx]:s.EQUAL,[am]:s.GEQUAL,[gx]:s.GREATER,[_x]:s.NOTEQUAL};function qe(R,T){if(T.type===Xi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ii||T.magFilter===Vh||T.magFilter===vc||T.magFilter===Ys||T.minFilter===ii||T.minFilter===Vh||T.minFilter===vc||T.minFilter===Ys)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Ie[T.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Ie[T.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Ie[T.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Be[T.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Be[T.minFilter]),T.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Ae[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Mn||T.minFilter!==vc&&T.minFilter!==Ys||T.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Le(R,T){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",N),k(T));let re=T.source,ie=h.get(re);ie===void 0&&(ie={},h.set(re,ie));let ue=$(T);if(ue!==R.__cacheKey){ie[ue]===void 0&&(ie[ue]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ie[ue].usedTimes++;let _e=ie[R.__cacheKey];_e!==void 0&&(ie[R.__cacheKey].usedTimes--,_e.usedTimes===0&&O(T)),R.__cacheKey=ue,R.__webglTexture=ie[ue].texture}return W}function Ue(R,T,W){return Math.floor(Math.floor(R/W)/T)}function xt(R,T,W,re){let ue=R.updateRanges;if(ue.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,W,re,T.data);else{ue.sort((I,Q)=>I.start-Q.start);let _e=0;for(let I=1;I<ue.length;I++){let Q=ue[_e],Z=ue[I],fe=Q.start+Q.count,oe=Ue(Z.start,T.width,4),pe=Ue(Q.start,T.width,4);Z.start<=fe+1&&oe===pe&&Ue(Z.start+Z.count-1,T.width,4)===oe?Q.count=Math.max(Q.count,Z.start+Z.count-Q.start):(++_e,ue[_e]=Z)}ue.length=_e+1;let X=t.getParameter(s.UNPACK_ROW_LENGTH),ee=t.getParameter(s.UNPACK_SKIP_PIXELS),le=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let I=0,Q=ue.length;I<Q;I++){let Z=ue[I],fe=Math.floor(Z.start/4),oe=Math.ceil(Z.count/4),pe=fe%T.width,ae=Math.floor(fe/T.width),me=oe,se=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(s.UNPACK_SKIP_ROWS,ae),t.texSubImage2D(s.TEXTURE_2D,0,pe,ae,me,se,W,re,T.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,X),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,le)}}function mt(R,T,W){let re=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(re=s.TEXTURE_3D);let ie=Le(R,T),ue=T.source;t.bindTexture(re,R.__webglTexture,s.TEXTURE0+W);let _e=n.get(ue);if(ue.version!==_e.__version||ie===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap!="undefined"&&T.image instanceof ImageBitmap)===!1){let se=ct.getPrimaries(ct.workingColorSpace),te=T.colorSpace===Ks?null:ct.getPrimaries(T.colorSpace),xe=T.colorSpace===Ks||se===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let ee=y(T.image,!1,i.maxTextureSize);ee=De(T,ee);let le=r.convert(T.format,T.colorSpace),I=r.convert(T.type),Q=E(T.internalFormat,le,I,T.normalized,T.colorSpace,T.isVideoTexture);qe(re,T);let Z,fe=T.mipmaps,oe=T.isVideoTexture!==!0,pe=_e.__version===void 0||ie===!0,ae=ue.dataReady,me=S(T,ee);if(T.isDepthTexture)Q=x(T.format===js,T.type),pe&&(oe?t.texStorage2D(s.TEXTURE_2D,1,Q,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,Q,ee.width,ee.height,0,le,I,null));else if(T.isDataTexture)if(fe.length>0){oe&&pe&&t.texStorage2D(s.TEXTURE_2D,me,Q,fe[0].width,fe[0].height);for(let se=0,te=fe.length;se<te;se++)Z=fe[se],oe?ae&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,Z.width,Z.height,le,I,Z.data):t.texImage2D(s.TEXTURE_2D,se,Q,Z.width,Z.height,0,le,I,Z.data);T.generateMipmaps=!1}else oe?(pe&&t.texStorage2D(s.TEXTURE_2D,me,Q,ee.width,ee.height),ae&&xt(T,ee,le,I)):t.texImage2D(s.TEXTURE_2D,0,Q,ee.width,ee.height,0,le,I,ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){oe&&pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,me,Q,fe[0].width,fe[0].height,ee.depth);for(let se=0,te=fe.length;se<te;se++)if(Z=fe[se],T.format!==os)if(le!==null)if(oe){if(ae)if(T.layerUpdates.size>0){let xe=ym(Z.width,Z.height,T.format,T.type);for(let ne of T.layerUpdates){let we=Z.data.subarray(ne*xe/Z.data.BYTES_PER_ELEMENT,(ne+1)*xe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,ne,Z.width,Z.height,1,le,we)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,ee.depth,le,Z.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,Q,Z.width,Z.height,ee.depth,0,Z.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ae&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,ee.depth,le,I,Z.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,Q,Z.width,Z.height,ee.depth,0,le,I,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{oe&&pe&&t.texStorage2D(s.TEXTURE_2D,me,Q,fe[0].width,fe[0].height);for(let se=0,te=fe.length;se<te;se++)Z=fe[se],T.format!==os?le!==null?oe?ae&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,Z.width,Z.height,le,Z.data):t.compressedTexImage2D(s.TEXTURE_2D,se,Q,Z.width,Z.height,0,Z.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ae&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,Z.width,Z.height,le,I,Z.data):t.texImage2D(s.TEXTURE_2D,se,Q,Z.width,Z.height,0,le,I,Z.data)}else if(T.isDataArrayTexture)if(oe){if(pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,me,Q,ee.width,ee.height,ee.depth),ae)if(T.layerUpdates.size>0){let se=ym(ee.width,ee.height,T.format,T.type);for(let te of T.layerUpdates){let xe=ee.data.subarray(te*se/ee.data.BYTES_PER_ELEMENT,(te+1)*se/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,ee.width,ee.height,1,le,I,xe)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,le,I,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,ee.width,ee.height,ee.depth,0,le,I,ee.data);else if(T.isData3DTexture)oe?(pe&&t.texStorage3D(s.TEXTURE_3D,me,Q,ee.width,ee.height,ee.depth),ae&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,le,I,ee.data)):t.texImage3D(s.TEXTURE_3D,0,Q,ee.width,ee.height,ee.depth,0,le,I,ee.data);else if(T.isFramebufferTexture){if(pe)if(oe)t.texStorage2D(s.TEXTURE_2D,me,Q,ee.width,ee.height);else{let se=ee.width,te=ee.height;for(let xe=0;xe<me;xe++)t.texImage2D(s.TEXTURE_2D,xe,Q,se,te,0,le,I,null),se>>=1,te>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let se=s.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),ee.parentNode!==se){se.appendChild(ee),f.add(T),se.onpaint=te=>{let xe=te.changedElements;for(let ne of f)xe.includes(ne.image)&&(ne.needsUpdate=!0)},se.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ee);else{let xe=s.RGBA,ne=s.RGBA,we=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,xe,ne,we,ee)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(fe.length>0){if(oe&&pe){let se=He(fe[0]);t.texStorage2D(s.TEXTURE_2D,me,Q,se.width,se.height)}for(let se=0,te=fe.length;se<te;se++)Z=fe[se],oe?ae&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,le,I,Z):t.texImage2D(s.TEXTURE_2D,se,Q,le,I,Z);T.generateMipmaps=!1}else if(oe){if(pe){let se=He(ee);t.texStorage2D(s.TEXTURE_2D,me,Q,se.width,se.height)}ae&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le,I,ee)}else t.texImage2D(s.TEXTURE_2D,0,Q,le,I,ee);b(T)&&T.mipmapsAutoUpdate===!0&&v(re),_e.__version=ue.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function K(R,T,W){if(T.image.length!==6)return;let re=Le(R,T),ie=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+W);let ue=n.get(ie);if(ie.version!==ue.__version||re===!0){t.activeTexture(s.TEXTURE0+W);let _e=ct.getPrimaries(ct.workingColorSpace),X=T.colorSpace===Ks?null:ct.getPrimaries(T.colorSpace),ee=T.colorSpace===Ks||_e===X?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let le=T.isCompressedTexture||T.image[0].isCompressedTexture,I=T.image[0]&&T.image[0].isDataTexture,Q=[];for(let ne=0;ne<6;ne++)!le&&!I?Q[ne]=y(T.image[ne],!0,i.maxCubemapSize):Q[ne]=I?T.image[ne].image:T.image[ne],Q[ne]=De(T,Q[ne]);let Z=Q[0],fe=r.convert(T.format,T.colorSpace),oe=r.convert(T.type),pe=E(T.internalFormat,fe,oe,T.normalized,T.colorSpace),ae=T.isVideoTexture!==!0,me=ue.__version===void 0||re===!0,se=ie.dataReady,te=S(T,Z);qe(s.TEXTURE_CUBE_MAP,T);let xe;if(T.isDepthTexture){if(pe=x(T.format===js,T.type),me)if(ae)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,pe,Z.width,Z.height);else for(let ne=0;ne<6;ne++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,pe,Z.width,Z.height,0,fe,oe,null)}else if(le){ae&&me&&t.texStorage2D(s.TEXTURE_CUBE_MAP,te,pe,Z.width,Z.height);for(let ne=0;ne<6;ne++){xe=Q[ne].mipmaps;for(let we=0;we<xe.length;we++){let rt=xe[we];T.format!==os?fe!==null?ae?se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,0,0,rt.width,rt.height,fe,rt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,pe,rt.width,rt.height,0,rt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,0,0,rt.width,rt.height,fe,oe,rt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,pe,rt.width,rt.height,0,fe,oe,rt.data)}}}else{if(xe=T.mipmaps,ae&&me){xe.length>0&&te++;let ne=He(Q[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,te,pe,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(I){ae?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Q[ne].width,Q[ne].height,fe,oe,Q[ne].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,pe,Q[ne].width,Q[ne].height,0,fe,oe,Q[ne].data);for(let we=0;we<xe.length;we++){let $e=xe[we].image[ne].image;ae?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,0,0,$e.width,$e.height,fe,oe,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,pe,$e.width,$e.height,0,fe,oe,$e.data)}}else{ae?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,fe,oe,Q[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,pe,fe,oe,Q[ne]);for(let we=0;we<xe.length;we++){let rt=xe[we];ae?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,0,0,fe,oe,rt.image[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,pe,fe,oe,rt.image[ne])}}}b(T)&&T.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),ue.__version=ie.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function st(R,T,W,re,ie,ue){let _e=r.convert(W.format,W.colorSpace),X=r.convert(W.type),ee=E(W.internalFormat,_e,X,W.normalized,W.colorSpace),le=n.get(T),I=n.get(W);if(I.__renderTarget=T,!le.__hasExternalTextures){let Q=Math.max(1,T.width>>ue),Z=Math.max(1,T.height>>ue);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,ue,ee,Q,Z,T.depth,0,_e,X,null):t.texImage2D(ie,ue,ee,Q,Z,0,_e,X,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),de(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,ie,I.__webglTexture,0,Ve(T)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,ie,I.__webglTexture,ue),t.bindFramebuffer(s.FRAMEBUFFER,null)}function nn(R,T,W){if(s.bindRenderbuffer(s.RENDERBUFFER,R),T.depthBuffer){let re=T.depthTexture,ie=re&&re.isDepthTexture?re.type:null,ue=x(T.stencilBuffer,ie),_e=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;de(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ve(T),ue,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve(T),ue,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ue,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,R)}else{let re=T.textures;for(let ie=0;ie<re.length;ie++){let ue=re[ie],_e=r.convert(ue.format,ue.colorSpace),X=r.convert(ue.type),ee=E(ue.internalFormat,_e,X,ue.normalized,ue.colorSpace);de(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ve(T),ee,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve(T),ee,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ee,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(R,T,W){let re=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(T.depthTexture);ie.__renderTarget=T;let ue=re?T.depthTexture.image[0]:T.depthTexture.image;(!ie.__webglTexture||ue.width!==T.width||ue.height!==T.height)&&(ue.width=T.width,ue.height=T.height,T.depthTexture.needsUpdate=!0),re?he(T.depthTexture,0):ce(T.depthTexture,0);let _e=ie.__webglTexture,X=Ve(T),ee=re?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,le=T.depthTexture.format===js?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ws)de(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,ee,_e,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,le,ee,_e,0);else if(T.depthTexture.format===js)de(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,ee,_e,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,le,ee,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(R){let T=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let re=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),re){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,re.removeEventListener("dispose",ie)};re.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=re}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let re=0;re<6;re++)Rt(T.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?Rt(T.__webglFramebuffer[0],R,0):Rt(T.__webglFramebuffer,R,0);else if(W){T.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[re]),T.__webglDepthbuffer[re]===void 0)T.__webglDepthbuffer[re]=s.createRenderbuffer(),nn(T.__webglDepthbuffer[re],R,!1);else{let ie=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer[re];s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,ue)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),nn(T.__webglDepthbuffer,R,!1);else{let ie=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,ue)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(R,T,W){let re=n.get(R);T!==void 0&&st(re.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&ut(R)}function en(R){let T=R.texture,W=n.get(R),re=n.get(T);R.addEventListener("dispose",L),k(R);let ie=R.textures,ue=R.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(_e||(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=T.version,a.memory.textures++),ue){W.__webglFramebuffer=[];for(let X=0;X<6;X++)if(T.mipmaps.length>0){W.__webglFramebuffer[X]=[];for(let ee=0;ee<T.mipmaps.length;ee++)W.__webglFramebuffer[X][ee]=s.createFramebuffer()}else W.__webglFramebuffer[X]=s.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let X=0;X<T.mipmaps.length;X++)W.__webglFramebuffer[X]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(_e)for(let X=0,ee=ie.length;X<ee;X++){let le=n.get(ie[X]);le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&de(R)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let X=0;X<ie.length;X++){let ee=ie[X];W.__webglColorRenderbuffer[X]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[X]);let le=r.convert(ee.format,ee.colorSpace),I=r.convert(ee.type),Q=E(ee.internalFormat,le,I,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),Z=Ve(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,Q,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.RENDERBUFFER,W.__webglColorRenderbuffer[X])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),nn(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ue){t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),qe(s.TEXTURE_CUBE_MAP,T);for(let X=0;X<6;X++)if(T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)st(W.__webglFramebuffer[X][ee],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,ee);else st(W.__webglFramebuffer[X],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);b(T)?v(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let X=0,ee=ie.length;X<ee;X++){let le=ie[X],I=n.get(le),Q=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,I.__webglTexture),qe(Q,le),st(W.__webglFramebuffer,R,le,s.COLOR_ATTACHMENT0+X,Q,0),b(le)&&v(Q)}t.unbindTexture()}else{let X=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(X=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(X,re.__webglTexture),qe(X,T),T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)st(W.__webglFramebuffer[ee],R,T,s.COLOR_ATTACHMENT0,X,ee);else st(W.__webglFramebuffer,R,T,s.COLOR_ATTACHMENT0,X,0);b(T)?v(X):T.mipmaps.length>0&&s.texParameteri(X,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&ut(R)}function H(R){let T=R.textures;for(let W=0,re=T.length;W<re;W++){let ie=T[W];if(b(ie)&&ie.mipmapsAutoUpdate===!0){let ue=M(R),_e=n.get(ie).__webglTexture;t.bindTexture(ue,_e),v(ue),t.unbindTexture()}}}let vt=[];function gt(R){if(R.samples>0){if(de(R)===!1){let T=R.textures,W=R.width,re=R.height,ie=s.COLOR_BUFFER_BIT,ue=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=n.get(R),X=T.length>1;if(X)for(let le=0;le<T.length;le++)t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let le=0;le<T.length;le++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),X){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_e.__webglColorRenderbuffer[le]);let I=n.get(T[le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,I,0)}s.blitFramebuffer(0,0,W,re,0,0,W,re,ie,s.NEAREST),l===!0&&(vt.length=0,vt.push(s.COLOR_ATTACHMENT0+le),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&vt.push(ue),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),X)for(let le=0;le<T.length;le++){t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,_e.__webglColorRenderbuffer[le]);let I=n.get(T[le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,I,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ve(R){return Math.min(i.maxSamples,R.samples)}function de(R){let T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function yt(R){let T=a.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function De(R,T){let W=R.colorSpace,re=R.format,ie=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Dl&&W!==Ks&&(ct.getTransfer(W)===wt?(re!==os||ie!==di)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",W)),T}function He(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=P,this.getTextureUnits=J,this.setTextureUnits=Me,this.setTexture2D=ce,this.setTexture2DArray=ye,this.setTexture3D=ve,this.setTextureCube=he,this.rebindTextures=qt,this.setupRenderTarget=en,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=st,this.useMultisampledRTT=de,this.dispose=U}function VE(s,e){function t(n,i=Ks){let r,a=ct.getTransfer(i);if(n===di)return s.UNSIGNED_BYTE;if(n===Xh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===qh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===tm)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===nm)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qp)return s.BYTE;if(n===em)return s.SHORT;if(n===Eo)return s.UNSIGNED_SHORT;if(n===Wh)return s.INT;if(n===rs)return s.UNSIGNED_INT;if(n===Xi)return s.FLOAT;if(n===as)return s.HALF_FLOAT;if(n===im)return s.ALPHA;if(n===sm)return s.RGB;if(n===os)return s.RGBA;if(n===Ws)return s.DEPTH_COMPONENT;if(n===js)return s.DEPTH_STENCIL;if(n===$h)return s.RED;if(n===Yh)return s.RED_INTEGER;if(n===Rr)return s.RG;if(n===jh)return s.RG_INTEGER;if(n===Kh)return s.RGBA_INTEGER;if(n===bc||n===Sc||n===Mc||n===Tc)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zh||n===Jh||n===Qh||n===ed)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ed)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===td||n===nd||n===id||n===sd||n===rd||n===wc||n===ad)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===td||n===nd)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===id)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sd)return r.COMPRESSED_R11_EAC;if(n===rd)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wc)return r.COMPRESSED_RG11_EAC;if(n===ad)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===od||n===ld||n===cd||n===ud||n===hd||n===dd||n===fd||n===pd||n===md||n===gd||n===_d||n===xd||n===yd||n===vd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===od)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ld)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ud)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===md)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_d)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bd||n===Sd||n===Md)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bd)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Md)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Td||n===wd||n===Ec||n===Ed)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Td)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ed)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ua?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var WE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Lm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Kl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vs({vertexShader:WE,fragmentShader:XE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new br(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dm=class extends ss{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,p=null,g=typeof XRWebGLBinding!="undefined",m=new Lm,_={},y=t.getContextAttributes(),b=null,v=null,M=[],E=[],x=new ge,S=null,k=null,C=new Cn;C.viewport=new Bt;let N=new Cn;N.viewport=new Bt;let L=[C,N],D=new Fh,A=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ce=M[$];return ce===void 0&&(ce=new oo,M[$]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function($){let ce=M[$];return ce===void 0&&(ce=new oo,M[$]=ce),ce.getGripSpace()},this.getHand=function($){let ce=M[$];return ce===void 0&&(ce=new oo,M[$]=ce),ce.getHandSpace()};function z($){let ce=E.indexOf($.inputSource);if(ce===-1)return;let ye=M[ce];ye!==void 0&&(ye.update($.inputSource,$.frame,c||a),ye.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",j);for(let $=0;$<M.length;$++){let ce=E[$];ce!==null&&(E[$]=null,M[$].disconnect(ce))}A=null,U=null,m.reset();for(let $ in _)delete _[$];if(e.setRenderTarget(b),h=null,d=null,f=null,i=null,v=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),k!==null){let $=k.camera;$.fov=k.fov,$.zoom=k.zoom,$.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",O),i.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,ve=null,he=null;y.depth&&(he=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=y.stencil?js:Ws,ve=y.stencil?ua:rs);let Ie={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ie),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Ai(d.textureWidth,d.textureHeight,{format:os,type:di,depthTexture:new $s(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ye={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(i,t,ye),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new Ai(h.framebufferWidth,h.framebufferHeight,{format:os,type:di,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Oe.setContext(i),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j($){for(let ce=0;ce<$.removed.length;ce++){let ye=$.removed[ce],ve=E.indexOf(ye);ve>=0&&(E[ve]=null,M[ve].disconnect(ye))}for(let ce=0;ce<$.added.length;ce++){let ye=$.added[ce],ve=E.indexOf(ye);if(ve===-1){for(let Ie=0;Ie<M.length;Ie++)if(Ie>=E.length){E.push(ye),ve=Ie;break}else if(E[Ie]===null){E[Ie]=ye,ve=Ie;break}if(ve===-1)break}let he=M[ve];he&&he.connect(ye)}}function G($,ce){ce===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ce.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ce=$.near,ye=$.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),D.near=N.near=C.near=ce,D.far=N.far=C.far=ye,(A!==D.near||U!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),A=D.near,U=D.far),D.layers.mask=$.layers.mask|6,C.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let ve=$.parent,he=D.cameras;G(D,ve);for(let Ie=0;Ie<he.length;Ie++)G(he[Ie],ve);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),k===null&&$.isPerspectiveCamera&&(k={camera:$,fov:$.fov,zoom:$.zoom}),P($,D,ve)};function P($,ce,ye){ye===null?$.matrix.copy(ce.matrixWorld):($.matrix.copy(ye.matrixWorld),$.matrix.invert(),$.matrix.multiply(ce.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ce.projectionMatrix),$.projectionMatrixInverse.copy(ce.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=so*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function($){return _[$]};let J=null;function Me($,ce){if(u=ce.getViewerPose(c||a),p=ce,u!==null){let ye=u.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let ve=!1;ye.length!==D.cameras.length&&(D.cameras.length=0,ve=!0);for(let Ae=0;Ae<ye.length;Ae++){let qe=ye[Ae],Le=null;if(h!==null)Le=h.getViewport(qe);else{let xt=f.getViewSubImage(d,qe);Le=xt.viewport,Ae===0&&(e.setRenderTargetTextures(v,xt.colorTexture,xt.depthStencilTexture),e.setRenderTarget(v))}let Ue=L[Ae];Ue===void 0&&(Ue=new Cn,Ue.layers.enable(Ae),Ue.viewport=new Bt,L[Ae]=Ue),Ue.matrix.fromArray(qe.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(qe.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Le.x,Le.y,Le.width,Le.height),Ae===0&&(D.matrix.copy(Ue.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ve===!0&&D.cameras.push(Ue)}let he=i.enabledFeatures;if(he&&he.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let Ae=f.getDepthInformation(ye[0]);Ae&&Ae.isValid&&Ae.texture&&m.init(Ae,i.renderState)}if(he&&he.includes("camera-access")&&g){e.state.unbindTexture(),f=n.getBinding();for(let Ae=0;Ae<ye.length;Ae++){let qe=ye[Ae].camera;if(qe){let Le=_[qe];Le||(Le=new Kl,_[qe]=Le);let Ue=f.getCameraImage(qe);Le.sourceTexture=Ue}}}}for(let ye=0;ye<M.length;ye++){let ve=E[ye],he=M[ye];ve!==null&&he!==void 0&&he.update(ve,ce,c||a)}J&&J($,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),p=null}let Oe=new Jx;Oe.setAnimationLoop(Me),this.setAnimationLoop=function($){J=$},this.dispose=function(){}}},qE=new ft,ly=new We;ly.set(-1,0,0,0,1,0,0,0,1);function $E(s,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,gm(s)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function i(m,_,y,b,v){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),f(m,_)):_.isMeshPhongMaterial?(r(m,_),u(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),d(m,_),_.isMeshPhysicalMaterial&&h(m,_,v)):_.isMeshMatcapMaterial?(r(m,_),p(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),g(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,y,b):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Rn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Rn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let y=e.get(_),b=y.envMap,v=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(qE.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ly),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,y,b){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*y,m.scale.value=b*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function u(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function f(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function d(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function h(m,_,y){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Rn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let y=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function YE(s,e,t,n){let i={},r={};function a(y,b){let v=b.program;n.uniformBlockBinding(y,v,i[y.id])}function o(y,b){let v=i[y.id];v===void 0&&(p(y),v=l(y),i[y.id]=v,y.addEventListener("dispose",m));let M=b.program;n.updateUBOMapping(y,M);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let b=s.createBuffer(),v=y.__size,M=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,v,M),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(y){let b=i[y.id],v=y.uniforms,M=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let E=0,x=v.length;E<x;E++){let S=v[E];if(Array.isArray(S))for(let k=0,C=S.length;k<C;k++)u(S[k],E,k,M);else u(S,E,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,b,v,M){if(d(y,b,v,M)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let k=0;k<x.length;k++){let C=x[k],N=g(C,!0);f(C,y.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,y.__data)}}function f(y,b,v){typeof y=="number"||typeof y=="boolean"?b[v]=y:y.isMatrix3?(b[v]=y.elements[0],b[v+1]=y.elements[1],b[v+2]=y.elements[2],b[v+3]=0,b[v+4]=y.elements[3],b[v+5]=y.elements[4],b[v+6]=y.elements[5],b[v+7]=0,b[v+8]=y.elements[6],b[v+9]=y.elements[7],b[v+10]=y.elements[8],b[v+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-v),v):y.toArray(b,v)}function d(y,b,v,M){let E=y.value,x=b+"_"+v;if(Array.isArray(E)){M[x]===void 0&&(M[x]=[]);let S=M[x],k=!1;for(let C=0;C<E.length;C++)h(E[C],S,C)===!0&&(k=!0);return k}return h(E,M,x)}function h(y,b,v){if(b[v]===void 0)return typeof y=="number"||typeof y=="boolean"?b[v]=y:ArrayBuffer.isView(y)?b[v]=y.slice():b[v]=y.clone(),!0;{let M=b[v];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return b[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function p(y){let b=y.uniforms,v=0,M=16;for(let x=0,S=b.length;x<S;x++){let k=Array.isArray(b[x])?b[x]:[b[x]];for(let C=0,N=k.length;C<N;C++){let L=k[C],D=Array.isArray(L.value)?L.value:[L.value],A=Array.isArray(b[x])||Array.isArray(L.value),U=v;for(let O=0,j=D.length;O<j;O++){let G=D[O],P=g(G,A),J=v%M,Me=J%P.boundary,Oe=J+Me;v+=Me,Oe!==0&&M-Oe<P.storage&&(v+=M-Oe),O===0&&(U=v),v+=P.storage}let z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((v-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}let E=v%M;return E>0&&(v+=M-E),y.__size=v,y.__cache={},this}function g(y,b){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let b=y.target;b.removeEventListener("dispose",m),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function _(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:_}}var jE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ss=null;function KE(){return Ss===null&&(Ss=new Vl(jE,16,16,Rr,as),Ss.name="DFG_LUT",Ss.minFilter=ii,Ss.magFilter=ii,Ss.wrapS=gs,Ss.wrapT=gs,Ss.generateMipmaps=!1,Ss.needsUpdate=!0),Ss}var Pd=class{constructor(e={}){let{canvas:t=xx(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=di}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=h,m=new Set([Kh,jh,Yh]),_=new Set([di,rs,Eo,ua,Xh,qh]),y=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},M=null,E=null,x=[],S=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,L=null,D=null,A=null,U=null;this._outputColorSpace=Gn;let z=0,O=0,j=null,G=-1,P=null,J=new Bt,Me=new Bt,Oe=null,$=new Xe(0),ce=0,ye=t.width,ve=t.height,he=1,Ie=null,Be=null,Ae=new Bt(0,0,ye,ve),qe=new Bt(0,0,ye,ve),Le=!1,Ue=new vr,xt=new xh,mt=!1,K=!1,st=new ft,nn=new F,Rt=new Bt,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function en(){return j===null?he:1}let H=n;function vt(w,B){return t.getContext(w,B)}let gt,Ve,de,yt,De,He,R,T,W,re,ie,ue,_e,X,ee,le,I,Q,Z,fe,oe,pe,ae;try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ne,!1),H===null){let B="webgl2";if(H=vt(B,w),H===null)throw vt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(w){throw t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Ge("WebGLRenderer: "+w.message),w}function me(){gt=new ow(H),gt.init(),oe=new VE(H,gt),Ve=new KT(H,gt,e,oe),de=new HE(H,gt),Ve.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),D=H.createFramebuffer(),A=H.createFramebuffer(),U=H.createFramebuffer(),yt=new uw(H),De=new AE,He=new GE(H,gt,de,De,Ve,oe,yt),R=new aw(C),T=new dM(H),pe=new YT(H,T),W=new lw(H,T,yt,pe),re=new dw(H,W,T,pe,yt),Q=new hw(H,Ve,He),ee=new ZT(De),ie=new EE(C,R,gt,Ve,pe,ee),ue=new $E(C,De),_e=new RE,X=new NE(gt),I=new $T(C,R,de,re,p,l),le=new zE(C,re,Ve),ae=new YE(H,yt,Ve,de),Z=new jT(H,gt,yt),fe=new cw(H,gt,yt),yt.programs=ie.programs,C.capabilities=Ve,C.extensions=gt,C.properties=De,C.renderLists=_e,C.shadowMap=le,C.state=de,C.info=yt}g!==di&&(k=new pw(g,t.width,t.height,o,i,r));let se=new Dm(C,H);this.xr=se,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=gt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=gt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(w){w!==void 0&&(he=w,this.setSize(ye,ve,!1))},this.getSize=function(w){return w.set(ye,ve)},this.setSize=function(w,B,Y=!0){if(se.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=w,ve=B,t.width=Math.floor(w*he),t.height=Math.floor(B*he),Y===!0&&(t.style.width=w+"px",t.style.height=B+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(ye*he,ve*he).floor()},this.setDrawingBufferSize=function(w,B,Y){ye=w,ve=B,he=Y,t.width=Math.floor(w*Y),t.height=Math.floor(B*Y),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(g===di){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(J)},this.getViewport=function(w){return w.copy(Ae)},this.setViewport=function(w,B,Y,V){w.isVector4?Ae.set(w.x,w.y,w.z,w.w):Ae.set(w,B,Y,V),de.viewport(J.copy(Ae).multiplyScalar(en()).round())},this.getScissor=function(w){return w.copy(qe)},this.setScissor=function(w,B,Y,V){w.isVector4?qe.set(w.x,w.y,w.z,w.w):qe.set(w,B,Y,V),de.scissor(Me.copy(qe).multiplyScalar(en()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(w){de.setScissorTest(Le=w)},this.setOpaqueSort=function(w){Ie=w},this.setTransparentSort=function(w){Be=w},this.getClearColor=function(w){return w.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,Y=!0){let V=0;if(w){let q=!1;if(j!==null){let Se=j.texture.format;q=m.has(Se)}if(q){let Se=j.texture.type,Re=_.has(Se),be=I.getClearColor(),Ee=I.getClearAlpha(),Ne=be.r,Ye=be.g,ot=be.b;Re?(y[0]=Ne,y[1]=Ye,y[2]=ot,y[3]=Ee,H.clearBufferuiv(H.COLOR,0,y)):(b[0]=Ne,b[1]=Ye,b[2]=ot,b[3]=Ee,H.clearBufferiv(H.COLOR,0,b))}else V|=H.COLOR_BUFFER_BIT}B&&(V|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&H.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),I.dispose(),_e.dispose(),X.dispose(),He.dispose(),De.dispose(),R.dispose(),re.dispose(),W.dispose(),pe.dispose(),ae.dispose(),ie.dispose(),se.dispose(),se.removeEventListener("sessionstart",Pt),se.removeEventListener("sessionend",Mt),un.stop()};function te(w){w.preventDefault(),Ul("WebGLRenderer: Context Lost."),N=!0}function xe(){Ul("WebGLRenderer: Context Restored."),N=!1;let w=yt.autoReset,B=le.enabled,Y=le.autoUpdate,V=le.needsUpdate,q=le.type;me(),yt.autoReset=w,le.enabled=B,le.autoUpdate=Y,le.needsUpdate=V,le.type=q}function ne(w){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function we(w){let B=w.target;B.removeEventListener("dispose",we),rt(B)}function rt(w){$e(w),De.remove(w)}function $e(w){let B=De.get(w).programs;B!==void 0&&(B.forEach(function(Y){ie.releaseProgram(Y)}),w.isShaderMaterial&&ie.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,Y,V,q,Se){B===null&&(B=ut);let Re=q.isMesh&&q.matrixWorld.determinantAffine()<0,be=Ii(w,B,Y,V,q);de.setMaterial(V,Re);let Ee=Y.index,Ne=1;if(V.wireframe===!0){if(Ee=W.getWireframeAttribute(Y),Ee===void 0)return;Ne=2}let Ye=Y.drawRange,ot=Y.attributes.position,Pe=Ye.start*Ne,lt=(Ye.start+Ye.count)*Ne;Se!==null&&(Pe=Math.max(Pe,Se.start*Ne),lt=Math.min(lt,(Se.start+Se.count)*Ne)),Ee!==null?(Pe=Math.max(Pe,0),lt=Math.min(lt,Ee.count)):ot!=null&&(Pe=Math.max(Pe,0),lt=Math.min(lt,ot.count));let an=lt-Pe;if(an<0||an===1/0)return;pe.setup(q,V,be,Y,Ee);let Dt,It=Z;if(Ee!==null&&(Dt=T.get(Ee),It=fe,It.setIndex(Dt)),q.isMesh)V.wireframe===!0?(de.setLineWidth(V.wireframeLinewidth*en()),It.setMode(H.LINES)):It.setMode(H.TRIANGLES);else if(q.isLine){let kn=V.linewidth;kn===void 0&&(kn=1),de.setLineWidth(kn*en()),q.isLineSegments?It.setMode(H.LINES):q.isLineLoop?It.setMode(H.LINE_LOOP):It.setMode(H.LINE_STRIP)}else q.isPoints?It.setMode(H.POINTS):q.isSprite&&It.setMode(H.TRIANGLES);if(q.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))It.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let kn=q._multiDrawStarts,ke=q._multiDrawCounts,qn=q._multiDrawCount,bt=Ee?T.get(Ee).bytesPerElement:1,Ir=De.get(V).currentProgram.getUniforms();for(let In=0;In<qn;In++)Ir.setValue(H,"_gl_DrawID",In),It.render(kn[In]/bt,ke[In])}else if(q.isInstancedMesh)It.renderInstances(Pe,an,q.count);else if(Y.isInstancedBufferGeometry){let kn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ke=Math.min(Y.instanceCount,kn);It.renderInstances(Pe,an,ke)}else It.render(Pe,an)};function Ot(w,B,Y,V){L!==null&&w.isNodeMaterial&&L.setObject(V,w),mt===!0&&ee.setState(w,Y,!1),w.transparent===!0&&w.side===Pi&&w.forceSinglePass===!1?(w.side=Rn,w.needsUpdate=!0,mi(w,B,V),w.side=Cr,w.needsUpdate=!0,mi(w,B,V),w.side=Pi):mi(w,B,V)}this.compile=function(w,B,Y=null){Y===null&&(Y=w),L!==null&&L.renderStart(w,B,Y),E=X.get(Y),E.init(B),S.push(E),Y.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),w!==Y&&w.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),K=this.localClippingEnabled,mt=ee.init(this.clippingPlanes,K),mt===!0&&ee.setGlobalState(this.clippingPlanes,B),L!==null&&le.render(E.state.shadowsArray,Y,B);let V=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Se=q.material;if(Se)if(Array.isArray(Se))for(let Re=0;Re<Se.length;Re++){let be=Se[Re];Ot(be,Y,B,q),V.add(be)}else Ot(Se,Y,B,q),V.add(Se)}),E=S.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(w,B,Y=null){let V=this.compile(w,B,Y);return new Promise(q=>{function Se(){if(V.forEach(function(Re){let Ee=De.get(Re).currentProgram;(Ee===void 0||Ee.isReady())&&V.delete(Re)}),V.size===0){q(w);return}setTimeout(Se,10)}gt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let sn=null;function Ut(w){sn&&sn(w)}function Pt(){un.stop()}function Mt(){un.start()}let un=new Jx;un.setAnimationLoop(Ut),typeof self!="undefined"&&un.setContext(self),this.setAnimationLoop=function(w){sn=w,se.setAnimationLoop(w),w===null?un.stop():un.start()},se.addEventListener("sessionstart",Pt),se.addEventListener("sessionend",Mt),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(w,B);let Y=se.enabled===!0&&se.isPresenting===!0,V=k!==null&&(j===null||Y)&&k.begin(C,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,B,j),E=X.get(w,S.length),E.init(B),E.state.textureUnits=He.getTextureUnits(),S.push(E),st.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?xt.setFromArrayCamera(B):Ue.setFromProjectionMatrix(st,Hi,B.reversedDepth),K=this.localClippingEnabled,mt=ee.init(this.clippingPlanes,K),M=_e.get(w,x.length),M.init(),x.push(M),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Re=C.xr.getDepthSensingMesh();Re!==null&&kt(Re,B,-1/0,C.sortObjects)}kt(w,B,0,C.sortObjects),M.finish(),L!==null&&L.updateLights(E.state.lightsArray),C.sortObjects===!0&&M.sort(Ie,Be),qt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,qt&&I.addToRenderList(M,w),this.info.autoReset===!0&&this.info.reset(),mt===!0&&ee.beginShadows();let q=E.state.shadowsArray;if(le.render(q,w,B),mt===!0&&ee.endShadows(),(V&&k.hasRenderPass())===!1){let Re=M.opaque,be=M.transmissive;if(E.setupLights(),B.isArrayCamera){let Ee=B.cameras;if(be.length>0)for(let Ne=0,Ye=Ee.length;Ne<Ye;Ne++){let ot=Ee[Ne];pi(Re,be,w,ot)}qt&&I.render(w);for(let Ne=0,Ye=Ee.length;Ne<Ye;Ne++){let ot=Ee[Ne];Pn(M,w,ot,ot.viewport)}}else be.length>0&&pi(Re,be,w,B),qt&&I.render(w),Pn(M,w,B)}j!==null&&O===0&&(He.updateMultisampleRenderTarget(j),He.updateRenderTargetMipmap(j)),V&&k.end(C),w.isScene===!0&&w.onAfterRender(C,w,B),pe.resetDefaultState(),G=-1,P=null,S.pop(),S.length>0?(E=S[S.length-1],He.setTextureUnits(E.state.textureUnits),mt===!0&&ee.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,L!==null&&L.renderEnd()};function kt(w,B,Y,V){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Re=B.isArrayCamera?xt:Ue;if(!w.frustumCulled||w.intersectsFrustum(Re)){V&&Rt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(st);let be=re.update(w),Ee=w.material;Ee.visible&&M.push(w,be,Ee,Y,Rt.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Re=B.isArrayCamera?xt:Ue;if(!w.frustumCulled||w.intersectsFrustum(Re)){let be=re.update(w),Ee=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Rt.copy(w.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Rt.copy(be.boundingSphere.center)),Rt.applyMatrix4(w.matrixWorld).applyMatrix4(st)),Array.isArray(Ee)){let Ne=be.groups;for(let Ye=0,ot=Ne.length;Ye<ot;Ye++){let Pe=Ne[Ye],lt=Ee[Pe.materialIndex];lt&&lt.visible&&M.push(w,be,lt,Y,Rt.z,Pe,B)}}else Ee.visible&&M.push(w,be,Ee,Y,Rt.z,null,B)}}}let Se=w.children;for(let Re=0,be=Se.length;Re<be;Re++)kt(Se[Re],B,Y,V)}function Pn(w,B,Y,V){let{opaque:q,transmissive:Se,transparent:Re}=w;E.setupLightsView(Y),mt===!0&&ee.setGlobalState(C.clippingPlanes,Y),V&&de.viewport(J.copy(V)),q.length>0&&$t(q,B,Y),Se.length>0&&$t(Se,B,Y),Re.length>0&&$t(Re,B,Y),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function pi(w,B,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let Pe=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new Ai(1,1,{generateMipmaps:!0,type:Pe?as:di,minFilter:Ys,samples:Math.max(4,Ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Se=E.state.transmissionRenderTarget[V.id],Re=V.viewport||J;Se.setSize(Re.z*C.transmissionResolutionScale,Re.w*C.transmissionResolutionScale);let be=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Ne=C.getActiveMipmapLevel();C.setRenderTarget(Se),C.getClearColor($),ce=C.getClearAlpha(),ce<1&&C.setClearColor(16777215,.5),C.clear(),qt&&I.render(Y);let Ye=C.toneMapping;C.toneMapping=bs;let ot=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),mt===!0&&ee.setGlobalState(C.clippingPlanes,V),$t(w,Y,V),He.updateMultisampleRenderTarget(Se),He.updateRenderTargetMipmap(Se),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let lt=0,an=B.length;lt<an;lt++){let Dt=B[lt],{object:It,geometry:kn,material:ke,group:qn}=Dt;if(ke.side===Pi&&It.layers.test(V.layers)){let bt=ke.side;ke.side=Rn,ke.needsUpdate=!0,rn(It,Y,V,kn,ke,qn),ke.side=bt,ke.needsUpdate=!0,Pe=!0}}Pe===!0&&(He.updateMultisampleRenderTarget(Se),He.updateRenderTargetMipmap(Se))}C.setRenderTarget(be,Ee,Ne),C.setClearColor($,ce),ot!==void 0&&(V.viewport=ot),C.toneMapping=Ye}function $t(w,B,Y){let V=B.isScene===!0?B.overrideMaterial:null;for(let q=0,Se=w.length;q<Se;q++){let Re=w[q],{object:be,geometry:Ee,group:Ne}=Re,Ye=Re.material;Ye.allowOverride===!0&&V!==null&&(Ye=V),be.layers.test(Y.layers)&&rn(be,B,Y,Ee,Ye,Ne)}}function rn(w,B,Y,V,q,Se){L!==null&&q.isNodeMaterial&&L.setObject(w,q),w.onBeforeRender(C,B,Y,V,q,Se),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(C,B,Y,V,w,Se),q.transparent===!0&&q.side===Pi&&q.forceSinglePass===!1?(q.side=Rn,q.needsUpdate=!0,C.renderBufferDirect(Y,B,V,q,w,Se),q.side=Cr,q.needsUpdate=!0,C.renderBufferDirect(Y,B,V,q,w,Se),q.side=Pi):C.renderBufferDirect(Y,B,V,q,w,Se),w.onAfterRender(C,B,Y,V,q,Se)}function hn(w){let B=0;for(let Y of w)Y.texture!==null&&B++;return B}function mi(w,B,Y){B.isScene!==!0&&(B=ut);let V=De.get(w),q=E.state.lights,Se=E.state.shadowsArray,Re=q.state.version,be=ie.getParameters(w,q.state,Se,B,Y,E.state.lightProbeGridArray),Ee=ie.getProgramCacheKey(be),Ne=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,V.fog=B.fog;let Ye=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=R.get(w.envMap||V.environment,Ye),V.envMapRotation=V.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ne===void 0&&(w.addEventListener("dispose",we),Ne=new Map,V.programs=Ne,V.programVariants=new Map);let ot=Ne.get(Ee);if(ot!==void 0){if(V.currentProgram===ot&&V.lightsStateVersion===Re)return Yt(w,be),ot}else be.uniforms=ie.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,Y,be),w.onBeforeCompile(be,C),ot=ie.acquireProgram(be,Ee),Ne.set(Ee,ot),V.uniforms=be.uniforms;let Pe=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pe.clippingPlanes=ee.uniform),Yt(w,be),V.needsLights=Nc(w),V.lightsStateVersion=Re,V.needsLights&&(Pe.ambientLightColor.value=q.state.ambient,Pe.lightProbe.value=q.state.probe,Pe.sunLights.value=q.state.sun,Pe.sunLightShadows.value=q.state.sunShadow,Pe.directionalLights.value=q.state.directional,Pe.directionalLightShadows.value=q.state.directionalShadow,Pe.spotLights.value=q.state.spot,Pe.spotLightShadows.value=q.state.spotShadow,Pe.rectAreaLights.value=q.state.rectArea,Pe.ltc_1.value=q.state.rectAreaLTC1,Pe.ltc_2.value=q.state.rectAreaLTC2,Pe.pointLights.value=q.state.point,Pe.pointLightShadows.value=q.state.pointShadow,Pe.hemisphereLights.value=q.state.hemi,Pe.sunShadowMatrix.value=q.state.sunShadowMatrix,Pe.sunShadowCascade.value=q.state.sunShadowCascade,Pe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Pe.spotLightMatrix.value=q.state.spotLightMatrix,Pe.spotLightMap.value=q.state.spotLightMap,Pe.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=hn(E.state.lightProbeGridArray),V.currentProgram=ot,V.uniformsList=null,ot}function fa(w,B,Y,V,q){let Se=De.get(w),Re=Se.currentProgram.id+","+V+","+q,be=Se.programVariants.get(Re);return be===void 0?(be=mi(w,B,Y),Se.programVariants.set(Re,be)):(Se.currentProgram=be,Se.uniformsList=null,Se.outputColorSpace=V,Se.toneMapping=q),be}function dn(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Ao.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Yt(w,B){let Y=De.get(w);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Ii(w,B,Y,V,q){B.isScene!==!0&&(B=ut),He.resetTextureUnits();let Se=B.fog,Re=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?B.environment:null,be=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ct.workingColorSpace,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ne=R.get(V.envMap||Re,Ee),Ye=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ot=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pe=!!Y.morphAttributes.position,lt=!!Y.morphAttributes.normal,an=!!Y.morphAttributes.color,Dt=bs;V.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Dt=C.toneMapping);let It=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,kn=It!==void 0?It.length:0,ke=De.get(V),qn=E.state.lights;if(mt===!0&&(K===!0||w!==P)){let zt=w===P&&V.id===G;ee.setState(V,w,zt)}let bt=!1,Ir=!1;V.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==qn.state.version||q.isBatchedMesh&&ke.batching===!1||!q.isBatchedMesh&&ke.batching===!0||q.isBatchedMesh&&ke.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&ke.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&ke.instancing===!1||!q.isInstancedMesh&&ke.instancing===!0||q.isSkinnedMesh&&ke.skinning===!1||!q.isSkinnedMesh&&ke.skinning===!0||q.isInstancedMesh&&ke.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ke.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ke.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ke.instancingMorph===!1&&q.morphTexture!==null||ke.envMap!==Ne||V.fog===!0&&ke.fog!==Se||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ee.numPlanes||ke.numIntersection!==ee.numIntersection)||ke.vertexAlphas!==Ye||ke.vertexTangents!==ot||ke.morphTargets!==Pe||ke.morphNormals!==lt||ke.morphColors!==an||ke.morphTargetsCount!==kn||ke.numLightProbeGrids!==hn(E.state.lightProbeGridArray)?bt=!0:(ke.outputColorSpace!==be||ke.toneMapping!==Dt)&&(Ir=!0):(bt=!0,ke.__version=V.version);let In=ke.currentProgram;(bt===!0||Ir===!0)&&(In=Ir===!0?fa(V,B,q,be,Dt):mi(V,B,q),L&&V.isNodeMaterial&&L.onUpdateProgram(V,In,ke));let Oc=!1,er=!1,Lr=!1,_t=In.getUniforms(),Tn=ke.uniforms;if(de.useProgram(In.program)&&(Oc=!0,er=!0,Lr=!0),V.id!==G&&(G=V.id,er=!0),Oc||P!==w){de.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_t.setValue(H,"projectionMatrix",w.projectionMatrix),_t.setValue(H,"viewMatrix",w.matrixWorldInverse);let yn=_t.map.cameraPosition;yn!==void 0&&yn.setValue(H,nn.setFromMatrixPosition(w.matrixWorld)),Ve.logarithmicDepthBuffer&&_t.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&_t.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),P!==w&&(P=w,er=!0,Lr=!0)}if(ke.needsLights&&(qn.state.sunShadowMap.length>0&&_t.setValue(H,"sunShadowMap",qn.state.sunShadowMap,He),qn.state.directionalShadowMap.length>0&&_t.setValue(H,"directionalShadowMap",qn.state.directionalShadowMap,He),qn.state.spotShadowMap.length>0&&_t.setValue(H,"spotShadowMap",qn.state.spotShadowMap,He),qn.state.pointShadowMap.length>0&&_t.setValue(H,"pointShadowMap",qn.state.pointShadowMap,He)),q.isSkinnedMesh){_t.setOptional(H,q,"bindMatrix"),_t.setOptional(H,q,"bindMatrixInverse");let zt=q.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),_t.setValue(H,"boneTexture",zt.boneTexture,He))}q.isBatchedMesh&&(_t.setOptional(H,q,"batchingTexture"),_t.setValue(H,"batchingTexture",q._matricesTexture,He),_t.setOptional(H,q,"batchingIdTexture"),_t.setValue(H,"batchingIdTexture",q._indirectTexture,He),_t.setOptional(H,q,"batchingColorTexture"),q._colorsTexture!==null&&_t.setValue(H,"batchingColorTexture",q._colorsTexture,He));let Ji=Y.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&Q.update(q,Y,In),(er||ke.receiveShadow!==q.receiveShadow)&&(ke.receiveShadow=q.receiveShadow,_t.setValue(H,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&B.environment!==null&&(Tn.envMapIntensity.value=B.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=KE()),er){if(_t.setValue(H,"toneMappingExposure",C.toneMappingExposure),ke.needsLights&&Fo(Tn,Lr),Se&&V.fog===!0&&ue.refreshFogUniforms(Tn,Se),ue.refreshMaterialUniforms(Tn,V,he,ve,E.state.transmissionRenderTarget[w.id]),ke.needsLights&&ke.numLightProbeGrids>0){let zt=v,yn=0;for(let Es of E.state.lightProbeGridArray)Es.texture!==null&&(zt.textures[yn]=Es.texture,zt.min[yn]=Es.boundingBox.min,zt.max[yn]=Es.boundingBox.max,zt.resolution[yn]=Es.resolution,yn++);for(let Es in zt)zt[Es].length=yn;Tn.probesSH.value=zt.textures,Tn.probesMin.value=zt.min,Tn.probesMax.value=zt.max,Tn.probesResolution.value=zt.resolution}Ao.upload(H,dn(ke),Tn,He)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ao.upload(H,dn(ke),Tn,He),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&_t.setValue(H,"center",q.center),_t.setValue(H,"modelViewMatrix",q.modelViewMatrix),_t.setValue(H,"normalMatrix",q.normalMatrix),_t.setValue(H,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let zt=V.uniformsGroups;for(let yn=0,Es=zt.length;yn<Es;yn++){let Km=zt[yn];ae.update(Km,In),ae.bind(Km,In)}}return In}function Fo(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Nc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,B,Y){let V=De.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),De.get(w.texture).__webglTexture=B,De.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let Y=De.get(w);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,Y=0){j=w,z=B,O=Y;let V=null,q=!1,Se=!1;if(w){let be=De.get(w);if(be.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(H.FRAMEBUFFER,be.__webglFramebuffer),J.copy(w.viewport),Me.copy(w.scissor),Oe=w.scissorTest,de.viewport(J),de.scissor(Me),de.setScissorTest(Oe),G=-1;return}else if(be.__webglFramebuffer===void 0)He.setupRenderTarget(w);else if(be.__hasExternalTextures)He.rebindTextures(w,De.get(w.texture).__webglTexture,De.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ye=w.depthTexture;if(be.__boundDepthTexture!==Ye){if(Ye!==null&&De.has(Ye)&&(w.width!==Ye.image.width||w.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(w)}}let Ee=w.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(Se=!0);let Ne=De.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ne[B])?V=Ne[B][Y]:V=Ne[B],q=!0):w.samples>0&&He.useMultisampledRTT(w)===!1?V=De.get(w).__webglMultisampledFramebuffer:Array.isArray(Ne)?V=Ne[Y]:V=Ne,J.copy(w.viewport),Me.copy(w.scissor),Oe=w.scissorTest}else J.copy(Ae).multiplyScalar(he).floor(),Me.copy(qe).multiplyScalar(he).floor(),Oe=Le;if(Y!==0&&(V=D),de.bindFramebuffer(H.FRAMEBUFFER,V)&&de.drawBuffers(w,V),de.viewport(J),de.scissor(Me),de.setScissorTest(Oe),q){let be=De.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,be.__webglTexture,Y)}else if(Se){let be=B;for(let Ee=0;Ee<w.textures.length;Ee++){let Ne=De.get(w.textures[Ee]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ee,Ne.__webglTexture,Y,be)}}else if(w!==null&&Y!==0){let be=De.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,be.__webglTexture,Y)}G=-1};function Qs(w){let B=De.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=Ve.textureFormatReadable(w.format),B.__typeReadable=Ve.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,Y,V,q,Se,Re,be=0){if(!(w&&w.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=De.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){de.bindFramebuffer(H.FRAMEBUFFER,Ee);try{let Ne=w.textures[be],Ye=Ne.format,ot=Ne.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+be);let Pe=Qs(Ne);if(Pe.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-V&&Y>=0&&Y<=w.height-q&&H.readPixels(B,Y,V,q,oe.convert(Ye),oe.convert(ot),Se)}finally{let Ne=j!==null?De.get(j).__webglFramebuffer:null;de.bindFramebuffer(H.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(w,B,Y,V,q,Se,Re,be=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=De.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(B>=0&&B<=w.width-V&&Y>=0&&Y<=w.height-q){de.bindFramebuffer(H.FRAMEBUFFER,Ee);let Ne=w.textures[be],Ye=Ne.format,ot=Ne.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+be);let Pe=Qs(Ne);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,lt),H.bufferData(H.PIXEL_PACK_BUFFER,Se.byteLength,H.STREAM_READ),H.readPixels(B,Y,V,q,oe.convert(Ye),oe.convert(ot),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let an=j!==null?De.get(j).__webglFramebuffer:null;de.bindFramebuffer(H.FRAMEBUFFER,an);let Dt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await vx(H,Dt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,lt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Se),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(lt),H.deleteSync(Dt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,Y=0){let V=Math.pow(2,-Y),q=Math.floor(w.image.width*V),Se=Math.floor(w.image.height*V),Re=B!==null?B.x:0,be=B!==null?B.y:0;He.setTexture2D(w,0),H.copyTexSubImage2D(H.TEXTURE_2D,Y,0,0,Re,be,q,Se),de.unbindTexture()},this.copyTextureToTexture=function(w,B,Y=null,V=null,q=0,Se=0){let Re,be,Ee,Ne,Ye,ot,Pe,lt,an,Dt=w.isCompressedTexture?w.mipmaps[Se]:w.image;if(Y!==null)Re=Y.max.x-Y.min.x,be=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,Ne=Y.min.x,Ye=Y.min.y,ot=Y.isBox3?Y.min.z:0;else{let _t=Math.pow(2,-q);Re=Math.floor(Dt.width*_t),be=Math.floor(Dt.height*_t),w.isDataArrayTexture?Ee=Dt.depth:w.isData3DTexture?Ee=Math.floor(Dt.depth*_t):Ee=1,Ne=0,Ye=0,ot=0}V!==null?(Pe=V.x,lt=V.y,an=V.z):(Pe=0,lt=0,an=0);let It=oe.convert(B.format),kn=oe.convert(B.type),ke;B.isData3DTexture?(He.setTexture3D(B,0),ke=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(He.setTexture2DArray(B,0),ke=H.TEXTURE_2D_ARRAY):(He.setTexture2D(B,0),ke=H.TEXTURE_2D),de.activeTexture(H.TEXTURE0),de.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),de.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),de.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let qn=de.getParameter(H.UNPACK_ROW_LENGTH),bt=de.getParameter(H.UNPACK_IMAGE_HEIGHT),Ir=de.getParameter(H.UNPACK_SKIP_PIXELS),In=de.getParameter(H.UNPACK_SKIP_ROWS),Oc=de.getParameter(H.UNPACK_SKIP_IMAGES);de.pixelStorei(H.UNPACK_ROW_LENGTH,Dt.width),de.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Dt.height),de.pixelStorei(H.UNPACK_SKIP_PIXELS,Ne),de.pixelStorei(H.UNPACK_SKIP_ROWS,Ye),de.pixelStorei(H.UNPACK_SKIP_IMAGES,ot);let er=w.isDataArrayTexture||w.isData3DTexture,Lr=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let _t=De.get(w),Tn=De.get(B),Ji=De.get(_t.__renderTarget),zt=De.get(Tn.__renderTarget);de.bindFramebuffer(H.READ_FRAMEBUFFER,Ji.__webglFramebuffer),de.bindFramebuffer(H.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let yn=0;yn<Ee;yn++)er&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,De.get(w).__webglTexture,q,ot+yn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,De.get(B).__webglTexture,Se,an+yn)),H.blitFramebuffer(Ne,Ye,Ne+Re,Ye+be,Pe,lt,Pe+Re,lt+be,H.DEPTH_BUFFER_BIT,H.NEAREST);de.bindFramebuffer(H.READ_FRAMEBUFFER,null),de.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||De.has(w)){let _t=De.get(w),Tn=De.get(B);de.bindFramebuffer(H.READ_FRAMEBUFFER,A),de.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let Ji=0;Ji<Ee;Ji++)er?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_t.__webglTexture,q,ot+Ji):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_t.__webglTexture,q),Lr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Tn.__webglTexture,Se,an+Ji):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Tn.__webglTexture,Se),q!==0?H.blitFramebuffer(Ne,Ye,Ne+Re,Ye+be,Pe,lt,Pe+Re,lt+be,H.COLOR_BUFFER_BIT,H.NEAREST):Lr?H.copyTexSubImage3D(ke,Se,Pe,lt,an+Ji,Ne,Ye,Re,be):H.copyTexSubImage2D(ke,Se,Pe,lt,Ne,Ye,Re,be);de.bindFramebuffer(H.READ_FRAMEBUFFER,null),de.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Lr?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(ke,Se,Pe,lt,an,Re,be,Ee,It,kn,Dt.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(ke,Se,Pe,lt,an,Re,be,Ee,It,Dt.data):H.texSubImage3D(ke,Se,Pe,lt,an,Re,be,Ee,It,kn,Dt):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Se,Pe,lt,Re,be,It,kn,Dt.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Se,Pe,lt,Dt.width,Dt.height,It,Dt.data):H.texSubImage2D(H.TEXTURE_2D,Se,Pe,lt,Re,be,It,kn,Dt);de.pixelStorei(H.UNPACK_ROW_LENGTH,qn),de.pixelStorei(H.UNPACK_IMAGE_HEIGHT,bt),de.pixelStorei(H.UNPACK_SKIP_PIXELS,Ir),de.pixelStorei(H.UNPACK_SKIP_ROWS,In),de.pixelStorei(H.UNPACK_SKIP_IMAGES,Oc),Se===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(ke),de.unbindTexture()},this.initRenderTarget=function(w){De.get(w).__webglFramebuffer===void 0&&He.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?He.setTextureCube(w,0):w.isData3DTexture?He.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?He.setTexture2DArray(w,0):He.setTexture2D(w,0),de.unbindTexture()},this.resetState=function(){z=0,O=0,j=null,de.reset(),pe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var cy={type:"change"},Om={type:"start"},hy={type:"end"},Ld=new Xs,uy=new wi,JE=Math.cos(70*pm.DEG2RAD),xn=new F,fi=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nm=1e-6,Dd=class extends _c{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Er.ROTATE,MIDDLE:Er.DOLLY,RIGHT:Er.PAN},this.touches={ONE:Ar.ROTATE,TWO:Ar.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Ei,this._lastTargetPosition=new F,this._quat=new Ei().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bo,this._sphericalDelta=new bo,this._scale=1,this._panOffset=new F,this._rotateStart=new ge,this._rotateEnd=new ge,this._rotateDelta=new ge,this._panStart=new ge,this._panEnd=new ge,this._panDelta=new ge,this._dollyStart=new ge,this._dollyEnd=new ge,this._dollyDelta=new ge,this._dollyDirection=new F,this._mouse=new ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=eA.bind(this),this._onPointerDown=QE.bind(this),this._onPointerUp=tA.bind(this),this._onContextMenu=lA.bind(this),this._onMouseWheel=sA.bind(this),this._onKeyDown=rA.bind(this),this._onTouchStart=aA.bind(this),this._onTouchMove=oA.bind(this),this._onMouseDown=nA.bind(this),this._onMouseMove=iA.bind(this),this._interceptControlDown=cA.bind(this),this._interceptControlUp=uA.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=St.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(cy),this.update(),this.state=St.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;xn.copy(t).sub(this.target),xn.applyQuaternion(this._quat),this._spherical.setFromVector3(xn),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=fi:n>Math.PI&&(n-=fi),i<-Math.PI?i+=fi:i>Math.PI&&(i-=fi),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(xn.setFromSpherical(this._spherical),xn.applyQuaternion(this._quatInverse),t.copy(this.target).add(xn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=xn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=xn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ld.origin.copy(this.object.position),Ld.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ld.direction))<JE?this.object.lookAt(this.target):(uy.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ld.intersectPlane(uy,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Nm||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nm||this._lastTargetPosition.distanceToSquared(this.target)>Nm?(this.dispatchEvent(cy),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?fi/60*this.autoRotateSpeed*e:fi/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){xn.setFromMatrixColumn(t,0),xn.multiplyScalar(-e),this._panOffset.add(xn)}_panUp(e,t){this.screenSpacePanning===!0?xn.setFromMatrixColumn(t,1):(xn.setFromMatrixColumn(t,0),xn.crossVectors(this.object.up,xn)),xn.multiplyScalar(e),this._panOffset.add(xn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;xn.copy(i).sub(this.target);let r=xn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fi*this._rotateDelta.x/t.clientHeight),this._rotateUp(fi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-fi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fi*this._rotateDelta.x/t.clientHeight),this._rotateUp(fi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ge,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function QE(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function eA(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function tA(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hy),this.state=St.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function nA(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Er.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=St.DOLLY;break;case Er.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=St.ROTATE}break;case Er.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Om)}function iA(s){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function sA(s){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(s.preventDefault(),this.dispatchEvent(Om),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(hy))}function rA(s){this.enabled!==!1&&this._handleKeyDown(s)}function aA(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ar.ROTATE:if(this.enableRotate===!1){this.state=St.NONE;break}this._handleTouchStartRotate(s),this.state=St.TOUCH_ROTATE;break;case Ar.PAN:if(this.enablePan===!1){this.state=St.NONE;break}this._handleTouchStartPan(s),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case Ar.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=St.TOUCH_DOLLY_PAN;break;case Ar.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Om)}function oA(s){switch(this._trackPointer(s),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=St.NONE}}function lA(s){this.enabled!==!1&&s.preventDefault()}function cA(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function uA(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Nd=class extends ia{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Wi;e.deleteAttribute("uv");let t=new mn({side:Rn}),n=new mn,i=new aa(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Ke(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Xl(e,n,6),o=new Xt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ke(e,Po(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ke(e,Po(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ke(e,Po(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new Ke(e,Po(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new Ke(e,Po(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let h=new Ke(e,Po(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Po(s){return new cc({color:0,emissive:16777215,emissiveIntensity:s})}var Ic=class extends Xt{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new ge(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this.rotation2D=e.rotation2D,this}},ko=new F,dy=new ft,fy=new ft,py=new F,my=new F,Od=class{constructor(e={}){let t=this,n,i,r,a,o={objects:new WeakMap},l=e.element!==void 0?e.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.sortObjects=!0,this.getSize=function(){return{width:n,height:i}},this.render=function(p,g){p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),dy.copy(g.matrixWorldInverse),fy.multiplyMatrices(g.projectionMatrix,dy),u(p,p,g),this.sortObjects&&h(p)},this.setSize=function(p,g){n=p,i=g,r=n/2,a=i/2,l.style.width=p+"px",l.style.height=g+"px"};function c(p){p.isCSS2DObject&&(p.element.style.display="none");for(let g=0,m=p.children.length;g<m;g++)c(p.children[g])}function u(p,g,m){if(p.visible===!1){c(p);return}if(p.isCSS2DObject){ko.setFromMatrixPosition(p.matrixWorld),ko.applyMatrix4(fy);let _=ko.z>=-1&&ko.z<=1&&p.layers.test(m.layers)===!0,y=p.element;if(y.style.display=_===!0?"":"none",_===!0){p.onBeforeRender(t,g,m);let v=100*p.center.x,M=100*p.center.y;y.style.transformOrigin=`${v}% ${M}%`;let E=-p.rotation2D,x=ko.x*r+r,S=-ko.y*a+a;y.style.transform=`translate(${-v}%, ${-M}%) translate(${x}px, ${S}px) rotate(${E}rad)`,y.parentNode!==l&&l.appendChild(y),p.onAfterRender(t,g,m)}let b={distanceToCameraSquared:f(m,p)};o.objects.set(p,b)}for(let _=0,y=p.children.length;_<y;_++)u(p.children[_],g,m)}function f(p,g){return py.setFromMatrixPosition(p.matrixWorld),my.setFromMatrixPosition(g.matrixWorld),py.distanceToSquared(my)}function d(p){let g=[];return p.traverseVisible(function(m){m.isCSS2DObject&&g.push(m)}),g}function h(p){let g=d(p).sort(function(_,y){if(_.renderOrder!==y.renderOrder)return y.renderOrder-_.renderOrder;let b=o.objects.get(_).distanceToCameraSquared,v=o.objects.get(y).distanceToCameraSquared;return b-v}),m=g.length;for(let _=0,y=g.length;_<y;_++)g[_].element.style.zIndex=m-_}}};var nt=5,Et=10,Pr=260,gy=Math.SQRT1_2;function _y(s,e,t,n,i){let r=document.createElement("canvas");r.width=s,r.height=e;let a=r.getContext("2d");a.fillStyle=t,a.fillRect(0,0,s,e);for(let l=0;l<s*e*.05;l++)a.fillStyle=n[Math.random()*n.length|0],a.globalAlpha=Math.random()*.35,a.fillRect(Math.random()*s,Math.random()*e,1+Math.random()*2,1+Math.random()*2);a.globalAlpha=1,a.strokeStyle="#ffffff10";for(let l=0;l<60;l++){a.beginPath();let c=Math.random()*e;a.moveTo(0,c),a.lineTo(s,c+(Math.random()-.5)*20),a.stroke()}i&&i(a,s,e);let o=new ho(r);return o.colorSpace=Gn,o.anisotropy=4,o}function Um(s,e,t,n,i,r){let a=r==="down"?s.createLinearGradient(0,t*n,0,t*i):s.createLinearGradient(0,t*i,0,t*n);a.addColorStop(0,"rgba(50,36,28,0.8)"),a.addColorStop(.2,"rgba(110,76,42,0.5)"),a.addColorStop(.4,"rgba(150,118,60,0.3)"),a.addColorStop(.65,"rgba(70,80,150,0.22)"),a.addColorStop(1,"rgba(70,80,150,0)"),s.fillStyle=a;let o=Math.min(n,i)*t,l=Math.max(n,i)*t;s.fillRect(0,o,e,l-o)}function hA(s,e,t){if(s<=e||s>=t)return 0;let n=(s-e)/(t-e);return Math.sin(Math.PI*n)**2}function Fm(s={}){var r,a,o;let e=(r=s.leg)!=null?r:Et,t=(a=s.convex)!=null?a:1.1,n=s.convexRegion,i=(o=s.ripple)!=null?o:.28;return function(c,u){let f=nt+e*(1-u),d=e*u,h=4*u*(1-u),p=t;n&&(p+=n.amount*hA(c,n.a,n.b));let g=(c+22*(u-.5)**2)/3.6,m=i*(.5+.5*Math.cos(g*Math.PI*2))*Math.sqrt(h),_=p*h+m;return f+=_*gy,d+=_*gy,{y:d,z:f}}}function Bm(s,e={}){var g,m,_;let t=(g=e.segs)!=null?g:320,n=(m=e.ring)!=null?m:20,i=(_=e.length)!=null?_:Pr,r=[],a=[],o=[],l=new Xe("#7d8288"),c=new Xe("#4a4e54"),u=new Xe("#6b5a45");for(let y=0;y<=t;y++){let b=-i/2+i*y/t;for(let v=0;v<=n;v++){let M=v/n,E=s(b,M),{y:x,z:S}=E;v===0&&(x-=.06),v===n&&(S-=.06),r.push(b,x,S);let k=.5+.5*Math.cos((b+22*(M-.5)**2)/3.6*Math.PI*2),C=c.clone().lerp(l,.35+.5*k),N=Math.min(M,1-M);N<.12&&C.lerp(u,(.12-N)/.12*.6),a.push(C.r,C.g,C.b)}}let f=n+1;for(let y=0;y<t;y++)for(let b=0;b<n;b++){let v=y*f+b,M=v+f;o.push(v,M,v+1,M,M+1,v+1)}let d=o.length,h=r.length/3;[0,t].forEach((y,b)=>{let v=-i/2+i*y/t,M=r.length/3;r.push(v,0,nt),a.push(.42,.44,.47);for(let E=0;E<n;E++){let x=y*f+E;b===0?o.push(M,x+1,x):o.push(M,x,x+1)}});let p=new Qt;return p.setAttribute("position",new at(r,3)),p.setAttribute("color",new at(a,3)),p.setIndex(o),p.computeVertexNormals(),p.userData={segs:t,ring:n,bodyCount:d,capStart:h,perSeg:n*6},p}function xy(){let s=new Gi,e=_y(512,512,"#3a4048",["#272c33","#4c535c","#1d2127","#5b6168"],(l,c,u)=>{Um(l,c,u,(nt+Et)/120+.5,(nt+Et+14)/120+.5,"down"),Um(l,c,u,(-nt-4)/120+.5,(-nt-14)/120+.5,"up")}),t=_y(512,512,"#3d434b",["#272c33","#4c535c","#1d2127","#5b6168"],(l,c,u)=>{Um(l,c,u,1-Et/90,1-(Et+13)/90,"up")}),n=new mn({map:e,metalness:.55,roughness:.62}),i=new mn({map:t,metalness:.55,roughness:.62}),r=new mn({color:"#3a4047",metalness:.55,roughness:.55}),a=new Ke(new Wi(Pr,12,120),[r,r,n,r,r,r]);a.position.y=-6;let o=new Ke(new Wi(Pr,90,nt*2),[r,r,r,r,i,i]);return o.position.y=45,s.add(a,o),s}function yy(s){let e=new Pd({antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.toneMapping=yc,e.toneMappingExposure=1.05,e.outputColorSpace=Gn,s.appendChild(e.domElement);let t=new ia,n=new Co(e);t.environment=n.fromScene(new Nd,.04).texture;let i=new mc("#ffffff",1.4);return i.position.set(120,220,160),t.add(i),t.add(new hc("#9fc9ff","#1a1410",.5)),{renderer:e,scene:t}}function dA(){let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.15,"rgba(190,235,255,0.95)"),t.addColorStop(.4,"rgba(80,180,255,0.35)"),t.addColorStop(1,"rgba(40,120,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new ho(s)}function vy(s,e){let t=!0;return"IntersectionObserver"in window&&new IntersectionObserver(n=>{t=n[0].isIntersecting,e(t)},{threshold:.01}).observe(s),()=>t}function by(s,e={}){let{renderer:t,scene:n}=yy(s),i=new Cn(32,1,1,3e3),r=window.matchMedia("(prefers-reduced-motion: reduce)").matches,a=new Gi;a.add(xy());let o=Fm({convex:1.2}),l=Bm(o),c=new mn({vertexColors:!0,metalness:.6,roughness:.48,side:Pi}),u=new Ke(l,c);a.add(u);let f=new Ke(Bm(Fm({convex:1})),c);f.scale.z=-1,a.add(f),n.add(a),a.rotation.y=-.5;let d=new Ke(new Sr(5.5,24,16),new qs({color:"#ffb35c",transparent:!0,opacity:.9}));d.scale.set(1.2,.5,.9);let h=new Gl(new lo({map:dA(),blending:To,depthWrite:!1,transparent:!0}));h.scale.set(46,46,1);let p=new aa("#9fdcff",0,260,1.4),g=new Gi,m=new Ke(new fo(1.6,1.6,70,12),new mn({color:"#c9b58f",roughness:.6,metalness:.2}));m.position.y=35;let _=new Ke(new fo(5,4,40,16),new mn({color:"#1b1d22",roughness:.5}));_.position.y=88,g.add(m,_),g.rotation.x=-Math.PI/4,g.rotation.z=.25,a.add(g,d,h,p);let y=160,b=new Float32Array(y*3),v=new Float32Array(y*3),M=new Float32Array(y),E=new Qt;E.setAttribute("position",new hi(b,3));let x=new uo({color:"#ffcf7a",size:2.2,blending:To,transparent:!0,depthWrite:!1}),S=new $l(E,x);S.frustumCulled=!1,a.add(S);let{segs:k,perSeg:C}=l.userData,N=9,L=0;function D(){let P=s.clientWidth,J=s.clientHeight;t.setSize(P,J,!1),i.aspect=P/J,e.offset&&P>860?i.setViewOffset(P,J,-P*.2,0,P,J):i.clearViewOffset(),i.updateProjectionMatrix()}D(),window.addEventListener("resize",D);let A=vy(s,()=>{});i.position.set(210,170,380);let U=new F(0,18,0),z=0,O=0;window.addEventListener("pointermove",P=>{z=P.clientX/window.innerWidth-.5,O=P.clientY/window.innerHeight-.5});let j=performance.now();function G(P=performance.now()){requestAnimationFrame(G);let J=Math.min((P-j)/1e3,.05);if(j=P,!A())return;L+=r?0:J;let Me=r?.999:L%(N+2.5)/N,Oe=Math.min(Me,1),$=Me<1,ce=Math.floor(Oe*k);l.setDrawRange(0,$?Math.max(0,ce*C):l.index.count);let ye=-Pr/2+Pr*Oe,ve=new F(ye,Et*.45,nt+Et*.45);g.position.copy(ve).add(new F(0,2,2)),g.visible=$,d.position.copy(ve),d.visible=$,h.position.copy(ve).add(new F(0,4,4));let he=.75+Math.random()*.5;h.material.opacity=$?he:0,p.position.copy(ve).add(new F(0,10,12)),p.intensity=$?2600*he:0;for(let Be=0;Be<y;Be++)M[Be]-=J,M[Be]<=0&&$?(M[Be]=.4+Math.random()*.8,b[Be*3]=ve.x,b[Be*3+1]=ve.y+1,b[Be*3+2]=ve.z+1,v[Be*3]=(Math.random()-.5)*120,v[Be*3+1]=40+Math.random()*110,v[Be*3+2]=(Math.random()-.2)*110):M[Be]>0?(v[Be*3+1]-=260*J,b[Be*3]+=v[Be*3]*J,b[Be*3+1]+=v[Be*3+1]*J,b[Be*3+2]+=v[Be*3+2]*J,b[Be*3+1]<0&&b[Be*3+2]>-60&&(b[Be*3+1]=0,v[Be*3+1]*=-.3)):b[Be*3+1]=-9999;E.attributes.position.needsUpdate=!0;let Ie=r?0:Math.sin(L*.12)*.18;a.rotation.y=-.5+Ie+z*.15,i.position.y=170-O*50,i.lookAt(U),t.render(n,i)}G()}var qi=[{id:"overlap",name:"Overlap",en:"Overlap",iso:"ISO 6520-1 No. 506",focus:[-105,2,18],what:'Logam las "meluber" dan menumpang di atas permukaan base metal tanpa menyatu (tidak fusi).',cause:"Travel speed terlalu lambat, arus terlalu rendah, sudut elektroda salah. Sering muncul di posisi 2F karena gravitasi.",check:'Lihat tepi bead di toe bawah: ada bibir yang "menggantung" dan garis gelap di bawahnya. Cek dengan kuku/scriber: ada celah?',why:"Celah di bawah overlap = takik (notch) tersembunyi. Bisa jadi titik awal retak."},{id:"undercut",name:"Undercut",en:"Undercut",iso:"ISO 6520-1 No. 5011 / 5012",focus:[-60,12,6],what:"Alur/parit yang tergerus di base metal tepat di toe las dan tidak terisi logam las.",cause:"Arus terlalu tinggi, busur terlalu panjang, sudut elektroda terlalu condong ke plat vertikal, travel speed terlalu cepat.",check:"Sorot senter menyamping di sepanjang toe \u2192 parit kelihatan sebagai bayangan gelap. Ukur kedalamannya pakai undercut gauge / bridge cam gauge.",why:"Mengurangi tebal plat & bikin konsentrasi tegangan. Batas kedalamannya beda-beda di tiap code. Ini bahan Misi 3!"},{id:"crack",name:"Crack (retak)",en:"Crack",iso:"ISO 6520-1 No. 100 (101 = memanjang)",focus:[-18,6,16],what:"Retak garis tipis di permukaan las. Bisa memanjang, melintang, di toe, atau di kawah (crater).",cause:"Hidrogen (elektroda lembap) + tegangan sisa + struktur keras \u2192 cold crack. Preheat kurang, restraint tinggi. Bisa juga hot crack saat pembekuan.",check:"Bersihkan permukaan, lihat dengan kaca pembesar & senter. Kalau ragu, minta NDT (MT/PT) sesuai prosedur.",why:"Di AWS D1.1 dan ISO 5817 (semua level), crack TIDAK diterima, berapa pun ukurannya."},{id:"porosity",name:"Porosity (pori permukaan)",en:"Surface pore",iso:"ISO 6520-1 No. 2017",focus:[20,6,16],what:"Lubang-lubang kecil di permukaan las karena gas yang terjebak saat logam membeku.",cause:"Elektroda/flux lembap, karat-oli-cat di permukaan, gas pelindung kurang atau tertiup angin (GMAW/FCAW), busur terlalu panjang.",check:"Hitung jumlah pori & ukur diameter terbesar. Catat posisinya di laporan.",why:"Pori di permukaan sering tanda ada pori juga di dalam. Batas jumlah & diameternya diatur code."},{id:"convex",name:"Excessive convexity",en:"Excessive convexity",iso:"ISO 6520-1 No. 503",focus:[72,8,18],what:"Profil las fillet terlalu cembung/menggembung dibanding bentuk ideal.",cause:"Arus rendah, travel speed lambat, terlalu banyak logam per pass, teknik ayunan kurang pas.",check:"Pakai fillet weld gauge / bridge cam gauge untuk mengukur convexity, lalu bandingkan dengan batas code.",why:"Sudut di toe jadi tajam \u2192 konsentrasi tegangan (jelek untuk beban berulang/fatigue). Juga buang-buang kawat & waktu."},{id:"spatter",name:"Spatter",en:"Spatter",iso:"ISO 6520-1 No. 602",focus:[30,2,40],what:"Butiran logam cair yang terlempar lalu menempel di permukaan base metal atau las.",cause:"Arus terlalu tinggi, busur panjang, polaritas salah, elektroda lembap, setting GMAW tidak pas.",check:"Lihat area sekitar las. Cek spesifikasi proyek: spatter biasanya wajib dibersihkan, terutama sebelum painting.",why:"Mengganggu coating & NDT, bisa jadi awal korosi, dan tanda kontrol proses kurang bagus."},{id:"arcstrike",name:"Arc strike",en:"Stray arc / arc strike",iso:"ISO 6520-1 No. 601",focus:[-100,1,48],what:'Bekas busur las yang nyala di luar area las, misalnya welder "nyoba" elektroda di plat.',cause:"Kebiasaan menyalakan busur di base metal, kabel massa/holder menyentuh benda kerja.",check:'Cari bintik gelap kecil dengan "cincin" warna di permukaan plat, jauh dari las.',why:"Bisa bikin titik keras & retak mikro. AWS D1.1: arc strike sebaiknya dihindari; kalau ada retak/cacat akibat arc strike, harus digerinda halus lalu diperiksa."}];function Ud(s,e){let{renderer:t,scene:n}=yy(s),i=new Od;i.domElement.style.position="absolute",i.domElement.style.inset="0",i.domElement.style.pointerEvents="none",s.appendChild(i.domElement);let r=new Cn(38,1,1,3e3);r.position.set(150,140,230);let a=new Dd(r,t.domElement);a.enableDamping=!0,a.target.set(0,10,10),a.minDistance=40,a.maxDistance=520,a.maxPolarAngle=Math.PI*.62;let o=new Gi;n.add(o),o.add(xy());let l=Fm({convex:.9,convexRegion:{a:48,b:98,amount:3.4}}),c=new mn({vertexColors:!0,metalness:.6,roughness:.5,side:Pi});o.add(new Ke(Bm(l),c));let u=new mn({color:"#0d0907",roughness:.95,metalness:.1}),f=[],d={},h=new qs({transparent:!0,opacity:0,depthWrite:!1});function p(D,A,U){let z=new Ke(new Wi(...A),h);z.position.set(...U),z.userData.defect=D,o.add(z),f.push(z)}{let D=[];for(let z=-122;z<=-88;z+=2)D.push(new F(z,.9,nt+Et+1.3+Math.sin(z*.4)*.3));let A=new Ke(new xo(new sa(D),40,1.7,10),c.clone());A.material.vertexColors=!1,A.material.color.set("#7b8087"),A.scale.y=1,o.add(A);let U=new Ke(new br(34,.9),u);U.rotation.x=-Math.PI/2,U.position.set(-105,.05,nt+Et+3.1),o.add(U),p("overlap",[40,8,10],[-105,2,nt+Et+2])}{let D=new mo,A=-76,U=-44;D.moveTo(A,0);for(let G=A;G<=U;G+=1)D.lineTo(G,.9+Math.sin(G*.9)*.25+(G===A||G===U?-.8:0));for(let G=U;G>=A;G-=1)D.lineTo(G,-.1-Math.cos(G*.7)*.15);let z=new oc(D),O=new Ke(z,u);O.position.set(0,Et+.55,nt+.06),o.add(O);let j=new Ke(new br(32,.35),new mn({color:"#a7adb5",metalness:.9,roughness:.25}));j.position.set(-60,Et+1.75,nt+.07),o.add(j),p("undercut",[36,6,6],[-60,Et+1,nt+1])}{let D=[],A=.5;for(let O=-32;O<=-4;O+=.8){A+=(Math.random()-.5)*.06,A=Math.min(.62,Math.max(.38,A));let j=l(O,A);D.push(new F(O,j.y+.08,j.z+.08))}let U=new Ke(new xo(new sa(D),120,.22,6),u);o.add(U);let z=l(-18,.5);p("crack",[34,7,7],[-18,z.y,z.z])}{[[12,.45,.8],[16,.6,.55],[21,.38,.7],[24,.55,.45],[29,.5,.9],[33,.65,.5]].forEach(([U,z,O])=>{let j=l(U,z),G=new Ke(new Sr(O,14,10),new mn({color:"#030303",roughness:1}));G.position.set(U,j.y-.15,j.z-.15),o.add(G);let P=new Ke(new lc(O+.15,.12,6,18),new mn({color:"#b9bec5",metalness:.9,roughness:.3}));P.position.set(U,j.y+.05,j.z+.05),P.lookAt(U,j.y+10,j.z+10),o.add(P)});let A=l(22,.5);p("porosity",[28,8,8],[22,A.y,A.z])}{let D=l(73,.5);p("convex",[46,10,10],[73,D.y-1,D.z-1])}{let D=new mn({color:"#9aa0a8",metalness:.85,roughness:.3}),A=fA(7);for(let U=0;U<46;U++){let z=.35+A()*.7,O=new Ke(new Sr(z,10,8),D);O.position.set(5+A()*60,z*.5,nt+Et+4+A()*34),O.scale.y=.6,o.add(O)}for(let U=0;U<14;U++){let z=.3+A()*.5,O=new Ke(new Sr(z,10,8),D);O.position.set(10+A()*50,Et+4+A()*20,nt+z*.4),O.scale.z=.6,o.add(O)}p("spatter",[64,4,38],[37,1,nt+Et+21])}{let D=new Ke(new _o(2.2,6,32),new qs({color:"#6a5a8c",transparent:!0,opacity:.45}));D.rotation.x=-Math.PI/2,D.position.set(-100,.04,48);let A=new Ke(new _o(1.6,3.4,32),new qs({color:"#b08a4a",transparent:!0,opacity:.55}));A.rotation.x=-Math.PI/2,A.position.set(-100,.05,48);let U=new Ke(new Zl(1.8,9),u);U.rotation.x=-Math.PI/2,U.position.set(-100,.06,48),o.add(D,A,U),p("arcstrike",[16,4,16],[-100,1,48])}qi.forEach((D,A)=>{let U=document.createElement("div");U.className="marker3d",U.textContent=A+1,U.title=D.name,U.addEventListener("click",O=>{O.stopPropagation(),S(D.id,!1)});let z=new Ic(U);z.position.set(...D.focus),z.position.y+=6,z.visible=!1,o.add(z),d[D.id]=z});let g=[],m=Pr/2+.4,_=l(Pr/2,.5);[["Toe",[m,-2,nt+Et+3],"hot"],["Toe",[m,Et+3,nt-2],"hot"],["Face",[m,_.y+3.5,_.z+3.5],""],["Root",[m,-3,nt-4],""],["Leg z",[m,-6.5,nt+Et/2],"hot"],["Leg z",[m,Et/2,nt-7],"hot"],["Throat a",[m,Et*.25-1,nt+Et*.25+6],""]].forEach(([D,A,U])=>{let z=document.createElement("div");z.className=`label3d ${U}`,z.textContent=D;let O=new Ic(z);O.position.set(...A),O.visible=!1,o.add(O),g.push(O)});let y=D=>new co({color:D,depthTest:!1}),b=(D,A)=>{let U=new ql(new Qt().setFromPoints(D.map(([z,O])=>new F(m+.3,z,O))),y(A));U.renderOrder=10,U.visible=!1,o.add(U),g.push(U)};b([[-3.5,nt],[-3.5,nt+Et]],"#ff7a1a"),b([[-4.5,nt],[-2.5,nt]],"#ff7a1a"),b([[-4.5,nt+Et],[-2.5,nt+Et]],"#ff7a1a"),b([[0,nt-3.5],[Et,nt-3.5]],"#ff7a1a"),b([[0,nt-4.5],[0,nt-2.5]],"#ff7a1a"),b([[Et,nt-4.5],[Et,nt-2.5]],"#ff7a1a"),b([[0,nt],[Et/2,nt+Et/2]],"#49c6f2");let v=new gc,M=new ge,E=null;t.domElement.addEventListener("pointerdown",D=>{E=[D.clientX,D.clientY]}),t.domElement.addEventListener("pointerup",D=>{var z;if(!E||Math.hypot(D.clientX-E[0],D.clientY-E[1])>6)return;let A=t.domElement.getBoundingClientRect();M.set((D.clientX-A.left)/A.width*2-1,-((D.clientY-A.top)/A.height)*2+1),v.setFromCamera(M,r);let U=v.intersectObjects(f,!1)[0];U?S(U.object.userData.defect,!0):(z=e==null?void 0:e.onMiss)==null||z.call(e)});function x(D,A=70,U=[.25,.55,1]){let z=new F(...D),O=new F(...U).normalize(),j=z.clone().add(O.multiplyScalar(A));pt.to(a.target,{x:z.x,y:z.y,z:z.z,duration:1.1,ease:"power2.inOut"}),pt.to(r.position,{x:j.x,y:j.y,z:j.z,duration:1.1,ease:"power2.inOut"})}function S(D,A){var z;let U=qi.find(O=>O.id===D);U&&(d[D].visible=!0,x(U.focus,D==="spatter"?110:D==="arcstrike"?60:75),(z=e==null?void 0:e.onSelect)==null||z.call(e,U,A))}function k(){let D=s.clientWidth,A=s.clientHeight;t.setSize(D,A,!1),i.setSize(D,A),r.aspect=D/A,r.updateProjectionMatrix()}k(),new ResizeObserver(k).observe(s);let C=vy(s,()=>{}),N=!1;function L(){requestAnimationFrame(L),C()&&(N&&(o.rotation.y+=.003),a.update(),t.render(n,r),i.render(n,r))}return L(),{select:S,showAnatomy(D){g.forEach(A=>{A.visible=D}),D&&(o.rotation.y=0,x([Pr/2,3,nt+4],42,[1,.3,.45]))},showAll(D){qi.forEach(A=>{d[A.id].visible=D||d[A.id].userData.found})},markFound(D){d[D].userData.found=!0,d[D].visible=!0},autoRotate(D){N=D},reset(){o.rotation.y=0,pt.to(a.target,{x:0,y:10,z:10,duration:1}),pt.to(r.position,{x:150,y:140,z:230,duration:1})}}}function fA(s){return function(){s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Sy(s){if(!s)return;let e=s.querySelector(".story-figure svg"),t=[...s.querySelectorAll(".story-step")],n=c=>e.querySelector(c),i=window.matchMedia("(prefers-reduced-motion: reduce)").matches;i||(pt.to(n("#waves"),{x:-120,duration:6,ease:"none",repeat:-1}),pt.to(n("#waves2"),{x:120,duration:9,ease:"none",repeat:-1}),pt.to(n("#bob"),{y:4,duration:2.4,yoyo:!0,repeat:-1,ease:"sine.inOut"}));let r=n("#crackPath"),a=n("#crackPath2");[r,a].forEach(c=>{let u=c.getTotalLength();c.style.strokeDasharray=u,c.style.strokeDashoffset=u,c.dataset.len=u});let o=pt.timeline({paused:!0,defaults:{duration:1,ease:"power2.inOut"}});o.addLabel("s1",0).to(n("#braceGlow"),{opacity:1},"s1+=0.2").to(n("#rigDim"),{opacity:.55},"s1+=0.2").fromTo(n("#inset"),{opacity:0,scale:.4,svgOrigin:"376 420"},{opacity:1,scale:1,svgOrigin:"376 420"},"s1+=0.4").addLabel("s2").to(r,{strokeDashoffset:+r.dataset.len*.72},"s2").to(n("#paint"),{opacity:1},"s2+=0.4").addLabel("s3").to(r,{strokeDashoffset:0},"s3").to(a,{strokeDashoffset:0},"s3+=0.3").to(n("#loadArrows"),{opacity:1},"s3").to(n("#paint"),{opacity:.3},"s3").addLabel("s4").to(n("#inset"),{opacity:0,scale:.4,svgOrigin:"376 420"},"s4").to(n("#loadArrows"),{opacity:0},"s4").to(n("#rigDim"),{opacity:0},"s4").to(n("#braceA"),{rotation:14,svgOrigin:"316 420"},"s4+=0.5").to(n("#braceB"),{rotation:-18,svgOrigin:"436 420"},"s4+=0.5").to(n("#colD"),{x:60,y:70,rotation:24,svgOrigin:"452 470"},"s4+=0.7").to(n("#rigMain"),{rotation:14,y:30,svgOrigin:"300 470"},"s4+=0.9").to(n("#warn"),{opacity:1},"s4+=0.9").addLabel("s5").to(n("#rigMain"),{rotation:100,y:120,x:20,svgOrigin:"300 470",duration:1.6},"s5").to(n("#colD"),{y:260,opacity:.2,duration:1.6},"s5").to(n("#warn"),{opacity:0},"s5").to(n("#memorial"),{opacity:1},"s5+=1").addLabel("s6");let l=["s1","s2","s3","s4","s5","s6"];t.forEach((c,u)=>{je.create({trigger:c,start:"top 60%",end:"bottom 60%",onToggle:f=>{if(!f.isActive)return;t.forEach(h=>h.classList.toggle("is-active",h===c));let d=l[Math.min(u,l.length-1)];i?o.seek(d):o.tweenTo(d,{duration:1.4}),u===t.length-1&&(ht("story-done",20,"kasus Kielland"),jt("saksi"))}})})}var it=(s,e=document)=>e.querySelector(s),Ts=(s,e=document)=>[...e.querySelectorAll(s)],Gm=s=>{let e=[...s];for(let t=e.length-1;t>0;t--){let n=Math.random()*(t+1)|0;[e[t],e[n]]=[e[n],e[t]]}return e},pA=[{q:"Mengecek apakah sertifikat kualifikasi (WPQ) welder masih berlaku dan sesuai posisi yang dilas",a:!0,why:"Welder harus terkualifikasi untuk proses & posisi yang dia kerjakan. Inspektur yang memverifikasi."},{q:"Mengubah desain sambungan biar lebih gampang dilas",a:!1,why:"Desain itu wewenang engineer/desainer. Inspektur boleh memberi masukan, tapi tidak mengubah desain."},{q:"Mengukur ukuran kaki (leg) las fillet pakai fillet gauge",a:!0,why:"Pemeriksaan dimensi las = tugas inti inspeksi visual."},{q:"Langsung ngelas ulang sendiri bagian yang cacat biar cepat beres",a:!1,why:"Inspektur bukan pelaksana. Repair dikerjakan welder terkualifikasi, sesuai prosedur repair, lalu diinspeksi ulang."},{q:"Memastikan preheat dilakukan sesuai WPS sebelum pengelasan",a:!0,why:"Preheat ada di WPS. Inspektur memverifikasi, misalnya pakai temperature indicating crayon atau thermometer kontak."},{q:"Tanda tangan laporan inspeksi tanpa melihat lasnya, karena percaya sama welder",a:!1,why:"Tanda tangan = pernyataan bahwa kamu SUDAH memeriksa. Tanpa memeriksa = laporan palsu."},{q:"Membuat laporan ketidaksesuaian (NCR) kalau ada hasil yang tidak memenuhi syarat",a:!0,why:"Mendokumentasikan ketidaksesuaian adalah tugas penting inspektur supaya masalah ditindaklanjuti."},{q:"Menentukan harga penawaran proyek ke klien",a:!1,why:"Itu urusan tim komersial/estimasi, bukan inspektur."},{q:"Mengecek alat ukur (gauge, thermometer, tang ampere) masih terkalibrasi",a:!0,why:"Hasil ukur dari alat yang tidak terkalibrasi tidak bisa dipercaya."},{q:"Memastikan elektroda low hydrogen disimpan di oven sesuai ketentuan",a:!0,why:"Penanganan consumable memengaruhi risiko porositas & retak hidrogen. Inspektur ikut memantau."}];function Fd(s,e=pA,t={}){if(!s)return;let n={yes:"TUGAS \u2713",no:"BUKAN \u2717",yesTxt:"Ini TUGAS inspektur.",noTxt:"Ini BUKAN tugas inspektur.",key:"swipe",badge:"var",pass:8,hint:"\u2190 geser: bukan \xB7 geser: tugas inspektur \u2192",...t},i=it(".swipe-deck",s),r=it(".feedback",s),a=it(".s-score",s),o=it(".s-left",s),l=Gm(e),c=0,u=0;function f(){i.innerHTML="";let g=l.slice(c,c+3).reverse();g.forEach((m,_)=>{let y=g.length-1-_,b=document.createElement("div");b.className="swipe-card",b.style.transform=`translateY(${y*10}px) scale(${1-y*.04})`,b.style.zIndex=10-y,b.innerHTML=`<span class="stamp yes">${n.yes}</span><span class="stamp no">${n.no}</span>
        <span class="n">Kartu ${c+g.length-_} / ${l.length}</span>
        <div class="q">${m.q}</div>
        <span class="n">${n.hint}</span>`,i.appendChild(b),y===0&&d(b)}),o.textContent=l.length-c,c>=l.length&&p()}function d(g){let m=0,_=0,y=!1,b=it(".stamp.yes",g),v=it(".stamp.no",g);g.addEventListener("pointerdown",E=>{y=!0,m=E.clientX,g.setPointerCapture(E.pointerId)}),g.addEventListener("pointermove",E=>{y&&(_=E.clientX-m,g.style.transform=`translateX(${_}px) rotate(${_/18}deg)`,b.style.opacity=Math.max(0,_/100),v.style.opacity=Math.max(0,-_/100))});let M=()=>{y&&(y=!1,Math.abs(_)>90?h(_>0):(pt.to(g,{x:0,rotation:0,duration:.3,clearProps:"transform"}),b.style.opacity=0,v.style.opacity=0),_=0)};g.addEventListener("pointerup",M),g.addEventListener("pointercancel",M)}function h(g){if(c>=l.length)return;let m=l[c],_=i.lastElementChild,y=g===m.a;y&&u++,pt.to(_,{x:g?600:-600,rotation:g?30:-30,opacity:0,duration:.45,ease:"power2.in",onComplete:()=>{c++,f()}}),r.className=`feedback ${y?"ok":"bad"}`,r.innerHTML=`<div class="verdict">${y?"Betul! \u2705":"Kurang tepat \u{1F645}"}</div>
      <p><b>${m.a?n.yesTxt:n.noTxt}</b> ${m.why}</p>`,a.textContent=u,y&&ht(`${n.key}-${e.indexOf(m)}`,5,"")}function p(){i.innerHTML=`<div class="swipe-card" style="cursor:default;justify-content:center;text-align:center;gap:12px">
      <div style="font-size:3rem">${u>=n.pass?"\u{1F3C6}":"\u{1F4AA}"}</div>
      <div class="q">Skor kamu ${u}/${l.length}</div>
      <p class="muted">${u>=n.pass?"Mantap! Kamu lolos target.":"Lumayan! Coba lagi, baca penjelasannya pelan-pelan."}</p>
      <button class="btn small" type="button">Main lagi \u21BB</button></div>`,it("button",i).onclick=()=>{l=Gm(e),c=0,u=0,a.textContent=0,r.className="feedback",r.innerHTML='<p class="muted">Geser kartunya atau pakai tombol di bawah.</p>',f()},u>=n.pass&&jt(n.badge)}it(".swipe-btns .yes",s).onclick=()=>h(!0),it(".swipe-btns .no",s).onclick=()=>h(!1),s.addEventListener("keydown",g=>{g.key==="ArrowRight"&&h(!0),g.key==="ArrowLeft"&&h(!1)}),f()}var zm={owner:["Owner / Klien","Pemilik kapal atau struktur. Yang bayar proyek & menetapkan spesifikasi.","Sering punya inspektur sendiri (client/owner inspector) untuk witness di titik-titik penting ITP."],kelas:["Badan Klasifikasi (BKI)","Biro Klasifikasi Indonesia, atau badan klas lain seperti ABS, DNV, LR.","Surveyor kelas memastikan kapal dibangun sesuai rules kelas: menyetujui WPS/welder, menyaksikan tes, dan memeriksa konstruksi. Kapal tanpa kelas = susah diasuransikan & dioperasikan."],tpi:["Third Party Inspector","Inspektur dari pihak ketiga yang independen (bukan galangan, bukan klien).","Disewa klien atau diwajibkan regulasi untuk memberi penilaian netral."],pm:["Project Manager","Memimpin proyek di galangan/fabricator: jadwal, biaya, sumber daya.","Butuh info inspeksi yang jujur & cepat supaya jadwal bisa diatur."],qaqc:["QA/QC Manager","Penanggung jawab sistem mutu & tim inspeksi.","Inspektur melapor ke sini, BUKAN ke produksi. Supaya penilaian tidak ditekan target produksi."],we:["Welding Engineer / Coordinator","Menyusun WPS, mengurus PQR & kualifikasi welder, solusi teknis las.","Partner diskusi inspektur kalau ada masalah teknis atau perlu prosedur repair."],insp:["Welding Inspector (KAMU \u{1F44B})","Memverifikasi pekerjaan las sesuai gambar, WPS, code & spesifikasi: sebelum, selama, dan sesudah pengelasan.","Independen dari produksi. Kerja berdasarkan fakta & dokumen, lalu melaporkan hasilnya."],prod:["Supervisor / Foreman Produksi","Mengatur pekerjaan fitter & welder di lapangan supaya target tercapai.",'Kadang "tarik-menarik" dengan inspektur soal waktu. Komunikasi yang baik itu kunci.'],welder:["Welder & Fitter","Yang mengerjakan fit-up & pengelasan. (Kamu di Paket 1 & 2!)",'Inspektur yang baik bukan "musuh" welder: kasih feedback jelas supaya hasil makin bagus.']};function wy(s){if(!s)return;let e=it(".org-info",s),t=new Set;function n(i){let r=zm[i];Ts(".org-node",s).forEach(a=>a.classList.toggle("active",a.dataset.id===i)),it(`.org-node[data-id="${i}"]`,s).classList.add("seen"),t.add(i),e.innerHTML=`<div class="card glow"><div class="role-title">${r[0]}</div><p>${r[1]}</p><p class="muted">${r[2]}</p>
      <p class="muted" style="font-size:.85rem">Dibuka: ${t.size}/${Object.keys(zm).length}</p></div>`,pt.from(e.firstElementChild,{y:12,opacity:0,duration:.3}),t.size===Object.keys(zm).length&&(ht("org-all",20,"peta organisasi"),jt("peta"))}Ts(".org-node",s).forEach(i=>{i.setAttribute("tabindex","0"),i.setAttribute("role","button"),i.addEventListener("click",()=>n(i.dataset.id)),i.addEventListener("keydown",r=>{(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),n(i.dataset.id))})})}var My=[["Cek WPS sudah disetujui","before"],["Cek WPQ welder","before"],["Cocokkan heat number material dengan mill certificate","before"],["Ukur root gap & bevel angle (fit-up)","before"],["Cek preheat sebelum mulai","before"],["Baca gambar & simbol las","before"],["Ukur arus & tegangan pakai tang ampere","during"],["Ukur interpass temperature","during"],["Cek pembersihan slag antar-lapis","during"],["Pastikan elektroda diambil dari oven/holding","during"],["Pantau angin & hujan di area las","during"],["Inspeksi visual & ukur dimensi las","after"],["Minta NDT sesuai ITP","after"],["Inspeksi ulang hasil repair","after"],["Tulis laporan inspeksi","after"]];function Ey(s){if(!s)return;let e=it(".sort-pool",s),t=Ts(".sort-zone",s),n=null,i=0,r=0;Gm(My).forEach(([l,c])=>{let u=document.createElement("button");u.type="button",u.className="sort-item",u.textContent=l,u.dataset.ph=c,u.draggable=!0,e.appendChild(u)});let a=l=>t.forEach(c=>c.classList.toggle("armed",l));e.addEventListener("click",l=>{let c=l.target.closest(".sort-item");!c||c.classList.contains("right")||(n&&n.classList.remove("picked"),n=n===c?null:c,n&&n.classList.add("picked"),a(!!n))}),e.addEventListener("dragstart",l=>{let c=l.target.closest(".sort-item");c&&(n=c,l.dataTransfer.setData("text/plain","x"),a(!0))});function o(l){if(!n)return;let c=n;n=null,a(!1),c.classList.remove("picked"),c.dataset.ph===l.dataset.ph?(c.classList.add("right"),c.draggable=!1,l.appendChild(c),i++,it(".cnt",l).textContent=Ts(".sort-item",l).length,i===My.length&&($n(r===0?"Perfect! Tanpa salah \u{1F525}":`Selesai! Salah ${r}x`),ht("sort-done",r===0?40:25,"Before\u2013During\u2013After"),jt("bda"))):(r++,c.classList.add("wrong"),setTimeout(()=>c.classList.remove("wrong"),450),$n(`Hmm, coba lagi. Petunjuk: ini biasanya tahap <b>${{before:"Before (sebelum ngelas)",during:"During (saat ngelas)",after:"After (setelah ngelas)"}[c.dataset.ph]}</b>`))}t.forEach(l=>{l.addEventListener("click",()=>o(l)),l.addEventListener("dragover",c=>{c.preventDefault(),l.classList.add("hover")}),l.addEventListener("dragleave",()=>l.classList.remove("hover")),l.addEventListener("drop",c=>{c.preventDefault(),l.classList.remove("hover"),o(l)})})}function Ay(s){if(!s)return;let e=it("#hi-v",s),t=it("#hi-i",s),n=it("#hi-s",s),i=it("#hi-p",s),r=(p,g)=>{it(p,s).textContent=g},a=it(".needle",s),o=it(".hi-verdict",s),l=.8,c=1.6,u=3,f=!1,d=!1;function h(){let p=+e.value,g=+t.value,m=+n.value,_=+i.value;r("#o-v",`${p} V`),r("#o-i",`${g} A`),r("#o-s",`${m} mm/min`);let y=p*g*60/(1e3*m),b=y*_;r("#o-aws",y.toFixed(2)),r("#o-awsin",`= ${(y*25.4).toFixed(1)} kJ/in`),r("#o-iso",b.toFixed(2)),r("#o-k",`k = ${_}`),a.style.left=`${Math.min(100,y/u*100)}%`;let v=y>=l&&y<=c;o.className=`hi-verdict ${v?"ok":"bad"}`,o.textContent=v?"\u2705 Masih di dalam rentang WPS contoh. Lanjut!":y>c?"\u274C Heat input KELEBIHAN. Cek: travel speed terlalu lambat? arus terlalu tinggi?":"\u274C Heat input KEKURANGAN. Risiko fusi kurang. Cek: terlalu cepat? arus terlalu rendah?",v?d=!0:f=!0,d&&f&&(ht("heat",20,"kalkulator heat input"),jt("heat"))}[e,t,n,i].forEach(p=>p.addEventListener("input",h)),h(),f=!1,d=!1}var Hm=[["R","Review gambar, WPS & WPQ","Review dokumen: dicek di meja, pekerjaan tidak perlu berhenti lama."],["H","Inspeksi fit-up","HOLD! Pengelasan TIDAK BOLEH mulai sebelum fit-up diperiksa & di-release."],["M","Pemantauan parameter las","Monitor: inspektur mengecek berkala (arus, preheat, interpass) tanpa menghentikan kerja."],["W","Inspeksi visual las","Witness: klien/surveyor dinotifikasi untuk ikut menyaksikan. Kalau tidak datang sesuai aturan notifikasi, boleh lanjut."],["H","NDT & hasilnya","HOLD! Tunggu hasil NDT diterima sebelum lanjut ke painting / tahap berikutnya."],["R","Review dokumen akhir","Semua laporan dikumpulkan jadi dossier mutu. Selesai \u{1F389}"]];function Cy(s){if(!s)return;let e=it(".itp-steps",s);e.innerHTML=Hm.map(([f,d])=>`<div class="itp-step ${f}"><div class="tok">${f}</div>${d}</div>`).join("")+'<div class="itp-job" aria-hidden="true"></div>';let t=it(".itp-job",s),n=it(".itp-msg",s),i=it("[data-itp-go]",s),r=it("[data-itp-release]",s),a=Ts(".itp-step",s),o=-1,l=!1;function c(f){let d=a[f];return d.offsetLeft+d.offsetWidth/2}function u(){if(o++,o>=Hm.length){n.textContent="\u{1F389} Semua titik ITP terlewati. Produk siap dikirim, dokumen lengkap.",l=!1,i.disabled=!1,i.textContent="Ulangi \u21BB",ht("itp",20,"simulasi ITP"),jt("itp");return}pt.to(t,{left:c(o),duration:.9,ease:"power2.inOut",onComplete:()=>{let[f,,d]=Hm[o];n.textContent=d,f==="H"?(a[o].classList.add("waiting"),r.disabled=!1,r.focus({preventScroll:!0})):(a[o].classList.add("done"),setTimeout(u,f==="W"?2600:1800))}})}i.onclick=()=>{l||(l=!0,i.disabled=!0,o=-1,a.forEach(f=>f.classList.remove("done","waiting")),pt.set(t,{left:0}),u())},r.onclick=()=>{r.disabled=!0,a[o].classList.remove("waiting"),a[o].classList.add("done"),n.textContent="\u2705 Inspeksi selesai & dinyatakan OK \u2192 hold point di-release.",setTimeout(u,1200)}}function Ry(s){if(!s)return;let e=Ts(".paper.log tr[data-nc]",s),t=it(".nc-explain",s),n=it(".nc-count",s),i=e.filter(o=>o.dataset.nc==="1").length,r=0,a=0;e.forEach(o=>o.addEventListener("click",()=>{o.classList.contains("hit")||o.classList.contains("okrow")||(o.dataset.nc==="1"?(o.classList.add("hit"),r++,n.textContent=`${r}/${i}`,t.innerHTML=`<div class="callout red"><span class="ico">\u{1F6A9}</span><p><b class="tag">Tidak sesuai</b>${o.dataset.why}</p></div>`,ht(`nc-${e.indexOf(o)}`,10,"temuan"),r===i&&(pt.to(it(".stamp-ncr",s),{opacity:1,scale:1,duration:.4,ease:"back.out(3)",startAt:{scale:2}}),t.innerHTML+=`<div class="callout ok"><span class="ico">\u{1F575}\uFE0F</span><p><b class="tag">Semua ketemu!</b>Salah klik ${a}x. Langkah selanjutnya: hentikan pekerjaan di joint ini, laporkan ke supervisor & QC, terbitkan NCR, lalu tentukan tindakan perbaikan bersama welding engineer.</p></div>`,jt("detektif"))):(a++,o.classList.add("okrow"),t.innerHTML=`<div class="callout ok"><span class="ico">\u{1F44C}</span><p><b class="tag">Ini sesuai WPS</b>${o.dataset.why||"Data ini masih dalam ketentuan WPS."}</p></div>`))}))}function Vm(s,e={}){let t={key:"match",badge:"code",...e};if(!s)return;let n=Ts(".match-row",s),i=0,r=0;n.forEach(a=>{Ts("button",a).forEach(o=>o.addEventListener("click",()=>{if(a.classList.contains("answered"))return;a.classList.add("answered"),r++;let l=o.dataset.v===a.dataset.ans;o.classList.add(l?"right":"wrong"),l||it(`button[data-v="${a.dataset.ans}"]`,a).classList.add("right"),l&&(i++,ht(`${t.key}-${n.indexOf(a)}`,10,"")),r===n.length&&i===n.length&&jt(t.badge)}))})}var mA={start:{head:["Pak Darto \xB7 Supervisor Produksi","online"],msgs:[["sys","Jumat, 15.40 \xB7 Galangan, Blok 12"],["them","Dek, fillet weld blok 12 udah oke kan?"],["them","Tolong tanda tangan aja report visual-nya ya. Besok pagi blok mau diangkat ke erection \u{1F64F}"]],choices:[["Siap pak, saya tanda tangan sekarang \u{1F44D}",-3,"blind"],["Saya cek dulu ya pak, \xB130 menit. Kalau ada yang perlu diperbaiki saya kabari langsung biar repair-nya cepat.",2,"check"],["(Nggak dibalas, pura-pura belum baca)",-1,"ghost"]]},blind:{msgs:[["them","Mantap, makasih dek \u{1F64C}"],["sys","\u23E9 Dua minggu kemudian\u2026"],["sys",'Surveyor kelas menemukan undercut dalam & retak di blok 12. Laporan visual yang menyatakan "OK" ditandatangani KAMU.'],["them","Dek\u2026 kok bisa lolos? Kan kamu yang tanda tangan \u{1F633}"]],lesson:"Tanda tangan di laporan = pernyataan resmi bahwa kamu SUDAH memeriksa dan hasilnya sesuai. Tanda tangan tanpa memeriksa itu pemalsuan, dan tanggung jawabnya ada di kamu.",choices:[["\u21A9 Ulangi dari awal",0,"start"]]},ghost:{msgs:[["them","Dek?? \u{1F624}"],["them","Ya udah, saya cari orang lain aja yang tanda tangan."]],lesson:"Menghindar tidak menyelesaikan masalah, malah bikin keputusan diambil orang lain tanpa data. Inspektur harus komunikatif.",choices:[["Maaf pak, baru pegang HP. Saya cek sekarang ya, 30 menit.",1,"check"]]},check:{msgs:[["them","Waduh, lama amat. Itu cuma undercut dikit kok, aman lah \u{1F605}"]],choices:[["Oke deh pak, kalau Bapak bilang aman.",-3,"cave"],["Bisa jadi aman pak. Tapi saya wajib ukur & bandingkan dengan batas di code/spesifikasi. Kalau masih masuk, langsung saya release.",2,"measure"],["Bapak bukan inspektur, jangan ngatur-ngatur saya.",-1,"rude"]]},cave:{msgs:[["them","Sip \u{1F44D}"],["sys",'Keputusan diambil berdasarkan "katanya", bukan hasil ukur.']],lesson:'Undercut "dikit" itu relatif. Yang menentukan diterima atau tidak adalah hasil UKUR dibandingkan dengan batas di code, bukan perasaan atau tekanan.',choices:[["\u21A9 Coba pilih lagi",0,"check"]]},rude:{msgs:[["them","Wah, gitu ya \u{1F611}"],["sys","Hubungan kerja jadi tegang. Lain kali Pak Darto malas kabari kamu."]],lesson:"Benar bahwa inspektur harus independen, tapi caranya tetap sopan. Prinsipnya: tegas di aturan, ramah di cara.",choices:[["\u21A9 Coba pilih lagi",0,"check"]]},measure:{msgs:[["sys","\u23E9 30 menit kemudian. Kamu ukur pakai gauge, ada 2 titik undercut di joint FW-07 yang lewat batas."],["them","Gimana dek hasilnya?"]],choices:[["Ada 2 titik di FW-07 yang lewat batas, total \xB160 mm. Sisanya OK. Saya catat di laporan; perbaikannya ikut prosedur repair, habis itu saya inspeksi ulang.",3,"good"],["Ada yang lewat batas sih pak, tapi dikit. Saya loloskan aja ya biar nggak ribet.",-3,"fudge"]]},fudge:{msgs:[["them","Oke, makasih dek!"],["sys","Data di laporan tidak sesuai fakta."]],lesson:'Sekali kamu "meloloskan yang tidak lolos", kredibilitas laporanmu hilang. Code tidak kenal kata "dikit": masuk batas atau tidak.',choices:[["\u21A9 Coba pilih lagi",0,"measure"]]},good:{msgs:[["them","Oke, cuma 2 titik ya. Saya suruh welder repair sekarang, lembur dikit gpp."],["them","Makasih dek, untung ketemu sekarang daripada surveyor yang nemu pas inspeksi \u{1F605}"],["sys","\u2705 FW-07 di-repair, diinspeksi ulang, dan laporannya sesuai fakta. Blok tetap bisa diangkat besok."]],choices:[["Lanjut: chat berikutnya \u279C",0,"friend"]]},friend:{head:["Bayu \xB7 Welder (teman satu angkatan)","online"],msgs:[["sys","Senin, 08.10"],["them","Bro, nanti yang inspeksi joint gw lu kan? \u{1F601}"],["them","Kita kan satu angkatan, jangan di-reject ya. Aman lah ya \u{1F91D}"]],choices:[["Siap bro, aman. Nggak bakal gw reject \u{1F91D}",-3,"friendBad"],["Tenang bro, gw nilai pakai code, bukan pakai pertemanan \u{1F604}. Kalau ada yang perlu diperbaiki gw kasih tau detailnya biar lu cepet benerin.",3,"friendGood"]]},friendBad:{msgs:[["them","Mantap bro! \u{1F60E}"]],lesson:"Janji meloloskan sebelum memeriksa = konflik kepentingan. Inspektur harus objektif ke siapa pun, termasuk teman.",choices:[["\u21A9 Coba pilih lagi",0,"friend"]]},friendGood:{msgs:[["them","Wkwk iya deh pak inspektur \u{1F606}"],["them","Kasih tau ya kalau ada yang kurang, biar gw belajar juga"],["sys","\u{1F6E1}\uFE0F Objektif & tetap berteman. Feedback jelas bikin welder makin jago."]],end:!0}};function Py(s){if(!s)return;let e=it(".chat-body",s),t=it(".chat-choices",s),n=it(".phone-head",s),i=it(".meter i",s),r=it(".lesson",s),a=50,o=!0,l=()=>{let d=new Date;return`${String(d.getHours()).padStart(2,"0")}.${String(d.getMinutes()).padStart(2,"0")}`};function c(d,h){let p=document.createElement("div");p.className=`bubble ${d}`,p.innerHTML=d==="sys"?h:`${h}<span class="t">${l()}${d==="me"?" \u2713\u2713":""}</span>`,e.appendChild(p),pt.from(p,{y:10,opacity:0,duration:.25}),e.scrollTop=e.scrollHeight}async function u(d){let h=mA[d];t.innerHTML="",h.head&&(n.querySelector("b").textContent=h.head[0],n.querySelector("small").textContent=h.head[1],n.querySelector(".av").textContent=h.head[0][0],d!=="start"&&(e.innerHTML=""));for(let[p,g]of h.msgs){if(p==="them"){let m=document.createElement("div");m.className="typing",m.innerHTML="<i></i><i></i><i></i>",e.appendChild(m),e.scrollTop=e.scrollHeight,await Ty(700+g.length*12),m.remove()}else await Ty(400);c(p,g)}if(h.lesson?(r.classList.add("show"),r.innerHTML=`<div class="callout red"><span class="ico">\u{1F4A1}</span><p><b class="tag">Pelajaran</b>${h.lesson}</p></div>`):r.classList.remove("show"),h.end){r.classList.add("show"),r.innerHTML=`<div class="callout ok"><span class="ico">\u{1F6E1}\uFE0F</span><p><b class="tag">Simulasi selesai</b>Kepercayaan akhir: ${a}%. ${o?"Semua pilihanmu profesional dari awal. Respect!":"Kamu sempat salah pilih, tapi akhirnya ambil keputusan yang benar. Itu juga belajar."}</p></div>`,ht("chat-done",o?50:30,"simulasi etika"),o&&jt("integritas"),t.innerHTML='<button type="button">\u21BB Main ulang dari awal</button>',t.firstChild.onclick=()=>{a=50,o=!0,i.style.width="50%",e.innerHTML="",u("start")};return}h.choices.forEach(([p,g,m])=>{let _=document.createElement("button");_.type="button",_.textContent=p,_.onclick=()=>{!p.startsWith("\u21A9")&&!p.startsWith("Lanjut")&&c("me",p),g<0&&(o=!1),a=Math.max(0,Math.min(100,a+g*8)),i.style.width=`${a}%`,p.startsWith("\u21A9")&&m==="start"&&(e.innerHTML="",a=50,i.style.width="50%"),u(m)},t.appendChild(_)})}let f=!1;new IntersectionObserver(d=>{d[0].isIntersecting&&!f&&(f=!0,u("start"))},{threshold:.3}).observe(s)}var Ty=s=>new Promise(e=>setTimeout(e,s)),gA=[{q:"Tugas utama seorang welding inspector adalah\u2026",o:["Mengelas bagian yang sulit","Memastikan pekerjaan las sesuai persyaratan (gambar, WPS, code, spesifikasi)","Membuat desain sambungan","Mengatur jadwal produksi"],a:1,why:"Inspektur memverifikasi kesesuaian pekerjaan dengan persyaratan, lalu melaporkannya."},{q:"Mana yang paling tepat tentang QC?",o:["QC = sistem untuk mencegah masalah mutu","QC = kegiatan memeriksa produk apakah sesuai persyaratan","QC = tim pemasaran","QC dan QA sama persis"],a:1,why:"QA fokus ke sistem & pencegahan. QC fokus ke pemeriksaan produk/pekerjaan."},{q:'Di ITP, "Hold point" artinya\u2026',o:["Boleh lanjut kapan saja","Cukup cek dokumen","Pekerjaan WAJIB berhenti sampai inspeksi dilakukan & di-release","Klien diundang, tapi kalau tidak datang boleh lanjut"],a:2,why:"Opsi terakhir itu definisi witness point. Hold = stop sampai release."},{q:"Mengecek sertifikat kualifikasi welder (WPQ) dilakukan pada tahap\u2026",o:["Before welding","During welding","After welding","Tidak perlu"],a:0,why:"Welder yang tidak terkualifikasi tidak boleh mulai ngelas, jadi dicek sebelum pengelasan."},{q:"Mengukur interpass temperature dilakukan pada tahap\u2026",o:["Before welding","During welding","After welding","Saat painting"],a:1,why:"Interpass diukur di antara lapisan las, berarti selama proses pengelasan."},{q:"Tegangan & arus tetap, tapi travel speed DIPERLAMBAT. Heat input jadi\u2026",o:["Turun","Tetap","Naik","Nol"],a:2,why:"HI = (V \xD7 I \xD7 60)/(1000 \xD7 v). v di penyebut, jadi v makin kecil \u2192 HI makin besar."},{q:"Menurut ISO 17637, iluminasi minimum permukaan untuk inspeksi visual adalah\u2026",o:["50 lx","150 lx","350 lx","2000 lx"],a:2,why:"Minimum 350 lx, disarankan 500 lx."},{q:"Pada proyek AWS D1.1, elektroda E7018 tergeletak di udara terbuka 6 jam. Yang benar\u2026",o:["Langsung pakai, kan masih bagus","Tidak boleh dipakai langsung: batas paparan E70XX 4 jam, harus dikeringkan ulang (redry) sesuai ketentuan","Dicelup air dulu","Boleh asal arus dinaikkan"],a:1,why:"Elektroda low hydrogen yang lewat batas paparan menyerap uap air \u2192 risiko retak hidrogen."},{q:"ISO 5817 membagi tingkat mutu (quality level) las menjadi\u2026",o:["1, 2, 3","A, B, C, D, E","B, C, D","Gold, Silver, Bronze"],a:2,why:"B = paling ketat, C = menengah, D = paling longgar. Detailnya di Misi 3."},{q:"Supervisor minta kamu tanda tangan laporan visual yang belum kamu periksa karena kejar target. Kamu\u2026",o:["Tanda tangan, demi tim","Tolak dengan sopan, periksa dulu, laporkan sesuai fakta & bantu cari solusi cepat","Abaikan chat-nya","Minta teman yang tanda tangan"],a:1,why:"Integritas + komunikasi: tegas di aturan, ramah di cara."}];function Io(s,e=gA,t={}){if(!s)return;let n={key:"quiz-pass",badge:"trainee",title:"Inspector Trainee",mission:"Misi 1 selesai \xB7 Welding Inspector Trainee",...t},i=it(".quiz-card",s),r=0,a=0;function o(){if(r>=e.length)return l();let c=e[r];i.innerHTML=`<div class="quiz-top"><span>Soal ${r+1} / ${e.length}</span><span>Skor: ${a*10}</span></div>
      <div class="quiz-bar"><i style="width:${r/e.length*100}%"></i></div>
      <div class="quiz-q">${c.q}</div>
      <div class="quiz-opts">${c.o.map((u,f)=>`<button type="button" data-k="${f}"><b>${"ABCD"[f]}</b><span>${u}</span></button>`).join("")}</div>
      <div class="quiz-why"></div>`,Ts(".quiz-opts button",i).forEach(u=>u.onclick=()=>{let f=+u.dataset.k;Ts(".quiz-opts button",i).forEach(g=>{g.disabled=!0});let d=f===c.a;u.classList.add(d?"right":"wrong"),d||it(`.quiz-opts button[data-k="${c.a}"]`,i).classList.add("right"),d&&a++;let h=it(".quiz-why",i);h.className=`quiz-why show callout ${d?"ok":"red"}`,h.innerHTML=`<span class="ico">${d?"\u2705":"\u{1F4CC}"}</span><p><b class="tag">${d?"Benar":"Belum tepat"}</b>${c.why}</p>`;let p=document.createElement("button");p.className="btn small",p.type="button",p.style.marginTop="14px",p.textContent=r+1<e.length?"Soal berikutnya \u2192":"Lihat hasil \u{1F3C1}",p.onclick=()=>{r++,o()},i.appendChild(p),p.focus({preventScroll:!0})})}function l(){let c=a*10,u=c>=80;i.innerHTML=`<div class="quiz-result">
      <div class="big grad">${c}</div><p class="muted">Skor kamu (${a}/${e.length} benar)</p>
      <p>${u?`Kamu dapat gelar <b>${n.title}</b>! \u{1F389}`:"Belum 80. Baca lagi bagian yang salah, lalu coba lagi. Kamu pasti bisa \u{1F4AA}"}</p>
      ${u?`<div class="cert"><div class="medal">\u{1F3C5}</div><p class="muted" style="margin:6px 0">${n.mission}</p>
        <input type="text" placeholder="Ketik nama kamu" aria-label="Nama untuk sertifikat" maxlength="40">
        <p class="muted" style="font-size:.8rem;margin-top:10px">Program Microcredential \xB7 Paket 3 Inspeksi Visual \xB7 Screenshot & pamerin \u{1F60E}</p></div>`:""}
      <div class="btn-row" style="justify-content:center"><button class="btn ghost small" type="button">Ulangi kuis \u21BB</button></div></div>`,it(".btn.ghost",i).onclick=()=>{r=0,a=0,o()},u&&(ht(n.key,100,"lulus kuis"),jt(n.badge))}o()}var Do={edition:"",crack:null,undercut:null,porosity:null,convexity:null,overlap:null,arcstrike:null,spatter:null,undersize:null,reinforcement:null},Js={"aws-s":{short:"AWS statis",name:"AWS D1.1 \xB7 nontubular beban statis",color:"#49c6f2"},"aws-c":{short:"AWS siklik",name:"AWS D1.1 \xB7 nontubular beban siklik",color:"#7fb0ff"},"iso-B":{short:"ISO B",name:"ISO 5817 \xB7 level B (ketat)",color:"#ff7a1a"},"iso-C":{short:"ISO C",name:"ISO 5817 \xB7 level C (menengah)",color:"#ffa24d"},"iso-D":{short:"ISO D",name:"ISO 5817 \xB7 level D (longgar)",color:"#ffc58a"},bki:{short:"BKI",name:"BKI Rules (diisi instruktur)",color:"#3ddc97"}},Lc={crack:"Crack (retak)",undercut:"Undercut",porosity:"Porosity permukaan",convexity:"Convexity berlebih (fillet)",overlap:"Overlap",arcstrike:"Arc strike",spatter:"Spatter",undersize:"Fillet kurang ukuran (undersize)",reinforcement:"Reinforcement berlebih (groove/butt)"},$i=s=>`${String(+(+s).toFixed(2)).replace(".",",")} mm`,ws="AWS D1.1:2020 Tabel 8.1",Wm="AWS D1.1:2020 ketentuan profil las (7.23)",ki=s=>`ISO 5817:2014 Tabel 1 \xB7 ref. ISO 6520-1 no. ${s}`;function _A(s){return s<=8?2:s<25?3:5}function xA(s){return s<=5?2:s<8?2.5:3}var Lo=(s,e,t,n)=>({B:e,C:t,D:n})[s];function Yi(s,e,t={}){var r,a,o,l,c,u,f,d,h;if(s==="bki")return yA(e,t);let n=s.startsWith("aws"),i=s.slice(-1);switch(e){case"crack":return n?{ok:!1,limit:"Tidak diizinkan, berapa pun ukurannya",ref:ws}:{ok:!1,limit:"Tidak diizinkan (semua level)",ref:ki("100")};case"undercut":{if(s==="aws-s"){if(t.t>=25)return{ok:t.h<=2,limit:"\u2264 2 mm (material \u2265 25 mm)",ref:ws};if(t.h<=1)return{ok:!0,limit:"\u2264 1 mm (material < 25 mm)",ref:ws};let m=(a=(r=t.acc)!=null?r:t.len)!=null?a:0;return t.h<=2&&m<=50?{ok:!0,limit:"\u2264 2 mm boleh, asal akumulasi \u2264 50 mm per 300 mm",ref:ws,note:"Masuk pengecualian akumulasi."}:{ok:!1,limit:"\u2264 1 mm (pengecualian: \u2264 2 mm untuk akumulasi \u2264 50 mm per 300 mm)",ref:ws}}if(s==="aws-c")return t.transverse?{ok:t.h<=.25,limit:"\u2264 0,25 mm (anggota utama, las tegak lurus tegangan tarik)",ref:ws}:{ok:t.h<=1,limit:"\u2264 1 mm (kasus lain)",ref:ws};let p=Lo(i,Math.min(.05*t.t,.5),Math.min(.1*t.t,.5),Math.min(.2*t.t,1)),g=Lo(i,"h \u2264 0,05\xB7t, maks 0,5 mm","h \u2264 0,1\xB7t, maks 0,5 mm","h \u2264 0,2\xB7t, maks 1 mm");return{ok:t.h<=p+1e-9,limit:`${g} \u2192 ${$i(p)}`,ref:ki("5011/5012"),note:"ISO juga mensyaratkan transisi yang halus."}}case"porosity":{if(s==="aws-s")return{ok:((o=t.sum25)!=null?o:0)<=10&&((c=(l=t.sum300)!=null?l:t.sum25)!=null?c:0)<=20,limit:"Jumlah diameter pori (\u2265 1 mm) \u2264 10 mm per 25 mm dan \u2264 20 mm per 300 mm (fillet)",ref:ws};if(s==="aws-c")return{ok:((u=t.count100)!=null?u:0)<=1&&t.d<=2.5,limit:"Maks 1 pori per 100 mm, diameter \u2264 2,5 mm (fillet)",ref:ws};if(i==="B")return{ok:!1,limit:"Pori permukaan tidak diizinkan",ref:ki("2017")};let p=i==="C"?Math.min(.2*t.a,2):Math.min(.3*t.a,3);return{ok:t.d<=p+1e-9,limit:`d \u2264 ${i==="C"?"0,2":"0,3"}\xB7a, maks ${i==="C"?2:3} mm \u2192 ${$i(p)}`,ref:ki("2017")}}case"convexity":{if(n){let m=_A(t.b);return{ok:t.h<=m,limit:`Lebar muka W = ${$i(t.b)} \u2192 convexity \u2264 ${$i(m)}`,ref:Wm}}let p=Lo(i,Math.min(1+.1*t.b,3),Math.min(1+.15*t.b,4),Math.min(1+.25*t.b,5)),g=Lo(i,"h \u2264 1 + 0,1\xB7b, maks 3","h \u2264 1 + 0,15\xB7b, maks 4","h \u2264 1 + 0,25\xB7b, maks 5");return{ok:t.h<=p+1e-9,limit:`${g} \u2192 ${$i(p)}`,ref:ki("503")}}case"overlap":{if(n)return{ok:!1,limit:"Overlap termasuk profil yang tidak dapat diterima",ref:Wm};if(i!=="D")return{ok:!1,limit:"Tidak diizinkan",ref:ki("506")};let p=.2*t.b;return{ok:t.h<=p+1e-9,limit:`h \u2264 0,2\xB7b \u2192 ${$i(p)}`,ref:ki("506")}}case"arcstrike":return n?{ok:!1,limit:"Harus dihindari; bila ada retak/cacat akibat arc strike \u2192 gerinda halus lalu periksa",ref:"AWS D1.1:2020 ketentuan arc strikes (Clause 7)",note:'Tidak "dibiarkan begitu saja": perlu tindakan.'}:i==="D"?{ok:!0,limit:"Diizinkan jika sifat base metal tidak terpengaruh",ref:ki("601"),note:"Bersyarat. Kalau ragu, tanya engineer."}:{ok:!1,limit:"Tidak diizinkan",ref:ki("601")};case"spatter":return{ok:!t.spec,limit:t.spec?`Spesifikasi proyek: ${t.spec}`:"Tergantung aplikasi & spesifikasi (mis. sebelum coating)",ref:n?"Spesifikasi proyek":ki("602"),note:"Code tidak memberi angka; spesifikasi proyek yang menentukan."};case"undersize":{if(n){let m=xA(t.L);return{ok:t.L-((f=t.actual)!=null?f:t.L)<=m&&((d=t.pctLen)!=null?d:0)<=10,limit:`Ukuran ${$i(t.L)} \u2192 boleh kurang \u2264 ${$i(m)}, maksimal 10% panjang las`,ref:ws}}if(i==="B")return{ok:!1,limit:"Throat kurang tidak diizinkan",ref:ki("5213")};let p=(h=t.ah)!=null?h:0,g=i==="C"?Math.min(.3+.1*t.a,1):Math.min(.3+.1*t.a,2);return{ok:p<=g+1e-9&&!!t.short,limit:`Hanya cacat pendek: h \u2264 0,3 + 0,1\xB7a, maks ${i==="C"?1:2} mm \u2192 ${$i(g)}`,ref:ki("5213")}}case"reinforcement":{if(n)return{ok:t.h<=3,limit:"Reinforcement \u2264 3 mm",ref:Wm};let p=Lo(i,Math.min(1+.1*t.b,5),Math.min(1+.15*t.b,7),Math.min(1+.25*t.b,10)),g=Lo(i,"h \u2264 1 + 0,1\xB7b, maks 5","h \u2264 1 + 0,15\xB7b, maks 7","h \u2264 1 + 0,25\xB7b, maks 10");return{ok:t.h<=p+1e-9,limit:`${g} \u2192 ${$i(p)}`,ref:ki("502")}}default:return{ok:null,limit:"\u2014",ref:""}}}function yA(s,e){var i,r;let t=Do[s],n=Do.edition?` (${Do.edition})`:"";return t?s==="crack"?{ok:!1,limit:"Tidak diizinkan",ref:t.ref||"BKI Rules"}:t.allowed===!1?{ok:!1,limit:"Tidak diizinkan",ref:t.ref||"BKI Rules"}:typeof t.max=="number"?{ok:((i=e.h)!=null?i:0)<=t.max,limit:`\u2264 ${$i(t.max)}`,ref:t.ref||"BKI Rules"}:typeof t.maxDia=="number"?{ok:((r=e.d)!=null?r:0)<=t.maxDia,limit:`diameter \u2264 ${$i(t.maxDia)}`,ref:t.ref||"BKI Rules"}:{ok:null,limit:"Lihat BKI Rules",ref:t.ref||"BKI Rules"}:{ok:null,limit:"Belum diisi: cek BKI Rules edisi yang berlaku",ref:`BKI Rules${n}`,note:"Instruktur dapat mengisi angka ini di src/js/rules.js (BKI_RULES)."}}var kr={info:"Benda uji FW-07 \xB7 T-joint fillet \xB7 base plate 12 mm, web 10 mm \xB7 fillet z = 10 mm (a \u2248 7 mm, lebar muka b \u2248 14 mm) \xB7 panjang 260 mm",ctx:"Untuk AWS siklik: anggota utama, las tegak lurus tegangan tarik. Spesifikasi proyek: spatter wajib dibersihkan sebelum painting.",findings:{overlap:{defect:"overlap",loc:"15\u201345 mm dari ujung kiri, toe bawah",meas:"h = 1,5 mm, panjang 30 mm",p:{h:1.5,b:14}},undercut:{defect:"undercut",loc:"55\u201385 mm, toe atas (web 10 mm)",meas:"kedalaman 0,8 mm, panjang 30 mm",p:{h:.8,t:10,len:30,acc:30,transverse:!0}},crack:{defect:"crack",loc:"100\u2013125 mm, muka las",meas:"retak memanjang \xB125 mm",p:{}},porosity:{defect:"porosity",loc:"140\u2013165 mm, muka las",meas:"6 pori dalam 25 mm; \xD8 terbesar 1,8 mm; \u03A3 \xD8 (\u2265 1 mm) = 6,9 mm",p:{d:1.8,sum25:6.9,sum300:6.9,count100:6,a:7}},convex:{defect:"convexity",loc:"178\u2013228 mm",meas:"convexity 4,0 mm, lebar muka 14 mm",p:{h:4,b:14}},spatter:{defect:"spatter",loc:"base plate & web, 135\u2013195 mm",meas:"\xB160 butir",p:{spec:"spatter wajib dibersihkan sebelum painting"}},arcstrike:{defect:"arcstrike",loc:"30 mm dari ujung kiri, base plate",meas:"bintik \xD8 \xB14 mm",p:{}}}};var vA=[["Crack","Tidak diterima, berapa pun ukuran & lokasinya.","Sama."],["Fusi","Harus fusi sempurna antar-lapis & dengan base metal.","Sama."],["Crater","Crater harus terisi sampai ukuran las yang ditentukan (kecuali ujung las fillet intermittent di luar panjang efektifnya).","Sama."],["Profil las","Harus memenuhi ketentuan profil las (lihat tab Profil).","Sama."],["Waktu inspeksi","Boleh segera setelah las dingin. Untuk baja ASTM A514, A517, A709 Grade HPS 100W: penilaian \u2265 48 jam setelah selesai.","Sama."],["Fillet undersize","Boleh kurang dari ukuran nominal L tanpa perbaikan: L \u2264 5 mm \u2192 \u2264 2 mm; L = 6 mm \u2192 \u2264 2,5 mm; L \u2265 8 mm \u2192 \u2264 3 mm. Maksimal 10% panjang las.","Sama (+ ketentuan khusus di ujung girder)."],["Undercut","Material < 25 mm: \u2264 1 mm, kecuali \u2264 2 mm boleh untuk akumulasi \u2264 50 mm dalam setiap 300 mm. Material \u2265 25 mm: \u2264 2 mm.","Anggota utama, las tegak lurus tegangan tarik: \u2264 0,25 mm. Kasus lain: \u2264 1 mm."],["Porositas (fillet)","Jumlah diameter piping porosity \u2265 1 mm: \u2264 10 mm per 25 mm las dan \u2264 20 mm per 300 mm.","Maks 1 pori per 100 mm, diameter \u2264 2,5 mm."],["Porositas (groove)","CJP butt tegak lurus tegangan tarik: tidak boleh ada porositas terlihat. Groove lain: sama dengan fillet.","CJP butt tegak lurus tegangan tarik: tidak boleh. Groove lain: maks 1 per 100 mm, \xD8 \u2264 2,5 mm."]],bA=[["Convexity fillet (lebar muka W \u2264 8 mm)","\u2264 2 mm"],["Convexity fillet (8 mm < W < 25 mm)","\u2264 3 mm"],["Convexity fillet (W \u2265 25 mm)","\u2264 5 mm"],["Reinforcement las groove (butt)","\u2264 3 mm"],["Overlap, throat kurang, leg kurang, fusi tidak sempurna, undercut berlebih","Profil tidak dapat diterima"]],SA=[["Crack","100","Tidak boleh","Tidak boleh","Tidak boleh"],["Pori permukaan (\xD8 d)","2017","Tidak boleh","d \u2264 0,2\xB7a (atau s), maks 2 mm","d \u2264 0,3\xB7a (atau s), maks 3 mm"],["Undercut (h)","5011/5012","h \u2264 0,05\xB7t, maks 0,5 mm","h \u2264 0,1\xB7t, maks 0,5 mm","h \u2264 0,2\xB7t, maks 1 mm"],["Excess weld metal / butt (h)","502","h \u2264 1 + 0,1\xB7b, maks 5 mm","h \u2264 1 + 0,15\xB7b, maks 7 mm","h \u2264 1 + 0,25\xB7b, maks 10 mm"],["Convexity berlebih / fillet (h)","503","h \u2264 1 + 0,1\xB7b, maks 3 mm","h \u2264 1 + 0,15\xB7b, maks 4 mm","h \u2264 1 + 0,25\xB7b, maks 5 mm"],["Overlap (h)","506","Tidak boleh","Tidak boleh","h \u2264 0,2\xB7b"],["Throat fillet kurang (h)","5213","Tidak boleh","Cacat pendek: h \u2264 0,3 + 0,1\xB7a, maks 1 mm","Cacat pendek: h \u2264 0,3 + 0,1\xB7a, maks 2 mm"],["Stray arc / arc strike","601","Tidak boleh","Tidak boleh","Boleh jika sifat base metal tidak terpengaruh"],["Spatter","602","Tergantung aplikasi (material, proteksi korosi)","\u2014","\u2014"]];function MA(){let s=Object.keys(Lc).map(e=>{let t=Do[e],n='<span class="muted">belum diisi</span>';return t&&(n=t.allowed===!1?"Tidak boleh":t.max!=null?`\u2264 ${t.max} mm`:t.maxDia!=null?`\xD8 \u2264 ${t.maxDia} mm`:"lihat rules"),`<tr><td>${Lc[e]}</td><td>${n}</td><td class="muted">${(t==null?void 0:t.ref)||""}</td></tr>`}).join("");return`<p>Rules BKI mengatur pengelasan kapal yang dikelaskan BKI: persetujuan galangan, material &amp; consumable, WPS/WPQR, kualifikasi welder, serta pemeriksaan yang disaksikan <b>surveyor</b>. Kriteria penerimaan mengikuti rules, atau standar yang diakui dan disetujui kelas.</p>
    <p class="muted">Edisi: ${Do.edition||"<i>belum diisi instruktur</i>"}</p>
    <table class="bs-table"><thead><tr><th>Cacat</th><th>Batas</th><th>Rujukan</th></tr></thead><tbody>${s}</tbody></table>
    <div class="callout"><span class="ico">\u270D\uFE0F</span><p><b class="tag arc">Untuk instruktur</b>Isi angka dari BKI Rules edisi yang dipakai di <code>src/js/rules.js</code> (objek <code>BKI_RULES</code>), lalu build ulang. Sampai diisi, semua latihan menampilkan "cek rules BKI".</p></div>`}function ky(){let s=document.getElementById("bukusaku");if(!s)return;let e={aws:`<p class="bs-src">Ringkasan dari <b>AWS D1.1/D1.1M:2020 Tabel 8.1</b> (kriteria inspeksi visual). Di edisi 2015 tabel ini bernomor 6.1. Bukan teks asli.</p>
      <div class="table-scroll"><table class="bs-table"><thead><tr><th>Kategori</th><th>Nontubular, beban statis</th><th>Nontubular, beban siklik</th></tr></thead><tbody>
      ${vA.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table></div>`,prof:`<p class="bs-src">Ringkasan ketentuan <b>profil las AWS D1.1:2020 (7.23)</b>.</p>
      <div class="table-scroll"><table class="bs-table"><thead><tr><th>Item</th><th>Batas</th></tr></thead><tbody>
      ${bA.map(r=>`<tr><td>${r[0]}</td><td><b>${r[1]}</b></td></tr>`).join("")}</tbody></table></div>
      <p class="muted" style="font-size:.85rem">W = lebar muka las (weld face width). 1/16 in \u2248 2 mm, 1/8 in \u2248 3 mm, 3/16 in \u2248 5 mm: AWS D1.1M memakai angka metrik yang dibulatkan.</p>`,iso:`<p class="bs-src">Ringkasan <b>ISO 5817:2014 Tabel 1</b> untuk t &gt; 3 mm (cacat permukaan). t = tebal, a = throat fillet, b = lebar muka las, s = tebal nominal butt, h = tinggi/kedalaman.</p>
      <div class="table-scroll"><table class="bs-table"><thead><tr><th>Cacat</th><th>No.</th><th>B (ketat)</th><th>C</th><th>D (longgar)</th></tr></thead><tbody>
      ${SA.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join("")}</tbody></table></div>`,bki:MA()},t=s.querySelector(".bs-body"),n=s.querySelectorAll(".bs-tab"),i=r=>{n.forEach(a=>a.setAttribute("aria-selected",a.dataset.k===r)),t.innerHTML=e[r]};n.forEach(r=>r.addEventListener("click",()=>i(r.dataset.k))),i("aws"),document.querySelectorAll("[data-bukusaku]").forEach(r=>r.addEventListener("click",()=>{r.dataset.bukusaku&&i(r.dataset.bukusaku),s.classList.add("open"),ht("bukusaku-open",5,"buka Buku Saku")})),s.addEventListener("click",r=>{(r.target===s||r.target.closest("[data-close]"))&&s.classList.remove("open")}),document.addEventListener("keydown",r=>{r.key==="Escape"&&s.classList.remove("open")})}var Wn=(s,e=document)=>e.querySelector(s),da=(s,e=document)=>[...e.querySelectorAll(s)],TA=s=>{let e=[...s];for(let t=e.length-1;t>0;t--){let n=Math.random()*(t+1)|0;[e[t],e[n]]=[e[n],e[t]]}return e},Iy=[["The welder <b>shall</b> be qualified for the process and position used.","wajib"],["Any crack <b>shall</b> be unacceptable, regardless of size.","wajib"],["Inspection records <b>shall</b> be retained by the contractor.","wajib"],["Electrodes exposed beyond the permitted time <b>shall</b> be redried before use.","wajib"],["Arc strikes outside the weld area <b>should</b> be avoided.","saran"],["Visual inspection <b>should</b> be performed under adequate lighting.","saran"],["Welds <b>should</b> be cleaned before inspection.","saran"],["Steel backing <b>may</b> be used if shown on the drawing.","boleh"],["The Engineer <b>may</b> approve an alternative procedure.","boleh"]];function wA(s){if(!s)return;let e=Wn(".sort-pool",s),t=da(".sort-zone",s),n=null,i=0,r=0;TA(Iy).forEach(([l,c])=>{let u=document.createElement("button");u.type="button",u.className="sort-item",u.innerHTML=l,u.dataset.ph=c,u.draggable=!0,e.appendChild(u)});let a=l=>t.forEach(c=>c.classList.toggle("armed",l));e.addEventListener("click",l=>{let c=l.target.closest(".sort-item");!c||c.classList.contains("right")||(n&&n.classList.remove("picked"),n=n===c?null:c,n==null||n.classList.add("picked"),a(!!n))}),e.addEventListener("dragstart",l=>{let c=l.target.closest(".sort-item");c&&(n=c,l.dataTransfer.setData("text/plain","x"),a(!0))});let o=l=>{if(!n)return;let c=n;n=null,a(!1),c.classList.remove("picked"),c.dataset.ph===l.dataset.ph?(c.classList.add("right"),c.draggable=!1,l.appendChild(c),i++,Wn(".cnt",l).textContent=da(".sort-item",l).length,i===Iy.length&&(ht("shall-done",r?20:35,"shall/should/may"),jt("hierarki"),$n(r?`Selesai! Salah ${r}x`:"Perfect \u{1F525}"))):(r++,c.classList.add("wrong"),setTimeout(()=>c.classList.remove("wrong"),450),$n("Lihat kata kuncinya: <b>shall</b> = wajib, <b>should</b> = saran, <b>may</b> = boleh"))};t.forEach(l=>{l.addEventListener("click",()=>o(l)),l.addEventListener("dragover",c=>{c.preventDefault(),l.classList.add("hover")}),l.addEventListener("dragleave",()=>l.classList.remove("hover")),l.addEventListener("drop",c=>{c.preventDefault(),l.classList.remove("hover"),o(l)})})}var Xm={gedung:["\u{1F3E2}","Gedung & struktur baja","AWS D1.1","Structural Welding Code \u2014 Steel. Dipakai untuk struktur baja karbon & paduan rendah."],jembatan:["\u{1F309}","Jembatan baja (spesifikasi AS)","AWS D1.5",'Bridge Welding Code, "saudara" D1.1 khusus jembatan jalan raya.'],bejana:["\u{1F9EF}","Bejana tekan (pressure vessel)","ASME Section VIII + Section IX","Section VIII untuk desain & fabrikasi bejana tekan, Section IX untuk kualifikasi WPS & welder."],pipa:["\u{1F3ED}","Pipa proses (kilang, pabrik kimia)","ASME B31.3","Process Piping. Kriteria penerimaan tergantung kategori fluida."],pipeline:["\u26FD","Pipeline (jalur pipa transmisi)","API 1104","Welding of Pipelines and Related Facilities."],tangki:["\u{1F6E2}\uFE0F","Tangki timbun","API 650","Tangki baja dilas untuk penyimpanan minyak."],kapal:["\u{1F6A2}","Kapal","Rules badan klasifikasi (BKI, ABS, DNV, dll.)","Kapal yang diklaskan harus memenuhi rules kelasnya, dengan surveyor yang menyaksikan."],offshore:["\u{1F30A}","Struktur offshore","Sesuai kontrak: AWS D1.1, rules klas, standar ISO/API","Proyek offshore sering memakai gabungan code. Spesifikasi proyek yang menentukan."],iso:["\u{1F1EA}\u{1F1FA}","Proyek berbasis ISO/EN","ISO 5817, ISO 9606-1, ISO 15614-1","5817 = level kualitas cacat, 9606-1 = kualifikasi welder, 15614-1 = kualifikasi prosedur (WPQR)."]};function EA(s){if(!s)return;let e=Wn(".prod-grid",s),t=Wn(".prod-out",s),n=new Set;e.innerHTML=Object.entries(Xm).map(([i,r])=>`<button type="button" class="prod" data-k="${i}"><span class="pe">${r[0]}</span>${r[1]}</button>`).join(""),e.addEventListener("click",i=>{let r=i.target.closest(".prod");if(!r)return;da(".prod",e).forEach(o=>o.classList.toggle("active",o===r));let a=Xm[r.dataset.k];n.add(r.dataset.k),r.classList.add("seen"),t.innerHTML=`<div class="card glow"><span class="emoji">${a[0]}</span><h4>${a[1]}</h4><p class="code-big">${a[2]}</p><p class="muted">${a[3]}</p></div>`,pt.from(t.firstElementChild,{y:14,opacity:0,duration:.3}),n.size===Object.keys(Xm).length&&ht("prod-all",15,"peta code")})}var qm={title:["Nomor, judul & edisi",'Contoh: "AWS D1.1/D1.1M:2020". Angka setelah titik dua = tahun edisi. Edisi beda \u2192 nomor clause/tabel bisa beda! Selalu pakai edisi yang disebut kontrak.'],foreword:["Foreword / Preface",'Pengantar: siapa penyusunnya, apa yang berubah dari edisi sebelumnya. Bagian "summary of changes" penting buat inspektur yang pindah edisi.'],scope:["1 \xB7 Scope (ruang lingkup)","Menjelaskan code ini berlaku untuk apa dan TIDAK untuk apa. Baca ini dulu supaya tidak salah pakai code."],normref:["2 \xB7 Normative references",'Daftar dokumen lain yang ikut wajib dipakai karena dirujuk di dalam teks. Mereka jadi "bagian" dari code.'],terms:["3 \xB7 Terms and definitions",'Arti resmi istilah. Kalau ada debat arti kata ("undercut", "Engineer", "shall"), jawabannya di sini.'],clause:["Clause / persyaratan","Isi utama berupa persyaratan bernomor (mis. 8.9.1). Perhatikan kata shall / should / may. Rujuk nomor clause di laporanmu."],table:["Tabel & gambar","Kriteria angka (seperti batas undercut) biasanya ada di tabel. Baca judul tabel, kolom (mis. beban statis vs siklik), dan catatan kakinya!"],annexn:["Annex normatif","Lampiran yang WAJIB, sama kuatnya dengan isi utama."],annexi:["Annex informatif","Lampiran berisi info tambahan/panduan. TIDAK wajib, kecuali kontrak menyatakan lain."],comm:["Commentary",'Penjelasan "kenapa" di balik aturan (AWS D1.1 punya Commentary). Membantu memahami, tapi bukan persyaratan.']};function AA(s){if(!s)return;let e=Wn(".anat-info",s),t=new Set;da("[data-anat]",s).forEach(n=>{n.tabIndex=0;let i=()=>{let r=n.dataset.anat,a=qm[r];da("[data-anat]",s).forEach(o=>o.classList.toggle("active",o===n)),n.classList.add("seen"),t.add(r),e.innerHTML=`<div class="card glow"><h4>${a[0]}</h4><p>${a[1]}</p><p class="muted" style="font-size:.85rem">Dibuka ${t.size}/${Object.keys(qm).length}</p></div>`,t.size===Object.keys(qm).length&&(ht("anat-all",20,"anatomi code"),jt("anatomi"))};n.addEventListener("click",i),n.addEventListener("keydown",r=>{(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),i())})})}var No=[{q:"AWS D1.1, beban statis: ada retak sepanjang 1 mm. Hasilnya?",o:["Diterima, karena < 3 mm","Tidak diterima, berapa pun ukurannya","Diterima jika di crater","Tergantung tebal plat"],a:1,tab:"aws"},{q:"AWS D1.1, beban statis, material 20 mm. Batas umum kedalaman undercut?",o:["0,25 mm","0,5 mm","1 mm (pengecualian \u2264 2 mm untuk akumulasi \u2264 50 mm per 300 mm)","2 mm untuk semua panjang"],a:2,tab:"aws"},{q:"AWS D1.1, beban siklik, anggota utama, las tegak lurus tegangan tarik. Batas undercut?",o:["0,25 mm","1 mm","2 mm","Tidak diatur"],a:0,tab:"aws"},{q:"AWS D1.1: fillet dengan lebar muka W = 10 mm. Convexity maksimum?",o:["2 mm","3 mm","5 mm","1 mm"],a:1,tab:"prof"},{q:"AWS D1.1: fillet nominal 6 mm. Boleh kurang ukuran berapa tanpa perbaikan?",o:["\u2264 1 mm, di mana saja","\u2264 2,5 mm, maksimal 10% panjang las","\u2264 3 mm, maksimal 25% panjang las","Tidak boleh kurang sama sekali"],a:1,tab:"aws"},{q:"AWS D1.1: penilaian visual las pada baja ASTM A514 dilakukan\u2026",o:["Segera setelah selesai","\u2265 24 jam setelah selesai","\u2265 48 jam setelah selesai","Setelah painting"],a:2,tab:"aws"},{q:"ISO 5817 level B, material t = 6 mm. Batas undercut?",o:["0,3 mm","0,5 mm","0,6 mm","1 mm"],a:0,tab:"iso"},{q:"ISO 5817: overlap (506) pada level C?",o:["h \u2264 0,2\xB7b","h \u2264 1 mm","Tidak diizinkan","Bebas"],a:2,tab:"iso"},{q:"ISO 5817: stray arc / arc strike (601) pada level D?",o:["Tidak diizinkan","Diizinkan jika sifat base metal tidak terpengaruh","Maks 2 buah per meter","Diizinkan tanpa syarat"],a:1,tab:"iso"},{q:"ISO 5817: pori permukaan (2017) pada level B?",o:["d \u2264 0,2\xB7a","d \u2264 0,3\xB7a","Tidak diizinkan","d \u2264 3 mm"],a:2,tab:"iso"}];function CA(s){if(!s)return;let e=Wn(".quiz-card",s),t=Wn(".hunt-timer",s),n=720,i=0,r=0,a=n,o=null;function l(d){return`${String(d/60|0).padStart(2,"0")}:${String(d%60).padStart(2,"0")}`}function c(){i=0,r=0,a=n,t.textContent=l(a),t.classList.remove("low"),clearInterval(o),o=setInterval(()=>{a--,t.textContent=l(Math.max(0,a)),a<=60&&t.classList.add("low"),a<=0&&(clearInterval(o),f(!0))},1e3),u()}function u(){if(i>=No.length)return clearInterval(o),f(!1);let d=No[i];e.innerHTML=`<div class="quiz-top"><span>Misi ${i+1} / ${No.length}</span><span>Benar: ${r}</span></div>
      <div class="quiz-bar"><i style="width:${i/No.length*100}%"></i></div>
      <div class="quiz-q">${d.q}</div>
      <button type="button" class="icon-btn" data-bukusaku="${d.tab}" style="margin-bottom:14px">\u{1F4D8} Buka Buku Saku \xB7 ${{aws:"AWS",prof:"Profil",iso:"ISO 5817"}[d.tab]}</button>
      <div class="quiz-opts">${d.o.map((h,p)=>`<button type="button" data-k="${p}"><b>${"ABCD"[p]}</b><span>${h}</span></button>`).join("")}</div>`,Wn("[data-bukusaku]",e).onclick=()=>{var h;(h=document.querySelector(`#bukusaku .bs-tab[data-k="${d.tab}"]`))==null||h.click(),document.getElementById("bukusaku").classList.add("open")},da(".quiz-opts button",e).forEach(h=>h.onclick=()=>{da(".quiz-opts button",e).forEach(g=>{g.disabled=!0});let p=+h.dataset.k===d.a;h.classList.add(p?"right":"wrong"),p||Wn(`.quiz-opts button[data-k="${d.a}"]`,e).classList.add("right"),p&&r++,setTimeout(()=>{i++,u()},900)})}function f(d){let h=Math.round(r/No.length*100),p=n-Math.max(0,a);e.innerHTML=`<div class="quiz-result"><div class="big grad">${h}</div>
      <p class="muted">${r}/${No.length} benar \xB7 waktu ${l(p)}${d?" \xB7 \u23F0 waktu habis":""}</p>
      <p>${h>=80?"Navigasi code kamu udah lancar! \u{1F9ED}":"Latih lagi: biasakan baca judul tabel & kolomnya dulu."}</p>
      <div class="btn-row" style="justify-content:center"><button class="btn small" type="button">Main lagi \u21BB</button></div></div>`,Wn(".btn",e).onclick=c,h>=80&&(ht("hunt-pass",50,"Code Scavenger Hunt"),jt("navigator"))}e.innerHTML=`<div class="quiz-result"><div style="font-size:3rem">\u{1F9ED}</div><p class="quiz-q">10 misi, 12 menit.</p>
    <p class="muted">Jawaban semuanya ada di Buku Saku. Tujuannya melatih <b>mencari</b>, bukan menghafal.</p>
    <div class="btn-row" style="justify-content:center"><button class="btn" type="button">Mulai \u23F1</button></div></div>`,Wn(".btn",e).onclick=c}var RA=[{q:'Dalam code, kata "shall" berarti\u2026',o:["Disarankan","Wajib","Boleh","Contoh"],a:1,why:"shall = wajib, should = disarankan, may = boleh."},{q:"Sebuah standard (mis. ISO 5817) menjadi WAJIB di proyek ketika\u2026",o:["Diterbitkan ISO","Dirujuk oleh kontrak, spesifikasi, code, atau regulasi","Instruktur bilang begitu","Selalu wajib otomatis"],a:1,why:"Standard bersifat sukarela sampai dirujuk oleh dokumen yang mengikat."},{q:'Annex "informative" pada sebuah standar adalah\u2026',o:["Wajib dipenuhi","Informasi tambahan, tidak wajib","Daftar isi","Bagian yang sudah dihapus"],a:1,why:"Annex normatif = wajib. Annex informatif = panduan/informasi."},{q:"AWS D1.1 terutama dipakai untuk\u2026",o:["Bejana tekan","Pipeline","Struktur baja","Tangki"],a:2,why:"Structural Welding Code \u2014 Steel."},{q:"ISO 6520-1 berisi\u2026",o:["Klasifikasi & penomoran cacat las","Batas penerimaan cacat","Kualifikasi welder","Prosedur NDT"],a:0,why:'ISO 6520-1 = "kamus" cacat bernomor. Batasnya ada di ISO 5817.'},{q:"Untuk pipeline transmisi minyak/gas, code yang umum dipakai adalah\u2026",o:["API 1104","AWS D1.1","ISO 5817","API 650"],a:0,why:"API 1104: Welding of Pipelines and Related Facilities."},{q:"Kamu pegang AWS D1.1 edisi 2015, kontrak menyebut D1.1:2020. Yang dipakai\u2026",o:["Edisi 2015, kan sama saja","Edisi 2020 sesuai kontrak","Bebas pilih","Edisi terbaru yang ada di internet"],a:1,why:"Edisi beda bisa beda isi & nomor tabel. Pakai yang disebut kontrak."},{q:"Gambar menulis fillet 8 mm, tapi WPS-nya untuk fillet 6 mm. Inspektur sebaiknya\u2026",o:["Pilih yang lebih kecil","Pilih yang lebih besar","Ajukan Technical Query (TQ) ke engineer/klien","Diamkan saja"],a:2,why:"Konflik dokumen tidak diputuskan sendiri: minta klarifikasi resmi."},{q:"ISO 5817 level mana yang paling ketat?",o:["D","C","B","A"],a:2,why:"B paling ketat, D paling longgar."},{q:"Pada pembangunan kapal kelas BKI, pihak yang menyaksikan & menyetujui tahap penting adalah\u2026",o:["Surveyor BKI","Pemasok elektroda","Bagian keuangan","Welder senior"],a:0,why:"Surveyor kelas memeriksa sesuai rules BKI."}];function Ly(){wA(Wn("#shall")),EA(Wn("#produk")),AA(Wn("#anatomi")),CA(Wn("#hunt")),Io(Wn("#quiz2"),RA,{key:"quiz2-pass",badge:"reader",title:"Code Reader",mission:"Misi 2 selesai \xB7 Code Reader"})}var Fe=(s,e=document)=>e.querySelector(s),Zi=(s,e=document)=>[...e.querySelectorAll(s)],Uo=s=>String(+(+s).toFixed(2)).replace(".",","),Bd=s=>s===!0?["ACCEPT","ok"]:s===!1?["REJECT","bad"]:["CEK RULES","na"];function PA(s){if(!s)return;let e=Fe(".poll-out",s);Zi("[data-poll]",s).forEach(t=>t.addEventListener("click",()=>{let n={h:.8,t:10,len:30,acc:30},i=["aws-s","aws-c","iso-B","iso-C","iso-D"].map(r=>{let a=Yi(r,"undercut",r==="aws-c"?{...n,transverse:!0}:n),[o,l]=Bd(a.ok);return`<div class="mini-v ${l}"><b>${Js[r].short}</b><span>${o}</span><small>${a.limit}</small></div>`}).join("");e.innerHTML=`<div class="callout fun"><span class="ico">\u{1F92F}</span><p><b class="tag">Jawabannya: TERGANTUNG!</b>Kamu pilih <b>${t.dataset.poll}</b>. Padahal undercut 0,8 mm di plat 10 mm hasilnya beda-beda tergantung code &amp; level yang berlaku:</p></div><div class="mini-grid">${i}</div>`,pt.from(Zi(".mini-v",e),{y:20,opacity:0,stagger:.12,duration:.4}),ht("poll",5,"")}))}var Dc=[{D:.6,acc:120,ctx:"AWS D1.1 statis \xB7 web 10 mm \xB7 undercut sepanjang 120 mm"},{D:1.4,acc:80,ctx:"AWS D1.1 statis \xB7 web 10 mm \xB7 akumulasi undercut 80 mm dalam 300 mm"},{D:1.6,acc:40,ctx:"AWS D1.1 statis \xB7 web 10 mm \xB7 akumulasi undercut 40 mm dalam 300 mm"}];function kA(s){if(!s)return;let e=40,t=150,n=205,i=Fe("svg",s),r=Fe("input",s),a=Fe(".sim-read",s),o=Fe(".sim-ctx",s),l=Fe(".sim-fb",s),c=Fe(".sim-dec",s),u=Fe("#uc-pointer",i),f=Fe("#uc-groove",i),d=Fe("#uc-tip",i),h=0,p=0,g=!1,m=0;function _(){let b=Dc[h];p=b.D,g=!1,f.setAttribute("d",`M${n-30} ${t} Q ${n} ${t+p*e*2} ${n+30} ${t} Z`),o.innerHTML=`<b>Ronde ${h+1}/${Dc.length}</b> \xB7 ${b.ctx}`,r.value=0,r.disabled=!1,y(),l.innerHTML="Geser slider untuk menurunkan jarum gauge sampai menyentuh dasar undercut.",c.hidden=!0}function y(){let b=Math.min(+r.value,p),v=t+b*e;u.setAttribute("y2",v),d.setAttribute("cy",v),a.textContent=`${Uo(b)} mm`;let M=+r.value>=p-.001;d.setAttribute("fill",M?"#3ddc97":"#ff7a1a"),M&&!g&&(g=!0,l.innerHTML=`\u2705 Jarum mentok di dasar: kedalaman undercut <b>${Uo(p)} mm</b>. Sekarang putuskan menurut AWS D1.1 statis:`,c.hidden=!1)}r.addEventListener("input",y),Zi("button",c).forEach(b=>b.addEventListener("click",()=>{let v=Dc[h],M=Yi("aws-s","undercut",{h:p,t:10,acc:v.acc}),x=b.dataset.v==="acc"===M.ok;if(x&&m++,l.innerHTML=`${x?"\u2705 Betul!":"\u274C Kurang tepat."} Hasil: <b>${M.ok?"ACCEPT":"REJECT"}</b>. Batas: ${M.limit}. ${M.note||""} <span class="muted">(${M.ref})</span>`,c.hidden=!0,r.disabled=!0,h<Dc.length-1){let S=document.createElement("button");S.className="btn small",S.type="button",S.textContent="Ronde berikutnya \u2192",S.style.marginTop="10px",S.onclick=()=>{h++,_()},l.appendChild(document.createElement("br")),l.appendChild(S)}else l.innerHTML+=`<br><b>Selesai: ${m}/${Dc.length} benar.</b>`,ht("sim-uc",20,"simulasi undercut"),s.dataset.done="1",Dy()})),_()}var Oo=[{L:10,act:8,pct:5,ctx:"Gambar: fillet 10 mm. Bagian yang diukur panjangnya 15 mm dari 300 mm (5%)."},{L:6,act:3,pct:4,ctx:"Gambar: fillet 6 mm. Bagian yang diukur panjangnya 12 mm dari 300 mm (4%)."}];function IA(s){if(!s)return;let e=12,t=140,n=190,i=Fe("#fg-weld",s),r=Fe("#fg-gauge",s),a=Fe(".sim-ctx",s),o=Fe(".sim-fb",s),l=Fe(".sim-dec",s),c=Fe(".leaf-row",s),u=0,f=!1,d=0;function h(){let p=Oo[u];f=!1,i.setAttribute("d",`M${t} ${n} L${t+p.act*e} ${n} Q ${t+p.act*e*.55} ${n-p.act*e*.55} ${t} ${n-p.act*e} Z`),r.setAttribute("d",""),a.innerHTML=`<b>Ronde ${u+1}/${Oo.length}</b> \xB7 ${p.ctx}`,o.textContent="Pilih daun gauge (leaf) yang pas dengan kaki las.",l.hidden=!0,c.innerHTML=[3,4,5,6,8,10,12].map(g=>`<button type="button" class="toggle" data-s="${g}">${g} mm</button>`).join("")}c.addEventListener("click",p=>{let g=p.target.closest("[data-s]");if(!g||f)return;let m=+g.dataset.s,_=Oo[u];Zi("[data-s]",c).forEach(y=>y.setAttribute("aria-pressed",y===g)),r.setAttribute("d",`M${t} ${n} L${t+m*e} ${n} L${t} ${n-m*e} Z`),m===_.act?(f=!0,o.innerHTML=`\u2705 Pas! Gauge menyentuh kedua toe. Ukuran aktual <b>${_.act} mm</b>, kurang <b>${_.L-_.act} mm</b> dari gambar (${_.L} mm). Diterima menurut AWS D1.1?`,l.hidden=!1):m>_.act?o.innerHTML="\u2194\uFE0F Gauge kebesaran: ada celah antara gauge dan toe las. Coba yang lebih kecil.":o.innerHTML="\u2194\uFE0F Gauge kekecilan: las lebih besar dari gauge. Coba yang lebih besar."}),Zi("button",l).forEach(p=>p.addEventListener("click",()=>{let g=Oo[u],m=Yi("aws-s","undersize",{L:g.L,actual:g.act,pctLen:g.pct}),_=p.dataset.v==="acc"===m.ok;if(_&&d++,o.innerHTML=`${_?"\u2705 Betul!":"\u274C Kurang tepat."} Hasil: <b>${m.ok?"ACCEPT":"REJECT"}</b>. ${m.limit}. <span class="muted">(${m.ref})</span>`,l.hidden=!0,u<Oo.length-1){let y=document.createElement("button");y.className="btn small",y.type="button",y.textContent="Ronde berikutnya \u2192",y.style.marginTop="10px",y.onclick=()=>{u++,h()},o.appendChild(document.createElement("br")),o.appendChild(y)}else o.innerHTML+=`<br><b>Selesai: ${d}/${Oo.length} benar.</b>`,ht("sim-fg",20,"simulasi fillet gauge"),s.dataset.done="1",Dy()})),h()}function Dy(){Zi('.sim[data-done="1"]').length>=2&&jt("ukur")}function LA(s){if(!s)return;let e=i=>Fe(`[name="${i}"]`,s),t=Fe(".chk-out",s);function n(){let i=Fe('[name="load"]:checked',s).value;Fe(".only-c",s).hidden=i!=="c",Fe(".only-s",s).hidden=i!=="s",Zi("output",s).forEach(l=>{let c=e(l.dataset.for);l.textContent=`${Uo(c.value)} mm`});let r=Yi(i==="s"?"aws-s":"aws-c","undercut",{t:+e("t").value,h:+e("h").value,acc:+e("acc").value,transverse:e("tr").checked}),[a,o]=Bd(r.ok);t.innerHTML=`<div class="verdict-big ${o}">${a}</div><p><b>Batas:</b> ${r.limit}</p>${r.note?`<p class="muted">${r.note}</p>`:""}<p class="muted" style="font-size:.85rem">${r.ref}</p>`,ht("chk-aws",10,"pemeriksa undercut AWS")}s.addEventListener("input",n),n()}var $m={undercut:{name:"Undercut",p1:["t","Tebal material t",3.5,40,.5,10],p2:["h","Kedalaman terukur h",0,2,.05,.8]},convexity:{name:"Convexity berlebih (fillet)",p1:["b","Lebar muka las b",4,30,1,14],p2:["h","Convexity terukur h",0,6,.1,3]},porosity:{name:"Pori permukaan",p1:["a","Throat fillet a",3,15,.5,7],p2:["d","Diameter pori terbesar d",.2,4,.1,1.5]},overlap:{name:"Overlap",p1:["b","Lebar muka las b",4,30,1,14],p2:["h","Tinggi overlap h",0,5,.1,1.5]},reinforcement:{name:"Reinforcement berlebih (butt)",p1:["b","Lebar muka las b",4,40,1,16],p2:["h","Tinggi reinforcement h",0,8,.1,3]}};function DA(s){if(!s)return;let e=Fe("select",s),t=Fe(".iso-params",s),n=Fe(".iso-out",s);e.innerHTML=Object.entries($m).map(([a,o])=>`<option value="${a}">${o.name}</option>`).join("");function i(){let a=$m[e.value];t.innerHTML=[a.p1,a.p2].map(([o,l,c,u,f,d])=>`<div class="slider-row"><label>${l} <output>${Uo(d)} mm</output></label><input type="range" name="${o}" min="${c}" max="${u}" step="${f}" value="${d}"></div>`).join(""),r()}function r(){let a=$m[e.value],o={};Zi("input",t).forEach(c=>{o[c.name]=+c.value,c.previousElementSibling.querySelector("output").textContent=`${Uo(c.value)} mm`});let l=o[a.p2[0]];n.innerHTML=["B","C","D"].map(c=>{let u=Yi(`iso-${c}`,e.value,o),[f,d]=Bd(u.ok);return`<div class="iso-row ${d}"><span class="lvl-tag">${c}</span><div><b>${f}</b><small>${u.limit}</small></div></div>`}).join("")+`<p class="muted" style="font-size:.85rem;margin-top:8px">Nilai terukur: ${Uo(l)} mm \xB7 ${Yi("iso-B",e.value,o).ref}</p>`}e.addEventListener("change",()=>{i(),ht("iso-calc",10,"kalkulator ISO 5817")}),t.addEventListener("input",r),i()}var Ym=[{t:"Undercut 0,8 mm \xB7 web 10 mm \xB7 panjang 30 mm \xB7 las tegak lurus tegangan tarik (anggota utama)",d:"undercut",p:{h:.8,t:10,len:30,acc:30,transverse:!0}},{t:"Undercut 1,5 mm \xB7 plat 20 mm \xB7 akumulasi 40 mm per 300 mm \xB7 las memanjang",d:"undercut",p:{h:1.5,t:20,acc:40,transverse:!1}},{t:"Pori permukaan \xD8 1,8 mm \xB7 6 pori dalam 25 mm (\u03A3 6,9 mm) \xB7 fillet a = 7 mm",d:"porosity",p:{d:1.8,sum25:6.9,sum300:6.9,count100:6,a:7}},{t:"Convexity 4 mm \xB7 fillet lebar muka 14 mm",d:"convexity",p:{h:4,b:14}},{t:"Overlap 1,5 mm \xB7 fillet lebar muka 14 mm",d:"overlap",p:{h:1.5,b:14}},{t:"Crack memanjang 3 mm di muka las",d:"crack",p:{}}];function NA(s){if(!s)return;let e=Fe(".nasib-chips",s),t=Fe(".nasib-grid",s),n=["aws-s","aws-c","iso-B","iso-C","iso-D","bki"],i=new Set;e.innerHTML=Ym.map((a,o)=>`<button type="button" class="toggle" data-i="${o}">${Lc[a.d].split(" (")[0]} #${o+1}</button>`).join("");function r(a){let o=Ym[a];i.add(a),Zi("[data-i]",e).forEach(l=>l.setAttribute("aria-pressed",+l.dataset.i===a)),Fe(".nasib-case",s).innerHTML=`<b>Kasus:</b> ${o.t}`,t.innerHTML=n.map(l=>{let c=Yi(l,o.d,o.p),[u,f]=Bd(c.ok);return`<div class="nasib-card ${f}" style="--c:${Js[l].color}"><span class="nc-code">${Js[l].short}</span><span class="stamp-v">${u}</span><small>${c.limit}</small></div>`}).join(""),pt.from(Zi(".nasib-card",t),{rotateY:90,opacity:0,duration:.5,stagger:.1,ease:"back.out(1.6)"}),i.size===Ym.length&&ht("nasib-all",20,"Satu cacat, beda nasib")}e.addEventListener("click",a=>{let o=a.target.closest("[data-i]");o&&r(+o.dataset.i)}),r(0)}var Ki={},ls="aws-s",Ny=[];function OA(){let s=Fe("#lab3-stage");if(!s)return;let e=Fe("#lab3-info"),t=Fe("#lab3-list"),n=Fe("#lab3-score"),i=Fe("#lab3-code");i.innerHTML=Object.entries(Js).map(([c,u])=>`<option value="${c}">${u.name}</option>`).join("");let r=null;function a(){let c=0,u=0;if(t.innerHTML=qi.map((f,d)=>{let h=Ki[f.id],p='<span class="lock">\u{1F50D}</span>';return h&&(u++,h.correct&&c++,p=`<span class="dchip ${h.choice?"ok":"bad"}">${h.choice?"ACC":"REJ"}</span>`),`<button type="button" class="defect-btn ${h?"found":""} ${r===f.id?"active":""}" data-id="${f.id}"><span class="num">${d+1}</span><span><b>${f.name}</b><br><small>${kr.findings[f.id].loc}</small></span>${p}</button>`}).join(""),n.textContent=`${u}/7 diputuskan`,u===7&&ls!=="bki"){let f=c===7;Fe("#lab3-result").innerHTML=`<div class="callout ${f?"ok":"red"}"><span class="ico">${f?"\u2696\uFE0F":"\u{1F4CC}"}</span><p><b class="tag">${c}/7 keputusan benar</b>${f?"Semua tepat! ":"Cek lagi yang salah (klik item di daftar). "}Kesimpulan untuk FW-07: <b>REJECT</b>. Satu crack saja sudah cukup membuat sambungan ditolak dan wajib repair.</p></div>`,f&&(ht(`lab3-${ls}`,40,`inspeksi FW-07 (${Js[ls].short})`),jt("hakim"))}else Fe("#lab3-result").innerHTML="";Ny.forEach(f=>f())}function o(c){r=c;let u=kr.findings[c],f=qi.find(p=>p.id===c),d=Ki[c],h=`<h4>${f.name}</h4><span class="iso">${f.iso}</span><dl><dt>Lokasi</dt><dd>${u.loc}</dd><dt>Hasil ukur</dt><dd><b>${u.meas}</b></dd></dl>`;if(d){let p=Yi(ls,u.defect,u.p);h+=`<div class="callout ${d.correct?"ok":"red"}" style="margin:12px 0 0"><span class="ico">${d.correct?"\u2705":"\u274C"}</span><p><b class="tag">${p.ok===null?"Cek rules BKI":p.ok?"Seharusnya ACCEPT":"Seharusnya REJECT"}</b>${p.limit}<br><span class="muted">${p.ref}</span>${p.note?`<br><span class="muted">${p.note}</span>`:""}</p></div>`}h+='<div class="dec-btns"><button type="button" class="btn small ok-btn" data-v="1">\u2713 Accept</button><button type="button" class="btn small bad-btn" data-v="0">\u2717 Reject</button></div>',e.innerHTML=h,Zi(".dec-btns button",e).forEach(p=>p.onclick=()=>{let g=Yi(ls,u.defect,u.p),m=p.dataset.v==="1";Ki[c]={choice:m,correct:g.ok===null?null:m===g.ok},Ki[c].correct&&ht(`lab3d-${ls}-${c}`,5,""),o(c),a()})}let l=Ud(s,{onSelect(c){l.markFound(c.id),o(c.id),a()}});t.addEventListener("click",c=>{let u=c.target.closest(".defect-btn");u&&l.select(u.dataset.id,!1)}),i.addEventListener("change",()=>{ls=i.value,Object.keys(Ki).forEach(c=>delete Ki[c]),ls==="bki"&&$n("BKI: angka batas diisi instruktur dari rules edisi yang berlaku."),r&&o(r),a()}),Zi("[data-lab3]",document).forEach(c=>c.addEventListener("click",()=>{if(c.dataset.lab3==="reset")return l.reset();let u=c.getAttribute("aria-pressed")!=="true";c.setAttribute("aria-pressed",u),c.dataset.lab3==="markers"&&l.showAll(u)})),a()}function ji(s,e,t,n){let i=Yi(e,t,n);return{q:`<span class="sw-code">${Js[e].name}</span>${s}`,a:i.ok,why:`${i.limit}. ${i.note||""} <span class="muted">(${i.ref})</span>`}}var UA=[ji("Plat 16 mm. Undercut 0,8 mm sepanjang 100 mm.","aws-s","undercut",{t:16,h:.8,acc:100}),ji("Plat 16 mm. Undercut 1,5 mm, akumulasi 40 mm dalam 300 mm.","aws-s","undercut",{t:16,h:1.5,acc:40}),ji("Plat 16 mm. Undercut 1,5 mm, akumulasi 80 mm dalam 300 mm.","aws-s","undercut",{t:16,h:1.5,acc:80}),ji("Anggota utama, las tegak lurus tegangan tarik. Undercut 0,5 mm.","aws-c","undercut",{t:16,h:.5,transverse:!0}),ji("Retak 2 mm di crater (ujung las).","aws-s","crack",{}),ji("Fillet lebar muka 12 mm, convexity 2,5 mm.","aws-s","convexity",{b:12,h:2.5}),ji("Fillet nominal 8 mm, terukur 6 mm sepanjang 5% panjang las.","aws-s","undersize",{L:8,actual:6,pctLen:5}),ji("Groove butt, reinforcement 4 mm.","aws-s","reinforcement",{h:4}),ji("Plat 10 mm. Undercut 0,8 mm.","iso-C","undercut",{t:10,h:.8}),ji("Plat 10 mm. Undercut 0,8 mm.","iso-D","undercut",{t:10,h:.8}),ji("Fillet a = 5 mm. Satu pori permukaan \xD8 1,2 mm.","iso-D","porosity",{a:5,d:1.2}),ji("Fillet lebar muka 10 mm. Overlap 0,5 mm.","iso-C","overlap",{b:10,h:.5})];function FA(s){if(!s)return;let e=Fe("tbody",s),t=Fe(".rep-fb",s),n=Fe('[name="code"]',s);function i(){n.value=Js[ls].name,e.innerHTML=qi.map((a,o)=>{let l=kr.findings[a.id],c=Ki[a.id],u=Yi(ls,l.defect,l.p);return`<tr><td>${o+1}</td><td>${a.name}</td><td>${l.loc}</td><td>${l.meas}</td><td>${u.limit}</td><td class="${c?c.choice?"ok":"bad":""}">${c?c.choice?"ACCEPT":"REJECT":'<span class="muted">belum</span>'}</td></tr>`}).join("")}Ny.push(i);let r=new Date;Fe('[name="tgl"]',s).value=`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`,i(),Fe("[data-rep-check]",s).onclick=()=>{let a=[];["no","tgl","insp","alat"].forEach(f=>{Fe(`[name="${f}"]`,s).value.trim()||a.push(`Kolom "${Fe(`[name="${f}"]`,s).dataset.label}" masih kosong.`)});let o=Object.keys(Ki).length;o<7&&a.push(`Baru ${o}/7 temuan yang diputuskan di Lab 3D. Selesaikan dulu.`);let l=Object.entries(Ki).filter(([,f])=>f.correct===!1).length;l&&a.push(`${l} keputusan temuan tidak sesuai kriteria ${Js[ls].short}. Cek lagi di Lab 3D.`);let c=Fe('[name="hasil"]',s).value,u=Object.values(Ki).some(f=>f.choice===!1);c?c==="ACCEPT"&&u&&a.push("Ada temuan REJECT, jadi hasil akhir sambungan tidak bisa ACCEPT."):a.push("Hasil akhir sambungan belum dipilih."),Fe('[name="tl"]',s).value.trim().length<15&&a.push("Tulis tindak lanjut yang jelas (mis. NCR/repair, metode, inspeksi ulang)."),t.innerHTML=a.length?`<div class="callout red"><span class="ico">\u{1F4DD}</span><p><b class="tag">Perlu dilengkapi</b>${a.map(f=>`\u2022 ${f}`).join("<br>")}</p></div>`:'<div class="callout ok"><span class="ico">\u{1F5C2}\uFE0F</span><p><b class="tag">Laporan rapi!</b>Lengkap, konsisten, dan sesuai kriteria. Siap ditandatangani.</p></div>',a.length||(ht("report",40,"laporan inspeksi"),jt("reporter"))},Fe("[data-rep-print]",s).onclick=()=>{try{window.print()}catch{$n("Cetak tidak tersedia di tampilan ini.")}},Fe("[data-rep-copy]",s).onclick=async()=>{let a=l=>Fe(`[name="${l}"]`,s).value,o=[`LAPORAN INSPEKSI VISUAL ${a("no")}`,`Tanggal: ${a("tgl")} \xB7 Joint: FW-07 \xB7 Acuan: ${a("code")}`,`Inspektur: ${a("insp")} \xB7 Alat: ${a("alat")}`,"",...qi.map((l,c)=>`${c+1}. ${l.name} | ${kr.findings[l.id].loc} | ${kr.findings[l.id].meas} | ${Ki[l.id]?Ki[l.id].choice?"ACCEPT":"REJECT":"-"}`),"",`HASIL: ${a("hasil")||"-"}`,`Tindak lanjut: ${a("tl")}`];try{await navigator.clipboard.writeText(o.join(`
`)),$n("Ringkasan laporan disalin \u{1F4CB}")}catch{$n("Gagal menyalin. Pilih teksnya manual ya.")}}}var BA=[{q:"Urutan alur kerja inspeksi yang benar adalah\u2026",o:["Decide \u2192 Measure \u2192 Report","Detect \u2192 Identify \u2192 Measure \u2192 Compare \u2192 Decide \u2192 Report","Measure \u2192 Detect \u2192 Decide","Report \u2192 Decide \u2192 Measure"],a:1,why:"Temukan, kenali, ukur, bandingkan dengan code, putuskan, lalu laporkan."},{q:"AWS D1.1: retak 0,5 mm di permukaan las. Keputusanmu\u2026",o:["Accept, terlalu kecil","Reject, crack tidak diterima berapa pun ukurannya","Accept jika beban statis","Tunggu 48 jam"],a:1,why:"Crack = reject di AWS D1.1 dan ISO 5817 semua level."},{q:"AWS D1.1 statis, plat 12 mm: undercut 1,2 mm dengan akumulasi 30 mm per 300 mm. Hasilnya\u2026",o:["Reject, karena > 1 mm","Accept, masuk pengecualian (\u2264 2 mm, akumulasi \u2264 50 mm per 300 mm)","Reject, karena plat < 25 mm","Tidak diatur"],a:1,why:"Baca kalimat pengecualiannya sampai habis!"},{q:"ISO 5817, plat t = 8 mm, level C. Batas undercut adalah\u2026",o:["0,8 mm","0,5 mm","0,4 mm","1,6 mm"],a:1,why:"0,1\xB7t = 0,8 mm, tapi maksimum 0,5 mm. Jadi 0,5 mm."},{q:"AWS D1.1: fillet dengan lebar muka 10 mm. Convexity maksimum\u2026",o:["2 mm","3 mm","5 mm","1 mm"],a:1,why:"8 mm < W < 25 mm \u2192 3 mm."},{q:"Alat paling tepat untuk mengukur kedalaman undercut adalah\u2026",o:["Meteran gulung","Bridge cam / undercut gauge","Tang ampere","Thermocrayon"],a:1,why:"Bridge cam gauge punya jarum pengukur kedalaman."},{q:"Siapa yang menentukan level ISO 5817 (B/C/D) yang berlaku?",o:["ISO 5817 sendiri","Inspektur bebas memilih","Desainer / standar aplikasi / spesifikasi proyek","Welder"],a:2,why:"ISO 5817 menyediakan level; pemilihannya oleh dokumen proyek."},{q:"Sambungan FW-07: semua cacat masuk batas KECUALI satu crack. Hasil sambungan\u2026",o:["ACCEPT, mayoritas OK","REJECT, crack wajib diperbaiki lalu diinspeksi ulang","ACCEPT bersyarat tanpa repair","Tergantung mood"],a:1,why:"Satu temuan reject sudah cukup membuat sambungan reject."},{q:"Undercut 0,8 mm di plat 10 mm: AWS statis ACCEPT, ISO level C REJECT. Kenapa beda?",o:["Salah satu code keliru","Tiap code/level punya batas berbeda sesuai tujuan & tingkat risiko","Alat ukurnya beda","ISO lebih tua"],a:1,why:"Makanya inspektur wajib tahu code & level apa yang berlaku."},{q:"Setelah cacat direpair, langkah inspektur berikutnya\u2026",o:["Langsung tanda tangan","Inspeksi ulang dengan metode yang sama (atau lebih) dan catat hasilnya","Abaikan","Minta welder tanda tangan"],a:1,why:"Repair harus diverifikasi dan terdokumentasi."}];function jm(){let s=Fe("#fw07-info");s&&(s.textContent=`${kr.info}. ${kr.ctx}`),PA(Fe("#poll")),kA(Fe("#sim-uc")),IA(Fe("#sim-fg")),LA(Fe("#aws-chk")),DA(Fe("#iso-calc")),NA(Fe("#nasib")),OA(),Fd(Fe("#swipe-ar"),UA,{yes:"ACCEPT \u2713",no:"REJECT \u2717",yesTxt:"ACCEPT.",noTxt:"REJECT.",key:"ar",badge:"ar",pass:10,hint:"\u2190 geser: reject \xB7 geser: accept \u2192"}),FA(Fe("#report")),Io(Fe("#quiz3"),BA,{key:"quiz3-pass",badge:"ready",title:"Acceptance Ready",mission:"Misi 3 selesai \xB7 siap asesmen acceptance criteria"})}var Xn=s=>document.querySelector(s),zA=()=>{try{jm()}catch(s){console.warn(s)}};function HA(){try{let s=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(s.getContext("webgl2")||s.getContext("webgl")))}catch{return!1}}function GA(){let s=Xn("#lab-stage");if(!s)return;let e=Xn("#defect-list"),t=Xn("#defect-info"),n=Xn("#found-count"),i=new Set;e.innerHTML=qi.map((a,o)=>`
    <button type="button" class="defect-btn" data-id="${a.id}">
      <span class="num">${o+1}</span>
      <span><b>${a.name}</b><br><small>${a.iso}</small></span>
      <span class="lock" aria-hidden="true">\u{1F50D}</span>
    </button>`).join("");let r=Ud(s,{onSelect(a,o){e.querySelectorAll(".defect-btn").forEach(c=>c.classList.toggle("active",c.dataset.id===a.id));let l=e.querySelector(`[data-id="${a.id}"]`);i.has(a.id)||(i.add(a.id),l.classList.add("found"),l.querySelector(".lock").textContent=o?"\u2705":"\u{1F440}",r.markFound(a.id),n.textContent=`${i.size}/${qi.length}`,o?ht(`lab-${a.id}`,15,`ketemu: ${a.name}`):$n("Dibuka dari daftar. Coba klik langsung di model buat dapat XP \u{1F609}"),i.size===qi.length&&jt("elang")),t.innerHTML=`<h4>${a.name}</h4><span class="iso">${a.iso} \xB7 EN: ${a.en}</span>
        <dl><dt>Apa itu?</dt><dd>${a.what}</dd><dt>Penyebab umum</dt><dd>${a.cause}</dd>
        <dt>Cara inspektur mengecek</dt><dd>${a.check}</dd><dt>Kenapa penting?</dt><dd>${a.why}</dd></dl>`},onMiss(){}});e.addEventListener("click",a=>{let o=a.target.closest(".defect-btn");o&&r.select(o.dataset.id,!1)}),document.querySelectorAll("[data-lab]").forEach(a=>a.addEventListener("click",()=>{let o=a.getAttribute("aria-pressed")!=="true",l=a.dataset.lab;if(l==="reset"){r.reset();return}a.setAttribute("aria-pressed",o),l==="anatomy"&&r.showAnatomy(o),l==="markers"&&r.showAll(o),l==="rotate"&&r.autoRotate(o)}))}function Oy(){document.documentElement.classList.remove("no-js"),Qm(),Y0(),K0(),Z0();let s=HA(),e=Xn("#hero-3d");e&&s&&by(e,{offset:!0}),s?GA():document.querySelectorAll(".needs-webgl").forEach(i=>{i.innerHTML='<p class="muted" style="padding:20px">Perangkat ini tidak mendukung WebGL, jadi model 3D tidak bisa ditampilkan.</p>'}),Sy(Xn("#story")),Fd(Xn("#swipe")),wy(Xn("#org")),Ey(Xn("#sorter")),Ay(Xn("#heat")),Cy(Xn("#itp")),Ry(Xn("#spot")),Vm(Xn("#match")),Py(Xn("#chat")),Io(Xn("#quiz")),ky();let t=document.body.dataset.page;t==="misi-2"&&(Ly(),Vm(Xn("#konflik"),{key:"tq",badge:"tq"})),t==="misi-3"&&s?jm():t==="misi-3"&&zA();let n=document.querySelectorAll(".phase-tab");n.forEach(i=>i.addEventListener("click",()=>{n.forEach(r=>r.setAttribute("aria-selected",r===i)),document.querySelectorAll(".phase-panel").forEach(r=>r.classList.toggle("active",r.id===i.getAttribute("aria-controls"))),ht(`tab-${i.dataset.phase}`,5,"")})),document.querySelectorAll(".flip").forEach(i=>{i.tabIndex=0;let r=()=>{i.classList.toggle("flipped"),ht(`flip-${i.dataset.k}`,3,"")};i.addEventListener("click",r),i.addEventListener("keydown",a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),r())})}),j0(),J0()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Oy):Oy();})();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
