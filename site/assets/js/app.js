(()=>{var lg="matalas-v1",ef={saksi:{ico:"\u{1F30A}",name:"Saksi Sejarah",desc:"Menyimak kasus Alexander L. Kielland sampai habis."},var:{ico:"\u{1F3A5}",name:"Wasit VAR",desc:'Benar \u2265 8 dari 10 di game "Tugas Inspektur atau Bukan?"'},peta:{ico:"\u{1F5FA}\uFE0F",name:"Paham Peta Proyek",desc:"Membuka semua peran di peta organisasi."},bda:{ico:"\u23F1\uFE0F",name:"BDA Master",desc:"Menyortir semua tugas Before\u2013During\u2013After."},heat:{ico:"\u{1F525}",name:"Heat Input Hacker",desc:"Mencoba kalkulator heat input sampai keluar dan masuk rentang WPS."},elang:{ico:"\u{1F985}",name:"Mata Elang",desc:"Menemukan ke-7 cacat di benda uji fillet FW-07."},elang2:{ico:"\u{1F52D}",name:"Mata Elang Butt",desc:"Menemukan ke-7 cacat di benda uji butt BW-02."},detektif:{ico:"\u{1F575}\uFE0F",name:"Detektif WPS",desc:"Menemukan semua ketidaksesuaian di catatan lapangan."},itp:{ico:"\u{1F6A6}",name:"Penjaga Hold Point",desc:"Menjalankan simulasi ITP sampai selesai."},code:{ico:"\u{1F4D8}",name:"Melek Code",desc:'Menjawab benar semua soal "Pakai code yang mana?"'},integritas:{ico:"\u{1F6E1}\uFE0F",name:"Integritas 100",desc:"Menyelesaikan simulasi chat dengan pilihan profesional."},trainee:{ico:"\u{1F3C5}",name:"Inspector Trainee",desc:"Skor kuis akhir Misi 1 \u2265 80."},hierarki:{ico:"\u{1F524}",name:"Melek Bahasa Code",desc:"Menyortir semua kalimat shall / should / may."},anatomi:{ico:"\u{1F4D6}",name:"Bedah Code",desc:"Membuka semua bagian anatomi dokumen code."},navigator:{ico:"\u{1F9ED}",name:"Code Navigator",desc:"Skor Code Scavenger Hunt \u2265 80."},tq:{ico:"\u2753",name:"Anti Asal Pilih",desc:"Menjawab benar semua kasus konflik dokumen."},reader:{ico:"\u{1F4D8}",name:"Code Reader",desc:"Skor kuis akhir Misi 2 \u2265 80."},ukur:{ico:"\u{1F4CF}",name:"Tangan Presisi",desc:"Menyelesaikan semua simulasi pengukuran."},hakim:{ico:"\u2696\uFE0F",name:"Hakim Las",desc:"Semua keputusan benar di inspeksi 3D FW-07."},ar:{ico:"\u{1F0CF}",name:"Accept/Reject Pro",desc:"Benar \u2265 11 dari 14 di swipe Accept/Reject."},reporter:{ico:"\u{1F5C2}\uFE0F",name:"Laporan Rapi",desc:"Laporan inspeksi lengkap & konsisten."},ready:{ico:"\u{1F3AF}",name:"Acceptance Ready",desc:"Skor kuis akhir Misi 3 \u2265 80."}},Bi=jx(),cg=new Set;function jx(){try{let s=JSON.parse(localStorage.getItem(lg));if(s&&typeof s.xp=="number")return{xp:s.xp,badges:s.badges||[],keys:s.keys||[]}}catch{}return{xp:0,badges:[],keys:[]}}function tf(){try{localStorage.setItem(lg,JSON.stringify(Bi))}catch{}cg.forEach(s=>s(Bi))}function Kx(s){cg.add(s),s(Bi)}function yt(s,e,t,n=!1){return Bi.keys.includes(s)?!1:(Bi.keys.push(s),Bi.xp+=e,tf(),n||Kn(`<span class="x">+${e} XP</span> ${t||""}`),!0)}function en(s){if(!ef[s]||Bi.badges.includes(s))return;Bi.badges.push(s),tf();let e=ef[s];Kn(`<span style="font-size:1.5rem">${e.ico}</span><span>Badge baru: <b>${e.name}</b></span>`,"badge",3800)}function Zx(){Bi={xp:0,badges:[],keys:[]},tf()}var cr;function Kn(s,e="",t=2400){cr||(cr=document.createElement("div"),cr.className="toast-stack",cr.setAttribute("aria-live","polite"),document.body.appendChild(cr));let n=document.createElement("div");for(n.className=`toast ${e}`,n.innerHTML=s,cr.appendChild(n);cr.children.length>3;)cr.firstElementChild.remove();n.animate([{opacity:0,transform:"translateY(16px)"},{opacity:1,transform:"none"}],{duration:250,easing:"ease-out"}),setTimeout(()=>{let i=n.animate([{opacity:1},{opacity:0,transform:"translateY(-10px)"}],{duration:300});i.onfinish=()=>n.remove()},t)}function ug(){let s=document.querySelector(".xp-pill"),e=document.querySelector("#badge-drawer");if(s){let i=s.querySelector(".xp-num"),r=Bi.xp;Kx(a=>{let o=r,l=a.xp;r=l;let c=performance.now(),u=f=>{let h=Math.min(1,(f-c)/600);i.textContent=Math.round(o+(l-o)*h),h<1&&requestAnimationFrame(u)};requestAnimationFrame(u);let d=s.querySelector(".b-count");d&&(d.textContent=a.badges.length)})}if(!e)return;let t=e.querySelector(".badge-grid"),n=()=>{t.innerHTML=Object.entries(ef).map(([i,r])=>`
      <div class="badge-item ${Bi.badges.includes(i)?"got":""}">
        <span class="b-ico">${r.ico}</span><b>${r.name}</b><span class="muted">${r.desc}</span>
      </div>`).join(""),e.querySelector(".d-xp").textContent=Bi.xp};s==null||s.addEventListener("click",()=>{n(),e.classList.add("open")}),e.addEventListener("click",i=>{(i.target===e||i.target.closest("[data-close]"))&&e.classList.remove("open");let r=i.target.closest("[data-reset]");r&&(r.dataset.armed?(Zx(),n(),r.textContent="reset",delete r.dataset.armed):(r.dataset.armed="1",r.textContent="yakin? klik lagi"))}),document.addEventListener("keydown",i=>{i.key==="Escape"&&e.classList.remove("open")})}function Is(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function xg(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var fi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Yo={duration:.5,overwrite:!1,delay:0},yf,Cn,Gt,Hi=1e8,It=1/Hi,uf=Math.PI*2,Jx=uf/4,Qx=0,vg=Math.sqrt,ev=Math.cos,tv=Math.sin,gn=function(e){return typeof e=="string"},tn=function(e){return typeof e=="function"},Ds=function(e){return typeof e=="number"},su=function(e){return typeof e=="undefined"},ps=function(e){return typeof e=="object"},di=function(e){return e!==!1},xf=function(){return typeof window!="undefined"},$c=function(e){return tn(e)||gn(e)},bg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Fn=Array.isArray,nv=/random\([^)]+\)/g,iv=/,\s*/g,hg=/(?:-?\.?\d|\.)+/gi,vf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Gr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,nf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,bf=/[+-]=-?[.\d]+/,sv=/[^,'"\[\]\s]+/gi,rv=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Yt,ds,hf,Sf,Ti={},Zc={},Sg,Mg=function(e){return(Zc=Sa(e,Ti))&&Bn},ru=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},jo=function(e,t){return!t&&console.warn(e)},wg=function(e,t){return e&&(Ti[e]=t)&&Zc&&(Zc[e]=t)||Ti},Ko=function(){return 0},av={suppressEvents:!0,isStart:!0,kill:!1},Yc={suppressEvents:!0,kill:!1},ov={suppressEvents:!0},Mf={},hr=[],df={},Tg,ui={},sf={},dg=30,jc=[],wf="",Tf=function(e){var t=e[0],n,i;if(ps(t)||tn(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=jc.length;i--&&!jc[i].targetTest(t););n=jc[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Rf(e[i],n)))||e.splice(i,1);return e},dr=function(e){return e._gsap||Tf(Gi(e))[0]._gsap},Ef=function(e,t,n){return(n=e[t])&&tn(n)?e[t]():su(n)&&e.getAttribute&&e.getAttribute(t)||n},Zn=function(e,t){return(e=e.split(",")).forEach(t)||e},nn=function(e){return Math.round(e*1e5)/1e5||0},$t=function(e){return Math.round(e*1e7)/1e7||0},Vr=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},lv=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Jc=function(){var e=hr.length,t=hr.slice(0),n,i;for(df={},hr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Af=function(e){return!!(e._initted||e._startAt||e.add)},Eg=function(e,t,n,i){hr.length&&!Cn&&Jc(),e.render(t,n,i||!!(Cn&&t<0&&Af(e))),hr.length&&!Cn&&Jc()},Ag=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(sv).length<2?t:gn(e)?e.trim():e},Cg=function(e){return e},Ei=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},cv=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Sa=function(e,t){for(var n in t)e[n]=t[n];return e},fg=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=ps(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},Qc=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Xo=function(e){var t=e.parent||Yt,n=e.keyframes?cv(Fn(e.keyframes)):Ei;if(di(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},uv=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},Rg=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=e[i],o;if(r)for(o=t[r];a&&a[r]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},au=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,a=t._next;r?r._next=a:e[n]===t&&(e[n]=a),a?a._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},fr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Br=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},hv=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},ff=function(e,t,n,i){return e._startAt&&(Cn?e._startAt.revert(Yc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},dv=function s(e){return!e||e._ts&&s(e.parent)},pg=function(e){return e._repeat?Ma(e._tTime,e=e.duration()+e._rDelay)*e:0},Ma=function(e,t){var n=Math.floor(e=$t(e/t));return e&&n===e?n-1:n},eu=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},ou=function(e){return e._end=$t(e._start+(e._tDur/Math.abs(e._ts||e._rts||It)||0))},lu=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=$t(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),ou(e),n._dirty||Br(n,e)),e},Pg=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=eu(e.rawTime(),t),(!t._dur||el(0,t.totalDuration(),n)-t._tTime>It)&&t.render(n,!0)),Br(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-It}},fs=function(e,t,n,i){return t.parent&&fr(t),t._start=$t((Ds(n)?n:!n&&tu(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Yt?zi(e,n,t):e._time)+t._delay),t._end=$t(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Rg(e,t,"_first","_last",e._sort?"_start":0),tu(t)||(e._recent=t),i||Pg(e,t),e._ts<0&&lu(e,e._tTime),e},kg=function(e,t){return(Ti.ScrollTrigger||ru("scrollTrigger",t))&&Ti.ScrollTrigger.create(t,e)},Ig=function(e,t,n,i,r){if(If(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!Cn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Tg!==hi.frame)return hr.push(e),e._lazy=[r,i],1},fv=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},tu=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},pv=function(e,t,n,i){var r=e.ratio,a=t<0||!t&&(!e._start&&fv(e)&&!(!e._initted&&tu(e))||(e._ts<0||e._dp._ts<0)&&!tu(e))?0:1,o=e._rDelay,l=0,c,u,d;if(o&&e._repeat&&(l=el(0,e._tDur,t),u=Ma(l,o),e._yoyo&&u&1&&(a=1-a),u!==Ma(e._tTime,o)&&(r=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==r||Cn||i||e._zTime===It||!t&&e._zTime){if(!e._initted&&Ig(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?It:0),n||(n=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&ff(e,t,n,!0),e._onUpdate&&!n&&wi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&wi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&fr(e,1),!n&&!Cn&&(wi(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},mv=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},wa=function(e,t,n,i){var r=e._repeat,a=$t(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=r?r<0?1e10:$t(a*(r+1)+e._rDelay*r):a,o>0&&!i&&lu(e,e._tTime=e._tDur*o),e.parent&&ou(e),n||Br(e.parent,e),e},mg=function(e){return e instanceof Un?Br(e):wa(e,e._dur)},gv={_start:0,endTime:Ko,totalDuration:Ko},zi=function s(e,t,n){var i=e.labels,r=e._recent||gv,a=e.duration()>=Hi?r.endTime(!1):e._dur,o,l,c;return gn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(Fn(n)?n[0]:n).totalDuration()),o>1?s(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},qo=function(e,t,n){var i=Ds(t[1]),r=(i?2:1)+(e<2?0:1),a=t[r],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=di(l.vars.inherit)&&l.parent;a.immediateRender=di(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[r-1]}return new rn(t[0],a,t[r+1])},pr=function(e,t){return e||e===0?t(e):t},el=function(e,t,n){return n<e?e:n>t?t:n},Rn=function(e,t){return!gn(e)||!(t=rv.exec(e))?"":t[1]},_v=function(e,t,n){return pr(n,function(i){return el(e,t,i)})},pf=[].slice,Lg=function(e,t){return e&&ps(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&ps(e[0]))&&!e.nodeType&&e!==ds},yv=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return gn(i)&&!t||Lg(i,1)?(r=n).push.apply(r,Gi(i)):n.push(i)})||n},Gi=function(e,t,n){return Gt&&!t&&Gt.selector?Gt.selector(e):gn(e)&&!n&&(hf||!Ta())?pf.call((t||Sf).querySelectorAll(e),0):Fn(e)?yv(e,n):Lg(e)?pf.call(e,0):e?[e]:[]},mf=function(e){return e=Gi(e)[0]||jo("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Gi(t,n.querySelectorAll?n:n===e?jo("Invalid scope")||Sf.createElement("div"):e)}},Dg=function(e){return e.sort(function(){return .5-Math.random()})},Ng=function(e){if(tn(e))return e;var t=ps(e)?e:{each:e},n=zr(t.ease),i=t.from||0,r=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,d=i;return gn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],d=i[1]),function(f,h,p){var _=(p||t).length,m=a[_],g,x,b,v,M,w,y,S,P;if(!m){if(P=t.grid==="auto"?0:(t.grid||[1,Hi])[1],!P){for(y=-Hi;y<(y=p[P++].getBoundingClientRect().left)&&P<_;);P<_&&P--}for(m=a[_]=[],g=l?Math.min(P,_)*u-.5:i%P,x=P===Hi?0:l?_*d/P-.5:i/P|0,y=0,S=Hi,w=0;w<_;w++)b=w%P-g,v=x-(w/P|0),m[w]=M=c?Math.abs(c==="y"?v:b):vg(b*b+v*v),M>y&&(y=M),M<S&&(S=M);i==="random"&&Dg(m),m.max=y-S,m.min=S,m.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(P>_?_-1:c?c==="y"?_/P:P:Math.max(P,_/P))||0)*(i==="edges"?-1:1),m.b=_<0?r-_:r,m.u=Rn(t.amount||t.each)||0,n=n&&_<0?kv(n):n}return _=(m[f]-m.min)/m.max||0,$t(m.b+(n?n(_):_)*m.v)+m.u}},gf=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=$t(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Ds(n)?0:Rn(n))}},Og=function(e,t){var n=Fn(e),i,r;return!n&&ps(e)&&(i=n=e.radius||Hi,e.values?(e=Gi(e.values),(r=!Ds(e[0]))&&(i*=i)):e=gf(e.increment)),pr(t,n?tn(e)?function(a){return r=e(a),Math.abs(r-a)<=i?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=Hi,u=0,d=e.length,f,h;d--;)r?(f=e[d].x-o,h=e[d].y-l,f=f*f+h*h):f=Math.abs(e[d]-o),f<c&&(c=f,u=d);return u=!i||c<=i?e[u]:a,r||u===a||Ds(a)?u:u+Rn(a)}:gf(e))},Ug=function(e,t,n,i){return pr(Fn(e)?!t:n===!0?!!(n=0):!i,function(){return Fn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},xv=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,a){return a(r)},i)}},vv=function(e,t){return function(n){return e(parseFloat(n))+(t||Rn(n))}},bv=function(e,t,n){return Bg(e,t,0,1,n)},Fg=function(e,t,n){return pr(n,function(i){return e[~~t(i)]})},Sv=function s(e,t,n){var i=t-e;return Fn(e)?Fg(e,s(0,e.length),t):pr(n,function(r){return(i+(r-e)%i)%i+e})},Mv=function s(e,t,n){var i=t-e,r=i*2;return Fn(e)?Fg(e,s(0,e.length-1),t):pr(n,function(a){return a=(r+(a-e)%r)%r||0,e+(a>i?r-a:a)})},Ea=function(e){return e.replace(nv,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(iv);return Ug(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Bg=function(e,t,n,i,r){var a=t-e,o=i-n;return pr(r,function(l){return n+((l-e)/a*o||0)})},wv=function s(e,t,n,i){var r=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!r){var a=gn(e),o={},l,c,u,d,f;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(Fn(e)&&!Fn(t)){for(u=[],d=e.length,f=d-2,c=1;c<d;c++)u.push(s(e[c-1],e[c]));d--,r=function(p){p*=d;var _=Math.min(f,~~p);return u[_](p-_)},n=t}else i||(e=Sa(Fn(e)?[]:{},e));if(!u){for(l in t)Pf.call(o,e,l,"get",t[l]);r=function(p){return Nf(p,o)||(a?e.p:e)}}}return pr(n,r)},gg=function(e,t,n){var i=e.labels,r=Hi,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},wi=function(e,t,n){var i=e.vars,r=i[t],a=Gt,o=e._ctx,l,c,u;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&hr.length&&Jc(),o&&(Gt=o),u=l?r.apply(c,l):r.call(c),Gt=a,u},Vo=function(e){return fr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Cn),e.progress()<1&&wi(e,"onInterrupt"),e},ba,zg=[],Hg=function(e){if(e)if(e=!e.name&&e.default||e,xf()||e.headless){var t=e.name,n=tn(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:Ko,render:Nf,add:Pf,kill:Hv,modifier:zv,rawVars:0},a={targetTest:0,get:0,getSetter:cu,aliases:{},register:0};if(Ta(),e!==i){if(ui[t])return;Ei(i,Ei(Qc(e,r),a)),Sa(i.prototype,Sa(r,Qc(e,a))),ui[i.prop=t]=i,e.targetTest&&(jc.push(i),Mf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}wg(t,i),e.register&&e.register(Bn,i,Jn)}else zg.push(e)},Ot=255,Wo={aqua:[0,Ot,Ot],lime:[0,Ot,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ot],navy:[0,0,128],white:[Ot,Ot,Ot],olive:[128,128,0],yellow:[Ot,Ot,0],orange:[Ot,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ot,0,0],pink:[Ot,192,203],cyan:[0,Ot,Ot],transparent:[Ot,Ot,Ot,0]},rf=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Ot+.5|0},Gg=function(e,t,n){var i=e?Ds(e)?[e>>16,e>>8&Ot,e&Ot]:0:Wo.black,r,a,o,l,c,u,d,f,h,p;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Wo[e])i=Wo[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+r+r+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Ot,i&Ot,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Ot,e&Ot]}else if(e.substr(0,3)==="hsl"){if(i=p=e.match(hg),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,r=u*2-a,i.length>3&&(i[3]*=1),i[0]=rf(l+1/3,r,a),i[1]=rf(l,r,a),i[2]=rf(l-1/3,r,a);else if(~e.indexOf("="))return i=e.match(vf),n&&i.length<4&&(i[3]=1),i}else i=e.match(hg)||Wo.transparent;i=i.map(Number)}return t&&!p&&(r=i[0]/Ot,a=i[1]/Ot,o=i[2]/Ot,d=Math.max(r,a,o),f=Math.min(r,a,o),u=(d+f)/2,d===f?l=c=0:(h=d-f,c=u>.5?h/(2-d-f):h/(d+f),l=d===r?(a-o)/h+(a<o?6:0):d===a?(o-r)/h+2:(r-a)/h+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Vg=function(e){var t=[],n=[],i=-1;return e.split(Ls).forEach(function(r){var a=r.match(Gr)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},_g=function(e,t,n){var i="",r=(e+i).match(Ls),a=t?"hsla(":"rgba(",o=0,l,c,u,d;if(!r)return e;if(r=r.map(function(f){return(f=Gg(f,t,1))&&a+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=Vg(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Ls,"1").split(Gr),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(Ls),d=c.length-1;o<d;o++)i+=c[o]+r[o];return i+c[d]},Ls=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Wo)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),Tv=/hsl[a]?\(/,Cf=function(e){var t=e.join(" "),n;if(Ls.lastIndex=0,Ls.test(t))return n=Tv.test(t),e[1]=_g(e[1],n),e[0]=_g(e[0],n,Vg(e[1])),!0},Zo,hi=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,a=r,o=[],l,c,u,d,f,h,p=function _(m){var g=s()-i,x=m===!0,b,v,M,w;if((g>e||g<0)&&(n+=g-t),i+=g,M=i-n,b=M-a,(b>0||x)&&(w=++d.frame,f=M-d.time*1e3,d.time=M=M/1e3,a+=b+(b>=r?0:r-b),v=1),x||(l=c(_)),v)for(h=0;h<o.length;h++)o[h](M,f,w,m)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){Sg&&(!hf&&xf()&&(ds=hf=window,Sf=ds.document||{},Ti.gsap=Bn,(ds.gsapVersions||(ds.gsapVersions=[])).push(Bn.version),Mg(Zc||ds.GreenSockGlobals||!ds.gsap&&ds||{}),zg.forEach(Hg)),u=typeof requestAnimationFrame!="undefined"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,a-d.time*1e3+1|0)},Zo=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Zo=0,c=Ko},lagSmoothing:function(m,g){e=m||1/0,t=Math.min(g||33,e)},fps:function(m){r=1e3/(m||240),a=d.time*1e3+r},add:function(m,g,x){var b=g?function(v,M,w,y){m(v,M,w,y),d.remove(b)}:m;return d.remove(m),o[x?"unshift":"push"](b),Ta(),b},remove:function(m,g){~(g=o.indexOf(m))&&o.splice(g,1)&&h>=g&&h--},_listeners:o},d})(),Ta=function(){return!Zo&&hi.wake()},bt={},Ev=/^[\d.\-M][\d.\-,\s]/,Av=/["']/g,Cv=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(Av,"").trim():+c,i=l.substr(o+1).trim();return t},Rv=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},Pv=function(e){var t=(e+"").split("("),n=bt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[Cv(t[1])]:Rv(e).split(",").map(Ag)):bt._CE&&Ev.test(e)?bt._CE("",e):n},kv=function(e){return function(t){return 1-e(1-t)}},zr=function(e,t){return e&&(tn(e)?e:bt[e]||Pv(e))||t},Wr=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},a;return Zn(e,function(o){bt[o]=Ti[o]=r,bt[a=o.toLowerCase()]=n;for(var l in r)bt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=bt[o+"."+l]=r[l]}),r},Wg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},af=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),a=r/uf*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*tv((u-a)*r)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:Wg(o);return r=uf/r,l.config=function(c,u){return s(e,c,u)},l},of=function s(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:Wg(n);return i.config=function(r){return s(e,r)},i};Zn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;Wr(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});bt.Linear.easeNone=bt.none=bt.Linear.easeIn;Wr("Elastic",af("in"),af("out"),af());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(o){return o<t?s*o*o:o<n?s*Math.pow(o-1.5/e,2)+.75:o<i?s*(o-=2.25/e)*o+.9375:s*Math.pow(o-2.625/e,2)+.984375};Wr("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);Wr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Wr("Circ",function(s){return-(vg(1-s*s)-1)});Wr("Sine",function(s){return s===1?1:-ev(s*Jx)+1});Wr("Back",of("in"),of("out"),of());bt.SteppedEase=bt.steps=Ti.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,a=1-It;return function(o){return((i*el(0,a,o)|0)+r)*n}}};Yo.ease=bt["quad.out"];Zn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return wf+=s+","+s+"Params,"});var Rf=function(e,t){this.id=Qx++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Ef,this.set=t?t.getSetter:cu},Jo=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,wa(this,+t.duration,1,1),this.data=t.data,Gt&&(this._ctx=Gt,Gt.data.push(this)),Zo||hi.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,wa(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Ta(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(lu(this,n),!r._dp||r.parent||Pg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&fs(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===It||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Eg(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+pg(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+pg(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Ma(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-It?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?eu(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-It?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(el(-Math.abs(this._delay),o,r),i!==!1),ou(this),hv(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ta(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==It,a;if(r)for(this._tTime-=It,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+It){r=!1;break}a=a._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=$t(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&fs(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(di(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?eu(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=ov);var i=Cn;return Cn=n,Af(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Cn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,mg(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,mg(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(zi(this,n),di(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,di(i)),this._dur||(this._zTime=-It),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-It:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-It,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-It)},e.eventCallback=function(n,i,r){var a=this.vars;return arguments.length>1?(i?(a[n]=i,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(a){var o=tn(n)?n:Cg,l=function(){var u=i.then;i.then=null,r&&r(),tn(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Vo(this)},s})();Ei(Jo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-It,_prom:0,_ps:!1,_rts:1});var Un=(function(s){xg(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=di(n.sortChildren),Yt&&fs(n.parent||Yt,Is(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&kg(Is(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,a){return qo(0,arguments,this),this},t.from=function(i,r,a){return qo(1,arguments,this),this},t.fromTo=function(i,r,a,o){return qo(2,arguments,this),this},t.set=function(i,r,a){return r.duration=0,r.parent=this,Xo(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new rn(i,r,zi(this,a),1),this},t.call=function(i,r,a){return fs(this,rn.delayedCall(0,i,r),a)},t.staggerTo=function(i,r,a,o,l,c,u){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new rn(i,a,zi(this,l)),this},t.staggerFrom=function(i,r,a,o,l,c,u){return a.runBackwards=1,Xo(a).immediateRender=di(a.immediateRender),this.staggerTo(i,r,a,o,l,c,u)},t.staggerFromTo=function(i,r,a,o,l,c,u,d){return o.startAt=a,Xo(o).immediateRender=di(o.immediateRender),this.staggerTo(i,r,o,l,c,u,d)},t.render=function(i,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:$t(i),d=this._zTime<0!=i<0&&(this._initted||!c),f,h,p,_,m,g,x,b,v,M,w,y;if(this!==Yt&&u>l&&i>=0&&(u=l),u!==this._tTime||a||d){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),f=u,v=this._start,b=this._ts,g=!b,d&&(c||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(w=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,a);if(f=$t(u%m),u===l?(_=this._repeat,f=c):(M=$t(u/m),_=~~M,_&&_===M&&(f=c,_--),f>c&&(f=c)),M=Ma(this._tTime,m),!o&&this._tTime&&M!==_&&this._tTime-M*m-this._dur<=0&&(M=_),w&&_&1&&(f=c-f,y=1),_!==M&&!this._lock){var S=w&&M&1,P=S===(w&&_&1);if(_<M&&(S=!S),o=S?0:u%c?c:u,this._lock=1,this.render(o||(y?0:$t(_*m)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&wi(this,"onRepeat"),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,M=_),o&&o!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,o=S?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=mv(this,$t(o),$t(f)),x&&(u-=f-(f=x._start))),this._tTime=u,this._time=f,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!r&&!M&&(wi(this,"onStart"),this._tTime!==u))return this;if(f>=o&&i>=0)for(h=this._first;h;){if(p=h._next,(h._act||f>=h._start)&&h._ts&&x!==h){if(h.parent!==this)return this.render(i,r,a);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,r,a),f!==this._time||!this._ts&&!g){x=0,p&&(u+=this._zTime=-It);break}}h=p}else{h=this._last;for(var C=i<0?i:f;h;){if(p=h._prev,(h._act||C<=h._end)&&h._ts&&x!==h){if(h.parent!==this)return this.render(i,r,a);if(h.render(h._ts>0?(C-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(C-h._start)*h._ts,r,a||Cn&&Af(h)),f!==this._time||!this._ts&&!g){x=0,p&&(u+=this._zTime=C?-It:It);break}}h=p}}if(x&&!r&&(this.pause(),x.render(f>=o?0:-It)._zTime=f>=o?1:-1,this._ts))return this._start=v,ou(this),this.render(i,r,a);this._onUpdate&&!r&&wi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(v===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&fr(this,1),!r&&!(i<0&&!o)&&(u||o||!l)&&(wi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var a=this;if(Ds(r)||(r=zi(this,r,i)),!(i instanceof Jo)){if(Fn(i))return i.forEach(function(o){return a.add(o,r)}),this;if(gn(i))return this.addLabel(i,r);if(tn(i))i=rn.delayedCall(0,i);else return this}return this!==i?fs(this,i,r):this},t.getChildren=function(i,r,a,o){i===void 0&&(i=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-Hi);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof rn?r&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===i)return r[a]},t.remove=function(i){return gn(i)?this.removeLabel(i):tn(i)?this.killTweensOf(i):(i.parent===this&&au(this,i),i===this._recent&&(this._recent=this._last),Br(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=$t(hi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=zi(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,a){var o=rn.delayedCall(0,r||Ko,a);return o.data="isPause",this._hasPause=1,fs(this,o,zi(this,i))},t.removePause=function(i){var r=this._first;for(i=zi(this,i);r;)r._start===i&&r.data==="isPause"&&fr(r),r=r._next},t.killTweensOf=function(i,r,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)ur!==o[l]&&o[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var a=[],o=Gi(i),l=this._first,c=Ds(r),u;l;)l instanceof rn?lv(l._targets,o)&&(c?(!ur||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(u=l.getTweensOf(o,r)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(i,r){r=r||{};var a=this,o=zi(a,i),l=r,c=l.startAt,u=l.onStart,d=l.onStartParams,f=l.immediateRender,h,p=rn.to(a,Ei({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||It,onStart:function(){if(a.pause(),!h){var m=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());p._dur!==m&&wa(p,m,0,1).render(p._time,!0,!0),h=1}u&&u.apply(p,d||[])}},r));return f?p.render(0):p},t.tweenFromTo=function(i,r,a){return this.tweenTo(r,Ei({startAt:{time:zi(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),gg(this,zi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),gg(this,zi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+It)},t.shiftChildren=function(i,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=$t(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=i);return Br(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Br(this)},t.totalDuration=function(i){var r=0,a=this,o=a._last,l=Hi,c,u,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,fs(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(r-=u,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=$t(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;wa(a,a===Yt&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(Yt._ts&&(Eg(Yt,eu(i,Yt)),Tg=hi.frame),hi.frame>=dg){dg+=fi.autoSleep||120;var r=Yt._first;if((!r||!r._ts)&&fi.autoSleep&&hi._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||hi.sleep()}}},e})(Jo);Ei(Un.prototype,{_lock:0,_hasPause:0,_forcing:0});var Iv=function(e,t,n,i,r,a,o){var l=new Jn(this._pt,e,t,0,1,Df,null,r),c=0,u=0,d,f,h,p,_,m,g,x;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=Ea(i)),a&&(x=[n,i],a(x,e,t),n=x[0],i=x[1]),f=n.match(nf)||[];d=nf.exec(i);)p=d[0],_=i.substring(c,d.index),h?h=(h+1)%5:_.substr(-5)==="rgba("&&(h=1),p!==f[u++]&&(m=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:m,c:p.charAt(1)==="="?Vr(m,p)-m:parseFloat(p)-m,m:h&&h<4?Math.round:0},c=nf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(bf.test(i)||g)&&(l.e=0),this._pt=l,l},Pf=function(e,t,n,i,r,a,o,l,c,u){tn(i)&&(i=i(r||0,e,a));var d=e[t],f=n!=="get"?n:tn(d)?c?e[t.indexOf("set")||!tn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,h=tn(d)?c?Uv:qg:Lf,p;if(gn(i)&&(~i.indexOf("random(")&&(i=Ea(i)),i.charAt(1)==="="&&(p=Vr(f,i)+(Rn(f)||0),(p||p===0)&&(i=p))),!u||f!==i||_f)return!isNaN(f*i)&&i!==""?(p=new Jn(this._pt,e,t,+f||0,i-(f||0),typeof d=="boolean"?Bv:$g,0,h),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!d&&!(t in e)&&ru(t,i),Iv.call(this,e,t,f,i,h,l||fi.stringFilter,c))},Lv=function(e,t,n,i,r){if(tn(e)&&(e=$o(e,r,t,n,i)),!ps(e)||e.style&&e.nodeType||Fn(e)||bg(e))return gn(e)?$o(e,r,t,n,i):e;var a={},o;for(o in e)a[o]=$o(e[o],r,t,n,i);return a},kf=function(e,t,n,i,r,a){var o,l,c,u;if(ui[e]&&(o=new ui[e]).init(r,o.rawVars?t[e]:Lv(t[e],i,r,a,n),n,i,a)!==!1&&(n._pt=l=new Jn(n._pt,r,e,0,1,o.render,o,0,o.priority),n!==ba))for(c=n._ptLookup[n._targets.indexOf(r)],u=o._props.length;u--;)c[o._props[u]]=l;return o},ur,_f,If=function s(e,t,n){var i=e.vars,r=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,h=i.autoRevert,p=e._dur,_=e._startAt,m=e._targets,g=e.parent,x=g&&g.data==="nested"?g.vars.targets:m,b=e._overwrite==="auto"&&!yf,v=e.timeline,M=i.easeReverse||d,w,y,S,P,C,D,N,W,k,G,L,I,V;if(v&&(!f||!r)&&(r="none"),e._ease=zr(r,Yo.ease),e._rEase=M&&(zr(M)||e._ease),e._from=!v&&!!i.runBackwards,e._from&&(e.ratio=1),!v||f&&!i.stagger){if(W=m[0]?dr(m[0]).harness:0,I=W&&i[W.prop],w=Qc(i,Mf),_&&(_._zTime<0&&_.progress(1),t<0&&u&&o&&!h?_.render(-1,!0):_.revert(u&&p?Yc:av),_._lazy=0),a){if(fr(e._startAt=rn.set(m,Ei({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&di(l),startAt:null,delay:0,onUpdate:c&&function(){return wi(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Cn||!o&&!h)&&e._startAt.revert(Yc),o&&p&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&p&&!_){if(t&&(o=!1),S=Ei({overwrite:!1,data:"isFromStart",lazy:o&&!_&&di(l),immediateRender:o,stagger:0,parent:g},w),I&&(S[W.prop]=I),fr(e._startAt=rn.set(m,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Cn?e._startAt.revert(Yc):e._startAt.render(-1,!0)),e._zTime=t,!o)s(e._startAt,It,It);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&di(l)||l&&!p,y=0;y<m.length;y++){if(C=m[y],N=C._gsap||Tf(m)[y]._gsap,e._ptLookup[y]=G={},df[N.id]&&hr.length&&Jc(),L=x===m?y:x.indexOf(C),W&&(k=new W).init(C,I||w,e,L,x)!==!1&&(e._pt=P=new Jn(e._pt,C,k.name,0,1,k.render,k,0,k.priority),k._props.forEach(function(F){G[F]=P}),k.priority&&(D=1)),!W||I)for(S in w)ui[S]&&(k=kf(S,w,e,L,C,x))?k.priority&&(D=1):G[S]=P=Pf.call(e,C,S,"get",w[S],L,x,0,i.stringFilter);e._op&&e._op[y]&&e.kill(C,e._op[y]),b&&e._pt&&(ur=e,Yt.killTweensOf(C,G,e.globalTime(t)),V=!e.parent,ur=0),e._pt&&l&&(df[N.id]=1)}D&&Of(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!V,f&&t<=0&&v.render(Hi,!0,!0)},Dv=function(e,t,n,i,r,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,f,h;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,h=e._targets.length;h--;){if(u=f[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return _f=1,e.vars[t]="+=0",If(e,o),_f=0,l?jo(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)d=c[h],u=d._pt||d,u.s=(i||i===0)&&!r?i:u.s+(i||0)+a*u.c,u.c=n-u.s,d.e&&(d.e=nn(n)+Rn(d.e)),d.b&&(d.b=u.s+Rn(d.b))},Nv=function(e,t){var n=e[0]?dr(e[0]).harness:0,i=n&&n.aliases,r,a,o,l;if(!i)return t;r=Sa({},t);for(a in i)if(a in r)for(l=i[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},Ov=function(e,t,n,i){var r=t.ease||i||"power1.inOut",a,o;if(Fn(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:r})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:r})},$o=function(e,t,n,i,r){return tn(e)?e.call(t,n,i,r):gn(e)&&~e.indexOf("random(")?Ea(e):e},nu=wf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Xg={};Zn(nu+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Xg[s]=1});nu=nu.split(",");var rn=(function(s){xg(e,s);function e(n,i,r,a){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=s.call(this,a?i:Xo(i))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,p=l.keyframes,_=l.defaults,m=l.scrollTrigger,g=i.parent||Yt,x=(Fn(n)||bg(n)?Ds(n[0]):"length"in i)?[n]:Gi(n),b,v,M,w,y,S,P,C;if(o._targets=x.length?Tf(x):jo("GSAP target "+n+" not found. https://gsap.com",!fi.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=h,p||f||$c(c)||$c(u)){i=o.vars;var D=i.easeReverse||i.yoyoEase;if(b=o.timeline=new Un({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:x}),b.kill(),b.parent=b._dp=Is(o),b._start=0,f||$c(c)||$c(u)){if(w=x.length,P=f&&Ng(f),ps(f))for(y in f)~nu.indexOf(y)&&(C||(C={}),C[y]=f[y]);for(v=0;v<w;v++)M=Qc(i,Xg),M.stagger=0,D&&(M.easeReverse=D),C&&Sa(M,C),S=x[v],M.duration=+$o(c,Is(o),v,S,x),M.delay=(+$o(u,Is(o),v,S,x)||0)-o._delay,!f&&w===1&&M.delay&&(o._delay=u=M.delay,o._start+=u,M.delay=0),b.to(S,M,P?P(v,S,x):0),b._ease=bt.none;b.duration()?c=u=0:o.timeline=0}else if(p){Xo(Ei(b.vars.defaults,{ease:"none"})),b._ease=zr(p.ease||i.ease||"none");var N=0,W,k,G;if(Fn(p))p.forEach(function(L){return b.to(x,L,">")}),b.duration();else{M={};for(y in p)y==="ease"||y==="easeEach"||Ov(y,p[y],M,p.easeEach);for(y in M)for(W=M[y].sort(function(L,I){return L.t-I.t}),N=0,v=0;v<W.length;v++)k=W[v],G={ease:k.e,duration:(k.t-(v?W[v-1].t:0))/100*c},G[y]=k.v,b.to(x,G,N),N+=G.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||o.duration(c=b.duration())}else o.timeline=0;return h===!0&&!yf&&(ur=Is(o),Yt.killTweensOf(x),ur=0),fs(g,Is(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!p&&o._start===$t(g._time)&&di(d)&&dv(Is(o))&&g.data!=="nested")&&(o._tTime=-It,o.render(Math.max(0,-u)||0)),m&&kg(Is(o),m),o}var t=e.prototype;return t.render=function(i,r,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-It&&!u?l:i<It?0:i,f,h,p,_,m,g,x,b;if(!c)pv(this,i,r,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=d,b=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,r,a);if(f=$t(d%_),d===l?(p=this._repeat,f=c):(m=$t(d/_),p=~~m,p&&p===m?(f=c,p--):f>c&&(f=c)),g=this._yoyo&&p&1,g&&(f=c-f),m=Ma(this._tTime,_),f===o&&!a&&this._initted&&p===m)return this._tTime=d,this;p!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&f!==_&&this._initted&&(this._lock=a=1,this.render($t(_*p),!0).invalidate()._lock=0)}if(!this._initted){if(Ig(this,u?i:f,a,r,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,r,a)}if(this._rEase){var v=f<o;if(v!==this._inv){var M=v?o:c-o;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=M?(v?-1:1)/M:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(f/c);if(this._from&&(this.ratio=x=1-x),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!r&&!m&&(wi(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(x,h.d),h=h._next;b&&b.render(i<0?i:b._dur*b._ease(f/this._dur),r,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&ff(this,i,r,a),wi(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&wi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&ff(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&fr(this,1),!r&&!(u&&!o)&&(d||o||g)&&(wi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,a,o,l){Zo||hi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||If(this,c),u=this._ease(c/this._dur),Dv(this,i,r,a,o,u,c,l)?this.resetTo(i,r,a,o,1):(lu(this,0),this.parent||Rg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Vo(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Cn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,ur&&ur.vars.overwrite!==!0)._first||Vo(this),this.parent&&a!==this.timeline.totalDuration()&&wa(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?Gi(i):o,c=this._ptLookup,u=this._pt,d,f,h,p,_,m,g;if((!r||r==="all")&&uv(o,l))return r==="all"&&(this._pt=0),Vo(this);for(d=this._op=this._op||[],r!=="all"&&(gn(r)&&(_={},Zn(r,function(x){return _[x]=1}),r=_),r=Nv(o,r)),g=o.length;g--;)if(~l.indexOf(o[g])){f=c[g],r==="all"?(d[g]=r,p=f,h={}):(h=d[g]=d[g]||{},p=r);for(_ in p)m=f&&f[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&au(this,m,"_pt"),delete f[_]),h!=="all"&&(h[_]=1)}return this._initted&&!this._pt&&u&&Vo(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return qo(1,arguments)},e.delayedCall=function(i,r,a,o){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,r,a){return qo(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,a){return Yt.killTweensOf(i,r,a)},e})(Jo);Ei(rn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Zn("staggerTo,staggerFrom,staggerFromTo",function(s){rn[s]=function(){var e=new Un,t=pf.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var Lf=function(e,t,n){return e[t]=n},qg=function(e,t,n){return e[t](n)},Uv=function(e,t,n,i){return e[t](i.fp,n)},Fv=function(e,t,n){return e.setAttribute(t,n)},cu=function(e,t){return tn(e[t])?qg:su(e[t])&&e.setAttribute?Fv:Lf},$g=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Bv=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Df=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Nf=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},zv=function(e,t,n,i){for(var r=this._pt,a;r;)a=r._next,r.p===i&&r.modifier(e,t,n),r=a},Hv=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?au(this,t,"_pt"):t.dep||(n=1),t=i;return!n},Gv=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Of=function(e){for(var t=e._pt,n,i,r,a;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=r},Jn=(function(){function s(t,n,i,r,a,o,l,c,u){this.t=n,this.s=r,this.c=a,this.p=i,this.r=o||$g,this.d=l||this,this.set=c||Lf,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=Gv,this.m=n,this.mt=r,this.tween=i},s})();Zn(wf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Mf[s]=1});Ti.TweenMax=Ti.TweenLite=rn;Ti.TimelineLite=Ti.TimelineMax=Un;Yt=new Un({sortChildren:!1,defaults:Yo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});fi.stringFilter=Cf;var Hr=[],Kc={},Vv=[],yg=0,Wv=0,lf=function(e){return(Kc[e]||Vv).map(function(t){return t()})},Qo=function(){var e=Date.now(),t=[];e-yg>2&&(lf("matchMediaInit"),Hr.forEach(function(n){var i=n.queries,r=n.conditions,a,o,l,c;for(o in i)a=ds.matchMedia(i[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),lf("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),yg=e,lf("matchMedia"))},Yg=(function(){function s(t,n){this.selector=n&&mf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Wv++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){tn(n)&&(r=i,i=n,n=tn);var a=this,o=function(){var c=Gt,u=a.selector,d;return c&&c!==a&&c.data.push(a),r&&(a.selector=mf(r)),Gt=a,d=i.apply(a,arguments),tn(d)&&a._r.push(d),Gt=c,a.selector=u,a.isReverted=!1,d};return a.last=o,n===tn?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=Gt;Gt=null,n(this),Gt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof rn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Un?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof rn)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=Hr.length;a--;)Hr[a].id===this.id&&Hr.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Qo):o.removeEventListener("change",Qo)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),Xv=(function(){function s(t){this.contexts=[],this.scope=t,Gt&&Gt.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){ps(n)||(n={matches:n});var a=new Yg(0,r||this.scope),o=a.conditions={},l,c,u;Gt&&!a.selector&&(a.selector=Gt.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=ds.matchMedia(n[c]),l&&(Hr.indexOf(a)<0&&Hr.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(Qo):l.addEventListener("change",Qo),(a._mqs||(a._mqs=[])).push(l)));return u&&i(a,function(d){return a.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),iu={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Hg(i)})},timeline:function(e){return new Un(e)},getTweensOf:function(e,t){return Yt.getTweensOf(e,t)},getProperty:function(e,t,n,i){gn(e)&&(e=Gi(e)[0]);var r=dr(e||{}).get,a=n?Cg:Ag;return n==="native"&&(n=""),e&&(t?a((ui[t]&&ui[t].get||r)(e,t,n,i)):function(o,l,c){return a((ui[o]&&ui[o].get||r)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=Gi(e),e.length>1){var i=e.map(function(u){return Bn.quickSetter(u,t,n)}),r=i.length;return function(u){for(var d=r;d--;)i[d](u)}}e=e[0]||{};var a=ui[t],o=dr(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var d=new a;ba._pt=0,d.init(e,n?u+n:u,ba,0,[e]),d.render(1,d),ba._pt&&Nf(1,ba)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,r=Bn.to(e,Ei((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return r.resetTo(t,l,c,u)};return a.tween=r,a},isTweening:function(e){return Yt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=zr(e.ease,Yo.ease)),fg(Yo,e||{})},config:function(e){return fg(fi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!ui[o]&&!Ti[o]&&jo(t+" effect requires "+o+" plugin.")}),sf[t]=function(o,l,c){return n(Gi(o),Ei(l||{},r),c)},a&&(Un.prototype[t]=function(o,l,c){return this.add(sf[t](o,ps(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){bt[e]=zr(t)},parseEase:function(e,t){return arguments.length?zr(e,t):bt},getById:function(e){return Yt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Un(e),i,r;for(n.smoothChildTiming=di(e.smoothChildTiming),Yt.remove(n),n._dp=0,n._time=n._tTime=Yt._time,i=Yt._first;i;)r=i._next,(t||!(!i._dur&&i instanceof rn&&i.vars.onComplete===i._targets[0]))&&fs(n,i,i._start-i._delay),i=r;return fs(Yt,n,0),n},context:function(e,t){return e?new Yg(e,t):Gt},matchMedia:function(e){return new Xv(e)},matchMediaRefresh:function(){return Hr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Qo()},addEventListener:function(e,t){var n=Kc[e]||(Kc[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Kc[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:Sv,wrapYoyo:Mv,distribute:Ng,random:Ug,snap:Og,normalize:bv,getUnit:Rn,clamp:_v,splitColor:Gg,toArray:Gi,selector:mf,mapRange:Bg,pipe:xv,unitize:vv,interpolate:wv,shuffle:Dg},install:Mg,effects:sf,ticker:hi,updateRoot:Un.updateRoot,plugins:ui,globalTimeline:Yt,core:{PropTween:Jn,globals:wg,Tween:rn,Timeline:Un,Animation:Jo,getCache:dr,_removeLinkedListItem:au,reverting:function(){return Cn},context:function(e){return e&&Gt&&(Gt.data.push(e),e._ctx=Gt),Gt},suppressOverwrites:function(e){return yf=e}}};Zn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return iu[s]=rn[s]});hi.add(Un.updateRoot);ba=iu.to({},{duration:0});var qv=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},$v=function(e,t){var n=e._targets,i,r,a;for(i in t)for(r=n.length;r--;)a=e._ptLookup[r][i],a&&(a=a.d)&&(a._pt&&(a=qv(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[r],i))},cf=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,a){a._onInit=function(o){var l,c;if(gn(r)&&(l={},Zn(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}$v(o,r)}}}},Bn=iu.registerPlugin({name:"attr",init:function(e,t,n,i,r){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)Cn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},cf("roundProps",gf),cf("modifiers"),cf("snap",Og))||iu;rn.version=Un.version=Bn.version="3.15.1";Sg=1;xf()&&Ta();var Yv=bt.Power0,jv=bt.Power1,Kv=bt.Power2,Zv=bt.Power3,Jv=bt.Power4,Qv=bt.Linear,eb=bt.Quad,tb=bt.Cubic,nb=bt.Quart,ib=bt.Quint,sb=bt.Strong,rb=bt.Elastic,ab=bt.Back,ob=bt.SteppedEase,lb=bt.Bounce,cb=bt.Sine,ub=bt.Expo,hb=bt.Circ;var jg,mr,Ca,Gf,Yr,db,Kg,Vf,fb=function(){return typeof window!="undefined"},Os={},$r=180/Math.PI,Ra=Math.PI/180,Aa=Math.atan2,Zg=1e8,Wf=/([A-Z])/g,pb=/(left|right|width|margin|padding|x)/i,mb=/[\s,\(]\S/,ms={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Ff=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},gb=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},_b=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},yb=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},xb=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},r0=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},a0=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},vb=function(e,t,n){return e.style[t]=n},bb=function(e,t,n){return e.style.setProperty(t,n)},Sb=function(e,t,n){return e._gsap[t]=n},Mb=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},wb=function(e,t,n,i,r){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},Tb=function(e,t,n,i,r){var a=e._gsap;a[t]=n,a.renderTransform(r,a)},jt="transform",pi=jt+"Origin",Eb=function s(e,t){var n=this,i=this.target,r=i.style,a=i._gsap;if(e in Os&&r){if(this.tfm=this.tfm||{},e!=="transform")e=ms[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=Ns(i,o)}):this.tfm[e]=a.x?a[e]:Ns(i,e),e===pi&&(this.tfm.zOrigin=a.zOrigin);else return ms.transform.split(",").forEach(function(o){return s.call(n,o,t)});if(this.props.indexOf(jt)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(pi,t,"")),e=jt}(r||t)&&this.props.push(e,t,r[e])},o0=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Ab=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,a;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Wf,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=Vf(),(!r||!r.isStart)&&!n[jt]&&(o0(n),i.zOrigin&&n[pi]&&(n[pi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},l0=function(e,t){var n={target:e,props:[],revert:Ab,save:Eb};return e._gsap||Bn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},c0,Bf=function(e,t){var n=mr.createElementNS?mr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):mr.createElement(e);return n&&n.style?n:mr.createElement(e)},Ai=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Wf,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,Pa(t)||t,1)||""},Jg="O,Moz,ms,Ms,Webkit".split(","),Pa=function(e,t,n){var i=t||Yr,r=i.style,a=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Jg[a]+e in r););return a<0?null:(a===3?"ms":a>=0?Jg[a]:"")+e},zf=function(){fb()&&window.document&&(jg=window,mr=jg.document,Ca=mr.documentElement,Yr=Bf("div")||{style:{}},db=Bf("div"),jt=Pa(jt),pi=jt+"Origin",Yr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",c0=!!Pa("perspective"),Vf=Bn.core.reverting,Gf=1)},Qg=function(e){var t=e.ownerSVGElement,n=Bf("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Ca.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Ca.removeChild(n),r},e0=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},u0=function(e){var t,n;try{t=e.getBBox()}catch{t=Qg(e),n=1}return t&&(t.width||t.height)||n||(t=Qg(e)),t&&!t.width&&!t.x&&!t.y?{x:+e0(e,["x","cx","x1"])||0,y:+e0(e,["y","cy","y1"])||0,width:0,height:0}:t},h0=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&u0(e))},_r=function(e,t){if(t){var n=e.style,i;t in Os&&t!==pi&&(t=jt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Wf,"-$1").toLowerCase())):n.removeAttribute(t)}},gr=function(e,t,n,i,r,a){var o=new Jn(e._pt,t,n,0,1,a?a0:r0);return e._pt=o,o.b=i,o.e=r,e._props.push(n),o},t0={deg:1,rad:1,turn:1},Cb={grid:1,flex:1},yr=function s(e,t,n,i){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=Yr.style,l=pb.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=i==="px",h=i==="%",p,_,m,g;if(i===a||!r||t0[i]||t0[a])return r;if(a!=="px"&&!f&&(r=s(e,t,n,"px")),g=e.getCTM&&h0(e),(h||a==="%")&&(Os[t]||~t.indexOf("adius")))return p=g?e.getBBox()[l?"width":"height"]:e[u],nn(h?r/p*d:r/100*p);if(o[l?"width":"height"]=d+(f?a:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===mr||!_.appendChild)&&(_=mr.body),m=_._gsap,m&&h&&m.width&&l&&m.time===hi.time&&!m.uncache)return nn(r/m.width*d);if(h&&(t==="height"||t==="width")){var x=e.style[t];e.style[t]=d+i,p=e[u],x?e.style[t]=x:_r(e,t)}else(h||a==="%")&&!Cb[Ai(_,"display")]&&(o.position=Ai(e,"position")),_===e&&(o.position="static"),_.appendChild(Yr),p=Yr[u],_.removeChild(Yr),o.position="absolute";return l&&h&&(m=dr(_),m.time=hi.time,m.width=_[u]),nn(f?p*r/d:p&&r?d/p*r:0)},Ns=function(e,t,n,i){var r;return Gf||zf(),t in ms&&t!=="transform"&&(t=ms[t],~t.indexOf(",")&&(t=t.split(",")[0])),Os[t]&&t!=="transform"?(r=il(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:hu(Ai(e,pi))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=uu[t]&&uu[t](e,t,n)||Ai(e,t)||Ef(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?yr(e,t,r,n)+n:r},Rb=function(e,t,n,i){if(!n||n==="none"){var r=Pa(t,e,1),a=r&&Ai(e,r,1);a&&a!==n?(t=r,n=a):t==="borderColor"&&(n=Ai(e,"borderTopColor"))}var o=new Jn(this._pt,e.style,t,0,1,Df),l=0,c=0,u,d,f,h,p,_,m,g,x,b,v,M;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Ai(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=Ai(e,t)||i,_?e.style[t]=_:_r(e,t)),u=[n,i],Cf(u),n=u[0],i=u[1],f=n.match(Gr)||[],M=i.match(Gr)||[],M.length){for(;d=Gr.exec(i);)m=d[0],x=i.substring(l,d.index),p?p=(p+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(p=1),m!==(_=f[c++]||"")&&(h=parseFloat(_)||0,v=_.substr((h+"").length),m.charAt(1)==="="&&(m=Vr(h,m)+v),g=parseFloat(m),b=m.substr((g+"").length),l=Gr.lastIndex-b.length,b||(b=b||fi.units[t]||v,l===i.length&&(i+=b,o.e+=b)),v!==b&&(h=yr(e,t,_,b)||0),o._pt={_next:o._pt,p:x||c===1?x:",",s:h,c:g-h,m:p&&p<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?a0:r0;return bf.test(i)&&(o.e=0),this._pt=o,o},n0={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Pb=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=n0[n]||n,t[1]=n0[i]||i,t.join(" ")},kb=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],Os[o]&&(l=1,o=o==="transformOrigin"?pi:jt),_r(n,o);l&&(_r(n,jt),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",il(n,1),a.uncache=1,o0(i)))}},uu={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var a=e._pt=new Jn(e._pt,t,n,0,0,kb);return a.u=i,a.pr=-10,a.tween=r,e._props.push(n),1}}},nl=[1,0,0,1,0,0],d0={},f0=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},i0=function(e){var t=Ai(e,jt);return f0(t)?nl:t.substr(7).match(vf).map(nn)},Xf=function(e,t){var n=e._gsap||dr(e),i=e.style,r=i0(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?nl:r):(r===nl&&!e.offsetParent&&e!==Ca&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,Ca.appendChild(e)),r=i0(e),l?i.display=l:_r(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Ca.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Hf=function(e,t,n,i,r,a){var o=e._gsap,l=r||Xf(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,f=o.yOffset||0,h=l[0],p=l[1],_=l[2],m=l[3],g=l[4],x=l[5],b=t.split(" "),v=parseFloat(b[0])||0,M=parseFloat(b[1])||0,w,y,S,P;n?l!==nl&&(y=h*m-p*_)&&(S=v*(m/y)+M*(-_/y)+(_*x-m*g)/y,P=v*(-p/y)+M*(h/y)-(h*x-p*g)/y,v=S,M=P):(w=u0(e),v=w.x+(~b[0].indexOf("%")?v/100*w.width:v),M=w.y+(~(b[1]||b[0]).indexOf("%")?M/100*w.height:M)),i||i!==!1&&o.smooth?(g=v-c,x=M-u,o.xOffset=d+(g*h+x*_)-g,o.yOffset=f+(g*p+x*m)-x):o.xOffset=o.yOffset=0,o.xOrigin=v,o.yOrigin=M,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[pi]="0px 0px",a&&(gr(a,o,"xOrigin",c,v),gr(a,o,"yOrigin",u,M),gr(a,o,"xOffset",d,o.xOffset),gr(a,o,"yOffset",f,o.yOffset)),e.setAttribute("data-svg-origin",v+" "+M)},il=function(e,t){var n=e._gsap||new Rf(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=Ai(e,pi)||"0",u,d,f,h,p,_,m,g,x,b,v,M,w,y,S,P,C,D,N,W,k,G,L,I,V,F,A,$,ce,Ie,K,fe;return u=d=f=_=m=g=x=b=v=0,h=p=1,n.svg=!!(e.getCTM&&h0(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[jt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[jt]!=="none"?l[jt]:"")),i.scale=i.rotate=i.translate="none"),y=Xf(e,n.svg),n.svg&&(n.uncache?(V=e.getBBox(),c=n.xOrigin-V.x+"px "+(n.yOrigin-V.y)+"px",I=""):I=!t&&e.getAttribute("data-svg-origin"),Hf(e,I||c,!!I||n.originIsAbsolute,n.smooth!==!1,y)),M=n.xOrigin||0,w=n.yOrigin||0,y!==nl&&(D=y[0],N=y[1],W=y[2],k=y[3],u=G=y[4],d=L=y[5],y.length===6?(h=Math.sqrt(D*D+N*N),p=Math.sqrt(k*k+W*W),_=D||N?Aa(N,D)*$r:0,x=W||k?Aa(W,k)*$r+_:0,x&&(p*=Math.abs(Math.cos(x*Ra))),n.svg&&(u-=M-(M*D+w*W),d-=w-(M*N+w*k))):(fe=y[6],Ie=y[7],A=y[8],$=y[9],ce=y[10],K=y[11],u=y[12],d=y[13],f=y[14],S=Aa(fe,ce),m=S*$r,S&&(P=Math.cos(-S),C=Math.sin(-S),I=G*P+A*C,V=L*P+$*C,F=fe*P+ce*C,A=G*-C+A*P,$=L*-C+$*P,ce=fe*-C+ce*P,K=Ie*-C+K*P,G=I,L=V,fe=F),S=Aa(-W,ce),g=S*$r,S&&(P=Math.cos(-S),C=Math.sin(-S),I=D*P-A*C,V=N*P-$*C,F=W*P-ce*C,K=k*C+K*P,D=I,N=V,W=F),S=Aa(N,D),_=S*$r,S&&(P=Math.cos(S),C=Math.sin(S),I=D*P+N*C,V=G*P+L*C,N=N*P-D*C,L=L*P-G*C,D=I,G=V),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,g=180-g),h=nn(Math.sqrt(D*D+N*N+W*W)),p=nn(Math.sqrt(L*L+fe*fe)),S=Aa(G,L),x=Math.abs(S)>2e-4?S*$r:0,v=K?1/(K<0?-K:K):0),n.svg&&(I=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!f0(Ai(e,jt)),I&&e.setAttribute("transform",I))),Math.abs(x)>90&&Math.abs(x)<270&&(r?(h*=-1,x+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,x+=x<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=f+a,n.scaleX=nn(h),n.scaleY=nn(p),n.rotation=nn(_)+o,n.rotationX=nn(m)+o,n.rotationY=nn(g)+o,n.skewX=x+o,n.skewY=b+o,n.transformPerspective=v+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[pi]=hu(c)),n.xOffset=n.yOffset=0,n.force3D=fi.force3D,n.renderTransform=n.svg?Lb:c0?p0:Ib,n.uncache=0,n},hu=function(e){return(e=e.split(" "))[0]+" "+e[1]},Uf=function(e,t,n){var i=Rn(t);return nn(parseFloat(t)+parseFloat(yr(e,"x",n+"px",i)))+i},Ib=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,p0(e,t)},Xr="0deg",tl="0px",qr=") ",p0=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,f=n.skewX,h=n.skewY,p=n.scaleX,_=n.scaleY,m=n.transformPerspective,g=n.force3D,x=n.target,b=n.zOrigin,v="",M=g==="auto"&&e&&e!==1||g===!0;if(b&&(d!==Xr||u!==Xr)){var w=parseFloat(u)*Ra,y=Math.sin(w),S=Math.cos(w),P;w=parseFloat(d)*Ra,P=Math.cos(w),a=Uf(x,a,y*P*-b),o=Uf(x,o,-Math.sin(w)*-b),l=Uf(x,l,S*P*-b+b)}m!==tl&&(v+="perspective("+m+qr),(i||r)&&(v+="translate("+i+"%, "+r+"%) "),(M||a!==tl||o!==tl||l!==tl)&&(v+=l!==tl||M?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+qr),c!==Xr&&(v+="rotate("+c+qr),u!==Xr&&(v+="rotateY("+u+qr),d!==Xr&&(v+="rotateX("+d+qr),(f!==Xr||h!==Xr)&&(v+="skew("+f+", "+h+qr),(p!==1||_!==1)&&(v+="scale("+p+", "+_+qr),x.style[jt]=v||"translate(0, 0)"},Lb=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,f=n.scaleY,h=n.target,p=n.xOrigin,_=n.yOrigin,m=n.xOffset,g=n.yOffset,x=n.forceCSS,b=parseFloat(a),v=parseFloat(o),M,w,y,S,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Ra,c*=Ra,M=Math.cos(l)*d,w=Math.sin(l)*d,y=Math.sin(l-c)*-f,S=Math.cos(l-c)*f,c&&(u*=Ra,P=Math.tan(c-u),P=Math.sqrt(1+P*P),y*=P,S*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),M*=P,w*=P)),M=nn(M),w=nn(w),y=nn(y),S=nn(S)):(M=d,S=f,w=y=0),(b&&!~(a+"").indexOf("px")||v&&!~(o+"").indexOf("px"))&&(b=yr(h,"x",a,"px"),v=yr(h,"y",o,"px")),(p||_||m||g)&&(b=nn(b+p-(p*M+_*y)+m),v=nn(v+_-(p*w+_*S)+g)),(i||r)&&(P=h.getBBox(),b=nn(b+i/100*P.width),v=nn(v+r/100*P.height)),P="matrix("+M+","+w+","+y+","+S+","+b+","+v+")",h.setAttribute("transform",P),x&&(h.style[jt]=P)},Db=function(e,t,n,i,r){var a=360,o=gn(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?$r:1),c=l-i,u=i+c+"deg",d,f;return o&&(d=r.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*Zg)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*Zg)%a-~~(c/a)*a)),e._pt=f=new Jn(e._pt,t,n,i,c,gb),f.e=u,f.u="deg",e._props.push(n),f},s0=function(e,t){for(var n in t)e[n]=t[n];return e},Nb=function(e,t,n){var i=s0({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,d,f,h,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[jt]=t,o=il(n,1),_r(n,jt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[jt],a[jt]=t,o=il(n,1),a[jt]=c);for(l in Os)c=i[l],u=o[l],c!==u&&r.indexOf(l)<0&&(h=Rn(c),p=Rn(u),d=h!==p?yr(n,l,c,p):parseFloat(c),f=parseFloat(u),e._pt=new Jn(e._pt,o,l,d,f-d,Ff),e._pt.u=p||0,e._props.push(l));s0(o,i)};Zn("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",a=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(o){return e<2?s+o:"border"+o+s});uu[e>1?"border"+s:s]=function(o,l,c,u,d){var f,h;if(arguments.length<4)return f=a.map(function(p){return Ns(o,p,c)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(u+"").split(" "),h={},a.forEach(function(p,_){return h[p]=f[_]=f[_]||f[(_-1)/2|0]}),o.init(l,h,d)}});var qf={name:"css",register:zf,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var a=this._props,o=e.style,l=n.vars.startAt,c,u,d,f,h,p,_,m,g,x,b,v,M,w,y,S,P;Gf||zf(),this.styles=this.styles||l0(e),S=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(ui[_]&&kf(_,t,n,i,e,r)))){if(h=typeof u,p=uu[_],h==="function"&&(u=u.call(n,i,e,r),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=Ea(u)),p)p(this,e,_,u,n)&&(y=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Ls.lastIndex=0,Ls.test(c)||(m=Rn(c),g=Rn(u),g?m!==g&&(c=yr(e,_,c,g)+g):m&&(u+=m)),this.add(o,"setProperty",c,u,i,r,0,0,_),a.push(_),S.push(_,0,o[_]);else if(h!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,r):l[_],gn(c)&&~c.indexOf("random(")&&(c=Ea(c)),Rn(c+"")||c==="auto"||(c+=fi.units[_]||Rn(Ns(e,_))||""),(c+"").charAt(1)==="="&&(c=Ns(e,_))):c=Ns(e,_),f=parseFloat(c),x=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),x&&(u=u.substr(2)),d=parseFloat(u),_ in ms&&(_==="autoAlpha"&&(f===1&&Ns(e,"visibility")==="hidden"&&d&&(f=0),S.push("visibility",0,o.visibility),gr(this,o,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=ms[_],~_.indexOf(",")&&(_=_.split(",")[0]))),b=_ in Os,b){if(this.styles.save(_),P=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=Ai(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var C=e.style.perspective;e.style.perspective=u,u=Ai(e,"perspective"),C?e.style.perspective=C:_r(e,"perspective")}d=parseFloat(u)}if(v||(M=e._gsap,M.renderTransform&&!t.parseTransform||il(e,t.parseTransform),w=t.smoothOrigin!==!1&&M.smooth,v=this._pt=new Jn(this._pt,o,jt,0,1,M.renderTransform,M,0,-1),v.dep=1),_==="scale")this._pt=new Jn(this._pt,M,"scaleY",M.scaleY,(x?Vr(M.scaleY,x+d):d)-M.scaleY||0,Ff),this._pt.u=0,a.push("scaleY",_),_+="X";else if(_==="transformOrigin"){S.push(pi,0,o[pi]),u=Pb(u),M.svg?Hf(e,u,0,w,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==M.zOrigin&&gr(this,M,"zOrigin",M.zOrigin,g),gr(this,o,_,hu(c),hu(u)));continue}else if(_==="svgOrigin"){Hf(e,u,1,w,0,this);continue}else if(_ in d0){Db(this,M,_,f,x?Vr(f,x+u):u);continue}else if(_==="smoothOrigin"){gr(this,M,"smooth",M.smooth,u);continue}else if(_==="force3D"){M[_]=u;continue}else if(_==="transform"){Nb(this,u,e);continue}}else _ in o||(_=Pa(_)||_);if(b||(d||d===0)&&(f||f===0)&&!mb.test(u)&&_ in o)m=(c+"").substr((f+"").length),d||(d=0),g=Rn(u)||(_ in fi.units?fi.units[_]:m),m!==g&&(f=yr(e,_,c,g)),this._pt=new Jn(this._pt,b?M:o,_,f,(x?Vr(f,x+d):d)-f,!b&&(g==="px"||_==="zIndex")&&t.autoRound!==!1?xb:Ff),this._pt.u=g||0,b&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=yb):m!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=_b);else if(_ in o)Rb.call(this,e,_,c,x?x+u:u);else if(_ in e)this.add(e,_,c||e[_],x?x+u:u,i,r);else if(_!=="parseTransform"){ru(_,u);continue}b||(_ in o?S.push(_,0,o[_]):typeof e[_]=="function"?S.push(_,2,e[_]()):S.push(_,1,c||e[_])),a.push(_)}}y&&Of(this)},render:function(e,t){if(t.tween._time||!Vf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Ns,aliases:ms,getSetter:function(e,t,n){var i=ms[t];return i&&i.indexOf(",")<0&&(t=i),t in Os&&t!==pi&&(e._gsap.x||Ns(e,"x"))?n&&Kg===n?t==="scale"?Mb:Sb:(Kg=n||{})&&(t==="scale"?wb:Tb):e.style&&!su(e.style[t])?vb:~t.indexOf("-")?bb:cu(e,t)},core:{_removeProperty:_r,_getMatrix:Xf}};Bn.utils.checkPrefix=Pa;Bn.core.getStyleSaver=l0;(function(s,e,t,n){var i=Zn(s+","+e+","+t,function(r){Os[r]=1});Zn(e,function(r){fi.units[r]="deg",d0[r]=1}),ms[i[13]]=s+","+e,Zn(n,function(r){var a=r.split(":");ms[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Zn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){fi.units[s]="px"});Bn.registerPlugin(qf);var Mt=Bn.registerPlugin(qf)||Bn,pC=Mt.core.Tween;function m0(s,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function Ob(s,e,t){return e&&m0(s.prototype,e),t&&m0(s,t),s}var Pn,pu,Ub,mi,xr,vr,Ia,_0,jr,La,y0,Us,ts,x0,v0=function(){return Pn||typeof window!="undefined"&&(Pn=window.gsap)&&Pn.registerPlugin&&Pn},b0=1,ka=[],ot=[],ns=[],rl=Date.now,$f=function(e,t){return t},Fb=function(){var e=La.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,ot),i.push.apply(i,ns),ot=n,ns=i,$f=function(a,o){return t[a](o)}},Bs=function(e,t){return~ns.indexOf(e)&&ns[ns.indexOf(e)+1][t]},al=function(e){return!!~y0.indexOf(e)},ei=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:i!==!1,capture:!!r})},Qn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},du="scrollLeft",fu="scrollTop",Yf=function(){return Us&&Us.isPressed||ot.cache++},mu=function(e,t){var n=function i(r){if(r||r===0){b0&&mi.history.scrollRestoration!=="manual"&&(mi.history.scrollRestoration="manual");var a=Us&&Us.isPressed;r=i.v=Math.round(r)||(Us&&Us.iOS?1:0),e(r),i.cacheID=ot.cache,a&&$f("ss",r)}else(t||ot.cache!==i.cacheID||$f("ref"))&&(i.cacheID=ot.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},zn={s:du,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:mu(function(s){return arguments.length?mi.scrollTo(s,cn.sc()):mi.pageXOffset||xr[du]||vr[du]||Ia[du]||0})},cn={s:fu,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:zn,sc:mu(function(s){return arguments.length?mi.scrollTo(zn.sc(),s):mi.pageYOffset||xr[fu]||vr[fu]||Ia[fu]||0})},ti=function(e,t){return(t&&t._ctx&&t._ctx.selector||Pn.utils.toArray)(e)[0]||(typeof e=="string"&&Pn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Bb=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Fs=function(e,t){var n=t.s,i=t.sc;al(e)&&(e=xr.scrollingElement||vr);var r=ot.indexOf(e),a=i===cn.sc?1:2;!~r&&(r=ot.push(e)-1),ot[r+a]||ei(e,"scroll",Yf);var o=ot[r+a],l=o||(ot[r+a]=mu(Bs(e,n),!0)||(al(e)?i:mu(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,o||(l.smooth=Pn.getProperty(e,"scrollBehavior")==="smooth"),l},gu=function(e,t,n){var i=e,r=e,a=rl(),o=a,l=t||50,c=Math.max(500,l*3),u=function(p,_){var m=rl();_||m-a>l?(r=i,i=p,o=a,a=m):n?i+=p:i=r+(p-r)/(m-o)*(a-o)},d=function(){r=i=n?0:i,o=a=0},f=function(p){var _=o,m=r,g=rl();return(p||p===0)&&p!==i&&u(p),a===o||g-o>c?0:(i+(n?m:-m))/((n?g:a)-_)*1e3};return{update:u,reset:d,getVelocity:f}},sl=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},g0=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},S0=function(){La=Pn.core.globals().ScrollTrigger,La&&La.core&&Fb()},M0=function(e){return Pn=e||v0(),!pu&&Pn&&typeof document!="undefined"&&document.body&&(mi=window,xr=document,vr=xr.documentElement,Ia=xr.body,y0=[mi,xr,vr,Ia],Ub=Pn.utils.clamp,x0=Pn.core.context||function(){},jr="onpointerenter"in Ia?"pointer":"mouse",_0=sn.isTouch=mi.matchMedia&&mi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in mi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,ts=sn.eventTypes=("ontouchstart"in vr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in vr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return b0=0},500),pu=1),La||S0(),pu};zn.op=cn;ot.cache=0;var sn=(function(){function s(t){this.init(t)}var e=s.prototype;return e.init=function(n){pu||M0(Pn)||console.warn("Please gsap.registerPlugin(Observer)"),La||S0();var i=n.tolerance,r=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,f=n.onStopDelay,h=n.ignore,p=n.wheelSpeed,_=n.event,m=n.onDragStart,g=n.onDragEnd,x=n.onDrag,b=n.onPress,v=n.onRelease,M=n.onRight,w=n.onLeft,y=n.onUp,S=n.onDown,P=n.onChangeX,C=n.onChangeY,D=n.onChange,N=n.onToggleX,W=n.onToggleY,k=n.onHover,G=n.onHoverEnd,L=n.onMove,I=n.ignoreCheck,V=n.isNormalizer,F=n.onGestureStart,A=n.onGestureEnd,$=n.onWheel,ce=n.onEnable,Ie=n.onDisable,K=n.onClick,fe=n.scrollSpeed,we=n.capture,Te=n.allowClicks,pe=n.lockAxis,ke=n.onLockAxis;this.target=o=ti(o)||vr,this.vars=n,h&&(h=Pn.utils.toArray(h)),i=i||1e-9,r=r||0,p=p||1,fe=fe||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(mi.getComputedStyle(Ia).lineHeight)||22);var We,De,Xe,Le,Q,ue,he,H=this,ge=0,qe=0,Ne=n.passive||!u&&n.passive!==!1,Ge=Fs(o,zn),et=Fs(o,cn),rt=Ge(),z=et(),ut=~a.indexOf("touch")&&!~a.indexOf("pointer")&&ts[0]==="pointerdown",Qe=al(o),Ze=o.ownerDocument||xr,_e=[0,0,0],vt=[0,0,0],Fe=0,$e=function(){return Fe=rl()},R=function(be,re){return(H.event=be)&&h&&Bb(be.target,h)||re&&ut&&be.pointerType!=="touch"||I&&I(be,re)},T=function(){H._vx.reset(),H._vy.reset(),De.pause(),d&&d(H)},q=function(){var be=H.deltaX=g0(_e),re=H.deltaY=g0(vt),ne=Math.abs(be)>=i,Me=Math.abs(re)>=i;D&&(ne||Me)&&D(H,be,re,_e,vt),ne&&(M&&H.deltaX>0&&M(H),w&&H.deltaX<0&&w(H),P&&P(H),N&&H.deltaX<0!=ge<0&&N(H),ge=H.deltaX,_e[0]=_e[1]=_e[2]=0),Me&&(S&&H.deltaY>0&&S(H),y&&H.deltaY<0&&y(H),C&&C(H),W&&H.deltaY<0!=qe<0&&W(H),qe=H.deltaY,vt[0]=vt[1]=vt[2]=0),(Le||Xe)&&(L&&L(H),Xe&&(m&&Xe===1&&m(H),x&&x(H),Xe=0),Le=!1),ue&&!(ue=!1)&&ke&&ke(H),Q&&($(H),Q=!1),We=0},oe=function(be,re,ne){_e[ne]+=be,vt[ne]+=re,H._vx.update(be),H._vy.update(re),c?We||(We=requestAnimationFrame(q)):q()},se=function(be,re){pe&&!he&&(H.axis=he=Math.abs(be)>Math.abs(re)?"x":"y",ue=!0),he!=="y"&&(_e[2]+=be,H._vx.update(be,!0)),he!=="x"&&(vt[2]+=re,H._vy.update(re,!0)),c?We||(We=requestAnimationFrame(q)):q()},ye=function(be){if(!R(be,1)){be=sl(be,u);var re=be.clientX,ne=be.clientY,Me=re-H.x,ie=ne-H.y,Re=H.isDragging;H.x=re,H.y=ne,(Re||(Me||ie)&&(Math.abs(H.startX-re)>=r||Math.abs(H.startY-ne)>=r))&&(Xe||(Xe=Re?2:1),Re||(H.isDragging=!0),se(Me,ie))}},Se=H.onPress=function(le){R(le,1)||le&&le.button||(H.axis=he=null,De.pause(),H.isPressed=!0,le=sl(le),ge=qe=0,H.startX=H.x=le.clientX,H.startY=H.y=le.clientY,H._vx.reset(),H._vy.reset(),ei(V?o:Ze,ts[1],ye,Ne,!0),H.deltaX=H.deltaY=0,b&&b(H))},Y=H.onRelease=function(le){if(!R(le,1)){Qn(V?o:Ze,ts[1],ye,!0);var be=!isNaN(H.y-H.startY),re=H.isDragging,ne=re&&(Math.abs(H.x-H.startX)>3||Math.abs(H.y-H.startY)>3),Me=sl(le);!ne&&be&&(H._vx.reset(),H._vy.reset(),u&&Te&&Pn.delayedCall(.08,function(){if(rl()-Fe>300&&!le.defaultPrevented){if(le.target.click)le.target.click();else if(Ze.createEvent){var ie=Ze.createEvent("MouseEvents");ie.initMouseEvent("click",!0,!0,mi,1,Me.screenX,Me.screenY,Me.clientX,Me.clientY,!1,!1,!1,!1,0,null),le.target.dispatchEvent(ie)}}})),H.isDragging=H.isGesturing=H.isPressed=!1,d&&re&&!V&&De.restart(!0),Xe&&q(),g&&re&&g(H),v&&v(H,ne)}},te=function(be){return be.touches&&be.touches.length>1&&(H.isGesturing=!0)&&F(be,H.isDragging)},me=function(){return(H.isGesturing=!1)||A(H)},O=function(be){if(!R(be)){var re=Ge(),ne=et();oe((re-rt)*fe,(ne-z)*fe,1),rt=re,z=ne,d&&De.restart(!0)}},ee=function(be){if(!R(be)){be=sl(be,u),$&&(Q=!0);var re=(be.deltaMode===1?l:be.deltaMode===2?mi.innerHeight:1)*p;oe(be.deltaX*re,be.deltaY*re,0),d&&!V&&De.restart(!0)}},J=function(be){if(!R(be)){var re=be.clientX,ne=be.clientY,Me=re-H.x,ie=ne-H.y;H.x=re,H.y=ne,Le=!0,d&&De.restart(!0),(Me||ie)&&se(Me,ie)}},xe=function(be){H.event=be,k(H)},de=function(be){H.event=be,G(H)},ve=function(be){return R(be)||sl(be,u)&&K(H)};De=H._dc=Pn.delayedCall(f||.25,T).pause(),H.deltaX=H.deltaY=0,H._vx=gu(0,50,!0),H._vy=gu(0,50,!0),H.scrollX=Ge,H.scrollY=et,H.isDragging=H.isGesturing=H.isPressed=!1,x0(this),H.enable=function(le){return H.isEnabled||(ei(Qe?Ze:o,"scroll",Yf),a.indexOf("scroll")>=0&&ei(Qe?Ze:o,"scroll",O,Ne,we),a.indexOf("wheel")>=0&&ei(o,"wheel",ee,Ne,we),(a.indexOf("touch")>=0&&_0||a.indexOf("pointer")>=0)&&(ei(o,ts[0],Se,Ne,we),ei(Ze,ts[2],Y),ei(Ze,ts[3],Y),Te&&ei(o,"click",$e,!0,!0),K&&ei(o,"click",ve),F&&ei(Ze,"gesturestart",te),A&&ei(Ze,"gestureend",me),k&&ei(o,jr+"enter",xe),G&&ei(o,jr+"leave",de),L&&ei(o,jr+"move",J)),H.isEnabled=!0,H.isDragging=H.isGesturing=H.isPressed=Le=Xe=!1,H._vx.reset(),H._vy.reset(),rt=Ge(),z=et(),le&&le.type&&Se(le),ce&&ce(H)),H},H.disable=function(){H.isEnabled&&(ka.filter(function(le){return le!==H&&al(le.target)}).length||Qn(Qe?Ze:o,"scroll",Yf),H.isPressed&&(H._vx.reset(),H._vy.reset(),Qn(V?o:Ze,ts[1],ye,!0)),Qn(Qe?Ze:o,"scroll",O,we),Qn(o,"wheel",ee,we),Qn(o,ts[0],Se,we),Qn(Ze,ts[2],Y),Qn(Ze,ts[3],Y),Qn(o,"click",$e,!0),Qn(o,"click",ve),Qn(Ze,"gesturestart",te),Qn(Ze,"gestureend",me),Qn(o,jr+"enter",xe),Qn(o,jr+"leave",de),Qn(o,jr+"move",J),H.isEnabled=H.isPressed=H.isDragging=!1,Ie&&Ie(H))},H.kill=H.revert=function(){H.disable();var le=ka.indexOf(H);le>=0&&ka.splice(le,1),Us===H&&(Us=0)},ka.push(H),V&&al(o)&&(Us=H),H.enable(_)},Ob(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();sn.version="3.15.1";sn.create=function(s){return new sn(s)};sn.register=M0;sn.getAll=function(){return ka.slice()};sn.getById=function(s){return ka.filter(function(e){return e.vars.id===s})[0]};v0()&&Pn.registerPlugin(sn);var Oe,Ua,dt,kt,Pi,Ct,lp,Iu,xl,fl,ll,_u,Hn,Nu,tp,ii,w0,T0,Fa,H0,jf,G0,ni,np,V0,W0,br,ip,cp,Ba,up,Sr,sp,Kf,yu=1,Gn=Date.now,Zf=Gn(),Xi=0,cl=0,E0=function(e,t,n){var i=Ri(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},A0=function(e,t){return t&&(!Ri(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},zb=function s(){return cl&&requestAnimationFrame(s)},C0=function(){return Nu=1},R0=function(){return Nu=0},gs=function(e){return e},ul=function(e){return Math.round(e*1e5)/1e5||0},X0=function(){return typeof window!="undefined"},q0=function(){return Oe||X0()&&(Oe=window.gsap)&&Oe.registerPlugin&&Oe},ta=function(e){return!!~lp.indexOf(e)},$0=function(e){return(e==="Height"?up:dt["inner"+e])||Pi["client"+e]||Ct["client"+e]},Y0=function(e){return Bs(e,"getBoundingClientRect")||(ta(e)?function(){return ku.width=dt.innerWidth,ku.height=up,ku}:function(){return zs(e)})},Hb=function(e,t,n){var i=n.d,r=n.d2,a=n.a;return(a=Bs(e,"getBoundingClientRect"))?function(){return a()[i]}:function(){return(t?$0(r):e["client"+r])||0}},Gb=function(e,t){return!t||~ns.indexOf(e)?Y0(e):function(){return ku}},_s=function(e,t){var n=t.s,i=t.d2,r=t.d,a=t.a;return Math.max(0,(n="scroll"+i)&&(a=Bs(e,n))?a()-Y0(e)()[r]:ta(e)?(Pi[n]||Ct[n])-$0(i):e[n]-e["offset"+i])},xu=function(e,t){for(var n=0;n<Fa.length;n+=3)(!t||~t.indexOf(Fa[n+1]))&&e(Fa[n],Fa[n+1],Fa[n+2])},Ri=function(e){return typeof e=="string"},Vn=function(e){return typeof e=="function"},hl=function(e){return typeof e=="number"},Kr=function(e){return typeof e=="object"},ol=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Da=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Na=Math.abs,j0="left",K0="top",hp="right",dp="bottom",Jr="width",Qr="height",pl="Right",ml="Left",gl="Top",_l="Bottom",un="padding",Vi="margin",Ha="Width",fp="Height",_n="px",Wi=function(e){return dt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Vb=function(e){var t=Wi(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},P0=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},zs=function(e,t){var n=t&&Wi(e)[tp]!=="matrix(1, 0, 0, 1, 0, 0)"&&Oe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Lu=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Z0=function(e){var t=[],n=e.labels,i=e.duration(),r;for(r in n)t.push(n[r]/i);return t},Wb=function(e){return function(t){return Oe.utils.snap(Z0(e),t)}},pp=function(e){var t=Oe.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,r){return i-r});return n?function(i,r,a){a===void 0&&(a=.001);var o;if(!r)return t(i);if(r>0){for(i-=a,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=a;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,r,a){a===void 0&&(a=.001);var o=t(i);return!r||Math.abs(o-i)<a||o-i<0==r<0?o:t(r<0?i-e:i+e)}},Xb=function(e){return function(t,n){return pp(Z0(e))(t,n.direction)}},vu=function(e,t,n,i){return n.split(",").forEach(function(r){return e(t,r,i)})},Mn=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:!i,capture:!!r})},Sn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},bu=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},k0={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Su={toggleActions:"play",anticipatePin:0},Du={top:0,left:0,center:.5,bottom:1,right:1},Au=function(e,t){if(Ri(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Du?Du[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Mu=function(e,t,n,i,r,a,o,l){var c=r.startColor,u=r.endColor,d=r.fontSize,f=r.indent,h=r.fontWeight,p=kt.createElement("div"),_=ta(n)||Bs(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,g=_?Ct:n.tagName==="IFRAME"?n.contentDocument.body:n,x=e.indexOf("start")!==-1,b=x?c:u,v="border-color:"+b+";font-size:"+d+";color:"+b+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(v+=(i===cn?hp:dp)+":"+(a+parseFloat(f))+"px;"),o&&(v+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),p._isStart=x,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=v,p.innerText=t||t===0?e+"-"+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p["offset"+i.op.d2],Cu(p,0,i,x),p},Cu=function(e,t,n,i){var r={display:"block"},a=n[i?"os2":"p2"],o=n[i?"p2":"os2"];e._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+a+Ha]=1,r["border"+o+Ha]=0,r[n.p]=t+"px",Oe.set(e,r)},ht=[],rp={},vl,I0=function(){return Gn()-Xi>34&&(vl||(vl=requestAnimationFrame(Hs)))},Oa=function(){(!ni||!ni.isPressed||ni.startX>Ct.clientWidth)&&(ot.cache++,ni?vl||(vl=requestAnimationFrame(Hs)):Hs(),Xi||ia("scrollStart"),Xi=Gn())},Jf=function(){W0=dt.innerWidth,V0=dt.innerHeight},dl=function(e){ot.cache++,(e===!0||!Hn&&!G0&&!kt.fullscreenElement&&!kt.webkitFullscreenElement&&(!np||W0!==dt.innerWidth||Math.abs(dt.innerHeight-V0)>dt.innerHeight*.25))&&Iu.restart(!0)},na={},qb=[],J0=function s(){return Sn(st,"scrollEnd",s)||Zr(!0)},ia=function(e){return na[e]&&na[e].map(function(t){return t()})||qb},Ci=[],Q0=function(e){for(var t=0;t<Ci.length;t+=5)(!e||Ci[t+4]&&Ci[t+4].query===e)&&(Ci[t].style.cssText=Ci[t+1],Ci[t].getBBox&&Ci[t].setAttribute("transform",Ci[t+2]||""),Ci[t+3].uncache=1)},e_=function(){ot.cache++,ot.forEach(function(e){return Vn(e)&&(e.rec=e())})},mp=function(e,t){var n;for(ii=0;ii<ht.length;ii++)n=ht[ii],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Sr=!0,t&&Q0(t),t||ia("revert")},t_=function(e,t){ot.cache++,(t||!si)&&ot.forEach(function(n){return Vn(n)&&n.cacheID++&&(n.rec=0)}),Ri(e)&&(cp=e,dt.history.scrollRestoration!==e&&(dt.history.scrollRestoration=e))},si,ea=0,L0,$b=function(){if(L0!==ea){var e=L0=ea;requestAnimationFrame(function(){return e===ea&&Zr(!0)})}},n_=function(){Ct.appendChild(Ba),up=!ni&&Ba.offsetHeight||dt.innerHeight,Ct.removeChild(Ba)},D0=function(e){return xl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Zr=function(e,t){if(Pi=kt.documentElement,Ct=kt.body,lp=[dt,kt,Pi,Ct],Xi&&!e&&!Sr){Mn(st,"scrollEnd",J0);return}n_(),si=st.isRefreshing=!0,Sr||e_();var n=ia("refreshInit");H0&&st.sort(),t||mp(),ot.forEach(function(i){Vn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ht.slice(0).forEach(function(i){return i.refresh()}),Sr=!1,ht.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",a=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-a),i.refresh()}}),sp=1,D0(!0),ht.forEach(function(i){var r=_s(i.scroller,i._dir),a=i.vars.end==="max"||i._endClamp&&i.end>r,o=i._startClamp&&i.start>=r;(a||o)&&i.setPositions(o?r-1:i.start,a?Math.max(o?r:i.start+1,r):i.end,!0)}),D0(!1),sp=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ot.forEach(function(i){Vn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),t_(cp,1),Iu.pause(),ea++,si=2,Hs(2),ht.forEach(function(i){return Vn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),si=st.isRefreshing=!1,ia("refresh")},ap=0,Ru=1,yl,Hs=function(e){if(e===2||!si&&!Sr){st.isUpdating=!0,yl&&yl.update(0);var t=ht.length,n=Gn(),i=n-Zf>=50,r=t&&ht[0].scroll();if(Ru=ap>r?-1:1,si||(ap=r),i&&(Xi&&!Nu&&n-Xi>200&&(Xi=0,ia("scrollEnd")),ll=Zf,Zf=n),Ru<0){for(ii=t;ii-- >0;)ht[ii]&&ht[ii].update(0,i);Ru=1}else for(ii=0;ii<t;ii++)ht[ii]&&ht[ii].update(0,i);st.isUpdating=!1}vl=0},op=[j0,K0,dp,hp,Vi+_l,Vi+pl,Vi+gl,Vi+ml,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Pu=op.concat([Jr,Qr,"boxSizing","max"+Ha,"max"+fp,"position",Vi,un,un+gl,un+pl,un+_l,un+ml]),Yb=function(e,t,n){za(n);var i=e._gsap;if(i.spacerIsNative)za(i.spacerState);else if(e._gsap.swappedIn){var r=t.parentNode;r&&(r.insertBefore(e,t),r.removeChild(t))}e._gsap.swappedIn=!1},Qf=function(e,t,n,i){if(!e._gsap.swappedIn){for(var r=op.length,a=t.style,o=e.style,l;r--;)l=op[r],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[dp]=o[hp]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[Jr]=Lu(e,zn)+_n,a[Qr]=Lu(e,cn)+_n,a[un]=o[Vi]=o[K0]=o[j0]="0",za(i),o[Jr]=o["max"+Ha]=n[Jr],o[Qr]=o["max"+fp]=n[Qr],o[un]=n[un],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},jb=/([A-Z])/g,za=function(e){if(e){var t=e.t.style,n=e.length,i=0,r,a;for((e.t._gsap||Oe.core.getCache(e.t)).uncache=1;i<n;i+=2)a=e[i+1],r=e[i],a?t[r]=a:t[r]&&t.removeProperty(r.replace(jb,"-$1").toLowerCase())}},wu=function(e){for(var t=Pu.length,n=e.style,i=[],r=0;r<t;r++)i.push(Pu[r],n[Pu[r]]);return i.t=e,i},Kb=function(e,t,n){for(var i=[],r=e.length,a=n?8:0,o;a<r;a+=2)o=e[a],i.push(o,o in t?t[o]:e[a+1]);return i.t=e.t,i},ku={left:0,top:0},N0=function(e,t,n,i,r,a,o,l,c,u,d,f,h,p){Vn(e)&&(e=e(l)),Ri(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?Au("0"+e.substr(3),n):0));var _=h?h.time():0,m,g,x;if(h&&h.seek(0),isNaN(e)||(e=+e),hl(e))h&&(e=Oe.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,f,e)),o&&Cu(o,n,i,!0);else{Vn(t)&&(t=t(l));var b=(e||"0").split(" "),v,M,w,y;x=ti(t,l)||Ct,v=zs(x)||{},(!v||!v.left&&!v.top)&&Wi(x).display==="none"&&(y=x.style.display,x.style.display="block",v=zs(x),y?x.style.display=y:x.style.removeProperty("display")),M=Au(b[0],v[i.d]),w=Au(b[1]||"0",n),e=v[i.p]-c[i.p]-u+M+r-w,o&&Cu(o,w,i,n-w<20||o._isStart&&w>20),n-=n-w}if(p&&(l[p]=e||-.001,e<0&&(e=0)),a){var S=e+n,P=a._isStart;m="scroll"+i.d2,Cu(a,S,i,P&&S>20||!P&&(d?Math.max(Ct[m],Pi[m]):a.parentNode[m])<=S+1),d&&(c=zs(o),d&&(a.style[i.op.p]=c[i.op.p]-i.op.m-a._offset+_n))}return h&&x&&(m=zs(x),h.seek(f),g=zs(x),h._caScrollDist=m[i.p]-g[i.p],e=e/h._caScrollDist*f),h&&h.seek(_),h?e:Math.round(e)},Zb=/(webkit|moz|length|cssText|inset)/i,O0=function(e,t,n,i){if(e.parentNode!==t){var r=e.style,a,o;if(t===Ct){e._stOrig=r.cssText,o=Wi(e);for(a in o)!+a&&!Zb.test(a)&&o[a]&&typeof r[a]=="string"&&a!=="0"&&(r[a]=o[a]);r.top=n,r.left=i}else r.cssText=e._stOrig;Oe.core.getCache(e).uncache=1,t.appendChild(e)}},i_=function(e,t,n){var i=t,r=i;return function(a){var o=Math.round(e());return o!==i&&o!==r&&Math.abs(o-i)>3&&Math.abs(o-r)>3&&(a=o,n&&n()),r=i,i=Math.round(a),i}},Tu=function(e,t,n){var i={};i[t.p]="+="+n,Oe.set(e,i)},U0=function(e,t){var n=Fs(e,t),i="_scroll"+t.p2,r=function a(o,l,c,u,d){var f=a.tween,h=l.onComplete,p={};c=c||n();var _=i_(n,c,function(){f.kill(),a.tween=0});return d=u&&d||0,u=u||o-c,f&&f.kill(),l[i]=o,l.inherit=!1,l.modifiers=p,p[i]=function(){return _(c+u*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){ot.cache++,a.tween&&Hs()},l.onComplete=function(){a.tween=0,h&&h.call(f)},f=a.tween=Oe.to(e,l),f};return e[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},Mn(e,"wheel",n.wheelHandler),st.isTouch&&Mn(e,"touchmove",n.wheelHandler),r},st=(function(){function s(t,n){Ua||s.register(Oe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),ip(this),this.init(t,n)}var e=s.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!cl){this.update=this.refresh=this.kill=gs;return}n=P0(Ri(n)||hl(n)||n.nodeType?{trigger:n}:n,Su);var r=n,a=r.onUpdate,o=r.toggleClass,l=r.id,c=r.onToggle,u=r.onRefresh,d=r.scrub,f=r.trigger,h=r.pin,p=r.pinSpacing,_=r.invalidateOnRefresh,m=r.anticipatePin,g=r.onScrubComplete,x=r.onSnapComplete,b=r.once,v=r.snap,M=r.pinReparent,w=r.pinSpacer,y=r.containerAnimation,S=r.fastScrollEnd,P=r.preventOverlaps,C=n.horizontal||n.containerAnimation&&n.horizontal!==!1?zn:cn,D=!d&&d!==0,N=ti(n.scroller||dt),W=Oe.core.getCache(N),k=ta(N),G=("pinType"in n?n.pinType:Bs(N,"pinType")||k&&"fixed")==="fixed",L=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],I=D&&n.toggleActions.split(" "),V="markers"in n?n.markers:Su.markers,F=k?0:parseFloat(Wi(N)["border"+C.p2+Ha])||0,A=this,$=n.onRefreshInit&&function(){return n.onRefreshInit(A)},ce=Hb(N,k,C),Ie=Gb(N,k),K=0,fe=0,we=0,Te=Fs(N,C),pe,ke,We,De,Xe,Le,Q,ue,he,H,ge,qe,Ne,Ge,et,rt,z,ut,Qe,Ze,_e,vt,Fe,$e,R,T,q,oe,se,ye,Se,Y,te,me,O,ee,J,xe,de;if(A._startClamp=A._endClamp=!1,A._dir=C,m*=45,A.scroller=N,A.scroll=y?y.time.bind(y):Te,De=Te(),Sr&&Te.rec==null&&(Te.rec=De),A.vars=n,i=i||n.animation,"refreshPriority"in n&&(H0=1,n.refreshPriority===-9999&&(yl=A)),W.tweenScroll=W.tweenScroll||{top:U0(N,cn),left:U0(N,zn)},A.tweenTo=pe=W.tweenScroll[C.p],A.scrubDuration=function(ne){te=hl(ne)&&ne,te?Y?Y.duration(ne):Y=Oe.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:te,paused:!0,onComplete:function(){return g&&g(A)}}):(Y&&Y.progress(1).kill(),Y=0)},i&&(i.vars.lazy=!1,i._initted&&!A.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),A.animation=i.pause(),i.scrollTrigger=A,A.scrubDuration(d),ye=0,l||(l=i.vars.id)),v&&((!Kr(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in Ct.style&&Oe.set(k?[Ct,Pi]:N,{scrollBehavior:"auto"}),ot.forEach(function(ne){return Vn(ne)&&ne.target===(k?kt.scrollingElement||Pi:N)&&(ne.smooth=!1)}),We=Vn(v.snapTo)?v.snapTo:v.snapTo==="labels"?Wb(i):v.snapTo==="labelsDirectional"?Xb(i):v.directional!==!1?function(ne,Me){return pp(v.snapTo)(ne,Gn()-fe<500?0:Me.direction)}:Oe.utils.snap(v.snapTo),me=v.duration||{min:.1,max:2},me=Kr(me)?fl(me.min,me.max):fl(me,me),O=Oe.delayedCall(v.delay||te/2||.1,function(){var ne=Te(),Me=Gn()-fe<500,ie=pe.tween;if((Me||Math.abs(A.getVelocity())<10)&&!ie&&!Nu&&K!==ne){var Re=(ne-Le)/Ge,mt=i&&!D?i.totalProgress():Re,nt=Me?0:(mt-Se)/(Gn()-ll)*1e3||0,zt=Oe.utils.clamp(-Re,1-Re,Na(nt/2)*nt/.185),an=Re+(v.inertia===!1?0:zt),Ht,Lt,At=v,fn=At.onStart,Dt=At.onInterrupt,Dn=At.onComplete;if(Ht=We(an,A),hl(Ht)||(Ht=an),Lt=Math.max(0,Math.round(Le+Ht*Ge)),ne<=Q&&ne>=Le&&Lt!==ne){if(ie&&!ie._initted&&ie.data<=Na(Lt-ne))return;v.inertia===!1&&(zt=Ht-Re),pe(Lt,{duration:me(Na(Math.max(Na(an-mt),Na(Ht-mt))*.185/nt/.05||0)),ease:v.ease||"power3",data:Na(Lt-ne),onInterrupt:function(){return O.restart(!0)&&Dt&&Da(A,Dt)},onComplete:function(){A.update(),K=Te(),i&&!D&&(Y?Y.resetTo("totalProgress",Ht,i._tTime/i._tDur):i.progress(Ht)),ye=Se=i&&!D?i.totalProgress():A.progress,x&&x(A),Dn&&Da(A,Dn)}},ne,zt*Ge,Lt-ne-zt*Ge),fn&&Da(A,fn,pe.tween)}}else A.isActive&&K!==ne&&O.restart(!0)}).pause()),l&&(rp[l]=A),f=A.trigger=ti(f||h!==!0&&h),de=f&&f._gsap&&f._gsap.stRevert,de&&(de=de(A)),h=h===!0?f:ti(h),Ri(o)&&(o={targets:f,className:o}),h&&(p===!1||p===Vi||(p=!p&&h.parentNode&&h.parentNode.style&&Wi(h.parentNode).display==="flex"?!1:un),A.pin=h,ke=Oe.core.getCache(h),ke.spacer?et=ke.pinState:(w&&(w=ti(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),ke.spacerIsNative=!!w,w&&(ke.spacerState=wu(w))),ke.spacer=ut=w||kt.createElement("div"),ut.classList.add("pin-spacer"),l&&ut.classList.add("pin-spacer-"+l),ke.pinState=et=wu(h)),n.force3D!==!1&&Oe.set(h,{force3D:!0}),A.spacer=ut=ke.spacer,se=Wi(h),$e=se[p+C.os2],Ze=Oe.getProperty(h),_e=Oe.quickSetter(h,C.a,_n),Qf(h,ut,se),z=wu(h)),V){qe=Kr(V)?P0(V,k0):k0,H=Mu("scroller-start",l,N,C,qe,0),ge=Mu("scroller-end",l,N,C,qe,0,H),Qe=H["offset"+C.op.d2];var ve=ti(Bs(N,"content")||N);ue=this.markerStart=Mu("start",l,ve,C,qe,Qe,0,y),he=this.markerEnd=Mu("end",l,ve,C,qe,Qe,0,y),y&&(xe=Oe.quickSetter([ue,he],C.a,_n)),!G&&!(ns.length&&Bs(N,"fixedMarkers")===!0)&&(Vb(k?Ct:N),Oe.set([H,ge],{force3D:!0}),T=Oe.quickSetter(H,C.a,_n),oe=Oe.quickSetter(ge,C.a,_n))}if(y){var le=y.vars.onUpdate,be=y.vars.onUpdateParams;y.eventCallback("onUpdate",function(){A.update(0,0,1),le&&le.apply(y,be||[])})}if(A.previous=function(){return ht[ht.indexOf(A)-1]},A.next=function(){return ht[ht.indexOf(A)+1]},A.revert=function(ne,Me){if(!Me)return A.kill(!0);var ie=ne!==!1||!A.enabled,Re=Hn;ie!==A.isReverted&&(ie&&(ee=Math.max(Te(),A.scroll.rec||0),we=A.progress,J=i&&i.progress()),ue&&[ue,he,H,ge].forEach(function(mt){return mt.style.display=ie?"none":"block"}),ie&&(Hn=A,A.update(ie)),h&&(!M||!A.isActive)&&(ie?Yb(h,ut,et):Qf(h,ut,Wi(h),R)),ie||A.update(ie),Hn=Re,A.isReverted=ie)},A.refresh=function(ne,Me,ie,Re){if(!((Hn||!A.enabled)&&!Me)){if(h&&ne&&Xi){Mn(s,"scrollEnd",J0);return}!si&&$&&$(A),Hn=A,pe.tween&&!ie&&(pe.tween.kill(),pe.tween=0),Y&&Y.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(X){return X.vars.immediateRender&&X.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),A.isReverted||A.revert(!0,!0),A._subPinOffset=!1;var mt=ce(),nt=Ie(),zt=y?y.duration():_s(N,C),an=Ge<=.01||!Ge,Ht=0,Lt=Re||0,At=Kr(ie)?ie.end:n.end,fn=n.endTrigger||f,Dt=Kr(ie)?ie.start:n.start||(n.start===0||!f?0:h?"0 0":"0 100%"),Dn=A.pinnedContainer=n.pinnedContainer&&ti(n.pinnedContainer,A),Si=f&&Math.max(0,ht.indexOf(A))||0,Jt=Si,on,pn,Mi,va,mn,Qt,Fi,Go,Xc,or,E,B,Z;for(V&&Kr(ie)&&(B=Oe.getProperty(H,C.p),Z=Oe.getProperty(ge,C.p));Jt-- >0;)Qt=ht[Jt],Qt.end||Qt.refresh(0,1)||(Hn=A),Fi=Qt.pin,Fi&&(Fi===f||Fi===h||Fi===Dn)&&!Qt.isReverted&&(or||(or=[]),or.unshift(Qt),Qt.revert(!0,!0)),Qt!==ht[Jt]&&(Si--,Jt--);for(Vn(Dt)&&(Dt=Dt(A)),Dt=E0(Dt,"start",A),Le=N0(Dt,f,mt,C,Te(),ue,H,A,nt,F,G,zt,y,A._startClamp&&"_startClamp")||(h?-.001:0),Vn(At)&&(At=At(A)),Ri(At)&&!At.indexOf("+=")&&(~At.indexOf(" ")?At=(Ri(Dt)?Dt.split(" ")[0]:"")+At:(Ht=Au(At.substr(2),mt),At=Ri(Dt)?Dt:(y?Oe.utils.mapRange(0,y.duration(),y.scrollTrigger.start,y.scrollTrigger.end,Le):Le)+Ht,fn=f)),At=E0(At,"end",A),Q=Math.max(Le,N0(At||(fn?"100% 0":zt),fn,mt,C,Te()+Ht,he,ge,A,nt,F,G,zt,y,A._endClamp&&"_endClamp"))||-.001,Ht=0,Jt=Si;Jt--;)Qt=ht[Jt]||{},Fi=Qt.pin,Fi&&Qt.start-Qt._pinPush<=Le&&!y&&Qt.end>0&&(on=Qt.end-(A._startClamp?Math.max(0,Qt.start):Qt.start),(Fi===f&&Qt.start-Qt._pinPush<Le||Fi===Dn)&&isNaN(Dt)&&(Ht+=on*(1-Qt.progress)),Fi===h&&(Lt+=on));if(Le+=Ht,Q+=Ht,A._startClamp&&(A._startClamp+=Ht),A._endClamp&&!si&&(A._endClamp=Q||-.001,Q=Math.min(Q,_s(N,C))),Ge=Q-Le||(Le-=.01)&&.001,an&&(we=Oe.utils.clamp(0,1,Oe.utils.normalize(Le,Q,ee))),A._pinPush=Lt,ue&&Ht&&(on={},on[C.a]="+="+Ht,Dn&&(on[C.p]="-="+Te()),Oe.set([ue,he],on)),h&&!(sp&&A.end>=_s(N,C)))on=Wi(h),va=C===cn,Mi=Te(),vt=parseFloat(Ze(C.a))+Lt,!zt&&Q>1&&(E=(k?kt.scrollingElement||Pi:N).style,E={style:E,value:E["overflow"+C.a.toUpperCase()]},k&&Wi(Ct)["overflow"+C.a.toUpperCase()]!=="scroll"&&(E.style["overflow"+C.a.toUpperCase()]="scroll")),Qf(h,ut,on),z=wu(h),pn=zs(h,!0),Go=G&&Fs(N,va?zn:cn)(),p?(R=[p+C.os2,Ge+Lt+_n],R.t=ut,Jt=p===un?Lu(h,C)+Ge+Lt:0,Jt&&(R.push(C.d,Jt+_n),ut.style.flexBasis!=="auto"&&(ut.style.flexBasis=Jt+_n)),za(R),Dn&&ht.forEach(function(X){X.pin===Dn&&X.vars.pinSpacing!==!1&&(X._subPinOffset=!0)}),G&&Te(ee)):(Jt=Lu(h,C),Jt&&ut.style.flexBasis!=="auto"&&(ut.style.flexBasis=Jt+_n)),G&&(mn={top:pn.top+(va?Mi-Le:Go)+_n,left:pn.left+(va?Go:Mi-Le)+_n,boxSizing:"border-box",position:"fixed"},mn[Jr]=mn["max"+Ha]=Math.ceil(pn.width)+_n,mn[Qr]=mn["max"+fp]=Math.ceil(pn.height)+_n,mn[Vi]=mn[Vi+gl]=mn[Vi+pl]=mn[Vi+_l]=mn[Vi+ml]="0",mn[un]=on[un],mn[un+gl]=on[un+gl],mn[un+pl]=on[un+pl],mn[un+_l]=on[un+_l],mn[un+ml]=on[un+ml],rt=Kb(et,mn,M),si&&Te(0)),i?(Xc=i._initted,jf(1),i.render(i.duration(),!0,!0),Fe=Ze(C.a)-vt+Ge+Lt,q=Math.abs(Ge-Fe)>1,G&&q&&rt.splice(rt.length-2,2),i.render(0,!0,!0),Xc||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),jf(0)):Fe=Ge,E&&(E.value?E.style["overflow"+C.a.toUpperCase()]=E.value:E.style.removeProperty("overflow-"+C.a));else if(f&&Te()&&!y)for(pn=f.parentNode;pn&&pn!==Ct;)pn._pinOffset&&(Le-=pn._pinOffset,Q-=pn._pinOffset),pn=pn.parentNode;or&&or.forEach(function(X){return X.revert(!1,!0)}),A.start=Le,A.end=Q,De=Xe=si?ee:Te(),!y&&!si&&!Sr&&(De<ee&&Te(ee),A.scroll.rec=0),A.revert(!1,!0),fe=Gn(),O&&(K=-1,O.restart(!0)),Hn=0,i&&D&&(i._initted||J)&&i.progress()!==J&&i.progress(J||0,!0).render(i.time(),!0,!0),(an||we!==A.progress||y||_||i&&!i._initted)&&(i&&!D&&(i._initted||we||i.vars.immediateRender!==!1)&&i.totalProgress(y&&Le<-.001&&!we?Oe.utils.normalize(Le,Q,0):we,!0),A.progress=an||(De-Le)/Ge===we?0:we),h&&p&&(ut._pinOffset=Math.round(A.progress*Fe)),Y&&Y.invalidate(),isNaN(B)||(B-=Oe.getProperty(H,C.p),Z-=Oe.getProperty(ge,C.p),Tu(H,C,B),Tu(ue,C,B-(Re||0)),Tu(ge,C,Z),Tu(he,C,Z-(Re||0))),an&&!si&&A.update(),u&&!si&&!Ne&&(Ne=!0,u(A),Ne=!1)}},A.getVelocity=function(){return(Te()-Xe)/(Gn()-ll)*1e3||0},A.endAnimation=function(){ol(A.callbackAnimation),i&&(Y?Y.progress(1):i.paused()?D||ol(i,A.direction<0,1):ol(i,i.reversed()))},A.labelToScroll=function(ne){return i&&i.labels&&(Le||A.refresh()||Le)+i.labels[ne]/i.duration()*Ge||0},A.getTrailing=function(ne){var Me=ht.indexOf(A),ie=A.direction>0?ht.slice(0,Me).reverse():ht.slice(Me+1);return(Ri(ne)?ie.filter(function(Re){return Re.vars.preventOverlaps===ne}):ie).filter(function(Re){return A.direction>0?Re.end<=Le:Re.start>=Q})},A.update=function(ne,Me,ie){if(!(y&&!ie&&!ne)){var Re=si===!0?ee:A.scroll(),mt=ne?0:(Re-Le)/Ge,nt=mt<0?0:mt>1?1:mt||0,zt=A.progress,an,Ht,Lt,At,fn,Dt,Dn,Si;if(Me&&(Xe=De,De=y?Te():Re,v&&(Se=ye,ye=i&&!D?i.totalProgress():nt)),m&&h&&!Hn&&!yu&&Xi&&(!nt&&Le<Re+(Re-Xe)/(Gn()-ll)*m?nt=1e-4:nt===1&&Q>Re+(Re-Xe)/(Gn()-ll)*m&&(nt=.9999)),nt!==zt&&A.enabled){if(an=A.isActive=!!nt&&nt<1,Ht=!!zt&&zt<1,Dt=an!==Ht,fn=Dt||!!nt!=!!zt,A.direction=nt>zt?1:-1,A.progress=nt,fn&&!Hn&&(Lt=nt&&!zt?0:nt===1?1:zt===1?2:3,D&&(At=!Dt&&I[Lt+1]!=="none"&&I[Lt+1]||I[Lt],Si=i&&(At==="complete"||At==="reset"||At in i))),P&&(Dt||Si)&&(Si||d||!i)&&(Vn(P)?P(A):A.getTrailing(P).forEach(function(Mi){return Mi.endAnimation()})),D||(Y&&!Hn&&!yu?(Y._dp._time-Y._start!==Y._time&&Y.render(Y._dp._time-Y._start),Y.resetTo?Y.resetTo("totalProgress",nt,i._tTime/i._tDur):(Y.vars.totalProgress=nt,Y.invalidate().restart())):i&&i.totalProgress(nt,!!(Hn&&(fe||ne)))),h){if(ne&&p&&(ut.style[p+C.os2]=$e),!G)_e(ul(vt+Fe*nt));else if(fn){if(Dn=!ne&&nt>zt&&Q+1>Re&&Re+1>=_s(N,C),M)if(!ne&&(an||Dn)){var Jt=zs(h,!0),on=Re-Le;O0(h,Ct,Jt.top+(C===cn?on:0)+_n,Jt.left+(C===cn?0:on)+_n)}else O0(h,ut);za(an||Dn?rt:z),q&&nt<1&&an||_e(vt+(nt===1&&!Dn?Fe:0))}}v&&!pe.tween&&!Hn&&!yu&&O.restart(!0),o&&(Dt||b&&nt&&(nt<1||!Kf))&&xl(o.targets).forEach(function(Mi){return Mi.classList[an||b?"add":"remove"](o.className)}),a&&!D&&!ne&&a(A),fn&&!Hn?(D&&(Si&&(At==="complete"?i.pause().totalProgress(1):At==="reset"?i.restart(!0).pause():At==="restart"?i.restart(!0):i[At]()),a&&a(A)),(Dt||!Kf)&&(c&&Dt&&Da(A,c),L[Lt]&&Da(A,L[Lt]),b&&(nt===1?A.kill(!1,1):L[Lt]=0),Dt||(Lt=nt===1?1:3,L[Lt]&&Da(A,L[Lt]))),S&&!an&&Math.abs(A.getVelocity())>(hl(S)?S:2500)&&(ol(A.callbackAnimation),Y?Y.progress(1):ol(i,At==="reverse"?1:!nt,1))):D&&a&&!Hn&&a(A)}if(oe){var pn=y?Re/y.duration()*(y._caScrollDist||0):Re;T(pn+(H._isFlipped?1:0)),oe(pn)}xe&&xe(-Re/y.duration()*(y._caScrollDist||0))}},A.enable=function(ne,Me){A.enabled||(A.enabled=!0,Mn(N,"resize",dl),k||Mn(N,"scroll",Oa),$&&Mn(s,"refreshInit",$),ne!==!1&&(A.progress=we=0,De=Xe=K=Te()),Me!==!1&&A.refresh())},A.getTween=function(ne){return ne&&pe?pe.tween:Y},A.setPositions=function(ne,Me,ie,Re){if(y){var mt=y.scrollTrigger,nt=y.duration(),zt=mt.end-mt.start;ne=mt.start+zt*ne/nt,Me=mt.start+zt*Me/nt}A.refresh(!1,!1,{start:A0(ne,ie&&!!A._startClamp),end:A0(Me,ie&&!!A._endClamp)},Re),A.update()},A.adjustPinSpacing=function(ne){if(R&&ne){var Me=R.indexOf(C.d)+1;R[Me]=parseFloat(R[Me])+ne+_n,R[1]=parseFloat(R[1])+ne+_n,za(R)}},A.disable=function(ne,Me){if(ne!==!1&&A.revert(!0,!0),A.enabled&&(A.enabled=A.isActive=!1,Me||Y&&Y.pause(),ee=0,ke&&(ke.uncache=1),$&&Sn(s,"refreshInit",$),O&&(O.pause(),pe.tween&&pe.tween.kill()&&(pe.tween=0)),!k)){for(var ie=ht.length;ie--;)if(ht[ie].scroller===N&&ht[ie]!==A)return;Sn(N,"resize",dl),k||Sn(N,"scroll",Oa)}},A.kill=function(ne,Me){A.disable(ne,Me),Y&&!Me&&Y.kill(),l&&delete rp[l];var ie=ht.indexOf(A);ie>=0&&ht.splice(ie,1),ie===ii&&Ru>0&&ii--,ie=0,ht.forEach(function(Re){return Re.scroller===A.scroller&&(ie=1)}),ie||si||Sr||(A.scroll.rec=0),i&&(i.scrollTrigger=null,ne&&i.revert({kill:!1}),Me||i.kill()),ue&&[ue,he,H,ge].forEach(function(Re){return Re.parentNode&&Re.parentNode.removeChild(Re)}),yl===A&&(yl=0),h&&(ke&&(ke.uncache=1),ie=0,ht.forEach(function(Re){return Re.pin===h&&ie++}),ie||(ke.spacer=0)),n.onKill&&n.onKill(A)},ht.push(A),A.enable(!1,!1),de&&de(A),i&&i.add&&!Ge){var re=A.update;A.update=function(){A.update=re,ot.cache++,Le||Q||A.refresh()},Oe.delayedCall(.01,A.update),Ge=.01,Le=Q=0}else A.refresh();h&&$b()},s.register=function(n){return Ua||(Oe=n||q0(),X0()&&window.document&&s.enable(),Ua=cl),Ua},s.defaults=function(n){if(n)for(var i in n)Su[i]=n[i];return Su},s.disable=function(n,i){cl=0,ht.forEach(function(a){return a[i?"kill":"disable"](n)}),Sn(dt,"wheel",Oa),Sn(kt,"scroll",Oa),clearInterval(_u),Sn(kt,"touchcancel",gs),Sn(Ct,"touchstart",gs),vu(Sn,kt,"pointerdown,touchstart,mousedown",C0),vu(Sn,kt,"pointerup,touchend,mouseup",R0),Iu.kill(),xu(Sn);for(var r=0;r<ot.length;r+=3)bu(Sn,ot[r],ot[r+1]),bu(Sn,ot[r],ot[r+2])},s.enable=function(){if(dt=window,kt=document,Pi=kt.documentElement,Ct=kt.body,Oe){if(xl=Oe.utils.toArray,fl=Oe.utils.clamp,ip=Oe.core.context||gs,jf=Oe.core.suppressOverwrites||gs,cp=dt.history.scrollRestoration||"auto",ap=dt.pageYOffset||0,Oe.core.globals("ScrollTrigger",s),Ct){cl=1,Ba=document.createElement("div"),Ba.style.height="100vh",Ba.style.position="absolute",n_(),zb(),sn.register(Oe),s.isTouch=sn.isTouch,br=sn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),np=sn.isTouch===1,Mn(dt,"wheel",Oa),lp=[dt,kt,Pi,Ct],Oe.matchMedia?(s.matchMedia=function(u){var d=Oe.matchMedia(),f;for(f in u)d.add(f,u[f]);return d},Oe.addEventListener("matchMediaInit",function(){e_(),mp()}),Oe.addEventListener("matchMediaRevert",function(){return Q0()}),Oe.addEventListener("matchMedia",function(){Zr(0,1),ia("matchMedia")}),Oe.matchMedia().add("(orientation: portrait)",function(){return Jf(),Jf})):console.warn("Requires GSAP 3.11.0 or later"),Jf(),Mn(kt,"scroll",Oa);var n=Ct.hasAttribute("style"),i=Ct.style,r=i.borderTopStyle,a=Oe.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=zs(Ct),cn.m=Math.round(o.top+cn.sc())||0,zn.m=Math.round(o.left+zn.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(Ct.setAttribute("style",""),Ct.removeAttribute("style")),_u=setInterval(I0,250),Oe.delayedCall(.5,function(){return yu=0}),Mn(kt,"touchcancel",gs),Mn(Ct,"touchstart",gs),vu(Mn,kt,"pointerdown,touchstart,mousedown",C0),vu(Mn,kt,"pointerup,touchend,mouseup",R0),tp=Oe.utils.checkPrefix("transform"),Pu.push(tp),Ua=Gn(),Iu=Oe.delayedCall(.2,Zr).pause(),Fa=[kt,"visibilitychange",function(){var u=dt.innerWidth,d=dt.innerHeight;kt.hidden?(w0=u,T0=d):(w0!==u||T0!==d)&&dl()},kt,"DOMContentLoaded",Zr,dt,"load",Zr,dt,"resize",dl],xu(Mn),ht.forEach(function(u){return u.enable(0,1)}),l=0;l<ot.length;l+=3)bu(Sn,ot[l],ot[l+1]),bu(Sn,ot[l],ot[l+2])}else if(kt){var c=function u(){s.enable(),kt.removeEventListener("DOMContentLoaded",u)};kt.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(Kf=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(_u)||(_u=i)&&setInterval(I0,i),"ignoreMobileResize"in n&&(np=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(xu(Sn)||xu(Mn,n.autoRefreshEvents||"none"),G0=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=ti(n),a=ot.indexOf(r),o=ta(r);~a&&ot.splice(a,o?6:2),i&&(o?ns.unshift(dt,i,Ct,i,Pi,i):ns.unshift(r,i))},s.clearMatchMedia=function(n){ht.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var a=(Ri(n)?ti(n):n).getBoundingClientRect(),o=a[r?Jr:Qr]*i||0;return r?a.right-o>0&&a.left+o<dt.innerWidth:a.bottom-o>0&&a.top+o<dt.innerHeight},s.positionInViewport=function(n,i,r){Ri(n)&&(n=ti(n));var a=n.getBoundingClientRect(),o=a[r?Jr:Qr],l=i==null?o/2:i in Du?Du[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return r?(a.left+l)/dt.innerWidth:(a.top+l)/dt.innerHeight},s.killAll=function(n){if(ht.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=na.killAll||[];na={},i.forEach(function(r){return r()})}},s})();st.version="3.15.1";st.saveStyles=function(s){return s?xl(s).forEach(function(e){if(e&&e.style){var t=Ci.indexOf(e);t>=0&&Ci.splice(t,5),Ci.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Oe.core.getCache(e),ip())}}):Ci};st.revert=function(s,e){return mp(!s,e)};st.create=function(s,e){return new st(s,e)};st.refresh=function(s){return s?dl(!0):(Ua||st.register())&&Zr(!0)};st.update=function(s){return++ot.cache&&Hs(s===!0?2:0)};st.clearScrollMemory=t_;st.maxScroll=function(s,e){return _s(s,e?zn:cn)};st.getScrollFunc=function(s,e){return Fs(ti(s),e?zn:cn)};st.getById=function(s){return rp[s]};st.getAll=function(){return ht.filter(function(s){return s.vars.id!=="ScrollSmoother"})};st.isScrolling=function(){return!!Xi};st.snapDirectional=pp;st.addEventListener=function(s,e){var t=na[s]||(na[s]=[]);~t.indexOf(e)||t.push(e)};st.removeEventListener=function(s,e){var t=na[s],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};st.batch=function(s,e){var t=[],n={},i=e.interval||.016,r=e.batchMax||1e9,a=function(c,u){var d=[],f=[],h=Oe.delayedCall(i,function(){u(d,f),d=[],f=[]}).pause();return function(p){d.length||h.restart(!0),d.push(p.trigger),f.push(p),r<=d.length&&h.progress(1)}},o;for(o in e)n[o]=o.substr(0,2)==="on"&&Vn(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return Vn(r)&&(r=r(),Mn(st,"refresh",function(){return r=e.batchMax()})),xl(s).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,t.push(st.create(c))}),t};var F0=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},ep=function s(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(sn.isTouch?" pinch-zoom":""):"none",e===Pi&&s(Ct,t)},Eu={auto:1,scroll:1},Jb=function(e){var t=e.event,n=e.target,i=e.axis,r=(t.changedTouches?t.changedTouches[0]:t).target,a=r._gsap||Oe.core.getCache(r),o=Gn(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;r&&r!==Ct&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(Eu[(l=Wi(r)).overflowY]||Eu[l.overflowX]));)r=r.parentNode;a._isScroll=r&&r!==n&&!ta(r)&&(Eu[(l=Wi(r)).overflowY]||Eu[l.overflowX]),a._isScrollT=o}(a._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},s_=function(e,t,n,i){return sn.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&Jb,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&Mn(kt,sn.eventTypes[0],z0,!1,!0)},onDisable:function(){return Sn(kt,sn.eventTypes[0],z0,!0)}})},Qb=/(input|label|select|textarea)/i,B0,z0=function(e){var t=Qb.test(e.target.tagName);(t||B0)&&(e._gsapAllow=!0,B0=t)},eS=function(e){Kr(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,r=t.allowNestedScroll,a=t.onRelease,o,l,c=ti(e.target)||Pi,u=Oe.core.globals().ScrollSmoother,d=u&&u.get(),f=br&&(e.content&&ti(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),h=Fs(c,cn),p=Fs(c,zn),_=1,m=(sn.isTouch&&dt.visualViewport?dt.visualViewport.scale*dt.visualViewport.width:dt.outerWidth)/dt.innerWidth,g=0,x=Vn(i)?function(){return i(o)}:function(){return i||2.8},b,v,M=s_(c,e.type,!0,r),w=function(){return v=!1},y=gs,S=gs,P=function(){l=_s(c,cn),S=fl(br?1:0,l),n&&(y=fl(0,_s(c,zn))),b=ea},C=function(){f._gsap.y=ul(parseFloat(f._gsap.y)+h.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},D=function(){if(v){requestAnimationFrame(w);var V=ul(o.deltaY/2),F=S(h.v-V);if(f&&F!==h.v+h.offset){h.offset=F-h.v;var A=ul((parseFloat(f&&f._gsap.y)||0)-h.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+A+", 0, 1)",f._gsap.y=A+"px",h.cacheID=ot.cache,Hs()}return!0}h.offset&&C(),v=!0},N,W,k,G,L=function(){P(),N.isActive()&&N.vars.scrollY>l&&(h()>l?N.progress(1)&&h(l):N.resetTo("scrollY",l))};return f&&Oe.set(f,{y:"+=0"}),e.ignoreCheck=function(I){return br&&I.type==="touchmove"&&D(I)||_>1.05&&I.type!=="touchstart"||o.isGesturing||I.touches&&I.touches.length>1},e.onPress=function(){v=!1;var I=_;_=ul((dt.visualViewport&&dt.visualViewport.scale||1)/m),N.pause(),I!==_&&ep(c,_>1.01?!0:n?!1:"x"),W=p(),k=h(),P(),b=ea},e.onRelease=e.onGestureStart=function(I,V){if(h.offset&&C(),!V)G.restart(!0);else{ot.cache++;var F=x(),A,$;n&&(A=p(),$=A+F*.05*-I.velocityX/.227,F*=F0(p,A,$,_s(c,zn)),N.vars.scrollX=y($)),A=h(),$=A+F*.05*-I.velocityY/.227,F*=F0(h,A,$,_s(c,cn)),N.vars.scrollY=S($),N.invalidate().duration(F).play(.01),(br&&N.vars.scrollY>=l||A>=l-1)&&Oe.to({},{onUpdate:L,duration:F})}a&&a(I)},e.onWheel=function(){N._ts&&N.pause(),Gn()-g>1e3&&(b=0,g=Gn())},e.onChange=function(I,V,F,A,$){if(ea!==b&&P(),V&&n&&p(y(A[2]===V?W+(I.startX-I.x):p()+V-A[1])),F){h.offset&&C();var ce=$[2]===F,Ie=ce?k+I.startY-I.y:h()+F-$[1],K=S(Ie);ce&&Ie!==K&&(k+=K-Ie),h(K)}(F||V)&&Hs()},e.onEnable=function(){ep(c,n?!1:"x"),st.addEventListener("refresh",L),Mn(dt,"resize",L),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=p.smooth=!1),M.enable()},e.onDisable=function(){ep(c,!0),Sn(dt,"resize",L),st.removeEventListener("refresh",L),M.kill()},e.lockAxis=e.lockAxis!==!1,o=new sn(e),o.iOS=br,br&&!h()&&h(1),br&&Oe.ticker.add(gs),G=o._dc,N=Oe.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:i_(h,h(),function(){return N.pause()})},onUpdate:Hs,onComplete:G.vars.onComplete}),o};st.sort=function(s){if(Vn(s))return ht.sort(s);var e=dt.pageYOffset||0;return st.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+dt.innerHeight}),ht.sort(s||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};st.observe=function(s){return new sn(s)};st.normalizeScroll=function(s){if(typeof s=="undefined")return ni;if(s===!0&&ni)return ni.enable();if(s===!1){ni&&ni.kill(),ni=s;return}var e=s instanceof sn?s:eS(s);return ni&&ni.target===e.target&&ni.kill(),ta(e.target)&&(ni=e),e};st.core={_getVelocityProp:gu,_inputObserver:s_,_scrollers:ot,_proxies:ns,bridge:{ss:function(){Xi||ia("scrollStart"),Xi=Gn()},ref:function(){return Hn}}};q0()&&Oe.registerPlugin(st);Mt.registerPlugin(st);var tS={wps:["WPS","Welding Procedure Specification","Resep las tertulis: proses, elektroda, arus, tegangan, posisi, preheat, dll. Welder wajib ngikutin ini."],pqr:["PQR","Procedure Qualification Record","Bukti tes bahwa resep (WPS) itu memang menghasilkan las yang bagus: data aktual pengelasan + hasil uji."],wpq:["WPQ","Welder Performance Qualification","Bukti bahwa SI WELDER mampu ngelas sesuai prosedur, untuk proses & posisi tertentu. (Kamu sudah belajar ini di Paket 2.)"],itp:["ITP","Inspection and Test Plan","Daftar urutan pemeriksaan di proyek: apa yang dicek, kapan, pakai acuan apa, dan siapa yang wajib hadir (H/W/R/M)."],ncr:["NCR","Non-Conformance Report",'Laporan resmi kalau ada pekerjaan yang tidak sesuai persyaratan. Bukan "surat hukuman", tapi alat supaya masalah dibereskan & tercatat.'],qa:["QA","Quality Assurance","Sistem & prosedur untuk MENCEGAH masalah mutu. Fokus ke proses dan sistem."],qc:["QC","Quality Control","Kegiatan MEMERIKSA produk/pekerjaan apakah sesuai persyaratan. Inspeksi las = QC."],hold:["Hold point","Titik tahan","Pekerjaan WAJIB berhenti sampai inspeksi dilakukan dan dilepas (release) oleh pihak yang ditentukan."],witness:["Witness point","Titik saksi","Pihak terkait diundang menyaksikan. Kalau sudah dinotifikasi sesuai aturan dan tidak datang, pekerjaan boleh lanjut."],toe:["Toe","Kaki pertemuan","Garis pertemuan antara permukaan las dan base metal. Titik rawan konsentrasi tegangan."],leg:["Leg (z)","Kaki las fillet","Jarak dari root ke toe pada las fillet. Ukuran fillet di gambar biasanya pakai leg."],throat:["Throat (a)","Tebal leher las","Jarak terpendek dari root ke permukaan las (teoretis). Menentukan kekuatan las fillet."],undercut:["Undercut","Takik tepi","Parit di base metal di sepanjang toe las yang tidak terisi logam las."],porosity:["Porosity","Porositas","Rongga gas yang terperangkap dalam logam las."],overlap:["Overlap","","Logam las yang menumpang di atas base metal tanpa menyatu."],spatter:["Spatter","Percikan","Butiran logam las yang terlempar dan menempel di sekitar las."],arcstrike:["Arc strike","Bekas busur liar","Bekas busur las yang menyala di luar area las."],heatinput:["Heat input","Masukan panas","Energi panas per satuan panjang las (kJ/mm). Pengaruh ke sifat mekanik & distorsi."],preheat:["Preheat","Pemanasan awal","Memanaskan base metal sebelum mengelas sesuai WPS. Mengurangi risiko retak hidrogen."],interpass:["Interpass temperature","Suhu antar-lapis","Suhu base metal/las sebelum lapisan berikutnya dilas. Ada batas min (preheat) dan maks."],code:["Code","",'Dokumen aturan yang "wajib" dipakai kalau ditunjuk kontrak/regulasi. Contoh: AWS D1.1.'],standard:["Standard","","Dokumen kesepakatan teknis (metode, kriteria, istilah). Contoh: ISO 5817, ISO 6520-1."],spec:["Spesifikasi proyek","Project specification","Persyaratan khusus dari klien. Bisa lebih ketat dari code."],fatigue:["Fatigue","Kelelahan logam","Retak yang tumbuh pelan-pelan karena beban naik-turun berulang (ombak, getaran, mesin)."],brace:["Brace","Batang penguat","Pipa/batang yang menghubungkan kolom-kolom pada struktur offshore."],millcert:["Mill certificate","Sertifikat material","Sertifikat dari pabrik baja: komposisi kimia, sifat mekanik, nomor heat. (Paket 2.)"],trace:["Traceability","Ketertelusuran","Kemampuan melacak material/las sampai asal-usulnya: heat number, welder ID, WPS yang dipakai."],consumable:["Consumable","Bahan habis las","Elektroda, kawat, flux, gas pelindung."],ndt:["NDT","Non-Destructive Testing","Uji tanpa merusak: VT, PT, MT, UT, RT."],pwht:["PWHT","Post Weld Heat Treatment","Perlakuan panas setelah pengelasan untuk mengurangi tegangan sisa, kalau disyaratkan."],surveyor:["Surveyor kelas","","Petugas badan klasifikasi (mis. BKI) yang memeriksa kapal/struktur sesuai rules kelas."],shall:["shall / should / may","",'"shall" = wajib. "should" = disarankan. "may" = boleh. Bahasa code itu presisi!'],vt:["VT","Visual Testing","Inspeksi visual: metode NDT paling dasar dan paling banyak dipakai."],lux:["lx (lux)","Satuan iluminasi","Ukuran terang cahaya yang jatuh ke permukaan. Diukur pakai lux meter."]};function r_(){let s=document.createElement("div");s.className="gloss-pop",s.setAttribute("role","tooltip"),document.body.appendChild(s);let e=null;function t(i){let r=tS[i.dataset.t];if(!r)return;e=i,s.innerHTML=`<b>${r[0]}</b>${r[1]?`<i>${r[1]}</i><br>`:""}${r[2]}`;let a=i.getBoundingClientRect();s.classList.add("show");let o=s.offsetWidth,l=a.left+window.scrollX+a.width/2-o/2;l=Math.max(10,Math.min(l,window.scrollX+document.documentElement.clientWidth-o-10));let c=a.bottom+window.scrollY+8;a.bottom+s.offsetHeight+16>window.innerHeight&&(c=a.top+window.scrollY-s.offsetHeight-8),s.style.left=`${l}px`,s.style.top=`${c}px`}function n(){s.classList.remove("show"),e=null}document.querySelectorAll(".term").forEach(i=>{i.tabIndex=0,i.addEventListener("mouseenter",()=>t(i)),i.addEventListener("mouseleave",n),i.addEventListener("focus",()=>t(i)),i.addEventListener("blur",n),i.addEventListener("click",r=>{r.stopPropagation(),e===i?n():t(i)})}),document.addEventListener("click",n),window.addEventListener("scroll",()=>{e&&n()},{passive:!0})}function a_(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("reduced");return}Mt.utils.toArray(".reveal").forEach(e=>{Mt.to(e,{opacity:1,y:0,duration:.8,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 88%",once:!0}})}),Mt.utils.toArray("[data-stagger]").forEach(e=>{Mt.from(e.children,{opacity:0,y:30,duration:.6,stagger:.08,ease:"power2.out",scrollTrigger:{trigger:e,start:"top 85%",once:!0}})})}function o_(){let s=[...document.querySelectorAll(".chapter[id]")],e=document.querySelector(".chapter-nav"),t=document.querySelector(".progress-fill");e&&(e.innerHTML=s.map(i=>`<a href="#${i.id}" aria-label="${i.dataset.title}"><span>${i.dataset.title}</span></a>`).join(""));let n=e?[...e.querySelectorAll("a")]:[];if(s.forEach((i,r)=>{st.create({trigger:i,start:"top 55%",end:"bottom 55%",onToggle:a=>{a.isActive&&n.forEach((o,l)=>{o.classList.toggle("active",l===r),l<r&&o.classList.add("done")})}}),st.create({trigger:i,start:"bottom 95%",once:!0,onEnter:()=>yt(`read-${i.id}`,5,"",!0)})}),t){let i=()=>{let r=document.documentElement.scrollHeight-window.innerHeight;t.style.width=`${r>0?window.scrollY/r*100:0}%`};window.addEventListener("scroll",i,{passive:!0}),i()}}function l_(){let s=document.querySelector("[data-present]"),e=()=>[...document.querySelectorAll(".hero, .chapter, .sub, [data-stop]")];function t(){document.body.classList.toggle("present");let n=document.body.classList.contains("present");s&&s.setAttribute("aria-pressed",n),n&&document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{}),!n&&document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),setTimeout(()=>st.refresh(),300)}s==null||s.addEventListener("click",t),document.addEventListener("keydown",n=>{if(n.target.closest("input, textarea, select"))return;if(n.key==="p"||n.key==="P"){t();return}if(!document.body.classList.contains("present"))return;let i=e(),r=window.scrollY+70;if(["ArrowRight","PageDown"," "].includes(n.key)){let a=i.find(o=>o.getBoundingClientRect().top+window.scrollY>r+10);a&&(n.preventDefault(),window.scrollTo({top:a.getBoundingClientRect().top+window.scrollY-60,behavior:"smooth"}))}else if(["ArrowLeft","PageUp"].includes(n.key)){let a=[...i].reverse().find(o=>o.getBoundingClientRect().top+window.scrollY<r-10);a&&(n.preventDefault(),window.scrollTo({top:a.getBoundingClientRect().top+window.scrollY-60,behavior:"smooth"}))}})}function c_(){Mt.utils.toArray("svg [data-draw]").forEach(s=>{let e=s.getTotalLength?s.getTotalLength():300;s.style.strokeDasharray=e,s.style.strokeDashoffset=e,Mt.to(s,{strokeDashoffset:0,duration:1.4,ease:"power2.inOut",delay:+(s.dataset.draw||0),scrollTrigger:{trigger:s.closest("svg"),start:"top 80%",once:!0}})}),Mt.utils.toArray("svg [data-pop]").forEach(s=>{Mt.from(s,{opacity:0,scale:.6,transformOrigin:"50% 50%",duration:.5,delay:+(s.dataset.pop||0),ease:"back.out(2)",scrollTrigger:{trigger:s.closest("svg"),start:"top 80%",once:!0}})})}var Lr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Dr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Z_=0,em=1,J_=2;var Sc=1,Q_=2,Ao=3,Nr=0,In=1,li=2,ha=0,Co=1,Ro=2,tm=3,nm=4,ey=5;var da=100,ty=101,ny=102,iy=103,sy=104,ry=200,ay=201,oy=202,ly=203,im=204,sm=205,cy=206,uy=207,hy=208,dy=209,fy=210,py=211,my=212,gy=213,_y=214,ph=0,mh=1,gh=2,oo=3,_h=4,yh=5,xh=6,vh=7,Zh=0,yy=1,xy=2,Es=0,rm=1,am=2,om=3,Mc=4,lm=5,cm=6,um=7;var hm=300,fa=301,Po=302,Jh=303,Qh=304,bh=1e3,xs=1001,Sh=1002,Tn=1003,vy=1004;var wc=1005;var ai=1006,ed=1007;var nr=1008;var _i=1009,dm=1010,fm=1011,ko=1012,td=1013,os=1014,Zi=1015,ls=1016,nd=1017,id=1018,pa=1020,pm=35902,mm=35899,gm=1021,_m=1022,cs=1023,js=1026,ir=1027,sd=1028,rd=1029,Or=1030,ad=1031;var od=1033,Tc=33776,Ec=33777,Ac=33778,Cc=33779,ld=35840,cd=35841,ud=35842,hd=35843,dd=36196,fd=37492,pd=37496,md=37488,gd=37489,Rc=37490,_d=37491,yd=37808,xd=37809,vd=37810,bd=37811,Sd=37812,Md=37813,wd=37814,Td=37815,Ed=37816,Ad=37817,Cd=37818,Rd=37819,Pd=37820,kd=37821,Id=36492,Ld=36494,Dd=36495,Nd=36283,Od=36284,Pc=36285,Ud=36286;var Ul=2300,Mh=2301,dh=2302,Hp=2303,Gp=2400,Vp=2401,Wp=2402;var by=3200;var kc=0,Sy=1,sr="",qn="srgb",Fl="srgb-linear",Bl="linear",Rt="srgb";var fh=7680;var My=519,wy=512,Ty=513,Ey=514,ym=515,Ay=516,Cy=517,xm=518,vm=519,bm=35044;var Sm="300 es",$i=2e3,lo=2001;function nS(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function iS(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function zl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ry(){let s=zl("canvas");return s.style.display="block",s}var u_={},co=null;function Hl(...s){let e="THREE."+s.shift();co?co("log",e,...s):console.log(e,...s)}function Py(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ye(...s){s=Py(s);let e="THREE."+s.shift();if(co)co("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function je(...s){s=Py(s);let e="THREE."+s.shift();if(co)co("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Il(...s){let e=s.join(" ");e in u_||(u_[e]=!0,Ye(...s))}function ky(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Iy={[ph]:ph,[gh]:xh,[_h]:_h,[oo]:yh,[mh]:mh,[xh]:gh,[vh]:vh,[yh]:oo},as=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],h_=1234567,Ll=Math.PI/180,uo=180/Math.PI;function rr(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[s&255]+Wn[s>>8&255]+Wn[s>>16&255]+Wn[s>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function lt(s,e,t){return Math.max(e,Math.min(t,s))}function Mm(s,e){return(s%e+e)%e}function sS(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function rS(s,e,t){return s!==e?(t-s)/(e-s):0}function Dl(s,e,t){return(1-t)*s+t*e}function aS(s,e,t,n){return Dl(s,e,1-Math.exp(-t*n))}function oS(s,e=1){return e-Math.abs(Mm(s,e*2)-e)}function lS(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function cS(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function uS(s,e){return s+Math.floor(Math.random()*(e-s+1))}function hS(s,e){return s+Math.random()*(e-s)}function dS(s){return s*(.5-Math.random())}function fS(s){s!==void 0&&(h_=s);let e=h_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pS(s){return s*Ll}function mS(s){return s*uo}function gS(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function _S(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function wm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function yS(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),h=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*u,l*d,l*f,o*c);break;case"YZY":s.set(l*f,o*u,l*d,o*c);break;case"ZXZ":s.set(l*d,l*f,o*u,o*c);break;case"XZX":s.set(o*u,l*p,l*h,o*c);break;case"YXY":s.set(l*h,o*u,l*p,o*c);break;case"ZYZ":s.set(l*p,l*h,o*u,o*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Fd(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tm(s,e){if(e.constructor===Float32Array)return s;let t=Fd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Em(s,e){if(e.constructor===Float32Array)return s;let t=Fd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Am={DEG2RAD:Ll,RAD2DEG:uo,generateUUID:rr,clamp:lt,euclideanModulo:Mm,mapLinear:sS,inverseLerp:rS,lerp:Dl,damp:aS,pingpong:oS,smoothstep:lS,smootherstep:cS,randInt:uS,randFloat:hS,randFloatSpread:dS,seededRandom:fS,degToRad:pS,radToDeg:mS,isPowerOfTwo:gS,ceilPowerOfTwo:_S,floorPowerOfTwo:wm,setQuaternionFromProperEuler:yS,normalize:Em,denormalize:Tm},Lm=class Lm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lm.prototype.isVector2=!0;var ae=Lm,Di=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],f=r[a+0],h=r[a+1],p=r[a+2],_=r[a+3];if(d!==_||l!==f||c!==h||u!==p){let m=l*f+c*h+u*p+d*_;m<0&&(f=-f,h=-h,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),b=Math.sin(x);g=Math.sin(g*x)/b,o=Math.sin(o*x)/b,l=l*g+f*o,c=c*g+h*o,u=u*g+p*o,d=d*g+_*o}else{l=l*g+f*o,c=c*g+h*o,u=u*g+p*o,d=d*g+_*o;let x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[a],f=r[a+1],h=r[a+2],p=r[a+3];return e[t]=o*p+u*d+l*h-c*f,e[t+1]=l*p+u*f+c*d-o*h,e[t+2]=c*p+u*h+o*f-l*d,e[t+3]=u*p-o*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(r/2),f=l(n/2),h=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+o+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-i)*h}else if(n>o&&n>d){let h=2*Math.sqrt(1+n-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(i+a)/h,this._z=(r+c)/h}else if(o>d){let h=2*Math.sqrt(1+o-n-d);this._w=(r-c)/h,this._x=(i+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-n-o);this._w=(a-i)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dm=class Dm{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(d_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(d_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=i+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gp.copy(this).projectOnVector(e),this.sub(gp)}reflect(e){return this.sub(gp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dm.prototype.isVector3=!0;var U=Dm,gp=new U,d_=new Di,Nm=class Nm{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],p=n[8],_=i[0],m=i[3],g=i[6],x=i[1],b=i[4],v=i[7],M=i[2],w=i[5],y=i[8];return r[0]=a*_+o*x+l*M,r[3]=a*m+o*b+l*w,r[6]=a*g+o*v+l*y,r[1]=c*_+u*x+d*M,r[4]=c*m+u*b+d*w,r[7]=c*g+u*v+d*y,r[2]=f*_+h*x+p*M,r[5]=f*m+h*b+p*w,r[8]=f*g+h*v+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*r,h=c*r-a*l,p=t*d+n*f+i*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=d*_,e[1]=(i*c-u*n)*_,e[2]=(o*n-i*a)*_,e[3]=f*_,e[4]=(u*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=h*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Il("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_p.makeScale(e,t)),this}rotate(e){return Il("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_p.makeRotation(-e)),this}translate(e,t){return Il("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_p.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nm.prototype.isMatrix3=!0;var tt=Nm,_p=new tt,f_=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),p_=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xS(){let s={enabled:!0,workingColorSpace:Fl,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(i.r=Ys(i.r),i.g=Ys(i.g),i.b=Ys(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(i.r=ao(i.r),i.g=ao(i.g),i.b=ao(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===sr?Bl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Fl]:{primaries:e,whitePoint:n,transfer:Bl,toXYZ:f_,fromXYZ:p_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:f_,fromXYZ:p_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),s}var xt=xS();function Ys(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ao(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ga,wh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ga===void 0&&(Ga=zl("canvas")),Ga.width=e.width,Ga.height=e.height;let i=Ga.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ga}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=zl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ys(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ys(t[n]/255)*255):t[n]=Ys(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vS=0,ho=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vS++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(yp(i[a].image)):r.push(yp(i[a]))}else r=yp(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function yp(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?wh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var bS=0,xp=new U,oi=class s extends as{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=xs,i=xs,r=ai,a=nr,o=cs,l=_i,c=s.DEFAULT_ANISOTROPY,u=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bS++}),this.uuid=rr(),this.name="",this.source=new ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xp).x}get height(){return this.source.getSize(xp).y}get depth(){return this.source.getSize(xp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bh:e.x=e.x-Math.floor(e.x);break;case xs:e.x=e.x<0?0:1;break;case Sh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bh:e.y=e.y-Math.floor(e.y);break;case xs:e.y=e.y<0?0:1;break;case Sh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=hm;oi.DEFAULT_ANISOTROPY=1;var Om=class Om{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(h+1)/2,M=(g+1)/2,w=(u+f)/4,y=(d+_)/4,S=(p+m)/4;return b>v&&b>M?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=w/n,r=y/n):v>M?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=w/i,r=S/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=y/r,i=S/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-_)/x,this.z=(f-u)/x,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Om.prototype.isVector4=!0;var Vt=Om,Th=class extends as{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new oi({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ho(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ni=class extends Th{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gl=class extends oi{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eh=class extends oi{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Kh=class Kh{constructor(e,t,n,i,r,a,o,l,c,u,d,f,h,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,d,f,h,p,_,m)}set(e,t,n,i,r,a,o,l,c,u,d,f,h,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=h,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Va.setFromMatrixColumn(e,0).length(),r=1/Va.setFromMatrixColumn(e,1).length(),a=1/Va.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*u,h=a*d,p=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+p*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=p+h*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,h=l*d,p=c*u,_=c*d;t[0]=f+_*o,t[4]=p*o-h,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=h*o-p,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,h=l*d,p=c*u,_=c*d;t[0]=f-_*o,t[4]=-a*d,t[8]=p+h*o,t[1]=h+p*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,h=a*d,p=o*u,_=o*d;t[0]=l*u,t[4]=p*c-h,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=h*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,h=a*c,p=o*l,_=o*c;t[0]=l*u,t[4]=_-f*d,t[8]=p*d+h,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*d+p,t[10]=f-_*d}else if(e.order==="XZY"){let f=a*l,h=a*c,p=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+_,t[5]=a*u,t[9]=h*d-p,t[2]=p*d-h,t[6]=o*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(SS,e,MS)}lookAt(e,t,n){let i=this.elements;return ki.subVectors(e,t),ki.lengthSq()===0&&(ki.z=1),ki.normalize(),Mr.crossVectors(n,ki),Mr.lengthSq()===0&&(Math.abs(n.z)===1?ki.x+=1e-4:ki.z+=1e-4,ki.normalize(),Mr.crossVectors(n,ki)),Mr.normalize(),Ou.crossVectors(ki,Mr),i[0]=Mr.x,i[4]=Ou.x,i[8]=ki.x,i[1]=Mr.y,i[5]=Ou.y,i[9]=ki.y,i[2]=Mr.z,i[6]=Ou.z,i[10]=ki.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],p=n[2],_=n[6],m=n[10],g=n[14],x=n[3],b=n[7],v=n[11],M=n[15],w=i[0],y=i[4],S=i[8],P=i[12],C=i[1],D=i[5],N=i[9],W=i[13],k=i[2],G=i[6],L=i[10],I=i[14],V=i[3],F=i[7],A=i[11],$=i[15];return r[0]=a*w+o*C+l*k+c*V,r[4]=a*y+o*D+l*G+c*F,r[8]=a*S+o*N+l*L+c*A,r[12]=a*P+o*W+l*I+c*$,r[1]=u*w+d*C+f*k+h*V,r[5]=u*y+d*D+f*G+h*F,r[9]=u*S+d*N+f*L+h*A,r[13]=u*P+d*W+f*I+h*$,r[2]=p*w+_*C+m*k+g*V,r[6]=p*y+_*D+m*G+g*F,r[10]=p*S+_*N+m*L+g*A,r[14]=p*P+_*W+m*I+g*$,r[3]=x*w+b*C+v*k+M*V,r[7]=x*y+b*D+v*G+M*F,r[11]=x*S+b*N+v*L+M*A,r[15]=x*P+b*W+v*I+M*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],p=e[3],_=e[7],m=e[11],g=e[15],x=l*h-c*f,b=o*h-c*d,v=o*f-l*d,M=a*h-c*u,w=a*f-l*u,y=a*d-o*u;return t*(_*x-m*b+g*v)-n*(p*x-m*M+g*w)+i*(p*b-_*M+g*y)-r*(p*v-_*w+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],p=e[12],_=e[13],m=e[14],g=e[15],x=t*o-n*a,b=t*l-i*a,v=t*c-r*a,M=n*l-i*o,w=n*c-r*o,y=i*c-r*l,S=u*_-d*p,P=u*m-f*p,C=u*g-h*p,D=d*m-f*_,N=d*g-h*_,W=f*g-h*m,k=x*W-b*N+v*D+M*C-w*P+y*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return e[0]=(o*W-l*N+c*D)*G,e[1]=(i*N-n*W-r*D)*G,e[2]=(_*y-m*w+g*M)*G,e[3]=(f*w-d*y-h*M)*G,e[4]=(l*C-a*W-c*P)*G,e[5]=(t*W-i*C+r*P)*G,e[6]=(m*v-p*y-g*b)*G,e[7]=(u*y-f*v+h*b)*G,e[8]=(a*N-o*C+c*S)*G,e[9]=(n*C-t*N-r*S)*G,e[10]=(p*w-_*v+g*x)*G,e[11]=(d*v-u*w-h*x)*G,e[12]=(o*P-a*D-l*S)*G,e[13]=(t*D-n*P+i*S)*G,e[14]=(_*b-p*M-m*x)*G,e[15]=(u*M-d*b+f*x)*G,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,f=r*c,h=r*u,p=r*d,_=a*u,m=a*d,g=o*d,x=l*c,b=l*u,v=l*d,M=n.x,w=n.y,y=n.z;return i[0]=(1-(_+g))*M,i[1]=(h+v)*M,i[2]=(p-b)*M,i[3]=0,i[4]=(h-v)*w,i[5]=(1-(f+g))*w,i[6]=(m+x)*w,i[7]=0,i[8]=(p+b)*y,i[9]=(m-x)*y,i[10]=(1-(f+_))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Va.set(i[0],i[1],i[2]).length(),o=Va.set(i[4],i[5],i[6]).length(),l=Va.set(i[8],i[9],i[10]).length();r<0&&(a=-a),is.copy(this);let c=1/a,u=1/o,d=1/l;return is.elements[0]*=c,is.elements[1]*=c,is.elements[2]*=c,is.elements[4]*=u,is.elements[5]*=u,is.elements[6]*=u,is.elements[8]*=d,is.elements[9]*=d,is.elements[10]*=d,t.setFromRotationMatrix(is),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=$i,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===$i)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===lo)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=$i,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),h=-(n+i)/(n-i),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===$i)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===lo)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Kh.prototype.isMatrix4=!0;var St=Kh,Va=new U,is=new St,SS=new U(0,0,0),MS=new U(1,1,1),Mr=new U,Ou=new U,ki=new U,m_=new St,g_=new Di,bs=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],f=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return m_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(m_,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return g_.setFromEuler(this),this.setFromQuaternion(g_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bs.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wS=0,__=new U,Wa=new Di,Gs=new St,Uu=new U,bl=new U,TS=new U,ES=new Di,y_=new U(1,0,0),x_=new U(0,1,0),v_=new U(0,0,1),b_={type:"added"},AS={type:"removed"},Xa={type:"childadded",child:null},vp={type:"childremoved",child:null},Zt=class s extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wS++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new bs,n=new Di,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new St},normalMatrix:{value:new tt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wa.setFromAxisAngle(e,t),this.quaternion.multiply(Wa),this}rotateOnWorldAxis(e,t){return Wa.setFromAxisAngle(e,t),this.quaternion.premultiply(Wa),this}rotateX(e){return this.rotateOnAxis(y_,e)}rotateY(e){return this.rotateOnAxis(x_,e)}rotateZ(e){return this.rotateOnAxis(v_,e)}translateOnAxis(e,t){return __.copy(e).applyQuaternion(this.quaternion),this.position.add(__.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(y_,e)}translateY(e){return this.translateOnAxis(x_,e)}translateZ(e){return this.translateOnAxis(v_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Uu.copy(e):Uu.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),bl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gs.lookAt(bl,Uu,this.up):Gs.lookAt(Uu,bl,this.up),this.quaternion.setFromRotationMatrix(Gs),i&&(Gs.extractRotation(i.matrixWorld),Wa.setFromRotationMatrix(Gs),this.quaternion.premultiply(Wa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(b_),Xa.child=e,this.dispatchEvent(Xa),Xa.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(AS),vp.child=e,this.dispatchEvent(vp),vp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(b_),Xa.child=e,this.dispatchEvent(Xa),Xa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,e,TS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,ES,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),h=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zt.DEFAULT_UP=new U(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yi=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},CS={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(CS)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ly={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},Fu={h:0,s:0,l:0};function bp(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=xt.workingColorSpace){if(e=Mm(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=bp(a,r,e+1/3),this.g=bp(a,r,e),this.b=bp(a,r,e-1/3)}return xt.colorSpaceToWorking(this,i),this}setStyle(e,t=qn){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qn){let n=Ly[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qn){return xt.workingToColorSpace(Xn.copy(this),e),Math.round(lt(Xn.r*255,0,255))*65536+Math.round(lt(Xn.g*255,0,255))*256+Math.round(lt(Xn.b*255,0,255))}getHexString(e=qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Xn.copy(this),t);let n=Xn.r,i=Xn.g,r=Xn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=qn){xt.workingToColorSpace(Xn.copy(this),e);let t=Xn.r,n=Xn.g,i=Xn.b;return e!==qn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(Fu);let n=Dl(wr.h,Fu.h,t),i=Dl(wr.s,Fu.s,t),r=Dl(wr.l,Fu.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new Je;Je.NAMES=Ly;var la=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bs,this.environmentIntensity=1,this.environmentRotation=new bs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ss=new U,Vs=new U,Sp=new U,Ws=new U,qa=new U,$a=new U,S_=new U,Mp=new U,wp=new U,Tp=new U,Ep=new Vt,Ap=new Vt,Cp=new Vt,$s=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ss.subVectors(e,t),i.cross(ss);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ss.subVectors(i,t),Vs.subVectors(n,t),Sp.subVectors(e,t);let a=ss.dot(ss),o=ss.dot(Vs),l=ss.dot(Sp),c=Vs.dot(Vs),u=Vs.dot(Sp),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,h=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-h-p,p,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ws)===null?!1:Ws.x>=0&&Ws.y>=0&&Ws.x+Ws.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ws.x),l.addScaledVector(a,Ws.y),l.addScaledVector(o,Ws.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Ep.setScalar(0),Ap.setScalar(0),Cp.setScalar(0),Ep.fromBufferAttribute(e,t),Ap.fromBufferAttribute(e,n),Cp.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ep,r.x),a.addScaledVector(Ap,r.y),a.addScaledVector(Cp,r.z),a}static isFrontFacing(e,t,n,i){return ss.subVectors(n,t),Vs.subVectors(e,t),ss.cross(Vs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ss.subVectors(this.c,this.b),Vs.subVectors(this.a,this.b),ss.cross(Vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;qa.subVectors(i,n),$a.subVectors(r,n),Mp.subVectors(e,n);let l=qa.dot(Mp),c=$a.dot(Mp);if(l<=0&&c<=0)return t.copy(n);wp.subVectors(e,i);let u=qa.dot(wp),d=$a.dot(wp);if(u>=0&&d<=u)return t.copy(i);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(qa,a);Tp.subVectors(e,r);let h=qa.dot(Tp),p=$a.dot(Tp);if(p>=0&&h<=p)return t.copy(r);let _=h*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector($a,o);let m=u*p-h*d;if(m<=0&&d-u>=0&&h-p>=0)return S_.subVectors(r,i),o=(d-u)/(d-u+(h-p)),t.copy(i).addScaledVector(S_,o);let g=1/(m+_+f);return a=_*g,o=f*g,t.copy(n).addScaledVector(qa,a).addScaledVector($a,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ss=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rs):rs.fromBufferAttribute(r,a),rs.applyMatrix4(e.matrixWorld),this.expandByPoint(rs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bu.copy(n.boundingBox)),Bu.applyMatrix4(e.matrixWorld),this.union(Bu)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rs),rs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sl),zu.subVectors(this.max,Sl),Ya.subVectors(e.a,Sl),ja.subVectors(e.b,Sl),Ka.subVectors(e.c,Sl),Tr.subVectors(ja,Ya),Er.subVectors(Ka,ja),sa.subVectors(Ya,Ka);let t=[0,-Tr.z,Tr.y,0,-Er.z,Er.y,0,-sa.z,sa.y,Tr.z,0,-Tr.x,Er.z,0,-Er.x,sa.z,0,-sa.x,-Tr.y,Tr.x,0,-Er.y,Er.x,0,-sa.y,sa.x,0];return!Rp(t,Ya,ja,Ka,zu)||(t=[1,0,0,0,1,0,0,0,1],!Rp(t,Ya,ja,Ka,zu))?!1:(Hu.crossVectors(Tr,Er),t=[Hu.x,Hu.y,Hu.z],Rp(t,Ya,ja,Ka,zu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xs=[new U,new U,new U,new U,new U,new U,new U,new U],rs=new U,Bu=new Ss,Ya=new U,ja=new U,Ka=new U,Tr=new U,Er=new U,sa=new U,Sl=new U,zu=new U,Hu=new U,ra=new U;function Rp(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ra.fromArray(s,r);let o=i.x*Math.abs(ra.x)+i.y*Math.abs(ra.y)+i.z*Math.abs(ra.z),l=e.dot(ra),c=t.dot(ra),u=n.dot(ra);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var hn=new U,Gu=new ae,RS=0,gi=class extends as{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:RS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bm,this.updateRanges=[],this.gpuType=Zi,this.version=0,this._normalizationScale=e!==void 0?Fd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gu.fromBufferAttribute(this,t),Gu.applyMatrix3(e),this.setXY(t,Gu.x,Gu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Em(e,this.array)}};var Vl=class extends gi{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wl=class extends gi{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends gi{constructor(e,t,n){super(new Float32Array(e),t,n)}},PS=new Ss,Ml=new U,Pp=new U,Ms=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):PS.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ml.subVectors(e,this.center);let t=Ml.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ml,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ml.copy(e.center).add(Pp)),this.expandByPoint(Ml.copy(e.center).sub(Pp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kS=0,qi=new St,kp=new Zt,Za=new U,Ii=new Ss,wl=new Ss,wn=new U,Wt=class s extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kS++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nS(e)?Wl:Vl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qi.makeRotationFromQuaternion(e),this.applyMatrix4(qi),this}rotateX(e){return qi.makeRotationX(e),this.applyMatrix4(qi),this}rotateY(e){return qi.makeRotationY(e),this.applyMatrix4(qi),this}rotateZ(e){return qi.makeRotationZ(e),this.applyMatrix4(qi),this}translate(e,t,n){return qi.makeTranslation(e,t,n),this.applyMatrix4(qi),this}scale(e,t,n){return qi.makeScale(e,t,n),this.applyMatrix4(qi),this}lookAt(e){return kp.lookAt(e),kp.updateMatrix(),this.applyMatrix4(kp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Za).negate(),this.translate(Za.x,Za.y,Za.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Ii.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];wl.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(Ii.min,wl.min),Ii.expandByPoint(wn),wn.addVectors(Ii.max,wl.max),Ii.expandByPoint(wn)):(Ii.expandByPoint(wl.min),Ii.expandByPoint(wl.max))}Ii.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)wn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(wn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)wn.fromBufferAttribute(o,c),l&&(Za.fromBufferAttribute(e,c),wn.add(Za)),i=Math.max(i,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new U,l[P]=new U;let u=new U,d=new U,f=new U,h=new ae,p=new ae,_=new ae,m=new U,g=new U;function x(P,C,D){c[P]=c[C]=c[D]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),f.fromBufferAttribute(n,D),h.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),_.fromBufferAttribute(r,D),d.sub(u),f.sub(u),p.sub(h),_.sub(h);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(N),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(N),o[P].add(m),o[C].add(m),o[D].add(m),l[P].add(g),l[C].add(g),l[D].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,C=b.length;P<C;++P){let D=b[P],N=D.start,W=D.count;for(let k=N,G=N+W;k<G;k+=3)x(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let v=new U,M=new U,w=new U,y=new U;function S(P){w.fromBufferAttribute(i,P),y.copy(w);let C=o[P];v.copy(C),v.sub(w.multiplyScalar(w.dot(C))).normalize(),M.crossVectors(y,C);let N=M.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,N)}for(let P=0,C=n.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,d=new U;if(e)for(let f=0,h=e.count;f<h;f+=3){let p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),h=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?h=l[_]*o.data.stride+o.offset:h=l[_]*u;for(let g=0;g<u;g++)f[p++]=c[h++]}return new gi(f,u,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=e(f,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ah=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bm,this.updateRanges=[],this.version=0,this.uuid=rr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=M_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=M_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function M_(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=rr()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var ri=new U,Xl=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Fd(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Hl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new gi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Hl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Em(e,this.data.array)}},Ip=new U,IS=new U,LS=new tt,Li=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ip.subVectors(n,t).cross(IS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Ip),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||LS.getNormalMatrix(e),i=this.coplanarPoint(Ip).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},DS=0,ji=class extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:DS++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=Co,this.side=Nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=im,this.blendDst=sm,this.blendEquation=da,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=My,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fh,this.stencilZFail=fh,this.stencilZPass=fh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mo=class extends ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ja,Tl=new U,Qa=new U,eo=new U,to=new ae,El=new ae,Dy=new St,Vu=new U,Al=new U,Wu=new U,w_=new ae,Lp=new ae,T_=new ae,ql=class extends Zt{constructor(e=new mo){if(super(),this.isSprite=!0,this.type="Sprite",Ja===void 0){Ja=new Wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ah(t,5);Ja.setIndex([0,1,2,0,2,3]),Ja.setAttribute("position",new Xl(n,3,0,!1)),Ja.setAttribute("uv",new Xl(n,2,3,!1))}this.geometry=Ja,this.material=e,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qa.setFromMatrixScale(this.matrixWorld),Dy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),eo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qa.multiplyScalar(-eo.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Xu(Vu.set(-.5,-.5,0),eo,a,Qa,i,r),Xu(Al.set(.5,-.5,0),eo,a,Qa,i,r),Xu(Wu.set(.5,.5,0),eo,a,Qa,i,r),w_.set(0,0),Lp.set(1,0),T_.set(1,1);let o=e.ray.intersectTriangle(Vu,Al,Wu,!1,Tl);if(o===null&&(Xu(Al.set(-.5,.5,0),eo,a,Qa,i,r),Lp.set(0,1),o=e.ray.intersectTriangle(Vu,Wu,Al,!1,Tl),o===null))return;let l=e.ray.origin.distanceTo(Tl);l<e.near||l>e.far||t.push({distance:l,point:Tl.clone(),uv:$s.getInterpolation(Tl,Vu,Al,Wu,w_,Lp,T_,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Xu(s,e,t,n,i,r){to.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(El.x=r*to.x-i*to.y,El.y=i*to.x+r*to.y):El.copy(to),s.copy(e),s.x+=El.x,s.y+=El.y,s.applyMatrix4(Dy)}var qs=new U,Dp=new U,qu=new U,$u=new U,Ks=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qs.copy(this.origin).addScaledVector(this.direction,t),qs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Dp.copy(e).add(t).multiplyScalar(.5),qu.copy(t).sub(e).normalize(),$u.copy(this.origin).sub(Dp);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qu),o=$u.dot(this.direction),l=-$u.dot(qu),c=$u.lengthSq(),u=Math.abs(1-a*a),d,f,h,p;if(u>0)if(d=a*l-o,f=a*o-l,p=r*u,d>=0)if(f>=-p)if(f<=p){let _=1/u;d*=_,f*=_,h=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),h=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Dp).addScaledVector(qu,f),h}intersectSphere(e,t){if(e.radius<0)return null;qs.subVectors(e.center,this.origin);let n=qs.dot(this.direction),i=qs.dot(qs)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,qs)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,f=e.y-a.y,h=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=n.x-a.x,x=n.y-a.y,b=n.z-a.z,v=Math.abs(l),M=Math.abs(c),w=Math.abs(u),y,S,P,C,D,N,W,k,G,L,I,V;if(v>=M&&v>=w?(P=l,N=d,G=p,V=g,l>=0?(y=c,S=u,C=f,D=h,W=_,k=m,L=x,I=b):(y=u,S=c,C=h,D=f,W=m,k=_,L=b,I=x)):M>=w?(P=c,N=f,G=_,V=x,c>=0?(y=u,S=l,C=h,D=d,W=m,k=p,L=b,I=g):(y=l,S=u,C=d,D=h,W=p,k=m,L=g,I=b)):(P=u,N=h,G=m,V=b,u>=0?(y=l,S=c,C=d,D=f,W=p,k=_,L=g,I=x):(y=c,S=l,C=f,D=d,W=_,k=p,L=x,I=g)),P===0)return null;let F=y/P,A=S/P,$=1/P,ce=C-F*N,Ie=D-A*N,K=W-F*G,fe=k-A*G,we=L-F*V,Te=I-A*V,pe=we*fe-Te*K,ke=ce*Te-Ie*we,We=K*Ie-fe*ce;if(i){if(pe<0||ke<0||We<0)return null}else if((pe<0||ke<0||We<0)&&(pe>0||ke>0||We>0))return null;let De=pe+ke+We;if(De===0)return null;let Xe=$*(pe*N+ke*G+We*V);return(De>0?Xe<0:Xe>0)?null:this.at(Xe/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zs=class extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},E_=new St,aa=new Ks,Yu=new Ms,A_=new U,ju=new U,Ku=new U,Zu=new U,Np=new U,Ju=new U,C_=new U,Qu=new U,Ke=class extends Zt{constructor(e=new Wt,t=new Zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Ju.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(Np.fromBufferAttribute(d,e),a?Ju.addScaledVector(Np,u):Ju.addScaledVector(Np.sub(t),u))}t.add(Ju)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yu.copy(n.boundingSphere),Yu.applyMatrix4(r),aa.copy(e.ray).recast(e.near),!(Yu.containsPoint(aa.origin)===!1&&(aa.intersectSphere(Yu,A_)===null||aa.origin.distanceToSquared(A_)>(e.far-e.near)**2))&&(E_.copy(r).invert(),aa.copy(e.ray).applyMatrix4(E_),!(n.boundingBox!==null&&aa.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,aa)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=a[m.materialIndex],x=Math.max(m.start,h.start),b=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let v=x,M=b;v<M;v+=3){let w=o.getX(v),y=o.getX(v+1),S=o.getX(v+2);i=eh(this,g,e,n,c,u,d,w,y,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let m=p,g=_;m<g;m+=3){let x=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);i=eh(this,a,e,n,c,u,d,x,b,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=a[m.materialIndex],x=Math.max(m.start,h.start),b=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=x,M=b;v<M;v+=3){let w=v,y=v+1,S=v+2;i=eh(this,g,e,n,c,u,d,w,y,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let m=p,g=_;m<g;m+=3){let x=m,b=m+1,v=m+2;i=eh(this,a,e,n,c,u,d,x,b,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function NS(s,e,t,n,i,r,a,o){let l;if(e.side===In?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Nr,o),l===null)return null;Qu.copy(o),Qu.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Qu);return c<t.near||c>t.far?null:{distance:c,point:Qu.clone(),object:s}}function eh(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,ju),s.getVertexPosition(l,Ku),s.getVertexPosition(c,Zu);let u=NS(s,e,t,n,ju,Ku,Zu,C_);if(u){let d=new U;$s.getBarycoord(C_,ju,Ku,Zu,d),i&&(u.uv=$s.getInterpolatedAttribute(i,o,l,c,d,new ae)),r&&(u.uv1=$s.getInterpolatedAttribute(r,o,l,c,d,new ae)),a&&(u.normal=$s.getInterpolatedAttribute(a,o,l,c,d,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};$s.getNormal(ju,Ku,Zu,f.normal),u.face=f,u.barycoord=d}return u}var $l=class extends oi{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Tn,u=Tn,d,f){super(null,a,o,l,c,u,i,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yl=class extends gi{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},no=new St,R_=new St,th=[],P_=new Ss,OS=new St,Cl=new Ke,Rl=new Ms,jl=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,OS)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ss),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,no),P_.copy(e.boundingBox).applyMatrix4(no),this.boundingBox.union(P_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,no),Rl.copy(e.boundingSphere).applyMatrix4(no),this.boundingSphere.union(Rl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Cl.geometry=this.geometry,Cl.material=this.material,Cl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rl.copy(this.boundingSphere),Rl.applyMatrix4(n),e.ray.intersectsSphere(Rl)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,no),R_.multiplyMatrices(n,no),Cl.matrixWorld=R_,Cl.raycast(e,th);for(let a=0,o=th.length;a<o;a++){let l=th[a];l.instanceId=r,l.object=this,t.push(l)}th.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $l(new Float32Array(i*this.count),i,this.count,sd,Zi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},oa=new Ms,US=new ae(.5,.5),nh=new U,Cr=class{constructor(e=new Li,t=new Li,n=new Li,i=new Li,r=new Li,a=new Li){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$i,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],h=r[7],p=r[8],_=r[9],m=r[10],g=r[11],x=r[12],b=r[13],v=r[14],M=r[15];if(i[0].setComponents(c-a,h-u,g-p,M-x).normalize(),i[1].setComponents(c+a,h+u,g+p,M+x).normalize(),i[2].setComponents(c+o,h+d,g+_,M+b).normalize(),i[3].setComponents(c-o,h-d,g-_,M-b).normalize(),n)i[4].setComponents(l,f,m,v).normalize(),i[5].setComponents(c-l,h-f,g-m,M-v).normalize();else if(i[4].setComponents(c-l,h-f,g-m,M-v).normalize(),t===$i)i[5].setComponents(c+l,h+f,g+m,M+v).normalize();else if(t===lo)i[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oa)}intersectsSprite(e){oa.center.set(0,0,0);let t=US.distanceTo(e.center);return oa.radius=.7071067811865476+t,oa.applyMatrix4(e.matrixWorld),this.intersectsSphere(oa)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(nh.x=i.normal.x>0?e.max.x:e.min.x,nh.y=i.normal.y>0?e.max.y:e.min.y,nh.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(nh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},k_=new St,Ch=class s{constructor(){this.coordinateSystem=$i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];k_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Cr),n[i].setFromProjectionMatrix(k_,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Cr),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var go=class extends ji{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rh=new U,Ph=new U,I_=new St,Pl=new Ks,ih=new Ms,Op=new U,L_=new U,Kl=class extends Zt{constructor(e=new Wt,t=new go){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Rh.fromBufferAttribute(t,i-1),Ph.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Rh.distanceTo(Ph);e.setAttribute("lineDistance",new at(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ih.copy(n.boundingSphere),ih.applyMatrix4(i),ih.radius+=r,e.ray.intersectsSphere(ih)===!1)return;I_.copy(i).invert(),Pl.copy(e.ray).applyMatrix4(I_);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let h=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=h,m=p-1;_<m;_+=c){let g=u.getX(_),x=u.getX(_+1),b=sh(this,e,Pl,l,g,x,_);b&&t.push(b)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(h),g=sh(this,e,Pl,l,_,m,p-1);g&&t.push(g)}}else{let h=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=h,m=p-1;_<m;_+=c){let g=sh(this,e,Pl,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=sh(this,e,Pl,l,p-1,h,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sh(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Rh.fromBufferAttribute(o,i),Ph.fromBufferAttribute(o,r),t.distanceSqToSegment(Rh,Ph,Op,L_)>n)return;Op.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Op);if(!(c<e.near||c>e.far))return{distance:c,point:L_.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var _o=class extends ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},D_=new St,Xp=new Ks,rh=new Ms,ah=new U,Zl=class extends Zt{constructor(e=new Wt,t=new _o){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rh.copy(n.boundingSphere),rh.applyMatrix4(i),rh.radius+=r,e.ray.intersectsSphere(rh)===!1)return;D_.copy(i).invert(),Xp.copy(e.ray).applyMatrix4(D_);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let p=f,_=h;p<_;p++){let m=c.getX(p);ah.fromBufferAttribute(d,m),N_(ah,m,l,i,e,t,this)}}else{let f=Math.max(0,a.start),h=Math.min(d.count,a.start+a.count);for(let p=f,_=h;p<_;p++)ah.fromBufferAttribute(d,p),N_(ah,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function N_(s,e,t,n,i,r,a){let o=Xp.distanceSqToPoint(s);if(o<t){let l=new U;Xp.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Jl=class extends oi{constructor(e=[],t=fa,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yo=class extends oi{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Js=class extends oi{constructor(e,t,n=os,i,r,a,o=Tn,l=Tn,c,u=js,d=1){if(u!==js&&u!==ir)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ql=class extends Js{constructor(e,t=os,n=fa,i,r,a=Tn,o=Tn,l,c=js){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ec=class extends oi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ki=class s extends Wt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2));function p(_,m,g,x,b,v,M,w,y,S,P){let C=v/y,D=M/S,N=v/2,W=M/2,k=w/2,G=y+1,L=S+1,I=0,V=0,F=new U;for(let A=0;A<L;A++){let $=A*D-W;for(let ce=0;ce<G;ce++){let Ie=ce*C-N;F[_]=Ie*x,F[m]=$*b,F[g]=k,c.push(F.x,F.y,F.z),F[_]=0,F[m]=0,F[g]=w>0?1:-1,u.push(F.x,F.y,F.z),d.push(ce/y),d.push(1-A/S),I+=1}}for(let A=0;A<S;A++)for(let $=0;$<y;$++){let ce=f+$+G*A,Ie=f+$+G*(A+1),K=f+($+1)+G*(A+1),fe=f+($+1)+G*A;l.push(ce,Ie,fe),l.push(Ie,K,fe),V+=6}o.addGroup(h,V,P),h+=V,f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var tc=class s extends Wt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,u=new ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let h=n+d/t*i;c.x=e*Math.cos(h),c.y=e*Math.sin(h),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xo=class s extends Wt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],f=[],h=[],p=0,_=[],m=n/2,g=0;x(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(h,2));function x(){let v=new U,M=new U,w=0,y=(t-e)/n;for(let S=0;S<=r;S++){let P=[],C=S/r,D=C*(t-e)+e;for(let N=0;N<=i;N++){let W=N/i,k=W*l+o,G=Math.sin(k),L=Math.cos(k);M.x=D*G,M.y=-C*n+m,M.z=D*L,d.push(M.x,M.y,M.z),v.set(G,y,L).normalize(),f.push(v.x,v.y,v.z),h.push(W,1-C),P.push(p++)}_.push(P)}for(let S=0;S<i;S++)for(let P=0;P<r;P++){let C=_[P][S],D=_[P+1][S],N=_[P+1][S+1],W=_[P][S+1];(e>0||P!==0)&&(u.push(C,D,W),w+=3),(t>0||P!==r-1)&&(u.push(D,N,W),w+=3)}c.addGroup(g,w,0),g+=w}function b(v){let M=p,w=new ae,y=new U,S=0,P=v===!0?e:t,C=v===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,m*C,0),f.push(0,C,0),h.push(.5,.5),p++;let D=p;for(let N=0;N<=i;N++){let k=N/i*l+o,G=Math.cos(k),L=Math.sin(k);y.x=P*L,y.y=m*C,y.z=P*G,d.push(y.x,y.y,y.z),f.push(0,C,0),w.x=G*.5+.5,w.y=L*.5*C+.5,h.push(w.x,w.y),p++}for(let N=0;N<i;N++){let W=M+N,k=D+N;v===!0?u.push(k,k+1,W):u.push(k+1,k,W),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],f=n[i+1]-u,h=(a-u)/f;return(i+h)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new ae:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],r=[],a=[],o=new U,l=new St;for(let h=0;h<=e;h++){let p=h/e;i[h]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(i[h-1],i[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(lt(i[h-1].dot(i[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,p))}a[h].crossVectors(i[h],r[h])}if(t===!0){let h=Math.acos(lt(r[0].dot(r[e]),-1,1));h/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],h*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},vo=class extends Oi{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kh=class extends vo{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Cm(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,h*=u,i(a,o,f,h)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var O_=new U,U_=new U,Up=new Cm,Fp=new Cm,Bp=new Cm,Qs=class extends Oi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(U_.subVectors(i[0],i[1]).add(i[0]),c=U_);let d=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(O_.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=O_),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Up.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,p,_,m),Fp.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,p,_,m),Bp.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(Up.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Fp.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Bp.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(Up.calc(l),Fp.calc(l),Bp.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function F_(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function FS(s,e){let t=1-s;return t*t*e}function BS(s,e){return 2*(1-s)*s*e}function zS(s,e){return s*s*e}function Nl(s,e,t,n){return FS(s,e)+BS(s,t)+zS(s,n)}function HS(s,e){let t=1-s;return t*t*t*e}function GS(s,e){let t=1-s;return 3*t*t*s*e}function VS(s,e){return 3*(1-s)*s*s*e}function WS(s,e){return s*s*s*e}function Ol(s,e,t,n,i){return HS(s,e)+GS(s,t)+VS(s,n)+WS(s,i)}var nc=class extends Oi{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ol(e,i.x,r.x,a.x,o.x),Ol(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ih=class extends Oi{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ol(e,i.x,r.x,a.x,o.x),Ol(e,i.y,r.y,a.y,o.y),Ol(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends Oi{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lh=class extends Oi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Oi{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Nl(e,i.x,r.x,a.x),Nl(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rc=class extends Oi{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Nl(e,i.x,r.x,a.x),Nl(e,i.y,r.y,a.y),Nl(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends Oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(F_(o,l.x,c.x,u.x,d.x),F_(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}},Dh=Object.freeze({__proto__:null,ArcCurve:kh,CatmullRomCurve3:Qs,CubicBezierCurve:nc,CubicBezierCurve3:Ih,EllipseCurve:vo,LineCurve:ic,LineCurve3:Lh,QuadraticBezierCurve:sc,QuadraticBezierCurve3:rc,SplineCurve:ac}),Nh=class extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Dh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},oc=class extends Nh{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ic(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new sc(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new nc(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ac(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new vo(e,t,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},er=class extends oc{constructor(e){super(e),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new oc().fromJSON(i))}return this}};function XS(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Ny(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=KS(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let u=o,d=l;for(let f=t;f<i;f+=t){let h=s[f],p=s[f+1];h<o&&(o=h),p<l&&(l=p),h>u&&(u=h),p>d&&(d=p)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return lc(r,a,t,o,l,c,0),a}function Ny(s,e,t,n,i){let r;if(i===oM(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=B_(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=B_(a/n|0,s[a],s[a+1],r);return r&&bo(r,r.next)&&(uc(r),r=r.next),r}function ca(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(bo(t,t.next)||Kt(t.prev,t,t.next)===0)){if(uc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function lc(s,e,t,n,i,r,a){if(!s)return;!a&&r&&tM(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?$S(s,n,i,r):qS(s)){e.push(l.i,s.i,c.i),uc(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=YS(ca(s),e),lc(s,e,t,n,i,r,2)):a===2&&jS(s,e,t,n,i,r):lc(ca(s),e,t,n,i,r,1);break}}}function qS(s){let e=s.prev,t=s,n=s.next;if(Kt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(i,r,a),d=Math.min(o,l,c),f=Math.max(i,r,a),h=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=h&&kl(i,o,r,l,a,c,p.x,p.y)&&Kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $S(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Kt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,d=r.y,f=a.y,h=Math.min(o,l,c),p=Math.min(u,d,f),_=Math.max(o,l,c),m=Math.max(u,d,f),g=qp(h,p,e,t,n),x=qp(_,m,e,t,n),b=s.prevZ,v=s.nextZ;for(;b&&b.z>=g&&v&&v.z<=x;){if(b.x>=h&&b.x<=_&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&kl(o,u,l,d,c,f,b.x,b.y)&&Kt(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=h&&v.x<=_&&v.y>=p&&v.y<=m&&v!==i&&v!==a&&kl(o,u,l,d,c,f,v.x,v.y)&&Kt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=g;){if(b.x>=h&&b.x<=_&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&kl(o,u,l,d,c,f,b.x,b.y)&&Kt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=x;){if(v.x>=h&&v.x<=_&&v.y>=p&&v.y<=m&&v!==i&&v!==a&&kl(o,u,l,d,c,f,v.x,v.y)&&Kt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function YS(s,e){let t=s;do{let n=t.prev,i=t.next.next;!bo(n,i)&&Uy(n,t,t.next,i)&&cc(n,i)&&cc(i,n)&&(e.push(n.i,t.i,i.i),uc(t),uc(t.next),t=s=i),t=t.next}while(t!==s);return ca(t)}function jS(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sM(a,o)){let l=Fy(a,o);a=ca(a,a.next),l=ca(l,l.next),lc(a,e,t,n,i,r,0),lc(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function KS(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=Ny(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(iM(c))}i.sort(ZS);for(let r=0;r<i.length;r++)t=JS(i[r],t);return t}function ZS(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function JS(s,e){let t=QS(s,e);if(!t)return e;let n=Fy(t,s);return ca(n,n.next),ca(t,t.next)}function QS(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(bo(s,t))return t;do{if(bo(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Oy(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);cc(t,s)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&eM(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function eM(s,e){return Kt(s.prev,s,e.prev)<0&&Kt(e.next,s,s.next)<0}function tM(s,e,t,n){let i=s;do i.z===0&&(i.z=qp(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,nM(i)}function nM(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function qp(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function iM(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Oy(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function kl(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Oy(s,e,t,n,i,r,a,o)}function sM(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!rM(s,e)&&(cc(s,e)&&cc(e,s)&&aM(s,e)&&(Kt(s.prev,s,e.prev)||Kt(s,e.prev,e))||bo(s,e)&&Kt(s.prev,s,s.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function bo(s,e){return s.x===e.x&&s.y===e.y}function Uy(s,e,t,n){let i=lh(Kt(s,e,t)),r=lh(Kt(s,e,n)),a=lh(Kt(t,n,s)),o=lh(Kt(t,n,e));return!!(i!==r&&a!==o||i===0&&oh(s,t,e)||r===0&&oh(s,n,e)||a===0&&oh(t,s,n)||o===0&&oh(t,e,n))}function oh(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function lh(s){return s>0?1:s<0?-1:0}function rM(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Uy(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function cc(s,e){return Kt(s.prev,s,s.next)<0?Kt(s,e,s.next)>=0&&Kt(s,s.prev,e)>=0:Kt(s,e,s.prev)<0||Kt(s,s.next,e)<0}function aM(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Fy(s,e){let t=$p(s.i,s.x,s.y),n=$p(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function B_(s,e,t,n){let i=$p(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function uc(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function $p(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function oM(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Yp=class{static triangulate(e,t,n=2){return XS(e,t,n)}},vs=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];z_(e),H_(n,e);let a=e.length;t.forEach(z_);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,H_(n,t[l]);let o=Yp.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function z_(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function H_(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var hc=class s extends Wt{constructor(e=new er([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new at(i,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:lM,b,v=!1,M,w,y,S;if(g){b=g.getSpacedPoints(u),v=!0,f=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(u,Q),w=new U,y=new U,S=new U}f||(m=0,h=0,p=0,_=0);let P=o.extractPoints(c),C=P.shape,D=P.holes;if(!vs.isClockWise(C)){C=C.reverse();for(let Q=0,ue=D.length;Q<ue;Q++){let he=D[Q];vs.isClockWise(he)&&(D[Q]=he.reverse())}}function W(Q){let he=10000000000000001e-36,H=Q[0];for(let ge=1;ge<=Q.length;ge++){let qe=ge%Q.length,Ne=Q[qe],Ge=Ne.x-H.x,et=Ne.y-H.y,rt=Ge*Ge+et*et,z=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(H.x),Math.abs(H.y)),ut=he*z*z;if(rt<=ut){Q.splice(qe,1),ge--;continue}H=Ne}}W(C),D.forEach(W);let k=D.length,G=C;for(let Q=0;Q<k;Q++){let ue=D[Q];C=C.concat(ue)}function L(Q,ue,he){return ue||je("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ue,he)}let I=C.length;function V(Q,ue,he){let H,ge,qe,Ne=Q.x-ue.x,Ge=Q.y-ue.y,et=he.x-Q.x,rt=he.y-Q.y,z=Ne*Ne+Ge*Ge,ut=Ne*rt-Ge*et;if(Math.abs(ut)>Number.EPSILON){let Qe=Math.sqrt(z),Ze=Math.sqrt(et*et+rt*rt),_e=ue.x-Ge/Qe,vt=ue.y+Ne/Qe,Fe=he.x-rt/Ze,$e=he.y+et/Ze,R=((Fe-_e)*rt-($e-vt)*et)/(Ne*rt-Ge*et);H=_e+Ne*R-Q.x,ge=vt+Ge*R-Q.y;let T=H*H+ge*ge;if(T<=2)return new ae(H,ge);qe=Math.sqrt(T/2)}else{let Qe=!1;Ne>Number.EPSILON?et>Number.EPSILON&&(Qe=!0):Ne<-Number.EPSILON?et<-Number.EPSILON&&(Qe=!0):Math.sign(Ge)===Math.sign(rt)&&(Qe=!0),Qe?(H=-Ge,ge=Ne,qe=Math.sqrt(z)):(H=Ne,ge=Ge,qe=Math.sqrt(z/2))}return new ae(H/qe,ge/qe)}let F=[];for(let Q=0,ue=G.length,he=ue-1,H=Q+1;Q<ue;Q++,he++,H++)he===ue&&(he=0),H===ue&&(H=0),F[Q]=V(G[Q],G[he],G[H]);let A=[],$,ce=F.concat();for(let Q=0,ue=k;Q<ue;Q++){let he=D[Q];$=[];for(let H=0,ge=he.length,qe=ge-1,Ne=H+1;H<ge;H++,qe++,Ne++)qe===ge&&(qe=0),Ne===ge&&(Ne=0),$[H]=V(he[H],he[qe],he[Ne]);A.push($),ce=ce.concat($)}let Ie;if(m===0)Ie=vs.triangulateShape(G,D);else{let Q=[],ue=[];for(let he=0;he<m;he++){let H=he/m,ge=h*Math.cos(H*Math.PI/2),qe=p*Math.sin(H*Math.PI/2)+_;for(let Ne=0,Ge=G.length;Ne<Ge;Ne++){let et=L(G[Ne],F[Ne],qe);ke(et.x,et.y,-ge),H===0&&Q.push(et)}for(let Ne=0,Ge=k;Ne<Ge;Ne++){let et=D[Ne];$=A[Ne];let rt=[];for(let z=0,ut=et.length;z<ut;z++){let Qe=L(et[z],$[z],qe);ke(Qe.x,Qe.y,-ge),H===0&&rt.push(Qe)}H===0&&ue.push(rt)}}Ie=vs.triangulateShape(Q,ue)}let K=Ie.length,fe=p+_;for(let Q=0;Q<I;Q++){let ue=f?L(C[Q],ce[Q],fe):C[Q];v?(y.copy(M.normals[0]).multiplyScalar(ue.x),w.copy(M.binormals[0]).multiplyScalar(ue.y),S.copy(b[0]).add(y).add(w),ke(S.x,S.y,S.z)):ke(ue.x,ue.y,0)}for(let Q=1;Q<=u;Q++)for(let ue=0;ue<I;ue++){let he=f?L(C[ue],ce[ue],fe):C[ue];v?(y.copy(M.normals[Q]).multiplyScalar(he.x),w.copy(M.binormals[Q]).multiplyScalar(he.y),S.copy(b[Q]).add(y).add(w),ke(S.x,S.y,S.z)):ke(he.x,he.y,d/u*Q)}for(let Q=m-1;Q>=0;Q--){let ue=Q/m,he=h*Math.cos(ue*Math.PI/2),H=p*Math.sin(ue*Math.PI/2)+_;for(let ge=0,qe=G.length;ge<qe;ge++){let Ne=L(G[ge],F[ge],H);ke(Ne.x,Ne.y,d+he)}for(let ge=0,qe=D.length;ge<qe;ge++){let Ne=D[ge];$=A[ge];for(let Ge=0,et=Ne.length;Ge<et;Ge++){let rt=L(Ne[Ge],$[Ge],H);v?ke(rt.x,rt.y+b[u-1].y,b[u-1].x+he):ke(rt.x,rt.y,d+he)}}}we(),Te();function we(){let Q=i.length/3;if(f){let ue=0,he=I*ue;for(let H=0;H<K;H++){let ge=Ie[H];We(ge[2]+he,ge[1]+he,ge[0]+he)}ue=u+m*2,he=I*ue;for(let H=0;H<K;H++){let ge=Ie[H];We(ge[0]+he,ge[1]+he,ge[2]+he)}}else{for(let ue=0;ue<K;ue++){let he=Ie[ue];We(he[2],he[1],he[0])}for(let ue=0;ue<K;ue++){let he=Ie[ue];We(he[0]+I*u,he[1]+I*u,he[2]+I*u)}}n.addGroup(Q,i.length/3-Q,0)}function Te(){let Q=i.length/3,ue=0;pe(G,ue),ue+=G.length;for(let he=0,H=D.length;he<H;he++){let ge=D[he];pe(ge,ue),ue+=ge.length}n.addGroup(Q,i.length/3-Q,1)}function pe(Q,ue){let he=Q.length;for(;--he>=0;){let H=he,ge=he-1;ge<0&&(ge=Q.length-1);for(let qe=0,Ne=u+m*2;qe<Ne;qe++){let Ge=I*qe,et=I*(qe+1),rt=ue+H+Ge,z=ue+ge+Ge,ut=ue+ge+et,Qe=ue+H+et;De(rt,z,ut,Qe)}}}function ke(Q,ue,he){l.push(Q),l.push(ue),l.push(he)}function We(Q,ue,he){Xe(Q),Xe(ue),Xe(he);let H=i.length/3,ge=x.generateTopUV(n,i,H-3,H-2,H-1);Le(ge[0]),Le(ge[1]),Le(ge[2])}function De(Q,ue,he,H){Xe(Q),Xe(ue),Xe(H),Xe(ue),Xe(he),Xe(H);let ge=i.length/3,qe=x.generateSideWallUV(n,i,ge-6,ge-3,ge-2,ge-1);Le(qe[0]),Le(qe[1]),Le(qe[3]),Le(qe[1]),Le(qe[2]),Le(qe[3])}function Xe(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function Le(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return cM(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Dh[i.type]().fromJSON(i)),new s(n,e.options)}},lM={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new ae(r,a),new ae(o,l),new ae(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],f=e[i*3],h=e[i*3+1],p=e[i*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ae(a,1-l),new ae(c,1-d),new ae(f,1-p),new ae(_,1-g)]:[new ae(o,1-l),new ae(u,1-d),new ae(h,1-p),new ae(m,1-g)]}};function cM(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ws=class s extends Wt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=e/o,f=t/l,h=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let x=g*f-a;for(let b=0;b<c;b++){let v=b*d-r;p.push(v,-x,0),_.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let b=x+c*g,v=x+c*(g+1),M=x+1+c*(g+1),w=x+1+c*g;h.push(b,v,w),h.push(v,M,w)}this.setIndex(h),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},So=class s extends Wt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],d=e,f=(t-e)/i,h=new U,p=new ae;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let g=r+m/n*a;h.x=d*Math.cos(g),h.y=d*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,u.push(p.x,p.y)}d+=f}for(let _=0;_<i;_++){let m=_*(n+1);for(let g=0;g<n;g++){let x=g+m,b=x,v=x+n+1,M=x+n+2,w=x+1;o.push(b,v,w),o.push(v,M,w)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Mo=class s extends Wt{constructor(e=new er([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new at(i,3)),this.setAttribute("normal",new at(r,3)),this.setAttribute("uv",new at(a,2));function c(u){let d=i.length/3,f=u.extractPoints(t),h=f.shape,p=f.holes;vs.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];vs.isClockWise(x)===!0&&(p[m]=x.reverse())}let _=vs.triangulateShape(h,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];h=h.concat(x)}for(let m=0,g=h.length;m<g;m++){let x=h[m];i.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=_.length;m<g;m++){let x=_[m],b=x[0]+d,v=x[1]+d,M=x[2]+d;n.push(b,v,M),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return uM(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function uM(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var tr=class s extends Wt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new U,f=new U,h=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let x=[],b=g/n,v=a+b*o,M=e*Math.cos(v),w=Math.sqrt(e*e-M*M),y=0;g===0&&a===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let P=S/t,C=i+P*r;d.x=-w*Math.cos(C),d.y=M,d.z=w*Math.sin(C),p.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(P+y,1-b),x.push(c++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let b=u[g][x+1],v=u[g][x],M=u[g+1][x],w=u[g+1][x+1];(g!==0||a>0)&&h.push(b,v,w),(g!==n-1||l<Math.PI)&&h.push(v,M,w)}this.setIndex(h),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var dc=class s extends Wt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],d=[],f=new U,h=new U,p=new U;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=i;g++){let x=g/i*r;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(g/i),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=i;m++){let g=(i+1)*_+m-1,x=(i+1)*(_-1)+m-1,b=(i+1)*(_-1)+m,v=(i+1)*_+m;l.push(g,x,v),l.push(x,b,v)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Rr=class s extends Wt{constructor(e=new rc(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new ae,u=new U,d=[],f=[],h=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(h,2));function _(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),x(),g()}function m(b){u=e.getPointAt(b/t,u);let v=a.normals[b],M=a.binormals[b];for(let w=0;w<=i;w++){let y=w/i*Math.PI*2,S=Math.sin(y),P=-Math.cos(y);l.x=P*v.x+S*M.x,l.y=P*v.y+S*M.y,l.z=P*v.z+S*M.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=t;b++)for(let v=1;v<=i;v++){let M=(i+1)*(b-1)+(v-1),w=(i+1)*b+(v-1),y=(i+1)*b+v,S=(i+1)*(b-1)+v;p.push(M,w,S),p.push(w,y,S)}}function x(){for(let b=0;b<=t;b++)for(let v=0;v<=i;v++)c.x=b/t,c.y=v/i,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Dh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ma(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(G_(i))i.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(G_(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function $n(s){let e={};for(let t=0;t<s.length;t++){let n=ma(s[t]);for(let i in n)e[i]=n[i]}return e}function G_(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function hM(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Rm(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var By={clone:ma,merge:$n},dM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ts=class extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dM,this.fragmentShader=fM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ma(e.uniforms),this.uniformsGroups=hM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(i.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Vt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new St().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Oh=class extends Ts{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xt=class extends ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kc,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var fc=class extends ji{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kc,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.combine=Zh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Uh=class extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=by,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fh=class extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function io(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ch(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Pr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bh=class extends Pr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gp,endingEnd:Gp}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vp:r=e,o=2*t-n;break;case Wp:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vp:a=e,l=2*n-t;break;case Wp:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(n-t)/(i-t),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,x=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,b=(-1-h)*m+(1.5+h)*_+.5*p,v=h*m-h*_;for(let M=0;M!==o;++M)r[M]=g*a[u+M]+x*a[c+M]+b*a[l+M]+v*a[d+M];return r}},zh=class extends Pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),d=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*u;return r}},Hh=class extends Pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Gh=class extends Pr{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(i-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let f=o*2,h=e-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=h*f+p*2,x=d[g],b=d[g+1],v=e*f+p*2,M=u[v],w=u[v+1],y=mM(n,t,x,M,i);r[p]=zy(y,_,b,w,m)}return r}};function zy(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function pM(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function mM(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=zy(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=pM(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ui=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=io(t,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:io(e.times,Array),values:io(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ch(e.settings)&&(n.settings={inTangents:io(e.settings.inTangents,Array),outTangents:io(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ul:t=this.InterpolantFactoryMethodDiscrete;break;case Mh:t=this.InterpolantFactoryMethodLinear;break;case dh:t=this.InterpolantFactoryMethodSmooth;break;case Hp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ul;case this.InterpolantFactoryMethodLinear:return Mh;case this.InterpolantFactoryMethodSmooth:return dh;case this.InterpolantFactoryMethodBezier:return Hp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ch(this.settings)&&(V_(this.settings.inTangents,e),V_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ch(this.settings)&&(W_(this.settings.inTangents,e),W_(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&iS(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===dh,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,f=d-n,h=d+n;for(let p=0;p!==n;++p){let _=t[d+p];if(_!==t[f+p]||_!==t[h+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let h=0;h!==n;++h)t[f+h]=t[d+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ch(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function V_(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function W_(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=Mh;var kr=class extends Ui{constructor(e,t,n){super(e,t,n)}};kr.prototype.ValueTypeName="bool";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=Ul;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vh=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}};Vh.prototype.ValueTypeName="color";var Wh=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}};Wh.prototype.ValueTypeName="number";var Xh=class extends Pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)Di.slerpFlat(r,0,a,c-o,a,c,l);return r}},pc=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Xh(this.times,this.values,this.getValueSize(),e)}};pc.prototype.ValueTypeName="quaternion";pc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ir=class extends Ui{constructor(e,t,n){super(e,t,n)}};Ir.prototype.ValueTypeName="string";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=Ul;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var qh=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}};qh.prototype.ValueTypeName="vector";var $h=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],p=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hy=new $h,Yh=class{constructor(e){this.manager=e!==void 0?e:Hy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Yh.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},mc=class extends wo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zp=new St,X_=new U,q_=new U,gc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;X_.setFromMatrixPosition(e.matrixWorld),t.position.copy(X_),q_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(q_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){zp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zp,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===lo||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(zp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uh=new U,hh=new Di,ys=new U,_c=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=$i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uh,hh,ys),ys.x===1&&ys.y===1&&ys.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uh,hh,ys.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(uh,hh,ys),ys.x===1&&ys.y===1&&ys.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uh,hh,ys.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ar=new U,$_=new ae,Y_=new ae,kn=class extends _c{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,t){return this.getViewBounds(e,$_,Y_),t.subVectors(Y_,$_)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ll*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var jp=class extends gc{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}},ua=class extends wo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new jp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},yc=class extends _c{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kp=class extends gc{constructor(){super(new yc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xc=class extends wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Kp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var so=-90,ro=1,To=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new kn(so,ro,e,t);i.layers=this.layers,this.add(i);let r=new kn(so,ro,e,t);r.layers=this.layers,this.add(r);let a=new kn(so,ro,e,t);a.layers=this.layers,this.add(a);let o=new kn(so,ro,e,t);o.layers=this.layers,this.add(o);let l=new kn(so,ro,e,t);l.layers=this.layers,this.add(l);let c=new kn(so,ro,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===$i)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},jh=class extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Pm="\\[\\]\\.:\\/",gM=new RegExp("["+Pm+"]","g"),km="[^"+Pm+"]",_M="[^"+Pm.replace("\\.","")+"]",yM=/((?:WC+[\/:])*)/.source.replace("WC",km),xM=/(WCOD+)?/.source.replace("WCOD",_M),vM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",km),bM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",km),SM=new RegExp("^"+yM+xM+vM+bM+"$"),MM=["material","materials","bones","map"],Zp=class{constructor(e,t,n){let i=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gM,"")}static parseTrackName(e){let t=SM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);MM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Zp;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MC=new Float32Array(1);var j_=new St,vc=class{constructor(e,t,n=0,i=1/0){this.ray=new Ks(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return j_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(j_),this}intersectObject(e,t=!0,n=[]){return Jp(e,this,n,t),n.sort(K_),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Jp(e[i],this,n,t);return n.sort(K_),n}};function K_(s,e){return s.distance-e.distance}function Jp(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Jp(r[a],e,t,!0)}}var Eo=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=lt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(lt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Um=class Um{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};Um.prototype.isMatrix2=!0;var Qp=Um;var bc=class extends as{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Im(s,e,t,n){let i=wM(n);switch(t){case gm:return s*e;case sd:return s*e/i.components*i.byteLength;case rd:return s*e/i.components*i.byteLength;case Or:return s*e*2/i.components*i.byteLength;case ad:return s*e*2/i.components*i.byteLength;case _m:return s*e*3/i.components*i.byteLength;case cs:return s*e*4/i.components*i.byteLength;case od:return s*e*4/i.components*i.byteLength;case Tc:case Ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ac:case Cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case cd:case hd:return Math.max(s,16)*Math.max(e,8)/4;case ld:case ud:return Math.max(s,8)*Math.max(e,8)/2;case dd:case fd:case md:case gd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case pd:case Rc:case _d:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case vd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case bd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Sd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Md:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case wd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Td:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ed:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ad:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Cd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Rd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Pd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case kd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Id:case Ld:case Dd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Nd:case Od:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Pc:case Ud:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wM(s){switch(s){case _i:case dm:return{byteLength:1,components:1};case ko:case fm:case ls:return{byteLength:2,components:1};case nd:case id:return{byteLength:2,components:4};case os:case td:case Zi:return{byteLength:4,components:1};case pm:case mm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cx(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function EM(s){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=s.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)h=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=s.HALF_FLOAT:h=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=s.SHORT;else if(c instanceof Uint32Array)h=s.UNSIGNED_INT;else if(c instanceof Int32Array)h=s.INT;else if(c instanceof Int8Array)h=s.BYTE;else if(c instanceof Uint8Array)h=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,u);else{d.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<d.length;h++){let p=d[f],_=d[h];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,d[f]=_)}d.length=f+1;for(let h=0,p=d.length;h<p;h++){let _=d[h];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var AM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,CM=`#ifdef USE_ALPHAHASH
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
#endif`,RM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,PM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,IM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,LM=`#ifdef USE_AOMAP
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
#endif`,DM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,NM=`#ifdef USE_BATCHING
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
#endif`,OM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,UM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,FM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,BM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zM=`#ifdef USE_IRIDESCENCE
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
#endif`,HM=`#ifdef USE_BUMPMAP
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
#endif`,GM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,VM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,WM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,XM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$M=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,YM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,KM=`#define PI 3.141592653589793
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
} // validated`,ZM=`vec3 transformedNormal = objectNormal;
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
#endif`,JM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,QM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n1="gl_FragColor = linearToOutputTexel( gl_FragColor );",i1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,o1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f1=`#ifdef USE_GRADIENTMAP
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
}`,p1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,y1=`#ifdef USE_ENVMAP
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
#endif`,x1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M1=`PhysicalMaterial material;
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
#endif`,w1=`uniform sampler2D dfgLUT;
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
}`,T1=`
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
#endif`,E1=`#if defined( RE_IndirectDiffuse )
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
#endif`,A1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,R1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O1=`#if defined( USE_POINTS_UV )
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
#endif`,U1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z1=`#if defined( USE_MORPHCOLORS )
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
#endif`,H1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G1=`#ifdef USE_MORPHTARGETS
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
#endif`,V1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j1=`#ifdef USE_NORMALMAP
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
#endif`,K1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ew=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ow=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hw=`float getShadowMask() {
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
}`,dw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fw=`#ifdef USE_SKINNING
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
#endif`,pw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mw=`#ifdef USE_SKINNING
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
#endif`,gw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_w=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vw=`#ifdef USE_TRANSMISSION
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
#endif`,bw=`#ifdef USE_TRANSMISSION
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
#endif`,Sw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ww=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ew=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Aw=`uniform sampler2D t2D;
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
}`,Cw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rw=`uniform float backgroundBlurriness;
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
}`,Pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iw=`#include <common>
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
}`,Lw=`#if DEPTH_PACKING == 3200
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
}`,Dw=`#define DISTANCE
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
}`,Nw=`#define DISTANCE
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
}`,Ow=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fw=`uniform float scale;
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
}`,Bw=`uniform vec3 diffuse;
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
}`,zw=`#include <common>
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
}`,Hw=`uniform vec3 diffuse;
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
}`,Gw=`#define LAMBERT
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
}`,Vw=`#define LAMBERT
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
}`,Ww=`#define MATCAP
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
}`,Xw=`#define MATCAP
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
}`,qw=`#define NORMAL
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
}`,$w=`#define NORMAL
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
}`,Yw=`#define PHONG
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
}`,jw=`#define PHONG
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
}`,Kw=`#define STANDARD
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
}`,Zw=`#define STANDARD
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
}`,Jw=`#define TOON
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
}`,Qw=`#define TOON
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
}`,eT=`uniform float size;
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
}`,tT=`uniform vec3 diffuse;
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
}`,nT=`#include <common>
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
}`,iT=`uniform vec3 color;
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
}`,sT=`uniform float rotation;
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
}`,rT=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:AM,alphahash_pars_fragment:CM,alphamap_fragment:RM,alphamap_pars_fragment:PM,alphatest_fragment:kM,alphatest_pars_fragment:IM,aomap_fragment:LM,aomap_pars_fragment:DM,batching_pars_vertex:NM,batching_vertex:OM,begin_vertex:UM,beginnormal_vertex:FM,bsdfs:BM,iridescence_fragment:zM,bumpmap_pars_fragment:HM,clipping_planes_fragment:GM,clipping_planes_pars_fragment:VM,clipping_planes_pars_vertex:WM,clipping_planes_vertex:XM,color_fragment:qM,color_pars_fragment:$M,color_pars_vertex:YM,color_vertex:jM,common:KM,defaultnormal_vertex:ZM,displacementmap_pars_vertex:JM,displacementmap_vertex:QM,emissivemap_fragment:e1,emissivemap_pars_fragment:t1,colorspace_fragment:n1,colorspace_pars_fragment:i1,envmap_fragment:s1,envmap_common_pars_fragment:r1,envmap_pars_fragment:a1,envmap_pars_vertex:o1,envmap_physical_pars_fragment:y1,envmap_vertex:l1,fog_vertex:c1,fog_pars_vertex:u1,fog_fragment:h1,fog_pars_fragment:d1,gradientmap_pars_fragment:f1,lightmap_pars_fragment:p1,lights_lambert_fragment:m1,lights_lambert_pars_fragment:g1,lights_pars_begin:_1,lights_toon_fragment:x1,lights_toon_pars_fragment:v1,lights_phong_fragment:b1,lights_phong_pars_fragment:S1,lights_physical_fragment:M1,lights_physical_pars_fragment:w1,lights_fragment_begin:T1,lights_fragment_maps:E1,lights_fragment_end:A1,lightprobes_pars_fragment:C1,logdepthbuf_fragment:R1,logdepthbuf_pars_fragment:P1,logdepthbuf_pars_vertex:k1,logdepthbuf_vertex:I1,map_fragment:L1,map_pars_fragment:D1,map_particle_fragment:N1,map_particle_pars_fragment:O1,metalnessmap_fragment:U1,metalnessmap_pars_fragment:F1,morphinstance_vertex:B1,morphcolor_vertex:z1,morphnormal_vertex:H1,morphtarget_pars_vertex:G1,morphtarget_vertex:V1,normal_fragment_begin:W1,normal_fragment_maps:X1,normal_pars_fragment:q1,normal_pars_vertex:$1,normal_vertex:Y1,normalmap_pars_fragment:j1,clearcoat_normal_fragment_begin:K1,clearcoat_normal_fragment_maps:Z1,clearcoat_pars_fragment:J1,iridescence_pars_fragment:Q1,opaque_fragment:ew,packing:tw,premultiplied_alpha_fragment:nw,project_vertex:iw,dithering_fragment:sw,dithering_pars_fragment:rw,roughnessmap_fragment:aw,roughnessmap_pars_fragment:ow,shadowmap_pars_fragment:lw,shadowmap_pars_vertex:cw,shadowmap_vertex:uw,shadowmask_pars_fragment:hw,skinbase_vertex:dw,skinning_pars_vertex:fw,skinning_vertex:pw,skinnormal_vertex:mw,specularmap_fragment:gw,specularmap_pars_fragment:_w,tonemapping_fragment:yw,tonemapping_pars_fragment:xw,transmission_fragment:vw,transmission_pars_fragment:bw,uv_pars_fragment:Sw,uv_pars_vertex:Mw,uv_vertex:ww,worldpos_vertex:Tw,background_vert:Ew,background_frag:Aw,backgroundCube_vert:Cw,backgroundCube_frag:Rw,cube_vert:Pw,cube_frag:kw,depth_vert:Iw,depth_frag:Lw,distance_vert:Dw,distance_frag:Nw,equirect_vert:Ow,equirect_frag:Uw,linedashed_vert:Fw,linedashed_frag:Bw,meshbasic_vert:zw,meshbasic_frag:Hw,meshlambert_vert:Gw,meshlambert_frag:Vw,meshmatcap_vert:Ww,meshmatcap_frag:Xw,meshnormal_vert:qw,meshnormal_frag:$w,meshphong_vert:Yw,meshphong_frag:jw,meshphysical_vert:Kw,meshphysical_frag:Zw,meshtoon_vert:Jw,meshtoon_frag:Qw,points_vert:eT,points_frag:tT,shadow_vert:nT,shadow_frag:iT,sprite_vert:sT,sprite_frag:rT},Ce={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Cs={basic:{uniforms:$n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:$n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:$n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:$n([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:$n([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Je(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:$n([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:$n([Ce.points,Ce.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:$n([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:$n([Ce.common,Ce.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:$n([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:$n([Ce.sprite,Ce.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:$n([Ce.common,Ce.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:$n([Ce.lights,Ce.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Cs.physical={uniforms:$n([Cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Bd={r:0,b:0,g:0},aT=new St,ux=new tt;ux.set(-1,0,0,0,1,0,0,0,1);function oT(s,e,t,n,i,r){let a=new Je(0),o=i===!0?0:1,l,c,u=null,d=0,f=null;function h(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let v=x.backgroundBlurriness>0;b=e.get(b,v)}return b}function p(x){let b=!1,v=h(x);v===null?m(a,o):v&&v.isColor&&(m(v,1),b=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(x,b){let v=h(b);v&&v.isCubeTexture?(c===void 0&&(c=new Ke(new Ki(1,1,1),new Ts({name:"BackgroundCubeMaterial",uniforms:ma(Cs.backgroundCube.uniforms),vertexShader:Cs.backgroundCube.vertexShader,fragmentShader:Cs.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(aT.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ux),c.material.toneMapped=xt.getTransfer(v.colorSpace)!==Rt,(u!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ke(new ws(2,2),new Ts({name:"BackgroundMaterial",uniforms:ma(Cs.background.uniforms),vertexShader:Cs.background.vertexShader,fragmentShader:Cs.background.fragmentShader,side:Nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xt.getTransfer(v.colorSpace)!==Rt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,b){x.getRGB(Bd,Rm(s)),t.buffers.color.setClear(Bd.r,Bd.g,Bd.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:p,addToRenderList:_,dispose:g}}function lT(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(D,N,W,k,G){let L=!1,I=d(D,k,W,N);r!==I&&(r=I,c(r.object)),L=h(D,k,W,G),L&&p(D,k,W,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,v(D,N,W,k),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function u(D){return s.deleteVertexArray(D)}function d(D,N,W,k){let G=k.wireframe===!0,L=n[N.id];L===void 0&&(L={},n[N.id]=L);let I=D.isInstancedMesh===!0?D.id:0,V=L[I];V===void 0&&(V={},L[I]=V);let F=V[W.id];F===void 0&&(F={},V[W.id]=F);let A=F[G];return A===void 0&&(A=f(l()),F[G]=A),A}function f(D){let N=[],W=[],k=[];for(let G=0;G<t;G++)N[G]=0,W[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:W,attributeDivisors:k,object:D,attributes:{},index:null}}function h(D,N,W,k){let G=r.attributes,L=N.attributes,I=0,V=W.getAttributes();for(let F in V)if(V[F].location>=0){let $=G[F],ce=L[F];if(ce===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(ce=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(ce=D.instanceColor)),$===void 0||$.attribute!==ce||ce&&$.data!==ce.data)return!0;I++}return r.attributesNum!==I||r.index!==k}function p(D,N,W,k){let G={},L=N.attributes,I=0,V=W.getAttributes();for(let F in V)if(V[F].location>=0){let $=L[F];$===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&($=D.instanceColor));let ce={};ce.attribute=$,$&&$.data&&(ce.data=$.data),G[F]=ce,I++}r.attributes=G,r.attributesNum=I,r.index=k}function _(){let D=r.newAttributes;for(let N=0,W=D.length;N<W;N++)D[N]=0}function m(D){g(D,0)}function g(D,N){let W=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;W[D]=1,k[D]===0&&(s.enableVertexAttribArray(D),k[D]=1),G[D]!==N&&(s.vertexAttribDivisor(D,N),G[D]=N)}function x(){let D=r.newAttributes,N=r.enabledAttributes;for(let W=0,k=N.length;W<k;W++)N[W]!==D[W]&&(s.disableVertexAttribArray(W),N[W]=0)}function b(D,N,W,k,G,L,I){I===!0?s.vertexAttribIPointer(D,N,W,G,L):s.vertexAttribPointer(D,N,W,k,G,L)}function v(D,N,W,k){_();let G=k.attributes,L=W.getAttributes(),I=N.defaultAttributeValues;for(let V in L){let F=L[V];if(F.location>=0){let A=G[V];if(A===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(A=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(A=D.instanceColor)),A!==void 0){let $=A.normalized,ce=A.itemSize,Ie=e.get(A);if(Ie===void 0)continue;let K=Ie.buffer,fe=Ie.type,we=Ie.bytesPerElement,Te=fe===s.INT||fe===s.UNSIGNED_INT||A.gpuType===td;if(A.isInterleavedBufferAttribute){let pe=A.data,ke=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,We=A.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let De=0;De<F.locationSize;De++)g(F.location+De,pe.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let De=0;De<F.locationSize;De++)m(F.location+De);s.bindBuffer(s.ARRAY_BUFFER,K);for(let De=0;De<F.locationSize;De++)b(F.location+De,ce/F.locationSize,fe,$,ke*we,(We+ce/F.locationSize*De)*we,Te)}else{if(A.isInstancedBufferAttribute){for(let pe=0;pe<F.locationSize;pe++)g(F.location+pe,A.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let pe=0;pe<F.locationSize;pe++)m(F.location+pe);s.bindBuffer(s.ARRAY_BUFFER,K);for(let pe=0;pe<F.locationSize;pe++)b(F.location+pe,ce/F.locationSize,fe,$,ce*we,ce/F.locationSize*pe*we,Te)}}else if(I!==void 0){let $=I[V];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(F.location,$);break;case 3:s.vertexAttrib3fv(F.location,$);break;case 4:s.vertexAttrib4fv(F.location,$);break;default:s.vertexAttrib1fv(F.location,$)}}}}x()}function M(){P();for(let D in n){let N=n[D];for(let W in N){let k=N[W];for(let G in k){let L=k[G];for(let I in L)u(L[I].object),delete L[I];delete k[G]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;let N=n[D.id];for(let W in N){let k=N[W];for(let G in k){let L=k[G];for(let I in L)u(L[I].object),delete L[I];delete k[G]}}delete n[D.id]}function y(D){for(let N in n){let W=n[N];for(let k in W){let G=W[k];if(G[D.id]===void 0)continue;let L=G[D.id];for(let I in L)u(L[I].object),delete L[I];delete G[D.id]}}}function S(D){for(let N in n){let W=n[N],k=D.isInstancedMesh===!0?D.id:0,G=W[k];if(G!==void 0){for(let L in G){let I=G[L];for(let V in I)u(I[V].object),delete I[V];delete G[L]}delete W[k],Object.keys(W).length===0&&delete n[N]}}}function P(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function cT(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function uT(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==cs&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===ls&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==_i&&y!==Zi&&!S&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:v,maxSamples:M,samples:w}}function hT(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Li,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||i;return i=f,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let x=r?0:n,b=x*4,v=g.clippingState||null;l.value=v,v=u(p,f,b,h);for(let M=0;M!==b;++M)v[M]=t[M];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,h,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=h+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,v=h;b!==_;++b,v+=4)a.copy(d[b]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Dc=class extends Ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Jl(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ki(5,5,5),r=new Ts({name:"CubemapFromEquirect",uniforms:ma(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:ha});r.uniforms.tEquirect.value=t;let a=new Ke(i,r),o=t.minFilter;return t.minFilter===nr&&(t.minFilter=ai),new To(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Gy=256,dT=3,fT=20,hx=256,dx=16,pT=3,mT=new U,gT=new Je,Lo=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new To(1,10,null),this._boxMesh=new Ke(new Ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=mT}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(gT));let m=new To(n,i,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gy,wm(e))}_fromTexture(e,t){e.mapping===fa||e.mapping===Po?this._setSize(e.image.length===0?Gy:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vy(e,!1,!1),n=Math.log2(e)-dT;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vy(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fa||e.mapping===Po?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xy()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wy()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_T(),this._integrationMaterial=yT());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/dx);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-pT)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(hx*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xT());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function Vy(s,e,t){return new Dc(s,{minFilter:nr,generateMipmaps:e,type:ls,colorSpace:Fl,depthBuffer:t})}function Nc(s,e,t){return new Ts({name:s,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:In,blending:ha,depthTest:!1,depthWrite:!1})}function _T(){return Nc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hx}u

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
	`)}function yT(){return Nc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dx}},`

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
	`)}function xT(){return Nc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fT}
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
	`)}function Wy(){return Nc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xy(){return Nc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vT(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,h=!1){return f==null?null:h?a(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===Jh||h===Qh)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Dc(p.height);return _.fromEquirectangularTexture(s,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,p=h===Jh||h===Qh,_=h===fa||h===Po;if(p||_){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Lo(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Lo(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,h){return h===Jh?f.mapping=fa:h===Qh&&(f.mapping=Po),f}function l(f){let h=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&h++;return h===p}function c(f){let h=f.target;h.removeEventListener("dispose",c);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function bT(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Il("WebGLRenderer: "+n+" extension not supported."),i}}}function ST(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],s.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=_!==null?_.array.length:m.array.length/3-1,b=m.count>=65535?Wl:Vl,v=new b(Math.ceil(x/3)*6,1),M=v.array;if(_!==null){let y=_.array;g=_.version;for(let S=0,P=0;S<x;S+=3){let C=y[S+0],D=y[S+1],N=y[S+2];M[P++]=C,M[P++]=D,M[P++]=D,M[P++]=N,M[P++]=N,M[P++]=C}}else{g=m.version;for(let y=0,S=0;y<x;y+=3){let P=y+0,C=y+1,D=y+2;M[S++]=P,M[S++]=C,M[S++]=C,M[S++]=D,M[S++]=D,M[S++]=P}}v.version=g;let w=r.get(p);w&&e.remove(w),r.set(p,v)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function h(){for(let p in i){let _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function MT(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,h){h!==0&&(s.drawElementsInstanced(n,f,r,d*a,h),t.update(f,n,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,h);let _=0;for(let m=0;m<h;m++)_+=f[m];t.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function wT(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function TT(s,e,t){let n=new WeakMap,i=new Vt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==d){let P=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],b=0;h===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let v=o.attributes.position.count*b,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*M*4*d),y=new Gl(w,v,M,d);y.type=Zi,y.needsUpdate=!0;let S=b*4;for(let C=0;C<d;C++){let D=m[C],N=g[C],W=x[C],k=v*M*4*C;for(let G=0;G<D.count;G++){let L=G*S;h===!0&&(i.fromBufferAttribute(D,G),w[k+L+0]=i.x,w[k+L+1]=i.y,w[k+L+2]=i.z,w[k+L+3]=0),p===!0&&(i.fromBufferAttribute(N,G),w[k+L+4]=i.x,w[k+L+5]=i.y,w[k+L+6]=i.z,w[k+L+7]=0),_===!0&&(i.fromBufferAttribute(W,G),w[k+L+8]=i.x,w[k+L+9]=i.y,w[k+L+10]=i.z,w[k+L+11]=W.itemSize===4?i.w:1)}}f={count:d,texture:y,size:new ae(v,M)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let p=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function ET(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var AT={[rm]:"LINEAR_TONE_MAPPING",[am]:"REINHARD_TONE_MAPPING",[om]:"CINEON_TONE_MAPPING",[Mc]:"ACES_FILMIC_TONE_MAPPING",[cm]:"AGX_TONE_MAPPING",[um]:"NEUTRAL_TONE_MAPPING",[lm]:"CUSTOM_TONE_MAPPING"};function CT(s,e,t,n,i,r){let a=new Ni(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Wt;u.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new at([0,2,0,0,2,0],2));let d=new Oh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ke(u,d),h=new yc(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,x=null,b=[],v=!1;this.setSize=function(M,w){a.setSize(M,w),o!==null&&o.setSize(M,w),l!==null&&l.setSize(M,w);for(let y=0;y<b.length;y++){let S=b[y];S.setSize&&S.setSize(M,w)}},this.setEffects=function(M){b=M,v=b.length>0&&b[0].isRenderPass===!0;let w=a.width,y=a.height;b.length>0&&o===null&&(o=new Ni(w,y,{type:ls,depthBuffer:!1,stencilBuffer:!1}),l=new Ni(w,y,{type:ls,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&b.some(P=>P.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Js(w,y),r===!0&&(c.format=ir,c.type=pa)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let P=0;P<b.length;P++){let C=b[P];C.setSize&&C.setSize(w,y),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,w){if(m||M.toneMapping===Es&&b.length===0)return!1;if(x=w,w!==null){let y=w.width,S=w.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return v===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Es,!0},this.hasRenderPass=function(){return v},this.end=function(M,w){M.toneMapping=g,m=!0;let y=a,S=o;for(let P=0;P<b.length;P++){let C=b[P];C.enabled!==!1&&(C.render(M,S,y,w),C.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,d.defines={},xt.getTransfer(p)===Rt&&(d.defines.SRGB_TRANSFER="");let P=AT[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(x),M.render(f,h),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var fx=new oi,px=new Js(1,1),mx=new Ql(1),gx=new Gl,_x=new Eh,yx=new Jl,qy=[],$y=[],Yy=new Float32Array(16),jy=new Float32Array(9),Ky=new Float32Array(4);function Do(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=qy[i];if(r===void 0&&(r=new Float32Array(i),qy[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function yn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function xn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Gd(s,e){let t=$y[e];t===void 0&&(t=new Int32Array(e),$y[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function RT(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function PT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;s.uniform2fv(this.addr,e),xn(t,e)}}function kT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;s.uniform3fv(this.addr,e),xn(t,e)}}function IT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;s.uniform4fv(this.addr,e),xn(t,e)}}function LT(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(yn(t,n))return;Ky.set(n),s.uniformMatrix2fv(this.addr,!1,Ky),xn(t,n)}}function DT(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(yn(t,n))return;jy.set(n),s.uniformMatrix3fv(this.addr,!1,jy),xn(t,n)}}function NT(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(yn(t,n))return;Yy.set(n),s.uniformMatrix4fv(this.addr,!1,Yy),xn(t,n)}}function OT(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function UT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;s.uniform2iv(this.addr,e),xn(t,e)}}function FT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;s.uniform3iv(this.addr,e),xn(t,e)}}function BT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;s.uniform4iv(this.addr,e),xn(t,e)}}function zT(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function HT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;s.uniform2uiv(this.addr,e),xn(t,e)}}function GT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;s.uniform3uiv(this.addr,e),xn(t,e)}}function VT(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;s.uniform4uiv(this.addr,e),xn(t,e)}}function Vd(s){return s.version===0&&(s.compareFunction=vm,s.needsUpdate=!0),s}function WT(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Vd(px):r=fx,t.setTexture2D(e||r,i)}function XT(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||_x,i)}function qT(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Vd(mx):r=yx,t.setTextureCube(e||r,i)}function $T(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||gx,i)}function YT(s){switch(s){case 5126:return RT;case 35664:return PT;case 35665:return kT;case 35666:return IT;case 35674:return LT;case 35675:return DT;case 35676:return NT;case 5124:case 35670:return OT;case 35667:case 35671:return UT;case 35668:case 35672:return FT;case 35669:case 35673:return BT;case 5125:return zT;case 36294:return HT;case 36295:return GT;case 36296:return VT;case 35678:case 36198:case 36298:case 36306:case 35682:return WT;case 35679:case 36299:case 36307:return XT;case 35680:case 36300:case 36308:case 36293:return qT;case 36289:case 36303:case 36311:case 36292:return $T}}function jT(s,e){s.uniform1fv(this.addr,e)}function KT(s,e){let t=Do(e,this.size,2);s.uniform2fv(this.addr,t)}function ZT(s,e){let t=Do(e,this.size,3);s.uniform3fv(this.addr,t)}function JT(s,e){let t=Do(e,this.size,4);s.uniform4fv(this.addr,t)}function QT(s,e){let t=Do(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function eE(s,e){let t=Do(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function tE(s,e){let t=Do(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function nE(s,e){s.uniform1iv(this.addr,e)}function iE(s,e){s.uniform2iv(this.addr,e)}function sE(s,e){s.uniform3iv(this.addr,e)}function rE(s,e){s.uniform4iv(this.addr,e)}function aE(s,e){s.uniform1uiv(this.addr,e)}function oE(s,e){s.uniform2uiv(this.addr,e)}function lE(s,e){s.uniform3uiv(this.addr,e)}function cE(s,e){s.uniform4uiv(this.addr,e)}function uE(s,e,t){let n=this.cache,i=e.length,r=Gd(t,i);yn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Vd(px):a=fx;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function hE(s,e,t){let n=this.cache,i=e.length,r=Gd(t,i);yn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||_x,r[a])}function dE(s,e,t){let n=this.cache,i=e.length,r=Gd(t,i);yn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Vd(mx):a=yx;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function fE(s,e,t){let n=this.cache,i=e.length,r=Gd(t,i);yn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||gx,r[a])}function pE(s){switch(s){case 5126:return jT;case 35664:return KT;case 35665:return ZT;case 35666:return JT;case 35674:return QT;case 35675:return eE;case 35676:return tE;case 5124:case 35670:return nE;case 35667:case 35671:return iE;case 35668:case 35672:return sE;case 35669:case 35673:return rE;case 5125:return aE;case 36294:return oE;case 36295:return lE;case 36296:return cE;case 35678:case 36198:case 36298:case 36306:case 35682:return uE;case 35679:case 36299:case 36307:return hE;case 35680:case 36300:case 36308:case 36293:return dE;case 36289:case 36303:case 36311:case 36292:return fE}}var zm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=YT(t.type)}},Hm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pE(t.type)}},Gm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Fm=/(\w+)(\])?(\[|\.)?/g;function Zy(s,e){s.seq.push(e),s.map[e.id]=e}function mE(s,e,t){let n=s.name,i=n.length;for(Fm.lastIndex=0;;){let r=Fm.exec(n),a=Fm.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Zy(t,c===void 0?new zm(o,s,e):new Hm(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new Gm(o),Zy(t,d)),t=d}}}var Io=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);mE(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Jy(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var gE=37297,_E=0;function yE(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Qy=new tt;function xE(s){xt._getMatrix(Qy,xt.workingColorSpace,s);let e=`mat3( ${Qy.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(s)){case Bl:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ex(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+yE(s.getShaderSource(e),o)}else return r}function vE(s,e){let t=xE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bE={[rm]:"Linear",[am]:"Reinhard",[om]:"Cineon",[Mc]:"ACESFilmic",[cm]:"AgX",[um]:"Neutral",[lm]:"Custom"};function SE(s,e){let t=bE[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zd=new U;function ME(){xt.getLuminanceCoefficients(zd);let s=zd.x.toFixed(4),e=zd.y.toFixed(4),t=zd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lc).join(`
`)}function TE(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function EE(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Lc(s){return s!==""}function tx(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function nx(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var AE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vm(s){return s.replace(AE,CE)}function CE(s,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vm(t)}var RE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ix(s){return s.replace(RE,PE)}function PE(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function sx(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var kE={[Sc]:"SHADOWMAP_TYPE_PCF",[Ao]:"SHADOWMAP_TYPE_VSM"};function IE(s){return kE[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var LE={[Po]:"ENVMAP_MODE_REFRACTION"};function DE(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":LE[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var NE={[Zh]:"ENVMAP_BLENDING_MULTIPLY",[yy]:"ENVMAP_BLENDING_MIX",[xy]:"ENVMAP_BLENDING_ADD"};function OE(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":NE[s.combine]||"ENVMAP_BLENDING_NONE"}function UE(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=IE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=DE(t),d=OE(t),f=wE(t),h=TE(r),p=i.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Lc).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Lc).join(`
`),m.length>0&&(m+=`
`)):(_=[sx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lc).join(`
`),m=[sx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Es?"#define TONE_MAPPING":"",t.toneMapping!==Es?ct.tonemapping_pars_fragment:"",t.toneMapping!==Es?SE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,vE("linearToOutputTexel",t.outputColorSpace),ME(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lc).join(`
`)),a=Vm(a),a=tx(a,t),a=nx(a,t),o=Vm(o),o=tx(o,t),o=nx(o,t),a=ix(a),o=ix(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Sm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+_+a,b=g+m+o,v=Jy(i,i.VERTEX_SHADER,x),M=Jy(i,i.FRAGMENT_SHADER,b);i.attachShader(p,v),i.attachShader(p,M),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(C){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(v)||"",W=i.getShaderInfoLog(M)||"",k=D.trim(),G=N.trim(),L=W.trim(),I=!0,V=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(I=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,v,M);else{let F=ex(i,v,"vertex"),A=ex(i,M,"fragment");je("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+F+`
`+A)}else k!==""?Ye("WebGLProgram: Program Info Log:",k):(G===""||L==="")&&(V=!1);V&&(C.diagnostics={runnable:I,programLog:k,vertexShader:{log:G,prefix:_},fragmentShader:{log:L,prefix:m}})}i.deleteShader(v),i.deleteShader(M),y=new Io(i,p),S=EE(i,p)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,gE)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_E++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=M,this}var FE=0,Wm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xm(e),t.set(e,n)),n}},Xm=class{constructor(e){this.id=FE++,this.code=e,this.usedTimes=0}};function BE(s){return s===Or||s===Rc||s===Pc}function zE(s,e,t,n,i,r){let a=new fo,o=new Wm,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,P,C,D,N){let W=C.fog,k=D.geometry,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,L=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,I=e.get(y.envMap||G,L),V=f[y.type],F=n.precision;y.precision!==null&&(F=n.getMaxPrecision(y.precision),F!==y.precision&&Ye("WebGLProgram.getParameters:",y.precision,"not supported, using",F,"instead."));let A=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,$=A!==void 0?A.length:0,ce=0;k.morphAttributes.position!==void 0&&(ce=1),k.morphAttributes.normal!==void 0&&(ce=2),k.morphAttributes.color!==void 0&&(ce=3);let Ie,K,fe,we;if(V){let ie=Cs[V];Ie=ie.vertexShader,K=ie.fragmentShader}else{Ie=y.vertexShader,K=y.fragmentShader;let ie=o.getVertexShaderStage(y),Re=o.getFragmentShaderStage(y);o.update(y,ie,Re),fe=ie.id,we=Re.id}let Te=s.getRenderTarget(),pe=s.state.buffers.depth.getReversed(),ke=D.isInstancedMesh===!0,We=D.isBatchedMesh===!0,De=!!y.map,Xe=!!y.matcap,Le=!!I,Q=Le&&I.isPMREMTexture===!0,ue=!!y.aoMap,he=!!y.lightMap,H=!!y.bumpMap&&y.wireframe===!1,ge=!!y.normalMap,qe=!!y.displacementMap,Ne=!!y.emissiveMap,Ge=!!y.metalnessMap,et=!!y.roughnessMap,rt=y.anisotropy>0,z=y.clearcoat>0,ut=y.diffuseRoughness>0,Qe=y.dispersion>0,Ze=y.retroreflectivity>0,_e=y.iridescence>0,vt=y.sheen>0,Fe=y.transmission>0,$e=rt&&!!y.anisotropyMap,R=z&&!!y.clearcoatMap,T=z&&!!y.clearcoatNormalMap,q=z&&!!y.clearcoatRoughnessMap,oe=ut&&!!y.diffuseRoughnessMap,se=_e&&!!y.iridescenceMap,ye=_e&&!!y.iridescenceThicknessMap,Se=vt&&!!y.sheenColorMap,Y=vt&&!!y.sheenRoughnessMap,te=!!y.specularMap,me=!!y.specularColorMap,O=!!y.specularIntensityMap,ee=Fe&&!!y.transmissionMap,J=Fe&&!!y.thicknessMap,xe=!!y.gradientMap,de=!!y.alphaMap,ve=y.alphaTest>0,le=!!y.alphaHash,be=!!y.extensions,re=Es;y.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(re=s.toneMapping);let ne=Q?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Me={shaderID:V,shaderType:y.type,shaderName:y.name,vertexShader:Ie,fragmentShader:K,defines:y.defines,customVertexShaderID:fe,customFragmentShaderID:we,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:F,batching:We,batchingColor:We&&D._colorsTexture!==null,instancing:ke,instancingColor:ke&&D.instanceColor!==null,instancingMorph:ke&&D.morphTexture!==null,outputColorSpace:Te===null?s.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:De,matcap:Xe,envMap:Le,envMapMode:Le&&I.mapping,envMapPMREM:Q,envMapMaxLod:Q?ne.length-1:null,envMapSize:Q?ne[0].width:null,aoMap:ue,lightMap:he,bumpMap:H,normalMap:ge,displacementMap:qe,emissiveMap:Ne,normalMapObjectSpace:ge&&y.normalMapType===Sy,normalMapTangentSpace:ge&&y.normalMapType===kc,packedNormalMap:ge&&y.normalMapType===kc&&BE(y.normalMap.format),metalnessMap:Ge,roughnessMap:et,anisotropy:rt,anisotropyMap:$e,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:ut,diffuseRoughnessMap:oe,dispersion:Qe,retroreflection:Ze,iridescence:_e,iridescenceMap:se,iridescenceThicknessMap:ye,sheen:vt,sheenColorMap:Se,sheenRoughnessMap:Y,specularMap:te,specularColorMap:me,specularIntensityMap:O,transmission:Fe,transmissionMap:ee,thicknessMap:J,gradientMap:xe,opaque:y.transparent===!1&&y.blending===Co&&y.alphaToCoverage===!1,alphaMap:de,alphaTest:ve,alphaHash:le,combine:y.combine,mapUv:De&&h(y.map.channel),aoMapUv:ue&&h(y.aoMap.channel),lightMapUv:he&&h(y.lightMap.channel),bumpMapUv:H&&h(y.bumpMap.channel),normalMapUv:ge&&h(y.normalMap.channel),displacementMapUv:qe&&h(y.displacementMap.channel),emissiveMapUv:Ne&&h(y.emissiveMap.channel),metalnessMapUv:Ge&&h(y.metalnessMap.channel),roughnessMapUv:et&&h(y.roughnessMap.channel),anisotropyMapUv:$e&&h(y.anisotropyMap.channel),clearcoatMapUv:R&&h(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&h(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&h(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&h(y.diffuseRoughnessMap.channel),iridescenceMapUv:se&&h(y.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&h(y.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&h(y.sheenColorMap.channel),sheenRoughnessMapUv:Y&&h(y.sheenRoughnessMap.channel),specularMapUv:te&&h(y.specularMap.channel),specularColorMapUv:me&&h(y.specularColorMap.channel),specularIntensityMapUv:O&&h(y.specularIntensityMap.channel),transmissionMapUv:ee&&h(y.transmissionMap.channel),thicknessMapUv:J&&h(y.thicknessMap.channel),alphaMapUv:de&&h(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ge||rt),vertexNormals:!!k.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(De||de),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||k.attributes.normal===void 0&&ge===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ce,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(ie=>ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:re,decodeVideoTexture:De&&y.map.isVideoTexture===!0&&xt.getTransfer(y.map.colorSpace)===Rt,decodeVideoTextureEmissive:Ne&&y.emissiveMap.isVideoTexture===!0&&xt.getTransfer(y.emissiveMap.colorSpace)===Rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===li,flipSided:y.side===In,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:be&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&y.extensions.multiDraw===!0||We)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function _(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y),S.push(s.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let S=f[y.type],P;if(S){let C=Cs[S];P=By.clone(C.uniforms)}else P=y.uniforms;return P}function b(y,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new UE(s,S,y,i),c.push(P),u.set(S,P)),P}function v(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function M(y){o.remove(y)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:b,releaseProgram:v,releaseShaderCache:M,programs:c,dispose:w}}function HE(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function GE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function rx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ax(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,p,_,m,g){let x=s[e];return x===void 0?(x={id:f.id,object:f,geometry:h,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},s[e]=x):(x.id=f.id,x.object=f,x.geometry=h,x.material=p,x.materialVariant=a(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=m,x.group=g),e++,x}function l(f,h,p,_,m,g,x){x.reversedDepth===!0&&(m=-m);let b=o(f,h,p,_,m,g);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):t.push(b)}function c(f,h,p,_,m,g){let x=o(f,h,p,_,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?i.unshift(x):t.unshift(x)}function u(f,h){t.length>1&&t.sort(f||GE),n.length>1&&n.sort(h||rx),i.length>1&&i.sort(h||rx)}function d(){for(let f=e,h=s.length;f<h;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function VE(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new ax,s.set(n,[a])):i>=r.length?(a=new ax,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function WE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Je};break;case"SpotLight":t={position:new U,direction:new U,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function XE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var qE=0;function $E(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function YE(s){let e=new WE,t=XE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,r=new St,a=new St;function o(c){let u=0,d=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let h=0,p=0,_=0,m=0,g=0,x=0,b=0,v=0,M=0,w=0,y=0,S=0,P=0,C=0;c.sort($E);for(let N=0,W=c.length;N<W;N++){let k=c[N],G=k.color,L=k.intensity,I=k.distance,V=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Or?V=k.shadow.map.texture:V=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)u+=G.r*L,d+=G.g*L,f+=G.b*L;else if(k.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(k.sh.coefficients[F],L);C++}else if(k.isSunLight){let F=e.get(k);if(F.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let A=k.shadow,$=t.get(k);$.shadowIntensity=A.intensity,$.shadowBias=A.bias,$.shadowNormalBias=A.normalBias,$.shadowRadius=A.radius,$.shadowMapSize.copy(A.mapSize).multiply(A.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=V;let ce=A.getViewportCount();for(let Ie=0;Ie<ce;Ie++)n.sunShadowMatrix[_+Ie]=A.getMatrix(Ie),n.sunShadowCascade[_+Ie]=A._cascadeData[Ie];_+=ce,p++}n.sun[h]=F,h++}else if(k.isDirectionalLight){let F=e.get(k);if(F.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let A=k.shadow,$=t.get(k);$.shadowIntensity=A.intensity,$.shadowBias=A.bias,$.shadowNormalBias=A.normalBias,$.shadowRadius=A.radius,$.shadowMapSize=A.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=k.shadow.matrix,M++}n.directional[m]=F,m++}else if(k.isSpotLight){let F=e.get(k);F.position.setFromMatrixPosition(k.matrixWorld),F.color.copy(G).multiplyScalar(L),F.distance=I,F.coneCos=Math.cos(k.angle),F.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),F.decay=k.decay,n.spot[x]=F;let A=k.shadow;if(k.map&&(n.spotLightMap[S]=k.map,S++,A.updateMatrices(k),k.castShadow&&P++),n.spotLightMatrix[x]=A.matrix,k.castShadow){let $=t.get(k);$.shadowIntensity=A.intensity,$.shadowBias=A.bias,$.shadowNormalBias=A.normalBias,$.shadowRadius=A.radius,$.shadowMapSize=A.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=V,y++}x++}else if(k.isRectAreaLight){let F=e.get(k);F.color.copy(G).multiplyScalar(L),F.halfWidth.set(k.width*.5,0,0),F.halfHeight.set(0,k.height*.5,0),n.rectArea[b]=F,b++}else if(k.isPointLight){let F=e.get(k);if(F.color.copy(k.color).multiplyScalar(k.intensity),F.distance=k.distance,F.decay=k.decay,k.castShadow){let A=k.shadow,$=t.get(k);$.shadowIntensity=A.intensity,$.shadowBias=A.bias,$.shadowNormalBias=A.normalBias,$.shadowRadius=A.radius,$.shadowMapSize=A.mapSize,$.shadowCameraNear=A.camera.near,$.shadowCameraFar=A.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=k.shadow.matrix,w++}n.point[g]=F,g++}else if(k.isHemisphereLight){let F=e.get(k);F.skyColor.copy(k.color).multiplyScalar(L),F.groundColor.copy(k.groundColor).multiplyScalar(L),n.hemi[v]=F,v++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let D=n.hash;(D.sunLength!==h||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==b||D.hemiLength!==v||D.numSunShadows!==p||D.numDirectionalShadows!==M||D.numPointShadows!==w||D.numSpotShadows!==y||D.numSpotMaps!==S||D.numLightProbes!==C)&&(n.sun.length=h,n.directional.length=m,n.spot.length=x,n.rectArea.length=b,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,D.sunLength=h,D.directionalLength=m,D.pointLength=g,D.spotLength=x,D.rectAreaLength=b,D.hemiLength=v,D.numSunShadows=p,D.numDirectionalShadows=M,D.numPointShadows=w,D.numSpotShadows=y,D.numSpotMaps=S,D.numLightProbes=C,n.version=qE++)}function l(c,u){let d=0,f=0,h=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){let v=c[x];if(v.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),f++}else if(v.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let M=n.point[h];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function ox(s){let e=new YE(s),t=[],n=[],i=[];function r(d){u.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jE(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new ox(s),e.set(i,[o])):r>=a.length?(o=new ox(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var KE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZE=`uniform sampler2D shadow_pass;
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
}`,JE=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],QE=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],lx=new St,Ic=new U,Bm=new U;function eA(s,e,t){let n=new Cr,i=new ae,r=new ae,a=new Vt,o=new Uh,l=new Fh,c={},u=t.maxTextureSize,d={[Nr]:In,[In]:Nr,[li]:li},f=new Ts({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:KE,fragmentShader:ZE}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new Wt;p.setAttribute("position",new gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ke(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sc;let g=this.type;this.render=function(w,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Q_&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sc);let P=s.getRenderTarget(),C=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),N=s.state;N.setBlending(ha),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let W=g!==this.type;W&&y.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=w.length;k<G;k++){let L=w[k],I=L.shadow;if(I===void 0){Ye("WebGLShadowMap:",L,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;i.copy(I.mapSize);let V=I.getFrameExtents();i.multiply(V),r.copy(I.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/V.x),i.x=r.x*V.x,I.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/V.y),i.y=r.y*V.y,I.mapSize.y=r.y));let F=s.state.buffers.depth.getReversed();if(I.camera._reversedDepth=F,I.map===null||W===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Ao){if(L.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Ni(i.x,i.y,{format:Or,type:ls,minFilter:ai,magFilter:ai,generateMipmaps:!1}),I.map.texture.name=L.name+".shadowMap",I.map.depthTexture=new Js(i.x,i.y,Zi),I.map.depthTexture.name=L.name+".shadowMapDepth",I.map.depthTexture.format=js,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Tn,I.map.depthTexture.magFilter=Tn}else L.isPointLight?(I.map=new Dc(i.x),I.map.depthTexture=new Ql(i.x,os)):(I.map=new Ni(i.x,i.y),I.map.depthTexture=new Js(i.x,i.y,os)),I.map.depthTexture.name=L.name+".shadowMap",I.map.depthTexture.format=js,this.type===Sc?(I.map.depthTexture.compareFunction=F?xm:ym,I.map.depthTexture.minFilter=ai,I.map.depthTexture.magFilter=ai):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Tn,I.map.depthTexture.magFilter=Tn);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==i.x||I.map.height!==i.y)&&I.map.setSize(i.x,i.y);let A=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();L.isPointLight!==!0&&I.updateMatrices(L,S);let $=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:S.layers;for(let ce=0;ce<A;ce++){let Ie=I.getCamera(ce);if(L.isPointLight){let K=I.camera,fe=I.matrix,we=L.distance||K.far;we!==K.far&&(K.far=we,K.updateProjectionMatrix()),Ic.setFromMatrixPosition(L.matrixWorld),K.position.copy(Ic),Bm.copy(K.position),Bm.add(JE[ce]),K.up.copy(QE[ce]),K.lookAt(Bm),K.updateMatrixWorld(),fe.makeTranslation(-Ic.x,-Ic.y,-Ic.z),lx.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),I._frustum.setFromProjectionMatrix(lx,K.coordinateSystem,K.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)s.setRenderTarget(I.map,ce),s.clear();else{ce===0&&(s.setRenderTarget(I.map),s.clear());let K=I.getViewport(ce);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),N.viewport(a)}n=I.getFrustum(ce),v(y,S,Ie,L,$,this.type)}I.isPointLightShadow!==!0&&this.type===Ao&&x(I,S),I.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,C,D)};function x(w,y){let S=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ni(i.x,i.y,{format:Or,type:ls}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(y,null,S,f,_,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(y,null,S,h,_,null)}function b(w,y,S,P){let C=null,D=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)C=D;else if(C=S.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let N=C.uuid,W=y.uuid,k=c[N];k===void 0&&(k={},c[N]=k);let G=k[W];G===void 0&&(G=C.clone(),k[W]=G,y.addEventListener("dispose",M)),C=G}if(C.visible=y.visible,C.wireframe=y.wireframe,P===Ao?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:d[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=s.properties.get(C);N.light=S}return C}function v(w,y,S,P,C,D){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Ao)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let k=e.update(w),G=w.material;if(Array.isArray(G)){let L=k.groups;for(let I=0,V=L.length;I<V;I++){let F=L[I],A=G[F.materialIndex];if(A&&A.visible){let $=b(w,A,P,D);w.onBeforeShadow(s,w,y,S,k,$,F),s.renderBufferDirect(S,null,k,$,w,F),w.onAfterShadow(s,w,y,S,k,$,F)}}}else if(G.visible){let L=b(w,G,P,D);w.onBeforeShadow(s,w,y,S,k,L,null),s.renderBufferDirect(S,null,k,L,w,null),w.onAfterShadow(s,w,y,S,k,L,null)}}let W=w.children;for(let k=0,G=W.length;k<G;k++)v(W[k],y,S,P,C,D)}function M(w){w.target.removeEventListener("dispose",M);for(let S in c){let P=c[S],C=w.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function tA(s,e){function t(){let O=!1,ee=new Vt,J=null,xe=new Vt(0,0,0,0);return{setMask:function(de){J!==de&&!O&&(s.colorMask(de,de,de,de),J=de)},setLocked:function(de){O=de},setClear:function(de,ve,le,be,re){re===!0&&(de*=be,ve*=be,le*=be),ee.set(de,ve,le,be),xe.equals(ee)===!1&&(s.clearColor(de,ve,le,be),xe.copy(ee))},reset:function(){O=!1,J=null,xe.set(-1,0,0,0)}}}function n(){let O=!1,ee=!1,J=null,xe=null,de=null;return{setReversed:function(ve){if(ee!==ve){let le=e.get("EXT_clip_control");ve?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),ee=ve;let be=de;de=null,this.setClear(be)}},getReversed:function(){return ee},setTest:function(ve){ve?pe(s.DEPTH_TEST):ke(s.DEPTH_TEST)},setMask:function(ve){J!==ve&&!O&&(s.depthMask(ve),J=ve)},setFunc:function(ve){if(ee&&(ve=Iy[ve]),xe!==ve){switch(ve){case ph:s.depthFunc(s.NEVER);break;case mh:s.depthFunc(s.ALWAYS);break;case gh:s.depthFunc(s.LESS);break;case oo:s.depthFunc(s.LEQUAL);break;case _h:s.depthFunc(s.EQUAL);break;case yh:s.depthFunc(s.GEQUAL);break;case xh:s.depthFunc(s.GREATER);break;case vh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=ve}},setLocked:function(ve){O=ve},setClear:function(ve){de!==ve&&(de=ve,ee&&(ve=1-ve),s.clearDepth(ve))},reset:function(){O=!1,J=null,xe=null,de=null,ee=!1}}}function i(){let O=!1,ee=null,J=null,xe=null,de=null,ve=null,le=null,be=null,re=null;return{setTest:function(ne){O||(ne?pe(s.STENCIL_TEST):ke(s.STENCIL_TEST))},setMask:function(ne){ee!==ne&&!O&&(s.stencilMask(ne),ee=ne)},setFunc:function(ne,Me,ie){(J!==ne||xe!==Me||de!==ie)&&(s.stencilFunc(ne,Me,ie),J=ne,xe=Me,de=ie)},setOp:function(ne,Me,ie){(ve!==ne||le!==Me||be!==ie)&&(s.stencilOp(ne,Me,ie),ve=ne,le=Me,be=ie)},setLocked:function(ne){O=ne},setClear:function(ne){re!==ne&&(s.clearStencil(ne),re=ne)},reset:function(){O=!1,ee=null,J=null,xe=null,de=null,ve=null,le=null,be=null,re=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,u={},d={},f={},h=new WeakMap,p=[],_=null,m=!1,g=null,x=null,b=null,v=null,M=null,w=null,y=null,S=new Je(0,0,0),P=0,C=!1,D=null,N=null,W=null,k=null,G=null,L=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,V=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),I=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),I=V>=2);let A=null,$={},ce=s.getParameter(s.SCISSOR_BOX),Ie=s.getParameter(s.VIEWPORT),K=new Vt().fromArray(ce),fe=new Vt().fromArray(Ie);function we(O,ee,J,xe){let de=new Uint8Array(4),ve=s.createTexture();s.bindTexture(O,ve),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let le=0;le<J;le++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ee,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(ee+le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return ve}let Te={};Te[s.TEXTURE_2D]=we(s.TEXTURE_2D,s.TEXTURE_2D,1),Te[s.TEXTURE_CUBE_MAP]=we(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[s.TEXTURE_2D_ARRAY]=we(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Te[s.TEXTURE_3D]=we(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(s.DEPTH_TEST),a.setFunc(oo),H(!1),ge(em),pe(s.CULL_FACE),ue(ha);function pe(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function ke(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function We(O,ee){return f[O]!==ee?(s.bindFramebuffer(O,ee),f[O]=ee,O===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ee),O===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ee),!0):!1}function De(O,ee){let J=p,xe=!1;if(O){J=h.get(ee),J===void 0&&(J=[],h.set(ee,J));let de=O.textures;if(J.length!==de.length||J[0]!==s.COLOR_ATTACHMENT0){for(let ve=0,le=de.length;ve<le;ve++)J[ve]=s.COLOR_ATTACHMENT0+ve;J.length=de.length,xe=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,xe=!0);xe&&s.drawBuffers(J)}function Xe(O){return _!==O?(s.useProgram(O),_=O,!0):!1}let Le={[da]:s.FUNC_ADD,[ty]:s.FUNC_SUBTRACT,[ny]:s.FUNC_REVERSE_SUBTRACT};Le[iy]=s.MIN,Le[sy]=s.MAX;let Q={[ry]:s.ZERO,[ay]:s.ONE,[oy]:s.SRC_COLOR,[im]:s.SRC_ALPHA,[fy]:s.SRC_ALPHA_SATURATE,[hy]:s.DST_COLOR,[cy]:s.DST_ALPHA,[ly]:s.ONE_MINUS_SRC_COLOR,[sm]:s.ONE_MINUS_SRC_ALPHA,[dy]:s.ONE_MINUS_DST_COLOR,[uy]:s.ONE_MINUS_DST_ALPHA,[py]:s.CONSTANT_COLOR,[my]:s.ONE_MINUS_CONSTANT_COLOR,[gy]:s.CONSTANT_ALPHA,[_y]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(O,ee,J,xe,de,ve,le,be,re,ne){if(O===ha){m===!0&&(ke(s.BLEND),m=!1);return}if(m===!1&&(pe(s.BLEND),m=!0),O!==ey){if(O!==g||ne!==C){if((x!==da||M!==da)&&(s.blendEquation(s.FUNC_ADD),x=da,M=da),ne)switch(O){case Co:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ro:s.blendFunc(s.ONE,s.ONE);break;case tm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nm:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:je("WebGLState: Invalid blending: ",O);break}else switch(O){case Co:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ro:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case tm:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nm:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",O);break}b=null,v=null,w=null,y=null,S.set(0,0,0),P=0,g=O,C=ne}return}de=de||ee,ve=ve||J,le=le||xe,(ee!==x||de!==M)&&(s.blendEquationSeparate(Le[ee],Le[de]),x=ee,M=de),(J!==b||xe!==v||ve!==w||le!==y)&&(s.blendFuncSeparate(Q[J],Q[xe],Q[ve],Q[le]),b=J,v=xe,w=ve,y=le),(be.equals(S)===!1||re!==P)&&(s.blendColor(be.r,be.g,be.b,re),S.copy(be),P=re),g=O,C=!1}function he(O,ee){O.side===li?ke(s.CULL_FACE):pe(s.CULL_FACE);let J=O.side===In;ee&&(J=!J),H(J),O.blending===Co&&O.transparent===!1?ue(ha):ue(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let xe=O.stencilWrite;o.setTest(xe),xe&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ne(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?pe(s.SAMPLE_ALPHA_TO_COVERAGE):ke(s.SAMPLE_ALPHA_TO_COVERAGE)}function H(O){D!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),D=O)}function ge(O){O!==Z_?(pe(s.CULL_FACE),O!==N&&(O===em?s.cullFace(s.BACK):O===J_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ke(s.CULL_FACE),N=O}function qe(O){O!==W&&(I&&s.lineWidth(O),W=O)}function Ne(O,ee,J){O?(pe(s.POLYGON_OFFSET_FILL),(k!==ee||G!==J)&&(k=ee,G=J,a.getReversed()&&(ee=-ee,J=-J),s.polygonOffset(ee,J))):ke(s.POLYGON_OFFSET_FILL)}function Ge(O){O?pe(s.SCISSOR_TEST):ke(s.SCISSOR_TEST)}function et(O){O===void 0&&(O=s.TEXTURE0+L-1),A!==O&&(s.activeTexture(O),A=O)}function rt(O,ee,J){J===void 0&&(A===null?J=s.TEXTURE0+L-1:J=A);let xe=$[J];xe===void 0&&(xe={type:void 0,texture:void 0},$[J]=xe),(xe.type!==O||xe.texture!==ee)&&(A!==J&&(s.activeTexture(J),A=J),s.bindTexture(O,ee||Te[O]),xe.type=O,xe.texture=ee)}function z(){let O=$[A];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ut(){try{s.compressedTexImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function Qe(){try{s.compressedTexImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function Ze(){try{s.texSubImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function _e(){try{s.texSubImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function vt(){try{s.compressedTexSubImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function Fe(){try{s.compressedTexSubImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function $e(){try{s.texStorage2D(...arguments)}catch(O){je("WebGLState:",O)}}function R(){try{s.texStorage3D(...arguments)}catch(O){je("WebGLState:",O)}}function T(){try{s.texImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function q(){try{s.texImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function oe(O){return d[O]!==void 0?d[O]:s.getParameter(O)}function se(O,ee){d[O]!==ee&&(s.pixelStorei(O,ee),d[O]=ee)}function ye(O){K.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),K.copy(O))}function Se(O){fe.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),fe.copy(O))}function Y(O,ee){let J=c.get(ee);J===void 0&&(J=new WeakMap,c.set(ee,J));let xe=J.get(O);xe===void 0&&(xe=s.getUniformBlockIndex(ee,O.name),s.uniformBlockBinding(ee,xe,xe),J.set(O,xe))}function te(O,ee,J){let de=c.get(ee).get(O);l[de]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,de,J),l[de]=J)}function me(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},A=null,$={},f={},l={},h=new WeakMap,p=[],_=null,m=!1,g=null,x=null,b=null,v=null,M=null,w=null,y=null,S=new Je(0,0,0),P=0,C=!1,D=null,N=null,W=null,k=null,G=null,K.set(0,0,s.canvas.width,s.canvas.height),fe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:ke,bindFramebuffer:We,drawBuffers:De,useProgram:Xe,setBlending:ue,setMaterial:he,setFlipSided:H,setCullFace:ge,setLineWidth:qe,setPolygonOffset:Ne,setScissorTest:Ge,activeTexture:et,bindTexture:rt,unbindTexture:z,compressedTexImage2D:ut,compressedTexImage3D:Qe,texImage2D:T,texImage3D:q,pixelStorei:se,getParameter:oe,updateUBOMapping:Y,uniformBlockBinding:te,texStorage2D:$e,texStorage3D:R,texSubImage2D:Ze,texSubImage3D:_e,compressedTexSubImage2D:vt,compressedTexSubImage3D:Fe,scissor:ye,viewport:Se,reset:me}}function nA(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,u=new WeakMap,d=new Set,f,h=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return m?new OffscreenCanvas(R,T):zl("canvas")}function x(R,T,q){let oe=1,se=$e(R);if((se.width>q||se.height>q)&&(oe=q/Math.max(se.width,se.height)),oe<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let ye=Math.floor(oe*se.width),Se=Math.floor(oe*se.height);f===void 0&&(f=g(ye,Se));let Y=T?g(ye,Se):f;return Y.width=ye,Y.height=Se,Y.getContext("2d").drawImage(R,0,0,ye,Se),Ye("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ye+"x"+Se+")."),Y}else return"data"in R&&Ye("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function b(R){return R.generateMipmaps}function v(R){s.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(R,T,q,oe,se,ye=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Se;oe&&(Se=e.get("EXT_texture_norm16"),Se||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=T;if(T===s.RED&&(q===s.FLOAT&&(Y=s.R32F),q===s.HALF_FLOAT&&(Y=s.R16F),q===s.UNSIGNED_BYTE&&(Y=s.R8),q===s.UNSIGNED_SHORT&&Se&&(Y=Se.R16_EXT),q===s.SHORT&&Se&&(Y=Se.R16_SNORM_EXT)),T===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(Y=s.R8UI),q===s.UNSIGNED_SHORT&&(Y=s.R16UI),q===s.UNSIGNED_INT&&(Y=s.R32UI),q===s.BYTE&&(Y=s.R8I),q===s.SHORT&&(Y=s.R16I),q===s.INT&&(Y=s.R32I)),T===s.RG&&(q===s.FLOAT&&(Y=s.RG32F),q===s.HALF_FLOAT&&(Y=s.RG16F),q===s.UNSIGNED_BYTE&&(Y=s.RG8),q===s.UNSIGNED_SHORT&&Se&&(Y=Se.RG16_EXT),q===s.SHORT&&Se&&(Y=Se.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(Y=s.RG8UI),q===s.UNSIGNED_SHORT&&(Y=s.RG16UI),q===s.UNSIGNED_INT&&(Y=s.RG32UI),q===s.BYTE&&(Y=s.RG8I),q===s.SHORT&&(Y=s.RG16I),q===s.INT&&(Y=s.RG32I)),T===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),q===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),q===s.UNSIGNED_INT&&(Y=s.RGB32UI),q===s.BYTE&&(Y=s.RGB8I),q===s.SHORT&&(Y=s.RGB16I),q===s.INT&&(Y=s.RGB32I)),T===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),q===s.UNSIGNED_INT&&(Y=s.RGBA32UI),q===s.BYTE&&(Y=s.RGBA8I),q===s.SHORT&&(Y=s.RGBA16I),q===s.INT&&(Y=s.RGBA32I)),T===s.RGB&&(q===s.UNSIGNED_SHORT&&Se&&(Y=Se.RGB16_EXT),q===s.SHORT&&Se&&(Y=Se.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),T===s.RGBA){let te=ye?Bl:xt.getTransfer(se);q===s.FLOAT&&(Y=s.RGBA32F),q===s.HALF_FLOAT&&(Y=s.RGBA16F),q===s.UNSIGNED_BYTE&&(Y=te===Rt?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&Se&&(Y=Se.RGBA16_EXT),q===s.SHORT&&Se&&(Y=Se.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(R,T){let q;return R?T===null||T===os||T===pa?q=s.DEPTH24_STENCIL8:T===Zi?q=s.DEPTH32F_STENCIL8:T===ko&&(q=s.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===os||T===pa?q=s.DEPTH_COMPONENT24:T===Zi?q=s.DEPTH_COMPONENT32F:T===ko&&(q=s.DEPTH_COMPONENT16),q}function S(R,T){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==Tn&&R.minFilter!==ai?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function P(R){let T=new WeakRef(R);n.get(R).__ref=T,p.add(T),_.register(R,T,T)}function C(R){let T=n.get(R).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function D(R){W(R.target)}function N(R){k(R.target)}function W(R){R.removeEventListener("dispose",D),C(R),L(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function k(R){R.removeEventListener("dispose",N),C(R),V(R)}function G(){for(let R of p){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?k(T):W(T))}p.clear(),d.clear()}function L(R){let T=n.get(R);if(T.__webglInit===void 0)return;let q=R.source,oe=h.get(q);if(oe){let se=oe[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&I(R),Object.keys(oe).length===0&&h.delete(q)}n.remove(R)}function I(R){let T=n.get(R);s.deleteTexture(T.__webglTexture);let q=R.source,oe=h.get(q);delete oe[T.__cacheKey],a.memory.textures--}function V(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&W(q),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let ye=0;ye<T.__webglFramebuffer[se].length;ye++)s.deleteFramebuffer(T.__webglFramebuffer[se][ye]);else s.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)s.deleteFramebuffer(T.__webglFramebuffer[se]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let oe=R.textures;for(let se=0,ye=oe.length;se<ye;se++){let Se=n.get(oe[se]);Se.__webglTexture&&(s.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(oe[se])}n.remove(R)}let F=0;function A(){F=0}function $(){return F}function ce(R){F=R}function Ie(){let R=F;return R>=i.maxTextures&&Ye("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),F+=1,R}function K(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function fe(R,T){let q=n.get(R);if(R.isVideoTexture&&vt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let oe=R.image;if(oe===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{he(q,R,T);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+T)}function we(R,T){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){he(q,R,T);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+T)}function Te(R,T){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){he(q,R,T);return}t.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+T)}function pe(R,T){let q=n.get(R);if(R.version>0&&q.__version!==R.version){H(q,R,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+T)}let ke={[bh]:s.REPEAT,[xs]:s.CLAMP_TO_EDGE,[Sh]:s.MIRRORED_REPEAT},We={[Tn]:s.NEAREST,[vy]:s.NEAREST_MIPMAP_NEAREST,[wc]:s.NEAREST_MIPMAP_LINEAR,[ai]:s.LINEAR,[ed]:s.LINEAR_MIPMAP_NEAREST,[nr]:s.LINEAR_MIPMAP_LINEAR},De={[wy]:s.NEVER,[vm]:s.ALWAYS,[Ty]:s.LESS,[ym]:s.LEQUAL,[Ey]:s.EQUAL,[xm]:s.GEQUAL,[Ay]:s.GREATER,[Cy]:s.NOTEQUAL};function Xe(R,T){if(T.type===Zi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ai||T.magFilter===ed||T.magFilter===wc||T.magFilter===nr||T.minFilter===ai||T.minFilter===ed||T.minFilter===wc||T.minFilter===nr)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ke[T.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ke[T.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ke[T.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,We[T.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,We[T.minFilter]),T.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,De[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Tn||T.minFilter!==wc&&T.minFilter!==nr||T.type===Zi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Le(R,T){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",D),P(T));let oe=T.source,se=h.get(oe);se===void 0&&(se={},h.set(oe,se));let ye=K(T);if(ye!==R.__cacheKey){se[ye]===void 0&&(se[ye]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,q=!0),se[ye].usedTimes++;let Se=se[R.__cacheKey];Se!==void 0&&(se[R.__cacheKey].usedTimes--,Se.usedTimes===0&&I(T)),R.__cacheKey=ye,R.__webglTexture=se[ye].texture}return q}function Q(R,T,q){return Math.floor(Math.floor(R/q)/T)}function ue(R,T,q,oe){let ye=R.updateRanges;if(ye.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,q,oe,T.data);else{ye.sort((O,ee)=>O.start-ee.start);let Se=0;for(let O=1;O<ye.length;O++){let ee=ye[Se],J=ye[O],xe=ee.start+ee.count,de=Q(J.start,T.width,4),ve=Q(ee.start,T.width,4);J.start<=xe+1&&de===ve&&Q(J.start+J.count-1,T.width,4)===de?ee.count=Math.max(ee.count,J.start+J.count-ee.start):(++Se,ye[Se]=J)}ye.length=Se+1;let Y=t.getParameter(s.UNPACK_ROW_LENGTH),te=t.getParameter(s.UNPACK_SKIP_PIXELS),me=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let O=0,ee=ye.length;O<ee;O++){let J=ye[O],xe=Math.floor(J.start/4),de=Math.ceil(J.count/4),ve=xe%T.width,le=Math.floor(xe/T.width),be=de,re=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(s.UNPACK_SKIP_ROWS,le),t.texSubImage2D(s.TEXTURE_2D,0,ve,le,be,re,q,oe,T.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Y),t.pixelStorei(s.UNPACK_SKIP_PIXELS,te),t.pixelStorei(s.UNPACK_SKIP_ROWS,me)}}function he(R,T,q){let oe=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(oe=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(oe=s.TEXTURE_3D);let se=Le(R,T),ye=T.source;t.bindTexture(oe,R.__webglTexture,s.TEXTURE0+q);let Se=n.get(ye);if(ye.version!==Se.__version||se===!0){if(t.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap!="undefined"&&T.image instanceof ImageBitmap)===!1){let re=xt.getPrimaries(xt.workingColorSpace),ne=T.colorSpace===sr?null:xt.getPrimaries(T.colorSpace),Me=T.colorSpace===sr||re===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let te=x(T.image,!1,i.maxTextureSize);te=Fe(T,te);let me=r.convert(T.format,T.colorSpace),O=r.convert(T.type),ee=w(T.internalFormat,me,O,T.normalized,T.colorSpace,T.isVideoTexture);Xe(oe,T);let J,xe=T.mipmaps,de=T.isVideoTexture!==!0,ve=Se.__version===void 0||se===!0,le=ye.dataReady,be=S(T,te);if(T.isDepthTexture)ee=y(T.format===ir,T.type),ve&&(de?t.texStorage2D(s.TEXTURE_2D,1,ee,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,ee,te.width,te.height,0,me,O,null));else if(T.isDataTexture)if(xe.length>0){de&&ve&&t.texStorage2D(s.TEXTURE_2D,be,ee,xe[0].width,xe[0].height);for(let re=0,ne=xe.length;re<ne;re++)J=xe[re],de?le&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,J.width,J.height,me,O,J.data):t.texImage2D(s.TEXTURE_2D,re,ee,J.width,J.height,0,me,O,J.data);T.generateMipmaps=!1}else de?(ve&&t.texStorage2D(s.TEXTURE_2D,be,ee,te.width,te.height),le&&ue(T,te,me,O)):t.texImage2D(s.TEXTURE_2D,0,ee,te.width,te.height,0,me,O,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){de&&ve&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,ee,xe[0].width,xe[0].height,te.depth);for(let re=0,ne=xe.length;re<ne;re++)if(J=xe[re],T.format!==cs)if(me!==null)if(de){if(le)if(T.layerUpdates.size>0){let Me=Im(J.width,J.height,T.format,T.type);for(let ie of T.layerUpdates){let Re=J.data.subarray(ie*Me/J.data.BYTES_PER_ELEMENT,(ie+1)*Me/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,ie,J.width,J.height,1,me,Re)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,te.depth,me,J.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,re,ee,J.width,J.height,te.depth,0,J.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?le&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,te.depth,me,O,J.data):t.texImage3D(s.TEXTURE_2D_ARRAY,re,ee,J.width,J.height,te.depth,0,me,O,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{de&&ve&&t.texStorage2D(s.TEXTURE_2D,be,ee,xe[0].width,xe[0].height);for(let re=0,ne=xe.length;re<ne;re++)J=xe[re],T.format!==cs?me!==null?de?le&&t.compressedTexSubImage2D(s.TEXTURE_2D,re,0,0,J.width,J.height,me,J.data):t.compressedTexImage2D(s.TEXTURE_2D,re,ee,J.width,J.height,0,J.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?le&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,J.width,J.height,me,O,J.data):t.texImage2D(s.TEXTURE_2D,re,ee,J.width,J.height,0,me,O,J.data)}else if(T.isDataArrayTexture)if(de){if(ve&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,ee,te.width,te.height,te.depth),le)if(T.layerUpdates.size>0){let re=Im(te.width,te.height,T.format,T.type);for(let ne of T.layerUpdates){let Me=te.data.subarray(ne*re/te.data.BYTES_PER_ELEMENT,(ne+1)*re/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,te.width,te.height,1,me,O,Me)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,me,O,te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ee,te.width,te.height,te.depth,0,me,O,te.data);else if(T.isData3DTexture)de?(ve&&t.texStorage3D(s.TEXTURE_3D,be,ee,te.width,te.height,te.depth),le&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,me,O,te.data)):t.texImage3D(s.TEXTURE_3D,0,ee,te.width,te.height,te.depth,0,me,O,te.data);else if(T.isFramebufferTexture){if(ve)if(de)t.texStorage2D(s.TEXTURE_2D,be,ee,te.width,te.height);else{let re=te.width,ne=te.height;for(let Me=0;Me<be;Me++)t.texImage2D(s.TEXTURE_2D,Me,ee,re,ne,0,me,O,null),re>>=1,ne>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let re=s.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),te.parentNode!==re){re.appendChild(te),d.add(T),re.onpaint=ne=>{let Me=ne.changedElements;for(let ie of d)Me.includes(ie.image)&&(ie.needsUpdate=!0)},re.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,te);else{let Me=s.RGBA,ie=s.RGBA,Re=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Me,ie,Re,te)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(xe.length>0){if(de&&ve){let re=$e(xe[0]);t.texStorage2D(s.TEXTURE_2D,be,ee,re.width,re.height)}for(let re=0,ne=xe.length;re<ne;re++)J=xe[re],de?le&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,me,O,J):t.texImage2D(s.TEXTURE_2D,re,ee,me,O,J);T.generateMipmaps=!1}else if(de){if(ve){let re=$e(te);t.texStorage2D(s.TEXTURE_2D,be,ee,re.width,re.height)}le&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,O,te)}else t.texImage2D(s.TEXTURE_2D,0,ee,me,O,te);b(T)&&T.mipmapsAutoUpdate===!0&&v(oe),Se.__version=ye.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function H(R,T,q){if(T.image.length!==6)return;let oe=Le(R,T),se=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+q);let ye=n.get(se);if(se.version!==ye.__version||oe===!0){t.activeTexture(s.TEXTURE0+q);let Se=xt.getPrimaries(xt.workingColorSpace),Y=T.colorSpace===sr?null:xt.getPrimaries(T.colorSpace),te=T.colorSpace===sr||Se===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let me=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,ee=[];for(let ie=0;ie<6;ie++)!me&&!O?ee[ie]=x(T.image[ie],!0,i.maxCubemapSize):ee[ie]=O?T.image[ie].image:T.image[ie],ee[ie]=Fe(T,ee[ie]);let J=ee[0],xe=r.convert(T.format,T.colorSpace),de=r.convert(T.type),ve=w(T.internalFormat,xe,de,T.normalized,T.colorSpace),le=T.isVideoTexture!==!0,be=ye.__version===void 0||oe===!0,re=se.dataReady,ne=S(T,J);Xe(s.TEXTURE_CUBE_MAP,T);let Me;if(T.isDepthTexture){if(ve=y(T.format===ir,T.type),be)if(le)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let ie=0;ie<6;ie++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,J.width,J.height,0,xe,de,null)}else if(me){le&&be&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ne,ve,J.width,J.height);for(let ie=0;ie<6;ie++){Me=ee[ie].mipmaps;for(let Re=0;Re<Me.length;Re++){let mt=Me[Re];T.format!==cs?xe!==null?le?re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,0,0,mt.width,mt.height,xe,mt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,ve,mt.width,mt.height,0,mt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,0,0,mt.width,mt.height,xe,de,mt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,ve,mt.width,mt.height,0,xe,de,mt.data)}}}else{if(Me=T.mipmaps,le&&be){Me.length>0&&ne++;let ie=$e(ee[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ne,ve,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(O){le?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ee[ie].width,ee[ie].height,xe,de,ee[ie].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,ee[ie].width,ee[ie].height,0,xe,de,ee[ie].data);for(let Re=0;Re<Me.length;Re++){let nt=Me[Re].image[ie].image;le?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,0,0,nt.width,nt.height,xe,de,nt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,ve,nt.width,nt.height,0,xe,de,nt.data)}}else{le?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,xe,de,ee[ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,xe,de,ee[ie]);for(let Re=0;Re<Me.length;Re++){let mt=Me[Re];le?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,0,0,xe,de,mt.image[ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,ve,xe,de,mt.image[ie])}}}b(T)&&T.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),ye.__version=se.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ge(R,T,q,oe,se,ye){let Se=r.convert(q.format,q.colorSpace),Y=r.convert(q.type),te=w(q.internalFormat,Se,Y,q.normalized,q.colorSpace),me=n.get(T),O=n.get(q);if(O.__renderTarget=T,!me.__hasExternalTextures){let ee=Math.max(1,T.width>>ye),J=Math.max(1,T.height>>ye);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,ye,te,ee,J,T.depth,0,Se,Y,null):t.texImage2D(se,ye,te,ee,J,0,Se,Y,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),_e(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,se,O.__webglTexture,0,Ze(T)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,oe,se,O.__webglTexture,ye),t.bindFramebuffer(s.FRAMEBUFFER,null)}function qe(R,T,q){if(s.bindRenderbuffer(s.RENDERBUFFER,R),T.depthBuffer){let oe=T.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,ye=y(T.stencilBuffer,se),Se=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_e(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ze(T),ye,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze(T),ye,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ye,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,R)}else{let oe=T.textures;for(let se=0;se<oe.length;se++){let ye=oe[se],Se=r.convert(ye.format,ye.colorSpace),Y=r.convert(ye.type),te=w(ye.internalFormat,Se,Y,ye.normalized,ye.colorSpace);_e(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ze(T),te,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze(T),te,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,te,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ne(R,T,q){let oe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(T.depthTexture);se.__renderTarget=T;let ye=oe?T.depthTexture.image[0]:T.depthTexture.image;(!se.__webglTexture||ye.width!==T.width||ye.height!==T.height)&&(ye.width=T.width,ye.height=T.height,T.depthTexture.needsUpdate=!0),oe?pe(T.depthTexture,0):fe(T.depthTexture,0);let Se=se.__webglTexture,Y=Ze(T),te=oe?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,me=T.depthTexture.format===ir?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===js)_e(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,te,Se,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,me,te,Se,0);else if(T.depthTexture.format===ir)_e(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,te,Se,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,me,te,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(R){let T=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let oe=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),oe){let se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=oe}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let oe=0;oe<6;oe++)Ne(T.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?Ne(T.__webglFramebuffer[0],R,0):Ne(T.__webglFramebuffer,R,0);else if(q){T.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[oe]),T.__webglDepthbuffer[oe]===void 0)T.__webglDepthbuffer[oe]=s.createRenderbuffer(),qe(T.__webglDepthbuffer[oe],R,!1);else{let se=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=T.__webglDepthbuffer[oe];s.bindRenderbuffer(s.RENDERBUFFER,ye),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,ye)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),qe(T.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ye),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,ye)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function et(R,T,q){let oe=n.get(R);T!==void 0&&ge(oe.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&Ge(R)}function rt(R){let T=R.texture,q=n.get(R),oe=n.get(T);R.addEventListener("dispose",N),P(R);let se=R.textures,ye=R.isWebGLCubeRenderTarget===!0,Se=se.length>1;if(Se||(oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture()),oe.__version=T.version,a.memory.textures++),ye){q.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0){q.__webglFramebuffer[Y]=[];for(let te=0;te<T.mipmaps.length;te++)q.__webglFramebuffer[Y][te]=s.createFramebuffer()}else q.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)q.__webglFramebuffer[Y]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(Se)for(let Y=0,te=se.length;Y<te;Y++){let me=n.get(se[Y]);me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&_e(R)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Y=0;Y<se.length;Y++){let te=se[Y];q.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[Y]);let me=r.convert(te.format,te.colorSpace),O=r.convert(te.type),ee=w(te.internalFormat,me,O,te.normalized,te.colorSpace,R.isXRRenderTarget===!0),J=Ze(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,ee,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,q.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),qe(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ye){t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),Xe(s.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)ge(q.__webglFramebuffer[Y][te],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,te);else ge(q.__webglFramebuffer[Y],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);b(T)?v(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let Y=0,te=se.length;Y<te;Y++){let me=se[Y],O=n.get(me),ee=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ee,O.__webglTexture),Xe(ee,me),ge(q.__webglFramebuffer,R,me,s.COLOR_ATTACHMENT0+Y,ee,0),b(me)&&v(ee)}t.unbindTexture()}else{let Y=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Y,oe.__webglTexture),Xe(Y,T),T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)ge(q.__webglFramebuffer[te],R,T,s.COLOR_ATTACHMENT0,Y,te);else ge(q.__webglFramebuffer,R,T,s.COLOR_ATTACHMENT0,Y,0);b(T)?v(Y):T.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ge(R)}function z(R){let T=R.textures;for(let q=0,oe=T.length;q<oe;q++){let se=T[q];if(b(se)&&se.mipmapsAutoUpdate===!0){let ye=M(R),Se=n.get(se).__webglTexture;t.bindTexture(ye,Se),v(ye),t.unbindTexture()}}}let ut=[];function Qe(R){if(R.samples>0){if(_e(R)===!1){let T=R.textures,q=R.width,oe=R.height,se=s.COLOR_BUFFER_BIT,ye=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=n.get(R),Y=T.length>1;if(Y)for(let me=0;me<T.length;me++)t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let me=0;me<T.length;me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Se.__webglColorRenderbuffer[me]);let O=n.get(T[me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,O,0)}s.blitFramebuffer(0,0,q,oe,0,0,q,oe,se,s.NEAREST),l===!0&&(ut.length=0,ut.push(s.COLOR_ATTACHMENT0+me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ut.push(ye),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let me=0;me<T.length;me++){t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,Se.__webglColorRenderbuffer[me]);let O=n.get(T[me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,O,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ze(R){return Math.min(i.maxSamples,R.samples)}function _e(R){let T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function vt(R){let T=a.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function Fe(R,T){let q=R.colorSpace,oe=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Fl&&q!==sr&&(xt.getTransfer(q)===Rt?(oe!==cs||se!==_i)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",q)),T}function $e(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=A,this.getTextureUnits=$,this.setTextureUnits=ce,this.setTexture2D=fe,this.setTexture2DArray=we,this.setTexture3D=Te,this.setTextureCube=pe,this.rebindTextures=et,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=_e,this.dispose=G}function iA(s,e){function t(n,i=sr){let r,a=xt.getTransfer(i);if(n===_i)return s.UNSIGNED_BYTE;if(n===nd)return s.UNSIGNED_SHORT_4_4_4_4;if(n===id)return s.UNSIGNED_SHORT_5_5_5_1;if(n===pm)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===mm)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===dm)return s.BYTE;if(n===fm)return s.SHORT;if(n===ko)return s.UNSIGNED_SHORT;if(n===td)return s.INT;if(n===os)return s.UNSIGNED_INT;if(n===Zi)return s.FLOAT;if(n===ls)return s.HALF_FLOAT;if(n===gm)return s.ALPHA;if(n===_m)return s.RGB;if(n===cs)return s.RGBA;if(n===js)return s.DEPTH_COMPONENT;if(n===ir)return s.DEPTH_STENCIL;if(n===sd)return s.RED;if(n===rd)return s.RED_INTEGER;if(n===Or)return s.RG;if(n===ad)return s.RG_INTEGER;if(n===od)return s.RGBA_INTEGER;if(n===Tc||n===Ec||n===Ac||n===Cc)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ec)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ac)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ld||n===cd||n===ud||n===hd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ld)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ud)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dd||n===fd||n===pd||n===md||n===gd||n===Rc||n===_d)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dd||n===fd)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pd)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===md)return r.COMPRESSED_R11_EAC;if(n===gd)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rc)return r.COMPRESSED_RG11_EAC;if(n===_d)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yd||n===xd||n===vd||n===bd||n===Sd||n===Md||n===wd||n===Td||n===Ed||n===Ad||n===Cd||n===Rd||n===Pd||n===kd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yd)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xd)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vd)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bd)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sd)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Md)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wd)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Td)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ed)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ad)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cd)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rd)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pd)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kd)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Id||n===Ld||n===Dd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Id)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ld)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nd||n===Od||n===Pc||n===Ud)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nd)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Od)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ud)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pa?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var sA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rA=`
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

}`,qm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ec(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ts({vertexShader:sA,fragmentShader:rA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$m=class extends as{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null,_=typeof XRWebGLBinding!="undefined",m=new qm,g={},x=t.getContextAttributes(),b=null,v=null,M=[],w=[],y=new ae,S=null,P=null,C=new kn;C.viewport=new Vt;let D=new kn;D.viewport=new Vt;let N=[C,D],W=new jh,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let fe=M[K];return fe===void 0&&(fe=new po,M[K]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(K){let fe=M[K];return fe===void 0&&(fe=new po,M[K]=fe),fe.getGripSpace()},this.getHand=function(K){let fe=M[K];return fe===void 0&&(fe=new po,M[K]=fe),fe.getHandSpace()};function L(K){let fe=w.indexOf(K.inputSource);if(fe===-1)return;let we=M[fe];we!==void 0&&(we.update(K.inputSource,K.frame,c||a),we.dispatchEvent({type:K.type,data:K.inputSource}))}function I(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",V);for(let K=0;K<M.length;K++){let fe=w[K];fe!==null&&(w[K]=null,M[K].disconnect(fe))}k=null,G=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(b),h=null,f=null,d=null,i=null,v=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",I),i.addEventListener("inputsourceschange",V),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Te=null,pe=null;x.depth&&(pe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=x.stencil?ir:js,Te=x.stencil?pa:os);let ke={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(ke),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Ni(f.textureWidth,f.textureHeight,{format:cs,type:_i,depthTexture:new Js(f.textureWidth,f.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let we={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(i,t,we),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new Ni(h.framebufferWidth,h.framebufferHeight,{format:cs,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ie.setContext(i),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(K){for(let fe=0;fe<K.removed.length;fe++){let we=K.removed[fe],Te=w.indexOf(we);Te>=0&&(w[Te]=null,M[Te].disconnect(we))}for(let fe=0;fe<K.added.length;fe++){let we=K.added[fe],Te=w.indexOf(we);if(Te===-1){for(let ke=0;ke<M.length;ke++)if(ke>=w.length){w.push(we),Te=ke;break}else if(w[ke]===null){w[ke]=we,Te=ke;break}if(Te===-1)break}let pe=M[Te];pe&&pe.connect(we)}}function F(K,fe){fe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(fe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let fe=K.near,we=K.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(we=m.depthFar)),W.near=D.near=C.near=fe,W.far=D.far=C.far=we,(k!==W.near||G!==W.far)&&(i.updateRenderState({depthNear:W.near,depthFar:W.far}),k=W.near,G=W.far),W.layers.mask=K.layers.mask|6,C.layers.mask=W.layers.mask&-5,D.layers.mask=W.layers.mask&-3;let Te=K.parent,pe=W.cameras;F(W,Te);for(let ke=0;ke<pe.length;ke++)F(pe[ke],Te);W.projectionMatrix.copy(C.projectionMatrix),W.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),A(K,W,Te)};function A(K,fe,we){we===null?K.matrix.copy(fe.matrixWorld):(K.matrix.copy(we.matrixWorld),K.matrix.invert(),K.matrix.multiply(fe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(fe.projectionMatrix),K.projectionMatrixInverse.copy(fe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=uo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(K){return g[K]};let $=null;function ce(K,fe){if(u=fe.getViewerPose(c||a),p=fe,u!==null){let we=u.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let Te=!1;we.length!==W.cameras.length&&(W.cameras.length=0,Te=!0);for(let De=0;De<we.length;De++){let Xe=we[De],Le=null;if(h!==null)Le=h.getViewport(Xe);else{let ue=d.getViewSubImage(f,Xe);Le=ue.viewport,De===0&&(e.setRenderTargetTextures(v,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(v))}let Q=N[De];Q===void 0&&(Q=new kn,Q.layers.enable(De),Q.viewport=new Vt,N[De]=Q),Q.matrix.fromArray(Xe.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Xe.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Le.x,Le.y,Le.width,Le.height),De===0&&(W.matrix.copy(Q.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Te===!0&&W.cameras.push(Q)}let pe=i.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let De=d.getDepthInformation(we[0]);De&&De.isValid&&De.texture&&m.init(De,i.renderState)}if(pe&&pe.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let De=0;De<we.length;De++){let Xe=we[De].camera;if(Xe){let Le=g[Xe];Le||(Le=new ec,g[Xe]=Le);let Q=d.getCameraImage(Xe);Le.sourceTexture=Q}}}}for(let we=0;we<M.length;we++){let Te=w[we],pe=M[we];Te!==null&&pe!==void 0&&pe.update(Te,fe,c||a)}$&&$(K,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),p=null}let Ie=new cx;Ie.setAnimationLoop(ce),this.setAnimationLoop=function(K){$=K},this.dispose=function(){}}},aA=new St,xx=new tt;xx.set(-1,0,0,0,1,0,0,0,1);function oA(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Rm(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,x,b,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&h(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===In&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===In&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),b=x.envMap,v=x.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(aA.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(xx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===In&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function lA(s,e,t,n){let i={},r={};function a(x,b){let v=b.program;n.uniformBlockBinding(x,v,i[x.id])}function o(x,b){let v=i[x.id];v===void 0&&(p(x),v=l(x),i[x.id]=v,x.addEventListener("dispose",m));let M=b.program;n.updateUBOMapping(x,M);let w=e.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let b=s.createBuffer(),v=x.__size,M=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,v,M),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(x){let b=i[x.id],v=x.uniforms,M=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let w=0,y=v.length;w<y;w++){let S=v[w];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)u(S[P],w,P,M);else u(S,w,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(x,b,v,M){if(f(x,b,v,M)===!0){let w=x.__offset,y=x.value;if(Array.isArray(y)){let S=0;for(let P=0;P<y.length;P++){let C=y[P],D=_(C,!0);d(C,x.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,x.__data)}}function d(x,b,v){typeof x=="number"||typeof x=="boolean"?b[v]=x:x.isMatrix3?(b[v]=x.elements[0],b[v+1]=x.elements[1],b[v+2]=x.elements[2],b[v+3]=0,b[v+4]=x.elements[3],b[v+5]=x.elements[4],b[v+6]=x.elements[5],b[v+7]=0,b[v+8]=x.elements[6],b[v+9]=x.elements[7],b[v+10]=x.elements[8],b[v+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-v),v):x.toArray(b,v)}function f(x,b,v,M){let w=x.value,y=b+"_"+v;if(Array.isArray(w)){M[y]===void 0&&(M[y]=[]);let S=M[y],P=!1;for(let C=0;C<w.length;C++)h(w[C],S,C)===!0&&(P=!0);return P}return h(w,M,y)}function h(x,b,v){if(b[v]===void 0)return typeof x=="number"||typeof x=="boolean"?b[v]=x:ArrayBuffer.isView(x)?b[v]=x.slice():b[v]=x.clone(),!0;{let M=b[v];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return b[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function p(x){let b=x.uniforms,v=0,M=16;for(let y=0,S=b.length;y<S;y++){let P=Array.isArray(b[y])?b[y]:[b[y]];for(let C=0,D=P.length;C<D;C++){let N=P[C],W=Array.isArray(N.value)?N.value:[N.value],k=Array.isArray(b[y])||Array.isArray(N.value),G=v;for(let I=0,V=W.length;I<V;I++){let F=W[I],A=_(F,k),$=v%M,ce=$%A.boundary,Ie=$+ce;v+=ce,Ie!==0&&M-Ie<A.storage&&(v+=M-Ie),I===0&&(G=v),v+=A.storage}let L=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new L((v-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}let w=v%M;return w>0&&(v+=M-w),x.__size=v,x.__cache={},this}function _(x,b){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(x){let b=x.target;b.removeEventListener("dispose",m),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function g(){for(let x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:a,update:o,dispose:g}}var cA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),As=null;function uA(){return As===null&&(As=new $l(cA,16,16,Or,ls),As.name="DFG_LUT",As.minFilter=ai,As.magFilter=ai,As.wrapS=xs,As.wrapT=xs,As.generateMipmaps=!1,As.needsUpdate=!0),As}var Hd=class{constructor(e={}){let{canvas:t=Ry(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=_i}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=h,m=new Set([od,ad,rd]),g=new Set([_i,os,ko,pa,nd,id]),x=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},M=null,w=null,y=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,N=null,W=null,k=null,G=null;this._outputColorSpace=qn;let L=0,I=0,V=null,F=-1,A=null,$=new Vt,ce=new Vt,Ie=null,K=new Je(0),fe=0,we=t.width,Te=t.height,pe=1,ke=null,We=null,De=new Vt(0,0,we,Te),Xe=new Vt(0,0,we,Te),Le=!1,Q=new Cr,ue=new Ch,he=!1,H=!1,ge=new St,qe=new U,Ne=new Vt,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function rt(){return V===null?pe:1}let z=n;function ut(E,B){return t.getContext(E,B)}let Qe,Ze,_e,vt,Fe,$e,R,T,q,oe,se,ye,Se,Y,te,me,O,ee,J,xe,de,ve,le;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ie,!1),z===null){let B="webgl2";if(z=ut(B,E),z===null)throw ut(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(E){throw t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),je("WebGLRenderer: "+E.message),E}function be(){Qe=new bT(z),Qe.init(),de=new iA(z,Qe),Ze=new uT(z,Qe,e,de),_e=new tA(z,Qe),Ze.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),W=z.createFramebuffer(),k=z.createFramebuffer(),G=z.createFramebuffer(),vt=new wT(z),Fe=new HE,$e=new nA(z,Qe,_e,Fe,Ze,de,vt),R=new vT(C),T=new EM(z),ve=new lT(z,T),q=new ST(z,T,vt,ve),oe=new ET(z,q,T,ve,vt),ee=new TT(z,Ze,$e),te=new hT(Fe),se=new zE(C,R,Qe,Ze,ve,te),ye=new oA(C,Fe),Se=new VE,Y=new jE(Qe),O=new oT(C,R,_e,oe,p,l),me=new eA(C,oe,Ze),le=new lA(z,vt,Ze,_e),J=new cT(z,Qe,vt),xe=new MT(z,Qe,vt),vt.programs=se.programs,C.capabilities=Ze,C.extensions=Qe,C.properties=Fe,C.renderLists=Se,C.shadowMap=me,C.state=_e,C.info=vt}_!==_i&&(P=new CT(_,t.width,t.height,o,i,r));let re=new $m(C,z);this.xr=re,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=Qe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Qe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(E){E!==void 0&&(pe=E,this.setSize(we,Te,!1))},this.getSize=function(E){return E.set(we,Te)},this.setSize=function(E,B,Z=!0){if(re.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}we=E,Te=B,t.width=Math.floor(E*pe),t.height=Math.floor(B*pe),Z===!0&&(t.style.width=E+"px",t.style.height=B+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(we*pe,Te*pe).floor()},this.setDrawingBufferSize=function(E,B,Z){we=E,Te=B,pe=Z,t.width=Math.floor(E*Z),t.height=Math.floor(B*Z),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(_===_i){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(De)},this.setViewport=function(E,B,Z,X){E.isVector4?De.set(E.x,E.y,E.z,E.w):De.set(E,B,Z,X),_e.viewport($.copy(De).multiplyScalar(rt()).round())},this.getScissor=function(E){return E.copy(Xe)},this.setScissor=function(E,B,Z,X){E.isVector4?Xe.set(E.x,E.y,E.z,E.w):Xe.set(E,B,Z,X),_e.scissor(ce.copy(Xe).multiplyScalar(rt()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(E){_e.setScissorTest(Le=E)},this.setOpaqueSort=function(E){ke=E},this.setTransparentSort=function(E){We=E},this.getClearColor=function(E){return E.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,Z=!0){let X=0;if(E){let j=!1;if(V!==null){let Ae=V.texture.format;j=m.has(Ae)}if(j){let Ae=V.texture.type,Ue=g.has(Ae),Ee=O.getClearColor(),Pe=O.getClearAlpha(),Ve=Ee.r,it=Ee.g,gt=Ee.b;Ue?(x[0]=Ve,x[1]=it,x[2]=gt,x[3]=Pe,z.clearBufferuiv(z.COLOR,0,x)):(b[0]=Ve,b[1]=it,b[2]=gt,b[3]=Pe,z.clearBufferiv(z.COLOR,0,b))}else X|=z.COLOR_BUFFER_BIT}B&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),O.dispose(),Se.dispose(),Y.dispose(),$e.dispose(),Fe.dispose(),R.dispose(),oe.dispose(),q.dispose(),ve.dispose(),le.dispose(),se.dispose(),re.dispose(),re.removeEventListener("sessionstart",Lt),re.removeEventListener("sessionend",At),fn.stop()};function ne(E){E.preventDefault(),Hl("WebGLRenderer: Context Lost."),D=!0}function Me(){Hl("WebGLRenderer: Context Restored."),D=!1;let E=vt.autoReset,B=me.enabled,Z=me.autoUpdate,X=me.needsUpdate,j=me.type;be(),vt.autoReset=E,me.enabled=B,me.autoUpdate=Z,me.needsUpdate=X,me.type=j}function ie(E){je("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Re(E){let B=E.target;B.removeEventListener("dispose",Re),mt(B)}function mt(E){nt(E),Fe.remove(E)}function nt(E){let B=Fe.get(E).programs;B!==void 0&&(B.forEach(function(Z){se.releaseProgram(Z)}),E.isShaderMaterial&&se.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Z,X,j,Ae){B===null&&(B=Ge);let Ue=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ee=Fi(E,B,Z,X,j);_e.setMaterial(X,Ue);let Pe=Z.index,Ve=1;if(X.wireframe===!0){if(Pe=q.getWireframeAttribute(Z),Pe===void 0)return;Ve=2}let it=Z.drawRange,gt=Z.attributes.position,Be=it.start*Ve,_t=(it.start+it.count)*Ve;Ae!==null&&(Be=Math.max(Be,Ae.start*Ve),_t=Math.min(_t,(Ae.start+Ae.count)*Ve)),Pe!==null?(Be=Math.max(Be,0),_t=Math.min(_t,Pe.count)):gt!=null&&(Be=Math.max(Be,0),_t=Math.min(_t,gt.count));let ln=_t-Be;if(ln<0||ln===1/0)return;ve.setup(j,X,Ee,Z,Pe);let Ut,Nt=J;if(Pe!==null&&(Ut=T.get(Pe),Nt=xe,Nt.setIndex(Ut)),j.isMesh)X.wireframe===!0?(_e.setLineWidth(X.wireframeLinewidth*rt()),Nt.setMode(z.LINES)):Nt.setMode(z.TRIANGLES);else if(j.isLine){let Nn=X.linewidth;Nn===void 0&&(Nn=1),_e.setLineWidth(Nn*rt()),j.isLineSegments?Nt.setMode(z.LINES):j.isLineLoop?Nt.setMode(z.LINE_LOOP):Nt.setMode(z.LINE_STRIP)}else j.isPoints?Nt.setMode(z.POINTS):j.isSprite&&Nt.setMode(z.TRIANGLES);if(j.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))Nt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Nn=j._multiDrawStarts,ze=j._multiDrawCounts,jn=j._multiDrawCount,Tt=Pe?T.get(Pe).bytesPerElement:1,Ur=Fe.get(X).currentProgram.getUniforms();for(let On=0;On<jn;On++)Ur.setValue(z,"_gl_DrawID",On),Nt.render(Nn[On]/Tt,ze[On])}else if(j.isInstancedMesh)Nt.renderInstances(Be,ln,j.count);else if(Z.isInstancedBufferGeometry){let Nn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ze=Math.min(Z.instanceCount,Nn);Nt.renderInstances(Be,ln,ze)}else Nt.render(Be,ln)};function zt(E,B,Z,X){N!==null&&E.isNodeMaterial&&N.setObject(X,E),he===!0&&te.setState(E,Z,!1),E.transparent===!0&&E.side===li&&E.forceSinglePass===!1?(E.side=In,E.needsUpdate=!0,Mi(E,B,X),E.side=Nr,E.needsUpdate=!0,Mi(E,B,X),E.side=li):Mi(E,B,X)}this.compile=function(E,B,Z=null){Z===null&&(Z=E),N!==null&&N.renderStart(E,B,Z),w=Y.get(Z),w.init(B),S.push(w),Z.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),E!==Z&&E.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),H=this.localClippingEnabled,he=te.init(this.clippingPlanes,H),he===!0&&te.setGlobalState(this.clippingPlanes,B),N!==null&&me.render(w.state.shadowsArray,Z,B);let X=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ae=j.material;if(Ae)if(Array.isArray(Ae))for(let Ue=0;Ue<Ae.length;Ue++){let Ee=Ae[Ue];zt(Ee,Z,B,j),X.add(Ee)}else zt(Ae,Z,B,j),X.add(Ae)}),w=S.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(E,B,Z=null){let X=this.compile(E,B,Z);return new Promise(j=>{function Ae(){if(X.forEach(function(Ue){let Pe=Fe.get(Ue).currentProgram;(Pe===void 0||Pe.isReady())&&X.delete(Ue)}),X.size===0){j(E);return}setTimeout(Ae,10)}Qe.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let an=null;function Ht(E){an&&an(E)}function Lt(){fn.stop()}function At(){fn.start()}let fn=new cx;fn.setAnimationLoop(Ht),typeof self!="undefined"&&fn.setContext(self),this.setAnimationLoop=function(E){an=E,re.setAnimationLoop(E),E===null?fn.stop():fn.start()},re.addEventListener("sessionstart",Lt),re.addEventListener("sessionend",At),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(E,B);let Z=re.enabled===!0&&re.isPresenting===!0,X=P!==null&&(V===null||Z)&&P.begin(C,V);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(B),B=re.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,B,V),w=Y.get(E,S.length),w.init(B),w.state.textureUnits=$e.getTextureUnits(),S.push(w),ge.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ue.setFromArrayCamera(B):Q.setFromProjectionMatrix(ge,$i,B.reversedDepth),H=this.localClippingEnabled,he=te.init(this.clippingPlanes,H),M=Se.get(E,y.length),M.init(),y.push(M),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ue=C.xr.getDepthSensingMesh();Ue!==null&&Dt(Ue,B,-1/0,C.sortObjects)}Dt(E,B,0,C.sortObjects),M.finish(),N!==null&&N.updateLights(w.state.lightsArray),C.sortObjects===!0&&M.sort(ke,We),et=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,et&&O.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),he===!0&&te.beginShadows();let j=w.state.shadowsArray;if(me.render(j,E,B),he===!0&&te.endShadows(),(X&&P.hasRenderPass())===!1){let Ue=M.opaque,Ee=M.transmissive;if(w.setupLights(),B.isArrayCamera){let Pe=B.cameras;if(Ee.length>0)for(let Ve=0,it=Pe.length;Ve<it;Ve++){let gt=Pe[Ve];Si(Ue,Ee,E,gt)}et&&O.render(E);for(let Ve=0,it=Pe.length;Ve<it;Ve++){let gt=Pe[Ve];Dn(M,E,gt,gt.viewport)}}else Ee.length>0&&Si(Ue,Ee,E,B),et&&O.render(E),Dn(M,E,B)}V!==null&&I===0&&($e.updateMultisampleRenderTarget(V),$e.updateRenderTargetMipmap(V)),X&&P.end(C),E.isScene===!0&&E.onAfterRender(C,E,B),ve.resetDefaultState(),F=-1,A=null,S.pop(),S.length>0?(w=S[S.length-1],$e.setTextureUnits(w.state.textureUnits),he===!0&&te.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,N!==null&&N.renderEnd()};function Dt(E,B,Z,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Ue=B.isArrayCamera?ue:Q;if(!E.frustumCulled||E.intersectsFrustum(Ue)){X&&Ne.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ge);let Ee=oe.update(E),Pe=E.material;Pe.visible&&M.push(E,Ee,Pe,Z,Ne.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Ue=B.isArrayCamera?ue:Q;if(!E.frustumCulled||E.intersectsFrustum(Ue)){let Ee=oe.update(E),Pe=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ne.copy(E.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ne.copy(Ee.boundingSphere.center)),Ne.applyMatrix4(E.matrixWorld).applyMatrix4(ge)),Array.isArray(Pe)){let Ve=Ee.groups;for(let it=0,gt=Ve.length;it<gt;it++){let Be=Ve[it],_t=Pe[Be.materialIndex];_t&&_t.visible&&M.push(E,Ee,_t,Z,Ne.z,Be,B)}}else Pe.visible&&M.push(E,Ee,Pe,Z,Ne.z,null,B)}}}let Ae=E.children;for(let Ue=0,Ee=Ae.length;Ue<Ee;Ue++)Dt(Ae[Ue],B,Z,X)}function Dn(E,B,Z,X){let{opaque:j,transmissive:Ae,transparent:Ue}=E;w.setupLightsView(Z),he===!0&&te.setGlobalState(C.clippingPlanes,Z),X&&_e.viewport($.copy(X)),j.length>0&&Jt(j,B,Z),Ae.length>0&&Jt(Ae,B,Z),Ue.length>0&&Jt(Ue,B,Z),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Si(E,B,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let Be=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new Ni(1,1,{generateMipmaps:!0,type:Be?ls:_i,minFilter:nr,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Ae=w.state.transmissionRenderTarget[X.id],Ue=X.viewport||$;Ae.setSize(Ue.z*C.transmissionResolutionScale,Ue.w*C.transmissionResolutionScale);let Ee=C.getRenderTarget(),Pe=C.getActiveCubeFace(),Ve=C.getActiveMipmapLevel();C.setRenderTarget(Ae),C.getClearColor(K),fe=C.getClearAlpha(),fe<1&&C.setClearColor(16777215,.5),C.clear(),et&&O.render(Z);let it=C.toneMapping;C.toneMapping=Es;let gt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),he===!0&&te.setGlobalState(C.clippingPlanes,X),Jt(E,Z,X),$e.updateMultisampleRenderTarget(Ae),$e.updateRenderTargetMipmap(Ae),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let _t=0,ln=B.length;_t<ln;_t++){let Ut=B[_t],{object:Nt,geometry:Nn,material:ze,group:jn}=Ut;if(ze.side===li&&Nt.layers.test(X.layers)){let Tt=ze.side;ze.side=In,ze.needsUpdate=!0,on(Nt,Z,X,Nn,ze,jn),ze.side=Tt,ze.needsUpdate=!0,Be=!0}}Be===!0&&($e.updateMultisampleRenderTarget(Ae),$e.updateRenderTargetMipmap(Ae))}C.setRenderTarget(Ee,Pe,Ve),C.setClearColor(K,fe),gt!==void 0&&(X.viewport=gt),C.toneMapping=it}function Jt(E,B,Z){let X=B.isScene===!0?B.overrideMaterial:null;for(let j=0,Ae=E.length;j<Ae;j++){let Ue=E[j],{object:Ee,geometry:Pe,group:Ve}=Ue,it=Ue.material;it.allowOverride===!0&&X!==null&&(it=X),Ee.layers.test(Z.layers)&&on(Ee,B,Z,Pe,it,Ve)}}function on(E,B,Z,X,j,Ae){N!==null&&j.isNodeMaterial&&N.setObject(E,j),E.onBeforeRender(C,B,Z,X,j,Ae),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(C,B,Z,X,E,Ae),j.transparent===!0&&j.side===li&&j.forceSinglePass===!1?(j.side=In,j.needsUpdate=!0,C.renderBufferDirect(Z,B,X,j,E,Ae),j.side=Nr,j.needsUpdate=!0,C.renderBufferDirect(Z,B,X,j,E,Ae),j.side=li):C.renderBufferDirect(Z,B,X,j,E,Ae),E.onAfterRender(C,B,Z,X,j,Ae)}function pn(E){let B=0;for(let Z of E)Z.texture!==null&&B++;return B}function Mi(E,B,Z){B.isScene!==!0&&(B=Ge);let X=Fe.get(E),j=w.state.lights,Ae=w.state.shadowsArray,Ue=j.state.version,Ee=se.getParameters(E,j.state,Ae,B,Z,w.state.lightProbeGridArray),Pe=se.getProgramCacheKey(Ee),Ve=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let it=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=R.get(E.envMap||X.environment,it),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ve===void 0&&(E.addEventListener("dispose",Re),Ve=new Map,X.programs=Ve,X.programVariants=new Map);let gt=Ve.get(Pe);if(gt!==void 0){if(X.currentProgram===gt&&X.lightsStateVersion===Ue)return Qt(E,Ee),gt}else Ee.uniforms=se.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Z,Ee),E.onBeforeCompile(Ee,C),gt=se.acquireProgram(Ee,Pe),Ve.set(Pe,gt),X.uniforms=Ee.uniforms;let Be=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Be.clippingPlanes=te.uniform),Qt(E,Ee),X.needsLights=Xc(E),X.lightsStateVersion=Ue,X.needsLights&&(Be.ambientLightColor.value=j.state.ambient,Be.lightProbe.value=j.state.probe,Be.sunLights.value=j.state.sun,Be.sunLightShadows.value=j.state.sunShadow,Be.directionalLights.value=j.state.directional,Be.directionalLightShadows.value=j.state.directionalShadow,Be.spotLights.value=j.state.spot,Be.spotLightShadows.value=j.state.spotShadow,Be.rectAreaLights.value=j.state.rectArea,Be.ltc_1.value=j.state.rectAreaLTC1,Be.ltc_2.value=j.state.rectAreaLTC2,Be.pointLights.value=j.state.point,Be.pointLightShadows.value=j.state.pointShadow,Be.hemisphereLights.value=j.state.hemi,Be.sunShadowMatrix.value=j.state.sunShadowMatrix,Be.sunShadowCascade.value=j.state.sunShadowCascade,Be.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Be.spotLightMatrix.value=j.state.spotLightMatrix,Be.spotLightMap.value=j.state.spotLightMap,Be.pointShadowMatrix.value=j.state.pointShadowMatrix),X.numLightProbeGrids=pn(w.state.lightProbeGridArray),X.currentProgram=gt,X.uniformsList=null,gt}function va(E,B,Z,X,j){let Ae=Fe.get(E),Ue=Ae.currentProgram.id+","+X+","+j,Ee=Ae.programVariants.get(Ue);return Ee===void 0?(Ee=Mi(E,B,Z),Ae.programVariants.set(Ue,Ee)):(Ae.currentProgram=Ee,Ae.uniformsList=null,Ae.outputColorSpace=X,Ae.toneMapping=j),Ee}function mn(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Io.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Qt(E,B){let Z=Fe.get(E);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Fi(E,B,Z,X,j){B.isScene!==!0&&(B=Ge),$e.resetTextureUnits();let Ae=B.fog,Ue=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,Ee=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:xt.workingColorSpace,Pe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ve=R.get(X.envMap||Ue,Pe),it=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,gt=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Be=!!Z.morphAttributes.position,_t=!!Z.morphAttributes.normal,ln=!!Z.morphAttributes.color,Ut=Es;X.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ut=C.toneMapping);let Nt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Nn=Nt!==void 0?Nt.length:0,ze=Fe.get(X),jn=w.state.lights;if(he===!0&&(H===!0||E!==A)){let qt=E===A&&X.id===F;te.setState(X,E,qt)}let Tt=!1,Ur=!1;X.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==jn.state.version||j.isBatchedMesh&&ze.batching===!1||!j.isBatchedMesh&&ze.batching===!0||j.isBatchedMesh&&ze.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&ze.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&ze.instancing===!1||!j.isInstancedMesh&&ze.instancing===!0||j.isSkinnedMesh&&ze.skinning===!1||!j.isSkinnedMesh&&ze.skinning===!0||j.isInstancedMesh&&ze.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ze.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ze.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ze.instancingMorph===!1&&j.morphTexture!==null||ze.envMap!==Ve||X.fog===!0&&ze.fog!==Ae||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==te.numPlanes||ze.numIntersection!==te.numIntersection)||ze.vertexAlphas!==it||ze.vertexTangents!==gt||ze.morphTargets!==Be||ze.morphNormals!==_t||ze.morphColors!==ln||ze.morphTargetsCount!==Nn||ze.numLightProbeGrids!==pn(w.state.lightProbeGridArray)?Tt=!0:(ze.outputColorSpace!==Ee||ze.toneMapping!==Ut)&&(Ur=!0):(Tt=!0,ze.__version=X.version);let On=ze.currentProgram;(Tt===!0||Ur===!0)&&(On=Ur===!0?va(X,B,j,Ee,Ut):Mi(X,B,j),N&&X.isNodeMaterial&&N.onUpdateProgram(X,On,ze));let qc=!1,lr=!1,Fr=!1,wt=On.getUniforms(),An=ze.uniforms;if(_e.useProgram(On.program)&&(qc=!0,lr=!0,Fr=!0),X.id!==F&&(F=X.id,lr=!0),qc||A!==E){_e.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),wt.setValue(z,"projectionMatrix",E.projectionMatrix),wt.setValue(z,"viewMatrix",E.matrixWorldInverse);let bn=wt.map.cameraPosition;bn!==void 0&&bn.setValue(z,qe.setFromMatrixPosition(E.matrixWorld)),Ze.logarithmicDepthBuffer&&wt.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&wt.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),A!==E&&(A=E,lr=!0,Fr=!0)}if(ze.needsLights&&(jn.state.sunShadowMap.length>0&&wt.setValue(z,"sunShadowMap",jn.state.sunShadowMap,$e),jn.state.directionalShadowMap.length>0&&wt.setValue(z,"directionalShadowMap",jn.state.directionalShadowMap,$e),jn.state.spotShadowMap.length>0&&wt.setValue(z,"spotShadowMap",jn.state.spotShadowMap,$e),jn.state.pointShadowMap.length>0&&wt.setValue(z,"pointShadowMap",jn.state.pointShadowMap,$e)),j.isSkinnedMesh){wt.setOptional(z,j,"bindMatrix"),wt.setOptional(z,j,"bindMatrixInverse");let qt=j.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),wt.setValue(z,"boneTexture",qt.boneTexture,$e))}j.isBatchedMesh&&(wt.setOptional(z,j,"batchingTexture"),wt.setValue(z,"batchingTexture",j._matricesTexture,$e),wt.setOptional(z,j,"batchingIdTexture"),wt.setValue(z,"batchingIdTexture",j._indirectTexture,$e),wt.setOptional(z,j,"batchingColorTexture"),j._colorsTexture!==null&&wt.setValue(z,"batchingColorTexture",j._colorsTexture,$e));let es=Z.morphAttributes;if((es.position!==void 0||es.normal!==void 0||es.color!==void 0)&&ee.update(j,Z,On),(lr||ze.receiveShadow!==j.receiveShadow)&&(ze.receiveShadow=j.receiveShadow,wt.setValue(z,"receiveShadow",j.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(An.envMapIntensity.value=B.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=uA()),lr){if(wt.setValue(z,"toneMappingExposure",C.toneMappingExposure),ze.needsLights&&Go(An,Fr),Ae&&X.fog===!0&&ye.refreshFogUniforms(An,Ae),ye.refreshMaterialUniforms(An,X,pe,Te,w.state.transmissionRenderTarget[E.id]),ze.needsLights&&ze.numLightProbeGrids>0){let qt=v,bn=0;for(let ks of w.state.lightProbeGridArray)ks.texture!==null&&(qt.textures[bn]=ks.texture,qt.min[bn]=ks.boundingBox.min,qt.max[bn]=ks.boundingBox.max,qt.resolution[bn]=ks.resolution,bn++);for(let ks in qt)qt[ks].length=bn;An.probesSH.value=qt.textures,An.probesMin.value=qt.min,An.probesMax.value=qt.max,An.probesResolution.value=qt.resolution}Io.upload(z,mn(ze),An,$e)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Io.upload(z,mn(ze),An,$e),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&wt.setValue(z,"center",j.center),wt.setValue(z,"modelViewMatrix",j.modelViewMatrix),wt.setValue(z,"normalMatrix",j.normalMatrix),wt.setValue(z,"modelMatrix",j.matrixWorld),X.uniformsGroups!==void 0){let qt=X.uniformsGroups;for(let bn=0,ks=qt.length;bn<ks;bn++){let og=qt[bn];le.update(og,On),le.bind(og,On)}}return On}function Go(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Xc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,B,Z){let X=Fe.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Fe.get(E.texture).__webglTexture=B,Fe.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let Z=Fe.get(E);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Z=0){V=E,L=B,I=Z;let X=null,j=!1,Ae=!1;if(E){let Ee=Fe.get(E);if(Ee.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(z.FRAMEBUFFER,Ee.__webglFramebuffer),$.copy(E.viewport),ce.copy(E.scissor),Ie=E.scissorTest,_e.viewport($),_e.scissor(ce),_e.setScissorTest(Ie),F=-1;return}else if(Ee.__webglFramebuffer===void 0)$e.setupRenderTarget(E);else if(Ee.__hasExternalTextures)$e.rebindTextures(E,Fe.get(E.texture).__webglTexture,Fe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let it=E.depthTexture;if(Ee.__boundDepthTexture!==it){if(it!==null&&Fe.has(it)&&(E.width!==it.image.width||E.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(E)}}let Pe=E.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Ae=!0);let Ve=Fe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ve[B])?X=Ve[B][Z]:X=Ve[B],j=!0):E.samples>0&&$e.useMultisampledRTT(E)===!1?X=Fe.get(E).__webglMultisampledFramebuffer:Array.isArray(Ve)?X=Ve[Z]:X=Ve,$.copy(E.viewport),ce.copy(E.scissor),Ie=E.scissorTest}else $.copy(De).multiplyScalar(pe).floor(),ce.copy(Xe).multiplyScalar(pe).floor(),Ie=Le;if(Z!==0&&(X=W),_e.bindFramebuffer(z.FRAMEBUFFER,X)&&_e.drawBuffers(E,X),_e.viewport($),_e.scissor(ce),_e.setScissorTest(Ie),j){let Ee=Fe.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ee.__webglTexture,Z)}else if(Ae){let Ee=B;for(let Pe=0;Pe<E.textures.length;Pe++){let Ve=Fe.get(E.textures[Pe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Pe,Ve.__webglTexture,Z,Ee)}}else if(E!==null&&Z!==0){let Ee=Fe.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ee.__webglTexture,Z)}F=-1};function or(E){let B=Fe.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=Ze.textureFormatReadable(E.format),B.__typeReadable=Ze.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,Z,X,j,Ae,Ue,Ee=0){if(!(E&&E.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){_e.bindFramebuffer(z.FRAMEBUFFER,Pe);try{let Ve=E.textures[Ee],it=Ve.format,gt=Ve.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ee);let Be=or(Ve);if(Be.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&Z>=0&&Z<=E.height-j&&z.readPixels(B,Z,X,j,de.convert(it),de.convert(gt),Ae)}finally{let Ve=V!==null?Fe.get(V).__webglFramebuffer:null;_e.bindFramebuffer(z.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(E,B,Z,X,j,Ae,Ue,Ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(B>=0&&B<=E.width-X&&Z>=0&&Z<=E.height-j){_e.bindFramebuffer(z.FRAMEBUFFER,Pe);let Ve=E.textures[Ee],it=Ve.format,gt=Ve.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ee);let Be=or(Ve);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,_t),z.bufferData(z.PIXEL_PACK_BUFFER,Ae.byteLength,z.STREAM_READ),z.readPixels(B,Z,X,j,de.convert(it),de.convert(gt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let ln=V!==null?Fe.get(V).__webglFramebuffer:null;_e.bindFramebuffer(z.FRAMEBUFFER,ln);let Ut=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ky(z,Ut,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,_t),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ae),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(_t),z.deleteSync(Ut),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,Z=0){let X=Math.pow(2,-Z),j=Math.floor(E.image.width*X),Ae=Math.floor(E.image.height*X),Ue=B!==null?B.x:0,Ee=B!==null?B.y:0;$e.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,Ue,Ee,j,Ae),_e.unbindTexture()},this.copyTextureToTexture=function(E,B,Z=null,X=null,j=0,Ae=0){let Ue,Ee,Pe,Ve,it,gt,Be,_t,ln,Ut=E.isCompressedTexture?E.mipmaps[Ae]:E.image;if(Z!==null)Ue=Z.max.x-Z.min.x,Ee=Z.max.y-Z.min.y,Pe=Z.isBox3?Z.max.z-Z.min.z:1,Ve=Z.min.x,it=Z.min.y,gt=Z.isBox3?Z.min.z:0;else{let wt=Math.pow(2,-j);Ue=Math.floor(Ut.width*wt),Ee=Math.floor(Ut.height*wt),E.isDataArrayTexture?Pe=Ut.depth:E.isData3DTexture?Pe=Math.floor(Ut.depth*wt):Pe=1,Ve=0,it=0,gt=0}X!==null?(Be=X.x,_t=X.y,ln=X.z):(Be=0,_t=0,ln=0);let Nt=de.convert(B.format),Nn=de.convert(B.type),ze;B.isData3DTexture?($e.setTexture3D(B,0),ze=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?($e.setTexture2DArray(B,0),ze=z.TEXTURE_2D_ARRAY):($e.setTexture2D(B,0),ze=z.TEXTURE_2D),_e.activeTexture(z.TEXTURE0),_e.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),_e.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),_e.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let jn=_e.getParameter(z.UNPACK_ROW_LENGTH),Tt=_e.getParameter(z.UNPACK_IMAGE_HEIGHT),Ur=_e.getParameter(z.UNPACK_SKIP_PIXELS),On=_e.getParameter(z.UNPACK_SKIP_ROWS),qc=_e.getParameter(z.UNPACK_SKIP_IMAGES);_e.pixelStorei(z.UNPACK_ROW_LENGTH,Ut.width),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ut.height),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,Ve),_e.pixelStorei(z.UNPACK_SKIP_ROWS,it),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,gt);let lr=E.isDataArrayTexture||E.isData3DTexture,Fr=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let wt=Fe.get(E),An=Fe.get(B),es=Fe.get(wt.__renderTarget),qt=Fe.get(An.__renderTarget);_e.bindFramebuffer(z.READ_FRAMEBUFFER,es.__webglFramebuffer),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let bn=0;bn<Pe;bn++)lr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(E).__webglTexture,j,gt+bn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(B).__webglTexture,Ae,ln+bn)),z.blitFramebuffer(Ve,it,Ve+Ue,it+Ee,Be,_t,Be+Ue,_t+Ee,z.DEPTH_BUFFER_BIT,z.NEAREST);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||Fe.has(E)){let wt=Fe.get(E),An=Fe.get(B);_e.bindFramebuffer(z.READ_FRAMEBUFFER,k),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let es=0;es<Pe;es++)lr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,wt.__webglTexture,j,gt+es):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,wt.__webglTexture,j),Fr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,An.__webglTexture,Ae,ln+es):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,An.__webglTexture,Ae),j!==0?z.blitFramebuffer(Ve,it,Ve+Ue,it+Ee,Be,_t,Be+Ue,_t+Ee,z.COLOR_BUFFER_BIT,z.NEAREST):Fr?z.copyTexSubImage3D(ze,Ae,Be,_t,ln+es,Ve,it,Ue,Ee):z.copyTexSubImage2D(ze,Ae,Be,_t,Ve,it,Ue,Ee);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Fr?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(ze,Ae,Be,_t,ln,Ue,Ee,Pe,Nt,Nn,Ut.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(ze,Ae,Be,_t,ln,Ue,Ee,Pe,Nt,Ut.data):z.texSubImage3D(ze,Ae,Be,_t,ln,Ue,Ee,Pe,Nt,Nn,Ut):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ae,Be,_t,Ue,Ee,Nt,Nn,Ut.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ae,Be,_t,Ut.width,Ut.height,Nt,Ut.data):z.texSubImage2D(z.TEXTURE_2D,Ae,Be,_t,Ue,Ee,Nt,Nn,Ut);_e.pixelStorei(z.UNPACK_ROW_LENGTH,jn),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Tt),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,Ur),_e.pixelStorei(z.UNPACK_SKIP_ROWS,On),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,qc),Ae===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(ze),_e.unbindTexture()},this.initRenderTarget=function(E){Fe.get(E).__webglFramebuffer===void 0&&$e.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?$e.setTextureCube(E,0):E.isData3DTexture?$e.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?$e.setTexture2DArray(E,0):$e.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){L=0,I=0,V=null,_e.reset(),ve.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var vx={type:"change"},jm={type:"start"},Sx={type:"end"},Wd=new Ks,bx=new Li,dA=Math.cos(70*Am.DEG2RAD),vn=new U,yi=2*Math.PI,Et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ym=1e-6,Xd=class extends bc{constructor(e,t=null){super(e,t),this.state=Et.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Lr.ROTATE,MIDDLE:Lr.DOLLY,RIGHT:Lr.PAN},this.touches={ONE:Dr.ROTATE,TWO:Dr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Di,this._lastTargetPosition=new U,this._quat=new Di().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Eo,this._sphericalDelta=new Eo,this._scale=1,this._panOffset=new U,this._rotateStart=new ae,this._rotateEnd=new ae,this._rotateDelta=new ae,this._panStart=new ae,this._panEnd=new ae,this._panDelta=new ae,this._dollyStart=new ae,this._dollyEnd=new ae,this._dollyDelta=new ae,this._dollyDirection=new U,this._mouse=new ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pA.bind(this),this._onPointerDown=fA.bind(this),this._onPointerUp=mA.bind(this),this._onContextMenu=SA.bind(this),this._onMouseWheel=yA.bind(this),this._onKeyDown=xA.bind(this),this._onTouchStart=vA.bind(this),this._onTouchMove=bA.bind(this),this._onMouseDown=gA.bind(this),this._onMouseMove=_A.bind(this),this._interceptControlDown=MA.bind(this),this._interceptControlUp=wA.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Et.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vx),this.update(),this.state=Et.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;vn.copy(t).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===Et.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=yi:n>Math.PI&&(n-=yi),i<-Math.PI?i+=yi:i>Math.PI&&(i-=yi),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),t.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=vn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Wd.origin.copy(this.object.position),Wd.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wd.direction))<dA?this.object.lookAt(this.target):(bx.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wd.intersectPlane(bx,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ym||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ym||this._lastTargetPosition.distanceToSquared(this.target)>Ym?(this.dispatchEvent(vx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?yi/60*this.autoRotateSpeed*e:yi/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){vn.setFromMatrixColumn(t,0),vn.multiplyScalar(-e),this._panOffset.add(vn)}_panUp(e,t){this.screenSpacePanning===!0?vn.setFromMatrixColumn(t,1):(vn.setFromMatrixColumn(t,0),vn.crossVectors(this.object.up,vn)),vn.multiplyScalar(e),this._panOffset.add(vn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;vn.copy(i).sub(this.target);let r=vn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(yi*this._rotateDelta.x/t.clientHeight),this._rotateUp(yi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(yi*this._rotateDelta.x/t.clientHeight),this._rotateUp(yi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function fA(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function pA(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function mA(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Sx),this.state=Et.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function gA(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Lr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Et.DOLLY;break;case Lr.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Et.ROTATE}break;case Lr.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Et.PAN}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(jm)}function _A(s){switch(this.state){case Et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function yA(s){this.enabled===!1||this.enableZoom===!1||this.state!==Et.NONE||(s.preventDefault(),this.dispatchEvent(jm),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Sx))}function xA(s){this.enabled!==!1&&this._handleKeyDown(s)}function vA(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Dr.ROTATE:if(this.enableRotate===!1){this.state=Et.NONE;break}this._handleTouchStartRotate(s),this.state=Et.TOUCH_ROTATE;break;case Dr.PAN:if(this.enablePan===!1){this.state=Et.NONE;break}this._handleTouchStartPan(s),this.state=Et.TOUCH_PAN;break;default:this.state=Et.NONE}break;case 2:switch(this.touches.TWO){case Dr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Et.TOUCH_DOLLY_PAN;break;case Dr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Et.TOUCH_DOLLY_ROTATE;break;default:this.state=Et.NONE}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(jm)}function bA(s){switch(this._trackPointer(s),this.state){case Et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Et.NONE}}function SA(s){this.enabled!==!1&&s.preventDefault()}function MA(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wA(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var qd=class extends la{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ki;e.deleteAttribute("uv");let t=new Xt({side:In}),n=new Xt,i=new ua(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Ke(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new jl(e,n,6),o=new Zt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ke(e,No(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ke(e,No(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ke(e,No(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new Ke(e,No(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new Ke(e,No(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let h=new Ke(e,No(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function No(s){return new fc({color:0,emissive:16777215,emissiveIntensity:s})}var Oc=class extends Zt{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new ae(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this.rotation2D=e.rotation2D,this}},Oo=new U,Mx=new St,wx=new St,Tx=new U,Ex=new U,$d=class{constructor(e={}){let t=this,n,i,r,a,o={objects:new WeakMap},l=e.element!==void 0?e.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.sortObjects=!0,this.getSize=function(){return{width:n,height:i}},this.render=function(p,_){p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),Mx.copy(_.matrixWorldInverse),wx.multiplyMatrices(_.projectionMatrix,Mx),u(p,p,_),this.sortObjects&&h(p)},this.setSize=function(p,_){n=p,i=_,r=n/2,a=i/2,l.style.width=p+"px",l.style.height=_+"px"};function c(p){p.isCSS2DObject&&(p.element.style.display="none");for(let _=0,m=p.children.length;_<m;_++)c(p.children[_])}function u(p,_,m){if(p.visible===!1){c(p);return}if(p.isCSS2DObject){Oo.setFromMatrixPosition(p.matrixWorld),Oo.applyMatrix4(wx);let g=Oo.z>=-1&&Oo.z<=1&&p.layers.test(m.layers)===!0,x=p.element;if(x.style.display=g===!0?"":"none",g===!0){p.onBeforeRender(t,_,m);let v=100*p.center.x,M=100*p.center.y;x.style.transformOrigin=`${v}% ${M}%`;let w=-p.rotation2D,y=Oo.x*r+r,S=-Oo.y*a+a;x.style.transform=`translate(${-v}%, ${-M}%) translate(${y}px, ${S}px) rotate(${w}rad)`,x.parentNode!==l&&l.appendChild(x),p.onAfterRender(t,_,m)}let b={distanceToCameraSquared:d(m,p)};o.objects.set(p,b)}for(let g=0,x=p.children.length;g<x;g++)u(p.children[g],_,m)}function d(p,_){return Tx.setFromMatrixPosition(p.matrixWorld),Ex.setFromMatrixPosition(_.matrixWorld),Tx.distanceToSquared(Ex)}function f(p){let _=[];return p.traverseVisible(function(m){m.isCSS2DObject&&_.push(m)}),_}function h(p){let _=f(p).sort(function(g,x){if(g.renderOrder!==x.renderOrder)return x.renderOrder-g.renderOrder;let b=o.objects.get(g).distanceToCameraSquared,v=o.objects.get(x).distanceToCameraSquared;return b-v}),m=_.length;for(let g=0,x=_.length;g<x;g++)_[g].element.style.zIndex=m-g}}};var ft=5,Pt=10,dn=260,Ax=Math.SQRT1_2;function Yd(s,e,t,n,i){let r=document.createElement("canvas");r.width=s,r.height=e;let a=r.getContext("2d");a.fillStyle=t,a.fillRect(0,0,s,e);for(let l=0;l<s*e*.05;l++)a.fillStyle=n[Math.random()*n.length|0],a.globalAlpha=Math.random()*.35,a.fillRect(Math.random()*s,Math.random()*e,1+Math.random()*2,1+Math.random()*2);a.globalAlpha=1,a.strokeStyle="#ffffff10";for(let l=0;l<60;l++){a.beginPath();let c=Math.random()*e;a.moveTo(0,c),a.lineTo(s,c+(Math.random()-.5)*20),a.stroke()}i&&i(a,s,e);let o=new yo(r);return o.colorSpace=qn,o.anisotropy=4,o}function Uc(s,e,t,n,i){let r=s.createLinearGradient(0,t*n,0,t*i);r.addColorStop(0,"rgba(50,36,28,0.8)"),r.addColorStop(.2,"rgba(110,76,42,0.5)"),r.addColorStop(.4,"rgba(150,118,60,0.3)"),r.addColorStop(.65,"rgba(70,80,150,0.22)"),r.addColorStop(1,"rgba(70,80,150,0)"),s.fillStyle=r;let a=Math.min(n,i)*t,o=Math.max(n,i)*t;s.fillRect(0,a,e,o-a)}function Fc(s,e,t){if(s<=e||s>=t)return 0;let n=(s-e)/(t-e);return Math.sin(Math.PI*n)**2}function Km(s={}){var r,a,o;let e=(r=s.leg)!=null?r:Pt,t=(a=s.convex)!=null?a:1.1,n=s.convexRegion,i=(o=s.ripple)!=null?o:.28;return function(c,u){let d=ft+e*(1-u),f=e*u,h=4*u*(1-u),p=t;n&&(p+=n.amount*Fc(c,n.a,n.b));let _=(c+22*(u-.5)**2)/3.6,m=i*(.5+.5*Math.cos(_*Math.PI*2))*Math.sqrt(h),g=p*h+m;return d+=g*Ax,f+=g*Ax,{y:f,z:d}}}function Zm(s,e={}){var _,m,g;let t=(_=e.segs)!=null?_:320,n=(m=e.ring)!=null?m:20,i=(g=e.length)!=null?g:dn,r=[],a=[],o=[],l=new Je("#7d8288"),c=new Je("#4a4e54"),u=new Je("#6b5a45");for(let x=0;x<=t;x++){let b=-i/2+i*x/t;for(let v=0;v<=n;v++){let M=v/n,w=s(b,M),{y,z:S}=w;v===0&&(y-=.06),v===n&&(S-=.06),r.push(b,y,S);let P=.5+.5*Math.cos((b+22*(M-.5)**2)/3.6*Math.PI*2),C=c.clone().lerp(l,.35+.5*P),D=Math.min(M,1-M);D<.12&&C.lerp(u,(.12-D)/.12*.6),a.push(C.r,C.g,C.b)}}let d=n+1;for(let x=0;x<t;x++)for(let b=0;b<n;b++){let v=x*d+b,M=v+d;o.push(v,M,v+1,M,M+1,v+1)}let f=o.length,h=r.length/3;[0,t].forEach((x,b)=>{let v=-i/2+i*x/t,M=r.length/3;r.push(v,0,ft),a.push(.42,.44,.47);for(let w=0;w<n;w++){let y=x*d+w;b===0?o.push(M,y+1,y):o.push(M,y,y+1)}});let p=new Wt;return p.setAttribute("position",new at(r,3)),p.setAttribute("color",new at(a,3)),p.setIndex(o),p.computeVertexNormals(),p.userData={segs:t,ring:n,bodyCount:f,capStart:h,perSeg:n*6},p}function Cx(){let s=new Yi,e=Yd(512,512,"#3a4048",["#272c33","#4c535c","#1d2127","#5b6168"],(l,c,u)=>{Uc(l,c,u,(ft+Pt)/120+.5,(ft+Pt+14)/120+.5,"down"),Uc(l,c,u,(-ft-4)/120+.5,(-ft-14)/120+.5,"up")}),t=Yd(512,512,"#3d434b",["#272c33","#4c535c","#1d2127","#5b6168"],(l,c,u)=>{Uc(l,c,u,1-Pt/90,1-(Pt+13)/90,"up")}),n=new Xt({map:e,metalness:.55,roughness:.62}),i=new Xt({map:t,metalness:.55,roughness:.62}),r=new Xt({color:"#3a4047",metalness:.55,roughness:.55}),a=new Ke(new Ki(dn,12,120),[r,r,n,r,r,r]);a.position.y=-6;let o=new Ke(new Ki(dn,90,ft*2),[r,r,r,r,i,i]);return o.position.y=45,s.add(a,o),s}function Rx(s){let e=new Hd({antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.toneMapping=Mc,e.toneMappingExposure=1.05,e.outputColorSpace=qn,s.appendChild(e.domElement);let t=new la,n=new Lo(e);t.environment=n.fromScene(new qd,.04).texture;let i=new xc("#ffffff",1.4);return i.position.set(120,220,160),t.add(i),t.add(new mc("#9fc9ff","#1a1410",.5)),{renderer:e,scene:t}}function TA(){let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.15,"rgba(190,235,255,0.95)"),t.addColorStop(.4,"rgba(80,180,255,0.35)"),t.addColorStop(1,"rgba(40,120,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new yo(s)}function Px(s,e){let t=!0;return"IntersectionObserver"in window&&new IntersectionObserver(n=>{t=n[0].isIntersecting,e(t)},{threshold:.01}).observe(s),()=>t}function kx(s,e={}){let{renderer:t,scene:n}=Rx(s),i=new kn(32,1,1,3e3),r=window.matchMedia("(prefers-reduced-motion: reduce)").matches,a=new Yi;a.add(Cx());let o=Km({convex:1.2}),l=Zm(o),c=new Xt({vertexColors:!0,metalness:.6,roughness:.48,side:li}),u=new Ke(l,c);a.add(u);let d=new Ke(Zm(Km({convex:1})),c);d.scale.z=-1,a.add(d),n.add(a),a.rotation.y=-.5;let f=new Ke(new tr(5.5,24,16),new Zs({color:"#ffb35c",transparent:!0,opacity:.9}));f.scale.set(1.2,.5,.9);let h=new ql(new mo({map:TA(),blending:Ro,depthWrite:!1,transparent:!0}));h.scale.set(46,46,1);let p=new ua("#9fdcff",0,260,1.4),_=new Yi,m=new Ke(new xo(1.6,1.6,70,12),new Xt({color:"#c9b58f",roughness:.6,metalness:.2}));m.position.y=35;let g=new Ke(new xo(5,4,40,16),new Xt({color:"#1b1d22",roughness:.5}));g.position.y=88,_.add(m,g),_.rotation.x=-Math.PI/4,_.rotation.z=.25,a.add(_,f,h,p);let x=160,b=new Float32Array(x*3),v=new Float32Array(x*3),M=new Float32Array(x),w=new Wt;w.setAttribute("position",new gi(b,3));let y=new _o({color:"#ffcf7a",size:2.2,blending:Ro,transparent:!0,depthWrite:!1}),S=new Zl(w,y);S.frustumCulled=!1,a.add(S);let{segs:P,perSeg:C}=l.userData,D=9,N=0;function W(){let A=s.clientWidth,$=s.clientHeight;t.setSize(A,$,!1),i.aspect=A/$,e.offset&&A>860?i.setViewOffset(A,$,-A*.2,0,A,$):i.clearViewOffset(),i.updateProjectionMatrix()}W(),window.addEventListener("resize",W);let k=Px(s,()=>{});i.position.set(210,170,380);let G=new U(0,18,0),L=0,I=0;window.addEventListener("pointermove",A=>{L=A.clientX/window.innerWidth-.5,I=A.clientY/window.innerHeight-.5});let V=performance.now();function F(A=performance.now()){requestAnimationFrame(F);let $=Math.min((A-V)/1e3,.05);if(V=A,!k())return;N+=r?0:$;let ce=r?.999:N%(D+2.5)/D,Ie=Math.min(ce,1),K=ce<1,fe=Math.floor(Ie*P);l.setDrawRange(0,K?Math.max(0,fe*C):l.index.count);let we=-dn/2+dn*Ie,Te=new U(we,Pt*.45,ft+Pt*.45);_.position.copy(Te).add(new U(0,2,2)),_.visible=K,f.position.copy(Te),f.visible=K,h.position.copy(Te).add(new U(0,4,4));let pe=.75+Math.random()*.5;h.material.opacity=K?pe:0,p.position.copy(Te).add(new U(0,10,12)),p.intensity=K?2600*pe:0;for(let We=0;We<x;We++)M[We]-=$,M[We]<=0&&K?(M[We]=.4+Math.random()*.8,b[We*3]=Te.x,b[We*3+1]=Te.y+1,b[We*3+2]=Te.z+1,v[We*3]=(Math.random()-.5)*120,v[We*3+1]=40+Math.random()*110,v[We*3+2]=(Math.random()-.2)*110):M[We]>0?(v[We*3+1]-=260*$,b[We*3]+=v[We*3]*$,b[We*3+1]+=v[We*3+1]*$,b[We*3+2]+=v[We*3+2]*$,b[We*3+1]<0&&b[We*3+2]>-60&&(b[We*3+1]=0,v[We*3+1]*=-.3)):b[We*3+1]=-9999;w.attributes.position.needsUpdate=!0;let ke=r?0:Math.sin(N*.12)*.18;a.rotation.y=-.5+ke+L*.15,i.position.y=170-I*50,i.lookAt(G),t.render(n,i)}F()}var zc=[{id:"overlap",name:"Overlap",en:"Overlap",iso:"ISO 6520-1 No. 506",focus:[-105,2,18],what:'Logam las "meluber" dan menumpang di atas permukaan base metal tanpa menyatu (tidak fusi).',cause:"Travel speed terlalu lambat, arus terlalu rendah, sudut elektroda salah. Sering muncul di posisi 2F karena gravitasi.",check:'Lihat tepi bead di toe bawah: ada bibir yang "menggantung" dan garis gelap di bawahnya. Cek dengan kuku/scriber: ada celah?',why:"Celah di bawah overlap = takik (notch) tersembunyi. Bisa jadi titik awal retak."},{id:"undercut",name:"Undercut",en:"Undercut",iso:"ISO 6520-1 No. 5011 / 5012",focus:[-60,12,6],what:"Alur/parit yang tergerus di base metal tepat di toe las dan tidak terisi logam las.",cause:"Arus terlalu tinggi, busur terlalu panjang, sudut elektroda terlalu condong ke plat vertikal, travel speed terlalu cepat.",check:"Sorot senter menyamping di sepanjang toe \u2192 parit kelihatan sebagai bayangan gelap. Ukur kedalamannya pakai undercut gauge / bridge cam gauge.",why:"Mengurangi tebal plat & bikin konsentrasi tegangan. Batas kedalamannya beda-beda di tiap code. Ini bahan Misi 3!"},{id:"crack",name:"Crack (retak)",en:"Crack",iso:"ISO 6520-1 No. 100 (101 = memanjang)",focus:[-18,6,16],what:"Retak garis tipis di permukaan las. Bisa memanjang, melintang, di toe, atau di kawah (crater).",cause:"Hidrogen (elektroda lembap) + tegangan sisa + struktur keras \u2192 cold crack. Preheat kurang, restraint tinggi. Bisa juga hot crack saat pembekuan.",check:"Bersihkan permukaan, lihat dengan kaca pembesar & senter. Kalau ragu, minta NDT (MT/PT) sesuai prosedur.",why:"Di AWS D1.1 dan ISO 5817 (semua level), crack TIDAK diterima, berapa pun ukurannya."},{id:"porosity",name:"Porosity (pori permukaan)",en:"Surface pore",iso:"ISO 6520-1 No. 2017",focus:[20,6,16],what:"Lubang-lubang kecil di permukaan las karena gas yang terjebak saat logam membeku.",cause:"Elektroda/flux lembap, karat-oli-cat di permukaan, gas pelindung kurang atau tertiup angin (GMAW/FCAW), busur terlalu panjang.",check:"Hitung jumlah pori & ukur diameter terbesar. Catat posisinya di laporan.",why:"Pori di permukaan sering tanda ada pori juga di dalam. Batas jumlah & diameternya diatur code."},{id:"convex",name:"Excessive convexity",en:"Excessive convexity",iso:"ISO 6520-1 No. 503",focus:[72,8,18],what:"Profil las fillet terlalu cembung/menggembung dibanding bentuk ideal.",cause:"Arus rendah, travel speed lambat, terlalu banyak logam per pass, teknik ayunan kurang pas.",check:"Pakai fillet weld gauge / bridge cam gauge untuk mengukur convexity, lalu bandingkan dengan batas code.",why:"Sudut di toe jadi tajam \u2192 konsentrasi tegangan (jelek untuk beban berulang/fatigue). Juga buang-buang kawat & waktu."},{id:"spatter",name:"Spatter",en:"Spatter",iso:"ISO 6520-1 No. 602",focus:[30,2,40],what:"Butiran logam cair yang terlempar lalu menempel di permukaan base metal atau las.",cause:"Arus terlalu tinggi, busur panjang, polaritas salah, elektroda lembap, setting GMAW tidak pas.",check:"Lihat area sekitar las. Cek spesifikasi proyek: spatter biasanya wajib dibersihkan, terutama sebelum painting.",why:"Mengganggu coating & NDT, bisa jadi awal korosi, dan tanda kontrol proses kurang bagus."},{id:"arcstrike",name:"Arc strike",en:"Stray arc / arc strike",iso:"ISO 6520-1 No. 601",focus:[-100,1,48],what:'Bekas busur las yang nyala di luar area las, misalnya welder "nyoba" elektroda di plat.',cause:"Kebiasaan menyalakan busur di base metal, kabel massa/holder menyentuh benda kerja.",check:'Cari bintik gelap kecil dengan "cincin" warna di permukaan plat, jauh dari las.',why:"Bisa bikin titik keras & retak mikro. AWS D1.1: arc strike sebaiknya dihindari; kalau ada retak/cacat akibat arc strike, harus digerinda halus lalu diperiksa."}];function jd(s,e,t={}){let{renderer:n,scene:i}=Rx(s),r=new $d;r.domElement.style.position="absolute",r.domElement.style.inset="0",r.domElement.style.pointerEvents="none",s.appendChild(r.domElement);let a=new kn(38,1,1,3e3);a.position.set(150,140,230);let o=new Xd(a,n.domElement);o.enableDamping=!0,o.target.set(0,10,10),o.minDistance=40,o.maxDistance=520,o.maxPolarAngle=Math.PI*.62;let l=t.specimen==="bw02",c=l?Hc:zc,u=new Yi;i.add(u);let d=new Xt({vertexColors:!0,metalness:.6,roughness:.5,side:li}),f=new Xt({color:"#0d0907",roughness:.95,metalness:.1}),h=[],p={},_=new Zs({transparent:!0,opacity:0,depthWrite:!1});function m(L,I,V){let F=new Ke(new Ki(...I),_);F.position.set(...V),F.userData.defect=L,u.add(F),h.push(F)}let g=null;if(l)CA(u,m,d,f);else{u.add(Cx()),g=Km({convex:.9,convexRegion:{a:48,b:98,amount:3.4}}),u.add(new Ke(Zm(g),d));{let L=[];for(let F=-122;F<=-88;F+=2)L.push(new U(F,.9,ft+Pt+1.3+Math.sin(F*.4)*.3));let I=new Ke(new Rr(new Qs(L),40,1.7,10),d.clone());I.material.vertexColors=!1,I.material.color.set("#7b8087"),I.scale.y=1,u.add(I);let V=new Ke(new ws(34,.9),f);V.rotation.x=-Math.PI/2,V.position.set(-105,.05,ft+Pt+3.1),u.add(V),m("overlap",[40,8,10],[-105,2,ft+Pt+2])}{let L=new er,I=-76,V=-44;L.moveTo(I,0);for(let ce=I;ce<=V;ce+=1)L.lineTo(ce,.9+Math.sin(ce*.9)*.25+(ce===I||ce===V?-.8:0));for(let ce=V;ce>=I;ce-=1)L.lineTo(ce,-.1-Math.cos(ce*.7)*.15);let F=new Mo(L),A=new Ke(F,f);A.position.set(0,Pt+.55,ft+.06),u.add(A);let $=new Ke(new ws(32,.35),new Xt({color:"#a7adb5",metalness:.9,roughness:.25}));$.position.set(-60,Pt+1.75,ft+.07),u.add($),m("undercut",[36,6,6],[-60,Pt+1,ft+1])}{let L=[],I=.5;for(let A=-32;A<=-4;A+=.8){I+=(Math.random()-.5)*.06,I=Math.min(.62,Math.max(.38,I));let $=g(A,I);L.push(new U(A,$.y+.08,$.z+.08))}let V=new Ke(new Rr(new Qs(L),120,.22,6),f);u.add(V);let F=g(-18,.5);m("crack",[34,7,7],[-18,F.y,F.z])}{[[12,.45,.8],[16,.6,.55],[21,.38,.7],[24,.55,.45],[29,.5,.9],[33,.65,.5]].forEach(([V,F,A])=>{let $=g(V,F),ce=new Ke(new tr(A,14,10),new Xt({color:"#030303",roughness:1}));ce.position.set(V,$.y-.15,$.z-.15),u.add(ce);let Ie=new Ke(new dc(A+.15,.12,6,18),new Xt({color:"#b9bec5",metalness:.9,roughness:.3}));Ie.position.set(V,$.y+.05,$.z+.05),Ie.lookAt(V,$.y+10,$.z+10),u.add(Ie)});let I=g(22,.5);m("porosity",[28,8,8],[22,I.y,I.z])}{let L=g(73,.5);m("convex",[46,10,10],[73,L.y-1,L.z-1])}{let L=new Xt({color:"#9aa0a8",metalness:.85,roughness:.3}),I=RA(7);for(let V=0;V<46;V++){let F=.35+I()*.7,A=new Ke(new tr(F,10,8),L);A.position.set(5+I()*60,F*.5,ft+Pt+4+I()*34),A.scale.y=.6,u.add(A)}for(let V=0;V<14;V++){let F=.3+I()*.5,A=new Ke(new tr(F,10,8),L);A.position.set(10+I()*50,Pt+4+I()*20,ft+F*.4),A.scale.z=.6,u.add(A)}m("spatter",[64,4,38],[37,1,ft+Pt+21])}{let L=new Ke(new So(2.2,6,32),new Zs({color:"#6a5a8c",transparent:!0,opacity:.45}));L.rotation.x=-Math.PI/2,L.position.set(-100,.04,48);let I=new Ke(new So(1.6,3.4,32),new Zs({color:"#b08a4a",transparent:!0,opacity:.55}));I.rotation.x=-Math.PI/2,I.position.set(-100,.05,48);let V=new Ke(new tc(1.8,9),f);V.rotation.x=-Math.PI/2,V.position.set(-100,.06,48),u.add(L,I,V),m("arcstrike",[16,4,16],[-100,1,48])}}c.forEach((L,I)=>{let V=document.createElement("div");V.className="marker3d",V.textContent=I+1,V.title=L.name,V.addEventListener("click",A=>{A.stopPropagation(),D(L.id,!1)});let F=new Oc(V);F.position.set(...L.focus),F.position.y+=6,F.visible=!1,u.add(F),p[L.id]=F});let x=[],b=dn/2+.4,v=([L,I,V])=>{let F=document.createElement("div");F.className=`label3d ${V}`,F.textContent=L;let A=new Oc(F);A.position.set(...I),A.visible=!1,u.add(A),x.push(A)},M=L=>new go({color:L,depthTest:!1}),w=(L,I)=>{let V=new Kl(new Wt().setFromPoints(L.map(([F,A])=>new U(b+.3,F,A))),M(I));V.renderOrder=10,V.visible=!1,u.add(V),x.push(V)};if(l){let L=Bc(dn/2,.5);[["Face / cap",[b,L+4,0],""],["Toe",[b,2,-Ft/2-3],"hot"],["Toe",[b,xi+2,Ft/2+3],"hot"],["Reinforcement h",[b,L/2+1,-Ft/2-14],"hot"],["Lebar muka b",[b,L+9,0],"hot"],["Tebal t = 12",[b,-6,-22],""],["Misalignment",[b,xi/2,22],""]].forEach(v),w([[L+6,-Ft/2],[L+6,Ft/2]],"#ff7a1a"),w([[xi/2,-Ft/2-7],[L,-Ft/2-7]],"#ff7a1a"),w([[L,-Ft/2-8],[L,0]],"#ff7a1a"),w([[0,-16],[-us,-16]],"#49c6f2")}else{let L=g(dn/2,.5);[["Toe",[b,-2,ft+Pt+3],"hot"],["Toe",[b,Pt+3,ft-2],"hot"],["Face",[b,L.y+3.5,L.z+3.5],""],["Root",[b,-3,ft-4],""],["Leg z",[b,-6.5,ft+Pt/2],"hot"],["Leg z",[b,Pt/2,ft-7],"hot"],["Throat a",[b,Pt*.25-1,ft+Pt*.25+6],""]].forEach(v),w([[-3.5,ft],[-3.5,ft+Pt]],"#ff7a1a"),w([[-4.5,ft],[-2.5,ft]],"#ff7a1a"),w([[-4.5,ft+Pt],[-2.5,ft+Pt]],"#ff7a1a"),w([[0,ft-3.5],[Pt,ft-3.5]],"#ff7a1a"),w([[0,ft-4.5],[0,ft-2.5]],"#ff7a1a"),w([[Pt,ft-4.5],[Pt,ft-2.5]],"#ff7a1a"),w([[0,ft],[Pt/2,ft+Pt/2]],"#49c6f2")}let y=new vc,S=new ae,P=null;n.domElement.addEventListener("pointerdown",L=>{P=[L.clientX,L.clientY]}),n.domElement.addEventListener("pointerup",L=>{var F;if(!P||Math.hypot(L.clientX-P[0],L.clientY-P[1])>6)return;let I=n.domElement.getBoundingClientRect();S.set((L.clientX-I.left)/I.width*2-1,-((L.clientY-I.top)/I.height)*2+1),y.setFromCamera(S,a);let V=y.intersectObjects(h,!1)[0];V?D(V.object.userData.defect,!0):(F=e==null?void 0:e.onMiss)==null||F.call(e)});function C(L,I=70,V=[.25,.55,1]){let F=new U(...L),A=new U(...V).normalize(),$=F.clone().add(A.multiplyScalar(I));Mt.to(o.target,{x:F.x,y:F.y,z:F.z,duration:1.1,ease:"power2.inOut"}),Mt.to(a.position,{x:$.x,y:$.y,z:$.z,duration:1.1,ease:"power2.inOut"})}function D(L,I){var F,A;let V=c.find($=>$.id===L);V&&(p[L].visible=!0,C(V.focus,(F=V.dist)!=null?F:L==="spatter"?110:L==="arcstrike"?60:75,V.dir),(A=e==null?void 0:e.onSelect)==null||A.call(e,V,I))}function N(){let L=s.clientWidth,I=s.clientHeight;n.setSize(L,I,!1),r.setSize(L,I),a.aspect=L/I,a.updateProjectionMatrix()}N(),new ResizeObserver(N).observe(s);let W=Px(s,()=>{}),k=!1;function G(){requestAnimationFrame(G),W()&&(k&&(u.rotation.y+=.003),o.update(),n.render(i,a),r.render(i,a))}return G(),{select:D,showAnatomy(L){x.forEach(I=>{I.visible=L}),L&&(u.rotation.y=0,l?C([dn/2,2,0],60,[1,.25,.15]):C([dn/2,3,ft+4],42,[1,.3,.45]))},showAll(L){c.forEach(I=>{p[I.id].visible=L||p[I.id].userData.found})},markFound(L){p[L].userData.found=!0,p[L].visible=!0},autoRotate(L){k=L},reset(){u.rotation.y=0,Mt.to(o.target,{x:0,y:10,z:10,duration:1}),Mt.to(a.position,{x:150,y:140,z:230,duration:1})}}}var us=12,xi=1,Ft=16;function EA(s){let e=2;return e+=1.6*Fc(s,38,96),e-=2.8*Fc(s,-66,-24),e-=1.4*Fc(s,112,138),e}function Bc(s,e){let t=4*e*(1-e),n=(s+26*(e-.5)**2)/3.4,i=.22*(.5+.5*Math.cos(n*Math.PI*2))*Math.sqrt(t);return xi*e+EA(s)*t+i}function AA(){let t=[],n=[],i=[],r=new Je("#7d8288"),a=new Je("#4a4e54"),o=new Je("#6b5a45");for(let u=0;u<=320;u++){let d=-dn/2+dn*u/320;for(let f=0;f<=22;f++){let h=f/22,p=Bc(d,h);(f===0||f===22)&&(p-=.05),t.push(d,p,-Ft/2+Ft*h);let _=.5+.5*Math.cos((d+26*(h-.5)**2)/3.4*Math.PI*2),m=a.clone().lerp(r,.35+.5*_),g=Math.min(h,1-h);g<.1&&m.lerp(o,(.1-g)/.1*.6);let x=Fc(d,-66,-24)*4*h*(1-h);x>0&&m.multiplyScalar(1-.45*x),n.push(m.r,m.g,m.b)}}let l=23;for(let u=0;u<320;u++)for(let d=0;d<22;d++){let f=u*l+d,h=f+l;i.push(f,h,f+1,h,h+1,f+1)}[0,320].forEach(u=>{let d=-dn/2+dn*u/320,f=t.length/3;for(let h=0;h<=22;h++){let p=h/22;t.push(d,xi*p-.05,-Ft/2+Ft*p),n.push(.42,.44,.47)}for(let h=0;h<22;h++){let p=u*l+h,_=f+h;i.push(p,_,p+1,_,_+1,p+1)}});let c=new Wt;return c.setAttribute("position",new at(t,3)),c.setAttribute("color",new at(n,3)),c.setIndex(i),c.computeVertexNormals(),c}function CA(s,e,t,n){let r=["#272c33","#4c535c","#1d2127","#5b6168"],a=Yd(512,512,"#3a4048",r,(m,g,x)=>Uc(m,g,x,1,.84)),o=Yd(512,512,"#3a4048",r,(m,g,x)=>Uc(m,g,x,0,16/100)),l=new Xt({color:"#3a4047",metalness:.55,roughness:.55,side:li}),c=new Xt({map:a,metalness:.55,roughness:.62}),u=new Xt({map:o,metalness:.55,roughness:.62}),d=7,f=(m,g)=>{let x=new er;x.moveTo(m[0][0],m[0][1]),m.slice(1).forEach(([M,w])=>x.lineTo(M,w));let b=new hc(x,{depth:dn,bevelEnabled:!1});b.rotateY(-Math.PI/2),b.translate(dn/2,0,0);let v=new Ke(b,g);return s.add(v),v};f([[-100,-us],[-1,-us],[-1,-us+1.5],[-d,0],[-100,0]],l),f([[1,-us+xi],[100,-us+xi],[100,xi],[d,xi],[1,-us+1.5+xi]],l);let h=new Xt({color:"#6f747b",metalness:.6,roughness:.5,side:li});f([[-d,-.05],[-1,-us+1.5],[-1,-us],[1,-us+xi],[1,-us+1.5+xi],[d,xi-.05],[0,-1.2]],h);let p=new Ke(new ws(dn,100-d),c);p.rotation.x=-Math.PI/2,p.position.set(0,.01,-(100+d)/2);let _=new Ke(new ws(dn,100-d),u);_.rotation.x=-Math.PI/2,_.position.set(0,xi+.01,(100+d)/2),s.add(p,_),s.add(new Ke(AA(),t)),e("reinf",[56,8,Ft],[67,3,0]),e("misalign",[14,6,12],[-dn/2+6,.5,Ft/2+6]);{let m=new er,g=-116,x=-82;m.moveTo(g,0);for(let v=g;v<=x;v+=1)m.lineTo(v,1+Math.sin(v*.8)*.25);for(let v=x;v>=g;v-=1)m.lineTo(v,Math.cos(v*.6)*.15);let b=new Ke(new Mo(m),n);b.rotation.x=-Math.PI/2,b.position.set(0,.04,-Ft/2-.1),s.add(b),e("undercut",[38,5,6],[-99,.5,-Ft/2-1])}e("underfill",[44,6,Ft],[-45,.5,0]);{let m=[];for(let g=.12;g<=.88;g+=.04){let x=-4+Math.sin(g*19)*.7;m.push(new U(x,Bc(x,g)+.08,-Ft/2+Ft*g))}s.add(new Ke(new Rr(new Qs(m),60,.22,6),n)),e("tcrack",[10,8,Ft],[-4,2.5,0])}[[104,.42,.6],[109,.6,.4]].forEach(([m,g,x])=>{let b=Bc(m,g),v=new Ke(new tr(x,14,10),new Xt({color:"#030303",roughness:1}));v.position.set(m,b-.12,-Ft/2+Ft*g),s.add(v)}),e("porosity",[16,7,10],[106.5,3,0]),[0,2.1,4.2].forEach(x=>{let b=[];for(let v=0;v<=3.2;v+=.4){let M=124+Math.cos(x)*v,w=.5+Math.sin(x)*v/Ft;b.push(new U(M,Bc(M,w)+.08,-Ft/2+Ft*w))}s.add(new Ke(new Rr(new Qs(b),16,.16,5),n))}),e("cratercrack",[10,6,10],[124,1.5,0])}var Hc=[{id:"reinf",name:"Reinforcement berlebih",en:"Excess weld metal",iso:"ISO 6520-1 No. 502",focus:[67,4,0],dist:80,what:"Logam las di muka (cap) menonjol terlalu tinggi dari permukaan plat.",cause:"Terlalu banyak logam per pass, travel speed lambat, jumlah pass cap kebanyakan.",check:"Ukur tinggi reinforcement (h) dengan bridge cam gauge di titik tertinggi; ukur juga lebar muka (b).",why:"Sudut di toe jadi tajam \u2192 konsentrasi tegangan, buruk untuk fatigue. AWS & ISO membatasi tingginya."},{id:"misalign",name:"Misalignment (hi-lo)",en:"Linear misalignment",iso:"ISO 6520-1 No. 507",focus:[-dn/2,.5,6],dist:55,dir:[-1,.35,.5],what:"Permukaan dua plat yang disambung tidak sejajar: satu lebih tinggi dari yang lain.",cause:"Fit-up kurang presisi, tack weld lepas, distorsi saat pengelasan. (Ingat materi fit-up Paket 1!)",check:"Ukur beda tinggi dengan hi-lo gauge, idealnya sudah dicek saat fit-up sebelum dilas.",why:"Menambah tegangan lentur di sambungan. Batasnya dihitung terhadap tebal plat."},{id:"undercut",name:"Undercut",en:"Undercut",iso:"ISO 6520-1 No. 5011 / 5012",focus:[-99,1,-Ft/2],dist:60,what:"Alur tergerus di base metal sepanjang toe las groove.",cause:"Arus terlalu tinggi, busur panjang, ayunan berhenti kurang lama di tepi.",check:"Sorot senter menyamping, ukur kedalaman dengan bridge cam gauge di titik terdalam.",why:"Takik di toe = awal retak. Batasnya beda per code & jenis beban."},{id:"underfill",name:"Underfill (groove kurang terisi)",en:"Incompletely filled groove",iso:"ISO 6520-1 No. 511",focus:[-45,0,0],dist:50,dir:[.45,.22,1],what:"Muka las lebih rendah dari permukaan plat: groove belum terisi penuh.",cause:"Pass cap kurang, travel speed terlalu cepat, salah perhitungan jumlah lapisan.",check:"Letakkan mistar/bridge cam melintang di atas las; ukur kedalaman bagian yang cekung di bawah permukaan plat.",why:"Tebal las efektif berkurang \u2192 kekuatan sambungan turun."},{id:"tcrack",name:"Crack melintang",en:"Transverse crack",iso:"ISO 6520-1 No. 102",focus:[-4,3,0],dist:60,what:"Retak yang memotong las secara melintang (tegak lurus arah las).",cause:"Hidrogen + tegangan sisa + struktur keras (cold crack); preheat kurang; restraint tinggi.",check:"Bersihkan, lihat dengan kaca pembesar & senter; konfirmasi dengan MT/PT bila perlu.",why:"Crack tidak diterima di AWS D1.1 maupun ISO 5817 semua level."},{id:"porosity",name:"Porosity permukaan",en:"Surface pore",iso:"ISO 6520-1 No. 2017",focus:[106,3,0],dist:55,what:"Lubang gas di permukaan cap.",cause:"Elektroda/flux lembap, permukaan kotor, gas pelindung terganggu angin.",check:"Hitung jumlah dan ukur diameter pori terbesar per panjang las.",why:"Pada butt CJP yang tegak lurus tegangan tarik, AWS tidak mengizinkan porositas terlihat sama sekali."},{id:"cratercrack",name:"Crater crack",en:"Crater crack",iso:"ISO 6520-1 No. 104",focus:[124,2,0],dist:50,what:"Retak (sering berbentuk bintang) di kawah ujung las.",cause:"Busur dimatikan mendadak tanpa mengisi kawah; penyusutan saat membeku.",check:"Periksa setiap ujung las/titik stop-start; kawah harus terisi.",why:"AWS: crack apa pun ditolak dan kawah wajib terisi. ISO 5817: tidak boleh di level B & C, boleh di level D."}];function RA(s){return function(){s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ix(s){if(!s)return;let e=s.querySelector(".story-figure svg"),t=[...s.querySelectorAll(".story-step")],n=c=>e.querySelector(c),i=window.matchMedia("(prefers-reduced-motion: reduce)").matches;i||(Mt.to(n("#waves"),{x:-120,duration:6,ease:"none",repeat:-1}),Mt.to(n("#waves2"),{x:120,duration:9,ease:"none",repeat:-1}),Mt.to(n("#bob"),{y:4,duration:2.4,yoyo:!0,repeat:-1,ease:"sine.inOut"}));let r=n("#crackPath"),a=n("#crackPath2");[r,a].forEach(c=>{let u=c.getTotalLength();c.style.strokeDasharray=u,c.style.strokeDashoffset=u,c.dataset.len=u});let o=Mt.timeline({paused:!0,defaults:{duration:1,ease:"power2.inOut"}});o.addLabel("s1",0).to(n("#braceGlow"),{opacity:1},"s1+=0.2").to(n("#rigDim"),{opacity:.55},"s1+=0.2").fromTo(n("#inset"),{opacity:0,scale:.4,svgOrigin:"376 420"},{opacity:1,scale:1,svgOrigin:"376 420"},"s1+=0.4").addLabel("s2").to(r,{strokeDashoffset:+r.dataset.len*.72},"s2").to(n("#paint"),{opacity:1},"s2+=0.4").addLabel("s3").to(r,{strokeDashoffset:0},"s3").to(a,{strokeDashoffset:0},"s3+=0.3").to(n("#loadArrows"),{opacity:1},"s3").to(n("#paint"),{opacity:.3},"s3").addLabel("s4").to(n("#inset"),{opacity:0,scale:.4,svgOrigin:"376 420"},"s4").to(n("#loadArrows"),{opacity:0},"s4").to(n("#rigDim"),{opacity:0},"s4").to(n("#braceA"),{rotation:14,svgOrigin:"316 420"},"s4+=0.5").to(n("#braceB"),{rotation:-18,svgOrigin:"436 420"},"s4+=0.5").to(n("#colD"),{x:60,y:70,rotation:24,svgOrigin:"452 470"},"s4+=0.7").to(n("#rigMain"),{rotation:14,y:30,svgOrigin:"300 470"},"s4+=0.9").to(n("#warn"),{opacity:1},"s4+=0.9").addLabel("s5").to(n("#rigMain"),{rotation:100,y:120,x:20,svgOrigin:"300 470",duration:1.6},"s5").to(n("#colD"),{y:260,opacity:.2,duration:1.6},"s5").to(n("#warn"),{opacity:0},"s5").to(n("#memorial"),{opacity:1},"s5+=1").addLabel("s6");let l=["s1","s2","s3","s4","s5","s6"];t.forEach((c,u)=>{st.create({trigger:c,start:"top 60%",end:"bottom 60%",onToggle:d=>{if(!d.isActive)return;t.forEach(h=>h.classList.toggle("is-active",h===c));let f=l[Math.min(u,l.length-1)];i?o.seek(f):o.tweenTo(f,{duration:1.4}),u===t.length-1&&(yt("story-done",20,"kasus Kielland"),en("saksi"))}})})}var pt=(s,e=document)=>e.querySelector(s),Rs=(s,e=document)=>[...e.querySelectorAll(s)],eg=s=>{let e=[...s];for(let t=e.length-1;t>0;t--){let n=Math.random()*(t+1)|0;[e[t],e[n]]=[e[n],e[t]]}return e},PA=[{q:"Mengecek apakah sertifikat kualifikasi (WPQ) welder masih berlaku dan sesuai posisi yang dilas",a:!0,why:"Welder harus terkualifikasi untuk proses & posisi yang dia kerjakan. Inspektur yang memverifikasi."},{q:"Mengubah desain sambungan biar lebih gampang dilas",a:!1,why:"Desain itu wewenang engineer/desainer. Inspektur boleh memberi masukan, tapi tidak mengubah desain."},{q:"Mengukur ukuran kaki (leg) las fillet pakai fillet gauge",a:!0,why:"Pemeriksaan dimensi las = tugas inti inspeksi visual."},{q:"Langsung ngelas ulang sendiri bagian yang cacat biar cepat beres",a:!1,why:"Inspektur bukan pelaksana. Repair dikerjakan welder terkualifikasi, sesuai prosedur repair, lalu diinspeksi ulang."},{q:"Memastikan preheat dilakukan sesuai WPS sebelum pengelasan",a:!0,why:"Preheat ada di WPS. Inspektur memverifikasi, misalnya pakai temperature indicating crayon atau thermometer kontak."},{q:"Tanda tangan laporan inspeksi tanpa melihat lasnya, karena percaya sama welder",a:!1,why:"Tanda tangan = pernyataan bahwa kamu SUDAH memeriksa. Tanpa memeriksa = laporan palsu."},{q:"Membuat laporan ketidaksesuaian (NCR) kalau ada hasil yang tidak memenuhi syarat",a:!0,why:"Mendokumentasikan ketidaksesuaian adalah tugas penting inspektur supaya masalah ditindaklanjuti."},{q:"Menentukan harga penawaran proyek ke klien",a:!1,why:"Itu urusan tim komersial/estimasi, bukan inspektur."},{q:"Mengecek alat ukur (gauge, thermometer, tang ampere) masih terkalibrasi",a:!0,why:"Hasil ukur dari alat yang tidak terkalibrasi tidak bisa dipercaya."},{q:"Memastikan elektroda low hydrogen disimpan di oven sesuai ketentuan",a:!0,why:"Penanganan consumable memengaruhi risiko porositas & retak hidrogen. Inspektur ikut memantau."}];function Kd(s,e=PA,t={}){if(!s)return;let n={yes:"TUGAS \u2713",no:"BUKAN \u2717",yesTxt:"Ini TUGAS inspektur.",noTxt:"Ini BUKAN tugas inspektur.",key:"swipe",badge:"var",pass:8,hint:"\u2190 geser: bukan \xB7 geser: tugas inspektur \u2192",...t},i=pt(".swipe-deck",s),r=pt(".feedback",s),a=pt(".s-score",s),o=pt(".s-left",s),l=eg(e),c=0,u=0;function d(){i.innerHTML="";let _=l.slice(c,c+3).reverse();_.forEach((m,g)=>{let x=_.length-1-g,b=document.createElement("div");b.className="swipe-card",b.style.transform=`translateY(${x*10}px) scale(${1-x*.04})`,b.style.zIndex=10-x,b.innerHTML=`<span class="stamp yes">${n.yes}</span><span class="stamp no">${n.no}</span>
        <span class="n">Kartu ${c+_.length-g} / ${l.length}</span>
        <div class="q">${m.q}</div>
        <span class="n">${n.hint}</span>`,i.appendChild(b),x===0&&f(b)}),o.textContent=l.length-c,c>=l.length&&p()}function f(_){let m=0,g=0,x=!1,b=pt(".stamp.yes",_),v=pt(".stamp.no",_);_.addEventListener("pointerdown",w=>{x=!0,m=w.clientX,_.setPointerCapture(w.pointerId)}),_.addEventListener("pointermove",w=>{x&&(g=w.clientX-m,_.style.transform=`translateX(${g}px) rotate(${g/18}deg)`,b.style.opacity=Math.max(0,g/100),v.style.opacity=Math.max(0,-g/100))});let M=()=>{x&&(x=!1,Math.abs(g)>90?h(g>0):(Mt.to(_,{x:0,rotation:0,duration:.3,clearProps:"transform"}),b.style.opacity=0,v.style.opacity=0),g=0)};_.addEventListener("pointerup",M),_.addEventListener("pointercancel",M)}function h(_){if(c>=l.length)return;let m=l[c],g=i.lastElementChild,x=_===m.a;x&&u++,Mt.to(g,{x:_?600:-600,rotation:_?30:-30,opacity:0,duration:.45,ease:"power2.in",onComplete:()=>{c++,d()}}),r.className=`feedback ${x?"ok":"bad"}`,r.innerHTML=`<div class="verdict">${x?"Betul! \u2705":"Kurang tepat \u{1F645}"}</div>
      <p><b>${m.a?n.yesTxt:n.noTxt}</b> ${m.why}</p>`,a.textContent=u,x&&yt(`${n.key}-${e.indexOf(m)}`,5,"")}function p(){i.innerHTML=`<div class="swipe-card" style="cursor:default;justify-content:center;text-align:center;gap:12px">
      <div style="font-size:3rem">${u>=n.pass?"\u{1F3C6}":"\u{1F4AA}"}</div>
      <div class="q">Skor kamu ${u}/${l.length}</div>
      <p class="muted">${u>=n.pass?"Mantap! Kamu lolos target.":"Lumayan! Coba lagi, baca penjelasannya pelan-pelan."}</p>
      <button class="btn small" type="button">Main lagi \u21BB</button></div>`,pt("button",i).onclick=()=>{l=eg(e),c=0,u=0,a.textContent=0,r.className="feedback",r.innerHTML='<p class="muted">Geser kartunya atau pakai tombol di bawah.</p>',d()},u>=n.pass&&en(n.badge)}pt(".swipe-btns .yes",s).onclick=()=>h(!0),pt(".swipe-btns .no",s).onclick=()=>h(!1),s.addEventListener("keydown",_=>{_.key==="ArrowRight"&&h(!0),_.key==="ArrowLeft"&&h(!1)}),d()}var Jm={owner:["Owner / Klien","Pemilik kapal atau struktur. Yang bayar proyek & menetapkan spesifikasi.","Sering punya inspektur sendiri (client/owner inspector) untuk witness di titik-titik penting ITP."],kelas:["Badan Klasifikasi (BKI)","Biro Klasifikasi Indonesia, atau badan klas lain seperti ABS, DNV, LR.","Surveyor kelas memastikan kapal dibangun sesuai rules kelas: menyetujui WPS/welder, menyaksikan tes, dan memeriksa konstruksi. Kapal tanpa kelas = susah diasuransikan & dioperasikan."],tpi:["Third Party Inspector","Inspektur dari pihak ketiga yang independen (bukan galangan, bukan klien).","Disewa klien atau diwajibkan regulasi untuk memberi penilaian netral."],pm:["Project Manager","Memimpin proyek di galangan/fabricator: jadwal, biaya, sumber daya.","Butuh info inspeksi yang jujur & cepat supaya jadwal bisa diatur."],qaqc:["QA/QC Manager","Penanggung jawab sistem mutu & tim inspeksi.","Inspektur melapor ke sini, BUKAN ke produksi. Supaya penilaian tidak ditekan target produksi."],we:["Welding Engineer / Coordinator","Menyusun WPS, mengurus PQR & kualifikasi welder, solusi teknis las.","Partner diskusi inspektur kalau ada masalah teknis atau perlu prosedur repair."],insp:["Welding Inspector (KAMU \u{1F44B})","Memverifikasi pekerjaan las sesuai gambar, WPS, code & spesifikasi: sebelum, selama, dan sesudah pengelasan.","Independen dari produksi. Kerja berdasarkan fakta & dokumen, lalu melaporkan hasilnya."],prod:["Supervisor / Foreman Produksi","Mengatur pekerjaan fitter & welder di lapangan supaya target tercapai.",'Kadang "tarik-menarik" dengan inspektur soal waktu. Komunikasi yang baik itu kunci.'],welder:["Welder & Fitter","Yang mengerjakan fit-up & pengelasan. (Kamu di Paket 1 & 2!)",'Inspektur yang baik bukan "musuh" welder: kasih feedback jelas supaya hasil makin bagus.']};function Nx(s){if(!s)return;let e=pt(".org-info",s),t=new Set;function n(i){let r=Jm[i];Rs(".org-node",s).forEach(a=>a.classList.toggle("active",a.dataset.id===i)),pt(`.org-node[data-id="${i}"]`,s).classList.add("seen"),t.add(i),e.innerHTML=`<div class="card glow"><div class="role-title">${r[0]}</div><p>${r[1]}</p><p class="muted">${r[2]}</p>
      <p class="muted" style="font-size:.85rem">Dibuka: ${t.size}/${Object.keys(Jm).length}</p></div>`,Mt.from(e.firstElementChild,{y:12,opacity:0,duration:.3}),t.size===Object.keys(Jm).length&&(yt("org-all",20,"peta organisasi"),en("peta"))}Rs(".org-node",s).forEach(i=>{i.setAttribute("tabindex","0"),i.setAttribute("role","button"),i.addEventListener("click",()=>n(i.dataset.id)),i.addEventListener("keydown",r=>{(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),n(i.dataset.id))})})}var Lx=[["Cek WPS sudah disetujui","before"],["Cek WPQ welder","before"],["Cocokkan heat number material dengan mill certificate","before"],["Ukur root gap & bevel angle (fit-up)","before"],["Cek preheat sebelum mulai","before"],["Baca gambar & simbol las","before"],["Ukur arus & tegangan pakai tang ampere","during"],["Ukur interpass temperature","during"],["Cek pembersihan slag antar-lapis","during"],["Pastikan elektroda diambil dari oven/holding","during"],["Pantau angin & hujan di area las","during"],["Inspeksi visual & ukur dimensi las","after"],["Minta NDT sesuai ITP","after"],["Inspeksi ulang hasil repair","after"],["Tulis laporan inspeksi","after"]];function Ox(s){if(!s)return;let e=pt(".sort-pool",s),t=Rs(".sort-zone",s),n=null,i=0,r=0;eg(Lx).forEach(([l,c])=>{let u=document.createElement("button");u.type="button",u.className="sort-item",u.textContent=l,u.dataset.ph=c,u.draggable=!0,e.appendChild(u)});let a=l=>t.forEach(c=>c.classList.toggle("armed",l));e.addEventListener("click",l=>{let c=l.target.closest(".sort-item");!c||c.classList.contains("right")||(n&&n.classList.remove("picked"),n=n===c?null:c,n&&n.classList.add("picked"),a(!!n))}),e.addEventListener("dragstart",l=>{let c=l.target.closest(".sort-item");c&&(n=c,l.dataTransfer.setData("text/plain","x"),a(!0))});function o(l){if(!n)return;let c=n;n=null,a(!1),c.classList.remove("picked"),c.dataset.ph===l.dataset.ph?(c.classList.add("right"),c.draggable=!1,l.appendChild(c),i++,pt(".cnt",l).textContent=Rs(".sort-item",l).length,i===Lx.length&&(Kn(r===0?"Perfect! Tanpa salah \u{1F525}":`Selesai! Salah ${r}x`),yt("sort-done",r===0?40:25,"Before\u2013During\u2013After"),en("bda"))):(r++,c.classList.add("wrong"),setTimeout(()=>c.classList.remove("wrong"),450),Kn(`Hmm, coba lagi. Petunjuk: ini biasanya tahap <b>${{before:"Before (sebelum ngelas)",during:"During (saat ngelas)",after:"After (setelah ngelas)"}[c.dataset.ph]}</b>`))}t.forEach(l=>{l.addEventListener("click",()=>o(l)),l.addEventListener("dragover",c=>{c.preventDefault(),l.classList.add("hover")}),l.addEventListener("dragleave",()=>l.classList.remove("hover")),l.addEventListener("drop",c=>{c.preventDefault(),l.classList.remove("hover"),o(l)})})}function Ux(s){if(!s)return;let e=pt("#hi-v",s),t=pt("#hi-i",s),n=pt("#hi-s",s),i=pt("#hi-p",s),r=(p,_)=>{pt(p,s).textContent=_},a=pt(".needle",s),o=pt(".hi-verdict",s),l=.8,c=1.6,u=3,d=!1,f=!1;function h(){let p=+e.value,_=+t.value,m=+n.value,g=+i.value;r("#o-v",`${p} V`),r("#o-i",`${_} A`),r("#o-s",`${m} mm/min`);let x=p*_*60/(1e3*m),b=x*g;r("#o-aws",x.toFixed(2)),r("#o-awsin",`= ${(x*25.4).toFixed(1)} kJ/in`),r("#o-iso",b.toFixed(2)),r("#o-k",`k = ${g}`),a.style.left=`${Math.min(100,x/u*100)}%`;let v=x>=l&&x<=c;o.className=`hi-verdict ${v?"ok":"bad"}`,o.textContent=v?"\u2705 Masih di dalam rentang WPS contoh. Lanjut!":x>c?"\u274C Heat input KELEBIHAN. Cek: travel speed terlalu lambat? arus terlalu tinggi?":"\u274C Heat input KEKURANGAN. Risiko fusi kurang. Cek: terlalu cepat? arus terlalu rendah?",v?f=!0:d=!0,f&&d&&(yt("heat",20,"kalkulator heat input"),en("heat"))}[e,t,n,i].forEach(p=>p.addEventListener("input",h)),h(),d=!1,f=!1}var Qm=[["R","Review gambar, WPS & WPQ","Review dokumen: dicek di meja, pekerjaan tidak perlu berhenti lama."],["H","Inspeksi fit-up","HOLD! Pengelasan TIDAK BOLEH mulai sebelum fit-up diperiksa & di-release."],["M","Pemantauan parameter las","Monitor: inspektur mengecek berkala (arus, preheat, interpass) tanpa menghentikan kerja."],["W","Inspeksi visual las","Witness: klien/surveyor dinotifikasi untuk ikut menyaksikan. Kalau tidak datang sesuai aturan notifikasi, boleh lanjut."],["H","NDT & hasilnya","HOLD! Tunggu hasil NDT diterima sebelum lanjut ke painting / tahap berikutnya."],["R","Review dokumen akhir","Semua laporan dikumpulkan jadi dossier mutu. Selesai \u{1F389}"]];function Fx(s){if(!s)return;let e=pt(".itp-steps",s);e.innerHTML=Qm.map(([d,f])=>`<div class="itp-step ${d}"><div class="tok">${d}</div>${f}</div>`).join("")+'<div class="itp-job" aria-hidden="true"></div>';let t=pt(".itp-job",s),n=pt(".itp-msg",s),i=pt("[data-itp-go]",s),r=pt("[data-itp-release]",s),a=Rs(".itp-step",s),o=-1,l=!1;function c(d){let f=a[d];return f.offsetLeft+f.offsetWidth/2}function u(){if(o++,o>=Qm.length){n.textContent="\u{1F389} Semua titik ITP terlewati. Produk siap dikirim, dokumen lengkap.",l=!1,i.disabled=!1,i.textContent="Ulangi \u21BB",yt("itp",20,"simulasi ITP"),en("itp");return}Mt.to(t,{left:c(o),duration:.9,ease:"power2.inOut",onComplete:()=>{let[d,,f]=Qm[o];n.textContent=f,d==="H"?(a[o].classList.add("waiting"),r.disabled=!1,r.focus({preventScroll:!0})):(a[o].classList.add("done"),setTimeout(u,d==="W"?2600:1800))}})}i.onclick=()=>{l||(l=!0,i.disabled=!0,o=-1,a.forEach(d=>d.classList.remove("done","waiting")),Mt.set(t,{left:0}),u())},r.onclick=()=>{r.disabled=!0,a[o].classList.remove("waiting"),a[o].classList.add("done"),n.textContent="\u2705 Inspeksi selesai & dinyatakan OK \u2192 hold point di-release.",setTimeout(u,1200)}}function Bx(s){if(!s)return;let e=Rs(".paper.log tr[data-nc]",s),t=pt(".nc-explain",s),n=pt(".nc-count",s),i=e.filter(o=>o.dataset.nc==="1").length,r=0,a=0;e.forEach(o=>o.addEventListener("click",()=>{o.classList.contains("hit")||o.classList.contains("okrow")||(o.dataset.nc==="1"?(o.classList.add("hit"),r++,n.textContent=`${r}/${i}`,t.innerHTML=`<div class="callout red"><span class="ico">\u{1F6A9}</span><p><b class="tag">Tidak sesuai</b>${o.dataset.why}</p></div>`,yt(`nc-${e.indexOf(o)}`,10,"temuan"),r===i&&(Mt.to(pt(".stamp-ncr",s),{opacity:1,scale:1,duration:.4,ease:"back.out(3)",startAt:{scale:2}}),t.innerHTML+=`<div class="callout ok"><span class="ico">\u{1F575}\uFE0F</span><p><b class="tag">Semua ketemu!</b>Salah klik ${a}x. Langkah selanjutnya: hentikan pekerjaan di joint ini, laporkan ke supervisor & QC, terbitkan NCR, lalu tentukan tindakan perbaikan bersama welding engineer.</p></div>`,en("detektif"))):(a++,o.classList.add("okrow"),t.innerHTML=`<div class="callout ok"><span class="ico">\u{1F44C}</span><p><b class="tag">Ini sesuai WPS</b>${o.dataset.why||"Data ini masih dalam ketentuan WPS."}</p></div>`))}))}function tg(s,e={}){let t={key:"match",badge:"code",...e};if(!s)return;let n=Rs(".match-row",s),i=0,r=0;n.forEach(a=>{Rs("button",a).forEach(o=>o.addEventListener("click",()=>{if(a.classList.contains("answered"))return;a.classList.add("answered"),r++;let l=o.dataset.v===a.dataset.ans;o.classList.add(l?"right":"wrong"),l||pt(`button[data-v="${a.dataset.ans}"]`,a).classList.add("right"),l&&(i++,yt(`${t.key}-${n.indexOf(a)}`,10,"")),r===n.length&&i===n.length&&en(t.badge)}))})}var kA={start:{head:["Pak Darto \xB7 Supervisor Produksi","online"],msgs:[["sys","Jumat, 15.40 \xB7 Galangan, Blok 12"],["them","Dek, fillet weld blok 12 udah oke kan?"],["them","Tolong tanda tangan aja report visual-nya ya. Besok pagi blok mau diangkat ke erection \u{1F64F}"]],choices:[["Siap pak, saya tanda tangan sekarang \u{1F44D}",-3,"blind"],["Saya cek dulu ya pak, \xB130 menit. Kalau ada yang perlu diperbaiki saya kabari langsung biar repair-nya cepat.",2,"check"],["(Nggak dibalas, pura-pura belum baca)",-1,"ghost"]]},blind:{msgs:[["them","Mantap, makasih dek \u{1F64C}"],["sys","\u23E9 Dua minggu kemudian\u2026"],["sys",'Surveyor kelas menemukan undercut dalam & retak di blok 12. Laporan visual yang menyatakan "OK" ditandatangani KAMU.'],["them","Dek\u2026 kok bisa lolos? Kan kamu yang tanda tangan \u{1F633}"]],lesson:"Tanda tangan di laporan = pernyataan resmi bahwa kamu SUDAH memeriksa dan hasilnya sesuai. Tanda tangan tanpa memeriksa itu pemalsuan, dan tanggung jawabnya ada di kamu.",choices:[["\u21A9 Ulangi dari awal",0,"start"]]},ghost:{msgs:[["them","Dek?? \u{1F624}"],["them","Ya udah, saya cari orang lain aja yang tanda tangan."]],lesson:"Menghindar tidak menyelesaikan masalah, malah bikin keputusan diambil orang lain tanpa data. Inspektur harus komunikatif.",choices:[["Maaf pak, baru pegang HP. Saya cek sekarang ya, 30 menit.",1,"check"]]},check:{msgs:[["them","Waduh, lama amat. Itu cuma undercut dikit kok, aman lah \u{1F605}"]],choices:[["Oke deh pak, kalau Bapak bilang aman.",-3,"cave"],["Bisa jadi aman pak. Tapi saya wajib ukur & bandingkan dengan batas di code/spesifikasi. Kalau masih masuk, langsung saya release.",2,"measure"],["Bapak bukan inspektur, jangan ngatur-ngatur saya.",-1,"rude"]]},cave:{msgs:[["them","Sip \u{1F44D}"],["sys",'Keputusan diambil berdasarkan "katanya", bukan hasil ukur.']],lesson:'Undercut "dikit" itu relatif. Yang menentukan diterima atau tidak adalah hasil UKUR dibandingkan dengan batas di code, bukan perasaan atau tekanan.',choices:[["\u21A9 Coba pilih lagi",0,"check"]]},rude:{msgs:[["them","Wah, gitu ya \u{1F611}"],["sys","Hubungan kerja jadi tegang. Lain kali Pak Darto malas kabari kamu."]],lesson:"Benar bahwa inspektur harus independen, tapi caranya tetap sopan. Prinsipnya: tegas di aturan, ramah di cara.",choices:[["\u21A9 Coba pilih lagi",0,"check"]]},measure:{msgs:[["sys","\u23E9 30 menit kemudian. Kamu ukur pakai gauge, ada 2 titik undercut di joint FW-07 yang lewat batas."],["them","Gimana dek hasilnya?"]],choices:[["Ada 2 titik di FW-07 yang lewat batas, total \xB160 mm. Sisanya OK. Saya catat di laporan; perbaikannya ikut prosedur repair, habis itu saya inspeksi ulang.",3,"good"],["Ada yang lewat batas sih pak, tapi dikit. Saya loloskan aja ya biar nggak ribet.",-3,"fudge"]]},fudge:{msgs:[["them","Oke, makasih dek!"],["sys","Data di laporan tidak sesuai fakta."]],lesson:'Sekali kamu "meloloskan yang tidak lolos", kredibilitas laporanmu hilang. Code tidak kenal kata "dikit": masuk batas atau tidak.',choices:[["\u21A9 Coba pilih lagi",0,"measure"]]},good:{msgs:[["them","Oke, cuma 2 titik ya. Saya suruh welder repair sekarang, lembur dikit gpp."],["them","Makasih dek, untung ketemu sekarang daripada surveyor yang nemu pas inspeksi \u{1F605}"],["sys","\u2705 FW-07 di-repair, diinspeksi ulang, dan laporannya sesuai fakta. Blok tetap bisa diangkat besok."]],choices:[["Lanjut: chat berikutnya \u279C",0,"friend"]]},friend:{head:["Bayu \xB7 Welder (teman satu angkatan)","online"],msgs:[["sys","Senin, 08.10"],["them","Bro, nanti yang inspeksi joint gw lu kan? \u{1F601}"],["them","Kita kan satu angkatan, jangan di-reject ya. Aman lah ya \u{1F91D}"]],choices:[["Siap bro, aman. Nggak bakal gw reject \u{1F91D}",-3,"friendBad"],["Tenang bro, gw nilai pakai code, bukan pakai pertemanan \u{1F604}. Kalau ada yang perlu diperbaiki gw kasih tau detailnya biar lu cepet benerin.",3,"friendGood"]]},friendBad:{msgs:[["them","Mantap bro! \u{1F60E}"]],lesson:"Janji meloloskan sebelum memeriksa = konflik kepentingan. Inspektur harus objektif ke siapa pun, termasuk teman.",choices:[["\u21A9 Coba pilih lagi",0,"friend"]]},friendGood:{msgs:[["them","Wkwk iya deh pak inspektur \u{1F606}"],["them","Kasih tau ya kalau ada yang kurang, biar gw belajar juga"],["sys","\u{1F6E1}\uFE0F Objektif & tetap berteman. Feedback jelas bikin welder makin jago."]],end:!0}};function zx(s){if(!s)return;let e=pt(".chat-body",s),t=pt(".chat-choices",s),n=pt(".phone-head",s),i=pt(".meter i",s),r=pt(".lesson",s),a=50,o=!0,l=()=>{let f=new Date;return`${String(f.getHours()).padStart(2,"0")}.${String(f.getMinutes()).padStart(2,"0")}`};function c(f,h){let p=document.createElement("div");p.className=`bubble ${f}`,p.innerHTML=f==="sys"?h:`${h}<span class="t">${l()}${f==="me"?" \u2713\u2713":""}</span>`,e.appendChild(p),Mt.from(p,{y:10,opacity:0,duration:.25}),e.scrollTop=e.scrollHeight}async function u(f){let h=kA[f];t.innerHTML="",h.head&&(n.querySelector("b").textContent=h.head[0],n.querySelector("small").textContent=h.head[1],n.querySelector(".av").textContent=h.head[0][0],f!=="start"&&(e.innerHTML=""));for(let[p,_]of h.msgs){if(p==="them"){let m=document.createElement("div");m.className="typing",m.innerHTML="<i></i><i></i><i></i>",e.appendChild(m),e.scrollTop=e.scrollHeight,await Dx(700+_.length*12),m.remove()}else await Dx(400);c(p,_)}if(h.lesson?(r.classList.add("show"),r.innerHTML=`<div class="callout red"><span class="ico">\u{1F4A1}</span><p><b class="tag">Pelajaran</b>${h.lesson}</p></div>`):r.classList.remove("show"),h.end){r.classList.add("show"),r.innerHTML=`<div class="callout ok"><span class="ico">\u{1F6E1}\uFE0F</span><p><b class="tag">Simulasi selesai</b>Kepercayaan akhir: ${a}%. ${o?"Semua pilihanmu profesional dari awal. Respect!":"Kamu sempat salah pilih, tapi akhirnya ambil keputusan yang benar. Itu juga belajar."}</p></div>`,yt("chat-done",o?50:30,"simulasi etika"),o&&en("integritas"),t.innerHTML='<button type="button">\u21BB Main ulang dari awal</button>',t.firstChild.onclick=()=>{a=50,o=!0,i.style.width="50%",e.innerHTML="",u("start")};return}h.choices.forEach(([p,_,m])=>{let g=document.createElement("button");g.type="button",g.textContent=p,g.onclick=()=>{!p.startsWith("\u21A9")&&!p.startsWith("Lanjut")&&c("me",p),_<0&&(o=!1),a=Math.max(0,Math.min(100,a+_*8)),i.style.width=`${a}%`,p.startsWith("\u21A9")&&m==="start"&&(e.innerHTML="",a=50,i.style.width="50%"),u(m)},t.appendChild(g)})}let d=!1;new IntersectionObserver(f=>{f[0].isIntersecting&&!d&&(d=!0,u("start"))},{threshold:.3}).observe(s)}var Dx=s=>new Promise(e=>setTimeout(e,s)),IA=[{q:"Tugas utama seorang welding inspector adalah\u2026",o:["Mengelas bagian yang sulit","Memastikan pekerjaan las sesuai persyaratan (gambar, WPS, code, spesifikasi)","Membuat desain sambungan","Mengatur jadwal produksi"],a:1,why:"Inspektur memverifikasi kesesuaian pekerjaan dengan persyaratan, lalu melaporkannya."},{q:"Mana yang paling tepat tentang QC?",o:["QC = sistem untuk mencegah masalah mutu","QC = kegiatan memeriksa produk apakah sesuai persyaratan","QC = tim pemasaran","QC dan QA sama persis"],a:1,why:"QA fokus ke sistem & pencegahan. QC fokus ke pemeriksaan produk/pekerjaan."},{q:'Di ITP, "Hold point" artinya\u2026',o:["Boleh lanjut kapan saja","Cukup cek dokumen","Pekerjaan WAJIB berhenti sampai inspeksi dilakukan & di-release","Klien diundang, tapi kalau tidak datang boleh lanjut"],a:2,why:"Opsi terakhir itu definisi witness point. Hold = stop sampai release."},{q:"Mengecek sertifikat kualifikasi welder (WPQ) dilakukan pada tahap\u2026",o:["Before welding","During welding","After welding","Tidak perlu"],a:0,why:"Welder yang tidak terkualifikasi tidak boleh mulai ngelas, jadi dicek sebelum pengelasan."},{q:"Mengukur interpass temperature dilakukan pada tahap\u2026",o:["Before welding","During welding","After welding","Saat painting"],a:1,why:"Interpass diukur di antara lapisan las, berarti selama proses pengelasan."},{q:"Tegangan & arus tetap, tapi travel speed DIPERLAMBAT. Heat input jadi\u2026",o:["Turun","Tetap","Naik","Nol"],a:2,why:"HI = (V \xD7 I \xD7 60)/(1000 \xD7 v). v di penyebut, jadi v makin kecil \u2192 HI makin besar."},{q:"Menurut ISO 17637, iluminasi minimum permukaan untuk inspeksi visual adalah\u2026",o:["50 lx","150 lx","350 lx","2000 lx"],a:2,why:"Minimum 350 lx, disarankan 500 lx."},{q:"Pada proyek AWS D1.1, elektroda E7018 tergeletak di udara terbuka 6 jam. Yang benar\u2026",o:["Langsung pakai, kan masih bagus","Tidak boleh dipakai langsung: batas paparan E70XX 4 jam, harus dikeringkan ulang (redry) sesuai ketentuan","Dicelup air dulu","Boleh asal arus dinaikkan"],a:1,why:"Elektroda low hydrogen yang lewat batas paparan menyerap uap air \u2192 risiko retak hidrogen."},{q:"ISO 5817 membagi tingkat mutu (quality level) las menjadi\u2026",o:["1, 2, 3","A, B, C, D, E","B, C, D","Gold, Silver, Bronze"],a:2,why:"B = paling ketat, C = menengah, D = paling longgar. Detailnya di Misi 3."},{q:"Supervisor minta kamu tanda tangan laporan visual yang belum kamu periksa karena kejar target. Kamu\u2026",o:["Tanda tangan, demi tim","Tolak dengan sopan, periksa dulu, laporkan sesuai fakta & bantu cari solusi cepat","Abaikan chat-nya","Minta teman yang tanda tangan"],a:1,why:"Integritas + komunikasi: tegas di aturan, ramah di cara."}];function Uo(s,e=IA,t={}){if(!s)return;let n={key:"quiz-pass",badge:"trainee",title:"Inspector Trainee",mission:"Misi 1 selesai \xB7 Welding Inspector Trainee",...t},i=pt(".quiz-card",s),r=0,a=0;function o(){if(r>=e.length)return l();let c=e[r];i.innerHTML=`<div class="quiz-top"><span>Soal ${r+1} / ${e.length}</span><span>Skor: ${a*10}</span></div>
      <div class="quiz-bar"><i style="width:${r/e.length*100}%"></i></div>
      <div class="quiz-q">${c.q}</div>
      <div class="quiz-opts">${c.o.map((u,d)=>`<button type="button" data-k="${d}"><b>${"ABCD"[d]}</b><span>${u}</span></button>`).join("")}</div>
      <div class="quiz-why"></div>`,Rs(".quiz-opts button",i).forEach(u=>u.onclick=()=>{let d=+u.dataset.k;Rs(".quiz-opts button",i).forEach(_=>{_.disabled=!0});let f=d===c.a;u.classList.add(f?"right":"wrong"),f||pt(`.quiz-opts button[data-k="${c.a}"]`,i).classList.add("right"),f&&a++;let h=pt(".quiz-why",i);h.className=`quiz-why show callout ${f?"ok":"red"}`,h.innerHTML=`<span class="ico">${f?"\u2705":"\u{1F4CC}"}</span><p><b class="tag">${f?"Benar":"Belum tepat"}</b>${c.why}</p>`;let p=document.createElement("button");p.className="btn small",p.type="button",p.style.marginTop="14px",p.textContent=r+1<e.length?"Soal berikutnya \u2192":"Lihat hasil \u{1F3C1}",p.onclick=()=>{r++,o()},i.appendChild(p),p.focus({preventScroll:!0})})}function l(){let c=a*10,u=c>=80;i.innerHTML=`<div class="quiz-result">
      <div class="big grad">${c}</div><p class="muted">Skor kamu (${a}/${e.length} benar)</p>
      <p>${u?`Kamu dapat gelar <b>${n.title}</b>! \u{1F389}`:"Belum 80. Baca lagi bagian yang salah, lalu coba lagi. Kamu pasti bisa \u{1F4AA}"}</p>
      ${u?`<div class="cert"><div class="medal">\u{1F3C5}</div><p class="muted" style="margin:6px 0">${n.mission}</p>
        <input type="text" placeholder="Ketik nama kamu" aria-label="Nama untuk sertifikat" maxlength="40">
        <p class="muted" style="font-size:.8rem;margin-top:10px">Program Microcredential \xB7 Paket 3 Inspeksi Visual \xB7 Screenshot & pamerin \u{1F60E}</p></div>`:""}
      <div class="btn-row" style="justify-content:center"><button class="btn ghost small" type="button">Ulangi kuis \u21BB</button></div></div>`,pt(".btn.ghost",i).onclick=()=>{r=0,a=0,o()},u&&(yt(n.key,100,"lulus kuis"),en(n.badge))}o()}var Fo={edition:"",crack:null,undercut:null,porosity:null,convexity:null,overlap:null,arcstrike:null,spatter:null,undersize:null,reinforcement:null,misalignment:null,underfill:null,cratercrack:null},ar={"aws-s":{short:"AWS statis",name:"AWS D1.1 \xB7 nontubular beban statis",color:"#49c6f2"},"aws-c":{short:"AWS siklik",name:"AWS D1.1 \xB7 nontubular beban siklik",color:"#7fb0ff"},"iso-B":{short:"ISO B",name:"ISO 5817 \xB7 level B (ketat)",color:"#ff7a1a"},"iso-C":{short:"ISO C",name:"ISO 5817 \xB7 level C (menengah)",color:"#ffa24d"},"iso-D":{short:"ISO D",name:"ISO 5817 \xB7 level D (longgar)",color:"#ffc58a"},bki:{short:"BKI",name:"BKI Rules (diisi instruktur)",color:"#3ddc97"}},Gc={crack:"Crack (retak)",undercut:"Undercut",porosity:"Porosity permukaan",convexity:"Convexity berlebih (fillet)",overlap:"Overlap",arcstrike:"Arc strike",spatter:"Spatter",undersize:"Fillet kurang ukuran (undersize)",reinforcement:"Reinforcement berlebih (groove/butt)",misalignment:"Misalignment (hi-lo) butt",underfill:"Underfill (groove kurang terisi)",cratercrack:"Crater crack"},ci=s=>`${String(+(+s).toFixed(2)).replace(".",",")} mm`,Ji="AWS D1.1:2020 Tabel 8.1",Zd="AWS D1.1:2020 ketentuan profil las (7.23)",LA="AWS D1.1:2020 ketentuan alignment sambungan butt (Clause 7)",Ln=s=>`ISO 5817:2014 Tabel 1 \xB7 ref. ISO 6520-1 no. ${s}`;function DA(s){return s<=8?2:s<25?3:5}function NA(s){return s<=5?2:s<8?2.5:3}var Ps=(s,e,t,n)=>({B:e,C:t,D:n})[s];function Qi(s,e,t={}){var r,a,o,l,c,u,d,f,h,p,_;if(s==="bki")return OA(e,t);let n=s.startsWith("aws"),i=s.slice(-1);switch(e){case"crack":return n?{ok:!1,limit:"Tidak diizinkan, berapa pun ukurannya",ref:Ji}:{ok:!1,limit:"Tidak diizinkan (semua level)",ref:Ln("100")};case"undercut":{if(s==="aws-s"){if(t.t>=25)return{ok:t.h<=2,limit:"\u2264 2 mm (material \u2265 25 mm)",ref:Ji};if(t.h<=1)return{ok:!0,limit:"\u2264 1 mm (material < 25 mm)",ref:Ji};let x=(a=(r=t.acc)!=null?r:t.len)!=null?a:0;return t.h<=2&&x<=50?{ok:!0,limit:"\u2264 2 mm boleh, asal akumulasi \u2264 50 mm per 300 mm",ref:Ji,note:"Masuk pengecualian akumulasi."}:{ok:!1,limit:"\u2264 1 mm (pengecualian: \u2264 2 mm untuk akumulasi \u2264 50 mm per 300 mm)",ref:Ji}}if(s==="aws-c")return t.transverse?{ok:t.h<=.25,limit:"\u2264 0,25 mm (anggota utama, las tegak lurus tegangan tarik)",ref:Ji}:{ok:t.h<=1,limit:"\u2264 1 mm (kasus lain)",ref:Ji};let m=Ps(i,Math.min(.05*t.t,.5),Math.min(.1*t.t,.5),Math.min(.2*t.t,1)),g=Ps(i,"h \u2264 0,05\xB7t, maks 0,5 mm","h \u2264 0,1\xB7t, maks 0,5 mm","h \u2264 0,2\xB7t, maks 1 mm");return{ok:t.h<=m+1e-9,limit:`${g} \u2192 ${ci(m)}`,ref:Ln("5011/5012"),note:"ISO juga mensyaratkan transisi yang halus."}}case"porosity":{if(n&&t.groove&&t.cjpT)return{ok:((o=t.count)!=null?o:1)===0,limit:"Butt CJP tegak lurus tegangan tarik: tidak boleh ada porositas terlihat",ref:Ji};if(s==="aws-s")return{ok:((l=t.sum25)!=null?l:0)<=10&&((u=(c=t.sum300)!=null?c:t.sum25)!=null?u:0)<=20,limit:`Jumlah diameter pori (\u2265 1 mm) \u2264 10 mm per 25 mm dan \u2264 20 mm per 300 mm (${t.groove?"groove":"fillet"})`,ref:Ji};if(s==="aws-c")return{ok:((d=t.count100)!=null?d:0)<=1&&t.d<=2.5,limit:`Maks 1 pori per 100 mm, diameter \u2264 2,5 mm (${t.groove?"groove":"fillet"})`,ref:Ji};if(i==="B")return{ok:!1,limit:"Pori permukaan tidak diizinkan",ref:Ln("2017")};let m=(f=t.a)!=null?f:t.s,g=t.a!=null?"a":"s",x=i==="C"?Math.min(.2*m,2):Math.min(.3*m,3);return{ok:t.d<=x+1e-9,limit:`d \u2264 ${i==="C"?"0,2":"0,3"}\xB7${g}, maks ${i==="C"?2:3} mm \u2192 ${ci(x)}`,ref:Ln("2017")}}case"convexity":{if(n){let x=DA(t.b);return{ok:t.h<=x,limit:`Lebar muka W = ${ci(t.b)} \u2192 convexity \u2264 ${ci(x)}`,ref:Zd}}let m=Ps(i,Math.min(1+.1*t.b,3),Math.min(1+.15*t.b,4),Math.min(1+.25*t.b,5)),g=Ps(i,"h \u2264 1 + 0,1\xB7b, maks 3","h \u2264 1 + 0,15\xB7b, maks 4","h \u2264 1 + 0,25\xB7b, maks 5");return{ok:t.h<=m+1e-9,limit:`${g} \u2192 ${ci(m)}`,ref:Ln("503")}}case"overlap":{if(n)return{ok:!1,limit:"Overlap termasuk profil yang tidak dapat diterima",ref:Zd};if(i!=="D")return{ok:!1,limit:"Tidak diizinkan",ref:Ln("506")};let m=.2*t.b;return{ok:t.h<=m+1e-9,limit:`h \u2264 0,2\xB7b \u2192 ${ci(m)}`,ref:Ln("506")}}case"arcstrike":return n?{ok:!1,limit:"Harus dihindari; bila ada retak/cacat akibat arc strike \u2192 gerinda halus lalu periksa",ref:"AWS D1.1:2020 ketentuan arc strikes (Clause 7)",note:'Tidak "dibiarkan begitu saja": perlu tindakan.'}:i==="D"?{ok:!0,limit:"Diizinkan jika sifat base metal tidak terpengaruh",ref:Ln("601"),note:"Bersyarat. Kalau ragu, tanya engineer."}:{ok:!1,limit:"Tidak diizinkan",ref:Ln("601")};case"spatter":return{ok:!t.spec,limit:t.spec?`Spesifikasi proyek: ${t.spec}`:"Tergantung aplikasi & spesifikasi (mis. sebelum coating)",ref:n?"Spesifikasi proyek":Ln("602"),note:"Code tidak memberi angka; spesifikasi proyek yang menentukan."};case"undersize":{if(n){let x=NA(t.L);return{ok:t.L-((h=t.actual)!=null?h:t.L)<=x&&((p=t.pctLen)!=null?p:0)<=10,limit:`Ukuran ${ci(t.L)} \u2192 boleh kurang \u2264 ${ci(x)}, maksimal 10% panjang las`,ref:Ji}}if(i==="B")return{ok:!1,limit:"Throat kurang tidak diizinkan",ref:Ln("5213")};let m=(_=t.ah)!=null?_:0,g=i==="C"?Math.min(.3+.1*t.a,1):Math.min(.3+.1*t.a,2);return{ok:m<=g+1e-9&&!!t.short,limit:`Hanya cacat pendek: h \u2264 0,3 + 0,1\xB7a, maks ${i==="C"?1:2} mm \u2192 ${ci(g)}`,ref:Ln("5213")}}case"reinforcement":{if(n)return{ok:t.h<=3,limit:"Reinforcement \u2264 3 mm",ref:Zd};let m=Ps(i,Math.min(1+.1*t.b,5),Math.min(1+.15*t.b,7),Math.min(1+.25*t.b,10)),g=Ps(i,"h \u2264 1 + 0,1\xB7b, maks 5","h \u2264 1 + 0,15\xB7b, maks 7","h \u2264 1 + 0,25\xB7b, maks 10");return{ok:t.h<=m+1e-9,limit:`${g} \u2192 ${ci(m)}`,ref:Ln("502")}}case"misalignment":{if(n){let x=Math.min(.1*t.t,3);return{ok:t.h<=x+1e-9,limit:`Offset \u2264 10% tebal plat tertipis, maks 3 mm \u2192 ${ci(x)}`,ref:LA}}let m=Ps(i,Math.min(.1*t.t,3),Math.min(.15*t.t,4),Math.min(.25*t.t,5)),g=Ps(i,"h \u2264 0,1\xB7t, maks 3 mm","h \u2264 0,15\xB7t, maks 4 mm","h \u2264 0,25\xB7t, maks 5 mm");return{ok:t.h<=m+1e-9,limit:`${g} \u2192 ${ci(m)}`,ref:Ln("507")}}case"underfill":{if(n)return{ok:!1,limit:"Groove kurang terisi (underfill) termasuk profil yang tidak dapat diterima",ref:Zd};let m=Ps(i,Math.min(.05*t.t,.5),Math.min(.1*t.t,1),Math.min(.2*t.t,2)),g=Ps(i,"cacat pendek: h \u2264 0,05\xB7t, maks 0,5 mm","cacat pendek: h \u2264 0,1\xB7t, maks 1 mm","cacat pendek: h \u2264 0,2\xB7t, maks 2 mm");return{ok:t.h<=m+1e-9&&t.short!==!1,limit:`${g} \u2192 ${ci(m)}`,ref:Ln("511")}}case"cratercrack":return n?{ok:!1,limit:"Crack tidak diterima berapa pun ukurannya; crater wajib terisi",ref:Ji}:i==="D"?{ok:!0,limit:"Diizinkan pada level D",ref:Ln("104")}:{ok:!1,limit:"Tidak diizinkan",ref:Ln("104")};default:return{ok:null,limit:"\u2014",ref:""}}}function OA(s,e){var i,r;let t=Fo[s],n=Fo.edition?` (${Fo.edition})`:"";return t?s==="crack"?{ok:!1,limit:"Tidak diizinkan",ref:t.ref||"BKI Rules"}:t.allowed===!1?{ok:!1,limit:"Tidak diizinkan",ref:t.ref||"BKI Rules"}:typeof t.max=="number"?{ok:((i=e.h)!=null?i:0)<=t.max,limit:`\u2264 ${ci(t.max)}`,ref:t.ref||"BKI Rules"}:typeof t.maxDia=="number"?{ok:((r=e.d)!=null?r:0)<=t.maxDia,limit:`diameter \u2264 ${ci(t.maxDia)}`,ref:t.ref||"BKI Rules"}:{ok:null,limit:"Lihat BKI Rules",ref:t.ref||"BKI Rules"}:{ok:null,limit:"Belum diisi: cek BKI Rules edisi yang berlaku",ref:`BKI Rules${n}`,note:"Instruktur dapat mengisi angka ini di src/js/rules.js (BKI_RULES)."}}var Hx={info:"Benda uji FW-07 \xB7 T-joint fillet \xB7 base plate 12 mm, web 10 mm \xB7 fillet z = 10 mm (a \u2248 7 mm, lebar muka b \u2248 14 mm) \xB7 panjang 260 mm",ctx:"Untuk AWS siklik: anggota utama, las tegak lurus tegangan tarik. Spesifikasi proyek: spatter wajib dibersihkan sebelum painting.",findings:{overlap:{defect:"overlap",loc:"15\u201345 mm dari ujung kiri, toe bawah",meas:"h = 1,5 mm, panjang 30 mm",p:{h:1.5,b:14}},undercut:{defect:"undercut",loc:"55\u201385 mm, toe atas (web 10 mm)",meas:"kedalaman 0,8 mm, panjang 30 mm",p:{h:.8,t:10,len:30,acc:30,transverse:!0}},crack:{defect:"crack",loc:"100\u2013125 mm, muka las",meas:"retak memanjang \xB125 mm",p:{}},porosity:{defect:"porosity",loc:"140\u2013165 mm, muka las",meas:"6 pori dalam 25 mm; \xD8 terbesar 1,8 mm; \u03A3 \xD8 (\u2265 1 mm) = 6,9 mm",p:{d:1.8,sum25:6.9,sum300:6.9,count100:6,a:7}},convex:{defect:"convexity",loc:"178\u2013228 mm",meas:"convexity 4,0 mm, lebar muka 14 mm",p:{h:4,b:14}},spatter:{defect:"spatter",loc:"base plate & web, 135\u2013195 mm",meas:"\xB160 butir",p:{spec:"spatter wajib dibersihkan sebelum painting"}},arcstrike:{defect:"arcstrike",loc:"30 mm dari ujung kiri, base plate",meas:"bintik \xD8 \xB14 mm",p:{}}}},Vc={info:"Benda uji BW-02 \xB7 butt joint groove V (CJP) \xB7 plat 12 mm \xB7 lebar muka las b \u2248 16 mm \xB7 panjang 260 mm",ctx:"Las butt tegak lurus tegangan tarik (berlaku untuk AWS statis & siklik). Kriteria undercut AWS siklik: anggota utama.",joint:"BW-02 (butt groove V, CJP)",wps:"WPS-BW-005 Rev. 0",welder:"W-31",findings:{reinf:{defect:"reinforcement",loc:"168\u2013226 mm dari ujung kiri, muka las",meas:"tinggi 3,6 mm, lebar muka 16 mm",p:{h:3.6,b:16}},misalign:{defect:"misalignment",loc:"sepanjang sambungan",meas:"beda tinggi 1,0 mm (plat 12 mm)",p:{h:1,t:12}},undercut:{defect:"undercut",loc:"14\u201348 mm, toe plat kiri",meas:"kedalaman 0,6 mm, panjang 34 mm",p:{h:.6,t:12,len:34,acc:34,transverse:!0}},underfill:{defect:"underfill",loc:"64\u2013106 mm, muka las",meas:"muka las 0,8 mm di bawah permukaan plat, panjang 20 mm",p:{h:.8,t:12,short:!0}},tcrack:{defect:"crack",loc:"126 mm, melintang las",meas:"retak melintang \xB112 mm",p:{}},porosity:{defect:"porosity",loc:"234\u2013239 mm, muka las",meas:"2 pori; \xD8 terbesar 1,2 mm",p:{d:1.2,sum25:1.2,sum300:1.2,count100:2,count:2,s:12,groove:!0,cjpT:!0}},cratercrack:{defect:"cratercrack",loc:"ujung kanan las (254 mm)",meas:"retak bintang \xB13 mm di kawah",p:{}}}};var UA=[["Crack","Tidak diterima, berapa pun ukuran & lokasinya.","Sama."],["Fusi","Harus fusi sempurna antar-lapis & dengan base metal.","Sama."],["Crater","Crater harus terisi sampai ukuran las yang ditentukan (kecuali ujung las fillet intermittent di luar panjang efektifnya).","Sama."],["Profil las","Harus memenuhi ketentuan profil las (lihat tab Profil).","Sama."],["Waktu inspeksi","Boleh segera setelah las dingin. Untuk baja ASTM A514, A517, A709 Grade HPS 100W: penilaian \u2265 48 jam setelah selesai.","Sama."],["Fillet undersize","Boleh kurang dari ukuran nominal L tanpa perbaikan: L \u2264 5 mm \u2192 \u2264 2 mm; L = 6 mm \u2192 \u2264 2,5 mm; L \u2265 8 mm \u2192 \u2264 3 mm. Maksimal 10% panjang las.","Sama (+ ketentuan khusus di ujung girder)."],["Undercut","Material < 25 mm: \u2264 1 mm, kecuali \u2264 2 mm boleh untuk akumulasi \u2264 50 mm dalam setiap 300 mm. Material \u2265 25 mm: \u2264 2 mm.","Anggota utama, las tegak lurus tegangan tarik: \u2264 0,25 mm. Kasus lain: \u2264 1 mm."],["Porositas (fillet)","Jumlah diameter piping porosity \u2265 1 mm: \u2264 10 mm per 25 mm las dan \u2264 20 mm per 300 mm.","Maks 1 pori per 100 mm, diameter \u2264 2,5 mm."],["Porositas (groove)","CJP butt tegak lurus tegangan tarik: tidak boleh ada porositas terlihat. Groove lain: sama dengan fillet.","CJP butt tegak lurus tegangan tarik: tidak boleh. Groove lain: maks 1 per 100 mm, \xD8 \u2264 2,5 mm."]],FA=[["Convexity fillet (lebar muka W \u2264 8 mm)","\u2264 2 mm"],["Convexity fillet (8 mm < W < 25 mm)","\u2264 3 mm"],["Convexity fillet (W \u2265 25 mm)","\u2264 5 mm"],["Reinforcement las groove (butt)","\u2264 3 mm"],["Misalignment sambungan butt (ketentuan alignment)","Offset \u2264 10% tebal plat tertipis, maks 3 mm"],["Overlap, throat kurang, leg kurang, groove kurang terisi (underfill), fusi tidak sempurna, undercut berlebih","Profil tidak dapat diterima"]],BA=[["Crack","100","Tidak boleh","Tidak boleh","Tidak boleh"],["Pori permukaan (\xD8 d)","2017","Tidak boleh","d \u2264 0,2\xB7a (atau s), maks 2 mm","d \u2264 0,3\xB7a (atau s), maks 3 mm"],["Undercut (h)","5011/5012","h \u2264 0,05\xB7t, maks 0,5 mm","h \u2264 0,1\xB7t, maks 0,5 mm","h \u2264 0,2\xB7t, maks 1 mm"],["Excess weld metal / butt (h)","502","h \u2264 1 + 0,1\xB7b, maks 5 mm","h \u2264 1 + 0,15\xB7b, maks 7 mm","h \u2264 1 + 0,25\xB7b, maks 10 mm"],["Convexity berlebih / fillet (h)","503","h \u2264 1 + 0,1\xB7b, maks 3 mm","h \u2264 1 + 0,15\xB7b, maks 4 mm","h \u2264 1 + 0,25\xB7b, maks 5 mm"],["Overlap (h)","506","Tidak boleh","Tidak boleh","h \u2264 0,2\xB7b"],["Misalignment linear, plat (h)","507","h \u2264 0,1\xB7t, maks 3 mm","h \u2264 0,15\xB7t, maks 4 mm","h \u2264 0,25\xB7t, maks 5 mm"],["Groove kurang terisi / underfill (h)","511","Cacat pendek: h \u2264 0,05\xB7t, maks 0,5 mm","Cacat pendek: h \u2264 0,1\xB7t, maks 1 mm","Cacat pendek: h \u2264 0,2\xB7t, maks 2 mm"],["Crater crack","104","Tidak boleh","Tidak boleh","Boleh"],["Throat fillet kurang (h)","5213","Tidak boleh","Cacat pendek: h \u2264 0,3 + 0,1\xB7a, maks 1 mm","Cacat pendek: h \u2264 0,3 + 0,1\xB7a, maks 2 mm"],["Stray arc / arc strike","601","Tidak boleh","Tidak boleh","Boleh jika sifat base metal tidak terpengaruh"],["Spatter","602","Tergantung aplikasi (material, proteksi korosi)","\u2014","\u2014"]];function zA(){let s=Object.keys(Gc).map(e=>{let t=Fo[e],n='<span class="muted">belum diisi</span>';return t&&(n=t.allowed===!1?"Tidak boleh":t.max!=null?`\u2264 ${t.max} mm`:t.maxDia!=null?`\xD8 \u2264 ${t.maxDia} mm`:"lihat rules"),`<tr><td>${Gc[e]}</td><td>${n}</td><td class="muted">${(t==null?void 0:t.ref)||""}</td></tr>`}).join("");return`<p>Rules BKI mengatur pengelasan kapal yang dikelaskan BKI: persetujuan galangan, material &amp; consumable, WPS/WPQR, kualifikasi welder, serta pemeriksaan yang disaksikan <b>surveyor</b>. Kriteria penerimaan mengikuti rules, atau standar yang diakui dan disetujui kelas.</p>
    <p class="muted">Edisi: ${Fo.edition||"<i>belum diisi instruktur</i>"}</p>
    <table class="bs-table"><thead><tr><th>Cacat</th><th>Batas</th><th>Rujukan</th></tr></thead><tbody>${s}</tbody></table>
    <div class="callout"><span class="ico">\u270D\uFE0F</span><p><b class="tag arc">Untuk instruktur</b>Isi angka dari BKI Rules edisi yang dipakai di <code>src/js/rules.js</code> (objek <code>BKI_RULES</code>), lalu build ulang. Sampai diisi, semua latihan menampilkan "cek rules BKI".</p></div>`}function Gx(){let s=document.getElementById("bukusaku");if(!s)return;let e={aws:`<p class="bs-src">Ringkasan dari <b>AWS D1.1/D1.1M:2020 Tabel 8.1</b> (kriteria inspeksi visual). Di edisi 2015 tabel ini bernomor 6.1. Bukan teks asli.</p>
      <div class="table-scroll"><table class="bs-table"><thead><tr><th>Kategori</th><th>Nontubular, beban statis</th><th>Nontubular, beban siklik</th></tr></thead><tbody>
      ${UA.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table></div>`,prof:`<p class="bs-src">Ringkasan ketentuan <b>profil las AWS D1.1:2020 (7.23)</b>.</p>
      <div class="table-scroll"><table class="bs-table"><thead><tr><th>Item</th><th>Batas</th></tr></thead><tbody>
      ${FA.map(r=>`<tr><td>${r[0]}</td><td><b>${r[1]}</b></td></tr>`).join("")}</tbody></table></div>
      <p class="muted" style="font-size:.85rem">W = lebar muka las (weld face width). 1/16 in \u2248 2 mm, 1/8 in \u2248 3 mm, 3/16 in \u2248 5 mm: AWS D1.1M memakai angka metrik yang dibulatkan.</p>`,iso:`<p class="bs-src">Ringkasan <b>ISO 5817:2014 Tabel 1</b> untuk t &gt; 3 mm (cacat permukaan). t = tebal, a = throat fillet, b = lebar muka las, s = tebal nominal butt, h = tinggi/kedalaman.</p>
      <div class="table-scroll"><table class="bs-table"><thead><tr><th>Cacat</th><th>No.</th><th>B (ketat)</th><th>C</th><th>D (longgar)</th></tr></thead><tbody>
      ${BA.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join("")}</tbody></table></div>`,bki:zA()},t=s.querySelector(".bs-body"),n=s.querySelectorAll(".bs-tab"),i=r=>{n.forEach(a=>a.setAttribute("aria-selected",a.dataset.k===r)),t.innerHTML=e[r]};n.forEach(r=>r.addEventListener("click",()=>i(r.dataset.k))),i("aws"),document.querySelectorAll("[data-bukusaku]").forEach(r=>r.addEventListener("click",()=>{r.dataset.bukusaku&&i(r.dataset.bukusaku),s.classList.add("open"),yt("bukusaku-open",5,"buka Buku Saku")})),s.addEventListener("click",r=>{(r.target===s||r.target.closest("[data-close]"))&&s.classList.remove("open")}),document.addEventListener("keydown",r=>{r.key==="Escape"&&s.classList.remove("open")})}var Yn=(s,e=document)=>e.querySelector(s),ga=(s,e=document)=>[...e.querySelectorAll(s)],HA=s=>{let e=[...s];for(let t=e.length-1;t>0;t--){let n=Math.random()*(t+1)|0;[e[t],e[n]]=[e[n],e[t]]}return e},Vx=[["The welder <b>shall</b> be qualified for the process and position used.","wajib"],["Any crack <b>shall</b> be unacceptable, regardless of size.","wajib"],["Inspection records <b>shall</b> be retained by the contractor.","wajib"],["Electrodes exposed beyond the permitted time <b>shall</b> be redried before use.","wajib"],["Arc strikes outside the weld area <b>should</b> be avoided.","saran"],["Visual inspection <b>should</b> be performed under adequate lighting.","saran"],["Welds <b>should</b> be cleaned before inspection.","saran"],["Steel backing <b>may</b> be used if shown on the drawing.","boleh"],["The Engineer <b>may</b> approve an alternative procedure.","boleh"]];function GA(s){if(!s)return;let e=Yn(".sort-pool",s),t=ga(".sort-zone",s),n=null,i=0,r=0;HA(Vx).forEach(([l,c])=>{let u=document.createElement("button");u.type="button",u.className="sort-item",u.innerHTML=l,u.dataset.ph=c,u.draggable=!0,e.appendChild(u)});let a=l=>t.forEach(c=>c.classList.toggle("armed",l));e.addEventListener("click",l=>{let c=l.target.closest(".sort-item");!c||c.classList.contains("right")||(n&&n.classList.remove("picked"),n=n===c?null:c,n==null||n.classList.add("picked"),a(!!n))}),e.addEventListener("dragstart",l=>{let c=l.target.closest(".sort-item");c&&(n=c,l.dataTransfer.setData("text/plain","x"),a(!0))});let o=l=>{if(!n)return;let c=n;n=null,a(!1),c.classList.remove("picked"),c.dataset.ph===l.dataset.ph?(c.classList.add("right"),c.draggable=!1,l.appendChild(c),i++,Yn(".cnt",l).textContent=ga(".sort-item",l).length,i===Vx.length&&(yt("shall-done",r?20:35,"shall/should/may"),en("hierarki"),Kn(r?`Selesai! Salah ${r}x`:"Perfect \u{1F525}"))):(r++,c.classList.add("wrong"),setTimeout(()=>c.classList.remove("wrong"),450),Kn("Lihat kata kuncinya: <b>shall</b> = wajib, <b>should</b> = saran, <b>may</b> = boleh"))};t.forEach(l=>{l.addEventListener("click",()=>o(l)),l.addEventListener("dragover",c=>{c.preventDefault(),l.classList.add("hover")}),l.addEventListener("dragleave",()=>l.classList.remove("hover")),l.addEventListener("drop",c=>{c.preventDefault(),l.classList.remove("hover"),o(l)})})}var ng={gedung:["\u{1F3E2}","Gedung & struktur baja","AWS D1.1","Structural Welding Code \u2014 Steel. Dipakai untuk struktur baja karbon & paduan rendah."],jembatan:["\u{1F309}","Jembatan baja (spesifikasi AS)","AWS D1.5",'Bridge Welding Code, "saudara" D1.1 khusus jembatan jalan raya.'],bejana:["\u{1F9EF}","Bejana tekan (pressure vessel)","ASME Section VIII + Section IX","Section VIII untuk desain & fabrikasi bejana tekan, Section IX untuk kualifikasi WPS & welder."],pipa:["\u{1F3ED}","Pipa proses (kilang, pabrik kimia)","ASME B31.3","Process Piping. Kriteria penerimaan tergantung kategori fluida."],pipeline:["\u26FD","Pipeline (jalur pipa transmisi)","API 1104","Welding of Pipelines and Related Facilities."],tangki:["\u{1F6E2}\uFE0F","Tangki timbun","API 650","Tangki baja dilas untuk penyimpanan minyak."],kapal:["\u{1F6A2}","Kapal","Rules badan klasifikasi (BKI, ABS, DNV, dll.)","Kapal yang diklaskan harus memenuhi rules kelasnya, dengan surveyor yang menyaksikan."],offshore:["\u{1F30A}","Struktur offshore","Sesuai kontrak: AWS D1.1, rules klas, standar ISO/API","Proyek offshore sering memakai gabungan code. Spesifikasi proyek yang menentukan."],iso:["\u{1F1EA}\u{1F1FA}","Proyek berbasis ISO/EN","ISO 5817, ISO 9606-1, ISO 15614-1","5817 = level kualitas cacat, 9606-1 = kualifikasi welder, 15614-1 = kualifikasi prosedur (WPQR)."]};function VA(s){if(!s)return;let e=Yn(".prod-grid",s),t=Yn(".prod-out",s),n=new Set;e.innerHTML=Object.entries(ng).map(([i,r])=>`<button type="button" class="prod" data-k="${i}"><span class="pe">${r[0]}</span>${r[1]}</button>`).join(""),e.addEventListener("click",i=>{let r=i.target.closest(".prod");if(!r)return;ga(".prod",e).forEach(o=>o.classList.toggle("active",o===r));let a=ng[r.dataset.k];n.add(r.dataset.k),r.classList.add("seen"),t.innerHTML=`<div class="card glow"><span class="emoji">${a[0]}</span><h4>${a[1]}</h4><p class="code-big">${a[2]}</p><p class="muted">${a[3]}</p></div>`,Mt.from(t.firstElementChild,{y:14,opacity:0,duration:.3}),n.size===Object.keys(ng).length&&yt("prod-all",15,"peta code")})}var ig={title:["Nomor, judul & edisi",'Contoh: "AWS D1.1/D1.1M:2020". Angka setelah titik dua = tahun edisi. Edisi beda \u2192 nomor clause/tabel bisa beda! Selalu pakai edisi yang disebut kontrak.'],foreword:["Foreword / Preface",'Pengantar: siapa penyusunnya, apa yang berubah dari edisi sebelumnya. Bagian "summary of changes" penting buat inspektur yang pindah edisi.'],scope:["1 \xB7 Scope (ruang lingkup)","Menjelaskan code ini berlaku untuk apa dan TIDAK untuk apa. Baca ini dulu supaya tidak salah pakai code."],normref:["2 \xB7 Normative references",'Daftar dokumen lain yang ikut wajib dipakai karena dirujuk di dalam teks. Mereka jadi "bagian" dari code.'],terms:["3 \xB7 Terms and definitions",'Arti resmi istilah. Kalau ada debat arti kata ("undercut", "Engineer", "shall"), jawabannya di sini.'],clause:["Clause / persyaratan","Isi utama berupa persyaratan bernomor (mis. 8.9.1). Perhatikan kata shall / should / may. Rujuk nomor clause di laporanmu."],table:["Tabel & gambar","Kriteria angka (seperti batas undercut) biasanya ada di tabel. Baca judul tabel, kolom (mis. beban statis vs siklik), dan catatan kakinya!"],annexn:["Annex normatif","Lampiran yang WAJIB, sama kuatnya dengan isi utama."],annexi:["Annex informatif","Lampiran berisi info tambahan/panduan. TIDAK wajib, kecuali kontrak menyatakan lain."],comm:["Commentary",'Penjelasan "kenapa" di balik aturan (AWS D1.1 punya Commentary). Membantu memahami, tapi bukan persyaratan.']};function WA(s){if(!s)return;let e=Yn(".anat-info",s),t=new Set;ga("[data-anat]",s).forEach(n=>{n.tabIndex=0;let i=()=>{let r=n.dataset.anat,a=ig[r];ga("[data-anat]",s).forEach(o=>o.classList.toggle("active",o===n)),n.classList.add("seen"),t.add(r),e.innerHTML=`<div class="card glow"><h4>${a[0]}</h4><p>${a[1]}</p><p class="muted" style="font-size:.85rem">Dibuka ${t.size}/${Object.keys(ig).length}</p></div>`,t.size===Object.keys(ig).length&&(yt("anat-all",20,"anatomi code"),en("anatomi"))};n.addEventListener("click",i),n.addEventListener("keydown",r=>{(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),i())})})}var Bo=[{q:"AWS D1.1, beban statis: ada retak sepanjang 1 mm. Hasilnya?",o:["Diterima, karena < 3 mm","Tidak diterima, berapa pun ukurannya","Diterima jika di crater","Tergantung tebal plat"],a:1,tab:"aws"},{q:"AWS D1.1, beban statis, material 20 mm. Batas umum kedalaman undercut?",o:["0,25 mm","0,5 mm","1 mm (pengecualian \u2264 2 mm untuk akumulasi \u2264 50 mm per 300 mm)","2 mm untuk semua panjang"],a:2,tab:"aws"},{q:"AWS D1.1, beban siklik, anggota utama, las tegak lurus tegangan tarik. Batas undercut?",o:["0,25 mm","1 mm","2 mm","Tidak diatur"],a:0,tab:"aws"},{q:"AWS D1.1: fillet dengan lebar muka W = 10 mm. Convexity maksimum?",o:["2 mm","3 mm","5 mm","1 mm"],a:1,tab:"prof"},{q:"AWS D1.1: fillet nominal 6 mm. Boleh kurang ukuran berapa tanpa perbaikan?",o:["\u2264 1 mm, di mana saja","\u2264 2,5 mm, maksimal 10% panjang las","\u2264 3 mm, maksimal 25% panjang las","Tidak boleh kurang sama sekali"],a:1,tab:"aws"},{q:"AWS D1.1: penilaian visual las pada baja ASTM A514 dilakukan\u2026",o:["Segera setelah selesai","\u2265 24 jam setelah selesai","\u2265 48 jam setelah selesai","Setelah painting"],a:2,tab:"aws"},{q:"ISO 5817 level B, material t = 6 mm. Batas undercut?",o:["0,3 mm","0,5 mm","0,6 mm","1 mm"],a:0,tab:"iso"},{q:"ISO 5817: overlap (506) pada level C?",o:["h \u2264 0,2\xB7b","h \u2264 1 mm","Tidak diizinkan","Bebas"],a:2,tab:"iso"},{q:"ISO 5817: stray arc / arc strike (601) pada level D?",o:["Tidak diizinkan","Diizinkan jika sifat base metal tidak terpengaruh","Maks 2 buah per meter","Diizinkan tanpa syarat"],a:1,tab:"iso"},{q:"ISO 5817: pori permukaan (2017) pada level B?",o:["d \u2264 0,2\xB7a","d \u2264 0,3\xB7a","Tidak diizinkan","d \u2264 3 mm"],a:2,tab:"iso"}];function XA(s){if(!s)return;let e=Yn(".quiz-card",s),t=Yn(".hunt-timer",s),n=720,i=0,r=0,a=n,o=null;function l(f){return`${String(f/60|0).padStart(2,"0")}:${String(f%60).padStart(2,"0")}`}function c(){i=0,r=0,a=n,t.textContent=l(a),t.classList.remove("low"),clearInterval(o),o=setInterval(()=>{a--,t.textContent=l(Math.max(0,a)),a<=60&&t.classList.add("low"),a<=0&&(clearInterval(o),d(!0))},1e3),u()}function u(){if(i>=Bo.length)return clearInterval(o),d(!1);let f=Bo[i];e.innerHTML=`<div class="quiz-top"><span>Misi ${i+1} / ${Bo.length}</span><span>Benar: ${r}</span></div>
      <div class="quiz-bar"><i style="width:${i/Bo.length*100}%"></i></div>
      <div class="quiz-q">${f.q}</div>
      <button type="button" class="icon-btn" data-bukusaku="${f.tab}" style="margin-bottom:14px">\u{1F4D8} Buka Buku Saku \xB7 ${{aws:"AWS",prof:"Profil",iso:"ISO 5817"}[f.tab]}</button>
      <div class="quiz-opts">${f.o.map((h,p)=>`<button type="button" data-k="${p}"><b>${"ABCD"[p]}</b><span>${h}</span></button>`).join("")}</div>`,Yn("[data-bukusaku]",e).onclick=()=>{var h;(h=document.querySelector(`#bukusaku .bs-tab[data-k="${f.tab}"]`))==null||h.click(),document.getElementById("bukusaku").classList.add("open")},ga(".quiz-opts button",e).forEach(h=>h.onclick=()=>{ga(".quiz-opts button",e).forEach(_=>{_.disabled=!0});let p=+h.dataset.k===f.a;h.classList.add(p?"right":"wrong"),p||Yn(`.quiz-opts button[data-k="${f.a}"]`,e).classList.add("right"),p&&r++,setTimeout(()=>{i++,u()},900)})}function d(f){let h=Math.round(r/Bo.length*100),p=n-Math.max(0,a);e.innerHTML=`<div class="quiz-result"><div class="big grad">${h}</div>
      <p class="muted">${r}/${Bo.length} benar \xB7 waktu ${l(p)}${f?" \xB7 \u23F0 waktu habis":""}</p>
      <p>${h>=80?"Navigasi code kamu udah lancar! \u{1F9ED}":"Latih lagi: biasakan baca judul tabel & kolomnya dulu."}</p>
      <div class="btn-row" style="justify-content:center"><button class="btn small" type="button">Main lagi \u21BB</button></div></div>`,Yn(".btn",e).onclick=c,h>=80&&(yt("hunt-pass",50,"Code Scavenger Hunt"),en("navigator"))}e.innerHTML=`<div class="quiz-result"><div style="font-size:3rem">\u{1F9ED}</div><p class="quiz-q">10 misi, 12 menit.</p>
    <p class="muted">Jawaban semuanya ada di Buku Saku. Tujuannya melatih <b>mencari</b>, bukan menghafal.</p>
    <div class="btn-row" style="justify-content:center"><button class="btn" type="button">Mulai \u23F1</button></div></div>`,Yn(".btn",e).onclick=c}var qA=[{q:'Dalam code, kata "shall" berarti\u2026',o:["Disarankan","Wajib","Boleh","Contoh"],a:1,why:"shall = wajib, should = disarankan, may = boleh."},{q:"Sebuah standard (mis. ISO 5817) menjadi WAJIB di proyek ketika\u2026",o:["Diterbitkan ISO","Dirujuk oleh kontrak, spesifikasi, code, atau regulasi","Instruktur bilang begitu","Selalu wajib otomatis"],a:1,why:"Standard bersifat sukarela sampai dirujuk oleh dokumen yang mengikat."},{q:'Annex "informative" pada sebuah standar adalah\u2026',o:["Wajib dipenuhi","Informasi tambahan, tidak wajib","Daftar isi","Bagian yang sudah dihapus"],a:1,why:"Annex normatif = wajib. Annex informatif = panduan/informasi."},{q:"AWS D1.1 terutama dipakai untuk\u2026",o:["Bejana tekan","Pipeline","Struktur baja","Tangki"],a:2,why:"Structural Welding Code \u2014 Steel."},{q:"ISO 6520-1 berisi\u2026",o:["Klasifikasi & penomoran cacat las","Batas penerimaan cacat","Kualifikasi welder","Prosedur NDT"],a:0,why:'ISO 6520-1 = "kamus" cacat bernomor. Batasnya ada di ISO 5817.'},{q:"Untuk pipeline transmisi minyak/gas, code yang umum dipakai adalah\u2026",o:["API 1104","AWS D1.1","ISO 5817","API 650"],a:0,why:"API 1104: Welding of Pipelines and Related Facilities."},{q:"Kamu pegang AWS D1.1 edisi 2015, kontrak menyebut D1.1:2020. Yang dipakai\u2026",o:["Edisi 2015, kan sama saja","Edisi 2020 sesuai kontrak","Bebas pilih","Edisi terbaru yang ada di internet"],a:1,why:"Edisi beda bisa beda isi & nomor tabel. Pakai yang disebut kontrak."},{q:"Gambar menulis fillet 8 mm, tapi WPS-nya untuk fillet 6 mm. Inspektur sebaiknya\u2026",o:["Pilih yang lebih kecil","Pilih yang lebih besar","Ajukan Technical Query (TQ) ke engineer/klien","Diamkan saja"],a:2,why:"Konflik dokumen tidak diputuskan sendiri: minta klarifikasi resmi."},{q:"ISO 5817 level mana yang paling ketat?",o:["D","C","B","A"],a:2,why:"B paling ketat, D paling longgar."},{q:"Pada pembangunan kapal kelas BKI, pihak yang menyaksikan & menyetujui tahap penting adalah\u2026",o:["Surveyor BKI","Pemasok elektroda","Bagian keuangan","Welder senior"],a:0,why:"Surveyor kelas memeriksa sesuai rules BKI."}];function Wx(){GA(Yn("#shall")),VA(Yn("#produk")),WA(Yn("#anatomi")),XA(Yn("#hunt")),Uo(Yn("#quiz2"),qA,{key:"quiz2-pass",badge:"reader",title:"Code Reader",mission:"Misi 2 selesai \xB7 Code Reader"})}var He=(s,e=document)=>e.querySelector(s),bi=(s,e=document)=>[...e.querySelectorAll(s)],Ho=s=>String(+(+s).toFixed(2)).replace(".",","),Qd=s=>s===!0?["ACCEPT","ok"]:s===!1?["REJECT","bad"]:["CEK RULES","na"];function $A(s){if(!s)return;let e=He(".poll-out",s);bi("[data-poll]",s).forEach(t=>t.addEventListener("click",()=>{let n={h:.8,t:10,len:30,acc:30},i=["aws-s","aws-c","iso-B","iso-C","iso-D"].map(r=>{let a=Qi(r,"undercut",r==="aws-c"?{...n,transverse:!0}:n),[o,l]=Qd(a.ok);return`<div class="mini-v ${l}"><b>${ar[r].short}</b><span>${o}</span><small>${a.limit}</small></div>`}).join("");e.innerHTML=`<div class="callout fun"><span class="ico">\u{1F92F}</span><p><b class="tag">Jawabannya: TERGANTUNG!</b>Kamu pilih <b>${t.dataset.poll}</b>. Padahal undercut 0,8 mm di plat 10 mm hasilnya beda-beda tergantung code &amp; level yang berlaku:</p></div><div class="mini-grid">${i}</div>`,Mt.from(bi(".mini-v",e),{y:20,opacity:0,stagger:.12,duration:.4}),yt("poll",5,"")}))}var Wc=[{D:.6,acc:120,ctx:"AWS D1.1 statis \xB7 web 10 mm \xB7 undercut sepanjang 120 mm"},{D:1.4,acc:80,ctx:"AWS D1.1 statis \xB7 web 10 mm \xB7 akumulasi undercut 80 mm dalam 300 mm"},{D:1.6,acc:40,ctx:"AWS D1.1 statis \xB7 web 10 mm \xB7 akumulasi undercut 40 mm dalam 300 mm"}];function YA(s){if(!s)return;let e=40,t=150,n=205,i=He("svg",s),r=He("input",s),a=He(".sim-read",s),o=He(".sim-ctx",s),l=He(".sim-fb",s),c=He(".sim-dec",s),u=He("#uc-pointer",i),d=He("#uc-groove",i),f=He("#uc-tip",i),h=0,p=0,_=!1,m=0;function g(){let b=Wc[h];p=b.D,_=!1,d.setAttribute("d",`M${n-30} ${t} Q ${n} ${t+p*e*2} ${n+30} ${t} Z`),o.innerHTML=`<b>Ronde ${h+1}/${Wc.length}</b> \xB7 ${b.ctx}`,r.value=0,r.disabled=!1,x(),l.innerHTML="Geser slider untuk menurunkan jarum gauge sampai menyentuh dasar undercut.",c.hidden=!0}function x(){let b=Math.min(+r.value,p),v=t+b*e;u.setAttribute("y2",v),f.setAttribute("cy",v),a.textContent=`${Ho(b)} mm`;let M=+r.value>=p-.001;f.setAttribute("fill",M?"#3ddc97":"#ff7a1a"),M&&!_&&(_=!0,l.innerHTML=`\u2705 Jarum mentok di dasar: kedalaman undercut <b>${Ho(p)} mm</b>. Sekarang putuskan menurut AWS D1.1 statis:`,c.hidden=!1)}r.addEventListener("input",x),bi("button",c).forEach(b=>b.addEventListener("click",()=>{let v=Wc[h],M=Qi("aws-s","undercut",{h:p,t:10,acc:v.acc}),y=b.dataset.v==="acc"===M.ok;if(y&&m++,l.innerHTML=`${y?"\u2705 Betul!":"\u274C Kurang tepat."} Hasil: <b>${M.ok?"ACCEPT":"REJECT"}</b>. Batas: ${M.limit}. ${M.note||""} <span class="muted">(${M.ref})</span>`,c.hidden=!0,r.disabled=!0,h<Wc.length-1){let S=document.createElement("button");S.className="btn small",S.type="button",S.textContent="Ronde berikutnya \u2192",S.style.marginTop="10px",S.onclick=()=>{h++,g()},l.appendChild(document.createElement("br")),l.appendChild(S)}else l.innerHTML+=`<br><b>Selesai: ${m}/${Wc.length} benar.</b>`,yt("sim-uc",20,"simulasi undercut"),s.dataset.done="1",Xx()})),g()}var zo=[{L:10,act:8,pct:5,ctx:"Gambar: fillet 10 mm. Bagian yang diukur panjangnya 15 mm dari 300 mm (5%)."},{L:6,act:3,pct:4,ctx:"Gambar: fillet 6 mm. Bagian yang diukur panjangnya 12 mm dari 300 mm (4%)."}];function jA(s){if(!s)return;let e=12,t=140,n=190,i=He("#fg-weld",s),r=He("#fg-gauge",s),a=He(".sim-ctx",s),o=He(".sim-fb",s),l=He(".sim-dec",s),c=He(".leaf-row",s),u=0,d=!1,f=0;function h(){let p=zo[u];d=!1,i.setAttribute("d",`M${t} ${n} L${t+p.act*e} ${n} Q ${t+p.act*e*.55} ${n-p.act*e*.55} ${t} ${n-p.act*e} Z`),r.setAttribute("d",""),a.innerHTML=`<b>Ronde ${u+1}/${zo.length}</b> \xB7 ${p.ctx}`,o.textContent="Pilih daun gauge (leaf) yang pas dengan kaki las.",l.hidden=!0,c.innerHTML=[3,4,5,6,8,10,12].map(_=>`<button type="button" class="toggle" data-s="${_}">${_} mm</button>`).join("")}c.addEventListener("click",p=>{let _=p.target.closest("[data-s]");if(!_||d)return;let m=+_.dataset.s,g=zo[u];bi("[data-s]",c).forEach(x=>x.setAttribute("aria-pressed",x===_)),r.setAttribute("d",`M${t} ${n} L${t+m*e} ${n} L${t} ${n-m*e} Z`),m===g.act?(d=!0,o.innerHTML=`\u2705 Pas! Gauge menyentuh kedua toe. Ukuran aktual <b>${g.act} mm</b>, kurang <b>${g.L-g.act} mm</b> dari gambar (${g.L} mm). Diterima menurut AWS D1.1?`,l.hidden=!1):m>g.act?o.innerHTML="\u2194\uFE0F Gauge kebesaran: ada celah antara gauge dan toe las. Coba yang lebih kecil.":o.innerHTML="\u2194\uFE0F Gauge kekecilan: las lebih besar dari gauge. Coba yang lebih besar."}),bi("button",l).forEach(p=>p.addEventListener("click",()=>{let _=zo[u],m=Qi("aws-s","undersize",{L:_.L,actual:_.act,pctLen:_.pct}),g=p.dataset.v==="acc"===m.ok;if(g&&f++,o.innerHTML=`${g?"\u2705 Betul!":"\u274C Kurang tepat."} Hasil: <b>${m.ok?"ACCEPT":"REJECT"}</b>. ${m.limit}. <span class="muted">(${m.ref})</span>`,l.hidden=!0,u<zo.length-1){let x=document.createElement("button");x.className="btn small",x.type="button",x.textContent="Ronde berikutnya \u2192",x.style.marginTop="10px",x.onclick=()=>{u++,h()},o.appendChild(document.createElement("br")),o.appendChild(x)}else o.innerHTML+=`<br><b>Selesai: ${f}/${zo.length} benar.</b>`,yt("sim-fg",20,"simulasi fillet gauge"),s.dataset.done="1",Xx()})),h()}function Xx(){bi('.sim[data-done="1"]').length>=2&&en("ukur")}function KA(s){if(!s)return;let e=i=>He(`[name="${i}"]`,s),t=He(".chk-out",s);function n(){let i=He('[name="load"]:checked',s).value;He(".only-c",s).hidden=i!=="c",He(".only-s",s).hidden=i!=="s",bi("output",s).forEach(l=>{let c=e(l.dataset.for);l.textContent=`${Ho(c.value)} mm`});let r=Qi(i==="s"?"aws-s":"aws-c","undercut",{t:+e("t").value,h:+e("h").value,acc:+e("acc").value,transverse:e("tr").checked}),[a,o]=Qd(r.ok);t.innerHTML=`<div class="verdict-big ${o}">${a}</div><p><b>Batas:</b> ${r.limit}</p>${r.note?`<p class="muted">${r.note}</p>`:""}<p class="muted" style="font-size:.85rem">${r.ref}</p>`,yt("chk-aws",10,"pemeriksa undercut AWS")}s.addEventListener("input",n),n()}var sg={undercut:{name:"Undercut",p1:["t","Tebal material t",3.5,40,.5,10],p2:["h","Kedalaman terukur h",0,2,.05,.8]},convexity:{name:"Convexity berlebih (fillet)",p1:["b","Lebar muka las b",4,30,1,14],p2:["h","Convexity terukur h",0,6,.1,3]},porosity:{name:"Pori permukaan",p1:["a","Throat fillet a",3,15,.5,7],p2:["d","Diameter pori terbesar d",.2,4,.1,1.5]},overlap:{name:"Overlap",p1:["b","Lebar muka las b",4,30,1,14],p2:["h","Tinggi overlap h",0,5,.1,1.5]},reinforcement:{name:"Reinforcement berlebih (butt)",p1:["b","Lebar muka las b",4,40,1,16],p2:["h","Tinggi reinforcement h",0,8,.1,3]}};function ZA(s){if(!s)return;let e=He("select",s),t=He(".iso-params",s),n=He(".iso-out",s);e.innerHTML=Object.entries(sg).map(([a,o])=>`<option value="${a}">${o.name}</option>`).join("");function i(){let a=sg[e.value];t.innerHTML=[a.p1,a.p2].map(([o,l,c,u,d,f])=>`<div class="slider-row"><label>${l} <output>${Ho(f)} mm</output></label><input type="range" name="${o}" min="${c}" max="${u}" step="${d}" value="${f}"></div>`).join(""),r()}function r(){let a=sg[e.value],o={};bi("input",t).forEach(c=>{o[c.name]=+c.value,c.previousElementSibling.querySelector("output").textContent=`${Ho(c.value)} mm`});let l=o[a.p2[0]];n.innerHTML=["B","C","D"].map(c=>{let u=Qi(`iso-${c}`,e.value,o),[d,f]=Qd(u.ok);return`<div class="iso-row ${f}"><span class="lvl-tag">${c}</span><div><b>${d}</b><small>${u.limit}</small></div></div>`}).join("")+`<p class="muted" style="font-size:.85rem;margin-top:8px">Nilai terukur: ${Ho(l)} mm \xB7 ${Qi("iso-B",e.value,o).ref}</p>`}e.addEventListener("change",()=>{i(),yt("iso-calc",10,"kalkulator ISO 5817")}),t.addEventListener("input",r),i()}var rg=[{t:"Undercut 0,8 mm \xB7 web 10 mm \xB7 panjang 30 mm \xB7 las tegak lurus tegangan tarik (anggota utama)",d:"undercut",p:{h:.8,t:10,len:30,acc:30,transverse:!0}},{t:"Undercut 1,5 mm \xB7 plat 20 mm \xB7 akumulasi 40 mm per 300 mm \xB7 las memanjang",d:"undercut",p:{h:1.5,t:20,acc:40,transverse:!1}},{t:"Pori permukaan \xD8 1,8 mm \xB7 6 pori dalam 25 mm (\u03A3 6,9 mm) \xB7 fillet a = 7 mm",d:"porosity",p:{d:1.8,sum25:6.9,sum300:6.9,count100:6,a:7}},{t:"Convexity 4 mm \xB7 fillet lebar muka 14 mm",d:"convexity",p:{h:4,b:14}},{t:"Overlap 1,5 mm \xB7 fillet lebar muka 14 mm",d:"overlap",p:{h:1.5,b:14}},{t:"Crack memanjang 3 mm di muka las",d:"crack",p:{}}];function JA(s){if(!s)return;let e=He(".nasib-chips",s),t=He(".nasib-grid",s),n=["aws-s","aws-c","iso-B","iso-C","iso-D","bki"],i=new Set;e.innerHTML=rg.map((a,o)=>`<button type="button" class="toggle" data-i="${o}">${Gc[a.d].split(" (")[0]} #${o+1}</button>`).join("");function r(a){let o=rg[a];i.add(a),bi("[data-i]",e).forEach(l=>l.setAttribute("aria-pressed",+l.dataset.i===a)),He(".nasib-case",s).innerHTML=`<b>Kasus:</b> ${o.t}`,t.innerHTML=n.map(l=>{let c=Qi(l,o.d,o.p),[u,d]=Qd(c.ok);return`<div class="nasib-card ${d}" style="--c:${ar[l].color}"><span class="nc-code">${ar[l].short}</span><span class="stamp-v">${u}</span><small>${c.limit}</small></div>`}).join(""),Mt.from(bi(".nasib-card",t),{rotateY:90,opacity:0,duration:.5,stagger:.1,ease:"back.out(1.6)"}),i.size===rg.length&&yt("nasib-all",20,"Satu cacat, beda nasib")}e.addEventListener("click",a=>{let o=a.target.closest("[data-i]");o&&r(+o.dataset.i)}),r(0)}var Jd={fw07:{data:Hx,list:zc,label:"FW-07",joint:"FW-07 (T-joint fillet)",wps:"WPS-FW-012 Rev. 1",welder:"W-23",stage:"#lab3-stage"},bw02:{data:Vc,list:Hc,label:"BW-02",joint:Vc.joint,wps:Vc.wps,welder:Vc.welder,stage:"#lab3-stage-bw"}},_a="fw07",qx={fw07:{},bw02:{}},ya=()=>qx[_a],xa=()=>Jd[_a],hs="aws-s",$x=[];function QA(){if(!He("#lab3-stage"))return;let s=He("#lab3-info"),e=He("#lab3-list"),t=He("#lab3-score"),n=He("#lab3-code"),i=He("#fw07-info");n.innerHTML=Object.entries(ar).map(([d,f])=>`<option value="${d}">${f.name}</option>`).join("");let r={},a=null,o=()=>r[_a];function l(){let d=xa(),f=ya(),h=0,p=0;if(e.innerHTML=d.list.map((_,m)=>{let g=f[_.id],x='<span class="lock">\u{1F50D}</span>';return g&&(p++,g.correct&&h++,x=`<span class="dchip ${g.choice?"ok":"bad"}">${g.choice?"ACC":"REJ"}</span>`),`<button type="button" class="defect-btn ${g?"found":""} ${a===_.id?"active":""}" data-id="${_.id}"><span class="num">${m+1}</span><span><b>${_.name}</b><br><small>${d.data.findings[_.id].loc}</small></span>${x}</button>`}).join(""),t.textContent=`${d.label}: ${p}/7 diputuskan`,p===7&&hs!=="bki"){let _=h===7;He("#lab3-result").innerHTML=`<div class="callout ${_?"ok":"red"}"><span class="ico">${_?"\u2696\uFE0F":"\u{1F4CC}"}</span><p><b class="tag">${h}/7 keputusan benar</b>${_?"Semua tepat! ":"Cek lagi yang salah (klik item di daftar). "}Kesimpulan untuk ${d.label}: <b>REJECT</b>. Ada crack, dan satu crack saja sudah cukup membuat sambungan ditolak dan wajib repair.</p></div>`,_&&(yt(`lab3-${_a}-${hs}`,40,`inspeksi ${d.label} (${ar[hs].short})`),en("hakim"))}else He("#lab3-result").innerHTML="";$x.forEach(_=>_())}function c(d){a=d;let f=xa(),h=f.data.findings[d],p=f.list.find(g=>g.id===d),_=ya()[d],m=`<h4>${p.name}</h4><span class="iso">${p.iso}</span><dl><dt>Lokasi</dt><dd>${h.loc}</dd><dt>Hasil ukur</dt><dd><b>${h.meas}</b></dd></dl>`;if(_){let g=Qi(hs,h.defect,h.p);m+=`<div class="callout ${_.correct?"ok":"red"}" style="margin:12px 0 0"><span class="ico">${_.correct?"\u2705":"\u274C"}</span><p><b class="tag">${g.ok===null?"Cek rules BKI":g.ok?"Seharusnya ACCEPT":"Seharusnya REJECT"}</b>${g.limit}<br><span class="muted">${g.ref}</span>${g.note?`<br><span class="muted">${g.note}</span>`:""}</p></div>`}m+='<div class="dec-btns"><button type="button" class="btn small ok-btn" data-v="1">\u2713 Accept</button><button type="button" class="btn small bad-btn" data-v="0">\u2717 Reject</button></div>',s.innerHTML=m,bi(".dec-btns button",s).forEach(g=>g.onclick=()=>{let x=Qi(hs,h.defect,h.p),b=g.dataset.v==="1";ya()[d]={choice:b,correct:x.ok===null?null:b===x.ok},ya()[d].correct&&yt(`lab3d-${_a}-${hs}-${d}`,5,""),c(d),l()})}function u(d){if(_a=d,a=null,bi("[data-spec3]").forEach(h=>h.setAttribute("aria-pressed",h.dataset.spec3===d)),Object.values(Jd).forEach(h=>{He(h.stage).hidden=h!==Jd[d]}),!r[d]){let h=Jd[d],p=jd(He(h.stage),{onSelect(_){p.markFound(_.id),c(_.id),l()}},{specimen:d});r[d]=p}let f=He('[data-lab3="markers"]');f&&f.setAttribute("aria-pressed","false"),i&&(i.textContent=`${xa().data.info}. ${xa().data.ctx}`),s.innerHTML='<p class="muted" style="margin:0">Klik cacat untuk melihat lokasi &amp; hasil ukurnya.</p>',l()}e.addEventListener("click",d=>{let f=d.target.closest(".defect-btn");f&&o().select(f.dataset.id,!1)}),n.addEventListener("change",()=>{hs=n.value,Object.values(qx).forEach(d=>Object.keys(d).forEach(f=>delete d[f])),hs==="bki"&&Kn("BKI: angka batas diisi instruktur dari rules edisi yang berlaku."),a&&c(a),l()}),bi("[data-lab3]").forEach(d=>d.addEventListener("click",()=>{if(d.dataset.lab3==="reset")return o().reset();let f=d.getAttribute("aria-pressed")!=="true";d.setAttribute("aria-pressed",f),d.dataset.lab3==="markers"&&o().showAll(f)})),bi("[data-spec3]").forEach(d=>d.addEventListener("click",()=>{u(d.dataset.spec3),yt(`spec3-${d.dataset.spec3}`,5,"")})),u("fw07")}function vi(s,e,t,n){let i=Qi(e,t,n);return{q:`<span class="sw-code">${ar[e].name}</span>${s}`,a:i.ok,why:`${i.limit}. ${i.note||""} <span class="muted">(${i.ref})</span>`}}var eC=[vi("Plat 16 mm. Undercut 0,8 mm sepanjang 100 mm.","aws-s","undercut",{t:16,h:.8,acc:100}),vi("Plat 16 mm. Undercut 1,5 mm, akumulasi 40 mm dalam 300 mm.","aws-s","undercut",{t:16,h:1.5,acc:40}),vi("Plat 16 mm. Undercut 1,5 mm, akumulasi 80 mm dalam 300 mm.","aws-s","undercut",{t:16,h:1.5,acc:80}),vi("Anggota utama, las tegak lurus tegangan tarik. Undercut 0,5 mm.","aws-c","undercut",{t:16,h:.5,transverse:!0}),vi("Retak 2 mm di crater (ujung las).","aws-s","crack",{}),vi("Fillet lebar muka 12 mm, convexity 2,5 mm.","aws-s","convexity",{b:12,h:2.5}),vi("Fillet nominal 8 mm, terukur 6 mm sepanjang 5% panjang las.","aws-s","undersize",{L:8,actual:6,pctLen:5}),vi("Groove butt, reinforcement 4 mm.","aws-s","reinforcement",{h:4}),vi("Plat 10 mm. Undercut 0,8 mm.","iso-C","undercut",{t:10,h:.8}),vi("Plat 10 mm. Undercut 0,8 mm.","iso-D","undercut",{t:10,h:.8}),vi("Fillet a = 5 mm. Satu pori permukaan \xD8 1,2 mm.","iso-D","porosity",{a:5,d:1.2}),vi("Fillet lebar muka 10 mm. Overlap 0,5 mm.","iso-C","overlap",{b:10,h:.5}),vi("Butt plat 10 mm. Misalignment (hi-lo) 1,5 mm.","aws-s","misalignment",{t:10,h:1.5}),vi("Butt plat 12 mm. Muka las 0,8 mm di bawah permukaan plat (cacat pendek).","iso-C","underfill",{t:12,h:.8,short:!0})];function tC(s){if(!s)return;let e=He("tbody",s),t=He(".rep-fb",s),n=He('[name="code"]',s),i=(o,l)=>{let c=He(`[name="${o}"]`,s);c&&(c.value=l)};function r(){let o=xa(),l=ya();n.value=ar[hs].name,i("joint",o.joint),i("wps",o.wps),i("welder",o.welder);let c=He(".rep-joint",s);c&&(c.textContent=o.label),e.innerHTML=o.list.map((u,d)=>{let f=o.data.findings[u.id],h=l[u.id],p=Qi(hs,f.defect,f.p);return`<tr><td>${d+1}</td><td>${u.name}</td><td>${f.loc}</td><td>${f.meas}</td><td>${p.limit}</td><td class="${h?h.choice?"ok":"bad":""}">${h?h.choice?"ACCEPT":"REJECT":'<span class="muted">belum</span>'}</td></tr>`}).join("")}$x.push(r);let a=new Date;He('[name="tgl"]',s).value=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,"0")}-${String(a.getDate()).padStart(2,"0")}`,r(),He("[data-rep-check]",s).onclick=()=>{let o=ya(),l=xa(),c=[];["no","tgl","insp","alat"].forEach(p=>{He(`[name="${p}"]`,s).value.trim()||c.push(`Kolom "${He(`[name="${p}"]`,s).dataset.label}" masih kosong.`)});let u=Object.keys(o).length;u<7&&c.push(`Baru ${u}/7 temuan ${l.label} yang diputuskan di Lab 3D. Selesaikan dulu.`);let d=Object.values(o).filter(p=>p.correct===!1).length;d&&c.push(`${d} keputusan temuan tidak sesuai kriteria ${ar[hs].short}. Cek lagi di Lab 3D.`);let f=He('[name="hasil"]',s).value,h=Object.values(o).some(p=>p.choice===!1);f?f==="ACCEPT"&&h&&c.push("Ada temuan REJECT, jadi hasil akhir sambungan tidak bisa ACCEPT."):c.push("Hasil akhir sambungan belum dipilih."),He('[name="tl"]',s).value.trim().length<15&&c.push("Tulis tindak lanjut yang jelas (mis. NCR/repair, metode, inspeksi ulang)."),t.innerHTML=c.length?`<div class="callout red"><span class="ico">\u{1F4DD}</span><p><b class="tag">Perlu dilengkapi</b>${c.map(p=>`\u2022 ${p}`).join("<br>")}</p></div>`:'<div class="callout ok"><span class="ico">\u{1F5C2}\uFE0F</span><p><b class="tag">Laporan rapi!</b>Lengkap, konsisten, dan sesuai kriteria. Siap ditandatangani.</p></div>',c.length||(yt(`report-${_a}`,40,`laporan inspeksi ${l.label}`),en("reporter"))},He("[data-rep-print]",s).onclick=()=>{try{window.print()}catch{Kn("Cetak tidak tersedia di tampilan ini.")}},He("[data-rep-copy]",s).onclick=async()=>{let o=d=>He(`[name="${d}"]`,s).value,l=xa(),c=ya(),u=[`LAPORAN INSPEKSI VISUAL ${o("no")}`,`Tanggal: ${o("tgl")} \xB7 Joint: ${l.joint} \xB7 Acuan: ${o("code")}`,`Inspektur: ${o("insp")} \xB7 Alat: ${o("alat")}`,"",...l.list.map((d,f)=>`${f+1}. ${d.name} | ${l.data.findings[d.id].loc} | ${l.data.findings[d.id].meas} | ${c[d.id]?c[d.id].choice?"ACCEPT":"REJECT":"-"}`),"",`HASIL: ${o("hasil")||"-"}`,`Tindak lanjut: ${o("tl")}`];try{await navigator.clipboard.writeText(u.join(`
`)),Kn("Ringkasan laporan disalin \u{1F4CB}")}catch{Kn("Gagal menyalin. Pilih teksnya manual ya.")}}}var nC=[{q:"Urutan alur kerja inspeksi yang benar adalah\u2026",o:["Decide \u2192 Measure \u2192 Report","Detect \u2192 Identify \u2192 Measure \u2192 Compare \u2192 Decide \u2192 Report","Measure \u2192 Detect \u2192 Decide","Report \u2192 Decide \u2192 Measure"],a:1,why:"Temukan, kenali, ukur, bandingkan dengan code, putuskan, lalu laporkan."},{q:"AWS D1.1: retak 0,5 mm di permukaan las. Keputusanmu\u2026",o:["Accept, terlalu kecil","Reject, crack tidak diterima berapa pun ukurannya","Accept jika beban statis","Tunggu 48 jam"],a:1,why:"Crack = reject di AWS D1.1 dan ISO 5817 semua level."},{q:"AWS D1.1 statis, plat 12 mm: undercut 1,2 mm dengan akumulasi 30 mm per 300 mm. Hasilnya\u2026",o:["Reject, karena > 1 mm","Accept, masuk pengecualian (\u2264 2 mm, akumulasi \u2264 50 mm per 300 mm)","Reject, karena plat < 25 mm","Tidak diatur"],a:1,why:"Baca kalimat pengecualiannya sampai habis!"},{q:"ISO 5817, plat t = 8 mm, level C. Batas undercut adalah\u2026",o:["0,8 mm","0,5 mm","0,4 mm","1,6 mm"],a:1,why:"0,1\xB7t = 0,8 mm, tapi maksimum 0,5 mm. Jadi 0,5 mm."},{q:"AWS D1.1: fillet dengan lebar muka 10 mm. Convexity maksimum\u2026",o:["2 mm","3 mm","5 mm","1 mm"],a:1,why:"8 mm < W < 25 mm \u2192 3 mm."},{q:"Alat paling tepat untuk mengukur kedalaman undercut adalah\u2026",o:["Meteran gulung","Bridge cam / undercut gauge","Tang ampere","Thermocrayon"],a:1,why:"Bridge cam gauge punya jarum pengukur kedalaman."},{q:"Siapa yang menentukan level ISO 5817 (B/C/D) yang berlaku?",o:["ISO 5817 sendiri","Inspektur bebas memilih","Desainer / standar aplikasi / spesifikasi proyek","Welder"],a:2,why:"ISO 5817 menyediakan level; pemilihannya oleh dokumen proyek."},{q:"Sambungan FW-07: semua cacat masuk batas KECUALI satu crack. Hasil sambungan\u2026",o:["ACCEPT, mayoritas OK","REJECT, crack wajib diperbaiki lalu diinspeksi ulang","ACCEPT bersyarat tanpa repair","Tergantung mood"],a:1,why:"Satu temuan reject sudah cukup membuat sambungan reject."},{q:"Undercut 0,8 mm di plat 10 mm: AWS statis ACCEPT, ISO level C REJECT. Kenapa beda?",o:["Salah satu code keliru","Tiap code/level punya batas berbeda sesuai tujuan & tingkat risiko","Alat ukurnya beda","ISO lebih tua"],a:1,why:"Makanya inspektur wajib tahu code & level apa yang berlaku."},{q:"Setelah cacat direpair, langkah inspektur berikutnya\u2026",o:["Langsung tanda tangan","Inspeksi ulang dengan metode yang sama (atau lebih) dan catat hasilnya","Abaikan","Minta welder tanda tangan"],a:1,why:"Repair harus diverifikasi dan terdokumentasi."}];function ag(){$A(He("#poll")),YA(He("#sim-uc")),jA(He("#sim-fg")),KA(He("#aws-chk")),ZA(He("#iso-calc")),JA(He("#nasib")),QA(),Kd(He("#swipe-ar"),eC,{yes:"ACCEPT \u2713",no:"REJECT \u2717",yesTxt:"ACCEPT.",noTxt:"REJECT.",key:"ar",badge:"ar",pass:11,hint:"\u2190 geser: reject \xB7 geser: accept \u2192"}),tC(He("#report")),Uo(He("#quiz3"),nC,{key:"quiz3-pass",badge:"ready",title:"Acceptance Ready",mission:"Misi 3 selesai \xB7 siap asesmen acceptance criteria"})}var En=s=>document.querySelector(s),iC=()=>{try{ag()}catch(s){console.warn(s)}};function sC(){try{let s=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(s.getContext("webgl2")||s.getContext("webgl")))}catch{return!1}}function rC(){if(!En("#lab-stage"))return;let e=En("#defect-list"),t=En("#defect-info"),n=En("#found-count"),i={fw07:{list:zc,stage:"#lab-stage",label:"FW-07",badge:"elang"},bw02:{list:Hc,stage:"#lab-stage-bw",label:"BW-02",badge:"elang2"}},r={fw07:new Set,bw02:new Set},a={},o="fw07";function l(){let d=i[o];e.innerHTML=d.list.map((f,h)=>`
      <button type="button" class="defect-btn ${r[o].has(f.id)?"found":""}" data-id="${f.id}">
        <span class="num">${h+1}</span>
        <span><b>${f.name}</b><br><small>${f.iso}</small></span>
        <span class="lock" aria-hidden="true">${r[o].has(f.id)?"\u2705":"\u{1F50D}"}</span>
      </button>`).join(""),n.textContent=`${d.label} ${r[o].size}/${d.list.length}`}function c(d,f){var _;let h=i[o],p=a[o];e.querySelectorAll(".defect-btn").forEach(m=>m.classList.toggle("active",m.dataset.id===d.id)),r[o].has(d.id)||(r[o].add(d.id),p.markFound(d.id),f?yt(`lab-${o}-${d.id}`,15,`ketemu: ${d.name}`):Kn("Dibuka dari daftar. Coba klik langsung di model buat dapat XP \u{1F609}"),r[o].size===h.list.length&&en(h.badge),l(),(_=e.querySelector(`[data-id="${d.id}"]`))==null||_.classList.add("active")),t.innerHTML=`<h4>${d.name}</h4><span class="iso">${d.iso} \xB7 EN: ${d.en}</span>
      <dl><dt>Apa itu?</dt><dd>${d.what}</dd><dt>Penyebab umum</dt><dd>${d.cause}</dd>
      <dt>Cara inspektur mengecek</dt><dd>${d.check}</dd><dt>Kenapa penting?</dt><dd>${d.why}</dd></dl>`}function u(d){o=d,Object.values(i).forEach(f=>{let h=En(f.stage);h&&(h.hidden=f!==i[d])}),document.querySelectorAll("[data-spec1]").forEach(f=>f.setAttribute("aria-pressed",f.dataset.spec1===d)),document.querySelectorAll("[data-lab]").forEach(f=>{f.dataset.lab!=="reset"&&f.setAttribute("aria-pressed","false")}),a[d]||(a[d]=jd(En(i[d].stage),{onSelect:c},{specimen:d})),t.innerHTML='<p class="muted" style="margin:0">Klik cacat di model atau di daftar untuk lihat penjelasannya.</p>',l()}e.addEventListener("click",d=>{let f=d.target.closest(".defect-btn");f&&a[o].select(f.dataset.id,!1)}),document.querySelectorAll("[data-lab]").forEach(d=>d.addEventListener("click",()=>{let f=a[o],h=d.getAttribute("aria-pressed")!=="true",p=d.dataset.lab;if(p==="reset"){f.reset();return}d.setAttribute("aria-pressed",h),p==="anatomy"&&f.showAnatomy(h),p==="markers"&&f.showAll(h),p==="rotate"&&f.autoRotate(h)})),document.querySelectorAll("[data-spec1]").forEach(d=>d.addEventListener("click",()=>u(d.dataset.spec1))),u("fw07")}function Yx(){document.documentElement.classList.remove("no-js"),ug(),r_(),o_(),l_();let s=sC(),e=En("#hero-3d");e&&s&&kx(e,{offset:!0}),s?rC():document.querySelectorAll(".needs-webgl").forEach(i=>{i.innerHTML='<p class="muted" style="padding:20px">Perangkat ini tidak mendukung WebGL, jadi model 3D tidak bisa ditampilkan.</p>'}),Ix(En("#story")),Kd(En("#swipe")),Nx(En("#org")),Ox(En("#sorter")),Ux(En("#heat")),Fx(En("#itp")),Bx(En("#spot")),tg(En("#match")),zx(En("#chat")),Uo(En("#quiz")),Gx();let t=document.body.dataset.page;t==="misi-2"&&(Wx(),tg(En("#konflik"),{key:"tq",badge:"tq"})),t==="misi-3"&&s?ag():t==="misi-3"&&iC();let n=document.querySelectorAll(".phase-tab");n.forEach(i=>i.addEventListener("click",()=>{n.forEach(r=>r.setAttribute("aria-selected",r===i)),document.querySelectorAll(".phase-panel").forEach(r=>r.classList.toggle("active",r.id===i.getAttribute("aria-controls"))),yt(`tab-${i.dataset.phase}`,5,"")})),document.querySelectorAll(".flip").forEach(i=>{i.tabIndex=0;let r=()=>{i.classList.toggle("flipped"),yt(`flip-${i.dataset.k}`,3,"")};i.addEventListener("click",r),i.addEventListener("keydown",a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),r())})}),a_(),c_()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Yx):Yx();})();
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
