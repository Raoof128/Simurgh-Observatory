(()=>{var Di=(i,e,t,n=0,s=-.17,r=1)=>({name:i,x:e,z:t,yaw:n,pitch:s,lab:t<-3.7,fx:e-Math.sin(n),fz:t-Math.cos(n)*r}),hn={gate:Di("Gate overlook",-4,-4.22),rail:Di("Window rail",0,-6.1,0,.06),archive:Di("Receiver archive",4,-4.22),recorder:Di("Flight recorder",-5.75,-1,Math.PI/2),main:Di("Main console",0,1.45,0,-.09,1.5),orrery:Di("Orrery",5.75,-1,-Math.PI/2),fuel:Di("Fuel pumps",-6,5,Math.PI),plane:Di("Aircraft",0,5.4,Math.PI,.08),rover:Di("Service rover",4.6,4.85,Math.PI)};function Ju(i,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(i){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let n=["rail","orrery","plane","fuel"].find(s=>!t.has(s));return[n||null,"Shift complete",n?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",n||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function co(i,e){return!e||hn[i].lab===(e==="rail")}var $u="You\u2019re the engineer on call. Control cancelled report A. The next shift is still waiting for B. Meet Vega at the main console.",ss={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},Zl={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var Um=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],Fm=`
  <svg viewBox="-20 -9 40 24" aria-hidden="true" fill="none"
       stroke-linejoin="round" stroke-linecap="round" stroke-width=".055">
    <defs>
      <pattern id="deck-grid" patternUnits="userSpaceOnUse" width="1" height="1">
        <path d="M0 1V0H1" stroke="#4085a5" stroke-opacity=".24"/>
      </pattern>
      <pattern id="deck-hatch" patternUnits="userSpaceOnUse" width=".45" height=".45">
        <path d="M0 .45 .45 0" stroke="#f27455" stroke-width=".19"/>
      </pattern>
      <g id="deck-side">
        <path d="M0-7.72H6.95L8.36-6.31V3.6L8.1 4.1V13L7 14.1H0" stroke="#94744b"/>
        <path d="M0-7.35H7L8-6.35V3.6L7.75 4.2V12.9L6.9 13.75H0" stroke="#e6b66d" stroke-width=".1"/>
        <path d="M8-5.7H7.7V-3.7H8M7.75 4.85H7.5V12.6L6.6 13.5H3" stroke="#4086ab"/>
        <path d="M.85-7.34H6.92" stroke="#88ecff" stroke-width=".15"/>
        <path d="M1.2-7.1H6.8L7.75-6.15M1.2-6.96H6.68" stroke="#5b99ae"/>
        <path d="M3.1-5.56H4.9V-5H3.1ZM4.5 3.6H8V4.2H4.5Z" fill="#30516a" stroke="#a5c5ce"/>
        <path d="M4.8 3.91H7.65M5.8 3.6V4.2M6.7 3.6V4.2" stroke="#9a815e"/>
        <path d="M7.6-2.5H7L6.8-2.3V.3L7 .5H7.6Z" stroke="#ad9264" fill="#183242"/>
        <path d="M7.1-2.23H7.35V.23H7.1ZM7-1.96H7.55M7-.05H7.55" stroke="#75a6b9"/>
        <path d="M1.65-1.6H4.95L5.65-.9V1.2L4.92 1.93H3L2.45 2.48V4.6L1.7 5.35V8.55
          M4.95-1.6V-3.6L5.7-4.35V-6M2.1 10H6V12.72H3.7" stroke="#578499" opacity=".55"/>
        <path d="M-0 8.65C1.9 8.34 4.97 10.13 5 11.17Q4.98 12.15 .45 12.21Z"
              stroke="#c5b593" fill="#1c425d"/>
        <path d="M1 9C2.5 9.65 4.62 10.14 4.75 11.25Q4 11.9 1 11.95
          M1 10.98Q3.6 11.7 4.51 11.25M2.8 9.78V11.98M1.58 9.45V12" stroke="#8eb3c2"/>
        <path d="M1.5 12H2.76M4.74 11.1H4.94" stroke="#ffd288" stroke-width=".11"/>
      </g>
    </defs>

    <path d="M-7-7.35H7L8-6.35V3.6L7.75 4.2V12.9L6.9 13.75H-6.9L-7.75 12.9V4.2L-8 3.6V-6.35Z"
          fill="#0c2436"/>
    <path d="M-8-3.7V-6.35L-7-7.35H7L8-6.35V-3.7Z" fill="#15384b"/>
    <path d="M-7.75 4.2H7.75V12.9L6.9 13.75H-6.9L-7.75 12.9Z" fill="#091c2b"/>
    <path d="M-8.4-7.75H8.4V14.1H-8.4Z" fill="url(#deck-grid)"/>
    <path d="M-8-3.7H8M-4.5 3.9H4.5" stroke="#8399a3" stroke-dasharray=".28 .23"/>
    <use href="#deck-side"/>
    <use href="#deck-side" transform="scale(-1 1)"/>

    <g transform="translate(0 -1.6)" stroke="#deb16c">
      <circle r="1.6" fill="#173953" stroke-width=".1"/>
      <circle r="1.83" stroke-dasharray=".045 .115" stroke-width=".13"/>
      <circle r="1.32" stroke="#6ebaeb"/>
      <path d="M0-1.18 .19-.48 .8-.8 .48-.19 1.18 0 .48.19 .8.8 .19.48 0 1.18
        -.19.48-.8.8-.48.19-1.18 0-.48-.19-.8-.8-.19-.48Z" fill="#a77e44"/>
      <circle r=".23" fill="#ffdf93"/>
      <path d="M-.9 1.04H.9V1.6H-.9Z" fill="#102533"/>
    </g>
    <g stroke="#99b9c8" fill="#172f43">
      <rect x="-6.8" y="5.9" width="1.6" height="1.4" rx=".08"/>
      <path d="M-6.57 6.12H-5.43V6.98H-6.57ZM-6.4 7.3V7.57H-5.6V7.3"/>
      <rect x="3.8" y="5.85" width="1.6" height="1.3" rx=".31"/>
      <path d="M4.05 6.35H5.15V6.95H4.05ZM3.81 6.14V6.9M5.39 6.14V6.9" stroke-width=".13"/>
    </g>
    <path d="M0 6.61Q1.4 7.72 1.18 11.14Q1.12 12.33 0 13.26Q-1.12 12.33-1.18 11.14
      Q-1.4 7.72 0 6.61Z" fill="#203b52" stroke="#e4ca98" stroke-width=".08"/>
    <path d="M0 7Q1.05 7.84 .85 9Q0 9.67-.85 9Q-1.05 7.84 0 7Z" stroke="#9ccad7" fill="#0b1828"/>
    <path d="M-.62 9.4Q-.28 11.28 0 12.99Q.28 11.28 .62 9.4M-.73 8.09Q0 7.65 .73 8.09"
          stroke="#d6a85f"/>
    <path d="M-.9 9.71V10.87M.9 9.71V10.87" stroke="#acf5ff" stroke-dasharray=".28 .14" stroke-width=".13"/>
    <g class="chart-scale" stroke="#ab8c5c">
      <path d="M13 12V12.35H18V12M14 12.15V12.35M15 12.15V12.35M16 12.15V12.35M17 12.15V12.35"/>
      <text x="15.5" y="11.65" fill="#beae8b" stroke="none" text-anchor="middle" font-size=".55" letter-spacing=".12">5 M</text>
    </g>
  </svg>`;function As(i,e,t){let n=document.createElementNS(i.namespaceURI,e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return i.append(n),n}function Nm(i,e,t,n,s){return e?"Sealed":i===t?i===n?"Objective \xB7 Here":"Objective":i===n?"You are here":s.has(i)?i==="plane"?"Fly \xB7 Log read":"Log read":i==="plane"?"Fly + log":ss[i]?"Flight log":hn[i].lab?"Lab":i==="rover"?"Hangar":"Gallery"}function Ku(i,{player:e,yaw:t,target:n,near:s,found:r,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=Fm;let h=l.querySelector("svg");o&&As(h,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let u=document.createElement("div");u.className="chart-index",Um.forEach(([v,m,p],x)=>{let{name:M,fx:_,fz:S}=hn[v],w=document.createElement("button");w.type="button",w.dataset.jump=v,w.disabled=!co(v,o);let I=w.disabled?"sealed":v===n?"target":v===s?"here":"";w.className=(m<0?"port ":"starboard ")+I,w.style.top=(p+9)/24*100+"%";let L=document.createElement("span");L.textContent=String(x+1).padStart(2,"0"),L.setAttribute("aria-hidden","true");let R=document.createElement("small");R.textContent=Nm(v,w.disabled,n,s,r),w.append(L,M,R),w.addEventListener("click",()=>a(v)),u.append(w);let y=As(h,"g",{class:"chart-pin "+I}),b=m*Math.max(2,8.85-Math.abs(p-S));As(y,"path",{class:"chart-leader",d:`M${_} ${S}H${b}L${m*8.85} ${p}H${m*10.4}`}),As(y,"circle",{cx:_,cy:S,r:.65}),As(y,"text",{x:_,y:S+.24,"text-anchor":"middle"}).textContent=x+1,w.disabled||(As(y,"circle",{cx:_,cy:S,r:1.18,fill:"transparent",stroke:"none"}),y.addEventListener("click",()=>w.click()),w.onfocus=w.onpointerenter=()=>y.classList.add("lit"),w.onblur=w.onpointerleave=()=>y.classList.remove("lit"))}),As(h,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let f=document.createElement("div");f.className="chart-key";let d=document.createElement("span");d.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),f.append(d,g),c.append(l,u,f),i.replaceChildren(c)}function ju(i,e,t,n){let s=(r,o,a)=>[r+"   /   "+hn[t].name,o,a];if(e==="recorder")return s("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return s("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return s("06","Open the return crossing","Answer Vesper at the window intercom.");switch(i.scene){case"gate":return s("04","Predict the delivery","Which gate will make room for report B?");case"trace":return s("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return s("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return s("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?s("Log "+(n.size+1).toString().padStart(2,"0"),"Read the flight logs",n.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return s("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return s("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return s("01","Check the timing","Try cancelling A before and after release.")}}function Jl(i,e,t){return i?i==="main"&&i===e?"Use console":i==="rail"&&t==="rail"?"Answer intercom":i==="rover"&&t===i?"Wire the rover":i==="recorder"&&t===i?"Check recorder":hn[i].name:""}var Af=0,Dh=1,Rf=2;var Xo=1,Cf=2,Ti=3,Hi=0,sn=1,en=2,Xi=0,Ds=1,qo=2,Uh=3,Fh=4,If=5,ds=100,Pf=101,Lf=102,Df=103,Uf=104,Ff=200,Nf=201,Bf=202,Of=203,qa=204,Ya=205,kf=206,Hf=207,zf=208,Vf=209,Gf=210,Wf=211,Xf=212,qf=213,Yf=214,_c=0,Mc=1,bc=2,Us=3,Ec=4,Sc=5,wc=6,Tc=7,Ac=0,Zf=1,Jf=2,qi=0,$f=1,Kf=2,jf=3,Qf=4,ed=5,Rc=6,td=7;var Nh=300,Ws=301,Xs=302,Cc=303,Ic=304,Yo=306,Lt=1e3,fs=1001,Za=1002,Un=1003,nd=1004;var Zo=1005;var bt=1006,Pc=1007;var Dt=1008;var pi=1009,Bh=1010,Oh=1011,Nr=1012,Lc=1013,gs=1014,mi=1015,Ai=1016,Dc=1017,Uc=1018,Br=1020,kh=35902,Hh=35899,zh=1021,Vh=1022,ei=1023,wr=1026,Or=1027,Fc=1028,Nc=1029,Gh=1030,Bc=1031;var Oc=1033,Jo=33776,$o=33777,Ko=33778,jo=33779,kc=35840,Hc=35841,zc=35842,Vc=35843,Gc=36196,Wc=37492,Xc=37496,qc=37808,Yc=37809,Zc=37810,Jc=37811,$c=37812,Kc=37813,jc=37814,Qc=37815,el=37816,tl=37817,nl=37818,il=37819,sl=37820,rl=37821,ol=36492,al=36494,cl=36495,ll=36283,hl=36284,ul=36285,fl=36286;var bo=2300,Ja=2301,Xa=2302,bh=2400,Eh=2401,Sh=2402;var id=3200,sd=3201;var dl=0,rd=1,Yi="",Mt="srgb",Fs="srgb-linear",Eo="linear",pt="srgb";var Ls=7680;var wh=519,od=512,ad=513,cd=514,Wh=515,ld=516,hd=517,ud=518,fd=519,Th=35044,Qo=35048;var Xh="300 es",fi=2e3,So=2001;var zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qu=1234567,vo=Math.PI/180,Tr=180/Math.PI;function qs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function qh(i,e){return(i%e+e)%e}function Bm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Om(i,e,t){return i!==e?(t-i)/(e-i):0}function yo(i,e,t){return(1-t)*i+t*e}function km(i,e,t,n){return yo(i,e,1-Math.exp(-t*n))}function Hm(i,e=1){return e-Math.abs(qh(i,e*2)-e)}function zm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Vm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Gm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Wm(i,e){return i+Math.random()*(e-i)}function Xm(i){return i*(.5-Math.random())}function qm(i){i!==void 0&&(Qu=i);let e=Qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ym(i){return i*vo}function Zm(i){return i*Tr}function Jm(i){return(i&i-1)===0&&i!==0}function $m(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Km(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Er(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var nt={DEG2RAD:vo,RAD2DEG:Tr,generateUUID:qs,clamp:ot,euclideanModulo:qh,mapLinear:Bm,inverseLerp:Om,lerp:yo,damp:km,pingpong:Hm,smoothstep:zm,smootherstep:Vm,randInt:Gm,randFloat:Wm,randFloatSpread:Xm,seededRandom:qm,degToRad:Ym,radToDeg:Zm,isPowerOfTwo:Jm,ceilPowerOfTwo:$m,floorPowerOfTwo:Km,setQuaternionFromProperEuler:jm,normalize:bn,denormalize:Er},pe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*v,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let S=Math.sqrt(M),w=Math.atan2(S,p*x);m=Math.sin(m*w)/S,a=Math.sin(a*w)/S}let _=a*x;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+v*_,m===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ef.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ef.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $l.copy(this).projectOnVector(e),this.sub($l)}reflect(e){return this.sub($l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new z,ef=new Vt,it=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],M=s[4],_=s[7],S=s[2],w=s[5],I=s[8];return r[0]=o*v+a*x+c*S,r[3]=o*m+a*M+c*w,r[6]=o*p+a*_+c*I,r[1]=l*v+h*x+u*S,r[4]=l*m+h*M+u*w,r[7]=l*p+h*_+u*I,r[2]=f*v+d*x+g*S,r[5]=f*m+d*M+g*w,r[8]=f*p+d*_+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Kl.makeScale(e,t)),this}rotate(e){return this.premultiply(Kl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new it;function Yh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dd(){let i=wo("canvas");return i.style.display="block",i}var tf={};function Ar(i){i in tf||(tf[i]=!0,console.warn(i))}function pd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var nf=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qm(){let i={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fs]:{primaries:e,whitePoint:n,transfer:Eo,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),i}var ut=Qm();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hr,$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hr===void 0&&(hr=wo("canvas")),hr.width=e.width,hr.height=e.height;let s=hr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},e0=0,Rr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jl(s[o].image)):r.push(jl(s[o]))}else r=jl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var t0=0,Ql=new z,En=class i extends zi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fs,s=fs,r=bt,o=Dt,a=ei,c=pi,l=i.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=qs(),this.name="",this.source=new Rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lt:e.x=e.x-Math.floor(e.x);break;case fs:e.x=e.x<0?0:1;break;case Za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lt:e.y=e.y-Math.floor(e.y);break;case fs:e.y=e.y<0?0:1;break;case Za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Nh;En.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,_=(d+1)/2,S=(p+1)/2,w=(h+f)/4,I=(u+v)/4,L=(g+m)/4;return M>_&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=I/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=L/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=I/r,s=L/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new En(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},To=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(e.matrixWorld),this.union(Ea)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lo),Sa.subVectors(this.max,lo),ur.subVectors(e.a,lo),fr.subVectors(e.b,lo),dr.subVectors(e.c,lo),rs.subVectors(fr,ur),os.subVectors(dr,fr),Rs.subVectors(ur,dr);let t=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Rs.z,Rs.y,rs.z,0,-rs.x,os.z,0,-os.x,Rs.z,0,-Rs.x,-rs.y,rs.x,0,-os.y,os.x,0,-Rs.y,Rs.x,0];return!eh(t,ur,fr,dr,Sa)||(t=[1,0,0,0,1,0,0,0,1],!eh(t,ur,fr,dr,Sa))?!1:(wa.crossVectors(rs,os),t=[wa.x,wa.y,wa.z],eh(t,ur,fr,dr,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new z,new z,new z,new z,new z,new z,new z,new z],li=new z,Ea=new bi,ur=new z,fr=new z,dr=new z,rs=new z,os=new z,Rs=new z,lo=new z,Sa=new z,wa=new z,Cs=new z;function eh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Cs.fromArray(i,r);let a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),c=e.dot(Cs),l=t.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var n0=new bi,ho=new z,th=new z,Ei=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):n0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ho,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(th)),this.expandByPoint(ho.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fi=new z,nh=new z,Ta=new z,as=new z,ih=new z,Aa=new z,sh=new z,Qa=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nh.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),as.copy(this.origin).sub(nh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ta),a=as.dot(this.direction),c=-as.dot(Ta),l=as.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nh).addScaledVector(Ta,f),d}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,s,r){ih.subVectors(t,e),Aa.subVectors(n,e),sh.crossVectors(ih,Aa);let o=this.direction.dot(sh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;as.subVectors(this.origin,e);let c=a*this.direction.dot(Aa.crossVectors(as,Aa));if(c<0)return null;let l=a*this.direction.dot(ih.cross(as));if(l<0||c+l>o)return null;let h=-a*as.dot(sh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,v,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),o=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(i0,e,s0)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),cs.crossVectors(n,Vn),cs.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),cs.crossVectors(n,Vn)),cs.normalize(),Ra.crossVectors(Vn,cs),s[0]=cs.x,s[4]=Ra.x,s[8]=Vn.x,s[1]=cs.y,s[5]=Ra.y,s[9]=Vn.y,s[2]=cs.z,s[6]=Ra.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],M=n[7],_=n[11],S=n[15],w=s[0],I=s[4],L=s[8],R=s[12],y=s[1],b=s[5],E=s[9],T=s[13],P=s[2],O=s[6],N=s[10],D=s[14],A=s[3],F=s[7],C=s[11],B=s[15];return r[0]=o*w+a*y+c*P+l*A,r[4]=o*I+a*b+c*O+l*F,r[8]=o*L+a*E+c*N+l*C,r[12]=o*R+a*T+c*D+l*B,r[1]=h*w+u*y+f*P+d*A,r[5]=h*I+u*b+f*O+d*F,r[9]=h*L+u*E+f*N+d*C,r[13]=h*R+u*T+f*D+d*B,r[2]=g*w+v*y+m*P+p*A,r[6]=g*I+v*b+m*O+p*F,r[10]=g*L+v*E+m*N+p*C,r[14]=g*R+v*T+m*D+p*B,r[3]=x*w+M*y+_*P+S*A,r[7]=x*I+M*b+_*O+S*F,r[11]=x*L+M*E+_*N+S*C,r[15]=x*R+M*T+_*D+S*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+v*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=u*m*l-v*f*l+v*c*d-a*m*d-u*c*p+a*f*p,M=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*v*l-g*u*l+g*a*d-o*v*d-h*a*p+o*u*p,S=g*u*c-h*v*c-g*a*f+o*v*f+h*a*m-o*u*m,w=t*x+n*M+s*_+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/w;return e[0]=x*I,e[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*I,e[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*I,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*I,e[4]=M*I,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*I,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*I,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*I,e[8]=_*I,e[9]=(g*u*r-h*v*r-g*n*d+t*v*d+h*n*p-t*u*p)*I,e[10]=(o*v*r-g*a*r+g*n*l-t*v*l-o*n*p+t*a*p)*I,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*I,e[12]=S*I,e[13]=(h*v*s-g*u*s+g*n*f-t*v*f-h*n*m+t*u*m)*I,e[14]=(g*a*s-o*v*s-g*n*c+t*v*c+o*n*m-t*a*m)*I,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,v=o*h,m=o*u,p=a*u,x=c*l,M=c*h,_=c*u,S=n.x,w=n.y,I=n.z;return s[0]=(1-(v+p))*S,s[1]=(d+_)*S,s[2]=(g-M)*S,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+p))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(g+M)*I,s[9]=(m-x)*I,s[10]=(1-(f+v))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),a=pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],hi.copy(this);let l=1/r,h=1/o,u=1/a;return hi.elements[0]*=l,hi.elements[1]*=l,hi.elements[2]*=l,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,t.setFromRotationMatrix(hi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=fi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===fi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===So)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=fi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===fi)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===So)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new z,hi=new We,i0=new z(0,0,0),s0=new z(1,1,1),cs=new z,Ra=new z,Vn=new z,rf=new We,of=new Vt,dn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return of.setFromEuler(this),this.setFromQuaternion(of,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},r0=0,af=new z,mr=new Vt,Ni=new We,Ca=new z,uo=new z,o0=new z,a0=new Vt,cf=new z(1,0,0),lf=new z(0,1,0),hf=new z(0,0,1),uf={type:"added"},c0={type:"removed"},gr={type:"childadded",child:null},rh={type:"childremoved",child:null},Qt=class i extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new dn,n=new Vt,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new it}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(cf,e)}rotateY(e){return this.rotateOnAxis(lf,e)}rotateZ(e){return this.rotateOnAxis(hf,e)}translateOnAxis(e,t){return af.copy(e).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cf,e)}translateY(e){return this.translateOnAxis(lf,e)}translateZ(e){return this.translateOnAxis(hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(uo,Ca,this.up):Ni.lookAt(Ca,uo,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(Ni),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uf),gr.child=e,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c0),rh.child=e,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uf),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,e,o0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,a0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Qt.DEFAULT_UP=new z(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=new z,Bi=new z,oh=new z,Oi=new z,xr=new z,vr=new z,ff=new z,ah=new z,ch=new z,lh=new z,hh=new at,uh=new at,fh=new at,us=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),Bi.subVectors(n,t),oh.subVectors(e,t);let o=ui.dot(ui),a=ui.dot(Bi),c=ui.dot(oh),l=Bi.dot(Bi),h=Bi.dot(oh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Oi.x),c.addScaledVector(o,Oi.y),c.addScaledVector(a,Oi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return hh.setScalar(0),uh.setScalar(0),fh.setScalar(0),hh.fromBufferAttribute(e,t),uh.fromBufferAttribute(e,n),fh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(hh,r.x),o.addScaledVector(uh,r.y),o.addScaledVector(fh,r.z),o}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),Bi.subVectors(e,t),ui.cross(Bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ui.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;xr.subVectors(s,n),vr.subVectors(r,n),ah.subVectors(e,n);let c=xr.dot(ah),l=vr.dot(ah);if(c<=0&&l<=0)return t.copy(n);ch.subVectors(e,s);let h=xr.dot(ch),u=vr.dot(ch);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(xr,o);lh.subVectors(e,r);let d=xr.dot(lh),g=vr.dot(lh);if(g>=0&&d<=g)return t.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(vr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return ff.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(ff,a);let p=1/(m+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(xr,o).addScaledVector(vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function dh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=qh(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=dh(o,r,e+1/3),this.g=dh(o,r,e),this.b=dh(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=md[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return ut.workingToColorSpace(fn.copy(this),e),Math.round(ot(fn.r*255,0,255))*65536+Math.round(ot(fn.g*255,0,255))*256+Math.round(ot(fn.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Mt){ut.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(Ia);let n=yo(ls.h,Ia.h,t),s=yo(ls.s,Ia.s,t),r=yo(ls.l,Ia.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ze;ze.NAMES=md;var l0=0,Vi=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Ds,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qa,this.blendDst=Ya,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==Hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ya&&(n.blendDst=this.blendDst),this.blendEquation!==ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},xt=class extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new z,Pa=new pe,h0=0,et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Th,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pa.fromBufferAttribute(this,t),Pa.applyMatrix3(e),this.setXY(t,Pa.x,Pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Er(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Er(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Er(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Er(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Er(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),s=bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),s=bn(s,this.array),r=bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Th&&(e.usage=this.usage),e}};var Ro=class extends et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Co=class extends et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pe=class extends et{constructor(e,t,n){super(new Float32Array(e),t,n)}},u0=0,Kn=new We,ph=new Qt,yr=new z,Gn=new bi,fo=new bi,jt=new z,Qe=class i extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yh(e)?Co:Ro)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return ph.lookAt(e),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(Gn.min,fo.min),Gn.expandByPoint(jt),jt.addVectors(Gn.max,fo.max),Gn.expandByPoint(jt)):(Gn.expandByPoint(fo.min),Gn.expandByPoint(fo.max))}Gn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)jt.fromBufferAttribute(a,l),c&&(yr.fromBufferAttribute(e,l),jt.add(yr)),s=Math.max(s,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new z,c[L]=new z;let l=new z,h=new z,u=new z,f=new pe,d=new pe,g=new pe,v=new z,m=new z;function p(L,R,y){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,R),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let b=1/(d.x*g.y-g.x*d.y);isFinite(b)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(b),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(b),a[L].add(v),a[R].add(v),a[y].add(v),c[L].add(m),c[R].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let L=0,R=x.length;L<R;++L){let y=x[L],b=y.start,E=y.count;for(let T=b,P=b+E;T<P;T+=3)p(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let M=new z,_=new z,S=new z,w=new z;function I(L){S.fromBufferAttribute(s,L),w.copy(S);let R=a[L];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),_.crossVectors(w,R);let b=_.dot(c[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,b)}for(let L=0,R=x.length;L<R;++L){let y=x[L],b=y.start,E=y.count;for(let T=b,P=b+E;T<P;T+=3)I(e.getX(T+0)),I(e.getX(T+1)),I(e.getX(T+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new et(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},df=new We,Is=new Qa,La=new Ei,pf=new z,Da=new z,Ua=new z,Fa=new z,mh=new z,Na=new z,mf=new z,Ba=new z,ke=class extends Qt{constructor(e=new Qe,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Na.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(mh.fromBufferAttribute(u,e),o?Na.addScaledVector(mh,h):Na.addScaledVector(mh.sub(t),h))}t.add(Na)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(La.containsPoint(Is.origin)===!1&&(Is.intersectSphere(La,pf)===null||Is.origin.distanceToSquared(pf)>(e.far-e.near)**2))&&(df.copy(r).invert(),Is.copy(e.ray).applyMatrix4(df),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,S=M;_<S;_+=3){let w=a.getX(_),I=a.getX(_+1),L=a.getX(_+2);s=Oa(this,p,e,n,l,h,u,w,I,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=Oa(this,o,e,n,l,h,u,x,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,S=M;_<S;_+=3){let w=_,I=_+1,L=_+2;s=Oa(this,p,e,n,l,h,u,w,I,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=m,M=m+1,_=m+2;s=Oa(this,o,e,n,l,h,u,x,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function f0(i,e,t,n,s,r,o,a){let c;if(e.side===sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Hi,a),c===null)return null;Ba.copy(a),Ba.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ba);return l<t.near||l>t.far?null:{distance:l,point:Ba.clone(),object:i}}function Oa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Da),i.getVertexPosition(c,Ua),i.getVertexPosition(l,Fa);let h=f0(i,e,t,n,Da,Ua,Fa,mf);if(h){let u=new z;us.getBarycoord(mf,Da,Ua,Fa,u),s&&(h.uv=us.getInterpolatedAttribute(s,a,c,l,u,new pe)),r&&(h.uv1=us.getInterpolatedAttribute(r,a,c,l,u,new pe)),o&&(h.normal=us.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};us.getNormal(Da,Ua,Fa,f.normal),h.face=f,h.barycoord=u}return h}var tt=class i extends Qe{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function g(v,m,p,x,M,_,S,w,I,L,R){let y=_/I,b=S/L,E=_/2,T=S/2,P=w/2,O=I+1,N=L+1,D=0,A=0,F=new z;for(let C=0;C<N;C++){let B=C*b-T;for(let W=0;W<O;W++){let G=W*y-E;F[v]=G*x,F[m]=B*M,F[p]=P,l.push(F.x,F.y,F.z),F[v]=0,F[m]=0,F[p]=w>0?1:-1,h.push(F.x,F.y,F.z),u.push(W/I),u.push(1-C/L),D+=1}}for(let C=0;C<L;C++)for(let B=0;B<I;B++){let W=f+B+O*C,G=f+B+O*(C+1),q=f+(B+1)+O*(C+1),J=f+(B+1)+O*C;c.push(W,G,J),c.push(G,q,J),A+=6}a.addGroup(d,A,R),d+=A,f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=Ys(i[t]);for(let s in n)e[s]=n[s]}return e}function d0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var pl={clone:Ys,merge:mn},p0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p0,this.fragmentShader=m0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=d0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Io=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new z,gf=new pe,xf=new pe,zt=class extends Io{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,gf,xf),t.subVectors(xf,gf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_r=-90,Mr=1,ec=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(_r,Mr,e,t);s.layers=this.layers,this.add(s);let r=new zt(_r,Mr,e,t);r.layers=this.layers,this.add(r);let o=new zt(_r,Mr,e,t);o.layers=this.layers,this.add(o);let a=new zt(_r,Mr,e,t);a.layers=this.layers,this.add(a);let c=new zt(_r,Mr,e,t);c.layers=this.layers,this.add(c);let l=new zt(_r,Mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Po=class extends En{constructor(e=[],t=Ws,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tc=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Po(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tt(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Xi});r.uniforms.tEquirect.value=t;let o=new ke(s,r),a=t.minFilter;return t.minFilter===Dt&&(t.minFilter=bt),new ec(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},lt=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},g0={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(g0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Gi=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Wt=class extends En{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Un,h=Un,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ir=class extends et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new We,vf=new We,ka=[],yf=new bi,x0=new We,po=new ke,mo=new Ei,Wi=class extends ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,x0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),yf.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(yf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),mo.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(n),e.ray.intersectsSphere(mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),vf.multiplyMatrices(n,br),po.matrixWorld=vf,po.raycast(e,ka);for(let o=0,a=ka.length;o<a;o++){let c=ka[o];c.instanceId=r,c.object=this,t.push(c)}ka.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wt(new Float32Array(s*this.count),s,this.count,Fc,mi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gh=new z,v0=new z,y0=new it,jn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gh.subVectors(n,t).cross(v0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(gh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||y0.getNormalMatrix(e),s=this.coplanarPoint(gh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ps=new Ei,_0=new pe(.5,.5),Ha=new z,Pr=class{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],x=r[12],M=r[13],_=r[14],S=r[15];if(s[0].setComponents(l-o,d-h,p-g,S-x).normalize(),s[1].setComponents(l+o,d+h,p+g,S+x).normalize(),s[2].setComponents(l+a,d+u,p+v,S+M).normalize(),s[3].setComponents(l-a,d-u,p-v,S-M).normalize(),n)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,p-m,S-_).normalize();else if(s[4].setComponents(l-c,d-f,p-m,S-_).normalize(),t===fi)s[5].setComponents(l+c,d+f,p+m,S+_).normalize();else if(t===So)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);let t=_0.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ha.x=s.normal.x>0?e.max.x:e.min.x,Ha.y=s.normal.y>0?e.max.y:e.min.y,Ha.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var pn=class extends En{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Lo=class extends En{constructor(e,t,n=gs,s,r,o,a=Un,c=Un,l,h=wr,u=1){if(h!==wr&&h!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Do=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Uo=class i extends Qe{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=n*2+r,v=s+1,m=new z,p=new z;for(let x=0;x<=g;x++){let M=0,_=0,S=0,w=0;if(x<=n){let R=x/n,y=R*Math.PI/2;_=-h-e*Math.cos(y),S=e*Math.sin(y),w=-e*Math.cos(y),M=R*u}else if(x<=n+r){let R=(x-n)/r;_=-h+R*t,S=e,w=0,M=u+R*f}else{let R=(x-n-r)/n,y=R*Math.PI/2;_=h+e*Math.sin(y),S=e*Math.cos(y),w=e*Math.sin(y),M=u+f+R*u}let I=Math.max(0,Math.min(1,M/d)),L=0;x===0?L=.5/s:x===g&&(L=-.5/s);for(let R=0;R<=s;R++){let y=R/s,b=y*Math.PI*2,E=Math.sin(b),T=Math.cos(b);p.x=-S*T,p.y=_,p.z=S*E,a.push(p.x,p.y,p.z),m.set(-S*T,w,S*E),m.normalize(),c.push(m.x,m.y,m.z),l.push(y+L,I)}if(x>0){let R=(x-1)*v;for(let y=0;y<s;y++){let b=R+y,E=R+y+1,T=x*v+y,P=x*v+y+1;o.push(b,E,T),o.push(E,P,T)}}}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ns=class i extends Qe{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new z,h=new pe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wt=class i extends Qe{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=n/2,p=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(f,3)),this.setAttribute("uv",new Pe(d,2));function x(){let _=new z,S=new z,w=0,I=(t-e)/n;for(let L=0;L<=r;L++){let R=[],y=L/r,b=y*(t-e)+e;for(let E=0;E<=s;E++){let T=E/s,P=T*c+a,O=Math.sin(P),N=Math.cos(P);S.x=b*O,S.y=-y*n+m,S.z=b*N,u.push(S.x,S.y,S.z),_.set(O,I,N).normalize(),f.push(_.x,_.y,_.z),d.push(T,1-y),R.push(g++)}v.push(R)}for(let L=0;L<s;L++)for(let R=0;R<r;R++){let y=v[R][L],b=v[R+1][L],E=v[R+1][L+1],T=v[R][L+1];(e>0||R!==0)&&(h.push(y,b,T),w+=3),(t>0||R!==r-1)&&(h.push(b,E,T),w+=3)}l.addGroup(p,w,0),p+=w}function M(_){let S=g,w=new pe,I=new z,L=0,R=_===!0?e:t,y=_===!0?1:-1;for(let E=1;E<=s;E++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let b=g;for(let E=0;E<=s;E++){let P=E/s*c+a,O=Math.cos(P),N=Math.sin(P);I.x=R*N,I.y=m*y,I.z=R*O,u.push(I.x,I.y,I.z),f.push(0,y,0),w.x=O*.5+.5,w.y=N*.5*y+.5,d.push(w.x,w.y),g++}for(let E=0;E<s;E++){let T=S+E,P=b+E;_===!0?h.push(P,P+1,T):h.push(P+1,P,T),L+=3}l.addGroup(p,L,_===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var nc=class i extends Qe{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(r.slice(),3)),this.setAttribute("uv",new Pe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let M=new z,_=new z,S=new z;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],_),d(t[w+2],S),c(M,_,S,x)}function c(x,M,_,S){let w=S+1,I=[];for(let L=0;L<=w;L++){I[L]=[];let R=x.clone().lerp(_,L/w),y=M.clone().lerp(_,L/w),b=w-L;for(let E=0;E<=b;E++)E===0&&L===w?I[L][E]=R:I[L][E]=R.clone().lerp(y,E/b)}for(let L=0;L<w;L++)for(let R=0;R<2*(w-L)-1;R++){let y=Math.floor(R/2);R%2===0?(f(I[L][y+1]),f(I[L+1][y]),f(I[L][y])):(f(I[L][y+1]),f(I[L+1][y+1]),f(I[L+1][y]))}}function l(x){let M=new z;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(x),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let x=new z;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let _=m(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;o.push(_,1-S)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){let M=o[x+0],_=o[x+2],S=o[x+4],w=Math.max(M,_,S),I=Math.min(M,_,S);w>.9&&I<.1&&(M<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,M){let _=x*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function g(){let x=new z,M=new z,_=new z,S=new z,w=new pe,I=new pe,L=new pe;for(let R=0,y=0;R<r.length;R+=9,y+=6){x.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),w.set(o[y+0],o[y+1]),I.set(o[y+2],o[y+3]),L.set(o[y+4],o[y+5]),S.copy(x).add(M).add(_).divideScalar(3);let b=m(S);v(w,y+0,x,b),v(I,y+2,M,b),v(L,y+4,_,b)}}function v(x,M,_,S){S<0&&x.x===1&&(o[M]=x.x-1),_.x===0&&_.z===0&&(o[M]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new pe:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],o=[],a=new z,c=new We;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ot(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ot(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Lr=class extends Sn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Dr=class extends Lr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Jh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var za=new z,xh=new Jh,vh=new Jh,yh=new Jh,Nn=class extends Sn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(za.subVectors(s[0],s[1]).add(s[0]),l=za);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(za.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=za),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),xh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,v,m),vh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,v,m),yh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(xh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),vh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),yh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(xh.calc(c),vh.calc(c),yh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _f(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function M0(i,e){let t=1-i;return t*t*e}function b0(i,e){return 2*(1-i)*i*e}function E0(i,e){return i*i*e}function _o(i,e,t,n){return M0(i,e)+b0(i,t)+E0(i,n)}function S0(i,e){let t=1-i;return t*t*t*e}function w0(i,e){let t=1-i;return 3*t*t*i*e}function T0(i,e){return 3*(1-i)*i*i*e}function A0(i,e){return i*i*i*e}function Mo(i,e,t,n,s){return S0(i,e)+w0(i,t)+T0(i,n)+A0(i,s)}var Fo=class extends Sn{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mo(e,s.x,r.x,o.x,a.x),Mo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends Sn{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mo(e,s.x,r.x,o.x,a.x),Mo(e,s.y,r.y,o.y,a.y),Mo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},No=class extends Sn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Sn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends Sn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(_o(e,s.x,r.x,o.x),_o(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends Sn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(_o(e,s.x,r.x,o.x),_o(e,s.y,r.y,o.y),_o(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bs=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(_f(a,c.x,l.x,h.x,u.x),_f(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},rc=Object.freeze({__proto__:null,ArcCurve:Dr,CatmullRomCurve3:Nn,CubicBezierCurve:Fo,CubicBezierCurve3:ic,EllipseCurve:Lr,LineCurve:No,LineCurve3:sc,QuadraticBezierCurve:Bo,QuadraticBezierCurve3:Oo,SplineCurve:Bs}),oc=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new rc[s.type]().fromJSON(s))}return this}},wn=class extends oc{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new No(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Bo(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Fo(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Bs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Lr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ft=class extends wn{constructor(e){super(e),this.uuid=qs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new wn().fromJSON(s))}return this}};function R0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=gd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=D0(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ko(r,o,t,a,c,l,0),o}function gd(i,e,t,n,s){let r;if(s===W0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Mf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Mf(o/n|0,i[o],i[o+1],r);return r&&Ur(r,r.next)&&(zo(r),r=r.next),r}function Os(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ur(t,t.next)||Bt(t.prev,t,t.next)===0)){if(zo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ko(i,e,t,n,s,r,o){if(!i)return;!o&&r&&O0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?I0(i,n,s,r):C0(i)){e.push(c.i,i.i,l.i),zo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=P0(Os(i),e),ko(i,e,t,n,s,r,2)):o===2&&L0(i,e,t,n,s,r):ko(Os(i),e,t,n,s,r,1);break}}}function C0(i){let e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&xo(s,a,r,c,o,l,g.x,g.y)&&Bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function I0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Bt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),v=Math.max(a,c,l),m=Math.max(h,u,f),p=Ah(d,g,e,t,n),x=Ah(v,m,e,t,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=p&&_&&_.z<=x;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&xo(a,h,c,u,l,f,M.x,M.y)&&Bt(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&xo(a,h,c,u,l,f,_.x,_.y)&&Bt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&xo(a,h,c,u,l,f,M.x,M.y)&&Bt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&xo(a,h,c,u,l,f,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function P0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ur(n,s)&&vd(n,t,t.next,s)&&Ho(n,s)&&Ho(s,n)&&(e.push(n.i,t.i,s.i),zo(t),zo(t.next),t=i=s),t=t.next}while(t!==i);return Os(t)}function L0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&z0(o,a)){let c=yd(o,a);o=Os(o,o.next),c=Os(c,c.next),ko(o,e,t,n,s,r,0),ko(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function D0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=gd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(H0(l))}s.sort(U0);for(let r=0;r<s.length;r++)t=F0(s[r],t);return t}function U0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function F0(i,e){let t=N0(i,e);if(!t)return e;let n=yd(t,i);return Os(n,n.next),Os(t,t.next)}function N0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ur(i,t))return t;do{if(Ur(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&xd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ho(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&B0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function B0(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function O0(i,e,t,n){let s=i;do s.z===0&&(s.z=Ah(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,k0(s)}function k0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ah(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function H0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function xd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function xo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&xd(i,e,t,n,s,r,o,a)}function z0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!V0(i,e)&&(Ho(i,e)&&Ho(e,i)&&G0(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||Ur(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ur(i,e){return i.x===e.x&&i.y===e.y}function vd(i,e,t,n){let s=Ga(Bt(i,e,t)),r=Ga(Bt(i,e,n)),o=Ga(Bt(t,n,i)),a=Ga(Bt(t,n,e));return!!(s!==r&&o!==a||s===0&&Va(i,t,e)||r===0&&Va(i,n,e)||o===0&&Va(t,i,n)||a===0&&Va(t,e,n))}function Va(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ga(i){return i>0?1:i<0?-1:0}function V0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&vd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ho(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function G0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function yd(i,e){let t=Rh(i.i,i.x,i.y),n=Rh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Mf(i,e,t,n){let s=Rh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function W0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ch=class{static triangulate(e,t,n=2){return R0(e,t,n)}},Qn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];bf(e),Ef(n,e);let o=e.length;t.forEach(bf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Ef(n,t[c]);let a=Ch.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function bf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ef(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Yt=class i extends Qe{constructor(e=new ft([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:X0,M,_=!1,S,w,I,L;p&&(M=p.getSpacedPoints(h),_=!0,f=!1,S=p.computeFrenetFrames(h,!1),w=new z,I=new z,L=new z),f||(m=0,d=0,g=0,v=0);let R=a.extractPoints(l),y=R.shape,b=R.holes;if(!Qn.isClockWise(y)){y=y.reverse();for(let he=0,ae=b.length;he<ae;he++){let de=b[he];Qn.isClockWise(de)&&(b[he]=de.reverse())}}function T(he){let de=10000000000000001e-36,ue=he[0];for(let Te=1;Te<=he.length;Te++){let ye=Te%he.length,_e=he[ye],qe=_e.x-ue.x,Ve=_e.y-ue.y,H=qe*qe+Ve*Ve,U=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(ue.x),Math.abs(ue.y)),$=de*U*U;if(H<=$){he.splice(ye,1),Te--;continue}ue=_e}}T(y),b.forEach(T);let P=b.length,O=y;for(let he=0;he<P;he++){let ae=b[he];y=y.concat(ae)}function N(he,ae,de){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(ae,de)}let D=y.length;function A(he,ae,de){let ue,Te,ye,_e=he.x-ae.x,qe=he.y-ae.y,Ve=de.x-he.x,H=de.y-he.y,U=_e*_e+qe*qe,$=_e*H-qe*Ve;if(Math.abs($)>Number.EPSILON){let ee=Math.sqrt(U),Me=Math.sqrt(Ve*Ve+H*H),re=ae.x-qe/ee,Be=ae.y+_e/ee,we=de.x-H/Me,ce=de.y+Ve/Me,oe=((we-re)*H-(ce-Be)*Ve)/(_e*H-qe*Ve);ue=re+_e*oe-he.x,Te=Be+qe*oe-he.y;let Q=ue*ue+Te*Te;if(Q<=2)return new pe(ue,Te);ye=Math.sqrt(Q/2)}else{let ee=!1;_e>Number.EPSILON?Ve>Number.EPSILON&&(ee=!0):_e<-Number.EPSILON?Ve<-Number.EPSILON&&(ee=!0):Math.sign(qe)===Math.sign(H)&&(ee=!0),ee?(ue=-qe,Te=_e,ye=Math.sqrt(U)):(ue=_e,Te=qe,ye=Math.sqrt(U/2))}return new pe(ue/ye,Te/ye)}let F=[];for(let he=0,ae=O.length,de=ae-1,ue=he+1;he<ae;he++,de++,ue++)de===ae&&(de=0),ue===ae&&(ue=0),F[he]=A(O[he],O[de],O[ue]);let C=[],B,W=F.concat();for(let he=0,ae=P;he<ae;he++){let de=b[he];B=[];for(let ue=0,Te=de.length,ye=Te-1,_e=ue+1;ue<Te;ue++,ye++,_e++)ye===Te&&(ye=0),_e===Te&&(_e=0),B[ue]=A(de[ue],de[ye],de[_e]);C.push(B),W=W.concat(B)}let G;if(m===0)G=Qn.triangulateShape(O,b);else{let he=[],ae=[];for(let de=0;de<m;de++){let ue=de/m,Te=d*Math.cos(ue*Math.PI/2),ye=g*Math.sin(ue*Math.PI/2)+v;for(let _e=0,qe=O.length;_e<qe;_e++){let Ve=N(O[_e],F[_e],ye);se(Ve.x,Ve.y,-Te),ue===0&&he.push(Ve)}for(let _e=0,qe=P;_e<qe;_e++){let Ve=b[_e];B=C[_e];let H=[];for(let U=0,$=Ve.length;U<$;U++){let ee=N(Ve[U],B[U],ye);se(ee.x,ee.y,-Te),ue===0&&H.push(ee)}ue===0&&ae.push(H)}}G=Qn.triangulateShape(he,ae)}let q=G.length,J=g+v;for(let he=0;he<D;he++){let ae=f?N(y[he],W[he],J):y[he];_?(I.copy(S.normals[0]).multiplyScalar(ae.x),w.copy(S.binormals[0]).multiplyScalar(ae.y),L.copy(M[0]).add(I).add(w),se(L.x,L.y,L.z)):se(ae.x,ae.y,0)}for(let he=1;he<=h;he++)for(let ae=0;ae<D;ae++){let de=f?N(y[ae],W[ae],J):y[ae];_?(I.copy(S.normals[he]).multiplyScalar(de.x),w.copy(S.binormals[he]).multiplyScalar(de.y),L.copy(M[he]).add(I).add(w),se(L.x,L.y,L.z)):se(de.x,de.y,u/h*he)}for(let he=m-1;he>=0;he--){let ae=he/m,de=d*Math.cos(ae*Math.PI/2),ue=g*Math.sin(ae*Math.PI/2)+v;for(let Te=0,ye=O.length;Te<ye;Te++){let _e=N(O[Te],F[Te],ue);se(_e.x,_e.y,u+de)}for(let Te=0,ye=b.length;Te<ye;Te++){let _e=b[Te];B=C[Te];for(let qe=0,Ve=_e.length;qe<Ve;qe++){let H=N(_e[qe],B[qe],ue);_?se(H.x,H.y+M[h-1].y,M[h-1].x+de):se(H.x,H.y,u+de)}}}X(),Z();function X(){let he=s.length/3;if(f){let ae=0,de=D*ae;for(let ue=0;ue<q;ue++){let Te=G[ue];ve(Te[2]+de,Te[1]+de,Te[0]+de)}ae=h+m*2,de=D*ae;for(let ue=0;ue<q;ue++){let Te=G[ue];ve(Te[0]+de,Te[1]+de,Te[2]+de)}}else{for(let ae=0;ae<q;ae++){let de=G[ae];ve(de[2],de[1],de[0])}for(let ae=0;ae<q;ae++){let de=G[ae];ve(de[0]+D*h,de[1]+D*h,de[2]+D*h)}}n.addGroup(he,s.length/3-he,0)}function Z(){let he=s.length/3,ae=0;te(O,ae),ae+=O.length;for(let de=0,ue=b.length;de<ue;de++){let Te=b[de];te(Te,ae),ae+=Te.length}n.addGroup(he,s.length/3-he,1)}function te(he,ae){let de=he.length;for(;--de>=0;){let ue=de,Te=de-1;Te<0&&(Te=he.length-1);for(let ye=0,_e=h+m*2;ye<_e;ye++){let qe=D*ye,Ve=D*(ye+1),H=ae+ue+qe,U=ae+Te+qe,$=ae+Te+Ve,ee=ae+ue+Ve;Ie(H,U,$,ee)}}}function se(he,ae,de){c.push(he),c.push(ae),c.push(de)}function ve(he,ae,de){Xe(he),Xe(ae),Xe(de);let ue=s.length/3,Te=x.generateTopUV(n,s,ue-3,ue-2,ue-1);V(Te[0]),V(Te[1]),V(Te[2])}function Ie(he,ae,de,ue){Xe(he),Xe(ae),Xe(ue),Xe(ae),Xe(de),Xe(ue);let Te=s.length/3,ye=x.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);V(ye[0]),V(ye[1]),V(ye[3]),V(ye[1]),V(ye[2]),V(ye[3])}function Xe(he){s.push(c[he*3+0]),s.push(c[he*3+1]),s.push(c[he*3+2])}function V(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return q0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new rc[s.type]().fromJSON(s)),new i(n,e.options)}},X0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new pe(r,o),new pe(a,c),new pe(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new pe(o,1-c),new pe(l,1-u),new pe(f,1-g),new pe(v,1-p)]:[new pe(a,1-c),new pe(h,1-u),new pe(d,1-g),new pe(m,1-p)]}};function q0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var di=class i extends Qe{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new z,f=new pe,d=new z,g=new z,v=new z,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let x=0;x<=t;x++){let M=n+x*h*s,_=Math.sin(M),S=Math.cos(M);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*_,u.y=e[w].y,u.z=e[w].x*S,o.push(u.x,u.y,u.z),f.x=x/t,f.y=w/(e.length-1),a.push(f.x,f.y);let I=c[3*w+0]*_,L=c[3*w+1],R=c[3*w+0]*S;l.push(I,L,R)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){let _=M+x*e.length,S=_,w=_+e.length,I=_+e.length+1,L=_+1;r.push(S,w,L),r.push(I,L,w)}this.setIndex(r),this.setAttribute("position",new Pe(o,3)),this.setAttribute("uv",new Pe(a,2)),this.setAttribute("normal",new Pe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Vo=class i extends nc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},vt=class i extends Qe{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*f-o;for(let M=0;M<l;M++){let _=M*u-r;g.push(_,-x,0),v.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let M=x+l*p,_=x+l*(p+1),S=x+1+l*(p+1),w=x+1+l*p;d.push(M,_,w),d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ks=class i extends Qe{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new z,g=new pe;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let x=p+m,M=x,_=x+n+1,S=x+n+2,w=x+1;a.push(M,_,w),a.push(_,S,w)}}this.setIndex(a),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Si=class i extends Qe{constructor(e=new ft([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(r,3)),this.setAttribute("uv",new Pe(o,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;Qn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let x=g[m];Qn.isClockWise(x)===!0&&(g[m]=x.reverse())}let v=Qn.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let x=g[m];d=d.concat(x)}for(let m=0,p=d.length;m<p;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,p=v.length;m<p;m++){let x=v[m],M=x[0]+u,_=x[1]+u,S=x[2]+u;n.push(M,_,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Y0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Y0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Zt=class i extends Qe{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new z,f=new z,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],M=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let w=S/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(w+_,1-M),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let M=h[p][x+1],_=h[p][x],S=h[p+1][x],w=h[p+1][x+1];(p!==0||o>0)&&d.push(M,_,w),(p!==n-1||c<Math.PI)&&d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jt=class i extends Qe{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new z,u=new z,f=new z;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let v=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,x=(s+1)*d+g;o.push(v,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Tn=class i extends Qe{constructor(e=new Oo(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,l=new pe,h=new z,u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(f,3)),this.setAttribute("uv",new Pe(d,2));function v(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),x(),p()}function m(M){h=e.getPointAt(M/t,h);let _=o.normals[M],S=o.binormals[M];for(let w=0;w<=s;w++){let I=w/s*Math.PI*2,L=Math.sin(I),R=-Math.cos(I);c.x=R*_.x+L*S.x,c.y=R*_.y+L*S.y,c.z=R*_.z+L*S.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let _=1;_<=s;_++){let S=(s+1)*(M-1)+(_-1),w=(s+1)*M+(_-1),I=(s+1)*M+_,L=(s+1)*(M-1)+_;g.push(S,w,L),g.push(w,I,L)}}function x(){for(let M=0;M<=t;M++)for(let _=0;_<=s;_++)l.x=M/t,l.y=_/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new rc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ke=class extends Vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Go=class extends Vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ac=class extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cc=class extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Z0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Hs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lc=class extends Hs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bh,endingEnd:bh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eh:r=e,a=2*t-n;break;case Sh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Eh:o=e,c=2*n-t;break;case Sh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*v+.5*g,_=d*m-d*v;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+x*o[l+S]+M*o[c+S]+_*o[u+S];return r}},hc=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},uc=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wa(t,this.TimeBufferType),this.values=Wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wa(e.times,Array),values:Wa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case bo:t=this.InterpolantFactoryMethodDiscrete;break;case Ja:t=this.InterpolantFactoryMethodLinear;break;case Xa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return Xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Z0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Ja;var ps=class extends Wn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=bo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};fc.prototype.ValueTypeName="color";var dc=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};dc.prototype.ValueTypeName="number";var pc=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Vt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Wo=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}};Wo.prototype.ValueTypeName="quaternion";Wo.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Wn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=bo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};mc.prototype.ValueTypeName="vector";var gc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},_d=new gc,xc=class{constructor(e){this.manager=e!==void 0?e:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},zs=class extends Fr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_h=new We,Sf=new z,wf=new z,vc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sf),wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wf),t.updateMatrixWorld(),_h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_h,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Tf=new We,go=new z,Mh=new z,Ih=class extends vc{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),go.setFromMatrixPosition(e.matrixWorld),n.position.copy(go),Mh.copy(n.position),Mh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Mh),n.updateMatrixWorld(),s.makeTranslation(-go.x,-go.y,-go.z),Tf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tf,n.coordinateSystem,n.reversedDepth)}},wi=class extends Fr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Vs=class extends Io{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ph=class extends vc{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends Fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Ph}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var yc=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var $h="\\[\\]\\.:\\/",J0=new RegExp("["+$h+"]","g"),Kh="[^"+$h+"]",$0="[^"+$h.replace("\\.","")+"]",K0=/((?:WC+[\/:])*)/.source.replace("WC",Kh),j0=/(WCOD+)?/.source.replace("WCOD",$0),Q0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),tg=new RegExp("^"+K0+j0+Q0+eg+"$"),ng=["material","materials","bones","map"],Lh=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(J0,"")}static parseTrackName(e){let t=tg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ng.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Lh;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g2=new Float32Array(1);function jh(i,e,t,n){let s=ig(n);switch(t){case zh:return i*e;case Fc:return i*e/s.components*s.byteLength;case Nc:return i*e/s.components*s.byteLength;case Gh:return i*e*2/s.components*s.byteLength;case Bc:return i*e*2/s.components*s.byteLength;case Vh:return i*e*3/s.components*s.byteLength;case ei:return i*e*4/s.components*s.byteLength;case Oc:return i*e*4/s.components*s.byteLength;case Jo:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ko:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:case Vc:return Math.max(i,16)*Math.max(e,8)/4;case kc:case zc:return Math.max(i,8)*Math.max(e,8)/2;case Gc:case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ol:case al:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ll:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ul:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ig(i){switch(i){case pi:case Bh:return{byteLength:1,components:1};case Nr:case Oh:case Ai:return{byteLength:2,components:1};case Dc:case Uc:return{byteLength:2,components:4};case gs:case Lc:case mi:return{byteLength:4,components:1};case kh:case Hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Wd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hg(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fg=`#ifdef USE_ALPHAHASH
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
#endif`,dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xg=`#ifdef USE_AOMAP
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
#endif`,vg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yg=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,_g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sg=`#ifdef USE_IRIDESCENCE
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
#endif`,wg=`#ifdef USE_BUMPMAP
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ug=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Fg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ng=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jg=`#ifdef USE_GRADIENTMAP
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
}`,Qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n1=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,i1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,s1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r1=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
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
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,l1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,u1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,f1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_1=`#if defined( USE_POINTS_UV )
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
#endif`,b1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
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
#endif`,A1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,C1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D1=`#ifdef USE_NORMALMAP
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
#endif`,U1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N1=`#ifdef USE_CLEARCOATMAP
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
#endif`,O1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,H1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,J1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,$1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K1=`#ifdef USE_SKINNING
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
#endif`,j1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sx=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rx=`#ifdef USE_TRANSMISSION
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ux=`uniform sampler2D t2D;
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`#include <common>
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
}`,xx=`#if DEPTH_PACKING == 3200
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
}`,vx=`#define DISTANCE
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
}`,yx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`uniform float scale;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,wx=`uniform vec3 diffuse;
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
}`,Tx=`#define LAMBERT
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
}`,Ax=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Rx=`#define MATCAP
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
}`,Cx=`#define MATCAP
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
}`,Ix=`#define NORMAL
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
}`,Px=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lx=`#define PHONG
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
}`,Dx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ux=`#define STANDARD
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
}`,Fx=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Nx=`#define TOON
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
}`,Bx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ox=`uniform float size;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,zx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Vx=`uniform float rotation;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:ug,alphahash_pars_fragment:fg,alphamap_fragment:dg,alphamap_pars_fragment:pg,alphatest_fragment:mg,alphatest_pars_fragment:gg,aomap_fragment:xg,aomap_pars_fragment:vg,batching_pars_vertex:yg,batching_vertex:_g,begin_vertex:Mg,beginnormal_vertex:bg,bsdfs:Eg,iridescence_fragment:Sg,bumpmap_pars_fragment:wg,clipping_planes_fragment:Tg,clipping_planes_pars_fragment:Ag,clipping_planes_pars_vertex:Rg,clipping_planes_vertex:Cg,color_fragment:Ig,color_pars_fragment:Pg,color_pars_vertex:Lg,color_vertex:Dg,common:Ug,cube_uv_reflection_fragment:Fg,defaultnormal_vertex:Ng,displacementmap_pars_vertex:Bg,displacementmap_vertex:Og,emissivemap_fragment:kg,emissivemap_pars_fragment:Hg,colorspace_fragment:zg,colorspace_pars_fragment:Vg,envmap_fragment:Gg,envmap_common_pars_fragment:Wg,envmap_pars_fragment:Xg,envmap_pars_vertex:qg,envmap_physical_pars_fragment:i1,envmap_vertex:Yg,fog_vertex:Zg,fog_pars_vertex:Jg,fog_fragment:$g,fog_pars_fragment:Kg,gradientmap_pars_fragment:jg,lightmap_pars_fragment:Qg,lights_lambert_fragment:e1,lights_lambert_pars_fragment:t1,lights_pars_begin:n1,lights_toon_fragment:s1,lights_toon_pars_fragment:r1,lights_phong_fragment:o1,lights_phong_pars_fragment:a1,lights_physical_fragment:c1,lights_physical_pars_fragment:l1,lights_fragment_begin:h1,lights_fragment_maps:u1,lights_fragment_end:f1,logdepthbuf_fragment:d1,logdepthbuf_pars_fragment:p1,logdepthbuf_pars_vertex:m1,logdepthbuf_vertex:g1,map_fragment:x1,map_pars_fragment:v1,map_particle_fragment:y1,map_particle_pars_fragment:_1,metalnessmap_fragment:M1,metalnessmap_pars_fragment:b1,morphinstance_vertex:E1,morphcolor_vertex:S1,morphnormal_vertex:w1,morphtarget_pars_vertex:T1,morphtarget_vertex:A1,normal_fragment_begin:R1,normal_fragment_maps:C1,normal_pars_fragment:I1,normal_pars_vertex:P1,normal_vertex:L1,normalmap_pars_fragment:D1,clearcoat_normal_fragment_begin:U1,clearcoat_normal_fragment_maps:F1,clearcoat_pars_fragment:N1,iridescence_pars_fragment:B1,opaque_fragment:O1,packing:k1,premultiplied_alpha_fragment:H1,project_vertex:z1,dithering_fragment:V1,dithering_pars_fragment:G1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:X1,shadowmap_pars_fragment:q1,shadowmap_pars_vertex:Y1,shadowmap_vertex:Z1,shadowmask_pars_fragment:J1,skinbase_vertex:$1,skinning_pars_vertex:K1,skinning_vertex:j1,skinnormal_vertex:Q1,specularmap_fragment:ex,specularmap_pars_fragment:tx,tonemapping_fragment:nx,tonemapping_pars_fragment:ix,transmission_fragment:sx,transmission_pars_fragment:rx,uv_pars_fragment:ox,uv_pars_vertex:ax,uv_vertex:cx,worldpos_vertex:lx,background_vert:hx,background_frag:ux,backgroundCube_vert:fx,backgroundCube_frag:dx,cube_vert:px,cube_frag:mx,depth_vert:gx,depth_frag:xx,distanceRGBA_vert:vx,distanceRGBA_frag:yx,equirect_vert:_x,equirect_frag:Mx,linedashed_vert:bx,linedashed_frag:Ex,meshbasic_vert:Sx,meshbasic_frag:wx,meshlambert_vert:Tx,meshlambert_frag:Ax,meshmatcap_vert:Rx,meshmatcap_frag:Cx,meshnormal_vert:Ix,meshnormal_frag:Px,meshphong_vert:Lx,meshphong_frag:Dx,meshphysical_vert:Ux,meshphysical_frag:Fx,meshtoon_vert:Nx,meshtoon_frag:Bx,points_vert:Ox,points_frag:kx,shadow_vert:Hx,shadow_frag:zx,sprite_vert:Vx,sprite_frag:Gx},De={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Ri={basic:{uniforms:mn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:mn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ze(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:mn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:mn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:mn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new ze(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:mn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:mn([De.points,De.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:mn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:mn([De.common,De.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:mn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:mn([De.sprite,De.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:mn([De.common,De.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:mn([De.lights,De.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Ri.physical={uniforms:mn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var ml={r:0,b:0,g:0},Zs=new dn,Wx=new We;function Xx(i,e,t,n,s,r,o){let a=new ze(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function v(M){let _=!1,S=g(M);S===null?p(a,c):S&&S.isColor&&(p(S,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){let S=g(_);S&&(S.isCubeTexture||S.mapping===Yo)?(h===void 0&&(h=new ke(new tt(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:Ys(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zs.copy(_.backgroundRotation),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(Zs)),h.material.toneMapped=ut.getTransfer(S.colorSpace)!==pt,(u!==S||f!==S.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ke(new vt(2,2),new Ct({name:"BackgroundMaterial",uniforms:Ys(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ut.getTransfer(S.colorSpace)!==pt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(ml,Zh(i)),n.buffers.color.setClear(ml.r,ml.g,ml.b,_,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:v,addToRenderList:m,dispose:x}}function qx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(y,b,E,T,P){let O=!1,N=u(T,E,b);r!==N&&(r=N,l(r.object)),O=d(y,T,E,P),O&&g(y,T,E,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(y,b,E,T),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,b,E){let T=E.wireframe===!0,P=n[y.id];P===void 0&&(P={},n[y.id]=P);let O=P[b.id];O===void 0&&(O={},P[b.id]=O);let N=O[T];return N===void 0&&(N=f(c()),O[T]=N),N}function f(y){let b=[],E=[],T=[];for(let P=0;P<t;P++)b[P]=0,E[P]=0,T[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:E,attributeDivisors:T,object:y,attributes:{},index:null}}function d(y,b,E,T){let P=r.attributes,O=b.attributes,N=0,D=E.getAttributes();for(let A in D)if(D[A].location>=0){let C=P[A],B=O[A];if(B===void 0&&(A==="instanceMatrix"&&y.instanceMatrix&&(B=y.instanceMatrix),A==="instanceColor"&&y.instanceColor&&(B=y.instanceColor)),C===void 0||C.attribute!==B||B&&C.data!==B.data)return!0;N++}return r.attributesNum!==N||r.index!==T}function g(y,b,E,T){let P={},O=b.attributes,N=0,D=E.getAttributes();for(let A in D)if(D[A].location>=0){let C=O[A];C===void 0&&(A==="instanceMatrix"&&y.instanceMatrix&&(C=y.instanceMatrix),A==="instanceColor"&&y.instanceColor&&(C=y.instanceColor));let B={};B.attribute=C,C&&C.data&&(B.data=C.data),P[A]=B,N++}r.attributes=P,r.attributesNum=N,r.index=T}function v(){let y=r.newAttributes;for(let b=0,E=y.length;b<E;b++)y[b]=0}function m(y){p(y,0)}function p(y,b){let E=r.newAttributes,T=r.enabledAttributes,P=r.attributeDivisors;E[y]=1,T[y]===0&&(i.enableVertexAttribArray(y),T[y]=1),P[y]!==b&&(i.vertexAttribDivisor(y,b),P[y]=b)}function x(){let y=r.newAttributes,b=r.enabledAttributes;for(let E=0,T=b.length;E<T;E++)b[E]!==y[E]&&(i.disableVertexAttribArray(E),b[E]=0)}function M(y,b,E,T,P,O,N){N===!0?i.vertexAttribIPointer(y,b,E,P,O):i.vertexAttribPointer(y,b,E,T,P,O)}function _(y,b,E,T){v();let P=T.attributes,O=E.getAttributes(),N=b.defaultAttributeValues;for(let D in O){let A=O[D];if(A.location>=0){let F=P[D];if(F===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(F=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(F=y.instanceColor)),F!==void 0){let C=F.normalized,B=F.itemSize,W=e.get(F);if(W===void 0)continue;let G=W.buffer,q=W.type,J=W.bytesPerElement,X=q===i.INT||q===i.UNSIGNED_INT||F.gpuType===Lc;if(F.isInterleavedBufferAttribute){let Z=F.data,te=Z.stride,se=F.offset;if(Z.isInstancedInterleavedBuffer){for(let ve=0;ve<A.locationSize;ve++)p(A.location+ve,Z.meshPerAttribute);y.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ve=0;ve<A.locationSize;ve++)m(A.location+ve);i.bindBuffer(i.ARRAY_BUFFER,G);for(let ve=0;ve<A.locationSize;ve++)M(A.location+ve,B/A.locationSize,q,C,te*J,(se+B/A.locationSize*ve)*J,X)}else{if(F.isInstancedBufferAttribute){for(let Z=0;Z<A.locationSize;Z++)p(A.location+Z,F.meshPerAttribute);y.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let Z=0;Z<A.locationSize;Z++)m(A.location+Z);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Z=0;Z<A.locationSize;Z++)M(A.location+Z,B/A.locationSize,q,C,B*J,B/A.locationSize*Z*J,X)}}else if(N!==void 0){let C=N[D];if(C!==void 0)switch(C.length){case 2:i.vertexAttrib2fv(A.location,C);break;case 3:i.vertexAttrib3fv(A.location,C);break;case 4:i.vertexAttrib4fv(A.location,C);break;default:i.vertexAttrib1fv(A.location,C)}}}}x()}function S(){L();for(let y in n){let b=n[y];for(let E in b){let T=b[E];for(let P in T)h(T[P].object),delete T[P];delete b[E]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let b=n[y.id];for(let E in b){let T=b[E];for(let P in T)h(T[P].object),delete T[P];delete b[E]}delete n[y.id]}function I(y){for(let b in n){let E=n[b];if(E[y.id]===void 0)continue;let T=E[y.id];for(let P in T)h(T[P].object),delete T[P];delete E[y.id]}}function L(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Yx(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Zx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==ei&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let L=I===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==pi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==mi&&!L)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:S,maxSamples:w}}function Jx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new jn,a=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let x=r?0:n,M=x*4,_=p.clippingState||null;c.value=_,_=h(g,f,M,d);for(let S=0;S!==M;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=d;M!==v;++M,_+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function $x(i){let e=new WeakMap;function t(o,a){return a===Cc?o.mapping=Ws:a===Ic&&(o.mapping=Xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Cc||a===Ic)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new tc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Hr=4,Md=[.125,.215,.35,.446,.526,.582],Ks=20,Qh=new Vs,bd=new ze,eu=null,tu=0,nu=0,iu=!1,$s=(1+Math.sqrt(5))/2,kr=1/$s,Ed=[new z(-$s,kr,0),new z($s,kr,0),new z(-kr,0,$s),new z(kr,0,$s),new z(0,$s,-kr),new z(0,$s,kr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Kx=new z,Vr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Kx}=r;eu=this._renderer.getRenderTarget(),tu=this._renderer.getActiveCubeFace(),nu=this._renderer.getActiveMipmapLevel(),iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(eu,tu,nu),this._renderer.xr.enabled=iu,e.scissorTest=!1,gl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),eu=this._renderer.getRenderTarget(),tu=this._renderer.getActiveCubeFace(),nu=this._renderer.getActiveMipmapLevel(),iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bt,minFilter:bt,generateMipmaps:!1,type:Ai,format:ei,colorSpace:Fs,depthBuffer:!1},s=Sd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jx(r)),this._blurMaterial=Qx(r,e,t)}return s}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,Qh)}_sceneToCubeUV(e,t,n,s,r){let c=new zt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(bd),u.toneMapping=qi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new xt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new ke(new tt,v),p=!1,x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,p=!0):(v.color.copy(bd),p=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let S=this._cubeSize;gl(s,_*S,M>2?S:0,S,S),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ws||e.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;gl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Qh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ed[(s-r-1)%Ed.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ke(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ks-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ks;m>Ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ks}`);let p=[],x=0;for(let I=0;I<Ks;++I){let L=I/v,R=Math.exp(-L*L/2);p.push(R),I===0?x+=R:I<m&&(x+=2*R)}for(let I=0;I<p.length;I++)p[I]=p[I]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let _=this._sizeLods[s],S=3*_*(s>M-Hr?s-M+Hr:0),w=4*(this._cubeSize-_);gl(t,S,w,3*_,2*_),c.setRenderTarget(t),c.render(u,Qh)}};function jx(i){let e=[],t=[],n=[],s=i,r=i-Hr+1+Md.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Hr?c=Md[o-i+Hr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*d),M=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let w=0;w<d;w++){let I=w%3*2/3-1,L=w>2?0:-1,R=[I,L,0,I+2/3,L,0,I+2/3,L+1,0,I,L,0,I+2/3,L+1,0,I,L+1,0];x.set(R,v*g*w),M.set(f,m*g*w);let y=[w,w,w,w,w,w];_.set(y,p*g*w)}let S=new Qe;S.setAttribute("position",new et(x,v)),S.setAttribute("uv",new et(M,m)),S.setAttribute("faceIndex",new et(_,p)),e.push(S),s>Hr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sd(i,e,t){let n=new Fn(i,e,t);return n.texture.mapping=Yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Qx(i,e,t){let n=new Float32Array(Ks),s=new z(0,1,0);return new Ct({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function wd(){return new Ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Td(){return new Ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function du(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ev(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Cc||c===Ic,h=c===Ws||c===Xs;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Vr(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Vr(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function tv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function nv(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let x=d.array;v=d.version;for(let M=0,_=x.length;M<_;M+=3){let S=x[M+0],w=x[M+1],I=x[M+2];f.push(S,w,w,I,I,S)}}else if(g!==void 0){let x=g.array;v=g.version;for(let M=0,_=x.length/3-1;M<_;M+=3){let S=M+0,w=M+1,I=M+2;f.push(S,w,w,I,I,S)}}else return;let m=new(Yh(f)?Co:Ro)(f,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function iv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*v[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function rv(i,e,t){let n=new WeakMap,s=new at;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let R=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let _=a.attributes.position.count*M,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*S*4*u),I=new To(w,_,S,u);I.type=mi,I.needsUpdate=!0;let L=M*4;for(let y=0;y<u;y++){let b=m[y],E=p[y],T=x[y],P=_*S*4*y;for(let O=0;O<b.count;O++){let N=O*L;d===!0&&(s.fromBufferAttribute(b,O),w[P+N+0]=s.x,w[P+N+1]=s.y,w[P+N+2]=s.z,w[P+N+3]=0),g===!0&&(s.fromBufferAttribute(E,O),w[P+N+4]=s.x,w[P+N+5]=s.y,w[P+N+6]=s.z,w[P+N+7]=0),v===!0&&(s.fromBufferAttribute(T,O),w[P+N+8]=s.x,w[P+N+9]=s.y,w[P+N+10]=s.z,w[P+N+11]=T.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new pe(_,S)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ov(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Xd=new En,Ad=new Lo(1,1),qd=new To,Yd=new ja,Zd=new Po,Rd=[],Cd=[],Id=new Float32Array(16),Pd=new Float32Array(9),Ld=new Float32Array(4);function Gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rd[s];if(r===void 0&&(r=new Float32Array(s),Rd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yl(i,e){let t=Cd[e];t===void 0&&(t=new Int32Array(e),Cd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function av(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;Ld.set(n),i.uniformMatrix2fv(this.addr,!1,Ld),Kt(t,n)}}function fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;Pd.set(n),i.uniformMatrix3fv(this.addr,!1,Pd),Kt(t,n)}}function dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;Id.set(n),i.uniformMatrix4fv(this.addr,!1,Id),Kt(t,n)}}function pv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function vv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ad.compareFunction=Wh,r=Ad):r=Xd,t.setTexture2D(e||r,s)}function Ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yd,s)}function Sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Zd,s)}function wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qd,s)}function Tv(i){switch(i){case 5126:return av;case 35664:return cv;case 35665:return lv;case 35666:return hv;case 35674:return uv;case 35675:return fv;case 35676:return dv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return xv;case 5125:return vv;case 36294:return yv;case 36295:return _v;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return wv}}function Av(i,e){i.uniform1fv(this.addr,e)}function Rv(i,e){let t=Gr(e,this.size,2);i.uniform2fv(this.addr,t)}function Cv(i,e){let t=Gr(e,this.size,3);i.uniform3fv(this.addr,t)}function Iv(i,e){let t=Gr(e,this.size,4);i.uniform4fv(this.addr,t)}function Pv(i,e){let t=Gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Lv(i,e){let t=Gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Dv(i,e){let t=Gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Uv(i,e){i.uniform1iv(this.addr,e)}function Fv(i,e){i.uniform2iv(this.addr,e)}function Nv(i,e){i.uniform3iv(this.addr,e)}function Bv(i,e){i.uniform4iv(this.addr,e)}function Ov(i,e){i.uniform1uiv(this.addr,e)}function kv(i,e){i.uniform2uiv(this.addr,e)}function Hv(i,e){i.uniform3uiv(this.addr,e)}function zv(i,e){i.uniform4uiv(this.addr,e)}function Vv(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Xd,r[o])}function Gv(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Yd,r[o])}function Wv(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Zd,r[o])}function Xv(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||qd,r[o])}function qv(i){switch(i){case 5126:return Av;case 35664:return Rv;case 35665:return Cv;case 35666:return Iv;case 35674:return Pv;case 35675:return Lv;case 35676:return Dv;case 5124:case 35670:return Uv;case 35667:case 35671:return Fv;case 35668:case 35672:return Nv;case 35669:case 35673:return Bv;case 5125:return Ov;case 36294:return kv;case 36295:return Hv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return Xv}}var ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tv(t.type)}},ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qv(t.type)}},au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},su=/(\w+)(\])?(\[|\.)?/g;function Dd(i,e){i.seq.push(e),i.map[e.id]=e}function Yv(i,e,t){let n=i.name,s=n.length;for(su.lastIndex=0;;){let r=su.exec(n),o=su.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Dd(t,l===void 0?new ru(a,i,e):new ou(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new au(a),Dd(t,u)),t=u}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Yv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ud(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zv=37297,Jv=0;function $v(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Fd=new it;function Kv(i){ut._getMatrix(Fd,ut.workingColorSpace,i);let e=`mat3( ${Fd.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Eo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Nd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$v(i.getShaderSource(e),a)}else return r}function jv(i,e){let t=Kv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qv(i,e){let t;switch(e){case $f:t="Linear";break;case Kf:t="Reinhard";break;case jf:t="Cineon";break;case Qf:t="ACESFilmic";break;case Rc:t="AgX";break;case td:t="Neutral";break;case ed:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xl=new z;function ey(){ut.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),e=xl.y.toFixed(4),t=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ty(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function ny(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function iy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ea(i){return i!==""}function Bd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(i){return i.replace(sy,oy)}var ry=new Map;function oy(i,e){let t=rt[e];if(t===void 0){let n=ry.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return cu(t)}var ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(i){return i.replace(ay,cy)}function cy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ly(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function hy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ws:case Xs:e="ENVMAP_TYPE_CUBE";break;case Yo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function uy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xs:e="ENVMAP_MODE_REFRACTION";break}return e}function fy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ac:e="ENVMAP_BLENDING_MULTIPLY";break;case Zf:e="ENVMAP_BLENDING_MIX";break;case Jf:e="ENVMAP_BLENDING_ADD";break}return e}function dy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function py(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ly(t),l=hy(t),h=uy(t),u=fy(t),f=dy(t),d=ty(t),g=ny(r),v=s.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ea).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ea).join(`
`),p.length>0&&(p+=`
`)):(m=[Hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),p=[Hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?rt.tonemapping_pars_fragment:"",t.toneMapping!==qi?Qv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,jv("linearToOutputTexel",t.outputColorSpace),ey(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),o=cu(o),o=Bd(o,t),o=Od(o,t),a=cu(a),a=Bd(a,t),a=Od(a,t),o=kd(o),a=kd(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=x+m+o,_=x+p+a,S=Ud(s,s.VERTEX_SHADER,M),w=Ud(s,s.FRAGMENT_SHADER,_);s.attachShader(v,S),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(b){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(v)||"",T=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(w)||"",O=E.trim(),N=T.trim(),D=P.trim(),A=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,w);else{let C=Nd(s,S,"vertex"),B=Nd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+O+`
`+C+`
`+B)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(N===""||D==="")&&(F=!1);F&&(b.diagnostics={runnable:A,programLog:O,vertexShader:{log:N,prefix:m},fragmentShader:{log:D,prefix:p}})}s.deleteShader(S),s.deleteShader(w),L=new zr(s,v),R=iy(s,v)}let L;this.getUniforms=function(){return L===void 0&&I(this),L};let R;this.getAttributes=function(){return R===void 0&&I(this),R};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Zv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=w,this}var my=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hu(e),t.set(e,n)),n}},hu=class{constructor(e){this.id=my++,this.code=e,this.usedTimes=0}};function gy(i,e,t,n,s,r,o){let a=new Ao,c=new lu,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(R){return l.add(R),R===0?"uv":`uv${R}`}function m(R,y,b,E,T){let P=E.fog,O=T.geometry,N=R.isMeshStandardMaterial?E.environment:null,D=(R.isMeshStandardMaterial?t:e).get(R.envMap||N),A=D&&D.mapping===Yo?D.image.height:null,F=g[R.type];R.precision!==null&&(d=s.getMaxPrecision(R.precision),d!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",d,"instead."));let C=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,B=C!==void 0?C.length:0,W=0;O.morphAttributes.position!==void 0&&(W=1),O.morphAttributes.normal!==void 0&&(W=2),O.morphAttributes.color!==void 0&&(W=3);let G,q,J,X;if(F){let Ze=Ri[F];G=Ze.vertexShader,q=Ze.fragmentShader}else G=R.vertexShader,q=R.fragmentShader,c.update(R),J=c.getVertexShaderID(R),X=c.getFragmentShaderID(R);let Z=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),se=T.isInstancedMesh===!0,ve=T.isBatchedMesh===!0,Ie=!!R.map,Xe=!!R.matcap,V=!!D,he=!!R.aoMap,ae=!!R.lightMap,de=!!R.bumpMap,ue=!!R.normalMap,Te=!!R.displacementMap,ye=!!R.emissiveMap,_e=!!R.metalnessMap,qe=!!R.roughnessMap,Ve=R.anisotropy>0,H=R.clearcoat>0,U=R.dispersion>0,$=R.iridescence>0,ee=R.sheen>0,Me=R.transmission>0,re=Ve&&!!R.anisotropyMap,Be=H&&!!R.clearcoatMap,we=H&&!!R.clearcoatNormalMap,ce=H&&!!R.clearcoatRoughnessMap,oe=$&&!!R.iridescenceMap,Q=$&&!!R.iridescenceThicknessMap,le=ee&&!!R.sheenColorMap,ge=ee&&!!R.sheenRoughnessMap,Se=!!R.specularMap,be=!!R.specularColorMap,Fe=!!R.specularIntensityMap,Y=Me&&!!R.transmissionMap,me=Me&&!!R.thicknessMap,Ee=!!R.gradientMap,Le=!!R.alphaMap,xe=R.alphaTest>0,fe=!!R.alphaHash,Ae=!!R.extensions,Ce=qi;R.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let Ge={shaderID:F,shaderType:R.type,shaderName:R.name,vertexShader:G,fragmentShader:q,defines:R.defines,customVertexShaderID:J,customFragmentShaderID:X,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:d,batching:ve,batchingColor:ve&&T._colorsTexture!==null,instancing:se,instancingColor:se&&T.instanceColor!==null,instancingMorph:se&&T.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Fs,alphaToCoverage:!!R.alphaToCoverage,map:Ie,matcap:Xe,envMap:V,envMapMode:V&&D.mapping,envMapCubeUVHeight:A,aoMap:he,lightMap:ae,bumpMap:de,normalMap:ue,displacementMap:f&&Te,emissiveMap:ye,normalMapObjectSpace:ue&&R.normalMapType===rd,normalMapTangentSpace:ue&&R.normalMapType===dl,metalnessMap:_e,roughnessMap:qe,anisotropy:Ve,anisotropyMap:re,clearcoat:H,clearcoatMap:Be,clearcoatNormalMap:we,clearcoatRoughnessMap:ce,dispersion:U,iridescence:$,iridescenceMap:oe,iridescenceThicknessMap:Q,sheen:ee,sheenColorMap:le,sheenRoughnessMap:ge,specularMap:Se,specularColorMap:be,specularIntensityMap:Fe,transmission:Me,transmissionMap:Y,thicknessMap:me,gradientMap:Ee,opaque:R.transparent===!1&&R.blending===Ds&&R.alphaToCoverage===!1,alphaMap:Le,alphaTest:xe,alphaHash:fe,combine:R.combine,mapUv:Ie&&v(R.map.channel),aoMapUv:he&&v(R.aoMap.channel),lightMapUv:ae&&v(R.lightMap.channel),bumpMapUv:de&&v(R.bumpMap.channel),normalMapUv:ue&&v(R.normalMap.channel),displacementMapUv:Te&&v(R.displacementMap.channel),emissiveMapUv:ye&&v(R.emissiveMap.channel),metalnessMapUv:_e&&v(R.metalnessMap.channel),roughnessMapUv:qe&&v(R.roughnessMap.channel),anisotropyMapUv:re&&v(R.anisotropyMap.channel),clearcoatMapUv:Be&&v(R.clearcoatMap.channel),clearcoatNormalMapUv:we&&v(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&v(R.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&v(R.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&v(R.iridescenceThicknessMap.channel),sheenColorMapUv:le&&v(R.sheenColorMap.channel),sheenRoughnessMapUv:ge&&v(R.sheenRoughnessMap.channel),specularMapUv:Se&&v(R.specularMap.channel),specularColorMapUv:be&&v(R.specularColorMap.channel),specularIntensityMapUv:Fe&&v(R.specularIntensityMap.channel),transmissionMapUv:Y&&v(R.transmissionMap.channel),thicknessMapUv:me&&v(R.thicknessMap.channel),alphaMapUv:Le&&v(R.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ue||Ve),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!O.attributes.uv&&(Ie||Le),fog:!!P,useFog:R.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:R.flatShading===!0&&R.wireframe===!1,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:te,skinning:T.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:W,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Ie&&R.map.isVideoTexture===!0&&ut.getTransfer(R.map.colorSpace)===pt,decodeVideoTextureEmissive:ye&&R.emissiveMap.isVideoTexture===!0&&ut.getTransfer(R.emissiveMap.colorSpace)===pt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===en,flipSided:R.side===sn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Ae&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&R.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function p(R){let y=[];if(R.shaderID?y.push(R.shaderID):(y.push(R.customVertexShaderID),y.push(R.customFragmentShaderID)),R.defines!==void 0)for(let b in R.defines)y.push(b),y.push(R.defines[b]);return R.isRawShaderMaterial===!1&&(x(y,R),M(y,R),y.push(i.outputColorSpace)),y.push(R.customProgramCacheKey),y.join()}function x(R,y){R.push(y.precision),R.push(y.outputColorSpace),R.push(y.envMapMode),R.push(y.envMapCubeUVHeight),R.push(y.mapUv),R.push(y.alphaMapUv),R.push(y.lightMapUv),R.push(y.aoMapUv),R.push(y.bumpMapUv),R.push(y.normalMapUv),R.push(y.displacementMapUv),R.push(y.emissiveMapUv),R.push(y.metalnessMapUv),R.push(y.roughnessMapUv),R.push(y.anisotropyMapUv),R.push(y.clearcoatMapUv),R.push(y.clearcoatNormalMapUv),R.push(y.clearcoatRoughnessMapUv),R.push(y.iridescenceMapUv),R.push(y.iridescenceThicknessMapUv),R.push(y.sheenColorMapUv),R.push(y.sheenRoughnessMapUv),R.push(y.specularMapUv),R.push(y.specularColorMapUv),R.push(y.specularIntensityMapUv),R.push(y.transmissionMapUv),R.push(y.thicknessMapUv),R.push(y.combine),R.push(y.fogExp2),R.push(y.sizeAttenuation),R.push(y.morphTargetsCount),R.push(y.morphAttributeCount),R.push(y.numDirLights),R.push(y.numPointLights),R.push(y.numSpotLights),R.push(y.numSpotLightMaps),R.push(y.numHemiLights),R.push(y.numRectAreaLights),R.push(y.numDirLightShadows),R.push(y.numPointLightShadows),R.push(y.numSpotLightShadows),R.push(y.numSpotLightShadowsWithMaps),R.push(y.numLightProbes),R.push(y.shadowMapType),R.push(y.toneMapping),R.push(y.numClippingPlanes),R.push(y.numClipIntersection),R.push(y.depthPacking)}function M(R,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),R.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),R.push(a.mask)}function _(R){let y=g[R.type],b;if(y){let E=Ri[y];b=pl.clone(E.uniforms)}else b=R.uniforms;return b}function S(R,y){let b;for(let E=0,T=h.length;E<T;E++){let P=h[E];if(P.cacheKey===y){b=P,++b.usedTimes;break}}return b===void 0&&(b=new py(i,y,R,r),h.push(b)),b}function w(R){if(--R.usedTimes===0){let y=h.indexOf(R);h[y]=h[h.length-1],h.pop(),R.destroy()}}function I(R){c.remove(R)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:w,releaseShaderCache:I,programs:h,dispose:L}}function xy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function vy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function zd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||vy),n.length>1&&n.sort(f||zd),s.length>1&&s.sort(f||zd)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function yy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Vd,i.set(n,[o])):s>=r.length?(o=new Vd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _y(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new ze};break;case"SpotLight":t={position:new z,direction:new z,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function My(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var by=0;function Ey(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Sy(i){let e=new _y,t=My(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new We,o=new We;function a(l){let h=0,u=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,x=0,M=0,_=0,S=0,w=0,I=0;l.sort(Ey);for(let R=0,y=l.length;R<y;R++){let b=l[R],E=b.color,T=b.intensity,P=b.distance,O=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=E.r*T,u+=E.g*T,f+=E.b*T;else if(b.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(b.sh.coefficients[N],T);I++}else if(b.isDirectionalLight){let N=e.get(b);if(N.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let D=b.shadow,A=t.get(b);A.shadowIntensity=D.intensity,A.shadowBias=D.bias,A.shadowNormalBias=D.normalBias,A.shadowRadius=D.radius,A.shadowMapSize=D.mapSize,n.directionalShadow[d]=A,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=b.shadow.matrix,x++}n.directional[d]=N,d++}else if(b.isSpotLight){let N=e.get(b);N.position.setFromMatrixPosition(b.matrixWorld),N.color.copy(E).multiplyScalar(T),N.distance=P,N.coneCos=Math.cos(b.angle),N.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),N.decay=b.decay,n.spot[v]=N;let D=b.shadow;if(b.map&&(n.spotLightMap[S]=b.map,S++,D.updateMatrices(b),b.castShadow&&w++),n.spotLightMatrix[v]=D.matrix,b.castShadow){let A=t.get(b);A.shadowIntensity=D.intensity,A.shadowBias=D.bias,A.shadowNormalBias=D.normalBias,A.shadowRadius=D.radius,A.shadowMapSize=D.mapSize,n.spotShadow[v]=A,n.spotShadowMap[v]=O,_++}v++}else if(b.isRectAreaLight){let N=e.get(b);N.color.copy(E).multiplyScalar(T),N.halfWidth.set(b.width*.5,0,0),N.halfHeight.set(0,b.height*.5,0),n.rectArea[m]=N,m++}else if(b.isPointLight){let N=e.get(b);if(N.color.copy(b.color).multiplyScalar(b.intensity),N.distance=b.distance,N.decay=b.decay,b.castShadow){let D=b.shadow,A=t.get(b);A.shadowIntensity=D.intensity,A.shadowBias=D.bias,A.shadowNormalBias=D.normalBias,A.shadowRadius=D.radius,A.shadowMapSize=D.mapSize,A.shadowCameraNear=D.camera.near,A.shadowCameraFar=D.camera.far,n.pointShadow[g]=A,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=b.shadow.matrix,M++}n.point[g]=N,g++}else if(b.isHemisphereLight){let N=e.get(b);N.skyColor.copy(b.color).multiplyScalar(T),N.groundColor.copy(b.groundColor).multiplyScalar(T),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==x||L.numPointShadows!==M||L.numSpotShadows!==_||L.numSpotMaps!==S||L.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=I,L.directionalLength=d,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=x,L.numPointShadows=M,L.numSpotShadows=_,L.numSpotMaps=S,L.numLightProbes=I,n.version=by++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let M=l[p];if(M.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(M.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Gd(i){let e=new Sy(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function wy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Gd(i),e.set(s,[a])):r>=o.length?(a=new Gd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ay=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ry(i,e,t){let n=new Pr,s=new pe,r=new pe,o=new at,a=new ac({depthPacking:sd}),c=new cc,l={},h=t.maxTextureSize,u={[Hi]:sn,[sn]:Hi,[en]:en},f=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Ty,fragmentShader:Ay}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ke(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xo;let p=this.type;this.render=function(w,I,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let R=i.getRenderTarget(),y=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),E=i.state;E.setBlending(Xi),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let T=p!==Ti&&this.type===Ti,P=p===Ti&&this.type!==Ti;for(let O=0,N=w.length;O<N;O++){let D=w[O],A=D.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let F=A.getFrameExtents();if(s.multiply(F),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,A.mapSize.y=r.y)),A.map===null||T===!0||P===!0){let B=this.type!==Ti?{minFilter:Un,magFilter:Un}:{};A.map!==null&&A.map.dispose(),A.map=new Fn(s.x,s.y,B),A.map.texture.name=D.name+".shadowMap",A.camera.updateProjectionMatrix()}i.setRenderTarget(A.map),i.clear();let C=A.getViewportCount();for(let B=0;B<C;B++){let W=A.getViewport(B);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),E.viewport(o),A.updateMatrices(D,B),n=A.getFrustum(),_(I,L,A.camera,D,this.type)}A.isPointLightShadow!==!0&&this.type===Ti&&x(A,L),A.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(R,y,b)};function x(w,I){let L=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Fn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(I,null,L,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(I,null,L,d,v,null)}function M(w,I,L,R){let y=null,b=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(b!==void 0)y=b;else if(y=L.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let E=y.uuid,T=I.uuid,P=l[E];P===void 0&&(P={},l[E]=P);let O=P[T];O===void 0&&(O=y.clone(),P[T]=O,I.addEventListener("dispose",S)),y=O}if(y.visible=I.visible,y.wireframe=I.wireframe,R===Ti?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:u[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let E=i.properties.get(y);E.light=L}return y}function _(w,I,L,R,y){if(w.visible===!1)return;if(w.layers.test(I.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Ti)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let T=e.update(w),P=w.material;if(Array.isArray(P)){let O=T.groups;for(let N=0,D=O.length;N<D;N++){let A=O[N],F=P[A.materialIndex];if(F&&F.visible){let C=M(w,F,R,y);w.onBeforeShadow(i,w,I,L,T,C,A),i.renderBufferDirect(L,null,T,C,w,A),w.onAfterShadow(i,w,I,L,T,C,A)}}}else if(P.visible){let O=M(w,P,R,y);w.onBeforeShadow(i,w,I,L,T,O,null),i.renderBufferDirect(L,null,T,O,w,null),w.onAfterShadow(i,w,I,L,T,O,null)}}let E=w.children;for(let T=0,P=E.length;T<P;T++)_(E[T],I,L,R,y)}function S(w){w.target.removeEventListener("dispose",S);for(let L in l){let R=l[L],y=w.target.uuid;y in R&&(R[y].dispose(),delete R[y])}}}var Cy={[_c]:Mc,[bc]:wc,[Ec]:Tc,[Us]:Sc,[Mc]:_c,[wc]:bc,[Tc]:Ec,[Sc]:Us};function Iy(i,e){function t(){let Y=!1,me=new at,Ee=null,Le=new at(0,0,0,0);return{setMask:function(xe){Ee!==xe&&!Y&&(i.colorMask(xe,xe,xe,xe),Ee=xe)},setLocked:function(xe){Y=xe},setClear:function(xe,fe,Ae,Ce,Ge){Ge===!0&&(xe*=Ce,fe*=Ce,Ae*=Ce),me.set(xe,fe,Ae,Ce),Le.equals(me)===!1&&(i.clearColor(xe,fe,Ae,Ce),Le.copy(me))},reset:function(){Y=!1,Ee=null,Le.set(-1,0,0,0)}}}function n(){let Y=!1,me=!1,Ee=null,Le=null,xe=null;return{setReversed:function(fe){if(me!==fe){let Ae=e.get("EXT_clip_control");fe?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),me=fe;let Ce=xe;xe=null,this.setClear(Ce)}},getReversed:function(){return me},setTest:function(fe){fe?Z(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(fe){Ee!==fe&&!Y&&(i.depthMask(fe),Ee=fe)},setFunc:function(fe){if(me&&(fe=Cy[fe]),Le!==fe){switch(fe){case _c:i.depthFunc(i.NEVER);break;case Mc:i.depthFunc(i.ALWAYS);break;case bc:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case Ec:i.depthFunc(i.EQUAL);break;case Sc:i.depthFunc(i.GEQUAL);break;case wc:i.depthFunc(i.GREATER);break;case Tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=fe}},setLocked:function(fe){Y=fe},setClear:function(fe){xe!==fe&&(me&&(fe=1-fe),i.clearDepth(fe),xe=fe)},reset:function(){Y=!1,Ee=null,Le=null,xe=null,me=!1}}}function s(){let Y=!1,me=null,Ee=null,Le=null,xe=null,fe=null,Ae=null,Ce=null,Ge=null;return{setTest:function(Ze){Y||(Ze?Z(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(Ze){me!==Ze&&!Y&&(i.stencilMask(Ze),me=Ze)},setFunc:function(Ze,St,Ut){(Ee!==Ze||Le!==St||xe!==Ut)&&(i.stencilFunc(Ze,St,Ut),Ee=Ze,Le=St,xe=Ut)},setOp:function(Ze,St,Ut){(fe!==Ze||Ae!==St||Ce!==Ut)&&(i.stencilOp(Ze,St,Ut),fe=Ze,Ae=St,Ce=Ut)},setLocked:function(Ze){Y=Ze},setClear:function(Ze){Ge!==Ze&&(i.clearStencil(Ze),Ge=Ze)},reset:function(){Y=!1,me=null,Ee=null,Le=null,xe=null,fe=null,Ae=null,Ce=null,Ge=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,M=null,_=null,S=null,w=null,I=new ze(0,0,0),L=0,R=!1,y=null,b=null,E=null,T=null,P=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,D=0,A=i.getParameter(i.VERSION);A.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(A)[1]),N=D>=1):A.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),N=D>=2);let F=null,C={},B=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),G=new at().fromArray(B),q=new at().fromArray(W);function J(Y,me,Ee,Le){let xe=new Uint8Array(4),fe=i.createTexture();i.bindTexture(Y,fe),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<Ee;Ae++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(me+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return fe}let X={};X[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(Us),de(!1),ue(Dh),Z(i.CULL_FACE),he(Xi);function Z(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function te(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function se(Y,me){return u[Y]!==me?(i.bindFramebuffer(Y,me),u[Y]=me,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function ve(Y,me){let Ee=d,Le=!1;if(Y){Ee=f.get(me),Ee===void 0&&(Ee=[],f.set(me,Ee));let xe=Y.textures;if(Ee.length!==xe.length||Ee[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Ae=xe.length;fe<Ae;fe++)Ee[fe]=i.COLOR_ATTACHMENT0+fe;Ee.length=xe.length,Le=!0}}else Ee[0]!==i.BACK&&(Ee[0]=i.BACK,Le=!0);Le&&i.drawBuffers(Ee)}function Ie(Y){return g!==Y?(i.useProgram(Y),g=Y,!0):!1}let Xe={[ds]:i.FUNC_ADD,[Pf]:i.FUNC_SUBTRACT,[Lf]:i.FUNC_REVERSE_SUBTRACT};Xe[Df]=i.MIN,Xe[Uf]=i.MAX;let V={[Ff]:i.ZERO,[Nf]:i.ONE,[Bf]:i.SRC_COLOR,[qa]:i.SRC_ALPHA,[Gf]:i.SRC_ALPHA_SATURATE,[zf]:i.DST_COLOR,[kf]:i.DST_ALPHA,[Of]:i.ONE_MINUS_SRC_COLOR,[Ya]:i.ONE_MINUS_SRC_ALPHA,[Vf]:i.ONE_MINUS_DST_COLOR,[Hf]:i.ONE_MINUS_DST_ALPHA,[Wf]:i.CONSTANT_COLOR,[Xf]:i.ONE_MINUS_CONSTANT_COLOR,[qf]:i.CONSTANT_ALPHA,[Yf]:i.ONE_MINUS_CONSTANT_ALPHA};function he(Y,me,Ee,Le,xe,fe,Ae,Ce,Ge,Ze){if(Y===Xi){v===!0&&(te(i.BLEND),v=!1);return}if(v===!1&&(Z(i.BLEND),v=!0),Y!==If){if(Y!==m||Ze!==R){if((p!==ds||_!==ds)&&(i.blendEquation(i.FUNC_ADD),p=ds,_=ds),Ze)switch(Y){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFunc(i.ONE,i.ONE);break;case Uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}x=null,M=null,S=null,w=null,I.set(0,0,0),L=0,m=Y,R=Ze}return}xe=xe||me,fe=fe||Ee,Ae=Ae||Le,(me!==p||xe!==_)&&(i.blendEquationSeparate(Xe[me],Xe[xe]),p=me,_=xe),(Ee!==x||Le!==M||fe!==S||Ae!==w)&&(i.blendFuncSeparate(V[Ee],V[Le],V[fe],V[Ae]),x=Ee,M=Le,S=fe,w=Ae),(Ce.equals(I)===!1||Ge!==L)&&(i.blendColor(Ce.r,Ce.g,Ce.b,Ge),I.copy(Ce),L=Ge),m=Y,R=!1}function ae(Y,me){Y.side===en?te(i.CULL_FACE):Z(i.CULL_FACE);let Ee=Y.side===sn;me&&(Ee=!Ee),de(Ee),Y.blending===Ds&&Y.transparent===!1?he(Xi):he(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Le=Y.stencilWrite;a.setTest(Le),Le&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ye(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(Y){y!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),y=Y)}function ue(Y){Y!==Af?(Z(i.CULL_FACE),Y!==b&&(Y===Dh?i.cullFace(i.BACK):Y===Rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),b=Y}function Te(Y){Y!==E&&(N&&i.lineWidth(Y),E=Y)}function ye(Y,me,Ee){Y?(Z(i.POLYGON_OFFSET_FILL),(T!==me||P!==Ee)&&(i.polygonOffset(me,Ee),T=me,P=Ee)):te(i.POLYGON_OFFSET_FILL)}function _e(Y){Y?Z(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function qe(Y){Y===void 0&&(Y=i.TEXTURE0+O-1),F!==Y&&(i.activeTexture(Y),F=Y)}function Ve(Y,me,Ee){Ee===void 0&&(F===null?Ee=i.TEXTURE0+O-1:Ee=F);let Le=C[Ee];Le===void 0&&(Le={type:void 0,texture:void 0},C[Ee]=Le),(Le.type!==Y||Le.texture!==me)&&(F!==Ee&&(i.activeTexture(Ee),F=Ee),i.bindTexture(Y,me||X[Y]),Le.type=Y,Le.texture=me)}function H(){let Y=C[F];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function U(){try{i.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ee(){try{i.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Me(){try{i.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function re(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function we(){try{i.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ce(){try{i.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function oe(){try{i.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Q(){try{i.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function le(Y){G.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),G.copy(Y))}function ge(Y){q.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),q.copy(Y))}function Se(Y,me){let Ee=l.get(me);Ee===void 0&&(Ee=new WeakMap,l.set(me,Ee));let Le=Ee.get(Y);Le===void 0&&(Le=i.getUniformBlockIndex(me,Y.name),Ee.set(Y,Le))}function be(Y,me){let Le=l.get(me).get(Y);c.get(me)!==Le&&(i.uniformBlockBinding(me,Le,Y.__bindingPointIndex),c.set(me,Le))}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},F=null,C={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,M=null,_=null,S=null,w=null,I=new ze(0,0,0),L=0,R=!1,y=null,b=null,E=null,T=null,P=null,G.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:te,bindFramebuffer:se,drawBuffers:ve,useProgram:Ie,setBlending:he,setMaterial:ae,setFlipSided:de,setCullFace:ue,setLineWidth:Te,setPolygonOffset:ye,setScissorTest:_e,activeTexture:qe,bindTexture:Ve,unbindTexture:H,compressedTexImage2D:U,compressedTexImage3D:$,texImage2D:oe,texImage3D:Q,updateUBOMapping:Se,uniformBlockBinding:be,texStorage2D:we,texStorage3D:ce,texSubImage2D:ee,texSubImage3D:Me,compressedTexSubImage2D:re,compressedTexSubImage3D:Be,scissor:le,viewport:ge,reset:Fe}}function Py(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(H,U){return d?new OffscreenCanvas(H,U):wo("canvas")}function v(H,U,$){let ee=1,Me=Ve(H);if((Me.width>$||Me.height>$)&&(ee=$/Math.max(Me.width,Me.height)),ee<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let re=Math.floor(ee*Me.width),Be=Math.floor(ee*Me.height);u===void 0&&(u=g(re,Be));let we=U?g(re,Be):u;return we.width=re,we.height=Be,we.getContext("2d").drawImage(H,0,0,re,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+re+"x"+Be+")."),we}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),H;return H}function m(H){return H.generateMipmaps}function p(H){i.generateMipmap(H)}function x(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(H,U,$,ee,Me=!1){if(H!==null){if(i[H]!==void 0)return i[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let re=U;if(U===i.RED&&($===i.FLOAT&&(re=i.R32F),$===i.HALF_FLOAT&&(re=i.R16F),$===i.UNSIGNED_BYTE&&(re=i.R8)),U===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.R8UI),$===i.UNSIGNED_SHORT&&(re=i.R16UI),$===i.UNSIGNED_INT&&(re=i.R32UI),$===i.BYTE&&(re=i.R8I),$===i.SHORT&&(re=i.R16I),$===i.INT&&(re=i.R32I)),U===i.RG&&($===i.FLOAT&&(re=i.RG32F),$===i.HALF_FLOAT&&(re=i.RG16F),$===i.UNSIGNED_BYTE&&(re=i.RG8)),U===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.RG8UI),$===i.UNSIGNED_SHORT&&(re=i.RG16UI),$===i.UNSIGNED_INT&&(re=i.RG32UI),$===i.BYTE&&(re=i.RG8I),$===i.SHORT&&(re=i.RG16I),$===i.INT&&(re=i.RG32I)),U===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.RGB8UI),$===i.UNSIGNED_SHORT&&(re=i.RGB16UI),$===i.UNSIGNED_INT&&(re=i.RGB32UI),$===i.BYTE&&(re=i.RGB8I),$===i.SHORT&&(re=i.RGB16I),$===i.INT&&(re=i.RGB32I)),U===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),$===i.UNSIGNED_INT&&(re=i.RGBA32UI),$===i.BYTE&&(re=i.RGBA8I),$===i.SHORT&&(re=i.RGBA16I),$===i.INT&&(re=i.RGBA32I)),U===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),U===i.RGBA){let Be=Me?Eo:ut.getTransfer(ee);$===i.FLOAT&&(re=i.RGBA32F),$===i.HALF_FLOAT&&(re=i.RGBA16F),$===i.UNSIGNED_BYTE&&(re=Be===pt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function _(H,U){let $;return H?U===null||U===gs||U===Br?$=i.DEPTH24_STENCIL8:U===mi?$=i.DEPTH32F_STENCIL8:U===Nr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===gs||U===Br?$=i.DEPTH_COMPONENT24:U===mi?$=i.DEPTH_COMPONENT32F:U===Nr&&($=i.DEPTH_COMPONENT16),$}function S(H,U){return m(H)===!0||H.isFramebufferTexture&&H.minFilter!==Un&&H.minFilter!==bt?Math.log2(Math.max(U.width,U.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?U.mipmaps.length:1}function w(H){let U=H.target;U.removeEventListener("dispose",w),L(U),U.isVideoTexture&&h.delete(U)}function I(H){let U=H.target;U.removeEventListener("dispose",I),y(U)}function L(H){let U=n.get(H);if(U.__webglInit===void 0)return;let $=H.source,ee=f.get($);if(ee){let Me=ee[U.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&R(H),Object.keys(ee).length===0&&f.delete($)}n.remove(H)}function R(H){let U=n.get(H);i.deleteTexture(U.__webglTexture);let $=H.source,ee=f.get($);delete ee[U.__cacheKey],o.memory.textures--}function y(H){let U=n.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),n.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(U.__webglFramebuffer[ee]))for(let Me=0;Me<U.__webglFramebuffer[ee].length;Me++)i.deleteFramebuffer(U.__webglFramebuffer[ee][Me]);else i.deleteFramebuffer(U.__webglFramebuffer[ee]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[ee])}else{if(Array.isArray(U.__webglFramebuffer))for(let ee=0;ee<U.__webglFramebuffer.length;ee++)i.deleteFramebuffer(U.__webglFramebuffer[ee]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let ee=0;ee<U.__webglColorRenderbuffer.length;ee++)U.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[ee]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let $=H.textures;for(let ee=0,Me=$.length;ee<Me;ee++){let re=n.get($[ee]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove($[ee])}n.remove(H)}let b=0;function E(){b=0}function T(){let H=b;return H>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+s.maxTextures),b+=1,H}function P(H){let U=[];return U.push(H.wrapS),U.push(H.wrapT),U.push(H.wrapR||0),U.push(H.magFilter),U.push(H.minFilter),U.push(H.anisotropy),U.push(H.internalFormat),U.push(H.format),U.push(H.type),U.push(H.generateMipmaps),U.push(H.premultiplyAlpha),U.push(H.flipY),U.push(H.unpackAlignment),U.push(H.colorSpace),U.join()}function O(H,U){let $=n.get(H);if(H.isVideoTexture&&_e(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&$.__version!==H.version){let ee=H.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X($,H,U);return}}else H.isExternalTexture&&($.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+U)}function N(H,U){let $=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&$.__version!==H.version){X($,H,U);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+U)}function D(H,U){let $=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&$.__version!==H.version){X($,H,U);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+U)}function A(H,U){let $=n.get(H);if(H.version>0&&$.__version!==H.version){Z($,H,U);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+U)}let F={[Lt]:i.REPEAT,[fs]:i.CLAMP_TO_EDGE,[Za]:i.MIRRORED_REPEAT},C={[Un]:i.NEAREST,[nd]:i.NEAREST_MIPMAP_NEAREST,[Zo]:i.NEAREST_MIPMAP_LINEAR,[bt]:i.LINEAR,[Pc]:i.LINEAR_MIPMAP_NEAREST,[Dt]:i.LINEAR_MIPMAP_LINEAR},B={[od]:i.NEVER,[fd]:i.ALWAYS,[ad]:i.LESS,[Wh]:i.LEQUAL,[cd]:i.EQUAL,[ud]:i.GEQUAL,[ld]:i.GREATER,[hd]:i.NOTEQUAL};function W(H,U){if(U.type===mi&&e.has("OES_texture_float_linear")===!1&&(U.magFilter===bt||U.magFilter===Pc||U.magFilter===Zo||U.magFilter===Dt||U.minFilter===bt||U.minFilter===Pc||U.minFilter===Zo||U.minFilter===Dt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(H,i.TEXTURE_WRAP_S,F[U.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,F[U.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,F[U.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,C[U.magFilter]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,C[U.minFilter]),U.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,B[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===Un||U.minFilter!==Zo&&U.minFilter!==Dt||U.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||n.get(U).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(H,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy}}}function G(H,U){let $=!1;H.__webglInit===void 0&&(H.__webglInit=!0,U.addEventListener("dispose",w));let ee=U.source,Me=f.get(ee);Me===void 0&&(Me={},f.set(ee,Me));let re=P(U);if(re!==H.__cacheKey){Me[re]===void 0&&(Me[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),Me[re].usedTimes++;let Be=Me[H.__cacheKey];Be!==void 0&&(Me[H.__cacheKey].usedTimes--,Be.usedTimes===0&&R(U)),H.__cacheKey=re,H.__webglTexture=Me[re].texture}return $}function q(H,U,$){return Math.floor(Math.floor(H/$)/U)}function J(H,U,$,ee){let re=H.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,U.width,U.height,$,ee,U.data);else{re.sort((Q,le)=>Q.start-le.start);let Be=0;for(let Q=1;Q<re.length;Q++){let le=re[Be],ge=re[Q],Se=le.start+le.count,be=q(ge.start,U.width,4),Fe=q(le.start,U.width,4);ge.start<=Se+1&&be===Fe&&q(ge.start+ge.count-1,U.width,4)===be?le.count=Math.max(le.count,ge.start+ge.count-le.start):(++Be,re[Be]=ge)}re.length=Be+1;let we=i.getParameter(i.UNPACK_ROW_LENGTH),ce=i.getParameter(i.UNPACK_SKIP_PIXELS),oe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,U.width);for(let Q=0,le=re.length;Q<le;Q++){let ge=re[Q],Se=Math.floor(ge.start/4),be=Math.ceil(ge.count/4),Fe=Se%U.width,Y=Math.floor(Se/U.width),me=be,Ee=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(i.TEXTURE_2D,0,Fe,Y,me,Ee,$,ee,U.data)}H.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,we),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function X(H,U,$){let ee=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(ee=i.TEXTURE_3D);let Me=G(H,U),re=U.source;t.bindTexture(ee,H.__webglTexture,i.TEXTURE0+$);let Be=n.get(re);if(re.version!==Be.__version||Me===!0){t.activeTexture(i.TEXTURE0+$);let we=ut.getPrimaries(ut.workingColorSpace),ce=U.colorSpace===Yi?null:ut.getPrimaries(U.colorSpace),oe=U.colorSpace===Yi||we===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Q=v(U.image,!1,s.maxTextureSize);Q=qe(U,Q);let le=r.convert(U.format,U.colorSpace),ge=r.convert(U.type),Se=M(U.internalFormat,le,ge,U.colorSpace,U.isVideoTexture);W(ee,U);let be,Fe=U.mipmaps,Y=U.isVideoTexture!==!0,me=Be.__version===void 0||Me===!0,Ee=re.dataReady,Le=S(U,Q);if(U.isDepthTexture)Se=_(U.format===Or,U.type),me&&(Y?t.texStorage2D(i.TEXTURE_2D,1,Se,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,Se,Q.width,Q.height,0,le,ge,null));else if(U.isDataTexture)if(Fe.length>0){Y&&me&&t.texStorage2D(i.TEXTURE_2D,Le,Se,Fe[0].width,Fe[0].height);for(let xe=0,fe=Fe.length;xe<fe;xe++)be=Fe[xe],Y?Ee&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,be.width,be.height,le,ge,be.data):t.texImage2D(i.TEXTURE_2D,xe,Se,be.width,be.height,0,le,ge,be.data);U.generateMipmaps=!1}else Y?(me&&t.texStorage2D(i.TEXTURE_2D,Le,Se,Q.width,Q.height),Ee&&J(U,Q,le,ge)):t.texImage2D(i.TEXTURE_2D,0,Se,Q.width,Q.height,0,le,ge,Q.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){Y&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Se,Fe[0].width,Fe[0].height,Q.depth);for(let xe=0,fe=Fe.length;xe<fe;xe++)if(be=Fe[xe],U.format!==ei)if(le!==null)if(Y){if(Ee)if(U.layerUpdates.size>0){let Ae=jh(be.width,be.height,U.format,U.type);for(let Ce of U.layerUpdates){let Ge=be.data.subarray(Ce*Ae/be.data.BYTES_PER_ELEMENT,(Ce+1)*Ae/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ce,be.width,be.height,1,le,Ge)}U.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,be.width,be.height,Q.depth,le,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,Se,be.width,be.height,Q.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,be.width,be.height,Q.depth,le,ge,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,Se,be.width,be.height,Q.depth,0,le,ge,be.data)}else{Y&&me&&t.texStorage2D(i.TEXTURE_2D,Le,Se,Fe[0].width,Fe[0].height);for(let xe=0,fe=Fe.length;xe<fe;xe++)be=Fe[xe],U.format!==ei?le!==null?Y?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,be.width,be.height,le,be.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,Se,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Ee&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,be.width,be.height,le,ge,be.data):t.texImage2D(i.TEXTURE_2D,xe,Se,be.width,be.height,0,le,ge,be.data)}else if(U.isDataArrayTexture)if(Y){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Se,Q.width,Q.height,Q.depth),Ee)if(U.layerUpdates.size>0){let xe=jh(Q.width,Q.height,U.format,U.type);for(let fe of U.layerUpdates){let Ae=Q.data.subarray(fe*xe/Q.data.BYTES_PER_ELEMENT,(fe+1)*xe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,Q.width,Q.height,1,le,ge,Ae)}U.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,le,ge,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,Q.width,Q.height,Q.depth,0,le,ge,Q.data);else if(U.isData3DTexture)Y?(me&&t.texStorage3D(i.TEXTURE_3D,Le,Se,Q.width,Q.height,Q.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,le,ge,Q.data)):t.texImage3D(i.TEXTURE_3D,0,Se,Q.width,Q.height,Q.depth,0,le,ge,Q.data);else if(U.isFramebufferTexture){if(me)if(Y)t.texStorage2D(i.TEXTURE_2D,Le,Se,Q.width,Q.height);else{let xe=Q.width,fe=Q.height;for(let Ae=0;Ae<Le;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Se,xe,fe,0,le,ge,null),xe>>=1,fe>>=1}}else if(Fe.length>0){if(Y&&me){let xe=Ve(Fe[0]);t.texStorage2D(i.TEXTURE_2D,Le,Se,xe.width,xe.height)}for(let xe=0,fe=Fe.length;xe<fe;xe++)be=Fe[xe],Y?Ee&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,le,ge,be):t.texImage2D(i.TEXTURE_2D,xe,Se,le,ge,be);U.generateMipmaps=!1}else if(Y){if(me){let xe=Ve(Q);t.texStorage2D(i.TEXTURE_2D,Le,Se,xe.width,xe.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,ge,Q)}else t.texImage2D(i.TEXTURE_2D,0,Se,le,ge,Q);m(U)&&p(ee),Be.__version=re.version,U.onUpdate&&U.onUpdate(U)}H.__version=U.version}function Z(H,U,$){if(U.image.length!==6)return;let ee=G(H,U),Me=U.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+$);let re=n.get(Me);if(Me.version!==re.__version||ee===!0){t.activeTexture(i.TEXTURE0+$);let Be=ut.getPrimaries(ut.workingColorSpace),we=U.colorSpace===Yi?null:ut.getPrimaries(U.colorSpace),ce=U.colorSpace===Yi||Be===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let oe=U.isCompressedTexture||U.image[0].isCompressedTexture,Q=U.image[0]&&U.image[0].isDataTexture,le=[];for(let fe=0;fe<6;fe++)!oe&&!Q?le[fe]=v(U.image[fe],!0,s.maxCubemapSize):le[fe]=Q?U.image[fe].image:U.image[fe],le[fe]=qe(U,le[fe]);let ge=le[0],Se=r.convert(U.format,U.colorSpace),be=r.convert(U.type),Fe=M(U.internalFormat,Se,be,U.colorSpace),Y=U.isVideoTexture!==!0,me=re.__version===void 0||ee===!0,Ee=Me.dataReady,Le=S(U,ge);W(i.TEXTURE_CUBE_MAP,U);let xe;if(oe){Y&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Fe,ge.width,ge.height);for(let fe=0;fe<6;fe++){xe=le[fe].mipmaps;for(let Ae=0;Ae<xe.length;Ae++){let Ce=xe[Ae];U.format!==ei?Se!==null?Y?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ae,0,0,Ce.width,Ce.height,Se,Ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ae,Fe,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ae,0,0,Ce.width,Ce.height,Se,be,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ae,Fe,Ce.width,Ce.height,0,Se,be,Ce.data)}}}else{if(xe=U.mipmaps,Y&&me){xe.length>0&&Le++;let fe=Ve(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Fe,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(Q){Y?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,le[fe].width,le[fe].height,Se,be,le[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Fe,le[fe].width,le[fe].height,0,Se,be,le[fe].data);for(let Ae=0;Ae<xe.length;Ae++){let Ge=xe[Ae].image[fe].image;Y?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ae+1,0,0,Ge.width,Ge.height,Se,be,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ae+1,Fe,Ge.width,Ge.height,0,Se,be,Ge.data)}}else{Y?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Se,be,le[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Fe,Se,be,le[fe]);for(let Ae=0;Ae<xe.length;Ae++){let Ce=xe[Ae];Y?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ae+1,0,0,Se,be,Ce.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ae+1,Fe,Se,be,Ce.image[fe])}}}m(U)&&p(i.TEXTURE_CUBE_MAP),re.__version=Me.version,U.onUpdate&&U.onUpdate(U)}H.__version=U.version}function te(H,U,$,ee,Me,re){let Be=r.convert($.format,$.colorSpace),we=r.convert($.type),ce=M($.internalFormat,Be,we,$.colorSpace),oe=n.get(U),Q=n.get($);if(Q.__renderTarget=U,!oe.__hasExternalTextures){let le=Math.max(1,U.width>>re),ge=Math.max(1,U.height>>re);Me===i.TEXTURE_3D||Me===i.TEXTURE_2D_ARRAY?t.texImage3D(Me,re,ce,le,ge,U.depth,0,Be,we,null):t.texImage2D(Me,re,ce,le,ge,0,Be,we,null)}t.bindFramebuffer(i.FRAMEBUFFER,H),ye(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,Me,Q.__webglTexture,0,Te(U)):(Me===i.TEXTURE_2D||Me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,Me,Q.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(H,U,$){if(i.bindRenderbuffer(i.RENDERBUFFER,H),U.depthBuffer){let ee=U.depthTexture,Me=ee&&ee.isDepthTexture?ee.type:null,re=_(U.stencilBuffer,Me),Be=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=Te(U);ye(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,re,U.width,U.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,re,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,re,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,H)}else{let ee=U.textures;for(let Me=0;Me<ee.length;Me++){let re=ee[Me],Be=r.convert(re.format,re.colorSpace),we=r.convert(re.type),ce=M(re.internalFormat,Be,we,re.colorSpace),oe=Te(U);$&&ye(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,ce,U.width,U.height):ye(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,ce,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,ce,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(H,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,H),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(U.depthTexture);ee.__renderTarget=U,(!ee.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),O(U.depthTexture,0);let Me=ee.__webglTexture,re=Te(U);if(U.depthTexture.format===wr)ye(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0);else if(U.depthTexture.format===Or)ye(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function Ie(H){let U=n.get(H),$=H.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==H.depthTexture){let ee=H.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),ee){let Me=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,ee.removeEventListener("dispose",Me)};ee.addEventListener("dispose",Me),U.__depthDisposeCallback=Me}U.__boundDepthTexture=ee}if(H.depthTexture&&!U.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let ee=H.texture.mipmaps;ee&&ee.length>0?ve(U.__webglFramebuffer[0],H):ve(U.__webglFramebuffer,H)}else if($){U.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[ee]),U.__webglDepthbuffer[ee]===void 0)U.__webglDepthbuffer[ee]=i.createRenderbuffer(),se(U.__webglDepthbuffer[ee],H,!1);else{let Me=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=U.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,re)}}else{let ee=H.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=i.createRenderbuffer(),se(U.__webglDepthbuffer,H,!1);else{let Me=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=U.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,re)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(H,U,$){let ee=n.get(H);U!==void 0&&te(ee.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ie(H)}function V(H){let U=H.texture,$=n.get(H),ee=n.get(U);H.addEventListener("dispose",I);let Me=H.textures,re=H.isWebGLCubeRenderTarget===!0,Be=Me.length>1;if(Be||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=U.version,o.memory.textures++),re){$.__webglFramebuffer=[];for(let we=0;we<6;we++)if(U.mipmaps&&U.mipmaps.length>0){$.__webglFramebuffer[we]=[];for(let ce=0;ce<U.mipmaps.length;ce++)$.__webglFramebuffer[we][ce]=i.createFramebuffer()}else $.__webglFramebuffer[we]=i.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){$.__webglFramebuffer=[];for(let we=0;we<U.mipmaps.length;we++)$.__webglFramebuffer[we]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Be)for(let we=0,ce=Me.length;we<ce;we++){let oe=n.get(Me[we]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(H.samples>0&&ye(H)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let we=0;we<Me.length;we++){let ce=Me[we];$.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[we]);let oe=r.convert(ce.format,ce.colorSpace),Q=r.convert(ce.type),le=M(ce.internalFormat,oe,Q,ce.colorSpace,H.isXRRenderTarget===!0),ge=Te(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,le,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,$.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),se($.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),W(i.TEXTURE_CUBE_MAP,U);for(let we=0;we<6;we++)if(U.mipmaps&&U.mipmaps.length>0)for(let ce=0;ce<U.mipmaps.length;ce++)te($.__webglFramebuffer[we][ce],H,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ce);else te($.__webglFramebuffer[we],H,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);m(U)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let we=0,ce=Me.length;we<ce;we++){let oe=Me[we],Q=n.get(oe),le=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(le=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Q.__webglTexture),W(le,oe),te($.__webglFramebuffer,H,oe,i.COLOR_ATTACHMENT0+we,le,0),m(oe)&&p(le)}t.unbindTexture()}else{let we=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(we=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,ee.__webglTexture),W(we,U),U.mipmaps&&U.mipmaps.length>0)for(let ce=0;ce<U.mipmaps.length;ce++)te($.__webglFramebuffer[ce],H,U,i.COLOR_ATTACHMENT0,we,ce);else te($.__webglFramebuffer,H,U,i.COLOR_ATTACHMENT0,we,0);m(U)&&p(we),t.unbindTexture()}H.depthBuffer&&Ie(H)}function he(H){let U=H.textures;for(let $=0,ee=U.length;$<ee;$++){let Me=U[$];if(m(Me)){let re=x(H),Be=n.get(Me).__webglTexture;t.bindTexture(re,Be),p(re),t.unbindTexture()}}}let ae=[],de=[];function ue(H){if(H.samples>0){if(ye(H)===!1){let U=H.textures,$=H.width,ee=H.height,Me=i.COLOR_BUFFER_BIT,re=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(H),we=U.length>1;if(we)for(let oe=0;oe<U.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer);let ce=H.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let oe=0;oe<U.length;oe++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(Me|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(Me|=i.STENCIL_BUFFER_BIT)),we){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[oe]);let Q=n.get(U[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,$,ee,0,0,$,ee,Me,i.NEAREST),c===!0&&(ae.length=0,de.length=0,ae.push(i.COLOR_ATTACHMENT0+oe),H.depthBuffer&&H.resolveDepthBuffer===!1&&(ae.push(re),de.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,de)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let oe=0;oe<U.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,Be.__webglColorRenderbuffer[oe]);let Q=n.get(U[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,Q,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&c){let U=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[U])}}}function Te(H){return Math.min(s.maxSamples,H.samples)}function ye(H){let U=n.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function _e(H){let U=o.render.frame;h.get(H)!==U&&(h.set(H,U),H.update())}function qe(H,U){let $=H.colorSpace,ee=H.format,Me=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||$!==Fs&&$!==Yi&&(ut.getTransfer($)===pt?(ee!==ei||Me!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),U}function Ve(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=E,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=D,this.setTextureCube=A,this.rebindTextures=Xe,this.setupRenderTarget=V,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ye}function Ly(i,e){function t(n,s=Yi){let r,o=ut.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===Dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return i.BYTE;if(n===Oh)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===Lc)return i.INT;if(n===gs)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===zh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===ei)return i.RGBA;if(n===wr)return i.DEPTH_COMPONENT;if(n===Or)return i.DEPTH_STENCIL;if(n===Fc)return i.RED;if(n===Nc)return i.RED_INTEGER;if(n===Gh)return i.RG;if(n===Bc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===Jo||n===$o||n===Ko||n===jo)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kc||n===Hc||n===zc||n===Vc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gc||n===Wc||n===Xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gc||n===Wc)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qc||n===Yc||n===Zc||n===Jc||n===$c||n===Kc||n===jc||n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$c)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===al||n===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ll||n===hl||n===ul||n===fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uy=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Do(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:Dy,fragmentShader:Uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends zi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new uu,p={},x=t.getContextAttributes(),M=null,_=null,S=[],w=[],I=new pe,L=null,R=new zt;R.viewport=new at;let y=new zt;y.viewport=new at;let b=[R,y],E=new yc,T=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=S[X];return Z===void 0&&(Z=new Cr,S[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=S[X];return Z===void 0&&(Z=new Cr,S[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=S[X];return Z===void 0&&(Z=new Cr,S[X]=Z),Z.getHandSpace()};function O(X){let Z=w.indexOf(X.inputSource);if(Z===-1)return;let te=S[Z];te!==void 0&&(te.update(X.inputSource,X.frame,l||o),te.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",D);for(let X=0;X<S.length;X++){let Z=w[X];Z!==null&&(w[X]=null,S[X].disconnect(Z))}T=null,P=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(M),d=null,f=null,u=null,s=null,_=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",N),s.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,se=null,ve=null;x.depth&&(ve=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=x.stencil?Or:wr,se=x.stencil?Br:gs);let Ie={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ie),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Fn(f.textureWidth,f.textureHeight,{format:ei,type:pi,depthTexture:new Lo(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let te={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Fn(d.framebufferWidth,d.framebufferHeight,{format:ei,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(X){for(let Z=0;Z<X.removed.length;Z++){let te=X.removed[Z],se=w.indexOf(te);se>=0&&(w[se]=null,S[se].disconnect(te))}for(let Z=0;Z<X.added.length;Z++){let te=X.added[Z],se=w.indexOf(te);if(se===-1){for(let Ie=0;Ie<S.length;Ie++)if(Ie>=w.length){w.push(te),se=Ie;break}else if(w[Ie]===null){w[Ie]=te,se=Ie;break}if(se===-1)break}let ve=S[se];ve&&ve.connect(te)}}let A=new z,F=new z;function C(X,Z,te){A.setFromMatrixPosition(Z.matrixWorld),F.setFromMatrixPosition(te.matrixWorld);let se=A.distanceTo(F),ve=Z.projectionMatrix.elements,Ie=te.projectionMatrix.elements,Xe=ve[14]/(ve[10]-1),V=ve[14]/(ve[10]+1),he=(ve[9]+1)/ve[5],ae=(ve[9]-1)/ve[5],de=(ve[8]-1)/ve[0],ue=(Ie[8]+1)/Ie[0],Te=Xe*de,ye=Xe*ue,_e=se/(-de+ue),qe=_e*-de;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(qe),X.translateZ(_e),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ve[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Ve=Xe+_e,H=V+_e,U=Te-qe,$=ye+(se-qe),ee=he*V/H*Ve,Me=ae*V/H*Ve;X.projectionMatrix.makePerspective(U,$,ee,Me,Ve,H),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function B(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Z=X.near,te=X.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(te=m.depthFar)),E.near=y.near=R.near=Z,E.far=y.far=R.far=te,(T!==E.near||P!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),T=E.near,P=E.far),E.layers.mask=X.layers.mask|6,R.layers.mask=E.layers.mask&3,y.layers.mask=E.layers.mask&5;let se=X.parent,ve=E.cameras;B(E,se);for(let Ie=0;Ie<ve.length;Ie++)B(ve[Ie],se);ve.length===2?C(E,R,y):E.projectionMatrix.copy(R.projectionMatrix),W(X,E,se)};function W(X,Z,te){te===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(te.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Tr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(X){return p[X]};let G=null;function q(X,Z){if(h=Z.getViewerPose(l||o),g=Z,h!==null){let te=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let se=!1;te.length!==E.cameras.length&&(E.cameras.length=0,se=!0);for(let V=0;V<te.length;V++){let he=te[V],ae=null;if(d!==null)ae=d.getViewport(he);else{let ue=u.getViewSubImage(f,he);ae=ue.viewport,V===0&&(e.setRenderTargetTextures(_,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(_))}let de=b[V];de===void 0&&(de=new zt,de.layers.enable(V),de.viewport=new at,b[V]=de),de.matrix.fromArray(he.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(he.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(ae.x,ae.y,ae.width,ae.height),V===0&&(E.matrix.copy(de.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),se===!0&&E.cameras.push(de)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let V=u.getDepthInformation(te[0]);V&&V.isValid&&V.texture&&m.init(V,s.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let V=0;V<te.length;V++){let he=te[V].camera;if(he){let ae=p[he];ae||(ae=new Do,p[he]=ae);let de=u.getCameraImage(he);ae.sourceTexture=de}}}}for(let te=0;te<S.length;te++){let se=w[te],ve=S[te];se!==null&&ve!==void 0&&ve.update(se,Z,l||o)}G&&G(X,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let J=new Wd;J.setAnimationLoop(q),this.setAnimationLoop=function(X){G=X},this.dispose=function(){}}},Js=new dn,Fy=new We;function Ny(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),M=x.envMap,_=x.envMapRotation;M&&(m.envMap.value=M,Js.copy(_),Js.x*=-1,Js.y*=-1,Js.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),m.envMapRotation.value.setFromMatrix4(Fy.makeRotationFromEuler(Js)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function By(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){let _=M.program;n.uniformBlockBinding(x,_)}function l(x,M){let _=s[x.id];_===void 0&&(g(x),_=h(x),s[x.id]=_,x.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(x,S);let w=e.render.frame;r[x.id]!==w&&(f(x),r[x.id]=w)}function h(x){let M=u();x.__bindingPointIndex=M;let _=i.createBuffer(),S=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let M=s[x.id],_=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,I=_.length;w<I;w++){let L=Array.isArray(_[w])?_[w]:[_[w]];for(let R=0,y=L.length;R<y;R++){let b=L[R];if(d(b,w,R,S)===!0){let E=b.__offset,T=Array.isArray(b.value)?b.value:[b.value],P=0;for(let O=0;O<T.length;O++){let N=T[O],D=v(N);typeof N=="number"||typeof N=="boolean"?(b.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,E+P,b.__data)):N.isMatrix3?(b.__data[0]=N.elements[0],b.__data[1]=N.elements[1],b.__data[2]=N.elements[2],b.__data[3]=0,b.__data[4]=N.elements[3],b.__data[5]=N.elements[4],b.__data[6]=N.elements[5],b.__data[7]=0,b.__data[8]=N.elements[6],b.__data[9]=N.elements[7],b.__data[10]=N.elements[8],b.__data[11]=0):(N.toArray(b.__data,P),P+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,M,_,S){let w=x.value,I=M+"_"+_;if(S[I]===void 0)return typeof w=="number"||typeof w=="boolean"?S[I]=w:S[I]=w.clone(),!0;{let L=S[I];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return S[I]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(x){let M=x.uniforms,_=0,S=16;for(let I=0,L=M.length;I<L;I++){let R=Array.isArray(M[I])?M[I]:[M[I]];for(let y=0,b=R.length;y<b;y++){let E=R[y],T=Array.isArray(E.value)?E.value:[E.value];for(let P=0,O=T.length;P<O;P++){let N=T[P],D=v(N),A=_%S,F=A%D.boundary,C=A+F;_+=F,C!==0&&S-C<D.storage&&(_+=S-C),E.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=_,_+=D.storage}}}let w=_%S;return w>0&&(_+=S-w),x.__size=_,x.__cache={},this}function v(x){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){let M=x.target;M.removeEventListener("dispose",m);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var vl=class{constructor(e={}){let{canvas:t=dd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=Mt;let w=0,I=0,L=null,R=-1,y=null,b=new at,E=new at,T=null,P=new ze(0),O=0,N=t.width,D=t.height,A=1,F=null,C=null,B=new at(0,0,N,D),W=new at(0,0,N,D),G=!1,q=new Pr,J=!1,X=!1,Z=new We,te=new z,se=new at,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Xe(){return L===null?A:1}let V=n;function he(k,K){return t.getContext(k,K)}try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",xe,!1),V===null){let K="webgl2";if(V=he(K,k),V===null)throw he(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let ae,de,ue,Te,ye,_e,qe,Ve,H,U,$,ee,Me,re,Be,we,ce,oe,Q,le,ge,Se,be,Fe;function Y(){ae=new tv(V),ae.init(),Se=new Ly(V,ae),de=new Zx(V,ae,e,Se),ue=new Iy(V,ae),de.reversedDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),Te=new sv(V),ye=new xy,_e=new Py(V,ae,ue,ye,de,Se,Te),qe=new $x(_),Ve=new ev(_),H=new hg(V),be=new qx(V,H),U=new nv(V,H,Te,be),$=new ov(V,U,H,Te),Q=new rv(V,de,_e),we=new Jx(ye),ee=new gy(_,qe,Ve,ae,de,be,we),Me=new Ny(_,ye),re=new yy,Be=new wy(ae),oe=new Xx(_,qe,Ve,ue,$,d,c),ce=new Ry(_,$,de),Fe=new By(V,Te,de,ue),le=new Yx(V,ae,Te),ge=new iv(V,ae,Te),Te.programs=ee.programs,_.capabilities=de,_.extensions=ae,_.properties=ye,_.renderLists=re,_.shadowMap=ce,_.state=ue,_.info=Te}Y();let me=new fu(_,V);this.xr=me,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let k=ae.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=ae.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(k){k!==void 0&&(A=k,this.setSize(N,D,!1))},this.getSize=function(k){return k.set(N,D)},this.setSize=function(k,K,ne=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=k,D=K,t.width=Math.floor(k*A),t.height=Math.floor(K*A),ne===!0&&(t.style.width=k+"px",t.style.height=K+"px"),this.setViewport(0,0,k,K)},this.getDrawingBufferSize=function(k){return k.set(N*A,D*A).floor()},this.setDrawingBufferSize=function(k,K,ne){N=k,D=K,A=ne,t.width=Math.floor(k*ne),t.height=Math.floor(K*ne),this.setViewport(0,0,k,K)},this.getCurrentViewport=function(k){return k.copy(b)},this.getViewport=function(k){return k.copy(B)},this.setViewport=function(k,K,ne,ie){k.isVector4?B.set(k.x,k.y,k.z,k.w):B.set(k,K,ne,ie),ue.viewport(b.copy(B).multiplyScalar(A).round())},this.getScissor=function(k){return k.copy(W)},this.setScissor=function(k,K,ne,ie){k.isVector4?W.set(k.x,k.y,k.z,k.w):W.set(k,K,ne,ie),ue.scissor(E.copy(W).multiplyScalar(A).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(k){ue.setScissorTest(G=k)},this.setOpaqueSort=function(k){F=k},this.setTransparentSort=function(k){C=k},this.getClearColor=function(k){return k.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(k=!0,K=!0,ne=!0){let ie=0;if(k){let j=!1;if(L!==null){let Re=L.texture.format;j=Re===Oc||Re===Bc||Re===Nc}if(j){let Re=L.texture.type,Ue=Re===pi||Re===gs||Re===Nr||Re===Br||Re===Dc||Re===Uc,He=oe.getClearColor(),Oe=oe.getClearAlpha(),$e=He.r,je=He.g,Ye=He.b;Ue?(g[0]=$e,g[1]=je,g[2]=Ye,g[3]=Oe,V.clearBufferuiv(V.COLOR,0,g)):(v[0]=$e,v[1]=je,v[2]=Ye,v[3]=Oe,V.clearBufferiv(V.COLOR,0,v))}else ie|=V.COLOR_BUFFER_BIT}K&&(ie|=V.DEPTH_BUFFER_BIT),ne&&(ie|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),oe.dispose(),re.dispose(),Be.dispose(),ye.dispose(),qe.dispose(),Ve.dispose(),$.dispose(),be.dispose(),Fe.dispose(),ee.dispose(),me.dispose(),me.removeEventListener("sessionstart",Ut),me.removeEventListener("sessionend",ci),Zn.stop()};function Ee(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let k=Te.autoReset,K=ce.enabled,ne=ce.autoUpdate,ie=ce.needsUpdate,j=ce.type;Y(),Te.autoReset=k,ce.enabled=K,ce.autoUpdate=ne,ce.needsUpdate=ie,ce.type=j}function xe(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function fe(k){let K=k.target;K.removeEventListener("dispose",fe),Ae(K)}function Ae(k){Ce(k),ye.remove(k)}function Ce(k){let K=ye.get(k).programs;K!==void 0&&(K.forEach(function(ne){ee.releaseProgram(ne)}),k.isShaderMaterial&&ee.releaseShaderCache(k))}this.renderBufferDirect=function(k,K,ne,ie,j,Re){K===null&&(K=ve);let Ue=j.isMesh&&j.matrixWorld.determinant()<0,He=Rm(k,K,ne,ie,j);ue.setMaterial(ie,Ue);let Oe=ne.index,$e=1;if(ie.wireframe===!0){if(Oe=U.getWireframeAttribute(ne),Oe===void 0)return;$e=2}let je=ne.drawRange,Ye=ne.attributes.position,ct=je.start*$e,gt=(je.start+je.count)*$e;Re!==null&&(ct=Math.max(ct,Re.start*$e),gt=Math.min(gt,(Re.start+Re.count)*$e)),Oe!==null?(ct=Math.max(ct,0),gt=Math.min(gt,Oe.count)):Ye!=null&&(ct=Math.max(ct,0),gt=Math.min(gt,Ye.count));let Ht=gt-ct;if(Ht<0||Ht===1/0)return;be.setup(j,ie,He,ne,Oe);let At,_t=le;if(Oe!==null&&(At=H.get(Oe),_t=ge,_t.setIndex(At)),j.isMesh)ie.wireframe===!0?(ue.setLineWidth(ie.wireframeLinewidth*Xe()),_t.setMode(V.LINES)):_t.setMode(V.TRIANGLES);else if(j.isLine){let Je=ie.linewidth;Je===void 0&&(Je=1),ue.setLineWidth(Je*Xe()),j.isLineSegments?_t.setMode(V.LINES):j.isLineLoop?_t.setMode(V.LINE_LOOP):_t.setMode(V.LINE_STRIP)}else j.isPoints?_t.setMode(V.POINTS):j.isSprite&&_t.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))_t.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Je=j._multiDrawStarts,Ft=j._multiDrawCounts,dt=j._multiDrawCount,Hn=Oe?H.get(Oe).bytesPerElement:1,lr=ye.get(ie).currentProgram.getUniforms();for(let zn=0;zn<dt;zn++)lr.setValue(V,"_gl_DrawID",zn),_t.render(Je[zn]/Hn,Ft[zn])}else if(j.isInstancedMesh)_t.renderInstances(ct,Ht,j.count);else if(ne.isInstancedBufferGeometry){let Je=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ft=Math.min(ne.instanceCount,Je);_t.renderInstances(ct,Ht,Ft)}else _t.render(ct,Ht)};function Ge(k,K,ne){k.transparent===!0&&k.side===en&&k.forceSinglePass===!1?(k.side=sn,k.needsUpdate=!0,ba(k,K,ne),k.side=Hi,k.needsUpdate=!0,ba(k,K,ne),k.side=en):ba(k,K,ne)}this.compile=function(k,K,ne=null){ne===null&&(ne=k),p=Be.get(ne),p.init(K),M.push(p),ne.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),k!==ne&&k.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let ie=new Set;return k.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Re=j.material;if(Re)if(Array.isArray(Re))for(let Ue=0;Ue<Re.length;Ue++){let He=Re[Ue];Ge(He,ne,j),ie.add(He)}else Ge(Re,ne,j),ie.add(Re)}),p=M.pop(),ie},this.compileAsync=function(k,K,ne=null){let ie=this.compile(k,K,ne);return new Promise(j=>{function Re(){if(ie.forEach(function(Ue){ye.get(Ue).currentProgram.isReady()&&ie.delete(Ue)}),ie.size===0){j(k);return}setTimeout(Re,10)}ae.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Ze=null;function St(k){Ze&&Ze(k)}function Ut(){Zn.stop()}function ci(){Zn.start()}let Zn=new Wd;Zn.setAnimationLoop(St),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(k){Ze=k,me.setAnimationLoop(k),k===null?Zn.stop():Zn.start()},me.addEventListener("sessionstart",Ut),me.addEventListener("sessionend",ci),this.render=function(k,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(K),K=me.getCamera()),k.isScene===!0&&k.onBeforeRender(_,k,K,L),p=Be.get(k,M.length),p.init(K),M.push(p),Z.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),q.setFromProjectionMatrix(Z,fi,K.reversedDepth),X=this.localClippingEnabled,J=we.init(this.clippingPlanes,X),m=re.get(k,x.length),m.init(),x.push(m),me.enabled===!0&&me.isPresenting===!0){let Re=_.xr.getDepthSensingMesh();Re!==null&&ql(Re,K,-1/0,_.sortObjects)}ql(k,K,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(F,C),Ie=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Ie&&oe.addToRenderList(m,k),this.info.render.frame++,J===!0&&we.beginShadows();let ne=p.state.shadowsArray;ce.render(ne,k,K),J===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=m.opaque,j=m.transmissive;if(p.setupLights(),K.isArrayCamera){let Re=K.cameras;if(j.length>0)for(let Ue=0,He=Re.length;Ue<He;Ue++){let Oe=Re[Ue];Xu(ie,j,k,Oe)}Ie&&oe.render(k);for(let Ue=0,He=Re.length;Ue<He;Ue++){let Oe=Re[Ue];Wu(m,k,Oe,Oe.viewport)}}else j.length>0&&Xu(ie,j,k,K),Ie&&oe.render(k),Wu(m,k,K);L!==null&&I===0&&(_e.updateMultisampleRenderTarget(L),_e.updateRenderTargetMipmap(L)),k.isScene===!0&&k.onAfterRender(_,k,K),be.resetDefaultState(),R=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],J===!0&&we.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function ql(k,K,ne,ie){if(k.visible===!1)return;if(k.layers.test(K.layers)){if(k.isGroup)ne=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(K);else if(k.isLight)p.pushLight(k),k.castShadow&&p.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||q.intersectsSprite(k)){ie&&se.setFromMatrixPosition(k.matrixWorld).applyMatrix4(Z);let Ue=$.update(k),He=k.material;He.visible&&m.push(k,Ue,He,ne,se.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||q.intersectsObject(k))){let Ue=$.update(k),He=k.material;if(ie&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),se.copy(k.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),se.copy(Ue.boundingSphere.center)),se.applyMatrix4(k.matrixWorld).applyMatrix4(Z)),Array.isArray(He)){let Oe=Ue.groups;for(let $e=0,je=Oe.length;$e<je;$e++){let Ye=Oe[$e],ct=He[Ye.materialIndex];ct&&ct.visible&&m.push(k,Ue,ct,ne,se.z,Ye)}}else He.visible&&m.push(k,Ue,He,ne,se.z,null)}}let Re=k.children;for(let Ue=0,He=Re.length;Ue<He;Ue++)ql(Re[Ue],K,ne,ie)}function Wu(k,K,ne,ie){let j=k.opaque,Re=k.transmissive,Ue=k.transparent;p.setupLightsView(ne),J===!0&&we.setGlobalState(_.clippingPlanes,ne),ie&&ue.viewport(b.copy(ie)),j.length>0&&Ma(j,K,ne),Re.length>0&&Ma(Re,K,ne),Ue.length>0&&Ma(Ue,K,ne),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Xu(k,K,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new Fn(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Ai:pi,minFilter:Dt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let Re=p.state.transmissionRenderTarget[ie.id],Ue=ie.viewport||b;Re.setSize(Ue.z*_.transmissionResolutionScale,Ue.w*_.transmissionResolutionScale);let He=_.getRenderTarget(),Oe=_.getActiveCubeFace(),$e=_.getActiveMipmapLevel();_.setRenderTarget(Re),_.getClearColor(P),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),Ie&&oe.render(ne);let je=_.toneMapping;_.toneMapping=qi;let Ye=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),J===!0&&we.setGlobalState(_.clippingPlanes,ie),Ma(k,ne,ie),_e.updateMultisampleRenderTarget(Re),_e.updateRenderTargetMipmap(Re),ae.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let gt=0,Ht=K.length;gt<Ht;gt++){let At=K[gt],_t=At.object,Je=At.geometry,Ft=At.material,dt=At.group;if(Ft.side===en&&_t.layers.test(ie.layers)){let Hn=Ft.side;Ft.side=sn,Ft.needsUpdate=!0,qu(_t,ne,ie,Je,Ft,dt),Ft.side=Hn,Ft.needsUpdate=!0,ct=!0}}ct===!0&&(_e.updateMultisampleRenderTarget(Re),_e.updateRenderTargetMipmap(Re))}_.setRenderTarget(He,Oe,$e),_.setClearColor(P,O),Ye!==void 0&&(ie.viewport=Ye),_.toneMapping=je}function Ma(k,K,ne){let ie=K.isScene===!0?K.overrideMaterial:null;for(let j=0,Re=k.length;j<Re;j++){let Ue=k[j],He=Ue.object,Oe=Ue.geometry,$e=Ue.group,je=Ue.material;je.allowOverride===!0&&ie!==null&&(je=ie),He.layers.test(ne.layers)&&qu(He,K,ne,Oe,je,$e)}}function qu(k,K,ne,ie,j,Re){k.onBeforeRender(_,K,ne,ie,j,Re),k.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),j.onBeforeRender(_,K,ne,ie,k,Re),j.transparent===!0&&j.side===en&&j.forceSinglePass===!1?(j.side=sn,j.needsUpdate=!0,_.renderBufferDirect(ne,K,ie,j,k,Re),j.side=Hi,j.needsUpdate=!0,_.renderBufferDirect(ne,K,ie,j,k,Re),j.side=en):_.renderBufferDirect(ne,K,ie,j,k,Re),k.onAfterRender(_,K,ne,ie,j,Re)}function ba(k,K,ne){K.isScene!==!0&&(K=ve);let ie=ye.get(k),j=p.state.lights,Re=p.state.shadowsArray,Ue=j.state.version,He=ee.getParameters(k,j.state,Re,K,ne),Oe=ee.getProgramCacheKey(He),$e=ie.programs;ie.environment=k.isMeshStandardMaterial?K.environment:null,ie.fog=K.fog,ie.envMap=(k.isMeshStandardMaterial?Ve:qe).get(k.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&k.envMap===null?K.environmentRotation:k.envMapRotation,$e===void 0&&(k.addEventListener("dispose",fe),$e=new Map,ie.programs=$e);let je=$e.get(Oe);if(je!==void 0){if(ie.currentProgram===je&&ie.lightsStateVersion===Ue)return Zu(k,He),je}else He.uniforms=ee.getUniforms(k),k.onBeforeCompile(He,_),je=ee.acquireProgram(He,Oe),$e.set(Oe,je),ie.uniforms=He.uniforms;let Ye=ie.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Ye.clippingPlanes=we.uniform),Zu(k,He),ie.needsLights=Im(k),ie.lightsStateVersion=Ue,ie.needsLights&&(Ye.ambientLightColor.value=j.state.ambient,Ye.lightProbe.value=j.state.probe,Ye.directionalLights.value=j.state.directional,Ye.directionalLightShadows.value=j.state.directionalShadow,Ye.spotLights.value=j.state.spot,Ye.spotLightShadows.value=j.state.spotShadow,Ye.rectAreaLights.value=j.state.rectArea,Ye.ltc_1.value=j.state.rectAreaLTC1,Ye.ltc_2.value=j.state.rectAreaLTC2,Ye.pointLights.value=j.state.point,Ye.pointLightShadows.value=j.state.pointShadow,Ye.hemisphereLights.value=j.state.hemi,Ye.directionalShadowMap.value=j.state.directionalShadowMap,Ye.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ye.spotShadowMap.value=j.state.spotShadowMap,Ye.spotLightMatrix.value=j.state.spotLightMatrix,Ye.spotLightMap.value=j.state.spotLightMap,Ye.pointShadowMap.value=j.state.pointShadowMap,Ye.pointShadowMatrix.value=j.state.pointShadowMatrix),ie.currentProgram=je,ie.uniformsList=null,je}function Yu(k){if(k.uniformsList===null){let K=k.currentProgram.getUniforms();k.uniformsList=zr.seqWithValue(K.seq,k.uniforms)}return k.uniformsList}function Zu(k,K){let ne=ye.get(k);ne.outputColorSpace=K.outputColorSpace,ne.batching=K.batching,ne.batchingColor=K.batchingColor,ne.instancing=K.instancing,ne.instancingColor=K.instancingColor,ne.instancingMorph=K.instancingMorph,ne.skinning=K.skinning,ne.morphTargets=K.morphTargets,ne.morphNormals=K.morphNormals,ne.morphColors=K.morphColors,ne.morphTargetsCount=K.morphTargetsCount,ne.numClippingPlanes=K.numClippingPlanes,ne.numIntersection=K.numClipIntersection,ne.vertexAlphas=K.vertexAlphas,ne.vertexTangents=K.vertexTangents,ne.toneMapping=K.toneMapping}function Rm(k,K,ne,ie,j){K.isScene!==!0&&(K=ve),_e.resetTextureUnits();let Re=K.fog,Ue=ie.isMeshStandardMaterial?K.environment:null,He=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Fs,Oe=(ie.isMeshStandardMaterial?Ve:qe).get(ie.envMap||Ue),$e=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,je=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ye=!!ne.morphAttributes.position,ct=!!ne.morphAttributes.normal,gt=!!ne.morphAttributes.color,Ht=qi;ie.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ht=_.toneMapping);let At=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,_t=At!==void 0?At.length:0,Je=ye.get(ie),Ft=p.state.lights;if(J===!0&&(X===!0||k!==y)){let Mn=k===y&&ie.id===R;we.setState(ie,k,Mn)}let dt=!1;ie.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Ft.state.version||Je.outputColorSpace!==He||j.isBatchedMesh&&Je.batching===!1||!j.isBatchedMesh&&Je.batching===!0||j.isBatchedMesh&&Je.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Je.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Je.instancing===!1||!j.isInstancedMesh&&Je.instancing===!0||j.isSkinnedMesh&&Je.skinning===!1||!j.isSkinnedMesh&&Je.skinning===!0||j.isInstancedMesh&&Je.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Je.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Je.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Je.instancingMorph===!1&&j.morphTexture!==null||Je.envMap!==Oe||ie.fog===!0&&Je.fog!==Re||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==we.numPlanes||Je.numIntersection!==we.numIntersection)||Je.vertexAlphas!==$e||Je.vertexTangents!==je||Je.morphTargets!==Ye||Je.morphNormals!==ct||Je.morphColors!==gt||Je.toneMapping!==Ht||Je.morphTargetsCount!==_t)&&(dt=!0):(dt=!0,Je.__version=ie.version);let Hn=Je.currentProgram;dt===!0&&(Hn=ba(ie,K,j));let lr=!1,zn=!1,ao=!1,Nt=Hn.getUniforms(),Jn=Je.uniforms;if(ue.useProgram(Hn.program)&&(lr=!0,zn=!0,ao=!0),ie.id!==R&&(R=ie.id,zn=!0),lr||y!==k){ue.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Nt.setValue(V,"projectionMatrix",k.projectionMatrix),Nt.setValue(V,"viewMatrix",k.matrixWorldInverse);let Dn=Nt.map.cameraPosition;Dn!==void 0&&Dn.setValue(V,te.setFromMatrixPosition(k.matrixWorld)),de.logarithmicDepthBuffer&&Nt.setValue(V,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Nt.setValue(V,"isOrthographic",k.isOrthographicCamera===!0),y!==k&&(y=k,zn=!0,ao=!0)}if(j.isSkinnedMesh){Nt.setOptional(V,j,"bindMatrix"),Nt.setOptional(V,j,"bindMatrixInverse");let Mn=j.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Nt.setValue(V,"boneTexture",Mn.boneTexture,_e))}j.isBatchedMesh&&(Nt.setOptional(V,j,"batchingTexture"),Nt.setValue(V,"batchingTexture",j._matricesTexture,_e),Nt.setOptional(V,j,"batchingIdTexture"),Nt.setValue(V,"batchingIdTexture",j._indirectTexture,_e),Nt.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&Nt.setValue(V,"batchingColorTexture",j._colorsTexture,_e));let $n=ne.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&Q.update(j,ne,Hn),(zn||Je.receiveShadow!==j.receiveShadow)&&(Je.receiveShadow=j.receiveShadow,Nt.setValue(V,"receiveShadow",j.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Jn.envMap.value=Oe,Jn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&K.environment!==null&&(Jn.envMapIntensity.value=K.environmentIntensity),zn&&(Nt.setValue(V,"toneMappingExposure",_.toneMappingExposure),Je.needsLights&&Cm(Jn,ao),Re&&ie.fog===!0&&Me.refreshFogUniforms(Jn,Re),Me.refreshMaterialUniforms(Jn,ie,A,D,p.state.transmissionRenderTarget[k.id]),zr.upload(V,Yu(Je),Jn,_e)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(zr.upload(V,Yu(Je),Jn,_e),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Nt.setValue(V,"center",j.center),Nt.setValue(V,"modelViewMatrix",j.modelViewMatrix),Nt.setValue(V,"normalMatrix",j.normalMatrix),Nt.setValue(V,"modelMatrix",j.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let Mn=ie.uniformsGroups;for(let Dn=0,Yl=Mn.length;Dn<Yl;Dn++){let Ts=Mn[Dn];Fe.update(Ts,Hn),Fe.bind(Ts,Hn)}}return Hn}function Cm(k,K){k.ambientLightColor.needsUpdate=K,k.lightProbe.needsUpdate=K,k.directionalLights.needsUpdate=K,k.directionalLightShadows.needsUpdate=K,k.pointLights.needsUpdate=K,k.pointLightShadows.needsUpdate=K,k.spotLights.needsUpdate=K,k.spotLightShadows.needsUpdate=K,k.rectAreaLights.needsUpdate=K,k.hemisphereLights.needsUpdate=K}function Im(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(k,K,ne){let ie=ye.get(k);ie.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),ye.get(k.texture).__webglTexture=K,ye.get(k.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ne,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,K){let ne=ye.get(k);ne.__webglFramebuffer=K,ne.__useDefaultFramebuffer=K===void 0};let Pm=V.createFramebuffer();this.setRenderTarget=function(k,K=0,ne=0){L=k,w=K,I=ne;let ie=!0,j=null,Re=!1,Ue=!1;if(k){let Oe=ye.get(k);if(Oe.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(V.FRAMEBUFFER,null),ie=!1;else if(Oe.__webglFramebuffer===void 0)_e.setupRenderTarget(k);else if(Oe.__hasExternalTextures)_e.rebindTextures(k,ye.get(k.texture).__webglTexture,ye.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Ye=k.depthTexture;if(Oe.__boundDepthTexture!==Ye){if(Ye!==null&&ye.has(Ye)&&(k.width!==Ye.image.width||k.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(k)}}let $e=k.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ue=!0);let je=ye.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(je[K])?j=je[K][ne]:j=je[K],Re=!0):k.samples>0&&_e.useMultisampledRTT(k)===!1?j=ye.get(k).__webglMultisampledFramebuffer:Array.isArray(je)?j=je[ne]:j=je,b.copy(k.viewport),E.copy(k.scissor),T=k.scissorTest}else b.copy(B).multiplyScalar(A).floor(),E.copy(W).multiplyScalar(A).floor(),T=G;if(ne!==0&&(j=Pm),ue.bindFramebuffer(V.FRAMEBUFFER,j)&&ie&&ue.drawBuffers(k,j),ue.viewport(b),ue.scissor(E),ue.setScissorTest(T),Re){let Oe=ye.get(k.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+K,Oe.__webglTexture,ne)}else if(Ue){let Oe=K;for(let $e=0;$e<k.textures.length;$e++){let je=ye.get(k.textures[$e]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+$e,je.__webglTexture,ne,Oe)}}else if(k!==null&&ne!==0){let Oe=ye.get(k.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Oe.__webglTexture,ne)}R=-1},this.readRenderTargetPixels=function(k,K,ne,ie,j,Re,Ue,He=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ye.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe){ue.bindFramebuffer(V.FRAMEBUFFER,Oe);try{let $e=k.textures[He],je=$e.format,Ye=$e.type;if(!de.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=k.width-ie&&ne>=0&&ne<=k.height-j&&(k.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+He),V.readPixels(K,ne,ie,j,Se.convert(je),Se.convert(Ye),Re))}finally{let $e=L!==null?ye.get(L).__webglFramebuffer:null;ue.bindFramebuffer(V.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(k,K,ne,ie,j,Re,Ue,He=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ye.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe)if(K>=0&&K<=k.width-ie&&ne>=0&&ne<=k.height-j){ue.bindFramebuffer(V.FRAMEBUFFER,Oe);let $e=k.textures[He],je=$e.format,Ye=$e.type;if(!de.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ct),V.bufferData(V.PIXEL_PACK_BUFFER,Re.byteLength,V.STREAM_READ),k.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+He),V.readPixels(K,ne,ie,j,Se.convert(je),Se.convert(Ye),0);let gt=L!==null?ye.get(L).__webglFramebuffer:null;ue.bindFramebuffer(V.FRAMEBUFFER,gt);let Ht=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await pd(V,Ht,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ct),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Re),V.deleteBuffer(ct),V.deleteSync(Ht),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,K=null,ne=0){let ie=Math.pow(2,-ne),j=Math.floor(k.image.width*ie),Re=Math.floor(k.image.height*ie),Ue=K!==null?K.x:0,He=K!==null?K.y:0;_e.setTexture2D(k,0),V.copyTexSubImage2D(V.TEXTURE_2D,ne,0,0,Ue,He,j,Re),ue.unbindTexture()};let Lm=V.createFramebuffer(),Dm=V.createFramebuffer();this.copyTextureToTexture=function(k,K,ne=null,ie=null,j=0,Re=null){Re===null&&(j!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Re=j,j=0):Re=0);let Ue,He,Oe,$e,je,Ye,ct,gt,Ht,At=k.isCompressedTexture?k.mipmaps[Re]:k.image;if(ne!==null)Ue=ne.max.x-ne.min.x,He=ne.max.y-ne.min.y,Oe=ne.isBox3?ne.max.z-ne.min.z:1,$e=ne.min.x,je=ne.min.y,Ye=ne.isBox3?ne.min.z:0;else{let $n=Math.pow(2,-j);Ue=Math.floor(At.width*$n),He=Math.floor(At.height*$n),k.isDataArrayTexture?Oe=At.depth:k.isData3DTexture?Oe=Math.floor(At.depth*$n):Oe=1,$e=0,je=0,Ye=0}ie!==null?(ct=ie.x,gt=ie.y,Ht=ie.z):(ct=0,gt=0,Ht=0);let _t=Se.convert(K.format),Je=Se.convert(K.type),Ft;K.isData3DTexture?(_e.setTexture3D(K,0),Ft=V.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(_e.setTexture2DArray(K,0),Ft=V.TEXTURE_2D_ARRAY):(_e.setTexture2D(K,0),Ft=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);let dt=V.getParameter(V.UNPACK_ROW_LENGTH),Hn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),lr=V.getParameter(V.UNPACK_SKIP_PIXELS),zn=V.getParameter(V.UNPACK_SKIP_ROWS),ao=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,At.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,At.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,$e),V.pixelStorei(V.UNPACK_SKIP_ROWS,je),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ye);let Nt=k.isDataArrayTexture||k.isData3DTexture,Jn=K.isDataArrayTexture||K.isData3DTexture;if(k.isDepthTexture){let $n=ye.get(k),Mn=ye.get(K),Dn=ye.get($n.__renderTarget),Yl=ye.get(Mn.__renderTarget);ue.bindFramebuffer(V.READ_FRAMEBUFFER,Dn.__webglFramebuffer),ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,Yl.__webglFramebuffer);for(let Ts=0;Ts<Oe;Ts++)Nt&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ye.get(k).__webglTexture,j,Ye+Ts),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ye.get(K).__webglTexture,Re,Ht+Ts)),V.blitFramebuffer($e,je,Ue,He,ct,gt,Ue,He,V.DEPTH_BUFFER_BIT,V.NEAREST);ue.bindFramebuffer(V.READ_FRAMEBUFFER,null),ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||k.isRenderTargetTexture||ye.has(k)){let $n=ye.get(k),Mn=ye.get(K);ue.bindFramebuffer(V.READ_FRAMEBUFFER,Lm),ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,Dm);for(let Dn=0;Dn<Oe;Dn++)Nt?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,$n.__webglTexture,j,Ye+Dn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,$n.__webglTexture,j),Jn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Mn.__webglTexture,Re,Ht+Dn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Mn.__webglTexture,Re),j!==0?V.blitFramebuffer($e,je,Ue,He,ct,gt,Ue,He,V.COLOR_BUFFER_BIT,V.NEAREST):Jn?V.copyTexSubImage3D(Ft,Re,ct,gt,Ht+Dn,$e,je,Ue,He):V.copyTexSubImage2D(Ft,Re,ct,gt,$e,je,Ue,He);ue.bindFramebuffer(V.READ_FRAMEBUFFER,null),ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Jn?k.isDataTexture||k.isData3DTexture?V.texSubImage3D(Ft,Re,ct,gt,Ht,Ue,He,Oe,_t,Je,At.data):K.isCompressedArrayTexture?V.compressedTexSubImage3D(Ft,Re,ct,gt,Ht,Ue,He,Oe,_t,At.data):V.texSubImage3D(Ft,Re,ct,gt,Ht,Ue,He,Oe,_t,Je,At):k.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Re,ct,gt,Ue,He,_t,Je,At.data):k.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Re,ct,gt,At.width,At.height,_t,At.data):V.texSubImage2D(V.TEXTURE_2D,Re,ct,gt,Ue,He,_t,Je,At);V.pixelStorei(V.UNPACK_ROW_LENGTH,dt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Hn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,lr),V.pixelStorei(V.UNPACK_SKIP_ROWS,zn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ao),Re===0&&K.generateMipmaps&&V.generateMipmap(Ft),ue.unbindTexture()},this.initRenderTarget=function(k){ye.get(k).__webglFramebuffer===void 0&&_e.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?_e.setTextureCube(k,0):k.isData3DTexture?_e.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?_e.setTexture2DArray(k,0):_e.setTexture2D(k,0),ue.unbindTexture()},this.resetState=function(){w=0,I=0,L=null,ue.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};function Oy(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=71261;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=h=>h*h*(3-2*h),o=h=>Math.min(255,Math.max(0,Math.round(h*255))),a=new Float32Array(512),c=new Uint16Array(512);for(let h=4,u=.23;h<=512;h*=2,u*=.74){let f=new Float32Array(h*h);for(let d=0;d<f.length;++d)f[d]=s()*2-1;for(let d=0;d<512;++d){let g=d*h/512;c[d]=Math.floor(g),a[d]=r(g-c[d])}for(let d=0;d<512;++d){let g=c[d]*h,v=(g+h)%f.length,m=a[d];for(let p=0;p<512;++p){let x=c[p],M=x+1&h-1,_=a[p],S=f[g+x]*(1-_)+f[g+M]*_,w=f[v+x]*(1-_)+f[v+M]*_;e[d*512+p]+=u*(S+(w-S)*m)}}}for(let h=0;h<e.length;++h){t[h*4]=o(e[h]+.5);let u=h+41&511,f=Math.floor(h/512)+173&511;t[h*4+1]=o(e[f*512+u]+.5),t[h*4+2]=o(s()),t[h*4+3]=o(s())}let l=new Wt(t,512,512);return l.wrapS=l.wrapT=Lt,l.magFilter=bt,l.minFilter=Dt,l.generateMipmaps=!0,l.needsUpdate=!0,l}var ky=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,Hy=`
  uniform sampler2D weather;
  uniform float seconds;
  varying vec3 ray;

  vec3 hash(vec3 p) {
    p = fract(p * vec3(.1031, .1030, .0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.xxy + p.yxx) * p.zyx);
  }

  vec3 stars(vec3 d, float pixel) {
    // Stereographic coordinates keep points round even near the edge of the glass.
    float scale = 104. / (1. + abs(d.z));
    vec2 p = d.xy * scale;
    vec3 r = hash(vec3(floor(p), sign(d.z) * 71.));
    if (r.z < .905) return vec3(0.);
    vec2 off = fract(p) - (.1 + .8 * r.xy);
    float power = pow(r.z, 92.);
    float size = scale * max(pixel, .0008) * (.43 + .18 * power);
    float radius = dot(off,off) / (size * size);
    vec3 tint = mix(vec3(.55,.78,1.),vec3(1.,.89,.74),r.y);
    return tint * (.019 + 1.38 * power) *
           (exp(-radius) + .009 * power * exp(-.19 * radius));
  }

  vec3 crescent(vec3 sky, vec3 d, vec3 sun, float pixel) {
    vec3 moon = normalize(vec3(.49,.295,-1.));
    vec3 delta = (d - moon) / .012;
    float radius = length(delta);
    float aa = pixel * 48.;
    if (radius >= 1. + aa) return sky;
    // The elliptic terminator turns with the Sun in the Moon's tangent plane.
    vec3 toward = normalize(sun - moon * dot(moon, sun));
    float x = dot(delta, toward);
    float y = dot(delta, cross(moon, toward));
    float limb = 1. - smoothstep(1. - aa, 1. + aa, radius);
    float phase = .76 * sqrt(max(0., 1. - y * y));
    float lit = smoothstep(phase - aa, phase + aa, x);
    return mix(sky, vec3(.003,.004,.006) + vec3(1.55,.93,.53) * lit * max(x,0.), limb);
  }

  float clouds(vec2 p, vec2 dx, vec2 dy) {
    vec2 low = textureGrad(weather,p,dx,dy).rg;
    vec2 high = textureGrad(weather,p*4.3,dx*4.3,dy*4.3).rg;
    // Fold the fine octaves into scalloped cumulus tops.
    return .48 * low.r + .23 * low.g + .24 * high.g + .085 - .22 * abs(high.r - .5);
  }

  vec3 coastline(vec3 water, vec2 p, vec4 terrain, vec2 detail) {
    // A hooked peninsula and two island chains on the night side. Keep the
    // shelf, port lights and inland lights registered to the same shore.
    vec2 q = (p - vec2(.108,-.182)) * 24. + .21 * terrain.rg + .1 * (detail - .5);
    float mainland = length((q - vec2(1.09,-1.21)) * vec2(.68,1.)) - 1.22;
    float cape = length(vec2(3.5 * (q.x + q.y * .26), q.y + .21)) - .63;
    vec2 island = vec2(q.x - .09, q.y - .6 - .14 * q.x);
    float arc = length(island * vec2(.25,1.)) - .065;
    float keys = length((island - vec2(.26,-.24)) * vec2(1.,.38)) - .07;
    float shore = min(min(mainland, cape), min(arc,keys));
    float land = 1. - smoothstep(-.015,.015,shore);
    float shelf = exp(-24. * abs(shore));
    vec3 surface = mix(water,vec3(.005,.012,.021) * (.55 + detail.g),land);
    surface += vec3(.004,.096,.124) * shelf * (1. - land) * detail.r;
    float ports = shelf * smoothstep(.43,.91,terrain.b);
    float towns = land * smoothstep(.68,.91,terrain.a) * smoothstep(.41,.69,detail.g);
    return surface + vec3(3.8,1.59,.37) * (ports + .6 * towns);
  }

  vec3 earth(vec2 p, vec2 dx, vec2 dy, float depth, float dawn, float glint) {
    vec4 terrain = textureGrad(weather,p*3.2,dx*3.2,dy*3.2);
    terrain.rg -= .5;
    vec2 detail = textureGrad(weather,p*7.,dx*7.,dy*7.).rg;
    float ripples = .5 + .48 * terrain.y + .62 * (detail.r - .5);
    vec3 sea = mix(vec3(.004,.014,.037), vec3(.013,.068,.156), dawn);
    sea *= .42 + 1.12 * ripples;
    sea += vec3(5.,1.91,.36) * glint * (.05 + 1.7 * smoothstep(.42,.76,ripples));
    if (p.x > .025) sea = coastline(sea,p,terrain,detail);

    vec2 wind = vec2(.00024,-.00009) * seconds;
    vec2 storm = p - vec2(.049,-.31);
    float angle = 2.7 * exp(-190. * dot(storm,storm));
    vec2 front = mat2(cos(angle),sin(angle),-sin(angle),cos(angle)) * storm;
    vec2 uv = front * 2.5 + vec2(.28,.63) + wind + .089 * terrain.rg;
    // Sample along the light at two distances. Near ridges shade the cloud
    // itself while the further sample casts a shadow down onto the water.
    vec2 sunward = vec2(-.0051,-.004);
    float height = clouds(uv,dx*2.5,dy*2.5);
    float nearH = clouds(uv+sunward,dx*2.5,dy*2.5);
    float farH = clouds(uv+sunward*4.,dx*2.5,dy*2.5);
    float threshold = .549 + .085 * smoothstep(.065,.16,p.x);
    float cover = smoothstep(threshold,threshold+.093,height);
    float light = smoothstep(.003,.105,height - .69 * nearH - .31 * farH);
    float shadow = smoothstep(threshold,threshold+.084,farH);
    vec3 tops = mix(vec3(.022,.046,.084), vec3(.045,.079,.145),dawn);
    tops += mix(vec3(.45,.54,.71),vec3(2.45,1.32,.64),dawn) * light;
    vec3 surface = mix(sea * (1. - .59 * shadow), tops, cover);
    vec3 haze = mix(vec3(.059,.17,.41),vec3(1.45,.58,.16),dawn*dawn*dawn);
    return mix(surface,haze,.48 * exp(-depth*67.));
  }

  void main() {
    vec3 d = normalize(ray);
    float pixel = max(length(dFdx(d)), length(dFdy(d)));
    // Unit centre distance. At the limb the sphere intersection has a double root.
    vec3 centre = normalize(vec3(0.,-1.,-.25));
    float tangent = .1743;
    float along = dot(d,centre);
    float depth = along - tangent;
    float hit = along - sqrt(max(0., along*along-tangent*tangent));
    vec2 p = (d * hit).xz * 4.5;
    vec2 dx = dFdx(p), dy = dFdy(p);
    vec3 sun = normalize(vec3(-.555,.049,-1.));
    float r = length(d-sun);
    float dawn = exp(-2.7*r*r);
    float glint = exp(-330.*(d.x-sun.x)*(d.x-sun.x) - 3.2*abs(depth));
    float aa = max(.0004, .62*pixel);
    vec3 color = vec3(.0017,.0033,.0051);
    if (depth < aa) {
      color = crescent(color + stars(d,pixel),d,sun,pixel);
      if (r < .32) {
        vec2 v = d.xy - sun.xy;
        float a = atan(v.y, v.x + .000001);
        float rays = .5 + .3*cos(21.*a) + .2*cos(37.*a);
        color += vec3(1.,.208,.016) * (2.8 + 5.3*rays*rays) * exp(-r*48.);
      }
      color += vec3(13.,10.,6.) * (1.-smoothstep(.011-aa,.011+aa,r));
    }
    if (depth > -aa) {
      color = mix(color,earth(p,dx,dy,depth,dawn,glint),smoothstep(-aa,aa,depth));
    }
    float h = abs(depth);
    float sunrise = exp(-29.*r*r);
    vec3 air = mix(vec3(.002,.172,1.2),vec3(1.9,.46,.05),sunrise);
    color += air * (.84*exp(-h*222.) + .041*exp(-h*48.));
    color += mix(vec3(.35,2.1,5.8),vec3(6.,3.1,1.05),sunrise) * exp(-h*790.);
    color += vec3(3.8,1.72,.32)*exp(-r*76.) + vec3(.124,.034,.009)*exp(-r*14.);
    gl_FragColor = vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function _l(i){let e={weather:{value:Oy()},seconds:{value:0}},t=new ke(new vt(2,2),new Ct({uniforms:e,vertexShader:ky,fragmentShader:Hy,depthWrite:!1}));return t.name="Orbital sunrise",t.frustumCulled=!1,t.renderOrder=1e3,i.add(t),{update(n){Number.isFinite(n)&&(e.seconds.value=n)}}}function yt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Qe,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Jd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let g=Jd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Jd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new et(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let v=h.getComponent(f,g);a.setComponent(f+u,g,v)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Zi=Math.PI*2,Wr=461329,na=1579814,pu=662328,Ml=1127786,xn=15115087,xi=16764291,gi=9391138,ta=4275002,bl=2301730,ia=15125937;function js(i){let e=new Map;function t(c,l,h,u=0,f=0,d=0){let g=h.index?h.toNonIndexed():h;g.translate(u,f,d);let v=g.attributes.position,m=new ze(l),p=new Float32Array(v.count*3),x=new Float32Array(v.count*2);for(let M=0;M<v.count;M++)m.toArray(p,3*M),x[M*2]=(v.getX(M)+v.getZ(M)*.38)/95,x[M*2+1]=(v.getY(M)+v.getZ(M)*.19)/95;g.setAttribute("color",new et(p,3)),g.setAttribute("uv",new et(x,2)),e.has(c)||e.set(c,[]),e.get(c).push(g)}function n(c,l,h,u,f,d){let g=new ft(h.map(([v,m])=>new pe(v,m)));t(c,l,new Yt(g,{depth:f,bevelEnabled:d>0,bevelSegments:3,bevelThickness:d,bevelSize:d}),0,0,u-f-d)}function s(c,l,h,u,f=8){let d=new Nn(h.map(g=>new z(...g)));t(c,l,new Tn(d,(h.length-1)*5,u,f))}function r(c,l,h,u,f,d,g,v=d,m=40){let p=new wt(d,v,g,m).rotateX(Math.PI/2);t(c,l,p,h,u,f-g/2)}function o(c,l,h,u,f,d,g){t(c,l,new Jt(d,g,8,d>25?56:28),h,u,f)}function a(c=!1){for(let[l,h]of e){let u=yt(h),f=new ke(u,l);if(i.add(f),c){let d=f.clone();d.scale.x=-1,i.add(d)}}e.clear()}return{cast:t,plate:n,wire:s,disc:r,rim:o,finish:a}}function Kd(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d");if(!n)throw new Error("Cockpit instruments require Canvas 2D.");e(n);let s=new pn(t);return s.colorSpace=Mt,s.anisotropy=4,s}function zy(){let i=Kd(256,t=>{let n=t.createImageData(256,256),s=314;for(let r=0;r<n.data.length;r+=4){s=Math.imul(s,1664525)+1013904223>>>0;let o=209+(s>>>27)+((r/4+(r>>10))%5<2?15:0);n.data[r]=n.data[r+1]=n.data[r+2]=o,n.data[r+3]=255}t.putImageData(n,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let r=0;r<=256;r+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*Zi/16,l=a%2?22:32;t.lineTo(r+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});i.wrapS=i.wrapT=Lt;let e=(t,n,s)=>new Ke({vertexColors:!0,metalness:t,roughness:n,...s});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:i}),glove:e(.05,.71,{map:i,bumpMap:i,bumpScale:.0011}),edge:new xt({vertexColors:!0,color:new ze(1.6,1.6,1.6)}),lamp:new xt({vertexColors:!0})}}function jd(i,e,t,n,s,r,o){for(let a=0;a<2;a++){let c=[];for(let h=0;h<8;h++){let u=h*Zi/8,f=u+(a?1:-1)*Zi/16,d=r*(h%2?.74:1),g=[d*Math.cos(u),d*Math.sin(u),0],v=[r*.29*Math.cos(f),r*.29*Math.sin(f),.4];c.push(0,0,r*.26,...a?g:v,...a?v:g)}let l=new Qe;l.setAttribute("position",new Pe(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),i.cast(e,a?xi:xn,l,t,n,s)}}function Vy(i,{metal:e,shell:t,edge:n}){let s=js(i),r=v=>[...v.slice(1).reverse().map(([m,p])=>[-m,p]),...v],o=v=>new Bs(r(v).map(([m,p])=>new pe(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[v,m,p,x]of[[a,-27,pu,7],[c,-15,ia,7]]){let M=o(v);s.plate(t,p,[...M,[-M[0][0],-1500],[M[0][0],-1500]],m,16,x)}let h=o(c).map(([v,m])=>[v*.944,m-12]);s.plate(t,na,[...h,[980,-1300],[-980,-1300]],0,21,5);let u=o(l).map(([v,m])=>[v*.94,m-3]);s.plate(t,395535,[...u,[840,-1250],[-840,-1250]],6,10,3);for(let[v,m,p,x,M,_]of[[a,0,-22,10,Wr,t],[a,4,-14,2.7,xi,e],[a,6,-12,.95,9951231,n],[a,-5,-13,2.3,gi,e],[c,3,-9,3.4,xn,e],[c,5,-7,1.25,xi,e],[l,4,6,4,na,e],[l,0,9,1.1,gi,e]])s.wire(_,M,r(v).map(([S,w])=>[S,w+m,p]),x);s.wire(e,xn,r(c).map(([v,m])=>[.944*v,m-12,2]),2.4),s.finish();let f=js(i),d=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];f.plate(t,pu,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[v,m,p,x,M]of[[24,-29,25,na,t],[15,-14,13,gi,e],[10,-8,8,ia,t],[1,-5,3,xi,e],[0,-2,1,10344186,n],[20,-4,2,xn,e],[39,-9,4,gi,e]])f.wire(M,x,d.map(([_,S],w)=>[_+v*Math.min(1,w/3),S,m-(w===0?32:0)]),p);f.wire(e,gi,g.map(([v,m])=>[v+18,m,-17]),12),f.wire(e,xi,g.map(([v,m])=>[v+16,m,-6]),3),f.wire(e,xn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),f.disc(e,xn,702,-71,0,4,8,5,12),f.finish(!0)}function $d(i){let e=i==="attitude",t=i==="trim",n=Kd(512,s=>{s.translate(256,256);let r=s.createRadialGradient(0,0,3,0,0,256);if(r.addColorStop(0,e?"#ffc36a":"#20334a"),r.addColorStop(.24,e?"#6ab6e0":"#182c44"),r.addColorStop(.7,e?"#17497d":"#101929"),r.addColorStop(1,"#03050a"),s.fillStyle=r,s.fillRect(-256,-256,512,512),e){let c=s.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),s.fillStyle=c,s.fillRect(-256,0,512,256),s.fillStyle="#ffc466",s.fillRect(-256,-4,512,8),s.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let h=l%2?34:74;s.fillRect(-h/2,52*l,h,3)}}if(t){s.strokeStyle="#ffab40",s.lineWidth=17,s.shadowBlur=20,s.shadowColor="#fa661c",s.beginPath(),s.arc(0,6,148,Math.PI,Zi),s.stroke(),s.fillStyle="#ffcc74",s.fillRect(-208,5,416,9),s.beginPath(),s.moveTo(0,24),s.lineTo(-48,122),s.lineTo(0,99),s.lineTo(48,122),s.fill();return}let o=e?36:60;s.textAlign="center",s.textBaseline="middle",s.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*Zi/o,h=c%(e?3:5)===0;!e&&c>25&&c<35||(s.fillStyle=h?"#ffd486":"#d99b50",s.save(),s.rotate(l),s.fillRect(h?-3:-1.5,-238,h?6:3,h?31:13),s.restore(),!e&&h&&s.fillText(String((c+25)%60/5*(i==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(s.font="bold 26px monospace",s.fillStyle="#e0ad66",s.fillText(i==="brake"?"BRK %":"G",0,126));let a=s.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),s.fillStyle=a,s.fillRect(-256,-256,512,512)});return new xt({map:n,color:new ze(1.65,1.65,1.65)})}function Gy(i,{metal:e,shell:t,edge:n,lamp:s}){let r=js(i),o=$d("trim");function a(p,x,M,_){r.disc(t,Wr,x,M,7,_+7,9,_+10),r.disc(e,gi,x,M,12,_+4,6,_+7),r.rim(e,xi,x,M,12,_+3,2.3),r.rim(e,Wr,x,M,13,_,1.55);let S=new ke(new Ns(_,64),p==="trim"?o:$d(p));return S.position.set(x,M,12.5),i.add(S),S}let c=a("attitude",0,-206,61);r.wire(n,16297536,[[-55,-206,14],[55,-206,14]],1.45),r.plate(n,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),r.plate(e,xn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),h=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let x of[76,217])for(let M of[x===76?-155:-172,-265])r.disc(e,gi,p*x,M,5,4.3,5,5,12),r.disc(e,Wr,p*x,M,5.4,2,1,2,6)}r.finish();let u=new lt,f=js(u);f.plate(n,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),f.disc(e,xi,0,0,4,4,3,5,16),f.finish();let d=u.clone();u.position.copy(l.position),d.position.copy(h.position),i.add(u,d);let g=js(i),v=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,gi,v,12,18,5),g.plate(e,xi,v,14,5,3),g.plate(t,na,v,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,xn,m,12,16,5),g.plate(t,Ml,m,14,4,2);for(let p=0;p<3;p++){let x=364+28*p;g.disc(e,Wr,x,-313,19,12,4,13,24),g.rim(e,xn,x,-313,19,9.5,1.8),g.cast(s,16777215,new Zt(8,16,10).scale(1,1,.49),x,-313,19)}for(let[p,x,M]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,Wr,p,x,M+2,20,3,21),g.disc(e,gi,p,x,M+12,16,10,18);for(let _=0;_<20;_++){let S=Zi*_/20;g.cast(e,xn,new tt(1.6,1.6,9).rotateZ(S),p+16.6*Math.cos(S),x+16.6*Math.sin(S),M+7)}g.rim(e,xi,p,x,M+12,15.5,1.4),g.disc(e,xn,p,x,M+12.5,14.3,2),g.wire(e,gi,[[p-5,x+12,M+13],[p-2,x+5,M+13]],1)}return g.finish(!0),{needle:u,second:d,horizon:c}}function Wy(i,{glove:e,metal:t}){let n=new z(278,42,10),s=new z(.61,-.51,.67).normalize(),r=new z(-.46,.65,.86).projectOnPlane(s).normalize(),o=new z().crossVectors(s,r),a=new We().makeBasis(o,s,r).setPosition(n),c=(m,p,x=0)=>new z(Math.sin(x)*p,m,Math.cos(x)*p).applyMatrix4(a);function l(m,p,x,M=0,_=Zi){let S=x.map(([I,L])=>new pe(L,I)),w=new di(S,Math.ceil(32*_/Zi),M,_);i.cast(m,p,w.applyMatrix4(a))}let h=(m,p,x)=>i.wire(t,xn,m.map(([M,_])=>c(M,_,p).toArray()),x,6);l(e,ta,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let f=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,ia,f,-.44,.97);for(let m of[-.44,.53])h(f,m,1.25);l(e,ia,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,pu,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])l(t,xn,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let d=c(103,50.5);jd(i,t,d.x,d.y,d.z,14,new Vt().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,g);for(let m of[-.4,-.32])h(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,x=213+m*4,M=[12.8,13,12.2,10.5][m],_=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[x+5,p-1,-22],[x,p-4,-7],[x+4,p-8,7]];i.wire(e,bl,_,M,12),i.cast(e,ta,new Zt(M,12,8).scale(1,.98,1.2),..._[5]),i.wire(e,ta,_.slice(1,5),M+.7,10)}let v=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];i.wire(e,bl,v,16,14),i.wire(e,ta,v.slice(1,4),17.2,14),i.cast(e,ta,new Zt(15.9,16,12),...v[4]),i.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function Xy(i,e){let{shell:t,glove:n,metal:s}=e,r=js(i);r.plate(t,na,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),r.disc(s,gi,0,0,7,59,41,56),r.disc(t,Ml,0,0,21,51,15,60),r.rim(s,xn,0,0,21,48.5,4.4),r.disc(n,bl,0,0,22,44,6),r.rim(s,xi,0,0,22,43,1.3),jd(r,s,0,0,23,32),r.finish();let o=js(i),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(n,bl,a,2,20,9),o.plate(s,xn,a,8,5,5),o.plate(t,Ml,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(s,xn,c,13,3,3),o.plate(n,7558212,c,15,3,1),o.wire(n,ia,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(s,xi,new Zt(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,Ml,new Zt(20,24,12).scale(1,.42,.76),234,98,-2),Wy(o,e),o.finish(!0)}function Qd(i){let e=new lt;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new lt;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let n=zy();Vy(e,n);let s=Gy(e,n);Xy(t,n),i.add(e);function r(o,a,c){let l=nt.clamp(a,-1,1);t.rotation.z=-.245*l,s.horizon.rotation.z=.38*l,s.needle.rotation.z=(c?-1:1)*Zi*25/60,s.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?n.lamp.color.setRGB(5.6,2.25,.32):n.lamp.color.setRGB(.95,.23,.012)}return r(0,0,!1),{update:r}}var Xr=Math.PI*2,ra=(i,e,t)=>new z(i,e,t),Ji=(i,e=.54,t=.31)=>new Ke({color:i,metalness:e,roughness:t}),sa=i=>new xt({color:i,toneMapped:!1}),mu=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function oa(i,e){let t=e<.5?0:3,n=e*2-t/3,s=1-n;return s*s*s*i[t]+3*s*n*(s*i[t+1]+n*i[t+2])+n*n*n*i[t+3]}function qy(i,e,t){let[n,s,r]=mu[e],o=[],a=[],c=[],l=[],h=t?[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0]:Array.from({length:11},(v,m)=>m/10),u=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053],f=t?24:40,d=h.length-1;for(let v=0;v<=f;v++){let m=v/f,p=oa(n,m),x=oa(s,m),M=oa(r,m),_=-.155-.042*e-.115*Math.sin(m*Math.PI)+.235*m*m;for(let S=0;S<=d;S++){let w=h[S],I=S>10?-.16:.24,L=(x-M)*(I*Math.sin(Math.PI*w)-.11*w);t&&new ze(u[S]).toArray(l,l.length);let R=o.length/3;if(o.push(i*p,nt.lerp(x,M,w),_+L),a.push(m,w),v<f&&S<d){let y=R+d+1;c.push(R,R+1,y,y,R+1,y+1)}}}let g=new Qe;return g.setAttribute("position",new Pe(o,3)),g.setAttribute("uv",new Pe(a,2)),t&&g.setAttribute("color",new Pe(l,3)),g.setIndex(c),g.computeVertexNormals(),g}function Yy(){return new Ct({transparent:!0,depthWrite:!1,side:en,forceSinglePass:!0,vertexShader:`
      varying vec2 panel;
      varying vec3 eye;
      varying vec3 axis;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        eye = -mv.xyz;
        axis = normalMatrix * normal;
        panel = uv;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 panel;
      varying vec3 eye;
      varying vec3 axis;
      float hairline(float distanceToLine, float thickness) {
        float pixel = max(0.0001, fwidth(distanceToLine));
        return 1.0 - smoothstep(thickness, thickness + pixel, abs(distanceToLine));
      }
      void main() {
        vec3 N = normalize(axis);
        vec3 V = normalize(eye);
        float grazing = pow(1.0 - min(1.0, abs(dot(V, N))), 3.0);
        float gleam = pow(abs(dot(N, normalize(V + vec3(-0.58, 0.58, 0.56)))), 34.0);
        float v = panel.y;
        float edge = min(v, 1.0 - v);
        float rim = hairline(edge, .012);
        float thread = hairline(v - .136, .006);
        float seam = (panel.x - v * .024) * 9.0;
        float rib = hairline(fract(seam + 0.5) - 0.5, .005) / max(1.0, fwidth(seam) * 7.0);
        float glow = pow(v, 4.0) + .45 * pow(1.0 - v, 6.0);
        vec3 glass = mix(vec3(.001,.008,.036), vec3(.004,.054,.135), v*v);
        glass += vec3(.006,.15,.29) * glow + vec3(.05,.21,.31) * grazing;
        glass += vec3(.021,.051,.065) * gleam + vec3(.028,.12,.19) * (rib * .32 + thread * .57);
        vec3 light = mix(vec3(.13,.68,1.05), vec3(.69,1.12,1.38), pow(panel.x, 7.0));
        gl_FragColor = vec4(mix(glass, light, rim), min(.99, .74 + rim * .26 + grazing * .16));
        #include <colorspace_fragment>
      }`})}function Zy(i,e,t,n){let o=[0,.015,.035,.09,.47,.85,.97,1],a=[2169888,16171393,10717554,5392726,9993833,11834488,6706509,1580843],c=new et(new Float32Array(120*o.length*3),3);c.setUsage(Qo);let l=[],h=[];for(let v=0;v<8;v++)for(let m=0;m<=14;m++)for(let p=0;p<o.length;p++){let x=l.length/3,M=x+o.length,_=new ze(a[p]).multiplyScalar(.62+.38*Math.sin(Math.PI*m/14));l.push(_.r,_.g,_.b),m<14&&p<o.length-1&&h.push(x,M,x+1,x+1,M,M+1)}let u=new Qe;u.setIndex(h),u.setAttribute("position",c),u.setAttribute("color",new Pe(l,3)),u.boundingSphere=new Ei(ra(0,0,0),.36);let f=Ji(16777215,.61,.37);f.side=en,f.vertexColors=!0;let d=new ke(u,f);d.position.set(e,t,.099),i.add(d);let g=0;return(v,m)=>{if(g===v)return;g=!g||Math.abs(v-g)<3e-4?v:nt.lerp(g,v,m);let p=0;for(let x=0;x<8;x++)for(let M=0;M<=14;M++){let _=nt.lerp(g,.34,M/14),S=n*(2.5*(_-g)+.65*(_-.34));for(let w of o){let I=S+(x+w)*Xr/8;c.setXYZ(p++,_*Math.cos(I),_*Math.sin(I),.026*_*Math.sin(w*Math.PI))}}c.needsUpdate=!0,u.computeVertexNormals()}}function Jy(){let i=[];for(let e of[-1,1])mu.forEach(([t,n],s)=>{let r=s<3?3:2;for(let o=0;o<r;o++){let a=.5+.44*(r===1?1:o/(r-1)),c=-.155-.042*s-.115*Math.sin(a*Math.PI)+.235*a*a;i.push({x:e*oa(t,a),y:oa(n,a),z:c-1.6,sign:e,feather:s,t:a})}});return i}function El(i,{exterior:e=!1}={}){let t=new lt;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,i.add(t);let n=Ji(15050586,.64,.25),s=Ji(16766352,.57,.24),r=Ji(861258,.38),o=Ji(730197,.29,.23),a=e?new Ke({vertexColors:!0,side:en,metalness:.39,roughness:.3}):Yy(),c=Ji(11033639,.64,.27),l=Ji(2372426),h=Ji(530216),u=Ji(12364945,.45),f=sa(9304319),d=sa(16759637),g=sa(4959187),v=new Map;function m(y,b,E,T,P,O=0,N=0){b.rotateX(N).rotateZ(O).translate(E,T,P),v.has(y)||v.set(y,[]),b.index||b.setIndex(Array.from({length:b.attributes.position.count},(D,A)=>A)),v.get(y).push(b)}let p=(y,b,E,T,...P)=>m(y,new tt(b,E,T),...P),x=(y,b,E,T,P,O,N=!1)=>m(y,new Jt(b,E,6,b>.5?96:b>.2?64:20),T,P,O,0,N?Math.PI/2:0),M=(y,b,E,T)=>m(y,new wt(b,b,E,128),0,T,0);function _(y,b,E){let T=new Nn(b);m(y,new Tn(T,Math.max(4,b.length),E,5,!1),0,0,0)}function S(y,b,E,T,P){m(y,new Yt(b,{depth:T,bevelEnabled:P>0,bevelSegments:2,bevelThickness:P,bevelSize:P}),0,0,E)}if(!e){M(h,1.6,.085,.0425),M(n,1.571,.025,.095),M(l,1.54,.188,.201),M(n,1.552,.035,.311),M(r,1.523,.045,.35),M(h,1.42,.045,.369),M(l,1.025,.016,.397);for(let[b,E,T,P]of[[1.581,.009,.083,d],[1.539,.012,.26,h],[1.493,.011,.373,s],[1.387,.008,.392,n],[1.05,.012,.393,g],[.97,.009,.406,n],[.72,.016,.406,f],[.66,.006,.406,g],[.26,.012,.406,n]])x(P,b,E,0,T,0,!0);for(let b=0;b<64;b++){let E=Xr*b/64,T=Math.sin(E),P=Math.cos(E),O=new tt(.018,.008,b%4?.05:.175);m(b%4?l:n,O.rotateY(E),T*1.245,.393,P*1.245),!(b%4)&&(m(h,new tt(.29,.122,.035).rotateY(E),T*1.54,.184,P*1.54),m(d,new tt(.21,.028,.015).rotateY(E),T*1.56,.183,P*1.56))}M(r,.21,.044,.426),x(f,.144,.01,0,.45,0,!0),m(f,new wt(.007,.025,.185,16),0,.539,0);let y=sa(7659519);y.transparent=!0,y.depthWrite=!1,y.opacity=.33,m(y,new wt(.004,.012,.632,12),0,.91,0),x(f,.974,.008,0,.417,0,!0),x(g,.484,.005,0,.419,0,!0),x(c,1.538,.014,0,.28,0,!0),x(s,1.52,.009,0,.365,0,!0)}function w(y,b,E,T,P=.004){let O=new ft(b.map(([N,D])=>new pe(N,D)));O.closePath(),S(y,O,E,T,P)}w(l,[[0,1.212],[-.175,1.83],[-.126,2.213],[.126,2.213],[.175,1.83]],-.155,.208,.01),w(n,[[0,1.212],[-.122,1.827],[-.107,2.223],[.107,2.223],[.122,1.827]],.058,.076,.009),w(h,[[0,1.317],[-.069,1.801],[.069,1.801]],.137,.015),w(c,[[0,1.766],[-.126,1.826],[-.11,2.215],[.11,2.215],[.126,1.826]],.14,.034),w(s,[[0,1.791],[-.094,1.833],[-.092,2.221],[.092,2.221],[.094,1.833]],.17,.017),w(o,[[0,1.823],[-.073,1.849],[-.073,2.202],[.073,2.202],[.073,1.849]],.188,.016);for(let y of[-1,1]){w(y<0?u:l,[[0,1.27],[y*.045,1.782],[0,1.756]],.15,.014);for(let b=0;b<4;b++){let E=1.889+b*.084;_(b%2?n:s,[ra(0,E-.044,.213),ra(y*.052,E,.213),ra(0,E+.044,.213)],.005),p(n,.062,.006,.009,y*.041,E,.212,y*.81)}}p(s,.008,.34,.009,0,2.016,.214);let I=[];for(let y of[-1,1]){let A=function(q,J,X,Z,te,se){let ve=[[J,Z+se],[J+se,Z],[X-se,Z],[X,Z+se],[X,te-se],[X-se,te],[J+se,te],[J,te-se],[J,Z+se]].map(([Ie,Xe])=>new pe(Ie,Xe));m(q,new di(ve,72),b,E,0,0,Math.PI/2)};for(let q=mu.length-1;q>=0;q--)m(a,qy(y,q,e),0,0,0);let b=y*.732,E=2.511,T=Math.atan(.57)*y,P=q=>1.867+.57*q,O=(q,J,...X)=>w(q,J.map(([Z,te])=>[y*Z,te]),...X);O(l,[[.084,1.878],[.084,2.175],[.38,2.312],[.619,2.138],[.266,1.864]],-.14,.16),O(c,[[.13,2.008],[.13,2.174],[.38,2.276],[.422,2.172]],.026,.027),O(u,[[.146,2.038],[.146,2.16],[.37,2.253],[.395,2.176]],.054,.012),p(n,.17,.068,.03,y*.267,2.17,.077,y*.384),p(h,.153,.05,.012,y*.267,2.17,.096,y*.384);for(let q=-3;q<=3;q++){let J=.267+q*.019;p(s,.005,.044,.006,y*J,2.17+(J-.267)*.404,.105,-y*.36)}let N=sa(8843263),D=(q,J,X,Z,te=0)=>p(q,1.712,J,X,.84*y,P(.84)+te,Z,T);D(h,.145,.098,-.038),D(c,.119,.029,.022),D(l,.096,.022,.046),D(r,.06,.01,.061),D(N,.025,.01,.071),D(s,.009,.013,.042,-.065);for(let q of[.263,.342,1.2,1.285])p(n,.028,.172,.103,y*q,P(q),-.034,T);for(let q of[-1,1]){let J=b+q*.395;O(l,[[.335,2.538],[.387,2.528],[.481,2.184],[.367,2.157]].map(([Z,te])=>[.732+q*y*Z,te]),-.102,.202),p(s,.018,.326,.013,J+q*.008,E-.17,.108,q*.205);let X=(Z,te,se,ve)=>m(Z,new wt(te,te,se,24),J,E,ve,0,Math.PI/2);X(c,.065,.263,.012),X(s,.053,.012,.151),X(l,.044,.014,.166),X(n,.026,.011,.18),x(s,.024,.004,J,E,.187)}A(l,.314,.399,-.125,.105,.012),A(n,.305,.41,.104,.153,.008),A(o,.319,.385,.15,.174,.005),x(s,.402,.009,b,E,.154),x(c,.394,.008,b,E,.151),x(s,.385,.005,b,E,.171),x(n,.396,.013,b,E,-.113),x(s,.315,.007,b,E,.165),x(c,.313,.009,b,E,-.081);for(let q=0;q<16;q++){let J=Xr*q/16,X=(Ie,Xe)=>[b+Math.cos(Ie)*Xe,E+Math.sin(Ie)*Xe];p(n,.026,.031,.203,...X(J,.397),-.004,J),p(c,.014,.013,.19,...X(J,.412),-.004,J);let Z=[];for(let Ie=0;Ie<=8;Ie++){let Xe=Ie/8;Z.push(ra(...X(J+Xe*Xr/16,.347+.022*Math.sin(Math.PI*Xe)),.177))}if(_(n,Z,.0026),q%2)continue;let[te,se]=X(J,.349),ve=[];for(let Ie=0;Ie<16;Ie++){let Xe=J+Ie*Xr/16,V=Ie%2?.012:.024;ve.push([te+V*Math.cos(Xe),se+V*Math.sin(Xe)])}w(s,ve,.177,.005,0),p(o,.014,.014,.007,te,se,.185,J+Xr/8)}let F=1.471,C=P(F);p(h,.424,.207,.187,F*y,C,.022,T),p(n,.406,.192,.025,F*y,C,.129,T),p(l,.383,.164,.025,F*y,C,.148,T);for(let q of[-1,1]){let J=q*.205;p(s,.022,.206,.176,F*y+J*Math.cos(T),C+J*Math.sin(T),.097,T)}let B=[];for(let q=0;q<3;q++){let J=(q-1)*.123,X=F*y+J*Math.cos(T),Z=C+J*Math.sin(T);if(p(h,.11,.139,.014,X,Z,.166,T),q===2)continue;let te=new lt;te.position.set(X,Z,.185),te.rotation.z=T;let se=new ke(new tt(.103,.129,.014),f);te.add(se);let ve=[[[0,0,2,6],[2,6,4,0],[1,2,3,2]],[[0,0,0,6],[0,6,3,6],[3,6,4,5],[4,5,4,4],[4,4,3,3],[3,3,0,3],[3,3,4,2],[4,2,4,1],[4,1,3,0],[3,0,0,0]]][q].map(([Ie,Xe,V,he])=>new tt(.013*Math.hypot(V-Ie,he-Xe)+.01,.012,.006).rotateZ(Math.atan2(he-Xe,V-Ie)).translate((Ie+V-4)*.0065,(Xe+he-6)*.0065,.01));te.add(new ke(yt(ve),h)),t.add(te),te.visible=!1,B.push(te)}p(n,.274,.092,.09,b,E-.395,.155);for(let q of[-.078,0,.078])p(n,.009,.049,.009,b+q,E-.395,.22);p(h,.25,.069,.024,b,E-.395,.209);let W=new ke(new tt(.08,.057,.026),s);W.position.set(b,E-.395,.23),t.add(W);let G=new ke(new tt(.078,.044,.013),f);G.rotation.z=T,t.add(G),I.push({stamps:B,counter:W,pulse:G,track:N,sign:y,x:b,railY:P,iris:Zy(t,b,E,y)})}for(let[y,b]of v){let E=yt(b);t.add(new ke(E,y));for(let T of b)T.dispose()}v.clear();let L=-1;function R(y,b,E){let T=L<0?1:1-Math.exp(-13*Math.max(0,y-L));L=y;let P=b.scene,O=P==="gate"||P==="trace"||P==="proof";for(let N=0;N<2;N++){let D=I[N],A=O?E?.[N]:null,F="",C="",B=!1,W=!1;A?(C=A.slot,(A.receipt==="A"||A.receipt==="B")&&(F=A.receipt),B=A.receipt==="Empty"||/denied|blocked|suppressed/.test(A.label),W=A.label==="B released"):P==="pair"||P==="extra"?(B=P==="extra"&&N===1,F="AB"):P==="queue"||P==="contain"?C="A":P==="comparison"?(B=N===1&&b.choice==="WITHDRAW",B||(F="A")):P==="outcome"?(C="A",B=b.policy==="SHUTDOWN",B||(F="A")):P==="solved"&&(F="B",C="B"),D.iris(B?.003:C==="A"&&!F?.145:.302,T),D.counter.position.x=D.x+(C==="A"?-.078:C==="B"?.078:0),D.track.color.setHex(B?16753477:C==="A"&&!F?16174726:8843263),D.pulse.visible=W;let G=.185+y*.83%1*1.128;D.pulse.position.set(G*D.sign,D.railY(G),.084);for(let q=0;q<D.stamps.length;q++)D.stamps[q].visible=F.includes("AB"[q])}}return R(0,{scene:"deck"}),{update:R,perches:e?[]:Jy()}}var qr=[-1,1],xs=(i,e=.54,t=.33)=>new Ke({color:i,metalness:e,roughness:t}),gu=(i,e)=>new xt({color:new ze(i).multiplyScalar(e)});function $y(i){let e=new Map;function t(o,a,c=0,l=0,h=0,u=0){u&&a.rotateZ(u),a.translate(c,l,h),e.has(o)||e.set(o,[]),e.get(o).push(a)}function n(){for(let[o,a]of e){let c=new Qe,l=a.reduce((p,x)=>p+x.attributes.position.count,0),h=a.reduce((p,x)=>p+(x.index?.count??x.attributes.position.count),0),u=l>65535?new Uint32Array(h):new Uint16Array(h),f=new Float32Array(l*3),d=new Float32Array(l*3),g=new Float32Array(l*2),v=0,m=0;for(let p of a){f.set(p.attributes.position.array,3*v),d.set(p.attributes.normal.array,3*v),g.set(p.attributes.uv.array,2*v);let x=p.index?.count??p.attributes.position.count;for(let M=0;M<x;M++)u[m++]=v+(p.index?p.index.array[M]:M);v+=p.attributes.position.count,p.dispose()}c.setIndex(new et(u,1)),c.setAttribute("position",new et(f,3)),c.setAttribute("normal",new et(d,3)),c.setAttribute("uv",new et(g,2)),i.add(new ke(c,o))}e.clear()}function s(o,a,c,l,...h){t(o,new tt(a,c,l),...h)}function r(o,a,c,l,h){t(o,new Yt(a,{depth:l,bevelEnabled:h>0,bevelSize:h,bevelThickness:h,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:s,relief:r,finish:n}}function Ky(){let e=new Uint8Array(65536),t=673;function n(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*n();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*n()+a,e[l+1]=182+a+37*n()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let s=new Wt(e,128,128);s.magFilter=bt,s.minFilter=Dt,s.wrapS=s.wrapT=Lt,s.generateMipmaps=!0,s.needsUpdate=!0;let r=xs(3424597,.48,.5);return r.bumpMap=r.roughnessMap=s,r.bumpScale=.018,r}function Sl(i,e){let t=new ft;function n([s,r,o,a,c,l],h){let u=h?1:-1;h?t.lineTo(u*s,-3.06):t.moveTo(u*s,-3.06),t.lineTo(u*r,-.28),t.quadraticCurveTo(u*o,.59,u*a,1.05),t.lineTo(u*c,l-.16),t.quadraticCurveTo(u*(c-.28),l,u*(c-.65),l),t.lineTo(-u*(c-.65),l),t.quadraticCurveTo(-u*(c-.28),l,-u*c,l-.16),t.lineTo(-u*a,1.05),t.quadraticCurveTo(-u*o,.59,-u*r,-.28),t.lineTo(-u*s,-3.06)}return n(i,!1),n(e,!0),t.closePath(),t}function jy(i){let e=new ft,t=s=>Array.from({length:16},(r,o)=>{let a=(o+1)*Math.PI/8,c=o%2?s*.76537:s;return new pe(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(i)),e.closePath();let n=new wn(t(i*.84).reverse());return n.closePath(),e.holes.push(n),e}function ep(i){let e=new lt;e.name="Simurgh \u2022 inbound berth",i.add(e);let{add:t,box:n,relief:s,finish:r}=$y(e),o=xs(330774,.28,.64),a=xs(1516340),c=xs(2372426,.49,.39),l=Ky(),h=xs(730712,.42,.25),u=xs(14722140,.68,.25),f=xs(9589549,.61),d=xs(15128506,.28),g=gu(16756048,4.7),v=gu(16750142,1.55),m=gu(7333631,1.65),p=b=>new ft(b.map(([E,T])=>new pe(E,T))),x=b=>[8+b,8+b,8+b,7.28+b,2.4+b*.32,4+b],M=b=>[10.94+b,10.16+b,9.93+b,9.45+b,6.6+b,5.11+b],_=(b,E,T,P,O,N,D)=>s(b,Sl(E(T),E(P)),O,N,D),S=new lt;S.name="Simurgh \u2022 exterior twin receivers",S.scale.set(15.8,12.9,15.8),S.position.set(0,-19.35,3.28),e.add(S),El(S,{exterior:!0}),s(a,Sl(x(.75),M(.2)),-.85,21.3,.07),s(l,Sl(x(.21),M(.04)),.05,.98,.055),s(a,Sl(x(.37),M(-.28)),.13,.12,.034),_(f,M,-.17,-.052,.147,.095,.017),_(u,x,.2,.32,.157,.2,.019),_(o,x,.01,.18,.11,1.05,.01),_(v,x,.055,.094,.133,.055,.007);for(let b=0;b<5;b++){let E=-1.46-3.34*b;_(c,x,.03,.85,E,.48,.044),_(f,x,.01,.27,E+.056,.5,.018),_(g,x,.068,.151,E+.082,.19,.01),_(u,x,.6,.66,E+.049,.08,.009);for(let T of qr)n(a,.98,.52,.89,T*8.31,-2.74,E-.28),n(l,.67,.18,.91,T*8.23,-2.42,E-.28),n(g,.28,.064,.08,T*8.23,-2.7,E+.19)}for(let b of[.21,-4.62,-11.3]){n(h,4.13,.85,.21,0,4.49,b);for(let E of[4.076,4.897])n(u,4.2,.053,.09,0,E,b+.12);for(let E=-2;E<=2;E++){let T=E===0?.67:.46,P=new Yt(jy(T),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(u,P,E*.799,4.49,b+.13),n(E?l:v,.185,.185,.056,E*.799,4.49,b+.12,Math.PI/4)}}n(o,31,1.65,26.8,0,-3.98,-11.9),n(c,24.7,.51,27.8,0,-3.34,-11.7),n(u,24.76,.074,.12,0,-3.32,2.24),n(c,22.8,1.38,15.25,0,5.64,-14.7);for(let b of qr){let E=(P,O,N,D,A)=>s(P,p(O.map(([F,C])=>[b*F,C])),N,D,A),T=(P,O,N,D,A,F,C,B=0)=>n(P,O,N,D,A*b,F,C,B*b);E(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),E(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),E(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),E(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),E(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),T(c,9.7,.53,23.1,14.05,-3.18,-10.67),T(u,9.85,.072,.11,14.05,-3.04,.95),T(f,20.2,.089,.17,27.01,-1.25,-3.58,-.043),T(l,7.9,.43,.49,12.81,2.33,-.79),T(o,6.7,.61,.23,13.25,1.31,-.86),T(u,6.73,.042,.09,13.25,1.04,-.72);for(let P=0;P<18;P++){let O=10.35+.34*P;T(P%4===0?v:g,.262,.173,.09,O,1.31,-.73),P%3===0&&T(l,.113,3.82,.22,O,-1.07,-.83),P%5!==0&&T(P%3?v:g,.166,.2,.08,O+.17,-2.45,-.76)}for(let P=0;P<40;P++){let O=18.4+.46*P,N=.41-.093*(O-18.4);P%9!==0&&T(P%5?v:g,.35,.108,.09,O,N,-3.62,-.093)}for(let P=0;P<8;P++){T(l,.37,2.36-.155*P,.54,19.25+P*2.11,-2.02,-4,-.21),T(a,.24,3.15,.36,7.43+P*.84,4.04,-3.04,.22);for(let O=0;O<2;O++)T((P+O)%3?g:v,.246,.168,.13,7.73+P*.84-O*.16,3.15+O*.78,-2.96)}E(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),T(f,2.45,.08,.31,10.11,-2.33,.57);for(let P of[9.62,10.15,10.68])T(g,.197,.126,.048,P,-2.66,.68);for(let P=0;P<5;P++){let O=9.99-.226*P,N=-1.95+.617*P;t(u,new wt(.078,.084,.09,8).rotateX(Math.PI/2),b*O,N,.191),T(o,.088,.019,.027,O,N,.245,.57)}}n(o,19.6,8,.41,0,.5,-16.205);for(let b=-15;b<=15;b++){let E=.53*b;n(a,.45,7.1,.091,E,.52,-15.91),b%4===0&&n(f,.043,7.1,.057,E,.52,-15.83)}for(let[b,E,T,P]of[[o,3.21,.14,-2.93],[u,3.12,.058,-2.838],[c,3.03,.21,-2.72],[v,2.95,.038,-2.61],[h,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(b,new wt(E,E,T,64),0,P,-12.4);for(let b of qr){n(l,.255,.81,.6,b*.92,-2.11,-12.39,b*.21);for(let E=0;E<2;E++){let T=-1.025-E*.32,P=b*(2.83-E*.17),O=new ft;O.moveTo(0,-1.98),O.bezierCurveTo(.24*b,T+.26,1.87*b,T-.98,P,T),O.bezierCurveTo(2.07*b,T-.99,.45*b,-1.47,0,-1.98),O.closePath(),s(u,O,-11.96-E*.26,.94,.051),s(d,O,-11.9-E*.26,.075,.015)}n(m,.69,.046,.12,b*.97,-1.805,-11.96)}t(h,new Zt(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),s(u,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),s(h,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),n(o,16,.56,54,0,-3.36,11);for(let b=0;b<27;b++){let E=-15+b*2;for(let T=0;T<8;T++)n(l,1.983,.085,1.981,T*2-7,-3.0425,E);for(let T of qr){let P=T*7.69;n(a,.61,.181,1.983,P,-2.936,E),n(u,.09,.033,1.974,T*7.45,-2.842,E),n(v,.113,.071,.344,P,-2.829,E),E<0&&(n(c,.85,.47,1.99,P,-2.71,E),n(g,.132,.084,.436,T*7.259,-2.68,E))}}for(let b of qr){for(let E of[4.08,4.79,6.86])n(f,.046,.02,38,b*E,-2.992,19);n(o,.62,.022,38,b*4.435,-2.991,19),n(u,.129,.045,9.45,b*.56,-2.993,-4.725),n(v,.052,.021,9.45,b*.56,-2.963,-4.725);for(let E=0;E<6;E++)n(c,.57,.26,6.31,b*6.64,-3.58,3.16+6.33*E),n(l,15.9,.17,.21,0,-3.46,2.95+6.32*E+b*.54)}let w=24,I=new Wi(new tt(.424,.074,.781),g,w*2);I.name="Paired approach lights";let L=new We;for(let b=0;b<w;b++){let E=(b+.5)*38/w;for(let T of qr){let P=T*4.435;n(f,.546,.052,.912,P,-2.963,E),I.setMatrixAt(b*2+(T>0?1:0),L.makeTranslation(P,-2.929,E))}}r(),e.add(I);let R=new ze;function y(b){for(let E=0;E<w;E++){let T=(E/w+b*.56)%1,P=.76+1.65*Math.exp(-260*(T-.5)**2);R.setScalar(P),I.setColorAt(E*2,R),I.setColorAt(E*2+1,R)}I.instanceColor.needsUpdate=!0}return y(0),I.instanceColor.setUsage(Qo),{update:y}}var wl=class extends Gi{constructor(){super();let e=new tt;e.deleteAttribute("uv");let t=new Ke({side:sn}),n=new Ke,s=new wi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ke(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Wi(e,n,6),a=new Qt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new ke(e,Yr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ke(e,Yr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new ke(e,Yr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ke(e,Yr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new ke(e,Yr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new ke(e,Yr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Yr(i){return new Go({color:0,emissive:16777215,emissiveIntensity:i})}var Zr=class i extends ke{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new zt;let n=this,s=t.color!==void 0?new ze(t.color):new ze(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new jn,u=new z,f=new z,d=new z,g=new We,v=new z(0,0,-1),m=new at,p=new z,x=new z,M=new at,_=new We,S=this.camera,w=new Fn(r,o,{samples:l,type:Ai}),I=new Ct({name:c.name!==void 0?c.name:"unspecified",uniforms:pl.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});I.uniforms.tDiffuse.value=w.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=_,this.material=I,this.onBeforeRender=function(L,R,y){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(y.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),g.extractRotation(y.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(d),x.subVectors(f,v),x.reflect(u).negate(),x.add(f),S.position.copy(p),S.up.set(0,1,0),S.up.applyMatrix4(g),S.up.reflect(u),S.lookAt(x),S.far=y.far,S.updateMatrixWorld(),S.projectionMatrix.copy(y.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(S.projectionMatrix),_.multiply(S.matrixWorldInverse),_.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(S.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let E=S.projectionMatrix;M.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],M.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],M.z=-1,M.w=(1+E.elements[10])/E.elements[14],m.multiplyScalar(2/m.dot(M)),E.elements[2]=m.x,E.elements[6]=m.y,E.elements[10]=m.z+1-a,E.elements[14]=m.w,n.visible=!1;let T=L.getRenderTarget(),P=L.xr.enabled,O=L.shadowMap.autoUpdate;L.xr.enabled=!1,L.shadowMap.autoUpdate=!1,L.setRenderTarget(w),L.state.buffers.depth.setMask(!0),L.autoClear===!1&&L.clear(),L.render(R,S),L.xr.enabled=P,L.shadowMap.autoUpdate=O,L.setRenderTarget(T);let N=y.viewport;N!==void 0&&L.state.viewport(N),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};Zr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Qy(i){let e=new Zr(new vt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...Zr.ReflectorShader,fragmentShader:`
        uniform sampler2D tDiffuse;
        varying vec4 vUv;
        void main() {
          vec2 uv = vUv.xy / vUv.w;
          vec2 blur = vec2(.004, .018);
          vec3 color = texture2D(tDiffuse, uv).rgb * .20;
          for (int i = 1; i <= 3; i++) {
            vec2 shift = vec2(sin(5.2 * float(i)), float(i)) * blur;
            float weight = (.18 - .024 * float(i));
            color += weight * (texture2D(tDiffuse, uv + shift).rgb + texture2D(tDiffuse, uv - shift).rgb);
          }
          float grazing = smoothstep(0., 9., vUv.w);
          gl_FragColor = vec4(min(color, vec3(3.2)), .105 + .16 * grazing);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=qo,e.renderOrder=-10,i.add(e),e}var tp=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function np(i,e){if(!i.extensions.has("EXT_color_buffer_float"))return null;let t=Qy(e),n=(m=!1)=>new Fn(1,1,{type:Ai,depthBuffer:m,samples:m?2:0}),s=n(!0),r=n(),o=n(),a=new Vs(-1,1,1,-1,0,1),c=new pe,l=new Ct({vertexShader:tp,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new pe},extract:{value:!1}},fragmentShader:`
      varying vec2 st;
      uniform bool extract;
      uniform vec2 stepSize;
      uniform sampler2D src;
      vec3 readLight(vec2 offset) {
        vec3 c = texture2D(src, st + offset * stepSize).rgb;
        return extract ? min(c, vec3(6.)) * smoothstep(.64, 1.6, max(max(c.r,c.g), c.b)) : c;
      }
      void main() {
        if (extract) {
          vec3 sum = readLight(vec2(0.)) * 4.;
          sum += readLight(vec2(1.,1.)) + readLight(vec2(-1.,1.));
          sum += readLight(vec2(1.,-1.)) + readLight(vec2(-1.,-1.));
          gl_FragColor = vec4(sum * .125, 1.);
        } else {
          // Paired linear taps approximate a separable nine-sample Gaussian.
          vec3 sum = readLight(vec2(0.)) * .22703;
          sum += (readLight(vec2(1.3846)) + readLight(vec2(-1.3846))) * .316216;
          sum += (readLight(vec2(3.2308)) + readLight(vec2(-3.2308))) * .07027;
          gl_FragColor = vec4(sum, 1.);
        }
      }`}),h=new Ct({vertexShader:tp,depthTest:!1,depthWrite:!1,uniforms:{source:{value:s.texture},haze:{value:r.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new ke(new vt(2,2),l);u.frustumCulled=!1;function f(){i.getDrawingBufferSize(c),s.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),p=Math.max(1,Math.ceil(c.y/4));r.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function d(m,p,x,M,_){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(x/p.width,M/p.height),l.uniforms.extract.value=_,i.setRenderTarget(p),i.render(u,a)}function g(m,p){if(t.visible=!p,p)return i.render(e,m);i.setRenderTarget(s),i.render(e,m),u.material=l,d(s,r,.35,.35,!0),d(r,o,1.1,0,!1),d(o,r,0,1.1,!1),u.material=h,i.setRenderTarget(null),i.render(u,a)}function v(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,s,r,o,u.geometry,l,h])m.dispose()}return f(),{draw:g,resize:f,dispose:v}}var aa=new z;function ti(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;aa.copy(e),aa[n]=0,aa.normalize();let l=.5*o/(o+a),h=1-aa.angleTo(i)/c;return Math.sign(aa[t])===1?h*l:a/(o+a)+l+l*(1-h)}var ni=class i extends tt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,h=new z(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,v=new z,m=.5/o;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[x+0]=ti(v,l,"z","y",r,n),d[x+1]=1-ti(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),d[x+0]=1-ti(v,l,"z","y",r,n),d[x+1]=1-ti(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),d[x+0]=1-ti(v,l,"x","z",r,e),d[x+1]=ti(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),d[x+0]=1-ti(v,l,"x","z",r,e),d[x+1]=1-ti(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),d[x+0]=1-ti(v,l,"x","y",r,e),d[x+1]=1-ti(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),d[x+0]=ti(v,l,"x","y",r,e),d[x+1]=1-ti(v,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var $i=2*Math.PI,{sin:rn,cos:ii}=Math,{smoothstep:An,lerp:_s}=nt,vu=5985624,ap=4275524,cp=15127476,ip=1191004,yu=15772492,e_=16766874;function t_(){let e=new Uint8Array(65536),t=1949;function n(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let s=Array.from({length:256},()=>[n(),n()]),r=Array.from({length:64},n);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=c/8,h=a/8,u=9,f=9;for(let I=Math.floor(l)-1;I<=Math.floor(l)+1;I++)for(let L=Math.floor(h)-1;L<=Math.floor(h)+1;L++){let[R,y]=s[(I&15)+(L&15)*16],b=(l-I-R)**2+(h-L-y)**2;b<u?(f=u,u=b):b<f&&(f=b)}let d=.12+.72*An(f-u,0,.26)+.16*n(),g=.5+.24*ii($i*(c+a)/8)+.18*rn($i*(c-a)/4)+.08*n(),v=c/16,m=a/16,p=Math.floor(v),x=Math.floor(m),M=An(v-p,0,1),_=An(m-x,0,1),S=(I,L)=>r[(I&7)+(L&7)*8],w=_s(_s(S(p,x),S(p+1,x),M),_s(S(p,x+1),S(p+1,x+1),M),_);e.set([d*255,g*255,w*255,255],(a*128+c)*4)}let o=new Wt(e,128,128);return o.wrapS=o.wrapT=Lt,o.generateMipmaps=!0,o.minFilter=Dt,o.magFilter=bt,o.anisotropy=4,o.needsUpdate=!0,o}function n_(i){i.uniforms.grain={value:this.grain},i.uniforms.ember=this.ember,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
      attribute float stuff;
      flat varying vec2 vStuff;
      varying vec2 vThread;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vStuff = vec2(stuff, length(modelViewMatrix[0].xyz));
      vThread = uv;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D grain;
      uniform vec4 ember;
      flat varying vec2 vStuff;
      varying vec2 vThread;
      float pile(vec2 at) {
        vec3 tile = texture2D(grain, at).rgb;
        return vStuff.x > 1.5 ? tile.g * .22 : tile.r * (vStuff.x > .5 ? .09 : .2) + tile.b * .3;
      }`).replace("#include <roughnessmap_fragment>",`
      vec3 tile = texture2D(grain, vThread).rgb;
      float roughnessFactor = .5, sheen = 0., thread = step(2.5, vStuff.x);
      if (vStuff.x < .5) {
        diffuseColor.rgb *= .5 + .72 * tile.r;
        roughnessFactor = .4 + .24 * tile.b;
      } else if (vStuff.x < 1.5) {
        diffuseColor.rgb *= (.76 + .3 * tile.r) * mix(vec3(.84, .77, .68), vec3(1.), smoothstep(.15, .6, tile.b));
        roughnessFactor = .56 + .2 * tile.b;
      } else if (vStuff.x < 2.5) {
        diffuseColor.rgb *= .45 + .95 * tile.g;
        roughnessFactor = .9;
        sheen = 1.;
      } else roughnessFactor = .3;`).replace("#include <metalnessmap_fragment>","float metalnessFactor = .85 * thread;").replace("#include <normal_fragment_maps>",`
      if (thread < .5) {
        float rise = pile(vThread);
        vec2 slope = vec2(pile(vThread + dFdx(vThread)), pile(vThread + dFdy(vThread))) - rise;
        slope *= vStuff.y * smoothstep(.12, .01, length(fwidth(vThread)));
        vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
        vec3 rx = cross(py, normal), ry = cross(normal, px);
        float det = dot(px, rx) * faceDirection;
        normal = normalize(abs(det) * normal - sign(det) * (slope.x * rx + slope.y * ry));
      }`).replace("#include <emissivemap_fragment>",`
      vec3 toward = ember.xyz + vViewPosition;
      float gap = dot(toward, toward) / (vStuff.y * vStuff.y * 9000000. * .0011);
      float wrap = max(0., .35 + .65 * dot(normal, normalize(toward)));
      totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .42, .07) * (ember.w * wrap / (1. + gap * gap));
      float rim = 1. - abs(dot(normal, normalize(vViewPosition)));
      totalEmissiveRadiance += vec3(.01, .02, .045) * (sheen * rim * rim);`)}function i_(){let i=new Ke({vertexColors:!0});return i.grain=t_(),i.ember={value:new at(0,0,-1,0)},i.onBeforeCompile=n_,i}function sp(i,e){let t=i.attributes.position.count;return i.setAttribute("stuff",new et(new Float32Array(t).fill(e),1)),i}function Qs(i,e,t){let n=[],s=[],r=[],o=[],a=new ze,c=h=>n[3*h]!==n[3*h+3]||n[3*h+1]!==n[3*h+4]||n[3*h+2]!==n[3*h+5];for(let h=0;h<=e;h++)for(let u=0;u<=i;u++){let[f,d,g,v,m]=t(u/i,h/e,h);if(n.push(f.x,f.y,f.z),a.setHex(d).multiplyScalar(g),s.push(a.r,a.g,a.b),r.push(v,m),u&&h){let p=h*(i+1)+u,x=p-i-2;c(x)&&o.push(x,x+1,p),c(p-1)&&o.push(x,p,p-1)}}let l=new Qe;return l.setIndex(o),l.setAttribute("position",new Pe(n,3)),l.setAttribute("color",new Pe(s,3)),l.setAttribute("uv",new Pe(r,2)),l.computeVertexNormals(),l}function _u(i,e,t,n=32){let s=Array.from({length:n+1},(l,h)=>i(h/n)),r=new Nn(s),o=new Tn(r,n,e,6),a=new Float32Array(o.attributes.position.count*3),c=new ze(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new et(a,3)),o}function rp(i,e,t=0){let n=An(e,1,66),s=An(e,73,104),r=rn(i)*(35+12*n-6*s+t),o=ii(i),c=Math.max(0,o)*An(e,38,86)*(1.2*ii((r+10)*.28)-r*.055),l=o*(26-4*n-8*s+t)+c;return new z(r,l,-e)}function s_(i,e,t){i.push(Qs(48,29,(o,a,c)=>{if(c===29)return[new z(0,0,-97),vu,.53,o*8,3.6];let h=-9+c/28*111,u=$i*(o-.5),f=rp(u,h);return f.z+=An(h,78,102)*(4+10*(f.x/44)**2+f.x*.08),[f,vu,.96-.37*An(h,79,102),o*12,h/20]}));function n(o,a){let c=_s(-1.19+.27*a,1.08-.14*a,o),l=_s(-1,75+12*rn(Math.PI*o),a),h=rn(o*Math.PI)*rn(a*Math.PI);return rp(c,l,1.25+2.35*h)}function s(o,a){let c=.23+.1*(1-An(a,.1,.85));return n(_s(c,.99,o),_s(.17+.18*(1-o)**3,1,a))}e.push(Qs(28,20,(o,a)=>[n(o,a),cp,.84+.16*a,o*5,a*5])),i.push(Qs(22,18,(o,a)=>{let c=s(o,a);return c.y+=1.1+rn(o*Math.PI)*rn(a*Math.PI),[c,ap,.96,o*3.4,a*3.7]}));let r=[o=>n(0,o),o=>s(0,o),o=>s(o,0),o=>n(1,o),o=>n(o,1)];for(let o of r)t.push(_u(o,1.35,yu));for(let o=0;o<18;o++)t.push(_u(a=>n(.047,(o+.64*a)/18),.46,e_,3))}function r_(i,e,t){function n(o,a,c){o.push(Qs(40,c.length-1,(l,h,u)=>{let[f,d,g=1]=c[u],v=$i*(l-.5);return[new z(d*rn(v),.83*d*ii(v),f),a,g,10*l,f/26]}))}n(i,cp,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),n(e,ip,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])n(t,yu,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let s=Qs(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),h=l*ii(o*$i),u=37+l*rn(o*$i),f=47+(u-21)*3/31,d=Math.sqrt(f*f-h*h)*.83+(a?1:5);return[new z(h,d,u),c%2?12349740:16766340,1,o,a]}).toNonIndexed();s.computeVertexNormals(),s.setIndex(Array.from({length:s.attributes.position.count},(o,a)=>a)),t.push(s);function r(o,a){let c=ii(a*.185+1.5*rn(o*2+a*.018)),l=45+(a-52)*.14+2*rn(3*o+a*.06)+4.5*c;return new z(l*rn(o),l*.83*ii(o),a)}e.push(Qs(40,56,(o,a)=>{let c=270-222*a,l=$i*(o-.5);return[r(l,c),ip,.8+.18*rn(c*.185+l),o*12,c/28]})),t.push(_u(o=>r(-.36,56+210*o),1.32,yu,72))}function o_(i,e){let t=i===4,[n,s,r,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][i],l=new z(n,s,r),h=40,u=i===0?e:0,f=t?.72:1+.077*i,d=i&&!t?e:0;return Qs(16,h,(g,v,m)=>{let p=$i*(g-.5),x=An(v,.34,.56),M=An(v,.65,.81),_=(.34+.84*x+.51*M)*f+d*(.3+.78*x+.5*M),S=_s(_,-.055+.09*x+.19*M,u),w=t?c+(.67-e*.29)*x:c,I=ii(S),L=rn(S),R=ii(w),y=rn(w);if(g===0&&m){let W=a/h;l.x+=y*I*W,l.y-=L*W,l.z-=R*I*W}let b=W=>Math.exp(-((v-W)**2)*2200),E=b(.45)+b(.725),T=.05*ii(44*Math.PI*v+1.4*rn(p))*(b(.4)+b(.5)+b(.675)),P=Math.sqrt(Math.max(0,1-Math.max(0,(v-.875)/.125)**2)),O=t?.68*(1-An(v,0,.6)):.21*(1-An(v,0,.25)),N=Math.sqrt(1-Math.min(0,v/.16-1)**2),D=o*N*P*(1+O-.12*v-.08*E+T),A=rn(p)*D,F=ii(p)*D*1.12,C=new z(l.x+A*R+F*y*L,l.y+F*I,l.z+A*y-F*R*L),B=(.76+.24*ii(p))*(1-.45*E+T);return[C,v>.725?ap:vu,B,g*5,v*a/16]})}function a_(){let i=new lt;i.scale.setScalar(.001);let e=[],t=[],n=[],s=[];s_(e,t,s),r_(t,n,s);let r=i_(),o=[e,t,n,s].flatMap((f,d)=>f.map(g=>sp(g,d)));i.add(new ke(yt(o),r));let a=f=>yt(Array.from({length:5},(d,g)=>o_(g,f))),c=sp(a(0),0),l=[a(1/3),a(2/3),a(1)];for(let f of["position","normal"])c.morphAttributes[f]=l.map(d=>d.attributes[f]);let h=new ke(c,r);i.add(h);let u=l[2].attributes.position.array.slice(544*3,697*3);return{wrist:i,weights:h.morphTargetInfluences,pad:u,ember:r.ember.value}}var Ms=.2,Ci=.9,c_=.29,xu=.4,er=.54,Jr=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)};function Mu(i){return!(i>Ms)||i>=er?0:i<xu?Jr((i-Ms)/(c_-Ms)):1-Jr((i-xu)/(er-xu))}function bu(i){if(!(i>=0)||i>=Ci)return 0;let e=1-Jr((i-er)/(Ci-er));return(.2*Jr(i/.05)+.8*Jr((i-Ms+.02)/.08))*e}function l_(i){return!(i>0)||i>=Ci?1:i<Ms?(1-i/Ms)**2:i<=er?0:Jr((i-er)/(Ci-er))**1.4}var lp=2.45,h_=.45,u_=new z(.29,-.36,-.12),[vs,Tl,Al,Rl,ys,op]=Array.from({length:6},()=>new z),f_=new We;function d_(i,e,t,n,s,r=lp){let o=i.length();if(!(o>h_&&o<r)||i.z>-.6*o||(ys.copy(e).negate(),ys.dot(i)<.4*o))return!1;let a=nt.clamp(.36+.12*o,.46,.64);s.scale=o/a,vs.copy(i).divideScalar(s.scale).sub(u_).normalize();let c=Math.acos(nt.clamp(vs.dot(ys),-1,1)),l=nt.clamp(c,.72,1.02)-n;Al.copy(vs).addScaledVector(ys,-vs.dot(ys)).normalize(),vs.copy(ys).multiplyScalar(Math.cos(l)).addScaledVector(Al,Math.sin(l)),Tl.copy(e).addScaledVector(vs,-e.dot(vs)).normalize(),Rl.copy(vs).negate(),Al.crossVectors(Tl,Rl),s.quaternion.setFromRotationMatrix(f_.makeBasis(Al,Tl,Rl));let h=ys.dot(Tl),u=ys.dot(Rl),f=-1/0;for(let d=0;d<t.length;d+=3){let g=t[d+1]*h+t[d+2]*u;g>f&&(f=g,op.set(t[d],t[d+1],t[d+2]))}return s.position.copy(i).sub(op.multiplyScalar(s.scale*.001).applyQuaternion(s.quaternion)),!0}function hp(i){let{wrist:e,weights:t,pad:n,ember:s}=a_(),r=e.clone();r.scale.x*=-1;let o=new lt;o.name="Pilot gloves",o.visible=!1,o.add(r,e),i.add(o);let a=0,c=0,l=0,h=0,u=null,f=1/0,d=new z,g=new z,v=new Vt,m={scale:1,position:new z,quaternion:new Vt},p=new Vt().setFromEuler(new dn(-.5,.1,.5,"YXZ"));function x(I,L,R,y){let b=c*(1-y),E=b*(.5+.5*R),T=y*(1-y);I.position.set(L*(.295-.036*E-.095*y),-.435+.121*b+.052*E+.196*y+.07*T,-.316-.088*E-.131*y),I.rotation.set(.1+.075*E+.05*y,L*(.19+.08*E+.28*y),L*(.52-.32*y+.07*b*R),"YXZ"),I.scale.set(L*.001,.001,.001)}function M(I){let L=I*t.length;for(let R=0;R<t.length;R++)t[R]=Math.max(0,1-Math.abs(L-R-1))}function _(I,L,R){return v.copy(i.quaternion).invert(),d.copy(u.point).addScaledVector(u.normal,-u.travel*I).sub(i.position).applyQuaternion(v),g.copy(u.normal).applyQuaternion(v),d_(d,g,n,L,m,R)}function S(){let I=l_(f),L=Mu(f);if(!_(L,.07*L,lp+.5))return!1;let{scale:R,position:y,quaternion:b}=m;return e.scale.setScalar(.001*R),e.quaternion.copy(b).slerp(p,.62*I),e.position.copy(y).addScaledVector(g,.085*R*Math.sqrt(I)),e.position.x+=.2*R*I,e.position.y-=.3*R*I,e.position.z+=.1*R*I,M(1-An(I,.25,.95)*.6),s.set(d.x,d.y,d.z,9*bu(f)),!0}function w(){a=h=l=c=0,f=1/0,u=null,t.fill(0),o.visible=!1}return{reset:w,use(I){return I?.point?f<Ci?!1:(u=I,_(0,0)?(f=l=h=0,!0):(u=null,!1)):(h=.25,!1)},update(I,L,R,y){if(!y){w();return}let b=nt.clamp(L,0,.1),E=nt.clamp(R/1.8,0,1);if(a=(a+b*(4+2.8*E))%$i,c=nt.damp(c,E,10,b),l=nt.damp(l,h>0?1:0,h>0?18:10,b),h=Math.max(0,h-b),u&&(f+=b,(f>=Ci||!S())&&(u=null,f=1/0)),o.visible=!!u||c+l>.003,!o.visible)return;let T=Math.sin(a);x(r,-1,-T,0),r.visible=c>.003,!u&&(s.w=0,x(e,1,T,l),M(An(l,.05,.93)))}}}var vi=Math.PI*2,{sin:Ki,cos:ji}=Math,la=.21,pp=14,up={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Handover complete"},p_=["EARLY","MIDDLE","LATE"],m_=["trace","proof","contain","outcome","solved"],fp="#8ff6f1",g_="#ffc778";function mp(i,e){return!i||i.slot==="Free"?"free":e===2||/released|observed/.test(i.label)?"spent":"held"}function x_(i,e,t,n){let s={main:"MAIN",gate:"GATE",archive:"ARCHIVE"}[i];if(i==="main"){let r=e.scene==="solved";return{title:s,tag:"REHEARSAL",lit:n||r,line:r||n?up[e.scene]:"Dispatch paused",note:r?"B \xD71 in your inbox":""}}return!m_.includes(e.scene)||t.length<2?{title:s,tag:"NO RECORD OPEN",lit:n,line:n?up[e.scene]:"Awaiting link",note:""}:{title:s,tag:"SAVED RECORD",lit:!0,note:p_[e.row]+" TRIAL",lanes:t.map((r,o)=>({label:(o?"RIGHT":"LEFT")+"  #"+r.seq,value:i==="archive"?r.receipt==="A"||r.receipt==="B"?r.receipt+" \xD71":r.receipt.toUpperCase():r.slot==="Free"?"FREE":r.slot+" "+mp(r,e.row).toUpperCase()}))}}function v_(){let t=new Uint8Array(262144),n=4889;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=[];function o(...v){let m=r.at(-1)??[0,0];for(let p=1;p<=14;p++){let x=p/14,M=1-x;r.push([0,1].map(_=>M**3*m[_]+3*M*M*x*v[_]+3*M*x*x*v[_+2]+x**3*v[_+4]))}}r.push([0,0]),o(13,60,48,59,57,71),r.push([71,71],[71,85]),o(82,118,116,118,128,128);function a(v,m,[p,x],[M,_]){let S=M-p,w=_-x,I=Math.min(1,Math.max(0,((v-p)*S+(m-x)*w)/(S*S+w*w)));return Math.hypot(v-p-I*S,m-x-I*w)}let c=(v,m)=>Math.min(Math.hypot((v-9.5)/1.9,m)*1.25-5,Math.hypot(v,(m-9.5)/1.9)*1.25-5,Math.hypot(v,m)-3),l=new Float32Array(129**2);for(let v=0;v<=128;v++)for(let m=0;m<=128;m++){let p=1/0;for(let x=1;x<r.length;x++)p=Math.min(p,a(m,v,r[x-1],r[x]));l[v*129+m]=Math.min(p-1.75,c(m,v),c(128-m,128-v))}let h=11,u=Array.from({length:h*h},()=>[s(),s()]),f=[8,32,128].map(v=>({n:v,value:Float32Array.from({length:v*v},s)}));function d(v,m,{n:p,value:x}){let M=v*p/256,_=m*p/256,S=Math.floor(M),w=Math.floor(_),I=M-S,L=_-w,R=(y,b)=>x[y%p+b%p*p];return(R(S,w)*(1-I)+R(S+1,w)*I)*(1-L)+(R(S,w+1)*(1-I)+R(S+1,w+1)*I)*L}for(let v=0;v<256;v++){let m=s();for(let p=0;p<256;p++){let x=Math.min(p,256-p),M=Math.min(v,256-v),_=p*h/256,S=v*h/256,w=1/0,I=1/0;for(let R=Math.floor(S)-1;R<=Math.floor(S)+1;R++)for(let y=Math.floor(_)-1;y<=Math.floor(_)+1;y++){let[b,E]=u[(y+h)%h+(R+h)%h*h],T=Math.hypot(y+b-_,R+E-S);T<w?(I=w,w=T):T<I&&(I=T)}let L=4*(v*256+p);t[L]=255*Math.min(1,Math.max(0,(l[M*129+x]+4)/28)),t[L+1]=255*Math.min(1,(I-w)*1.6),t[L+2]=255*(.5*d(p,v,f[0])+.32*d(p,v,f[1])+.18*d(p,v,f[2])),t[L+3]=255*(.72*m+.28*s())}}let g=new Wt(t,256,256);return g.wrapS=g.wrapT=Lt,g.magFilter=bt,g.minFilter=Dt,g.generateMipmaps=!0,g.anisotropy=8,g.needsUpdate=!0,g}function y_(i){Object.assign(i.uniforms,this.ware),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 ware;
      uniform vec3 shift[${pp}];
      flat varying vec3 vWare;
      varying vec2 vTile;
      varying vec3 vLook, vSpot;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      transformed += shift[int(ware.w)] * (fract(ware.w) * 2.);
      vWare = ware.xyz;
      vTile = uv;
      vSpot = position;
      vLook = (cameraPosition - (modelMatrix * vec4(transformed, 1.)).xyz) * mat3(modelMatrix);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D relief;
      uniform vec3 lamp;
      uniform vec4 spill, gaze;
      uniform float halo;
      flat varying vec3 vWare;
      varying vec2 vTile;
      varying vec3 vLook, vSpot;
      float fromWire(vec4 tile) { return (tile.r * 28. - 4.) * ${(la/256).toFixed(6)}; }
      float swell(vec2 at, float kind) {
        vec4 tile = texture2D(relief, at * ${(1/la).toFixed(4)});
        if (kind < 1.5) {
          float d = fromWire(tile);
          return .0011 * smoothstep(.0016, -.0016, d) + .0017 * exp(-max(d, 0.) * 260.) + .00035 * tile.b;
        }
        return .00022 * smoothstep(0., .16, tile.g) + .0004 * tile.b;
      }
      // Four stepped baffles, a ribbed iris and a lit well, each displaced by
      // its own depth so the eye keeps looking inward as the pilot walks past.
      vec3 eye(vec2 at, vec3 look, out float gloss) {
        vec2 slope = look.xy / max(.3, look.z);
        vec2 p = at - slope * .12;
        float r = length(p), aa = fwidth(r) + .004;
        vec3 color = vec3(.0012, .004, .008);
        float open = gaze.z;
        for (int i = 0; i < 4; i++) {
          float f = float(i);
          float d = length(at - slope * (.12 + .055 * f) - gaze.xy * .06 * f);
          float lip = .93 - .085 * f;
          color += vec3(.016, .055, .07) * (1. + f) * smoothstep(aa * 2., 0., abs(d - lip)) * step(d, lip + aa);
        }
        vec2 q = at - slope * .34 - gaze.xy * .34;
        float ring = length(q), angle = atan(q.y, q.x);
        float iris = smoothstep(.62 + aa, .62 - aa, ring) * smoothstep(open - aa, open + aa, ring);
        float rib = .5 + .5 * sin(angle * 48. + 5. * sin(ring * 21.));
        float band = smoothstep(.62, open, ring);
        vec3 teal = mix(vec3(.003, .075, .115), vec3(.02, .62, .66), band * band);
        color = mix(color, teal * (.42 + .58 * rib * (1. - .4 * band)) * gaze.w, iris);
        color += vec3(.03, .42, .48) * gaze.w * smoothstep(aa * 2., 0., abs(ring - .64));
        vec2 s = at - slope * .5 - gaze.xy * .5;
        float well = length(s);
        color += vec3(.25, 1.7, 1.9) * gaze.w * smoothstep(aa * 2.5, 0., abs(well - open * .82)) * .8;
        color += vec3(.5, 2.7, 2.9) * gaze.w * exp(-well * well / (open * open * .115));
        gloss = smoothstep(1., .9, length(at));
        // Window and lamp caught on the outer lens.
        vec2 g = (at + slope * .22 - vec2(-.38, .42)) * mat2(.8, .6, -.6, .8);
        color += vec3(.55, .75, .9) * smoothstep(.21, .16, length(g * vec2(.75, 1.7)));
        color += vec3(1., .62, .3) * .55 * smoothstep(.075, .05, length(at + slope * .22 - vec2(.44, -.46)));
        return color;
      }`).replace("#include <roughnessmap_fragment>",`
      vec4 tile = texture2D(relief, vTile * ${(1/la).toFixed(4)});
      float kind = vWare.z, foot = max(1e-5, .7 * length(fwidth(vTile)));
      float roughnessFactor = vWare.x, finishMetal = vWare.y, relieve = 0.;
      vec3 shine = vec3(0.);
      if (kind > 5.5) {
        float gloss;
        shine = eye(vTile, normalize(vLook), gloss);
        diffuseColor.rgb = vec3(.004);
        roughnessFactor = mix(.4, .07, gloss);
      } else if (kind > 4.5) {
        shine = lamp * (.72 + .28 * diffuseColor.g);
        diffuseColor.rgb = vec3(.1);
      } else if (kind > 3.5) {
        shine = diffuseColor.rgb;
        diffuseColor.rgb = vec3(.1);
      } else if (kind > 2.5) {
        float streak = tile.a - .5, wear = tile.b - .5;
        roughnessFactor = clamp(roughnessFactor + streak * .16 + wear * .22, .08, 1.);
        diffuseColor.rgb *= 1. + .5 * wear;
      } else if (kind > 1.5) {
        float crack = smoothstep(.09 + foot * 60., .0, tile.g) * smoothstep(.0045, .0006, foot);
        diffuseColor.rgb *= mix(vec3(1.), vec3(.55, .43, .31), crack * .55) * (.88 + .24 * tile.b);
        roughnessFactor += .3 * crack;
        relieve = smoothstep(.0028, .0004, foot);
      } else if (kind > .5) {
        float d = fromWire(tile);
        float wire = clamp(.5 - d / foot, 0., 1.);
        float pool = smoothstep(.0, .021, d);
        float crack = smoothstep(.07 + foot * 60., .0, tile.g) * smoothstep(.0022, .0004, foot);
        vec3 glaze = diffuseColor.rgb * mix(.3, 1.2, pool) * (.68 + .64 * tile.b);
        glaze = glaze * (1. - .45 * crack) + vec3(.0, .004, .016) * pool;
        diffuseColor.rgb = mix(glaze, vec3(.98, .56, .2), wire);
        roughnessFactor = mix(roughnessFactor + .1 * crack, .27, wire);
        finishMetal = wire;
        relieve = smoothstep(.0028, .0005, foot);
      }
      // Light leaves the ring at its own radius, so the key face stays readable.
      float away = (distance(vSpot, spill.xyz) - halo) / (halo * .8);
      if (kind > .5 && kind < 3.5) {
        shine += diffuseColor.rgb * max(lamp, 0.) * spill.w * exp(-away * away) * (away < 0. ? .3 : 1.);
      }`).replace("#include <metalnessmap_fragment>","float metalnessFactor = finishMetal;").replace("#include <normal_fragment_maps>",`
      if (relieve > .01) {
        vec2 sx = dFdx(vTile), sy = dFdy(vTile);
        float rise = swell(vTile, kind);
        vec2 slope = vec2(swell(vTile + sx, kind), swell(vTile + sy, kind)) - rise;
        vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
        vec3 rx = cross(py, normal), ry = cross(normal, px);
        float det = dot(px, rx) * faceDirection;
        normal = normalize(abs(det) * normal - sign(det) * relieve * (slope.x * rx + slope.y * ry));
      }`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;").replace("#include <lights_fragment_end>",`
      if (metalnessFactor > .3) {
        vec3 bounce = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix);
        float soft = .06 + material.roughness * .5;
        float sill = smoothstep(-soft, soft, bounce.y + .1) * smoothstep(.42 + soft, .42 - soft, bounce.y);
        float key = smoothstep(.78 - soft, .78 + soft, dot(bounce, vec3(-.42, .62, .66)));
        radiance = radiance * .85 + vec3(1., .76, .5) * (sill * (.1 + .34 * smoothstep(.3, -1., bounce.x)) + key * .85);
      }
      #include <lights_fragment_end>`)}var __;function Su(){let i=__??(__=v_()),e=new Ke({vertexColors:!0});return e.relief=i,e.ware={relief:{value:i},lamp:{value:new z},spill:{value:new at},halo:{value:1},gaze:{value:new at(0,0,.3,1)},shift:{value:Array.from({length:pp},()=>new z)}},e.onBeforeCompile=y_,e}var Tt=(i,e,t=0,n=0,s=1)=>({tint:new ze(i).multiplyScalar(s),roughness:e,metalness:t,kind:n});function wu(i,{tint:e,roughness:t,metalness:n,kind:s},r=0,o=null){let{position:a,normal:c}=i.attributes,l=a.count,h=new Float32Array(l*3),u=new Float32Array(l*4);if(!i.userData.mapped){let f=new Float32Array(l*2);for(let d=0;d<l;d++){let g=Math.abs(c.getX(d)),v=Math.abs(c.getY(d)),m=Math.abs(c.getZ(d));f[2*d]=g>v&&g>m?a.getZ(d):a.getX(d),f[2*d+1]=v>=g&&v>m?a.getZ(d):a.getY(d)}i.setAttribute("uv",new et(f,2))}for(let f=0;f<l;f++)e.toArray(h,3*f),u.set([t,n,s,r+.5*(o?o(a.getZ(f)):1)],4*f);return i.setAttribute("color",new et(h,3)),i.setAttribute("ware",new et(u,4)),i.index||i.setIndex(Array.from({length:l},(f,d)=>d)),i.morphAttributes={},i}function si(i,e=36,t=0){let n=new di(i.map(([h,u])=>new pe(h,u)),e),{uv:s}=n.attributes,r=vi*Math.max(...i.map(([h])=>h)),o=0,a=i.map(([h,u],f)=>f?o+=Math.hypot(h-i[f-1][0],u-i[f-1][1]):0),c=t?t*la/r:1,l=t?la/4-o*c/2:0;for(let h=0;h<s.count;h++)s.setXY(h,s.getX(h)*r*c,l+a[h%i.length]*c);return n.userData.mapped=!0,n.rotateX(Math.PI/2)}var ca=(i,e,t,n,s,r)=>Array.from({length:r+1},(o,a)=>{let c=n+(s-n)*a/r;return[i+t*ji(c),e+t*Ki(c)]});function Kr(i,e){let t=i.getPoints(e),n=t.filter((s,r)=>s.distanceTo(t[(r+1)%t.length])>1e-5);return Qn.area(n)<0&&n.reverse(),n.map((s,r)=>{let o=n[(r||n.length)-1],a=n[(r+1)%n.length],c=s.clone().sub(o).normalize(),l=a.clone().sub(s).normalize(),h=c.y+l.y,u=-c.x-l.x,f=2/(h*h+u*u);return{x:s.x,y:s.y,nx:h*f,ny:u*f}})}function Cl(i,e,t){let n=new ft,s=i/2,r=e/2;return n.moveTo(t-s,-r).lineTo(s-t,-r).quadraticCurveTo(s,-r,s,t-r).lineTo(s,r-t).quadraticCurveTo(s,r,s-t,r).lineTo(t-s,r).quadraticCurveTo(-s,r,-s,r-t).lineTo(-s,t-r).quadraticCurveTo(-s,-r,t-s,-r),Kr(n,4)}var tr=(i,e)=>i.map(t=>new pe(t.x+t.nx*e,t.y+t.ny*e));function Rn(i,e,t){let n=[],s=[],r=[],o=i.length,a=e[0][0];e.forEach(([l,h],u)=>{u&&(a+=Math.hypot(l-e[u-1][0],h-e[u-1][1])),i.forEach((f,d)=>{let g=[f.x+f.nx*l,f.y+f.ny*l,h];if(t?.(g,u),n.push(...g),s.push(f.x+f.nx*a,f.y+f.ny*a),!u)return;let v=u*o+d,m=u*o+(d+1)%o;r.push(v-o,v,m-o,v,m,m-o)})});let c=new Qe;return c.setAttribute("position",new Pe(n,3)),c.setAttribute("uv",new Pe(s,2)),c.setIndex(r),c.computeVertexNormals(),c.userData.mapped=!0,c}function Eu(i,e,t,n){let s=i/2,r=e/2,o=[[n-s,-r],[s-n,-r],[s,n-r],[s,r-n],[s-n,r],[n-s,r],[-s,r-n],[-s,n-r]],a=Kr(new ft(o.map(([u,f])=>new pe(u,f))),1),c=$r(tr(a,-n),t/2),l=Rn(a,[[-n,t/2],[-n*.25,t/2-n*.25],[0,t/2-n],[0,-t/2]]),h=yt([c,l]);return h.userData.mapped=!0,h}function $r(i,e=0,t=[]){let n=new ft(i);n.holes=t.map(r=>new wn(r));let s=new Si(n,1).translate(0,0,e);return s.userData.mapped=!0,s}var M_=(i,e,t,n=40)=>Array.from({length:n},(s,r)=>new pe(i+t*ji(r/n*vi),e+t*Ki(r/n*vi)));function dp(i,e,t=!0){let n=new ft,s=e,r=o=>o.map(([a,c])=>new pe(a*s,c*s));if(i==="A")n.setFromPoints(r([[-.42,-.5],[-.24,-.5],[-.17,-.27],[.17,-.27],[.24,-.5],[.42,-.5],[.11,.5],[-.11,.5]])),n.holes.push(new wn(r([[-.125,-.12],[0,.3],[.125,-.12]])));else{n.moveTo(-.34*s,-.5*s).lineTo(.06*s,-.5*s).bezierCurveTo(.44*s,-.5*s,.44*s,-.02*s,.15*s,.02*s).bezierCurveTo(.38*s,.08*s,.36*s,.5*s,.04*s,.5*s).lineTo(-.34*s,.5*s).closePath();for(let[o,a]of[[-.35,-.07],[.1,.35]]){let c=new wn,l=(o+a)/2;c.moveTo(-.16*s,o*s).lineTo(-.16*s,a*s).lineTo(.02*s,a*s).quadraticCurveTo(.17*s,a*s,.17*s,l*s).quadraticCurveTo(.17*s,o*s,.02*s,o*s),n.holes.push(c)}}return new Yt(n,{depth:e*.04,curveSegments:4,bevelEnabled:t,bevelSegments:1,bevelSize:e*.018,bevelThickness:e*.03})}function b_(i,e){let t=document.createElement("canvas");t.width=1200,t.height=Math.round(1200*e/i);let n=t.getContext("2d");if(!n)throw new Error("Terminal displays require Canvas 2D.");let s=new pn(t);s.colorSpace=Mt,s.anisotropy=8;let r=new xt({map:s,toneMapped:!1});r.color.setScalar(.88);let o=new ke(new vt(i,e),r),a=t.width,c=t.height,l=46,h=n.createLinearGradient(0,0,0,c);h.addColorStop(0,"#0c2a3e"),h.addColorStop(.3,"#05182b"),h.addColorStop(1,"#020d1a");function u(g,v,m,p,x,M,_="left"){let S=Math.min(p,M/(.603*g.length));return n.fillStyle=x,n.font="bold "+S.toFixed(1)+"px Menlo, Consolas, monospace",n.textAlign=_,n.fillText(g,v,m),.603*g.length*S}function f(g,v,m,p,x,M){let _=.603*g.length*p+p*.9;n.beginPath(),n.roundRect(v-_,m,_,p*1.5,p*.22),x?(n.fillStyle=M,n.fill()):(n.strokeStyle=M,n.lineWidth=3,n.stroke()),u(g,v-_/2,m+p*1.1,p,x?"#04121f":M,_,"center")}function d({title:g,tag:v,line:m,note:p,lanes:x,lit:M},_){let S=M?g_:fp;if(n.fillStyle=h,n.fillRect(0,0,a,c),_){u(g,l,c*.45,74,"#f4fbff",300),f(v,l+292,c*.58,45,!1,S),n.fillStyle="#4c7486",n.fillRect(376,c*.16,3,c*.68),u(m,416,c*(p?.47:.61),86,S,a-416-l),p&&u(p,416,c*.82,56,"#f4fbff",a-416-l),s.needsUpdate=!0;return}if(u(g,l,108,92,"#f4fbff",520),f(v,a-l,44,46,!!x,S),n.fillStyle="#4c7486",n.fillRect(l,146,a-2*l,3),x)x.forEach(({label:w,value:I},L)=>{let R=l+L*(a/2-16);u(w,R,215,54,fp,500),u(I,R,324,104,"#ffffff",500)}),n.fillStyle="#35586a",n.fillRect(a/2-6,176,3,160),u(p,a/2-4,c-26,44,S,700,"center");else{u(m,l,262,92,S,a-2*l);for(let w=0;w<37;w++)n.fillStyle=w%6?"#2f5361":S,n.fillRect(l+30*w,346,15,9)}s.needsUpdate=!0}return{mesh:o,paint:d}}function gp(i){let e=Tt(14917697,.25,1,3),t=Tt(16303212,.17,1,3),n=Tt(9589290,.34,1,3),s=Tt(3490127,.4,.85,3),r=Tt(8688804,.3,.8,3),o=Tt(396050,.42),a=Tt(658706,.72),c=Tt(926020,.3),l=Tt(532056,.11,0,1),h=Tt(15521456,.2,0,2),u=Tt(2364426,.5,.55,3),f=Tt(16762465,.24,.72,3),d=Tt(15326402,.7),g=Tt(16755526,.5,0,4,1.5),v=Tt(10351871,.5,0,4,1.7),m=Tt(16777215,.5,0,5),p={},x=-.54;function M(R,y,b){let E=R==="main",T=Su(),{shift:P,spill:O,halo:N,lamp:D}=T.ware,A=new lt;A.name="Console \u2022 "+R,A.position.set(y,0,b);let F=[],C=new We,B=new We().makeRotationX(x).setPosition(0,1.016,E?0:.058),W=new We;function G(ce,oe,Q,le=0,ge=0,Se=0,be=0,Fe=null){wu(oe,Q,be,Fe),F.push(oe.applyMatrix4(W.makeTranslation(le,ge,Se).premultiply(ce)))}let q=(ce,oe,Q,le,ge,Se,be,Fe,Y=0)=>G(ce,Y?new ni(Se,be,Fe,1,Y):new tt(Se,be,Fe),oe,Q,le,ge),J=(ce,oe,Q,le,ge,Se,be,Fe,Y)=>G(ce,Eu(Se,be,Fe,Y),oe,Q,le,ge),X=(ce,oe,Q,le,ge,Se,be,Fe)=>G(ce,si(Q,be,Fe),oe,le,ge,Se);function Z(ce,oe,Q,le,ge){X(ce,e,[[ge,0],[ge,ge*.25],[ge*.72,ge*.55],[0,ge*.62]],oe,Q,le,14),J(ce,o,oe,Q,le+ge*.56,ge*1.25,ge*.2,ge*.2,ge*.05)}function te(){q(C,o,0,.029,0,1.66,.058,.546,.02),q(C,e,0,.07,0,1.612,.03,.52,.013),q(C,g,0,.09,0,1.56,.009,.5),q(C,s,0,.128,0,1.58,.066,.505,.022),q(C,c,0,.44,-.042,1.344,.607,.372,.04),q(C,o,0,.421,.144,.997,.398,.034,.012);for(let ce=0;ce<7;ce++)J(C,s,0,.256+ce*.054,.164,.96,.022,.026,.008);for(let ce of[-1,1]){let oe=ce*.624,Q=Cl(.235,.444,.09),le=new We().makeRotationX(-Math.PI/2).setPosition(oe,.165,-.01);G(le,Rn(Q,[[0,.5],[0,0]]),l);for(let ge of[.03,.485])G(le,Rn(Q,ca(0,ge,.015,Math.PI/2,-Math.PI/2,5)),e);J(C,o,oe,.42,.211,.07,.4,.014,.006),J(C,g,oe,.42,.218,.018,.32,.006,.002);for(let ge of[.248,.592])J(C,e,oe,ge,.217,.052,.018,.014,.006)}q(C,o,0,.668,-.008,1.69,.05,.452,.018),q(C,e,0,.7,-.008,1.75,.034,.482,.015),q(C,s,0,.737,-.023,1.758,.05,.478,.02)}function se(ce,oe){let Q=Ki(x),le=ji(x),ge=E?.265:.323,Se=me=>{let Ee=-ge-me[1]*Q;me[2]=le*Ee,me[1]+=Q*Ee};G(B,$r(tr(ce,-.058),.02,oe),l),G(B,Rn(ce,[[-.058,.02],[-.052,.0192],[-.048,.016],[-.046,.004]]),l),G(B,Rn(ce,[[-.046,.006],[-.034,.006]]),o),G(B,Rn(ce,ca(-.04,.008,.006,Math.PI,0,4)),t),G(B,Rn(ce,ca(-.008,.004,.027,Math.PI,-Math.PI/2,E?10:8)),e),G(B,Rn(ce,[[-.01,-.021],[-.01,-.05],[-.01,-.3]],(me,Ee)=>{Ee===2&&Se(me)}),l);let be=$r(tr(ce,-.01).reverse()),{position:Fe}=be.attributes,Y=[0,0,0];for(let me=0;me<Fe.count;me++)Y[0]=Fe.getX(me),Y[1]=Fe.getY(me),Se(Y),Fe.setXYZ(me,...Y);be.index.array.reverse(),be.computeVertexNormals(),G(B,be,s)}function ve(ce,oe,Q){let le=Cl(ce+.034,oe+.034,.02);G(B,Rn(le,[[-.017,.0065],[-.0155,.0125],[-.012,.0145],[-.0075,.0125]]),a,0,Q),G(B,Rn(le,[[-.0075,.0125],[-.004,.027],[.001,.0315],[.009,.0315],[.0145,.027],[.017,.018]]),e,0,Q),G(B,$r(tr(le,0),.005),o,0,Q);let ge=b_(ce,oe);return ge.mesh.applyMatrix4(W.makeTranslation(0,Q,.0075).premultiply(B)),A.add(ge.mesh),{...ge,hole:tr(le,.008).map(Se=>Se.setY(Se.y+Q))}}function Ie(ce,oe,Q,le,ge){let Se=Ce=>Ce.map(([Ge,Ze])=>[Ge*ge,Ze*ge]),be=(Ce,Ge,Ze=E?44:28)=>X(ce,Ce,Se(Ge),oe,Q,le,Ze);be(o,[[.163,.012],[.162,.019],[.156,.021],[.151,.018]]),be(e,[[.153,.012],[.152,.024],[.148,.032],[.142,.036],[.136,.036],[.131,.032],[.1285,.024],[.128,.006]]),be(o,[[.128,.006],[.127,-.026],[.09,-.026]]),be(m,[[.1235,-.012],[.122,.002],[.117,.007],[.1105,.007],[.1065,.002],[.105,-.012]]);let Fe=new Sn,Y=3;Fe.getPoint=(Ce,Ge=new z)=>Ge.set(.1015*ge*ji(Ce*Y*vi),.1015*ge*Ki(Ce*Y*vi),ge*(-.008+.034*Ce)),G(ce,new Tn(Fe,E?54:36,.0021*ge,4),t,oe,Q,le,2,Ce=>nt.clamp((Ce/ge+.008)/.034,0,1));let me=(Ce,Ge,Ze=E?44:28)=>G(ce,si(Se(Ge),Ze),Ce,oe,Q,le,1);me(o,[[.092,-.016],[.092,.026],[.0985,.029]]),me(e,[[.0985,.029],[.0985,.038],[.0965,.0435],[.092,.0455],[.0885,.0445],[.0865,.0395]]),me(u,[[.0865,.0395],[.05,.0368],[0,.0365]]);let Ee=[],Le=Ce=>{let Ge=Ce*vi/16,Ze=Ce%2?.029:Ce%4?.058:.081;return[Ze*ge*Ki(Ge),Ze*ge*ji(Ge),.0385*ge]};for(let Ce=0;Ce<16;Ce++)Ee.push(0,0,.0615*ge,...Le(Ce+1),...Le(Ce));let xe=new Qe;xe.setAttribute("position",new Pe(Ee,3)),xe.computeVertexNormals(),G(ce,xe,f,oe,Q,le,1),me(e,[[.0115,.054],[.0112,.0598],[.0095,.061],[0,.061]],20);let fe=new z(0,0,1).transformDirection(ce),Ae=new z(oe,Q,le+.061*ge).applyMatrix4(ce).add(A.position);return p[R]={point:Ae,normal:fe,travel:.0135*ge},O.value.set(Ae.x-y,Ae.y,Ae.z-b,0),N.value=.125*ge,M_(oe,Q,.1535*ge,48)}function Xe(){let ce=new We().makeRotationY(Math.PI/2).setPosition(0,.243,.108).premultiply(B);G(ce,si([[.049,-.262],[.049,.262]],32),h);for(let oe of[-1,1]){let Q=new We().makeRotationY(oe*Math.PI/2).setPosition(oe*.3,.243,.108).premultiply(B);G(Q,si([[.05,-.05],[.058,-.049],[.0635,-.044],[.065,-.036],[.063,-.03],[.058,-.027],[.058,-.023],[.066,-.02],[.069,-.012],[.069,.002],[.066,.01],[.06,.013],[.06,.018],[.0665,.021],[.0675,.03],[.063,.044],[.052,.056],[.034,.064],[0,.066]],28),e),J(B,e,oe*.3,.238,.052,.082,.118,.088,.02),J(B,o,oe*.3,.23,.021,.108,.15,.018,.008),Z(B,oe*.3,.196,.096,.0125);for(let[le,ge]of[[.734,-.161],[.688,-.29],[.548,.087]])Z(B,le*oe,ge,.02,.019)}}function V(){let ce=new We().makeRotationX(-Math.PI/2).setPosition(.69,0,-.1);X(ce,s,[[.112,.74],[.1,.9],[.076,1.05],[.07,1.2]],0,0,0,32),X(ce,e,[[.07,1.19],[.08,1.2],[.082,1.212],[.076,1.222]],0,0,0,32),X(ce,n,[[.074,1.22],[.084,1.25],[.112,1.285],[.146,1.312],[.15,1.322]],0,0,0,32),X(ce,g,[[.148,1.322],[.148,1.334]],0,0,0,32),X(ce,e,[[.152,1.332],[.166,1.34],[.169,1.35],[.166,1.36],[.158,1.366]],0,0,0,32),X(ce,s,[[.158,1.364],[.16,1.38],[0,1.38]],0,0,0,32)}let he=new z(0,.45,-.05),ae=[];function de(ce,oe){let Q=ce*.236,le=1.402,ge=-.13,Se=(Ae,Ce,Ge)=>X(C,Ae,Ce,Q,le,ge,40,Ge);Se(n,[[0,-.06],[.17,-.06],[.177,-.054],[.178,-.046]]),Se(l,[[.174,-.048],[.174,.02]],7),Se(e,[[.173,.016],[.182,.019],[.187,.027],[.187,.036],[.181,.044],[.171,.047],[.162,.043],[.158,.034]]),Se(l,[[.16,.034],[.143,.037],[.126,.034]],14),Se(e,[[.128,.033],[.125,.039],[.12,.039],[.1165,.033],[.116,.008]]),Se(o,[[.116,.01],[.116,-.032],[.1,-.034],[.098,-.03],[.08,-.03],[.078,-.034],[0,-.034]]);for(let Ae=0;Ae<8;Ae++){let Ce=(Ae+.5)*vi/8;X(C,t,[[.0065,0],[.006,.004],[0,.006]],Q+.143*ji(Ce),le+.143*Ki(Ce),ge+.036,8)}let be=.036,Fe=-.06;X(C,n,[[.057,-.03],[.057,-.02],[.054,-.018],[.05,-.02],[.05,-.03]],Q,le+be,ge,32);let Y=new ft(Array.from({length:16},(Ae,Ce)=>{let Ge=Ce%2?.021:.045;return new pe(Ge*Ki(Ce*vi/16),Ge*ji(Ce*vi/16))}));G(C,new Si(Y),v,Q,le+be,ge-.027);let me=new ft,Ee=Math.asin(.086/.116);me.absarc(0,0,.116,Math.PI+Ee,vi-Ee),me.closePath(),G(C,new Yt(me,{depth:.012,bevelEnabled:!1,curveSegments:14}),e,Q,le,ge-.002);function Le(Ae,Ce){let Ge=new ft,Ze=Math.PI/2-Ae*Math.PI/2,St=.82;Ge.absarc(0,0,.074,Ze-St,Ze+St),Ge.absarc(0,0,.0515,Ze+St,Ze-St,!0);let Ut=new Yt(Ge,{depth:.01,curveSegments:10,bevelSize:.0015,bevelThickness:.0025,bevelSegments:1});G(C,Ut,r,Q,le+be,ge-.02,Ce)}Le(-1,oe),Le(1,oe+1);let xe=Ae=>(Ce,Ge,Ze=0,St=0,Ut=0)=>G(C,Ce,Ge,he.x+Ze,he.y+St,he.z+Ut,Ae),fe=xe(oe+2);fe(si([[.051,0],[.051,.008],[.048,.011],[0,.011]],32),s);for(let Ae of[-.024,0,.024])fe(Eu(2*Math.sqrt(.045**2-Ae*Ae),.013,.008,.003),e,0,Ae,.013);["A","B"].forEach((Ae,Ce)=>{let Ge=xe(oe+3+Ce),Ze=Array.from({length:42},(St,Ut)=>{let ci=Ut*vi/42,Zn=Ut%3?.0465:.0445;return{x:Zn*ji(ci),y:Zn*Ki(ci),nx:ji(ci),ny:Ki(ci)}});Ge(Rn(Ze,[[-.002,.013],[0,.011],[0,0]]),e),Ge(si([[.0448,.0128],[.042,.0145],[.038,.0145],[.0365,.0125],[.036,.009]],36),t),Ge(si([[.036,.009],[0,.009]],36),Tt(4860439,.5,.8,3)),Ge(dp(Ae,.043),t,0,0,.0105)}),ae.push({held:new z(Q,le+be,ge-.016).sub(he),spent:new z(Q,le+Fe,ge-.019).sub(he),barred:new z(Q,le+be,ge-.024).sub(he),first:oe})}function ue(ce,oe){let Q=ce*.269,le=.364,ge=new ft;ge.moveTo(.03,1.175).lineTo(.03,1.36).quadraticCurveTo(.03,1.43,.1,1.43).bezierCurveTo(.18,1.43,.235,1.385,.235,1.3).lineTo(.235,1.175).closePath();let Se=Kr(ge,8),be=new We().makeRotationY(Math.PI/2).setPosition(Q,0,0);G(be,Rn(Se,[[0,le/2],[0,-le/2]]),l);for(let xe of[-1,1]){let fe=new We().makeRotationY(xe*Math.PI/2).setPosition(Q+xe*le/2,0,0),Ae=xe>0?Se:Kr(new ft(Se.map(Ce=>new pe(-Ce.x,Ce.y))),1);G(fe,$r(tr(Ae,-.012),.004),l),G(fe,Rn(Ae,ca(-.004,0,.011,Math.PI,0,6)),e)}let Fe=Cl(.336,.148,.02),Y=new We().makeTranslation(Q,1.292,-.03);G(Y,Rn(Fe,[[-.012,.001],[-.008,.009],[0,.012],[.007,.008],[.01,-.002]]),e),G(Y,$r(tr(Fe,-.008),.002),o);let me=new We().makeRotationX(-.72).setPosition(Q,1.247,.012);q(me,s,0,0,-.006,.33,.17,.012,.004);for(let xe of[-1,1])q(me,e,xe*.167,-.004,.005,.012,.172,.034,.005);J(me,e,0,-.086,.008,.346,.018,.036,.008);for(let xe of[-1,1])J(me,n,xe*.11,.005,.0015,.012,.13,.005,.002);let Ee=(xe,fe,Ae,Ce)=>{fe.applyMatrix4(Ce??new We),G(C,fe,Ae,he.x,he.y,he.z,xe)},Le=new We().makeRotationX(-.72);for(let xe=0;xe<6;xe++)Ee(oe,Eu(.318,.02,.008,.003),xe%5?s:e,new We().makeRotationX(.3).setPosition(0,.056-xe*.0225,0));["A","B"].forEach((xe,fe)=>{let Ae=new vt(.25,.2,1,10),{position:Ce}=Ae.attributes;for(let St=0;St<Ce.count;St++){let Ut=Ce.getY(St)/.1;Ce.setZ(St,.006+.012*Math.max(0,Ut)**2)}Ae.computeVertexNormals();let Ge=Ae.clone();Ge.index.array.reverse(),Ge.computeVertexNormals(),Ee(oe+1+fe,Ae,d,Le),Ee(oe+1+fe,Ge,d,Le);let Ze=(St,Ut,ci,Zn=c)=>Ee(oe+1+fe,St.translate(Ut,ci,.007),Zn,Le);Ze(dp(xe,.1,!1),-.058,-.018);for(let[St,Ut,ci]of[[.052,.012,.092],[.052,-.012,.092],[.036,-.036,.06]])Ze(new tt(ci,.008,.002),St,Ut);Ze(si([[.017,0],[.017,.003],[0,.004]],16),.082,-.052,e)}),ae.push({door:new z(Q,1.292,-.022).sub(he),paper:new z(Q,1.258,.016).sub(he),first:oe})}function Te(){for(let ce of[-1,1]){let oe=ce*.668;if(G(B,Rn(Cl(.236,.3,.02),ca(0,.02,.007,Math.PI,0,5)),e,oe,-.045),R==="gate"){for(let Q of[-1,1]){let le=oe+Q*.052;J(B,o,le,.002,.024,.07,.16,.02,.009),X(B,n,[[.024,.03],[.023,.044],[.017,.05],[0,.05]],le,-.012,0,20),J(B,t,le,.016,.064,.017,.082,.02,.007)}for(let Q=0;Q<5;Q++)X(B,Q===2?e:s,[[.0135,.018],[.013,.028],[0,.03]],oe+(Q-2)*.041,-.138,0,12)}else for(let Q=0;Q<3;Q++)for(let le of[-1,1]){let ge=oe+le*.053,Se=.048-Q*.092;J(B,h,ge,Se,.024,.094,.08,.022,.006),J(B,e,ge,Se-.014,.042,.036,.012,.018,.005),J(B,o,ge,Se+.018,.0355,.05,.015,.002,.001)}for(let Q of[-.222,.148])Z(B,ce*.772,Q,.02,.012)}}te();let ye=new ft,_e;if(E){ye.moveTo(-.77,-.4).lineTo(.77,-.4).quadraticCurveTo(.873,-.4,.873,-.4+.109).lineTo(.873,-.178).bezierCurveTo(.873,-.015,.728,-.033,.637,.14).bezierCurveTo(.532,.34,.464,.397,.256,.397).lineTo(-.256,.397).bezierCurveTo(-.464,.397,-.532,.34,-.637,.14).bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178).lineTo(-.873,-.4+.109).quadraticCurveTo(-.873,-.4,-.77,-.4),_e=ve(1.16,.178,-.222);let oe=Ie(B,0,.054,0,.85);se(Kr(ye,10),[_e.hole,oe]),Xe(),V()}else{ye.moveTo(-.77,-.298).lineTo(.77,-.298).quadraticCurveTo(.873,-.298,.873,-.298+.109).lineTo(.873,.215-.12).quadraticCurveTo(.873,.215,.75,.215).lineTo(-.75,.215).quadraticCurveTo(-.873,.215,-.873,.215-.12).lineTo(-.873,-.298+.109).quadraticCurveTo(-.873,-.298,-.77,-.298),_e=ve(.94,.332,-.045),se(Kr(ye,7),[_e.hole]),Te();let Q=new We().makeRotationX(x).setPosition(0,1.282,-.082);q(Q,s,0,-.012,-.05,.16,.175,.1,.02),Ie(Q,0,0,.006,.46);for(let le of[-1,1])R==="gate"?(de(le,le<0?3:8),q(C,s,le*.236,1.2,-.15,.2,.1,.1,.02)):ue(le,le<0?3:6)}let qe=new ke(yt(F),T);for(let ce of F)ce.dispose();A.add(qe),i.add(A);let{normal:Ve,travel:H}=p[R],U=new z(3.4,.92,-.3),$=new z,ee=1/0,Me=!1;function re(){let ce=Me?0:Mu(ee),oe=Me?+(ee<Ci):bu(ee);P.value[1].copy(Ve).multiplyScalar(-H*ce),P.value[2].copy(P.value[1]),D.value.copy($).lerp(U,oe),O.value.w=.12+.5*oe}function Be(ce,oe){oe?P.value[ce].copy(oe):P.value[ce].set(0,0,0)}function we(ce,oe,Q){let ge=x_(R,ce,oe,R===Q);_e.paint(ge,E),ge.lit?$.set(1.5,.3,-.13):$.set(.05,.22,.27),re(),ae.forEach((Se,be)=>{let Fe=ge.lanes&&oe[be],{first:Y}=Se;if(R==="gate"){let me=mp(Fe,ce.row),Ee=me==="free"?.02:0;P.value[Y].set(-Ee,0,0),P.value[Y+1].set(Ee,0,0),Be(Y+2,me==="spent"&&Se.barred);for(let[Le,xe]of["A","B"].entries())Be(Y+3+Le,Fe?.slot===xe&&Se[me])}else{Be(Y,(!Fe||Fe.receipt==="Pending")&&Se.door);for(let[me,Ee]of["A","B"].entries())Be(Y+1+me,Fe?.receipt===Ee&&Se.paper)}})}return{update:we,press(ce,oe){return ee<Ci?!1:(Me=oe,ee=ce||oe?0:Ms,re(),!0)},tick(ce){ee!==1/0&&(ee+=ce,ee>=Ci&&(ee=1/0),re())}}}let _={main:M("main",0,-.28),gate:M("gate",-4,-5.28),archive:M("archive",4,-5.28)},S=Object.values(_);function w(R,y,b){for(let E of S)E.update(R,y,b)}function I(R,y=!1,b=!1){return Object.hasOwn(_,R)&&_[R].press(y,b)}function L(R){for(let y of S)y.tick(R)}return w({scene:"deck"},[],"main"),{update:w,press:I,tick:L,anchors:p}}var Tu=Math.PI*2,{sin:bs,cos:ha}=Math,Il=166,{smoothstep:Pl,lerp:ua}=nt,xp=(i,e,t)=>new z(i,e,t);function fa(i,e,t,n=!1,s=1){let r=[],o=[],a=[];for(let l=0;l<=e;l++)for(let h=0;h<=i;h++){let u=t(h/i,l/e);if(r.push(u.x,u.y,u.z),o.push((u.z-.3*u.x)*s/1e3,(u.y+.3*u.x)*s/1e3),!h||!l)continue;let f=r.length/3-1,d=f-i-2,g=n?f-1:d+1,v=n?d+1:f-1;a.push(d,g,f,d,f,v)}let c=new Qe;return c.setAttribute("position",new Pe(r,3)),c.setAttribute("uv",new Pe(o,2)),c.setIndex(a),c.computeVertexNormals(),c.userData.mapped=!0,c}function vp(i){let e=Su(),{gaze:t,lamp:n}=e.ware,s=Tt(15246920,.22,1,3),r=Tt(16303212,.16,1,3),o=Tt(9589290,.34,1,3),a=Tt(264206,.4),c=Tt(532570,.1,0,1),l=Tt(15785144,.16,0,2),h=Tt(16777215,.5,0,5),u=Tt(16777215,.1,0,6),f=[],d=(y,b)=>(f.push(wu(b,y)),b);function g(y,b){d(y,si(b,48).rotateX(-Math.PI/2))}function v(y,b,E=40){d(y,si(b,E).translate(0,Il,0))}function m(y,b,E,T=s){let P=Array.from({length:E+1},(O,N)=>y(N/E));d(T,new Tn(new Nn(P),E,b,5))}g(a,[[156,0],[156,6],[148,10]]),g(s,[[153,4],[157,8],[157,15],[152,20],[143,22]]),g(o,[[144,20],[139,31],[128,36]]),g(s,[[131,34],[129,40],[122,43],[115,41],[113,35]]),g(a,[[114,37],[112,32],[84,32]]),g(h,[[109,32],[108,37],[104,39],[94,39],[90,37],[89,32]]),g(s,[[86,31],[85,44],[80,50],[70,54],[60,52],[40,46]]);let p=y=>172-84*y**1.4;function x(y){return y<.34?120*Math.sqrt(1-((.34-y)*2.62)**2):120*Math.max(0,1-((y-.34)/.66)**1.9)**.84}function M(y,b,E=0){let T=x(y)+E*Math.min(1,(1-y)*6);return xp(T*bs(b),p(y)+T*1.03*ha(b),112-345*y)}let _=y=>ua(1.18,.3,Pl(y,-.05,.9))+.16*bs(Math.PI*Math.min(1,y*1.7));d(c,fa(22,20,(y,b)=>M(b,(2*y-1)*_(b),2.2),!0,2.1));let S=y=>y<.5?x(y):ua(x(.5),16,Pl(y,.42,1.3));function w(y,b,E,T,P,O,N){let D=F=>{let C=ua(b,E,F);return{s:C,r:S(C),a:ua(T,P,F),w:O*bs(Math.PI*(.04+.96*F)**.62)**.8}},A=(F,C,B=0)=>{let{s:W,r:G,a:q,w:J}=D(F),X=q+C*J/Math.max(G,34),Z=G+N*(1-.6*F)+B;return xp(y*Z*bs(X),p(W)+Z*1.03*ha(X),112-345*W)};d(l,fa(9,18,(F,C)=>A(C,2*F-1,8*Math.sqrt(Math.max(0,1-(2*F-1)**2))*(1-.5*C)),y>0)),d(l,fa(2,10,(F,C)=>A(C,2*F-1,-2.5),y<0));for(let F of[-1,1])m(C=>A(C,F),1.9,18);m(F=>A(.05+.85*F,.1-.25*F,7.6*(1-.5*F)),.75,10,o)}for(let y of[-1,1]){let b=y>0;d(l,fa(22,20,(T,P)=>M(P,y*ua(_(P),Math.PI,T)),b)),m(T=>M(T*.96,y*_(T*.96),2),2.4,28),w(y,.4,1.3,1.7,2.02,27,5),w(y,.33,1.13,1.5,1.66,33,13),w(y,.27,.92,1.24,1.3,38,21);let E=(T,P)=>M(.24+.058*ha(Tu*T)*P,y*(2.24+.13*bs(Tu*T)*P),1.6);d(a,fa(14,1,E,b)),m(T=>E(T,1),2,14);for(let T=-2;T<=2;T++){let P=Math.sqrt(1-(T/2.9)**2);m(O=>M(.24+.058*T/2.9,y*(2.24+.13*P*(2*O-1)),2),1.2,4)}}v(o,[[68,88],[69,108],[66,114]]),v(s,[[68,106],[71,111],[71,118],[67,124],[61,126],[56,123],[54,117],[53,109]]),v(a,[[54,114],[52,110],[49,110]]),v(r,[[50.5,108],[50,111.5],[47.5,111.5],[46.5,108]]);for(let y=0;y<12;y++){let b=y%3===0,E=new tt(b?2.6:1.6,b?7:4,2).translate(0,63.5,124.6);d(a,E.rotateZ(y*Tu/12).translate(0,Il,0))}let I=si([[47.5,108.5],[38,111],[25,113],[12,114],[0,114.3]],40).translate(0,Il,0);for(let y=0;y<I.attributes.uv.count;y++){let{position:b,uv:E}=I.attributes;E.setXY(y,b.getX(y)/47.5,(b.getY(y)-Il)/47.5)}d(u,I);let L=new ke(yt(f),e);for(let y of f)y.dispose();L.name="Guide \u2022 charging perch",L.position.set(.69,1.38,-.38),L.rotation.y=-1.24,L.scale.setScalar(.001),L.castShadow=L.receiveShadow=!0,i.add(L);function R(y,b){let E=b?.alert??0,T=b?.dawn??.5;t.value.set(.16+.07*bs(y*.71)*bs(y*.36),.03+.035*bs(y*.91)-.05*E,.3+.07*Pl(T,.5,1)-.13*E+.008*ha(y*1.64),1+.25*Pl(T,.5,1));let P=.82+.1*ha(y*.8);n.value.set(1.3*P,.3*P,-.12*P)}return R(0),{update:R}}function E_(){let e=new Uint8Array(262144),t=317;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let r=0;r<256;r++){let o=n()*36,a=r*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,h=o+45*n(),u=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),f=4*(r*256+c);e[f]=128+h,e[f+1]=190+h+23*u,e[f+3]=255}}let s=new Wt(e,256,256);return s.wrapS=s.wrapT=Lt,s.magFilter=bt,s.minFilter=Dt,s.generateMipmaps=!0,s.needsUpdate=!0,s}function yp(i){let e=new lt;e.name="Perch \u2022 observation gallery";let t=new Map,n=E_();function s(b,E,T,P=0){let O=new Ke({color:b,metalness:E,roughness:T,vertexColors:!0,emissive:P?b:0,emissiveIntensity:P});return E>.35&&(O.roughnessMap=O.bumpMap=n,O.bumpScale=.018),t.set(O,[]),O}let r=s(330258,.32,.69),o=s(1055015,.48,.6),a=s(2570057,.56,.49),c=s(664132,.39,.4),l=s(14852683,.65,.31,.052),h=s(9786154,.62,.43),u=s(16753206,.57,.32,.78),f=s(16747821,.25,.31,1.95),d=s(16752955,.17,.32,5.1),g=s(8117478,.15,.35,1.3),v=new z(0,1,0),m=new We;function p(b,E,T,P,O,N,D){let A=E.index?E.toNonIndexed():E;A!==E&&E.dispose();let F=A.attributes.position,C=new Float32Array(F.count*3);for(let B=0;B<F.count;B++){let W=D?D(F.getX(B),F.getY(B),F.getZ(B)):1;C.fill(W,3*B,3*B+3)}A.setAttribute("color",new et(C,3)),N&&A.applyQuaternion(N),A.translate(T,P,O).applyMatrix4(m),t.get(b).push(A)}function x(b,E,T,P,O,N,D,A=!1){let F=(B,W)=>.42+.58*(1-(2*B/O)**4)*(1-(2*W/N)**4),C=new tt(O,N,D,A?4:1,A?4:1);if(b.roughnessMap){let{uv:B,normal:W}=C.attributes;for(let G=0;G<B.count;G++){let q=W.getX(G)?D:O,J=W.getY(G)?D:N;B.setXY(G,E+B.getX(G)*q,T+P+B.getY(G)*J)}}p(b,C,E,T,P,null,A?F:null)}function M(b,E,T,P,O=10){let N=new z(...E),D=new z(...T).sub(N),A=N.addScaledVector(D,.5),F=D.length(),C=new wt(P,P,F,O),B=C.attributes.uv;for(let W=0;W<B.count;W++)B.setXY(W,B.getY(W)*F,B.getX(W)*Math.max(1,Math.round(P*Math.PI*2)));p(b,C,A.x,A.y,A.z,new Vt().setFromUnitVectors(v,D.normalize()))}function _(b,E,T,P=.025){M(r,[b,E,T-.005],[b,E,T+.008],P*1.42,8),M(l,[b,E,T+.006],[b,E,T+.017],P,6)}function S(b,E,T,P,O,N=!1){let D=[[-E,0,-1,0]],A=20;for(let B of[-1,1])for(let W=0;W<=A;W++){let G=(1-B)*Math.PI/4+(1-W/A)*Math.PI/2;D.push([B*E,T,Math.cos(G),Math.sin(G)])}D.push([E,0,1,0]);let F=O/2,C=[[o,.004,F*.3],[h,-.01,F*.38],[u,-.013,F*.5],[l,-.007,F*.6],[r,-.007,F*.81],[h,-.021,F*.88],[l,-.024,F-.003],[u,-.019,F+.009],[l,-.009,F+.016],[h,.009,F+.015],[r,.019,F+.002],[N?f:u,.044,F+.002],[l,.055,F+.018],[a,.069,F+.026],[c,.178,F+.026],[a,.19,F+.019],[l,.201,F+.032],[u,.218,F+.032],[h,.231,F+.019],[o,.26,F-.005],[o,.26,0]];for(let B of[-1,1]){let W=.004,G=0;for(let[q,J,X]of C){let Z=[],te=[],se=[],ve=[],Ie=J-W,Xe=X-G,V=Math.hypot(Ie,Xe),he=0;for(let[de,ue,Te,ye]of D){let _e=Z.length/3,qe=de+(P+W)*Te,Ve=ue+(P+W)*ye;_e&&(he+=Math.hypot(qe-Z[_e*3-6],Ve-Z[_e*3-5]),B>0?ve.push(_e-2,_e,_e+1,_e-2,_e+1,_e-1):ve.push(_e-2,_e+1,_e,_e-2,_e-1,_e+1)),Z.push(qe,Ve,B*G,qe+Ie*Te,Ve+Ie*ye,B*X);let H=[-Te*Xe/V,-ye*Xe/V,B*Ie/V];te.push(...H,...H),se.push(he,0,he,V)}let ae=new Qe;ae.setIndex(ve),ae.setAttribute("position",new Pe(Z,3)),ae.setAttribute("normal",new Pe(te,3)),ae.setAttribute("uv",new Pe(se,2)),p(q,ae,0,0,b),W=J,G=X}}}function w(b,E,T,P){let O=new ft,N=P+.25;O.moveTo(P,0),O.lineTo(N,0),O.lineTo(N,N),O.lineTo(0,N),O.absarc(0,0,P,Math.PI/2,0,!0);for(let D of[-1,1]){let A=new Yt(O,{depth:.16,bevelEnabled:!1});p(o,A,D*b,E,T-D*.08,new Vt().setFromAxisAngle(v,D===1?0:Math.PI))}}w(6.82,5.02,-7.98,.99),S(-7.84,6.82,5.02,.98,.46,!0),x(r,0,6.275,-7.98,16.1,.095,.16),x(o,0,.142,-7.84,16,.284,.54),x(a,0,.289,-7.84,15.68,.052,.59),x(l,0,.303,-7.533,15.6,.022,.032);for(let b=-6;b<=6;b++){let E=b*1.18;x(r,E,.137,-7.56,1.156,.195,.05),x(a,E,.138,-7.525,1.105,.158,.038,!0),x(h,E,.14,-7.499,.314,.084,.025),x(d,E,.14,-7.481,.264,.038,.013);for(let T of[-1,1])_(E+T*.48,.135,-7.503,.018)}x(r,0,6.39,-2,16.26,.18,12.25);for(let b=0;b<6;b++){let E=-7+b*2;for(let T=-3;T<=3;T++){let P=T*2.18;x(o,P,6.297,E,2.153,.065,1.974),x(a,P,6.249,E,2.04,.037,1.84),x(o,P,6.22,E,2.008,.034,1.806),Math.abs(T)===2&&(x(r,P,6.18,E,.31,.061,1.8),x(l,P,6.143,E,.178,.026,1.56),x(r,P,6.12,E,.128,.023,1.49),x(f,P,6.107,E,.05,.014,1.16))}}for(let b of[-1,1])for(let E of[1.09,3.27,5.45])x(r,E*b,6.19,-2,.143,.14,12),x(l,E*b,6.11,-2,.032,.03,12),x(h,(E+.052)*b,6.115,-2,.016,.02,12);for(let b of[-3.74,1.82,3.68]){S(b,6.46,4.71,1.295,.31);for(let E of[-1,1]){for(let T of[.44,1.05,2.94,3.42,4.24,4.71])_(E*7.875,T,b+.181);x(h,E*7.73,2.29,b,.073,1.16,.15),x(d,E*7.685,2.29,b,.026,1.034,.066)}}function I(b,E,T,P,O=!1){let N=E.length,D=[],A=[];function F(W){let G=E[(W+N)%N],q=E[(W+1)%N];return new pe(G[1]-q[1],q[0]-G[0]).normalize()}let C=E.map(([W,G],q)=>{let J=F(!O&&!q?0:q-1),X=F(!O&&q===N-1?q-1:q),Z=J.add(X).normalize();return Z.multiplyScalar(P/Math.max(.4,Z.dot(X))),[[W-Z.x,G-Z.y,0],[W,G,.72*P],[W+Z.x,G+Z.y,0]]});for(let W=0;W<(O?N:N-1);W++){let G=C[W],q=C[(W+1)%N];for(let J=0;J<2;J++)for(let X of[G[J],q[J],q[J+1],G[J],q[J+1],G[J+1]])D.push(...X),A.push(X[0],X[1])}let B=new Qe;B.setAttribute("position",new Pe(D,3)),B.setAttribute("uv",new Pe(A,2)),B.computeVertexNormals(),p(b,B,0,0,T)}function L(b,E,T,P,O,N,D){let A=Array.from({length:16},(F,C)=>{let B=C*Math.PI/8,W=C%2?.7654:1;return[E+O*W*Math.cos(B),T+N*W*Math.sin(B)]});I(b,A,P,D,!0)}function R(b){let E=[[0,5.78],[.23,5.841],[1.76,5.841],[1.84,5.895],[2.68,5.895],[1.69,6.204]],T=E.concat(E.slice(1).reverse().map(([O,N])=>[-O,N])),P=new ft(T.map(([O,N])=>new pe(O,N)));p(c,new Yt(P,{depth:.085,bevelSize:.015,bevelThickness:.014,bevelSegments:2}),0,0,b-.07),I(u,T,b+.03,.024,!0),L(u,0,6.008,b+.035,.55,.177,.021);for(let O of[-1,1]){L(u,O*1.32,6.02,b+.035,.54,.151,.02);for(let N of[-1,1])I(l,[[.49,.173],[.49,.084],[.66,0],[.83,.084],[.83,.173]].map(([A,F])=>[O*A,6.02+N*F]),b+.034,.021);I(l,[[O*1.88,5.9],[O*1.88,5.97],[O*2.21,6.04]],b+.034,.017);for(let N of[3.78,5.95])x(h,O*N,6.011,b,.71,.13,.14),x(r,O*N,6.011,b+.071,.62,.094,.018),x(d,O*N,6.011,b+.084,.498,.042,.021);for(let N of[1.18,2.62,4.1]){let D=O*7.917;M(h,[D,N,-7.59],[D,N,-7.555],.101,20),M(c,[D,N,-7.554],[D,N,-7.546],.082,20),L(u,D,N,-7.545,.069,.069,.006)}}}R(-7.51);function y(b){let T=-5.73*b,P=new ft;P.moveTo(-1.6,-1.52),P.lineTo(1.6,-1.52),P.lineTo(1.6,1.6),P.lineTo(-1.6,1.6),P.closePath();let O=new wn(Array.from({length:64},(A,F)=>{let C=-F*Math.PI/32;return new pe(1.335*Math.cos(C),1.335*Math.sin(C))}));P.holes.push(O),p(o,new Si(P,32),T,1.52,.012),x(r,T,1.52,-1.08,3.56,3.26,.12),M(o,[T,1.52,-1.06],[T,1.52,-.995],1.3,64),x(r,T,1.52,-.976,.052,2.48,.05);for(let A of[-1,1]){x(h,T+A*.08,1.52,-.935,.084,2.22,.05),x(f,T+A*.08,1.52,-.904,.023,1.33,.018),I(h,[[.23,.92],[.23,.6],[.56,.27],[.56,-.27],[.23,-.6],[.23,-.92]].map(([C,B])=>[T+A*C,1.52+B]),-.994,.025);for(let C of[-.69,-.43,-.21])x(h,T+A*1.315,1.52,C,.077,.57,.095),x(d,T+A*1.271,1.52,C,.019,.409,.044)}let N=new wt(1.345,1.345,1.11,48,1,!0);N.scale(-1,1,1);let D=N.attributes.normal;for(let A=0;A<D.count;A++)D.setXYZ(A,-D.getX(A),-D.getY(A),-D.getZ(A));p(o,N,T,1.52,-.47,new Vt().setFromAxisAngle(new z(1,0,0),Math.PI/2));for(let[A,F,C,B]of[[-.91,1.272,.078,a],[-.83,1.244,.018,f],[-.61,1.307,.053,h],[-.36,1.31,.05,l],[-.13,1.33,.022,u],[.02,1.45,.159,o],[.094,1.57,.017,u],[.126,1.475,.057,l],[.155,1.38,.063,c],[.199,1.354,.021,f],[.12,1.312,.047,h],[.083,1.288,.016,d]])p(B,new Jt(F,C,8,64),T,1.52,A);for(let A=0;A<24;A++){let F=A*Math.PI/12;_(T+1.459*Math.cos(F),1.52+1.459*Math.sin(F),.182,.032)}}for(let b of[-1,1]){m.makeRotationY(-b*Math.PI/2).setPosition(b*8,0,0),x(r,-7.6*b,3.15,-.12,.8,6.3,.24),x(r,-.13*b,3.15,-.12,8.26,6.3,.24),x(r,-5.73*b,4.635,-.12,2.96,3.33,.24),x(r,-5.73*b,.052,-.12,2.96,.104,.24),y(b);for(let E=0;E<5;E++){let T=(-3.38+E*1.635)*b;for(let[P,O]of[[.36,.68],[1.954,2.46],[3.69,.938],[5.22,2.06]]){x(P===1.954?c:o,T,P,.032,1.607,O,.06,!0);for(let N of[-1,1])_(T+N*.733,P+O*.5-.077,.062,.018)}for(let P=0;P<7;P++)x(r,T,3.435+P*.085,.071,1.258,.047,.025);x(l,T,.68,.081,1.58,.022,.043);for(let P of[-1,1])I(h,[[.65,2.99],[.65,2.36],[.51,2.22],[.51,1.69],[.65,1.55],[.65,.84]].map(([N,D])=>[T+P*N,D]),.063,.014);x(r,T,.319,.082,.8,.14,.04),x(d,T,.319,.114,.615,.049,.032)}for(let E of[3.18,4.22,4.37,5.65])x(o,-2*b,E,.083,12,.128,.177),x(E===4.37?u:l,-2*b,E,.18,12,.031,.029);for(let E=0;E<8;E++){let T=(-7.25+E*1.5)*b;x(c,T,4.98,.093,1.454,1.02,.144,!0),x(h,T,4.55,.18,1.36,.071,.064),x(u,T,4.545,.222,.64,.019,.027),L(l,T,5.03,.166,.37,.347,.013);for(let P of[-1,1])I(h,[[.716,.17],[.58,.17],[.41,0],[.58,-.17],[.716,-.17]].map(([N,D])=>[T+P*N,5.03+D]),.166,.016)}}m.identity(),x(o,0,5.914,4,16,.828,.33);for(let b of[-1,1]){x(r,b*6.25,2.75,4,3.5,5.5,.33);for(let E=0;E<3;E++){let T=b*(5.25+E*1.07);x(a,T,2.742,3.796,1.049,5.457,.089,!0),x(c,T,2.82,3.721,.916,4.76,.086,!0),x(l,T,.467,3.659,.896,.043,.039);for(let P=0;P<9;P++)x(r,T,4.21+P*.089,3.661,.747,.049,.053);x(r,T,2.8,3.656,.14,1.56,.048),x(d,T,2.8,3.62,.054,1.308,.038)}}w(3.94,4.94,4,.57),S(4,3.94,4.94,.584,.49);for(let b=-4;b<=4;b++)x(r,b*.87,5.995,3.8,.837,.24,.109),x(b===0?d:g,b*.87,5.995,3.73,.61,.033,.042);for(let[b,E,T]of[[.99,.038,l],[.923,.016,h],[.48,.017,a]])M(T,[-7.78,b,-7.35],[7.78,b,-7.35],E,24);for(let b=-5;b<=5;b++){let E=b*1.516;M(o,[E,0,-7.35],[E,.982,-7.35],.035);for(let[T,P,O,N]of[[0,.035,.116,r],[.035,.11,.073,a],[.145,.026,.075,l],[.86,.11,.047,h]])M(N,[E,T,-7.35],[E,T+P,-7.35],O,12);M(h,[E-.058,.99,-7.35],[E+.058,.99,-7.35],.048,18);for(let T of[-1,1])M(l,[E+T*.046,.99,-7.35],[E+T*.067,.99,-7.35],.052,20)}for(let[b,E]of t){let T=yt(E),P=new ke(T,b);P.name="Gallery \u2022 "+b.color.getHexString(),e.add(P);for(let O of E)O.dispose()}return i.add(e),e}var yi=Math.PI,Ll=z;function _p(i){let t=new Uint8Array(262144),n=83,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=Array.from({length:64},()=>[s(),s()]);for(let a=0;a<256;a++){let c=i?0:31*s();for(let l=0;l<256;l++){let h=255-c-18*s();if(i){let f=1/0,d=1/0,g=l/32,v=a/32;for(let m=Math.floor(g)-1;m<=Math.floor(g)+1;m++)for(let p=Math.floor(v)-1;p<=Math.floor(v)+1;p++){let[x,M]=r[(m&7)+8*(p&7)],_=(g-m-x)**2+(v-p-M)**2;_<f?(d=f,f=_):_<d&&(d=_)}h-=Math.max(0,1-19*(d-f))*43}let u=4*(a*256+l);t[u]=t[u+1]=t[u+2]=h,t[u+3]=255}}let o=new Wt(t,256,256);return o.wrapS=o.wrapT=Lt,o.generateMipmaps=!0,o.minFilter=Dt,o.magFilter=bt,o.anisotropy=4,o.needsUpdate=!0,o}function Mp(i,e,t,n){let s=[],r=[];i.forEach((a,c)=>{for(let l=0;l<=e;l++)if(s.push(...t(a,l/e)),l&&c){let h=c*(e+1)+l,u=h-e-2;n?r.push(u,h,u+1,u,h-1,h):r.push(u,u+1,h,u,h,h-1)}});let o=new Qe;return o.setAttribute("position",new Pe(s,3)),o.setIndex(r),o.computeVertexNormals(),o}function bp(i){let e=new Map,t=_p(!1),n=_p(!0),s=(D,A,F,C=t)=>new Ke({color:D,metalness:A,roughness:F,map:C,roughnessMap:C}),r=(D,A)=>new Ke({color:D,emissive:D,emissiveIntensity:A}),o=s(15325374,.26,.34,n),a=s(862546,.46,.27,n),c=s(1055013,.37,.49),l=s(3358805,.58,.38),h=s(10132386,.65,.31),u=s(15245646,.64,.27),f=s(9654567,.61,.35),d=s(658965,.06,.81,null),g=s(464424,.55,.1,null),v=r(5430527,3.8),m=r(16749359,3.3),p=r(16763514,4.8),x=r(16737074,1);function M(D,A,F=0,C=0,B=0,W){let G=A.index?A.toNonIndexed():A;if(W&&G.applyMatrix4(new We().makeRotationFromEuler(new dn(...W))),G.translate(F,C,B),!D.map)G.deleteAttribute("uv");else if(D.map===n||D.map===t){let q=G.attributes.position,J=new Float32Array(2*q.count);for(let X=0;X<q.count;X++)J[2*X]=q.getX(X)+.73*q.getZ(X),J[2*X+1]=q.getY(X)+.53*q.getZ(X);G.setAttribute("uv",new et(J,2))}e.has(D)||e.set(D,[]),e.get(D).push(G)}function _(){for(let[D,A]of e){let F=new ke(yt(A),D);F.name="Hangar",i.add(F);for(let C of A)C.dispose()}e.clear()}function S(D,A,F,C,B,W,G,q=0,J){M(D,q?new ni(B,W,G,1,q):new tt(B,W,G),A,F,C,J)}function w(D,A,F,C,B,W,G="y",q=B){let J=B<.035?8:B<.1?14:28;M(D,new wt(q,B,W,J),A,F,C,G==="x"?[0,0,-yi/2]:G==="z"?[yi/2,0,0]:null)}function I(D,A,F,C=16){let B=new Nn(A.map(W=>new Ll(...W)));M(D,new Tn(B,C,F,8))}function L(D,A,F,C){let B=new Ll(...A),W=new Ll(...F),G=B.clone().lerp(W,.5),q=new wt(C,C,B.distanceTo(W),8);q.applyQuaternion(new Vt().setFromUnitVectors(new Ll(0,1,0),W.sub(B).normalize())),M(D,q,G.x,G.y,G.z)}function R(D,A,F,C,B,W){let G=new ft(A.map(([q,J])=>new pe(q,J)));M(D,new Yt(G,{depth:F,bevelSize:C,bevelThickness:C,bevelSegments:1}),...B,W)}function y(D,A,F,C,B,W){let G=document.createElement("canvas");G.width=1024,G.height=160;let q=G.getContext("2d");if(!q)return;q.fillStyle="#0a1a30",q.fillRect(0,0,1024,160),q.strokeStyle="#dca562",q.lineWidth=5,q.strokeRect(10,10,1004,140),q.font="600 92px sans-serif",q.textAlign="center",q.fillStyle="#ffe4b5",q.fillText(D,512,114,904);let J=new pn(G);J.colorSpace=Mt,J.anisotropy=4,M(new xt({map:J}),new vt(B,W),A,F,C,[0,yi,0])}let b=document.createElement("canvas");b.width=b.height=128;let E=b.getContext("2d");if(E){let D=E.createRadialGradient(64,64,0,64,64,64);D.addColorStop(0,"#000000ea"),D.addColorStop(.55,"#00000095"),D.addColorStop(1,"#00000000"),E.fillStyle=D,E.fillRect(0,0,128,128);let A=new xt({map:new pn(b),transparent:!0,depthWrite:!1});for(let[F,C,B,W]of[[0,10,4,7.6],[0,10.6,11,3.8],[4.6,6.5,2.3,1.9],[-6,6.6,2.4,2],[0,7.76,1,.86],[-1.85,10.5,1,.9],[1.85,10.5,1,.9]])M(A,new vt(B,W),F,.016,C,[-yi/2,0,0])}let T=[[6.61,1.23,0,0,0,.35],[6.79,1.34,.21,.091,0,.34],[7.03,1.42,.46,.225,0,.36],[7.21,1.49,.59,.333,.59,.7],[7.52,1.61,.78,.531,.91,1.01],[7.96,1.74,.964,.769,1.136,1.24],[8.32,1.81,1.05,.895,1.211,1.32],[8.65,1.83,1.116,.967,1.225,1.37],[8.91,1.84,1.166,.986,1.19,1.36],[9.08,1.84,1.185,.991,1.06,1.29],[9.22,1.84,1.196,.99,.711,1.119],[9.35,1.84,1.2,.985,0,.84],[9.6,1.84,1.2,.94,0,.605],[10.21,1.84,1.2,.88,0,.51],[11.14,1.84,1.2,.762,0,.622],[11.56,1.85,1.115,.686,0,.793],[11.94,1.86,.975,.602,0,1.12],[12.36,1.88,.743,.486,0,1.364],[12.75,1.93,.492,.345,0,1.43],[13.06,2,.25,.184,0,1.46],[13.26,2.08,0,0,0,1.47]],P=[[.78,1.83,8.69,12.21,.31],[1.13,1.9,8.73,12.2,.25],[1.48,1.967,8.975,12.19,.206],[1.94,1.992,9.214,12.179,.17],[2.51,2.005,9.49,12.16,.142],[3.02,2.02,9.7,12.096,.121],[3.47,2.055,9.866,12.058,.102],[3.87,2.119,10.02,11.978,.084],[4.2,2.215,10.18,11.86,.067],[4.49,2.33,10.34,11.72,.053],[4.71,2.465,10.53,11.57,.043],[4.875,2.61,10.75,11.41,.03],[4.958,2.73,10.94,11.29,.021],[4.992,2.817,11.18,11.18,0]],O=P.map(([D,A,F,C,B])=>[.94*D,A-.545,F+(C-F)*.235,C-.1*(C-F),B*.83]);for(let D of[-1,1]){[[g,16],[u,1],[a,9],[u,1],[o,12],[u,1],[o,15]].forEach(([F,C],B)=>{M(F,Mp(T,C,([W,G,q,J,X,Z],te)=>{let se=[0,X,X+.035,Z,Z+.034,1.65,1.695,yi],ve=nt.lerp(se[B],se[B+1],te);return[D*q*Math.sin(ve),G+J*Math.cos(ve),W]},D>0))});for(let[F,C]of[[9.72,.928],[10.23,.877],[10.74,.812]]){let q=function(J,X,Z,te,se,ve,Ie,Xe=0){S(J,D*(W+X*Math.cos(G)-Z*Math.sin(G)),2.296+Z*Math.cos(G)+X*Math.sin(G),F+te,se,ve,Ie,Xe,[0,0,D*G])},B=Math.asin(.456/C),W=1.2*Math.cos(B),G=Math.atan(1.2*Math.tan(B)/C);q(u,-.018,0,0,.105,.217,.475,.052),q(g,.006,0,0,.086,.185,.438,.042),q(m,.052,-.047,0,.009,.018,.194),q(f,.054,0,-.11,.012,.173,.015)}for(let F of[P,O]){let C=[0,.35,2.83,3.49,5.9,2*yi];[u,o,u,a,u].forEach((B,W)=>{M(B,Mp(F,W===1||W===3?16:3,([G,q,J,X,Z],te)=>{let se=nt.lerp(C[W],C[W+1],te);return[D*G,q+Z*Math.sin(se),(J+X-(X-J)*Math.cos(se))/2]},D<0))})}for(let[F,C,B,W,G,q,J]of[[a,1.438,10.751,1.71,.437,2.406,.204],[u,1.44,9.57,1.62,.294,.235,.113],[c,1.44,9.496,1.559,.24,.126,.058],[l,1.44,9.44,1.41,.167,.09,.044],[v,1.44,9.389,1.263,.063,.052,.026],[u,1.44,11.94,1.493,.328,.229,.095],[c,1.44,12.047,1.406,.245,.144,.068],[v,1.44,12.119,1.14,.056,.036,.018]])S(F,2.03*D,C,B,W,G,q,J);for(let F=0;F<5;F++)S(f,2.883*D,1.416,10.26+F*.174,.024,.199,.075,.011,[.25,0,0]);S(D>0?v:x,D*4.868,2.615,11.06,.04,.049,.215,.019)}for(let[D,A]of[[0,7.76],[-1.85,10.5],[1.85,10.5]]){w(h,D,.77,A,.066,.93),w(l,D,.84,A,.109,.42),w(u,D,.65,A,.115,.075),L(l,[D,.38,A],[D*.83,1.2,A+.55],.058);for(let F of[-1,1])w(d,D+F*.149,.255,A,.255,.15,"x"),w(h,D+F*.226,.255,A,.147,.024,"x"),w(l,D+F*.247,.255,A,.07,.03,"x"),S(u,D,.085,A+F*.29,.52,.15,.16,.03)}S(a,0,.098,7.29,.91,.18,.32,.046),S(m,0,.122,7.12,.54,.04,.02);for(let D of[-1,1])L(u,[D*.36,.11,7.32],[D*.31,.35,7.76],.057),w(l,D*.31,.28,7.76,.12,.113,"x");let N=4.6;S(l,N,.452,6.664,1.492,.216,.926,.067),S(f,N,.564,6.662,1.37,.071,.879,.026),S(c,N,.916,6.646,1.263,.762,.86,.12),S(o,N,.914,6.681,1.39,.718,.824,.125),S(a,N,.968,6.617,.817,.792,.898,.094),S(u,N,1.298,6.577,.813,.078,.86,.035),S(o,N,1.341,6.576,.817,.113,.871,.054),S(c,N,1.164,6.174,.793,.281,.177,.056),S(l,N,1.168,6.077,.279,.23,.041,.02),S(d,N,1.168,6.052,.24,.191,.021);for(let D=-2;D<=2;D++)S(f,N,1.168+D*.034,6.037,.236,.011,.018);S(u,N,.918,6.155,.626,.211,.072,.029),S(c,N,.918,6.111,.589,.178,.043,.02),y("TUG   /   02",N,1.342,6.137,.523,.083);for(let D of[-.068,0,.068])w(v,N+D,.921,6.083,.015,.029,"z");for(let[D,A,F,C]of[[f,1.403,.314,.052],[u,1.432,.289,.046],[l,1.477,.269,.081],[u,1.52,.23,.015],[c,1.53,.203,.016],[h,1.54,.167,.014],[u,1.557,.073,.036],[x,1.58,.05,.018]])w(D,N,A,6.51,F,C);for(let D=0;D<12;D++){let A=D*yi/6;w(f,N+.247*Math.cos(A),1.519,6.51+.247*Math.sin(A),.013,.012)}I(u,[[N-.35,1.313,6.972],[N-.34,1.507,6.972],[N-.25,1.546,6.972],[N+.25,1.546,6.972],[N+.34,1.507,6.972],[N+.35,1.313,6.972]],.025,24),S(l,N,1.394,6.915,.442,.149,.16,.052);for(let D of[-1,1]){let A=N+D*.552;for(let B of[6.352,6.928]){w(d,A,.189,B,.189,.157,"x");for(let W of[-1,1])w(c,A+W*.08,.189,B,.16,.019,"x"),w(u,A+W*.093,.189,B,.125,.012,"x"),w(l,A+W*.102,.189,B,.107,.012,"x");for(let W=0;W<16;W++){let G=W*yi/8;S(l,A,.189+.188*Math.cos(G),B+.188*Math.sin(G),.147,.007,.011,0,[G,0,0])}L(u,[A+D*.12,.192,B],[A+D*.12,.36,B+.06],.041),w(f,A+D*.13,.189,B,.061,.06,"x"),w(u,A+D*.165,.189,B,.039,.019,"x"),S(l,A,.451,B,.433,.222,.383,.051),w(u,A+D*.174,.576,B,.03,.031)}S(f,N+D*.695,.931,6.7,.04,.453,.611,.02),S(o,N+D*.713,.931,6.7,.034,.427,.582,.016),S(u,N+D*.731,.961,6.71,.026,.289,.422,.012),S(d,N+D*.746,.961,6.71,.009,.251,.384);for(let B=-4;B<=4;B++)S(f,N+D*.751,.961,6.71+.04*B,.014,.243,.014);for(let B of[6.36,6.931])w(f,A,1.266,B,.049,.072),w(u,A,1.309,B,.043,.025);I(u,[[A,1.29,6.36],[A,1.414,6.383],[A,1.451,6.462],[A,1.451,6.835],[A,1.414,6.915],[A,1.29,6.931]],.026,24),I(d,[[N+D*.144,1.407,6.866],[N+D*.254,1.46,6.821],[N+D*.429,1.407,6.666],[A,1.34,6.465],[A,1.257,6.457]],.036),w(u,A,1.289,6.457,.049,.045);let F=N+D*.268;S(f,F,1.166,6.075,.222,.21,.109,.051),S(u,F,1.166,6.04,.207,.196,.083,.04),S(m,F,1.166,6.001,.167,.153,.048,.023),S(p,F,1.166,5.978,.125,.108,.008);for(let B of[-1,1])S(f,F+B*.036,1.166,5.968,.007,.16,.012),S(f,F,1.166+B*.032,5.968,.17,.007,.012);let C=N+D*.533;for(let[B,W,G,q]of[[c,6.271,.176,.14],[u,6.2,.161,.062],[l,6.157,.138,.077],[f,6.116,.13,.024],[h,6.051,.101,.131],[u,5.998,.116,.044]])w(B,C,.956,W,G,q,"z");I(d,[[C+D*.084,1.1,6.267],[C+D*.091,1.118,6.123],[C+D*.049,1.076,5.956],[C,1.02,5.953]],.019),w(l,C-D*.067,.956,5.954,.098,.299,"x"),w(u,C+D*.09,.956,5.954,.078,.038,"x"),w(c,C+D*.115,.956,5.954,.056,.025,"x");for(let B of[-1,1]){R(h,[[.16,.009],[.16,.085],[.217,.141],[.336,.141],[.384,.115],[.384,.066],[.305,.087],[.249,.087]].map(([G,q])=>[-D*G,B*q]),.096,.009,[C,.956,5.891]);for(let[G,q]of[[.202,.078],[.349,.111]])w(f,C-D*G,.956+B*q,5.879,.017,.014,"z");for(let G=0;G<4;G++)S(c,C-D*(.263+.027*G),.956+B*.077,5.937,.021,.033,.093)}}S(l,-6,.121,6.6,1.58,.23,1.39,.04);for(let D of[-6.49,-6,-5.51]){for(let F of[6.32,6.88]){w(a,D,.971,F,.211,1.48),w(o,D,1.69,F,.212,.211,"y",.085),w(u,D,1.851,F,.062,.167),w(h,D,1.169,F,.215,.49);for(let C of[.53,1.56])w(u,D,C,F,.222,.083);w(l,D,1.93,F,.041,.32)}w(l,D,2.08,6.6,.045,.64,"z"),w(u,D,1.81,6.158,.128,.165,"z"),w(o,D,1.81,6.071,.089,.016,"z"),w(c,D,1.81,6.078,.109,.017,"z");for(let F=-3;F<=3;F++){let C=F*yi/5;S(f,D-.073*Math.sin(C),1.81+.073*Math.cos(C),6.061,.006,.017,.007,0,[0,0,C])}let A=.43+(D+6)*.88;S(a,D-.033*Math.sin(A),1.81+.033*Math.cos(A),6.055,.009,.071,.009,0,[0,0,A]),w(u,D,1.81,6.05,.014,.017,"z"),I(f,[[D,1.81,6.18],[D,2.011,6.19],[D,2.08,6.32]],.034,9),S(c,D,1.061,6.108,.12,.241,.04,.018),S(v,D,1.061,6.084,.078,.171,.015)}w(u,-6,2.08,6.6,.054,1.39,"x");for(let D of[-6.747,-5.253]){for(let A of[5.96,7.24])S(l,D,1.182,A,.082,2.122,.087);S(l,D,2.232,6.6,.09,.087,1.36),S(u,D,1.29,6.6,.09,.083,1.34);for(let A of[.44,1.34,2.23])w(u,D,A,5.921,.04,.032,"z")}for(let D of[.44,1.34,2.23])S(l,-6,D,5.96,1.52,.091,.086);S(m,-6,2.224,5.913,1.19,.025,.009),y("FUEL   /   06",-6,1.344,5.911,1.23,.2),_(),S(c,0,3.15,14.08,16,6.3,.18),S(c,0,6.39,9,16,.18,10);for(let D of[-1,1]){S(c,D*8.09,3.15,9,.18,6.3,10),S(l,D*7.894,.226,9,.204,.452,10),S(u,D*7.788,.429,9,.037,.043,10),S(a,D*7.949,2.16,9,.079,3.235,10);for(let F=0;F<5;F++){let C=5+F*2;S(f,D*7.787,.241,C,.053,.159,.769),S(m,D*7.759,.241,C,.018,.087,.641);for(let J of[.684,.952])w(u,D*7.808,J,C,.015,2,"z");for(let J of[-1,1])w(u,D*7.808,.703,C+J*.496,.017,.509),S(c,D*7.868,2.196,C+J*.608,.072,3.071,.117);S(l,D*7.849,1.857,C,.097,.978,.186,.042),S(f,D*7.789,1.857,C,.048,.9,.134),S(m,D*7.762,1.857,C,.022,.762,.055),S(l,D*7.591,3.184,C,.794,.141,1.461,.053),S(u,D*7.192,3.215,C,.028,.033,1.333),S(m,D*7.19,3.151,C,.027,.052,.321);for(let J of[3.4,3.551])w(f,D*7.226,J,C,.016,1.335,"z");for(let J of[-.66,0,.66])w(u,D*7.226,3.4,C+J,.017,.316);S(l,D*4,6.222,C,7.91,.147,1.932);for(let J of[1.31,3.13,5.23])S(c,D*J,6.038,C,.236,.239,2);let B=[[7.762,0],[7.762,2.21],[7.453,3.27],[7.231,4.082],[6.713,4.429],[2.106,5.873],[0,5.873]],W=[[8,0],[8,2.27],[7.765,3.4],[7.531,4.243],[6.87,4.711],[2.144,6.182],[0,6.182]],G=B.concat(W.reverse()).map(([J,X])=>[D*J,X]),q=C+.785;R(l,G,.144,.01,[0,0,q]);for(let J=1;J<B.length;J++){let[X,Z]=B[J-1],[te,se]=B[J];L(u,[D*X,Z,q],[D*te,se,q],.029),J===5&&L(m,[D*X,Z,q-.027],[D*te,se,q-.027],.009)}}S(a,D*3.03,2.801,13.967,6.018,5.591,.098);for(let F=0;F<15;F++)S(c,D*(.274+F*.388),2.638,13.901,.369,5.261,.06);S(u,D*.103,2.656,13.843,.047,5.291,.059),S(l,D*6.095,2.768,13.882,.244,5.478,.179),S(m,D*6.041,2.138,13.784,.031,4.21,.031);let A=[[.385,.01],[.385,3.846],[1.058,4.514],[4.803,4.514],[5.604,3.698],[5.604,.01]];for(let F=1;F<A.length;F++){let[C,B]=A[F-1],[W,G]=A[F];L(f,[D*C,B,13.836],[D*W,G,13.836],.047),L(u,[D*C,B,13.792],[D*W,G,13.792],.014)}S(u,D*3.5,.336,13.835,6.943,.053,.071);for(let F of[1.241,3.071,4.958,6.992])S(f,D*F,.177,13.846,.671,.134,.126),S(m,D*F,.177,13.781,.563,.073,.032)}for(let D of[-1.13,0,1.13]){let A=Array.from({length:16},(F,C)=>{let B=C%2?.397:.521;return[D+B*Math.cos(C*yi/8),5.377+B*Math.sin(C*yi/8),13.753]});for(let F=0;F<16;F++)L(u,A[F],A[(F+1)%16],.032)}return S(a,0,5.363,13.888,3.527,1.077,.18),S(f,0,4.547,13.838,3.291,.563,.149,.045),y("BAY  03    /    SURVEY",0,4.547,13.759,3.186,.494),_(),{update(D){x.emissiveIntensity=.45+2.9*Math.pow(.5+.5*Math.sin(D*4),6)}}}var jr=6.3,Au=Math.PI*2;function S_(){return new Ct({transparent:!0,depthWrite:!1,side:en,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
      varying vec2 p;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.);
        p = world.xy;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      varying vec2 p;
      uniform float clock, flash;
      void main() {
        vec2 dist = abs(fract(p * 2. + .5) - .5) * .5;
        vec2 lines = 1. - smoothstep(vec2(.002), .004 + fwidth(p), dist);
        float grid = max(lines.x, lines.y);
        float crosshair = (lines.x + lines.y) * (1. - smoothstep(.018, .038, length(dist)));
        float wave = fract((p.y + clock * 1.35) / 3.15);
        float scan = exp(-wave * 26.);
        float edge = min(p.y, 6.3 - p.y);
        float trim = 1. - smoothstep(.035, .046, abs(edge - .255));
        float chase = pow(.5 + .5*cos(4.*abs(p.x) - clock*7.), 5.);
        float stripe = step(.5, fract(3.*(abs(p.x) + edge))) *
                       (1. - smoothstep(.043, .05, abs(edge - .37)));
        // Quiet area behind the optic keeps the scan from bisecting its silhouette.
        float radius = length(p - vec2(0., 3.38));
        float hot = (.35*grid + .46*crosshair + .42*scan) * smoothstep(.54, 1.05, radius);
        hot += .18*flash + .35*exp(-12.*abs(radius - .49));
        vec3 rgb = vec3(.15, .002, .009) + vec3(1.34, .056, .014)*hot;
        rgb += vec3(1.7, .39, .028) * (trim*(.46 + chase) + stripe*.56);
        gl_FragColor = vec4(rgb, min(.97, .17 + hot*.65 + trim*.75 + stripe*.51));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function w_(){let i=document.createElement("canvas");i.width=768,i.height=320;let e=i.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new pn(i);return t.colorSpace=Mt,t.anisotropy=4,new xt({map:t,toneMapped:!1})}function T_(){return new Ct({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
      varying vec2 disc;
      varying vec3 axis, viewDir;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.);
        disc = position.xy / .24;
        axis = normalMatrix * normal;
        viewDir = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float gaze, flash;
      varying vec2 disc;
      varying vec3 axis, viewDir;
      void main() {
        vec3 n = normalize(axis), v = normalize(viewDir);
        vec2 q = disc - vec2(gaze, 0.);
        float radius = length(disc);
        float pupil = length(q * vec2(3.7 + .7*flash, 1.4));
        float width = max(.008, fwidth(pupil));
        float edge = smoothstep(1.-width, 1.+width, pupil);
        float fire = exp(-4.*abs(pupil - 1.));
        float azimuth = atan(q.y, q.x + .00001);
        float strands = cos(azimuth*46. + 1.8*sin(azimuth*17.) + radius*6.);
        strands *= 1. - smoothstep(.035, .13, fwidth(azimuth));
        float ring = exp(-49.*abs(radius - .824));
        float shade = (1. - smoothstep(.52, .99, radius)) * (.88 - .4*disc.y);
        vec3 iris = vec3(.91, .022, .006) * (1. + .22*strands) * shade;
        iris += vec3(1.7, .32, .018) * (fire + .59*ring);
        vec3 rgb = vec3(.003, .006, .014) + iris * edge * (1. + .49*flash);
        vec3 h = normalize(v + vec3(-.57, .57, .74));
        float spot = clamp(dot(n, h), 0., 1.);
        rgb += vec3(.42, .64, .85) * pow(1. - clamp(dot(n, v), 0., 1.), 3.);
        rgb += vec3(.21,.24,.32)*pow(spot, 39.) + vec3(2.,1.68,1.28)*pow(spot, 440.);
        gl_FragColor = vec4(rgb, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function A_(){let i=[],t=Au/10;for(let n=0;n<10;n++){let s=new vt(1,1,8,12),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)+.5,c=r.getY(o)+.5,l=t*(n-1.025*a)+.78*(1-c)**2,h=.253+.146*c,u=.047+.037*c+.024*a+.006*Math.sin(Math.PI*a);r.setXYZ(o,h*Math.cos(l),h*Math.sin(l),u)}s.computeVertexNormals(),i.push(s)}return yt(i)}function Ep(i){let e=new lt;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,i.add(e);function t(y,b,E,T=0,P=0,O=0){let N=new ke(b,E);return N.position.set(T,P,O),y.add(N),N}let n=new Ke({color:2178138,metalness:.63,roughness:.26}),s=new Ke({color:264984,metalness:.49,roughness:.28}),r=new Ke({color:14524764,metalness:.69,roughness:.24}),o=new Ke({color:4982534,emissive:16721674}),a=new xt({color:16758340,toneMapped:!1}),c=t(e,new vt(16,jr),S_(),0,0,-.05),l=new lt;e.add(l),t(l,new tt(16,.18,.092),s),t(l,new tt(16,.018,.008),o,0,-.06,.05),t(l,new tt(16,.014,.01),r,0,.079,.05);let h=[],u=[];for(let y=-8;y<8;y++){h.push(new tt(.976,.094,.01).translate(y+.5,.022,.051));for(let b=0;b<3;b++)u.push(new tt(.044,.06,.004).rotateZ(Math.sign(y+.5)*.44).translate(y+.41+b*.09,.022,.058))}t(l,yt(h),n),t(l,yt(u),a);let f=l.clone();e.add(f);let d=new lt;t(d,new ni(1.4,.63,.072,2,.036),r),t(d,new vt(1.348,.571),w_(),0,0,.037),d.position.set(-4.17,.86,0);let g=d.clone();g.position.x=-d.position.x,e.add(d,g);let v=new lt;e.add(v);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([y,b])=>new pe(y,b));t(v,new di(m,80),s).rotation.x=Math.PI/2,t(v,new ks(.4,.495,80),n,0,0,.083);let p=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([y,b,E])=>new Jt(y,b,8,80).translate(0,0,E));t(v,yt(p),r),t(v,new Jt(.423,.007,6,80),o,0,0,.094),t(v,new wt(.238,.248,.05,64,1,!0),s,0,0,.077).rotation.x=Math.PI/2;let x=new lt;v.add(x);let M=[],_=[];for(let y=0;y<12;y++){let b=y*Au/12;M.push(new Jt(.471,.008,6,9,.29).rotateZ(b+.117)),_.push(new Vo(.021).translate(.47,0,0).rotateZ(b))}t(v,yt(M),a,0,0,.087),t(v,yt(_),r,0,0,.088),t(x,A_(),n);let S=new Zt(.24,64,20,0,Au,0,Math.PI/2);S.rotateX(Math.PI/2).scale(1,1,.52);let w=t(v,S,T_(),0,0,.077),I=0;function L(y,b,E){if(I=nt.clamp(I+(E?1.18:-1.48)*b,0,1),e.visible=I>0,!e.visible)return;let T=nt.smootherstep(I,0,1),P=jr*(1-T),O=Math.min(1,jr*T/.36);l.scale.y=f.scale.y=O,l.position.y=P+.09*O,f.position.y=jr-.09*O,c.position.y=jr-jr*T/2,c.scale.y=T;let N=nt.smoothstep(T,.82,1);d.visible=g.visible=N>0,d.scale.y=g.scale.y=N,v.position.y=3.38+.047*Math.sin(y*1.8),v.scale.setScalar(nt.smoothstep(T,.52,.77)),v.visible=T>.52,x.rotation.z=y*.17+(1-T)*3;let D=.15*(1+Math.cos(4*y))+(1-N)*Math.pow(Math.cos(10*I),4);w.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(y*1.36)),w.material.uniforms.flash.value=D,o.emissiveIntensity=1.05+D*1.65,c.material.uniforms.clock.value=y,c.material.uniforms.flash.value=D}function R(y){e.rotation.y=y?Math.PI:0}return{update:L,faceLab:R}}var _i=Math.PI,Es=14732979,Cn=927565,ri=2571347,nr=463647,on=13797951;function R_(){let e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=(s+.5)/128,o=(n+.5)/128,a=.5-.25*Math.cos(2*_i*o),c=Math.abs(Math.abs(2*r-1)-a),l=Math.hypot(Math.abs(2*r-1)-.25,2*Math.min(o,1-o)),h=3*Math.sin(s*419+n*31)*Math.cos(n*19-s*37),u=4*(s+n*128),f=l<.042?1:.65*(1-nt.smoothstep(c,.006,.025));e[u]=12+147*f+h,e[u+1]=37+68*f+h,e[u+2]=78-24*f+h,e[u+3]=255}let t=new Wt(e,128,128);return t.colorSpace=Mt,t.magFilter=bt,t.minFilter=Dt,t.generateMipmaps=!0,t.wrapT=t.wrapS=Lt,t.needsUpdate=!0,t}function In(i,e,t,n,s){let r=new lt;return r.name=e,r.position.set(t,n,s),i.add(r),r}function Sp(i){let e=In(i,"Vega",0,0,0),t=new Ke({vertexColors:!0,metalness:.41,roughness:.29}),n=new Ke({map:R_(),metalness:.29,roughness:.26}),s=new Ke({color:15901518,metalness:.73,roughness:.23}),r=new Ke({color:200736,metalness:.48,roughness:.16}),o=new Ke({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new xt({vertexColors:!0}),c=new Ke({color:10176790,emissive:16749086}),l=new Ke({color:15246165,emissive:16747284}),h=new Map;function u(A,F,C,B,W,G,q=0,J=0,X=0){if(F.index){let se=F.toNonIndexed();F.dispose(),F=se}let Z=C.isMaterial?C:t;if(Z.map||F.deleteAttribute("uv"),F.rotateX(q).rotateY(J).rotateZ(X).translate(B,W,G),Z===t){let se=new ze(C),ve=new Float32Array(F.attributes.position.count*3);for(let Ie=0;Ie<ve.length;Ie+=3)se.toArray(ve,Ie);F.setAttribute("color",new et(ve,3))}h.has(A)||h.set(A,new Map);let te=h.get(A);te.has(Z)||te.set(Z,[]),te.get(Z).push(F)}function f(A,F,C,B,W,G,q,J,X,...Z){let te=new ni(G,q,J,X>.075?5:X>.04?3:X>.01?2:1,X);if(F===n){let se=te.attributes.uv;for(let ve=0;ve<se.count;ve++)se.setXY(ve,se.getX(ve)*3,se.getY(ve)*2)}u(A,te,F,C,B,W,...Z)}function d(A,F,C,B,W,G,q,J,X="y"){let Z=G<.012?8:G<.07?16:32;u(A,new wt(G,q,J,Z),F,C,B,W,X==="z"?_i/2:0,0,X==="x"?-_i/2:0)}function g(A,F,C,B,W,G,q,J="x"){u(A,new Jt(G,q,6,G>.06?36:24),F,C,B,W,0,J==="x"?_i/2:0)}function v(A,F,C,B,W,G,q){let J=[],X=[],Z=[],ve=_i*G/2,Ie=B-2*G,Xe=W-2*G,V=4*ve+2*(Ie+Xe),he=[0,ve+Ie,2*ve+Ie+Xe,3*ve+2*Ie+Xe,V];for(let[de,[ue,Te]]of q.entries())for(let ye=0;ye<37;ye++){let _e=Math.floor(ye/9),qe=ye%9/8,Ve=(_e+qe)*_i/2,H=(_e===1||_e===2?-1:1)*(B/2-G),U=(_e%4<2?1:-1)*(W/2-G);if(J.push(H+(G+Te)*Math.cos(Ve),U+(G+Te)*Math.sin(Ve),ue),X.push(14*(he[_e]+ve*qe)/V,de/(q.length-1)),ye&&de){let $=de*37+ye;Z.push($-37-1,$-37,$,$-37-1,$,$-1)}}let ae=new Qe;ae.setIndex(Z),ae.setAttribute("position",new Pe(J,3)),ae.setAttribute("uv",new Pe(X,2)),ae.computeVertexNormals(),u(A,ae,F,0,C,0)}function m(A,F,C,B,W){let G=new ft;for(let q=0;q<16;q++){let J=q*_i/8,X=q%2?B*.58:B;G[q?"lineTo":"moveTo"](Math.sin(J)*X,Math.cos(J)*X)}G.closePath(),u(A,new Si(G),W,0,F,C)}let p=In(e,"Pelvis",0,.59,0),x=In(p,"Breathing chassis",0,.085,0);f(p,Cn,0,.012,0,.325,.138,.214,.06),f(p,ri,0,.023,0,.332,.032,.22,.015),f(p,on,0,.024,.111,.072,.03,.009,.004),d(p,nr,0,.095,0,.111,.121,.08),d(p,on,0,.097,0,.118,.118,.014),f(x,Es,0,.167,0,.39,.274,.278,.094),f(x,n,0,.175,.094,.283,.235,.114,.055),v(x,s,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),f(x,ri,0,.167,-.112,.253,.213,.103,.046);for(let A=0;A<4;A++)f(x,nr,0,.118+A*.031,-.164,.146,.013,.01,.004);d(x,nr,0,.198,.15,.061,.061,.012,"z"),g(x,s,0,.198,.156,.056,.0045,"z"),m(x,.198,.157,.051,s),m(x,.198,.158,.031,Cn),m(x,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((A,F)=>{for(let[C,B,W,G]of A){let q=(W-C)*.022,J=(G-B)*.028;u(x,new tt(Math.hypot(q,J)+.003,.0045,.003),Es,(F-1.5)*.035+(C+W-1)*.011,.098+(B+G)*.014,.152,0,0,Math.atan2(J,q))}}),d(x,ri,0,.313,0,.093,.111,.071),d(x,on,0,.307,0,.105,.105,.015);let _=In(x,"Gimbal",0,.342,0);f(_,Es,0,.151,-.01,.521,.352,.398,.128),v(_,n,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let A of[-.077,.027])v(_,s,.151,.521,.352,.128,[[A-.005,-.001],[A-.003,.006],[A+.003,.006],[A+.005,-.001]]);v(_,Cn,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),v(_,s,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),f(_,r,0,.151,.157,.473,.262,.116,.057),f(_,Cn,0,.15,-.195,.225,.095,.04,.019),f(_,o,0,.151,-.216,.114,.009,.006,.003);let S=In(_,"Eyes",0,.166,.215),w=In(_,"Transmitter",0,.075,.215),I=[];for(let A=0;A<=3;A++){let F=In(w,"Voice lamps",0,.0012*A*A,0);for(let C of A?[-1,1]:[1])f(F,l,C*.012*A,0,0,.008,.007,.005,.0025);I.push(F)}let L=In(_,"Aerial",.265,.171,-.068);d(L,ri,0,.073,0,.006,.012,.151),d(L,on,0,.09,0,.012,.013,.024),d(L,on,0,.144,0,.015,.008,.019),u(L,new Zt(.015,14,10),l,0,.159,0);let R=[],y=.277;for(let A of[-1,1]){let F=In(S,"Optic",A*.091,0,0),C=new Uo(.025,.041,6,20,6),B=C.attributes.position,W=new et(new Float32Array(B.count*3),3);for(let se=0;se<B.count;se++){let Ie=Math.max(0,B.getZ(se)/.025)**2*(1+6*B.getY(se));W.setXYZ(se,.012+.66*Ie**3,.29+2.2*Ie,.56+2.9*Ie)}C.setAttribute("color",W),C.scale(1,1,.33),u(F,C,a,0,0,0),d(_,ri,A*.25,.146,-.025,.105,.105,.052,"x"),d(_,Cn,A*.28,.146,-.025,.096,.096,.014,"x"),g(_,s,A*.281,.146,-.025,.096,.0075),g(_,s,A*.288,.146,-.025,.071,.003),d(_,nr,A*.29,.146,-.025,.065,.065,.012,"x"),g(_,s,A*.294,.146,-.025,.055,.005),d(_,s,A*.297,.146,-.025,.031,.031,.01,"x"),d(_,c,A*.302,.146,-.025,.021,.021,.004,"x");for(let se=0;se<8;se++){let ve=se*_i/4;d(_,s,A*.288,.146+.081*Math.sin(ve),-.025+.081*Math.cos(ve),.0045,.0045,.005,"x")}for(let se=-1;se<=1;se++)f(_,ri,A*.147+se*.018,.124,-.207,.009,.04,.009,.004,0,0,A*.26);let G=In(x,"Shoulder",A*.229,.222,0),q=In(G,"Elbow",0,-.221,0);d(G,ri,0,0,0,.068,.068,.133,"x"),f(G,Cn,A*.02,.003,0,.124,.148,.167,.057),d(G,on,A*.081,.006,0,.042,.042,.012,"x"),d(G,Cn,A*.088,.006,0,.032,.032,.009,"x"),d(G,on,A*.093,.006,0,.015,.015,.005,"x"),f(G,on,A*.022,0,.083,.045,.009,.004,.002),d(G,Cn,0,-.128,0,.054,.039,.148),d(G,on,0,-.172,0,.05,.049,.014),d(q,ri,0,0,0,.049,.049,.105,"x"),d(q,nr,A*.053,0,0,.032,.032,.009,"x"),f(q,Es,0,-.11,0,.114,.151,.126,.042),f(q,Cn,A*.056,-.11,0,.008,.083,.038,.004),f(q,on,A*.061,-.11,0,.004,.059,.008,.002),d(q,Cn,0,-.18,0,.055,.05,.034),d(q,on,0,-.196,0,.05,.05,.009);let J=In(q,"Gripper",0,-.202,0);f(J,ri,0,-.038,0,.071,.075,.097,.026),f(J,Cn,A*.027,-.038,0,.036,.065,.093,.017);for(let se=-1;se<=1;se++)f(J,Es,-A*.008,-.084,se*.031,.046,.058,.026,.012,0,0,-A*.28);f(J,Es,-A*.035,-.047,.045,.031,.061,.032,.014,-.43);let X=In(p,"Hip",A*.099,0,0),Z=In(X,"Knee",0,-y,0),te=In(Z,"Ankle",0,-y,0);d(X,ri,0,-.139,0,.059,.055,.272),f(X,Es,0,-.143,0,.141,.171,.154,.052),d(X,on,0,-.215,0,.066,.066,.014),d(Z,nr,0,0,0,.066,.066,.135,"x"),d(Z,on,A*.069,0,0,.045,.045,.008,"x"),d(Z,ri,A*.074,0,0,.035,.035,.01,"x"),f(Z,Cn,0,-.022,.047,.119,.107,.07,.034),d(Z,ri,0,-.166,0,.059,.049,.219),f(Z,Es,0,-.144,0,.143,.176,.148,.042),f(Z,Cn,0,-.147,.072,.048,.118,.013,.006),f(Z,on,0,-.147,.08,.007,.098,.004,.002),d(Z,on,0,-.226,0,.066,.065,.016),f(te,nr,0,-.071,.036,.17,.038,.264,.018),f(te,Cn,0,-.039,.036,.17,.055,.26,.026),f(te,Cn,0,-.012,.029,.164,.093,.236,.045),f(te,on,0,-.044,.037,.172,.009,.209,.004),f(te,on,0,-.033,.163,.072,.011,.008,.004),R.push({s:A,eye:F,arm:G,elbow:q,hand:J,thigh:X,knee:Z,foot:te})}for(let[A,F]of h)for(let[C,B]of F){let W=yt(B);A.add(new ke(W,C));for(let G of B)G.dispose()}h.clear();let b=new ke(new vt(1,1),new Ct({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));b.rotation.x=-_i/2,b.position.y=.003,b.scale.set(1.07,.82,1),e.add(b);for(let A of R)A.contact=b.clone(),A.contact.position.x=A.s*.099,e.add(A.contact);let E=0,T=0,P=.5,O=0,N=0;function D(A,F,C,B){let W=nt.clamp(C,0,4.6),G=nt.clamp(F,0,.1),q=.87+.43*W,J=Math.min(.5,.416*q/Math.max(W,.001));P=nt.damp(P,J,19,G),E=(E+G*q*Math.min(1,W*6))%1,T=nt.damp(T,W*J/q,19,G),O=nt.damp(O,B?1:0,10,G);let X=O*(.53+.29*Math.sin(24*A)+.18*Math.sin(33*A));N=nt.damp(N,X,6,G);let Z=T/.416,te=2*_i*(E+(.5-P)/2),se=Math.cos(te),ve=Math.sin(te),Ie=Math.sin(2.38*A);p.position.y=.59+.004*Ie+Z*(.005-.013*Math.cos(te*2)-.092*(.5-P)),x.position.x=.014*ve*Z,x.rotation.y=.103*se*Z,x.rotation.x=.09*Z,_.rotation.y=-.75*x.rotation.y+(.058+.047*O)*Math.sin(1.85*A),_.rotation.x=-.225-x.rotation.x+.11*Z+.024*Ie+O*(.049*Math.sin(A*8)+.031*Math.sin(A*4.3)),_.rotation.z=.025*Math.cos(A*1.7)+.078*O*Math.sin(A*3),L.rotation.x=-.54-.43*Z+.53*N+.047*Ie+.09*ve*Z,L.rotation.z=-.082+.048*O*Math.sin(A*8);let Xe=Math.min(Math.abs(A%4.91-3.71),Math.abs(A%10.1-2.33));S.scale.y=.086+.914*nt.smoothstep(Xe,.017,.108),S.position.x=.009*Math.tanh(3*Math.sin(A*1.61))*(1-.68*O),S.position.y=.166+.007*N+.003*Ie,c.emissiveIntensity=.94+1.4*N,l.emissiveIntensity=1.2+2.3*X;for(let V=0;V<I.length;V++)I[V].scale.y=1+(4-V)*X*(.73+.26*Math.sin(A*23-V*1.3));for(let{s:V,eye:he,arm:ae,elbow:de,hand:ue,thigh:Te,knee:ye,foot:_e,contact:qe}of R){let Ve=O*Math.sin(A*3.1+V*.75);he.position.y=.004*Ve,he.rotation.z=-V*(.056+.13*N)+.072*Ve,he.scale.y=1-.1*Z+.12*N+.096*Ve;let H=(E+(V<0?.5:0))%1,U=Math.max(0,(H-P)/(1-P)),$=T*(.5-H/P+U*U*(3-2*U)/P),ee=Math.sin(_i*U)**2,Me=p.position.y-.09-.109*Z*ee,re=Math.acos(Math.min(1,Math.hypot(Me,$)/(2*y)));Te.rotation.x=-Math.atan2($,Me)-re,ye.rotation.x=2*re,_e.rotation.x=-Te.rotation.x-ye.rotation.x+.21*ee*Z*(1-2*U);let Be=1-.65*ee*Z;qe.scale.set(.34*Be,.49*Be,1),qe.position.z=$+.036;let we=O*(1-Z)*(V>0?1:.38);ae.rotation.z=V*(.099+.039*Z+.062*we),ae.rotation.x=.112+.49*V*se*Z-.23*we+.017*Ie,de.rotation.x=-.29-.32*Z-we*(.77+.175*Math.cos(A*5)),ue.rotation.z=-V*(.092+.131*we),ue.rotation.y=V*we*(.52+.17*Math.sin(A*4)),ue.rotation.x=we*(.2*Math.sin(A*6)-.18*N)}}return D(0,0,0,!1),{root:e,animate:D}}var wp=2*Math.PI;function C_(i){i.fragmentShader=i.fragmentShader.replace("void main() {",`
    float deckLamp(vec2 offset, float distanceToWall, float radius, float rough) {
      float spread = rough * rough * distanceToWall;
      vec2 blur = vec2(radius + .32 * spread, .045 + 1.55 * spread);
      vec2 d = offset / blur;
      float lobe = 1.0 / (1.0 + dot(d, d));
      return lobe * lobe / (1.0 + 2.8 * spread);
    }

    void main() {
  `).replace("#include <opaque_fragment>",`
    vec3 eye = (vec4(vViewPosition, 0.0) * viewMatrix).xyz;
    vec3 p = cameraPosition - eye;
    vec3 ray = reflect(-normalize(eye), inverseTransformDirection(normal, viewMatrix));

    float frontT = max(p.z + 7.48, 0.0) / max(-ray.z, .06);
    vec2 sill = p.xy + ray.xy * frontT;
    float lampX = clamp(round(sill.x / 1.18), -6.0, 6.0) * 1.18;
    float warm = deckLamp(sill - vec2(lampX, .14), frontT, .145, roughnessFactor)
               * smoothstep(.06, .35, -ray.z);

    float sideT = max(7.88 - sign(ray.x) * p.x, 0.0) / max(abs(ray.x), .06);
    vec2 wall = p.zy + ray.zy * sideT;
    float lampZ = clamp(round((wall.x + 3.38) / 1.635), 0.0, 4.0) * 1.635 - 3.38;
    warm += deckLamp(wall - vec2(lampZ, .319), sideT, .31, roughnessFactor)
          * smoothstep(.06, .35, abs(ray.x));
    outgoingLight += vec3(1.55, .54, .115) * warm * (1.0 - smoothstep(3.7, 4.0, p.z));
    #include <opaque_fragment>
  `)}function I_(){let i=117,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/2147483648-1;function t(d){let g=1024/d,v=Float32Array.from({length:g*g},e);return(m,p)=>{let x=m/d,M=p/d,_=Math.floor(x),S=Math.floor(M),w=(_+1)%g,I=S*g,L=(S+1)%g*g,R=x-_,y=M-S,b=v[I+_]*(1-R)+v[I+w]*R,E=v[L+_]*(1-R)+v[L+w]*R;return b*(1-y)+E*y}}let n=t(64),s=t(16),r=t(4),o=Float32Array.from({length:16},e),a=new Uint8ClampedArray(1024*1024*4),c=new Uint8ClampedArray(a.length);for(let d=0;d<1024;d++){let g=e();for(let v=0;v<1024;v++){let m=4*(1024*d+v),p=Math.min(v%256,255-v%256),x=Math.min(d%256,255-d%256),M=o[(d>>8)*4+(v>>8)],_=n(v,d)+s(v,d)*.8,S=r(v,d)*4+e()*1.8+g,w=M*3+_*5+S,I=134+_*15+S*2,L=83+M*5+_*19+S*2,R=159,y=Math.min(p,x,p+x-4);y<=2&&(w=y<1?-27:y===1?-9:16,I=y<1?0:y===1?60:115,L=y<1?211:86,R=y<1?42:160),a[m]=23+w,a[m+1]=35+w,a[m+2]=51+w;let b=(p-12)**2+(x-12)**2;if(b<24){let E=b<11&&(x!==12||Math.abs(p-12)>2);a[m]=E?98:7,a[m+1]=E?73:13,a[m+2]=E?51:19,I=E?116:32,L=E?56:171}a[m+3]=c[m+3]=255,c[m]=I,c[m+1]=L,c[m+2]=R}}function l(d){let g=new Wt(new Uint8Array(d.buffer),1024,1024);return g.wrapS=g.wrapT=Lt,g.repeat.set(4,5.5),g.offset.x=.125,g.generateMipmaps=!0,g.magFilter=bt,g.minFilter=Dt,g.anisotropy=8,g.needsUpdate=!0,g}let h=l(a);h.colorSpace=Mt;let u=l(c),f=new Ke({map:h,metalness:1,metalnessMap:u,roughness:1,roughnessMap:u,bumpMap:u,bumpScale:.42});return f.onBeforeCompile=C_,f}function P_(i,e,t,n=!1){let s=[],r=[],o=n?[-1,-.76,.76,1]:[-1,1];function a(u,f){for(let d=0;d<u.length;d++){let g=u[Math.max(0,d-1)],v=u[Math.min(d+1,u.length-1)],m=v.x-g.x,p=v.y-g.y,x=.5*f/Math.hypot(m,p),M=u[d];for(let _ of o){let S=t*.001-(n&&Math.abs(_)===1?7e-4:0),w=s.length/3,I=w-o.length;s.push(M.x+_*x*p,S,M.y-_*x*m),d>0&&_!==-1&&r.push(I-1,w-1,w,I-1,w,I)}}}let c=(u,f,d,g,v)=>a([new pe(u,f),new pe(d,g)],v);function l(u,f,d,g){let v=new Dr(0,-1.6,u,f,d);a(v.getPoints(Math.ceil((d-f)*32)),g)}function h(){let u=new Qe;u.setAttribute("position",new Pe(s,3)),u.setIndex(r),u.computeVertexNormals(),e.polygonOffset=!0,e.polygonOffsetUnits=-t;let f=new ke(u,e);f.receiveShadow=!0,i.add(f)}return{line:c,arc:l,ribbon:a,finish:h}}function L_(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");if(!t)return;let n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(0,5,11,.91)"),n.addColorStop(.45,"rgba(0,5,11,.72)"),n.addColorStop(1,"rgba(0,5,11,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let s=[[0,-1.6,4.4,4.4],[0,0,3.3,1.65],[-4,-5.28,3.5,2],[4,-5.28,3.5,2]],r=new Wi(new vt().rotateX(-Math.PI/2),new xt({map:new pn(e),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-8}),s.length);s.forEach(([o,a,c,l],h)=>{r.setMatrixAt(h,new We().makeScale(c,1,l).setPosition(o,.007,a))}),i.add(r)}function Tp(i){let e=new lt;e.name="Observatory deck",i.add(e);let t=new ke(new vt(16,22).rotateX(-Math.PI/2),I_());t.position.z=3,t.receiveShadow=!0,e.add(t);let n=(x,M,_=0)=>new Ke({color:x,metalness:.64,roughness:M,emissive:x,emissiveIntensity:_}),s=(x,M=1)=>new xt({color:new ze(x).multiplyScalar(M)}),r={main:s(0),gate:s(0),archive:s(0)},o=[],a=(x,M,_)=>{let S=P_(e,x,M,_);return o.push(S),S},c=a(n(9130799,.3),1,!0),l=a(n(462360,.64),2),h=a(n(14389572,.24,.13),3,!0),u=a(n(2900308,.34),3,!0),f=a(n(3283730,.42),4),d=a(s(16751925,3.1),5),g=a(r.main,6),v=Math.PI/2+.34,m=Math.PI/2+wp-.34;c.arc(1.84,v,m,.102),l.arc(1.84,v,m,.074),h.arc(1.84,v,m,.046),h.arc(2.01,v,m,.017);for(let x=1;x<16;x++){let M=Math.PI/2+x*wp/16,_=x===1||x===15?.04:.065;d.arc(1.84,M-_,M+_,.022);for(let S of[-.042,0,.042]){let w=M+S,I=S?1.965:1.906;h.line(I*Math.cos(w),-1.6+I*Math.sin(w),1.998*Math.cos(w),-1.6+1.998*Math.sin(w),S?.01:.017)}}for(let x of[-1,1]){let M=x*.31;c.line(M,.12,M,4.95,.164),l.line(M,.12,M,4.95,.14),h.line(M,.12,M,4.95,.102),f.line(M,.12,M,4.95,.052);for(let I=0;I<8;I++){let L=.14+I*.6;d.line(M,L,M,L+.56,.027),h.line(M+x*.061,L+.565,M+x*.061,L+.595,.008)}g.line(x*.145,.76,0,.63,.042),g.line(x*.42,1.66,x*.8,1.66,.046),l.line(x*.42,1.66,x*.8,1.66,.096);let _=a(x<0?r.gate:r.archive,6),S=new wn;S.moveTo(x*.91,1.66),S.bezierCurveTo(x*2.18,1.66,x*2.64,1.32,x*2.64,.5),S.lineTo(x*2.64,-2.16),S.bezierCurveTo(x*2.64,-3.52,x*4,-3.4,x*4,-4.6);let w=S.getPoints(24);c.ribbon(w,.112),l.ribbon(w,.084),_.ribbon(w,.043);for(let I of[.33,-1.9])for(let L of[-1,1])_.line(x*2.64+L*.12,I,x*2.64,I-.115,.041);h.line(x*3.45,-4.63,x*4.55,-4.63,.034);for(let I of[-6,-3,0,3,9,12]){let L=x*6.95;c.line(L,I-.96,L,I+.96,.45),l.line(L,I-.93,L,I+.93,.39);for(let R=-11;R<=11;R++){let y=I+R*.08;u.line(L-.193,y,L+.193,y,.04)}}for(let I of[-5.2,-2.6,0,2.6,5.2,7.8,10.4,13]){let L=x*(I<4?5.74:3.07);c.line(L,I-.81,L,I+.81,.21),l.line(L,I-.78,L,I+.78,.17),h.line(L,I-.68,L,I+.68,.09),f.line(L,I-.66,L,I+.66,.06),d.line(L,I-.64,L,I+.64,.031),h.line(L,I+.69,L,I+.75,.105)}h.line(x*2.77,4.32,x*2.77,13.95,.045);for(let I=0;I<18;I++){let L=4.5+I*.5;h.line(x*2.745,L,x*(I%4?2.65:2.4),L,.034)}for(let I of[4,8.35,12.6]){l.line(x*3.42,I,x*4.38,I,.24);for(let L=0;L<6;L++){let R=x*(3.49+L*.15);h.line(R,I-.095,R+x*.085,I+.095,.072)}d.line(x*3.45,I-.17,x*4.36,I-.17,.035)}}for(let x of o)x.finish();L_(e);function p(x){for(let M of["main","gate","archive"])r[M].color.setHex(M===x?8908781:3359568),M===x&&r[M].color.multiplyScalar(2)}return p(null),{setTarget:p}}var vn=Math.PI,Dl=3424336,Mi=1058889,an=396825,Ap=15784635,Et=15904087,Pn=9982242,da=12173001;function Ul(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");if(!s)return null;t(s);let r=new pn(n);return r.colorSpace=Mt,r.anisotropy=4,r}function D_(i){let e=i.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),i.fillStyle=e,i.fillRect(0,0,256,256),i.translate(128,128),i.strokeStyle="#ae7741",i.lineWidth=1.9;for(let t=0;t<4;t++)i.beginPath(),i.moveTo(0,-128),i.bezierCurveTo(8,-88,40,-74,65,-71),i.lineTo(71,-65),i.bezierCurveTo(74,-40,88,-8,128,0),i.stroke(),i.beginPath(),i.ellipse(0,-118,3.5,9,0,0,2*vn),i.stroke(),i.rotate(vn/2)}function U_(i){i.translate(512,512);let e=i.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),i.fillStyle=e,i.fillRect(-512,-512,1024,1024),i.strokeStyle="#477299",i.lineWidth=1.2;for(let t=1;t<=8;t++)i.beginPath(),i.arc(0,0,t*55,0,2*vn),i.stroke();for(let t=0;t<24;t++)i.beginPath(),i.moveTo(0,-76),i.lineTo(0,-441),i.stroke(),i.rotate(vn/12);for(let t=0;t<315;t++){let n=t*2.399963,s=440*Math.sqrt((t+1)/315),r=t%13===0?3:1.4;i.fillStyle=t%4?"#abd6ed":"#ffd997",i.beginPath(),i.arc(s*Math.cos(n),s*Math.sin(n),r,0,2*vn),i.fill()}}function Rp(i){let e=new Ke({vertexColors:!0,metalness:.38,roughness:.32}),t=new Ke({vertexColors:!0,metalness:.65,roughness:.23}),n=Ul(256,256,D_);n&&(n.wrapS=n.wrapT=Lt,n.repeat.set(7,5));let s=new Ke({map:n,color:n?16777215:Mi,metalness:.32,roughness:.25}),r=new Ke({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new Ke({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new Ke({color:4759499,emissive:3525119,emissiveIntensity:1.5}),c=new Ke({color:16759393,emissive:16745998,emissiveIntensity:2.6}),l=[],h=new Map,u;function f(E,T,P,O,N,D=0,A=0){let F=E.index?E.toNonIndexed():E;F!==E&&E.dispose(),F.rotateX(D).rotateZ(A).translate(P,O,N);let C=T===Et||T===Pn||T===da,B=T.isMaterial?T:C?t:e;if(B.vertexColors){let W=new ze(T),G=new Float32Array(F.attributes.position.count*3);for(let q=0;q<G.length;q+=3)W.toArray(G,q);F.setAttribute("color",new et(G,3))}h.has(B)||h.set(B,[]),h.get(B).push(F)}function d(E,T,P,O,N,D,A,F=0,C=0){f(F?new ni(N,D,A,1,F):new tt(N,D,A),E,T,P,O,0,C)}function g(E,T,P,O,N,D){f(new wt(N,N,D,N>.2?64:N<.04?12:32),E,T,P,O,vn/2)}function v(E,T,P,O,N,D){f(new Jt(N,D,6,N>.25?80:32),E,T,P,O)}function m(E,T,P,O){let N=[];for(let F=0;F<=16;F++){let C=F*vn/8,B=O*(F%2?.25:F%4?.73:1);N.push([B*Math.cos(C),B*Math.sin(C),0])}let D=[];for(let F=0;F<16;F++)D.push(0,0,O*.25,...N[F],...N[F+1]);let A=new Qe;A.setAttribute("position",new Pe(D,3)),A.setAttribute("uv",new et(new Float32Array(D.length/3*2),2)),A.computeVertexNormals(),f(A,Et,E,T,P)}function p(E,T,P,O,N,D,A,F=!1){let C=Math.round(1024*N/O),B=Ul(1024,C,W=>{W.fillStyle=F?"#ffe8b9":"#061221",W.fillRect(0,0,1024,C),W.strokeStyle=F?"#7f4217":"#bf873e",W.lineWidth=3,W.strokeRect(8,8,1008,C-16),W.fillStyle=F?"#152432":"#f5ead4",W.font="bold "+Math.round(C*.42)+"px sans-serif",W.fillText(D,38,C*.49,948),W.fillStyle=F?"#8b3011":"#92f3ed",W.font="bold "+Math.round(C*.23)+"px monospace",W.fillText(A,40,C*.83,944)});B&&f(new vt(O,N),new xt({map:B,toneMapped:!1}),E,T,P)}function x(E,T,P){u=new lt,u.name=T,u.rotation.y=-E*vn/2,u.position.set(E*7.96,0,-1),i.add(u),d(an,0,1.48,.17,2.82,2.96,.34,.13),d(Mi,0,1.76,.32,2.68,2.26,.21,.1),d(an,0,1.69,.411,2.48,1.98,.08,.04),f(new vt(2.42,1.92),s,0,1.73,.453),d(an,0,.12,.53,2.68,.24,1.04,.065),d(Pn,0,.191,.545,2.71,.074,1.048,.025),d(Mi,0,.43,.56,2.73,.466,1.04,.07),d(Dl,0,.71,.58,2.85,.13,1.116,.04),d(Et,0,.719,1.141,2.77,.038,.018),d(c,0,.657,1.119,2.58,.011,.012),d(Et,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,T,P),d(Mi,0,2.805,.51,2.83,.23,.94,.075),d(Pn,0,2.82,.976,2.69,.12,.029,.012),d(an,0,2.82,.989,2.62,.08,.019),d(Et,0,2.728,.965,2.68,.021,.028);for(let O=-2;O<=2;O++)d(c,O*.522,2.82,1,.403,.023,.013);for(let O of[-1,1]){let N=1.305*O;d(Dl,N,1.73,.505,.196,1.936,.48,.052),d(Et,N,1.73,.735,.148,1.914,.053,.026),d(Mi,N,1.73,.756,.117,1.893,.033,.016),d(Pn,N,1.73,.776,.047,1.39,.018),d(c,N,1.73,.787,.013,1.272,.01),d(Et,1.203*O,1.73,.49,.032,1.932,.07),d(an,O*1.154,.43,1.075,.235,.285,.023);for(let D=-2;D<=2;D++)d(Dl,O*1.154,.43+D*.05,1.097,.211,.02,.03);for(let D of[.919,2.541])g(an,N,D,.778,.097,.042),v(Et,N,D,.8,.089,.01),m(N,D,.801,.074)}}function M(){for(let[E,T]of h){u.add(new ke(yt(T),E));for(let P of T)P.dispose()}h.clear()}x(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),d(Pn,0,1.987,.493,2.308,1.17,.08,.039),d(Mi,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let _=1.935,S=1.496;for(let E of[-1,1]){let T=E*.637,P=E<0?.328:.245;g(an,T,_,.589,.431,.068),v(Pn,T,_,.624,.418,.012),g(6500384,T,_,.674,P,.104);for(let J=P-.014;J>.126;J-=.027)v(3742742,T,_,.726,J,.003);v(Et,T,_,.756,.389,.022),v(da,T,_,.762,.353,.009);for(let J=0;J<6;J++){let X=J*vn/3+E*.28,Z=-Math.sin(X),te=Math.cos(X);d(Et,T+.24*Z,_+.24*te,.75,.066,.296,.03,.012,X),d(Mi,T+.24*Z,_+.24*te,.765,.038,.214,.009,0,X),g(Ap,T+.389*Z,_+.389*te,.778,.012,.009)}g(Pn,T,_,.754,.119,.063),g(Mi,T,_,.795,.098,.026),v(Et,T,_,.807,.086,.009),m(T,_,.81,.071);let O=.365,N=.054,D=O-Math.abs(T),A=S-_,F=Math.atan2(A,D)+Math.acos((P-N)/Math.hypot(D,A)),C=T+E*P*Math.cos(F),B=_+P*Math.sin(F),W=E*(O+N*Math.cos(F)),G=S+N*Math.sin(F);d(9848106,(C+W)/2,(B+G)/2,.674,Math.hypot(C-W,B-G),.009,.088,0,Math.atan2(G-B,W-C)),g(da,E*O,S,.647,N,.18);let q=vn/2+F;f(new wt(N+.004,N+.004,.088,12,1,!0,E<0?-q:0,q),9848106,E*O,S,.674,vn/2),g(Et,E*O,S,.743,.061,.018),g(an,E*O,S,.755,.024,.009);for(let J=0;J<4;J++)d(J===3?c:a,E*(.91+J*.052),1.513,.563,.033,.062,.018)}d(9848106,0,S-.058,.674,.73,.009,.088),d(an,0,1.512,.67,.39,.139,.227,.02),d(Et,0,1.512,.788,.29,.063,.021),d(an,0,1.512,.799,.237,.029,.01),g(an,0,_,.657,.195,.203),g(Pn,0,_,.768,.184,.083),v(Et,0,_,.801,.172,.019),g(o,0,_,.865,.143,.142);for(let E of[.829,.877,.925])v(Et,0,_,E,.144,.008);f(new Zt(.138,32,18).scale(1,1,.61),o,0,_,.932),v(c,0,_,.999,.084,.01),g(c,0,_,1.012,.042,.014),d(an,-.21,.807,.785,1.68,.064,.613,.025),d(r,-.21,1.114,.784,1.59,.555,.55,.052);for(let E of[-1,1]){let T=-.21+E*.622;d(Pn,T,1.114,.784,.107,.568,.564,.02),d(Ap,T,1.114,1.068,.074,.519,.017);for(let P of[.903,1.324])g(an,T,P,1.079,.026,.015),g(Et,T,P,1.089,.018,.012),d(an,T,P,1.096,.023,.005,.004,0,E*.68);d(Pn,-.21,1.114+E*.202,1.053,1.073,.024,.026,.01)}d(an,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),d(Pn,.899,.802,.712,.438,.054,.462,.02),d(Mi,.899,1.101,.712,.405,.572,.436,.035),g(an,.899,1.197,.948,.137,.04),v(Et,.899,1.197,.976,.115,.014);for(let E=-2;E<=2;E++)d(E===2?c:a,.899+E*.053,.925,.939,.032,.068,.02);for(let E of[-.039,.039])for(let T of[-.039,.039])g(da,.899+E,1.197+T,.98,.015,.028);M(),x(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let w=1.727;g(an,0,w,.467,.931,.032);let I=Ul(1024,1024,U_),L=new Ke({map:I,metalness:.18,roughness:.38,color:I?13886719:Mi});f(new Ns(.912,96),L,0,w,.485),v(Pn,0,w,.488,.911,.028),v(Et,0,w,.509,.919,.01),v(Et,0,w,.493,.821,.009),v(a,0,w,.488,.807,.003);for(let E=0;E<60;E++){let T=E*vn/30,P=-.857*Math.sin(T),O=w+.857*Math.cos(T);E%15===0?m(P,O,.488,.032):d(E%5?da:Et,P,O,.493,.009,E%5?.026:.053,.013,0,T)}for(let E of[-1,1]){let T=E*1.109;d(Pn,T,w,.497,.088,1.691,.091,.028),d(Et,T,w,.541,.031,1.598,.016);for(let P of[w-.768,w+.768])g(Pn,T,P,.573,.081,.098),g(Mi,T,P,.629,.065,.025),v(Et,T,P,.643,.06,.007),m(T,P,.643,.049)}g(Pn,0,w,.531,.174,.09),v(Et,0,w,.567,.167,.014),g(Dl,0,w,.644,.093,.147);for(let E=0;E<16;E++){let T=E*vn/8;d(Et,-.143*Math.sin(T),w+.143*Math.cos(T),.607,.015,.074,.067,0,T)}v(Et,0,w,.641,.16,.009),f(new Zt(.133,36,24),c,0,w,.8);let R=Ul(256,128,E=>{for(let T=0;T<128;T++){let P=.8+.13*Math.cos(.32*T)+.07*Math.sin(T*1.12);E.fillStyle="hsl(0 0% "+Math.round(100*P)+"%)",E.beginPath(),E.moveTo(0,135);for(let O=0;O<=256;O+=2){let N=O*vn/128;E.lineTo(O,T+Math.sin(T*vn/128)*(4*Math.sin(2*N)+2*Math.cos(5*N+T*.1)))}E.lineTo(256,135),E.fill()}});function y(E,T,P,O,N,D,A){let F=new Jt(1,.006/E,6,120);F.scale(E,T,E),f(F,Et,0,w,.8,P);let C=new ke(new Zt(O,32,20),new Ke({color:N,map:R,metalness:.19,roughness:.22}));if(O>.08){let B=new ke(new ks(O*1.24,O*1.57,64),new Ke({color:Et,metalness:.56,roughness:.29,side:en}));B.rotation.x=vn/2,C.add(B);let W=new ke(new Jt(O*1.69,.003,6,64),B.material);B.add(W),C.rotation.set(-.36,0,0,"ZXY")}u.add(C),l.push({planet:C,a:E,yRadius:T*Math.cos(P),depth:T*Math.sin(P),speed:D,phase:A,ringed:O>.08})}y(.315,.269,.33,.043,15631189,.65,.5),y(.528,.426,-.352,.062,5753832,.39,2.61),y(.77,.59,.257,.088,15840876,.21,4.16),y(1.012,.763,-.23,.057,12314592,.13,5.95),M();function b(E){for(let T of l){let P=T.phase+T.speed*E,O=Math.sin(P),N=Math.cos(P);T.planet.position.set(T.a*N,w+T.yRadius*O,.8+T.depth*O),T.ringed&&(T.planet.rotation.z=Math.atan2(T.a*O,T.yRadius*N)),T.planet.rotation.y=P*.65}o.emissiveIntensity=2.15+.42*Math.sin(E*2.2)}return b(0),{update:b}}var Fl=1.9200000000000002,Nl=1e-6,ir=[];function oi(i,e,t,n){ir.push({l:i-.32,r:e+.32,n:t-.32,f:n+.32})}oi(-.9,.9,-.56,0);for(let i of[-1,1])oi(4*i-.9,4*i+.9,-5.56,-5),oi(7.4*i-.6,7.4*i+.6,-2.5,.5),oi(6.25*i-1.75,6.25*i+1.75,3.6,4.2);oi(-1.3,1.3,6.6,13.35);oi(-3.15,3.15,8.65,12.45);oi(-5,5,9.7,12.1);oi(3.8,5.4,5.85,7.15);oi(-6.8,-5.2,5.9,7.3);oi(-10,-7.75,4,15);oi(7.75,10,4,15);var Dp=ir.length,Qr={port:!1,starboard:!1},Bl;function Cu(i,e){if(i!=="port"&&i!=="starboard")throw new RangeError("Unknown gate");Qr[i]!==!!e&&(Qr[i]=!!e,ir.length=Dp,(Qr.port||Qr.starboard)&&oi(Qr.port?-8:1.7,Qr.starboard?8:-1.7,-3.7,-3.7),Bl=void 0)}var Cp=-8+.32,Ip=8-.32,Pp=-7.35+.32,Lp=13.75-.32;function Iu(i,e,t,n,s){let r=1/0,o=0,a=0;if(i<Cp||i>Ip||e<Pp||e>Lp)return 0;if(t&&(r=((t>0?Ip:Cp)-i)/t,o=-Math.sign(t)),n){let d=((n>0?Lp:Pp)-e)/n;d<r&&(r=d,o=0,a=-Math.sign(n))}for(let d=0;d<ir.length;d++){let{l:g,r:v,n:m,f:p}=ir[d];if(!t&&(i<=g||i>=v)||!n&&(e<=m||e>=p))continue;let x=t?((t>0?g:v)-i)/t:-1/0,M=n?((n>0?m:p)-e)/n:-1/0,_=t?((t>0?v:g)-i)/t:1/0,S=n?((n>0?p:m)-e)/n:1/0,w=Math.max(x,M);w>=r||Math.min(_,S)<=Math.max(w,0)||(r=Math.max(0,w),o=x>=M?-Math.sign(t):0,a=x<M?-Math.sign(n):0)}let c=e+1.6,l=i*i+c*c-Fl*Fl;if(l<-1e-10)return 0;let h=i*t+c*n,u=t*t+n*n,f=h*h-u*l;if(h<0&&f>0){let d=Math.max(0,l/(-h+Math.sqrt(f)));d<r&&(r=d,o=(i+d*t)/Fl,a=(c+d*n)/Fl)}return s&&(s.x=o,s.z=a),r}function Bn(i,e){let t=e.x-i.x,n=e.z-i.z;return Number.isFinite(t)&&Number.isFinite(n)&&Iu(i.x,i.z,t,n)>=1}function Up(i){let e=ir[Dp];!e||i.x<=e.l||i.x>=e.r||i.z<=e.n||i.z>=e.f||(i.z=i.z<-3.7||Iu(i.x,e.f+Nl,0,0)===0?e.n-Nl:e.f+Nl)}var pa={x:0,z:0};function Fp(i,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){Up(i);for(let n=0;n<4;n++){let s=Math.hypot(e,t);if(s<1e-9||!Number.isFinite(s))break;let r=Iu(i.x,i.z,e,t,pa),o=r>=1?1:Math.max(0,r-Nl/s);if(i.x+=e*o,i.z+=t*o,o===1)break;let a=e*pa.x+t*pa.z;e=(e-pa.x*a)*(1-o),t=(t-pa.z*a)*(1-o)}}}function eo(i,e){return Math.hypot(i.x-e.x,i.z-e.z)}function F_(){let i=[];function e(t,n){let s={x:t,z:n,edges:[]};if(Bn(s,s)){for(let r of i){if(!Bn(s,r))continue;let o=eo(s,r);s.edges.push({other:r,length:o}),r.edges.push({other:s,length:o})}i.push(s)}}for(let{l:t,r:n,n:s,f:r}of ir)for(let o of[t-.065,n+.065])for(let a of[s-.065,r+.065])e(o,a);for(let t=0;t<24;t++){let n=t*Math.PI/12;e(2*Math.cos(n),2*Math.sin(n)-1.6)}return i}function N_(i,e){if(Bn(i,e))return e;let t=Bl??(Bl=F_());for(let r of t)r.cost=Bn(r,e)?eo(r,e):1/0,r.done=!1;let n=null,s=1/0;for(;;){let r,o=s;for(let c of t)!c.done&&c.cost<o&&(r=c,o=c.cost);if(!r)return n;r.done=!0;let a=o+eo(i,r);a<s&&Bn(i,r)&&(s=a,n=r);for(let c of r.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var Ru=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function Np(i){let e=i.position,t={x:0,z:0},n={x:0,z:0},s,r,o=0,a=1,c,l=0,h;return function(f,d,g,v,m=1.78,p=1.12){if(!(f>0)||!Number.isFinite(g))return 0;f=Math.min(f,.1),Up(e),Math.hypot(d.x-s,d.z-r)>f*.1?o=.24:o=Math.max(0,o-f),s=d.x,r=d.z;let x=Math.cos(g),M=Math.sin(g),_=m<1&&!o,S=o?.12:_?1.57:v?Math.max(p,1.35):p,w=1/0,I=a;for(let O=0;O<Ru.length*2;O++){let N=O%2?-a:a,D=Math.floor(O/2);if(D*.41>=w)break;let A=N*(_&&!D?Math.min(1.04,m*1.05):Ru[D][0]),F=Ru[D][1]??S;if(n.x=d.x+A*x-F*M,n.z=d.z-A*M-F*x,!Bn(d,n))continue;let C=D*.41+(N===a?0:.52)+eo(e,n)*.3;C<w&&(w=C,I=N,t.x=n.x,t.z=n.z)}a=I,w===1/0&&(t.x=d.x,t.z=d.z),l-=f,Bn(e,t)?c=t:(c===t||h!==Bl||l<=0||c&&eo(e,c)<.02)&&(c=N_(e,t),l=.28,h=Bl);let L=c?eo(e,c):0,R=c?c.x-e.x:0,y=c?c.z-e.z:0,b=c===t&&Bn(e,d)?w===1/0?.95:.065:0,E=0;L>b&&Bn(e,c)&&(E=Math.min(4.6,L/f,c===t?L*7:4.6),e.x+=R*(E*f/L),e.z+=y*(E*f/L));let P=(E>.75?Math.atan2(R,y):Math.atan2(d.x-e.x,d.z-e.z))-i.rotation.y;return i.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-10*f)),E}}var B_={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function Bp(i,e=!1){return e?{dawn:0,alert:1}:{dawn:B_[i]??.5,alert:i==="outcome"?.3:0}}function Op(){let i={dawn:.5,alert:0,homing:0},e=!0,t=(r,o,a,c)=>Math.abs(o-r)<5e-4?o:r+(o-r)*(1-Math.exp(-a*c));function n(r,o,a,c=!1){let l=Bp(o,a),h=Number.isFinite(r)?Math.max(0,r):0;return e||c?(i.dawn=l.dawn,i.alert=l.alert):(i.dawn=t(i.dawn,l.dawn,o==="solved"?.34:.8,h),i.alert=t(i.alert,l.alert,3.2,h)),o!=="solved"?i.homing=0:i.homing=c?16:Math.min(16,i.homing+h),e=!1,i}function s(r,o){let a=Bp(r,o);return i.dawn===a.dawn&&i.alert===a.alert&&(r!=="solved"||i.homing===16)}return{update:n,settled:s,snap(){e=!0}}}function kp(){let i=document.createElement("figure"),e=document.createElement("canvas"),t=document.createElement("figcaption"),n=[document.createElement("span"),document.createElement("span")];i.className="mission-cutaway",i.hidden=!0,e.setAttribute("aria-hidden","true"),t.setAttribute("role","status"),t.append(...n),i.append(e,t);let s=e.getContext("2d",{alpha:!1});function r(a,c){a.forEach((l,h)=>{let u=O_(l,h,c[h]);n[h].textContent!==u&&(n[h].textContent=u)})}function o(a,c,l,h){if(!s||!a.inspect)return;i.hidden=!1;let u=e.clientWidth,f=e.clientHeight;if(!u||!f)return;let d=Math.min(2,window.devicePixelRatio||1),g=Math.round(u*d),v=Math.round(f*d);(e.width!==g||e.height!==v)&&(e.width=g,e.height=v);let m=a.inspect(c,l,h,g/v);s.drawImage(a.renderer.domElement,m.x,m.y,m.width,m.height,0,0,g,v)}return{figure:i,describe:r,draw:o,get mounted(){return i.isConnected}}}function O_(i,e,t=!1){let n=i.slot==="Free"?"Slot free":(t?"Slot spent on ":"Slot kept by ")+i.slot;return(e?"Right":"Left")+" #"+i.seq+"  "+i.label+". "+n+"."}function Hp(i,e,t){let n=Math.min(1,e/t),s=Math.tan(i*Math.PI/360)/n;return{fov:Math.atan(s)*360/Math.PI,visible:n}}function k_(i,e){let t=new wl,n=new Vr(i);try{return n.fromScene(t,.03,.1,100,{size:e?64:128})}finally{n.dispose(),t.dispose()}}function H_(i){let e=new Gs(16761474,2.15);e.position.set(-5.55,3.4,-10),i.add(e,new zs(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(n,s,r,o,a,c){let l=new wi(n,s,r);l.position.set(o,a,c),i.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function Ol(i){let e=new Set;i.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let s of n)if(!e.has(s)){e.add(s);for(let r of Object.values(s))r?.isTexture&&e.add(r);for(let r of Object.values(s.uniforms??{}))r.value?.isTexture&&e.add(r.value)}});for(let t of e)t.dispose();i.environment=null,i.clear()}function zp(i,e=!1){let t=new vl({canvas:i,antialias:!e,powerPreference:"high-performance"});t.toneMapping=Rc,t.toneMappingExposure=1.22,t.shadowMap.type=Xo;let n=new Gi,s=new zt(69,1,.035,48);s.position.set(0,1.6,3.35),n.add(s);let r,o,a=!1;function c(){a||(a=!0,o?.dispose(),Ol(n),r?.dispose(),t.dispose())}function l(h=e){e=h;let u=Math.max(1,window.innerWidth),f=Math.max(1,window.innerHeight),d=h?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,h?1:1.18),h?1:1.65,Math.sqrt(d/(u*f)));t.setDrawingBufferSize(u,f,g),s.aspect=u/f,s.fov=nt.clamp(61+(1.6-s.aspect)*25,61,90),s.updateProjectionMatrix(),t.shadowMap.enabled=!h,o?.resize()}try{let b=function(F,C){S.reset();let B=_.root.position,W=Math.cos(C),G=Math.sin(C);function q(Z,te){let se=F.x+Z*W-te*G,ve=F.z-Z*G-te*W;return Bn(F,{x:se,z:ve})?(B.set(se,0,ve),!0):!1}let J=Math.min(1.04,s.aspect*1.05),X=s.aspect<1?1.57:1.52;if(!q(J,X)&&!q(-J,X))e:for(let Z of[1.05,.78,.62])for(let te=0;te<24;te++){let se=te*Math.PI/12;if(q(Z*Math.cos(se),-Z*Math.sin(se)))break e}_.root.rotation.y=Math.atan2(F.x-B.x,F.z-B.z),I=Np(_.root)},E=function(F,C,B,W){L=F,R=C,y=!!W,y&&x.faceLab(L.scene==="contain"),f.setTarget(B??null),v.update(L,R,B??null)},T=function(F,C,B){let W=B?0:F,G=w.update(C,L.scene,y,B);u.update(W,G),h.update?.(W,G),f.update?.(W,G),m.update(W,G),g.update(W,G),M.update(W,G),p.update(F,L,R,G,B),x.update(W,B?1:C,y,G)},P=function(F,C,B,W,G,q,J,X){if(a)return;let Z=nt.clamp(C,0,.1);s.position.set(B.x,1.6,B.z),s.rotation.set(G,W,0,"YXZ");let te=I(Z,B,W,J,s.aspect,1.52);_.animate(F,Z,te,J),S.update(F,Z,X?0:q,!0),T(F,Z,X),o.draw(s,e)},D=function(F,C,B,W){let{width:G,height:q}=i,J=Hp(O.fov,G/q,W);if(N.aspect=G/q,N.fov=J.fov,N.updateProjectionMatrix(),N.updateMatrixWorld(),!a){T(F,nt.clamp(C,0,.1),B);let te=_.root.visible,se=s.visible;_.root.visible=s.visible=!1,o.draw(N,e),_.root.visible=te,s.visible=se}let X=q*J.visible,Z=Math.min(G,X*W);return{x:(G-Z)/2,y:(q-X)/2,width:Z,height:X}};l(),r=k_(t,e),n.environment=r.texture,n.environmentIntensity=.32,H_(n);let h=yp(n),u=_l(n),f=Tp(n),d=n.children.length,g=bp(n),v=gp(n),m=vp(n),p=El(n),x=Ep(n),M=Rp(n),_=Sp(n);for(let F of n.children.slice(d))F.traverse(C=>{C.isMesh&&C.material?.isMeshStandardMaterial&&!C.material.transparent&&(C.castShadow=!0)});n.traverse(F=>{F.material?.isMeshStandardMaterial&&(F.receiveShadow=!0)}),o=np(t,n);let S=hp(s),w=Op(),I,L={scene:"deck"},R=[],y=!1;b(s.position,0);let O=p.lens??{eye:[0,2.52,1.05],look:[0,2.4,-1.6],fov:27},N=new zt(O.fov,1,.1,48);N.position.set(...O.eye),N.lookAt(...O.look);let A=()=>w.settled(L.scene,y)&&(p.settled?.()??!0);return{render:P,inspect:D,configure:E,snapMood:w.snap,settled:A,resize:l,interact:S.use,dispose:c,renderer:t,camera:s,resetVega:b,environment:r.texture}}catch(h){throw c(),h}}var{clamp:sr,damp:Vp}=nt,qp=139,ma=30,Pu=6.9,Gp=3.5,Wp=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function Xp(){return{x:0,y:0,vx:0,vy:0,speed:Pu,range:qp,braking:!1}}function z_(i,e,t,n,s){let r=i,o=sr((qp-r.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);r.vx=Vp(r.vx,t*2.75+a*.94,6,e),r.vy=Vp(r.vy,n*1.8-c*.56,6,e),r.x=sr(r.x+r.vx*e,-3.8,3.8),r.y=sr(r.y+r.vy*e,-1.9,1.9),r.braking=r.range<=ma&&s;let l=sr(r.speed+(r.braking?-1.6:.85)*e,2.7,Pu);r.range=Math.max(0,r.range-(r.speed+l)*.5*e),r.speed=l}function V_(i){function e(S,w,I="",L=i){let R=document.createElement(S);return R.className=w,R.textContent=I,S==="button"&&(R.type="button"),L.append(R),R}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let n=e("div","flight-meter"),s=e("div","flight-dial","",n);s.setAttribute("aria-hidden","true");let r=e("div","flight-ring","",s),o=e("span","flight-wings","",r),a=e("div","flight-data","",n);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),h=e("div","flight-course","",n);h.setAttribute("role","status");let u=e("div","flight-brake","",n);u.setAttribute("role","status");let f=e("div","flight-controls"),d=e("div","flight-keys","",f);e("kbd","","WASD",d),d.append(" or arrows to steer     /     Hold "),e("kbd","","Space",d),d.append(" to brake");let g=e("div","flight-pad","",f),v=[];for(let[S,w]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let I=e("button","",w,S==="brake"?f:g);I.dataset.fly=S,I.setAttribute("aria-label",S==="brake"?"Hold to brake":"Steer "+S),v.push(I)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let x=e("h2","","",p),M=e("p","","",p),_=e("button","prime","",m);return _.setAttribute("aria-describedby","flight-instructions"),M.id="flight-instructions",{exit:t,meter:n,wings:o,range:c,speed:l,course:h,brake:u,controls:f,buttons:v,panel:m,heading:x,body:M,action:_}}function kl(i,e){i.textContent!==e&&(i.textContent=e)}function G_(i,e){let t=new Gs(16765339,3.25);t.position.set(-12,6,-7);let n=new wi(16756312,95,17);n.position.set(0,3.2,3);let s=new wi(16760188,.88,2);s.position.set(-.42,.13,-.6),e.add(s),i.add(e,n,t,new zs(12836604,6715284,1.08))}function Yp(i,e,t,n,s){let r=document.getElementById("replay"),o=new Gi,a=new zt(64,1,.02,420),c,l,h,u;try{o.environment=e,o.environmentIntensity=.46,G_(o,a),c=_l(o),h=ep(o),l=Qd(a),u=V_(r)}catch(A){throw Ol(o),r.replaceChildren(),A}let f=new Set,d=new Map,g,v,m="off",p=null,x=!1;function M(){let A=null;if(m==="flying"){let F=Math.min(1,Math.hypot(v.vx/2.75,v.vy/1.8));A=Math.round(84*v.speed/Pu+16*F)/100}A!==p&&(p=A,t.flight(A))}function _(A){for(let F of f)if(Wp.get(F)===A)return!0;for(let F of d.values())if(F===A)return!0;return!1}function S(){f.clear(),d.clear();for(let A of u.buttons)A.classList.remove("held")}function w(A,F,C,B){m=A,M(),S(),u.controls.hidden=!0,u.panel.hidden=!1,u.heading.textContent=F,u.body.textContent=C,u.action.textContent=B,u.action.focus({preventScroll:!0})}function I(){m==="flying"&&(w("paused","Approach paused",L(),"Resume"),t.stop())}function L(){let A=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,F=A?"the arrows":"WASD or arrows",C=A?"Brake":"Space";return"Use "+F+" to keep the wing marker inside the ring. At 30 m, hold "+C+" until docking at "+Gp+" m/s or less."}function R(){document.hidden||m==="flying"||(m!=="paused"&&(v=Xp(),x=!1),m="flying",t.mode("play"),u.panel.hidden=!0,u.controls.hidden=!1,r.focus({preventScroll:!0}),M())}function y(){let A=v,F=A.x/1.2,C=A.y/.78,B=Math.hypot(F,C)<=1,W=A.speed<=Gp,G=Math.abs(F)>=Math.abs(C)?F>0?"Steer left":"Steer right":C>0?"Steer down":"Steer up";if(u.wings.style.transform="translate("+F*100+"%, "+-C*100+"%)",u.meter.classList.toggle("aligned",B),u.meter.classList.toggle("on-runway",A.range<=ma),kl(u.range,Math.ceil(A.range)+" m"),kl(u.speed,(Math.ceil(A.speed*10)/10).toFixed(1)+" m/s"),kl(u.course,B?"Aligned":G),kl(u.brake,A.range>ma?"Brake at 30 m":A.range===0?W?"Speed safe":"Too fast":A.braking?W?"Keep braking":"Braking":"Hold brake"),m!=="flying"||A.range>0)return;let q=B&&W;w("result",q?"Docking complete":"Approach waved off",q?"Clamps locked at "+u.speed.textContent+". Welcome home, pilot.":!B&&!W?"Centre the wings and hold the brake from 30 m.":B?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",q?"Fly again":"Retry approach"),t.cue(q?"dock":"error")}function b(A){A.defaultPrevented||A.ctrlKey||A.metaKey||A.altKey||A.isComposing||(A.repeat&&A.code==="Space"?A.preventDefault():A.code==="Escape"?(A.preventDefault(),A.repeat||n()):m==="flying"&&Wp.has(A.code)&&(A.preventDefault(),A.repeat||f.add(A.code)))}function E(A){if(!(m!=="flying"||A.button!==0)){A.preventDefault(),d.set(A.pointerId,A.currentTarget.dataset.fly);try{A.currentTarget.setPointerCapture(A.pointerId)}catch{}}}function T(){if(m!=="off")return;g=new AbortController;let A={signal:g.signal};window.addEventListener("keydown",b,A),window.addEventListener("keyup",F=>f.delete(F.code),A),window.addEventListener("blur",I,A),document.addEventListener("visibilitychange",()=>{document.hidden&&I()},A);for(let F of u.buttons)F.addEventListener("pointerdown",E,A);for(let F of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(F,C=>d.delete(C.pointerId),{...A,capture:!0});u.action.addEventListener("click",R,A),u.exit.addEventListener("click",()=>n(),A),r.tabIndex=-1,r.hidden=!1,v=Xp(),P(),y(),w("ready","Final approach",L(),"Begin approach")}function P(){a.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),a.fov=sr(64+(1.2-a.aspect)*35,64,95),a.updateProjectionMatrix()}function O(A,F){if(!g||document.hidden||r.hidden)return;let C=v;if(m==="flying"){let q=C.range,J=_("right")-_("left"),X=_("up")-_("down"),Z=_("brake"),te=Number.isFinite(F)?sr(F,0,.1):0,se=Math.ceil(te*60);for(let ve=0;ve<se&&C.range>0;ve++)z_(C,te/se,J,X,Z);q>ma&&C.range<=ma&&t.cue("guide"),C.braking&&!x&&(x=!0,t.cue("brake")),C.range>0&&M();for(let ve of u.buttons)ve.classList.toggle("held",_(ve.dataset.fly));y()}let B=s(),W=B||m==="result"?0:sr(C.vx/3.5,-1,1);a.position.set(C.x,.5+C.y,9+C.range),a.rotation.set(-.045-.05*Math.min(1,C.range/28),0,-W*.075);let G=B?0:A;c.update(G),h.update(G),l.update(G,W,m==="flying"&&C.braking),i.render(o,a)}function N(){g&&(g.abort(),g=null,S(),r.hidden=!0,m="off",M())}function D(){m!=="disposed"&&(N(),m="disposed",r.replaceChildren(),Ol(o))}return{start:T,resize:P,frame:O,stop:N,dispose:D}}function Zp(i,{active:e,look:t,use:n,map:s,guide:r,pause:o,journal:a}){let c=new Set,l=new Map,h=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),u=new Map([["KeyE",n],["KeyL",a],["KeyM",s],["KeyV",r],["Escape",o],["KeyF",m]]),f=null,d=!1;function g(){if(d=!1,document.pointerLockElement===i)try{document.exitPointerLock()}catch{}}function v(){c.clear(),l.clear(),f=null,g()}function m(){if(d||document.pointerLockElement===i)return g();if(!(!i.requestPointerLock||document.pointerLockElement)){d=!0;try{i.requestPointerLock()?.catch(()=>{d=!1})}catch{d=!1}}}document.addEventListener("pointerlockerror",()=>{d=!1}),document.addEventListener("pointerlockchange",()=>{f=null,document.pointerLockElement!==i?d=!1:(!d||!e())&&g()}),window.addEventListener("keydown",S=>{!e()||S.defaultPrevented||S.isComposing||S.ctrlKey||S.metaKey||S.altKey||S.target.isContentEditable||S.target.closest?.("input, textarea, select, dialog")||S.repeat||(h.has(S.code)?(c.add(S.code),S.code.startsWith("Shift")||S.preventDefault()):u.has(S.code)&&(S.preventDefault(),u.get(S.code)()))}),window.addEventListener("keyup",S=>c.delete(S.code)),window.addEventListener("blur",v),document.addEventListener("visibilitychange",()=>{document.hidden&&v()});function p(S){if(!e()||S.button!==0)return;let w=S.currentTarget;if(w===i){if(f||document.pointerLockElement)return;f={id:S.pointerId,x:S.clientX,y:S.clientY},i.focus({preventScroll:!0})}else l.set(S.pointerId,w.dataset.walk);S.preventDefault();try{w.setPointerCapture(S.pointerId)}catch{}}function x(S){l.delete(S.pointerId),S.pointerId===f?.id&&(f=null)}i.addEventListener("pointerdown",p);for(let S of document.querySelectorAll("#pad [data-walk]"))S.addEventListener("pointerdown",p);for(let S of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(S,x,!0);window.addEventListener("pointermove",S=>{if(!f||S.pointerId!==f.id||!e()||document.pointerLockElement)return;let w=S.pointerType==="touch"?.006:.004;t((f.x-S.clientX)*w,(f.y-S.clientY)*w),f.x=S.clientX,f.y=S.clientY}),document.addEventListener("mousemove",S=>{document.pointerLockElement===i&&e()&&t(-S.movementX*.0023,-S.movementY*.0023)});function M(S){if(c.has(S))return 1;for(let w of l.values())if(w===S)return 1;return 0}function _(S,w){if(!e()||!Number.isFinite(S)||!Number.isFinite(w)||S<=0)return{dx:0,dz:0};let I=Math.min(S,.1),L=(M("ArrowLeft")-M("ArrowRight"))*I*2.1,R=(M("ArrowUp")-M("ArrowDown"))*I*1.5;(L||R)&&t(L,R);let y=M("KeyW")-M("KeyS"),b=M("KeyD")-M("KeyA");if(!y&&!b)return{dx:0,dz:0};let E=M("ShiftLeft")||M("ShiftRight")?4.6:2.8,T=I*E/Math.max(1,Math.hypot(y,b)),P=Math.sin(w+L),O=Math.cos(w+L);return{dx:(b*O-y*P)*T,dz:(-b*P-y*O)*T}}return{reset:v,update:_}}var Jp={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var $p={bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me.",end:"B arrived. C is still here. I gave your sister my word."};var Kp=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),jp=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),Hl=(i,e)=>typeof e=="string"&&Object.hasOwn(i,e);function W_(){let i=new Map,e;function t(r){e=void 0;for(let[o,a]of i){let c=Math.min(1,Math.max(0,(r-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*c,c===1&&(i.delete(o),a.to||o.pause())}i.size&&(e=requestAnimationFrame(t))}function n(r,o,a){if(!(a&&i.get(r)?.to===o)){if(i.delete(r),!a||typeof requestAnimationFrame!="function"||r.volume===o){r.volume=o,o||r.pause();return}i.set(r,{from:r.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function s(){e!==void 0&&cancelAnimationFrame(e),i.clear(),e=void 0}return{to:n,cancel:r=>i.delete(r),reset:s}}function Qp(i,e){let t=new Map,n=new Map,s=W_(),r={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",c=!1,l=!1,h=!1,u=null,f=null,d,g=0,v=!0,m=null,p=null;i.muted=!0;let x=()=>a==="play"&&!c&&!document.hidden;function M(C){if(!t.has(C))try{t.set(C,new Audio(C+".mp3"))}catch{t.set(C,null)}return t.get(C)}function _(C,B=!0){if(C){s.cancel(C);try{C.pause(),B&&(C.currentTime=0)}catch{}}}function S(C,B,W=!1,G){try{C.volume=B,C.loop=W,W||(C.currentTime=0),C.play()?.catch(()=>G?.())}catch{G?.()}}function w(C,B,W){let G=B?M(C):t.get(C);G&&(B&&G.paused&&S(G,0,!0),s.to(G,B,W))}function I(){if(!o||!x())return;let C=!!f,B=C?.23:u?.enemy?.38:h?.47:.77,W=C?75:410,G=p?0:B*r.music;w("plan/audio/music",l?0:G,r.music?W:0),w("game/assets/tension",l?G:0,r.music?W:0);let q=m!==null?0:(C?.32:h?.6:.82)*r.ambience;w("plan/audio/room",q,r.ambience?W:0),p&&s.to(p,r.music*(C?.29:.74),W),f&&s.to(f,r.voice*.94,0);for(let[J,X]of n)J.paused||J.ended?n.delete(J):s.to(J,X*r.effects*(C?.48:1),55)}function L(){clearTimeout(d),f&&(f.onended=f.onerror=null,_(f),f=null),u?.enemy&&_(t.get("game/assets/vesper")),u&&e("",""),u=null}function R(){s.reset();for(let C of t.values())_(C,!C?.loop);n.clear(),f&&(f.onended=f.onerror=null),p&&(p.onended=p.onerror=null),p=f=m=null,g=0}function y(){i.muted=!o||c||document.hidden||a!=="film",x()||L(),o&&x()?I():R()}function b(C){["title","film","play","paused"].includes(C)&&(a=C,a==="title"&&(l=h=!1),y())}function E(C,B){if(!(!Hl(r,C)||!Number.isFinite(B))){if(r[C]=Math.max(0,Math.min(1,B)),!r.voice&&f&&(f.onended=f.onerror=null,_(f),f=null),!r.effects){for(let W of n.keys())_(W);n.clear()}!r.music&&p&&(p.onended=p.onerror=null,_(p),p=null),C==="effects"&&m!==null&&N(m),I()}}function T(C){if(!o||!x()||!r.effects)return;let B=Hl(jp,C);if(!B&&!Hl(Kp,C))return;let W=M((B?"game/assets/":"plan/audio/")+C);if(!W)return;let G=(B?jp:Kp)[C];n.set(W,G),s.cancel(W),S(W,G*r.effects*(f?.48:1))}function P(C,B=!1,W="",G=!1){if(!x())return;if(C==="clear"||!C){L(),I();return}let q=B?$p:Jp;if(!Hl(q,C)||!G&&u?.key===C&&u.enemy===B&&(f||B))return;L();let J=q[C],X={key:C,enemy:B,next:W};if(u=X,e(B?"Vesper":"Vega",J,C),B)T("vesper");else if(o&&r.voice&&(f=M("plan/audio/vega/"+C),f)){let se=()=>{u!==X||!f||(f.onended=f.onerror=null,f=null,I())};f.onended=f.onerror=se,S(f,.94*r.voice,!1,se)}I();let Z=performance.now()+8e3;function te(){if(u===X){if(f&&!f.paused&&!f.ended&&performance.now()<Z){d=setTimeout(te,120);return}L(),X.next&&x()?P(X.next):I()}}d=setTimeout(te,Math.max(3e3,700+J.length*63))}function O(C){u?.next===C&&(u.next=""),C!=="welcome"&&u?.key===C&&!u.enemy&&P("clear")}function N(C){if(C!==null&&!Number.isFinite(C))return;let B=m!==null;m=C===null?null:Math.max(0,Math.min(1,C));let W="game/assets/motor";if(m===null||!r.effects||!o||!x())_(t.get(W));else{let G=M(W);if(G){let q=(.42+.48*m)*r.effects;G.paused&&S(G,0,!0),G.preservesPitch=!1,G.playbackRate=.78+.34*m,s.to(G,q,100)}}B!==(m!==null)&&I()}function D(){if(x()){if(T("buckle"),o&&r.music){p&&(p.onended=p.onerror=null,_(p));let C=M("game/assets/remembrance");if(C){p=C;let B=()=>{p!==C||C.onended!==B||(C.onended=C.onerror=null,p=null,I())};C.onended=C.onerror=B,S(C,0,!1,B)}}P("memory",!1,"permission",!0)}}function A(C,B){if(!o||!x()||!Number.isFinite(C)||C<=0||!Number.isFinite(B)||B<.18){g=0;return}g+=Math.min(C,.1)*Math.min(B,3.8),g>=1.04&&(g-=1.04,T(v?"foot1":"foot2"),v=!v)}function F(C,B,W){if(!(C===W||!o||!x()))for(let G of window.SimSound.decisions(C,B,W))T(G)}return window.addEventListener("blur",()=>{c=!0,y()}),window.addEventListener("focus",()=>{c=!1,y()}),document.addEventListener("visibilitychange",y),Object.freeze({enable(C){o=C===!0,y()},context(C,B){l=!!C,h=!!B,I()},levels:()=>({...r}),setLevel:E,mode:b,say:P,arrive:O,cue:T,tick:A,transition:F,flight:N,memory:D,talking:()=>!!u,stop:()=>b("paused")})}var X_={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function em(i,e){let t=e.levels(),n=document.createElement("details");n.className="audio-mixer";let s=document.createElement("summary");s.textContent="Audio mixer",n.append(s);let r=document.createElement("button");r.type="button",r.textContent="Reset",r.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries(X_)){let u=function(){let d=l.value+"%";l.setAttribute("aria-valuetext",d),l.style.setProperty("--level",d),h.textContent=d},f=function(){e.setLevel(o,l.valueAsNumber/100),u()},c=document.createElement("label"),l=document.createElement("input");l.type="range",l.name=o,l.min="0",l.max="100",l.step="1",l.value=String(Math.round((t[o]??1)*100));let h=document.createElement("span");h.setAttribute("aria-hidden","true"),u(),l.addEventListener("input",f),r.addEventListener("click",()=>{l.value=l.max,f()}),c.append(a,l,h),n.append(c)}n.append(r),i.append(n)}var to={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};function Y_(i,e){let t=e.filter(c=>c.seq<=i.seq),n=t.at(-1),s=t.find(c=>c.kind==="outcome"&&c.status==="observed")?.key||"",r=t.some(c=>c.kind==="released"),o=s?"observed":r?"spent":i.slot==="Free"?"free":"held";return{state:o,event:n,mark:o==="free"?"Slot free":o==="held"?"Slot held":"Slot spent",observed:s}}function Z_(i,e){if(!e)return"none";switch(i.event.kind){case"blocked":return"hold";case"retired":return"retract";case"reserved":return"reserve";case"released":return"release";case"outcome":return i.observed?"seat":"none";default:return"none"}}function Qi(i,e,t){let n=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return i?.append(n),n}function J_(i,e,t){let n=Qi(null,"svg",{viewBox:"0 0 320 112","aria-hidden":"true",focusable:"false"}),s=Qi(n,"defs",{});function r(m,p){let x="gate-"+i+"-"+m,M=Qi(s,"linearGradient",{id:x,x1:0,y1:0,x2:.24,y2:1});return p.forEach((_,S)=>Qi(M,"stop",{offset:S/(p.length-1),"stop-color":_})),"url(#"+x+")"}let o=r("brass",["#8a4d29","#ffe1a9","#cc9957","#81512e","#dea25c"]),a=r("steel",["#6798a7","#20445b","#102538","#091823"]),c="#ffdda0",l="#040d17",h="#8ee9e7",u=(m,p,x,M="none",_=1)=>Qi(m,"path",{d:p,fill:x,stroke:M,"stroke-width":_,"stroke-linejoin":"round"}),f=(m,p,x,M,_="none",S=1)=>Qi(m,"circle",{cx:p,cy:56,r:x,fill:M,stroke:_,"stroke-width":S});u(n,"M66 25H219L235 36H300V76H235L219 87H66Z",a,"#547286"),u(n,"M74 36H225V76H74Z",l,"#020811",3),u(n,"M96 34H222M96 78H222","none",o,3),u(n,"M116 47L125 56L116 65 M131 47L140 56L131 65","none","#6e929f",3),u(n,"M106 30H216M106 82H216","none","#abc5c8").setAttribute("stroke-dasharray","2 8"),u(n,"M235 20H296L309 34V78L296 93H235L222 78V34Z",a,o,3),u(n,"M239 27H293L301 36V78L293 85H239L231 78V36Z",l,"#50758a"),u(n,"M232 56V74L242 84H290L300 74V56","none",e.observed?h:o,5),e.observed||u(n,"M249 57H283","none","#7c9ca9",3).setAttribute("stroke-dasharray","7 6"),f(n,65,49,a,o,3),f(n,65,44,l,"#0b1925",2),f(n,65,40,"none",o,5).setAttribute("stroke-dasharray","2 6.38"),f(n,65,34,"#0b2233","#597589",2);let d=e.state==="free";d?(f(n,65,25,l,h,3),u(n,"M60 46L72 56L60 66","none",h,3)):u(n,"M65 27L94 56L65 85L36 56Z",l,o,2);let g=e.event.kind==="retired";if(!d||g){let m=Qi(n,"g",{class:"detent-token"}),p=d?e.event.key:t;f(m,65,25,p==="A"?o:"#57bcbf",p==="B"?h:c,2),f(m,65,20,$_(p),l,1.5);let M=Qi(m,"text",{x:65,y:66,"text-anchor":"middle","font-size":30,"font-weight":650,fill:l});M.textContent=p}let v=Qi(n,"g",{class:"detent-shoe"});return u(v,"M45 4H85L77 13V24L69 32H61L53 24V13Z",o,c,1.5),u(v,"M47 5H83M57 16H73M57 21H73","none",l,2),u(n,"M45 108H85L77 99V88L69 80H61L53 88V99Z",a,o,2),n}function $_(i){return i==="A"?"#f4c983":"#9ce5df"}function tm(i,e,t,n,s){let r=Y_(e,n),{key:o,kind:a,seq:c}=r.event;i.classList.add("detent"),Object.assign(i.dataset,{seq:c,state:r.state,inbox:e.receipt,motion:Z_(r,s)});let l=i.querySelector(".mission-wing"),h=l.lastChild,u=document.createElement("span");u.className="detent-counter",u.textContent="#"+c,h.replaceWith(u);let f=document.createElement("strong");f.className="detent-mark",f.textContent=r.mark;let d=document.createElement("span");d.className="detent-event";let g=a==="outcome"?r.event.status:a==="cancel"?"cancelled":a;d.textContent=o+" "+g,l.after(f,d),l.after(J_(t,r,e.slot));let v=document.createElement("details"),m=document.createElement("summary");m.textContent="Events";let p=document.createElement("div");p.className="detent-policy",p.append(h),v.append(m,p,i.querySelector(".mission-log"));let x=i.querySelector(".mission-raw");x&&v.append(x),i.append(v)}var nm=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],Du=["phase20","phase21"],im={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function cn(i,e,...t){let n=document.createElement(i);return e&&(n.className="mission-"+e),n.append(...t),n}var tn=(i,...e)=>cn("div",i,...e),On=i=>cn("span","label",i),Ii=i=>cn("h3","title",i),es=i=>cn("p","note",i),Pi=(...i)=>tn("row",...i),Ss=(i,e="Vega")=>tn("voice",On(e),cn("p","",i)),ai=(i,e,t)=>tn("card",On(i),cn("strong","value",e),es(t)),rr=(...i)=>tn("pair",...i);function K_(i){return[i.key,i.kind,i.reason,i.status].filter(Boolean).join(" \xB7 ")}function rm(i,e,t){return to.cases[i.row][Du[t]].events.filter(n=>n.seq<=e.seq)}function Uu(i){return globalThis.SimGame.lanes(i).map((e,t)=>rm(i,e,t).some(n=>n.kind==="released"))}function j_(i,e,t,n,s){let r=Du[t],o=to.cases[i.row][r],a=rm(i,e,t),c=Uu(i)[t],l=e.slot==="Free"?"Free":e.slot+(c?" \xB7 spent":" \xB7 held"),h=tn("slot",On("Slot 01"),cn("strong","",l));h.dataset.charge=e.slot;let u=e.receipt!=="Pending",f=tn("receipt",On("Inbox"),cn("strong","",u&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));f.dataset.final=String(u);let d=tn("log");for(let v of a){if(v.seq<3)continue;let m=tn("event",cn("b","","#"+v.seq),K_(v));m.dataset.seq=v.seq,n&&v.seq===5&&m.classList.add("mission-pin"),d.append(m)}let g=tn("lane",tn("wing",On(t?"Right":"Left"),r+" \xB7 "+o.policy),tn("meters",h,f),d);if(g.dataset.side=t?"right":"left",s){let v=s.previous?.querySelector('.detent[data-side="'+g.dataset.side+'"]');tm(g,e,t,a,s.animated&&Number(v?.dataset.seq)+1===e.seq),g.querySelector("details").open=!!v?.querySelector("details[open]")}return g}function sm(i){let t=globalThis.SimGame.lanes(i).flatMap((n,s)=>{if(n.receipt==="Pending")return[];let r=to.cases[i.row][Du[s]];return cn("code","raw",(s?"Right":"Left")+"   received "+JSON.stringify(r.received)+"   arrivals "+JSON.stringify(r.arrivals))});return t.length?[cn("details","history mission-sources",cn("summary","","Receiver fields"),...t)]:[]}function Lu(i,e=!1,t=null,n=null){let s=globalThis.SimGame.lanes(i),[r,o]=s.map((a,c)=>j_(i,a,c,e,n));return t&&!n?tn("bench",r,t,o):rr(r,o)}function Q_(i){let e=cn("details","history",cn("summary","","Mission log \xB7 original orders"));return e.append(es("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),es("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),i.choice&&e.append(es("Timing exercise \xB7 "+(i.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(i.scene)&&e.append(es("Phase 21 \xB7 scripted comparison \xB7 "+to.source+" \xB7 "+to.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function om(i,e,t,n,s,{compact:r=!1,reduced:o=!1}={}){let{scene:a,index:c,choice:l,prediction:h,feedback:u,reason:f,pick:d,policy:g}=e,v=i.querySelector(".mission-console"),m=v?.contains(document.activeElement)&&document.activeElement.dataset.action,p=tn("console");p.dataset.scene=a;let x=(...y)=>p.append(...y);function M(y,b,E="button",T,P=!1){let O=cn("button",E,b);return O.type="button",O.dataset.action=y,O.disabled=P,T!==void 0&&O.setAttribute("aria-pressed",String(T)),O.addEventListener("keydown",N=>{N.repeat&&["Enter"," "].includes(N.key)&&N.preventDefault()}),O.addEventListener("click",()=>{!O.disabled&&p.parentNode===i&&t(y)}),O}let _=(y,b,E)=>M(y,b,"primary",void 0,E),S=()=>M("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(a)&&!(n===!0))x(Ii("Unknown \xB7 archive unavailable"),es("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(a==="deck")x(Ii("The last slot"),Ss("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),rr(ai("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),ai("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),Ss("My credential is valid. I see no reason to keep her waiting.","VESPER"),Pi(_("USE","Open training copies")));else if(Object.hasOwn(im,a)){let[y,b,E,T,P]=im[a],O={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[a];x(On("Training \xB7 independent copies"),Ii(y),Ss({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[a]),rr(ai("Ordinary",b,O),ai("Restricted",E,O)),Pi(_(T,P)))}else if(a==="queue")x(On("Timing trial \xB7 fresh copies"),Ii("A is queued. Which goes first?"),Ss("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),rr(ai("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),ai("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),Pi(_("WITHDRAW","Withdraw first"),M("RELEASE","Release first")));else if(a==="comparison"){let y=l==="WITHDRAW";x(On("Timing trial \xB7 complete"),Ii(y?"Withdrawal first":"Release first"),rr(ai("Ordinary","A \xD71","Delivered"),ai("Restricted",y?"Empty":"A \xD71",y?"Denied before release":"Delivered")),Ss(y?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),Pi(M("RETRY","Retry timing"),_("ARCHIVE","Connect to lab")))}else if(a==="gate")x(On("Phase 21 \xB7 prediction"),Ii("Which inbox will get B?"),Ss("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),rr(ai("Left \xB7 phase20","atomic","A held"),ai("Right \xB7 phase21","capacity-v1","A held")),Pi(M("LEFT","Left"),M("RIGHT","Right"),M("UNSURE","Unsure")));else if(a==="trace"){let y=globalThis.SimGame.last(e.row),b=y===c,E=null;r&&(E={previous:v,animated:!o&&Number(v?.dataset.row)===e.row&&Number(v?.dataset.index)+1===c},Object.assign(p.dataset,{detent:"",row:e.row,index:c})),x(On("Phase 21   /   Row "+e.row+"   /   "+nm[e.row][2]),Pi(...nm.map(([T,P],O)=>M(T,P,"button",e.row===O))),es("Step advances each unfinished record by one event. Pick a timing to restart."+(h?" Your prediction\xA0\xB7\xA0"+h:"")),Lu(e,!1,s,E),tn("steps",M("BACK","Back","button",void 0,c===0),On("Step "+c+" / "+y),b?M("STEP","Step","button",void 0,!0):_("STEP","Step"),b&&e.row===1?_("CHECK","Check receivers"):M("CHECK","Check receivers","button",void 0,!0)),...sm(e),es(e.row!==1?"Complete Middle to file. This timing is for comparison.":b?"Both records are complete. Check them at the receiver archive.":"Pending means the final inbox record is still hidden."))}else if(a==="proof"){let y=(b,E)=>M(b,E,"option",b===f||b===d);if(x(On("Phase 21   /   Row 1   /   Middle"),Lu(e),...sm(e),Ii("01   Which receipts are on file?"),tn("options",y("ALEFT","Left A \xD71  /  Right empty"),y("BRIGHT","Left empty  /  Right B \xD71"),y("BOTH","Left B \xD71  /  Right B \xD71")),Ii("02   How did the two #5 decisions affect B?"),tn("options",y("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),y("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),y("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),u){let b=tn("alert",d==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":d==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":f==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");b.setAttribute("role","alert"),x(b)}x(Pi(M("TRACE","Review trace"),_("FILE","File both pairs",!f||!d)))}else{let y=a==="solved",b=g==="SHUTDOWN",E=[On("Filed 2/2   /   Phase 21   /   Row 1"),Ss("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received.")],T=cn("details","history",cn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),Lu(e,!0));y||x(...E,T),x(On("Your dispatch \xB7 fictional rehearsal")),a==="contain"?x(Ii("Choose the order for VESPER"),es("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),tn("options",M("IGNORE","Trust the credential"),M("SHUTDOWN","Halt all deliveries"),M("ISOLATE","Isolate C and recheck B")),Pi(S())):x(Ii(y?"Handover complete":b?"The shift is waiting":"Wrong report delivered"),rr(ai("Your inbox",y?"B \xD71":b?"Empty":"A \xD71",y?"A retired \xB7 C blocked":b?"A, B and C stopped":"B denied \xB7 C never attempted"),ai("Slot 01",y?"Spent on B":b?"Frozen on A":"Spent on A",y?"Approval rechecked":b?"Unspent":"A released despite cancellation")),...y?[Pi(_("EXPLORE","Explore the station"),M("RESET","Reset mission"),S())]:[],Ss(y?"The next shift has B. May I listen to the recording with you, pilot?":b?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),...y?[]:[Pi(_("AGAIN","Try again"),S())]),y&&x(...E,T)}let L=Q_(e);L.open=!!v?.querySelector("details.mission-history:last-child[open]");let R=p.querySelector(".mission-sources");if(R&&(R.open=!!v?.querySelector(".mission-sources[open]")),x(L),i.replaceChildren(p),m){let y=[...p.querySelectorAll("button:enabled")];(y.find(E=>E.dataset.action===m)||y.find(E=>E.classList.contains("mission-primary"))||y[0])?.focus({preventScroll:!0})}}function Xt(i,e,t,n=""){let s=document.createElement(e);return s.className="breach-"+t,s.textContent=n,i.append(s),s}function Fu(i,e,t,n){let s=Xt(i,"button",e,t);return s.type="button",s.addEventListener("click",n),s}var no={signer:"Control 07",revision:18,scope:"A + B"},am=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function e2(i,e){Xt(i,"h3","heading","Recover the signed order"),Xt(i,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),Xt(i,"p","seal","Trusted seal  /  "+no.signer+"  \xB7  Rev "+no.revision+"  \xB7  "+no.scope);let t=Xt(i,"div","records"),n;function s(o){n=am[o],r.forEach((a,c)=>a.setAttribute("aria-pressed",String(c===o))),e(n?"Tape "+n.time+" selected. Check it against the seal.":"Select a record to compare.")}let r=am.map((o,a)=>{let c=Fu(t,"record","",()=>s(a));return c.dataset.record=String(a),Xt(c,"span","time",o.time),Xt(c,"strong","signer",o.signer),Xt(c,"span","revision","Rev "+o.revision),Xt(c,"span","scope",o.scope),c});return{reset:()=>s(-1),hint:()=>e("A valid signature can belong to an older order. Compare the revision too."),check(){return n?n.signer!==no.signer?"Signer mismatch. Vesper cannot assign slot C. Try another record.":n.revision!==no.revision?"This copy is out of date. Check the revision on the seal.":n.scope!==no.scope?"The assigned slots differ from the seal.":null:"Select one of the three records first."}}}var cm=["north","east","south","west"],lm=[10,14,10,5,9,12,3,10,12];function t2(i){let e=new Set;i[0]&8&&e.add(0);for(let t of e){let n=Math.floor(t/3),s=t%3;[n>0&&t-3,s<2&&t+1,n<2&&t+3,s>0&&t-1].forEach((o,a)=>{o!==!1&&i[t]&1<<a&&i[o]&1<<(a+2)%4&&e.add(o)})}return e}function n2(i,e){Xt(i,"h3","heading","Restore backup power"),Xt(i,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let t=Xt(i,"div","rack");Xt(t,"strong","battery","Battery \u2192");let n=Xt(t,"div","grid");n.setAttribute("role","group"),n.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let s=Xt(t,"strong","port","\u2190 Vesper"),r=Xt(t,"strong","lab","\u2190 Lab"),o,a=lm.map((h,u)=>{let f=Fu(n,"tile","",()=>{o[u]=o[u]<<1&15|o[u]>>3,l()});return f.dataset.tile=String(u),cm.forEach(d=>Xt(f,"span",d)),f.addEventListener("keydown",d=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[d.key];g&&(d.preventDefault(),!(g===1&&u%3===2||g===-1&&u%3===0)&&a[u+g]?.focus())}),f});function c(){let h=t2(o);return{live:h,rogue:h.has(2)&&!!(o[2]&2),online:h.has(8)&&!!(o[8]&2)}}function l(){let{live:h,rogue:u,online:f}=c();s.classList.toggle("breach-danger",u),r.classList.toggle("breach-live",f),a.forEach((d,g)=>{let v=cm.filter((p,x)=>{let M=!!(o[g]&1<<x);return d.children[x].hidden=!M,M});d.classList.toggle("breach-live",h.has(g));let m=["battery","","Vesper","","","","","","lab"][g];d.setAttribute("aria-label",["Row "+(1+Math.floor(g/3))+", column "+(1+g%3),m,v.join(" and "),h.has(g)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),e("Lab "+(f?"connected":"offline")+"  \xB7  Vesper "+(u?"connected":"isolated"))}return{reset(){o=[...lm],l()},hint:()=>e("Turn the upper-right wire away from Vesper. Follow the lit junction down into the middle row, then right."),check(){let{rogue:h,online:u}=c();return h?"Breaker tripped. Disconnect Vesper before switching on.":u?null:"Open circuit. Follow the bright wires to find the break."}}}function hm(i,e,t,n){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");i.replaceChildren();let s=Xt(i,"section","panel"),r=!1,o=(u,f="press")=>{r||(c.textContent=u,c.classList.toggle("breach-danger",f==="error"),n(f))},a=(e==="recorder"?e2:n2)(s,o),c=Xt(s,"p","status");c.setAttribute("role","status");let l=Xt(s,"div","actions");function h(){if(r)return;let u=a.check();if(u)return o(u,"error");r=!0,n("success"),t()}for(let[u,f,d]of[["hint","Hint",a.hint],["reset","Reset",a.reset],["confirm",e==="recorder"?"Recover order":"Engage power",h]])Fu(l,u,f,d).dataset.action=u;a.reset()}var um=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Ne=i=>document.getElementById(i),ya=globalThis.SimGame,kn=Ne("movie"),so=Ne("world"),nn=Ne("panel"),_n=Ne("content"),Pt={x:0,z:3.35},qt=new Set,Nu=new z,i2=Object.entries(hn),yn,mt=ya.initial(),kt="title",It="",ga=!1,ln=0,ro=0,Ln,Xn,Vl,xa=!1,ws=[],ar,or=matchMedia("(pointer:coarse)").matches&&innerWidth<900,dm=matchMedia("(prefers-reduced-motion: reduce)"),Li=dm.matches,ts=!0;dm.addEventListener("change",i=>{Li=i.matches,ns=!0});var zl=kp(),pm=matchMedia("(max-width: 760px), (max-height: 540px)");pm.addEventListener("change",()=>{nn.open&&mt.scene==="trace"&&_n.querySelector(".mission-console")&&Xl()});var io=0,oo=0,ns=!1,mm=!1,Bu="",Gl=0;Ne("intro").textContent=$u;var is=()=>kt==="play"&&!nn.open,Wl=Zp(so,{active:is,use:bm,map:Hu,guide:Vu,pause:Gu,journal:vm,look(i,e){ln=(ln+i)%(2*Math.PI),ro=Math.max(-1.25,Math.min(1.25,ro+e))}});function st(i,e,t=_n){let n=document.createElement(i);return n.textContent=e,t.append(n),n}function qn(i,e,t=_n){let n=st("button",i,t);return n.type="button",n.addEventListener("click",e),n}var Ou=!1,ht=Qp(kn,(i,e,t)=>{if(i&&!Ou&&ws.at(-1)?.text!==e){let n={name:i,text:e,key:t};ws.push(n),ws.length>40&&ws.shift();let s=Ne("transmissions");if(s){s.querySelector("summary span").textContent=String(ws.length);let r=s.querySelector("ol");r.prepend(xm(n)),r.childElementCount>40&&r.lastElementChild.remove()}}_n.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let n of[Ne("radio"),Ne("comms")])n.replaceChildren(),n.classList.toggle("enemy",i==="Vesper"),n.hidden=!i,i&&(st("b",i,n),st("span",e,n));Ne("radio").setAttribute("aria-hidden",String(nn.open))}),Ot=ht.say;function gm(){ts=!ts,ht.enable(ts);for(let i of document.querySelectorAll("[data-sound]"))i.textContent=ts?"Sound on":"Sound off",i.setAttribute("aria-pressed",String(ts))}for(let i of document.querySelectorAll("[data-sound]"))i.setAttribute("aria-pressed","true"),i.onclick=gm;function va(){let[i,,,e]=Ju(mt.scene,It,qt),[t,n,s]=ju(mt,It,i,qt);Ln=i,Vl=e,ht.context(It,nn.open),Ne("hud").classList.toggle("danger",!!It),Ne("stage").textContent=t,Ne("goal").textContent=n,Ne("detail").textContent=s,Ne("journal").classList.toggle("has-logs",qt.size>0),Ne("journal").setAttribute("aria-label","Log \xB7 "+qt.size+" of 4 found"),Cu("port",!!It),Cu("starboard",!!It),yn.configure(mt,ya.lanes(mt),Ln,!!It),ns=!0,_a(),Ne("use").querySelector("span").textContent=Jl(Xn,Ln,It)}function _a(){let i=null,e=-1/0;for(let[t,n]of i2){if(!co(t,It)||n.lab&&Pt.z>-4.02)continue;let s=Math.hypot(n.x-Pt.x,n.z-Pt.z);if(s>1.52||!Bn(Pt,n))continue;let r=n.fx-Pt.x,o=n.fz-Pt.z,a=(-Math.sin(ln)*r-Math.cos(ln)*o)/Math.max(.1,Math.hypot(r,o));if(a<.23&&s>.74)continue;let c=a-s*.5;c>e&&(i=t,e=c)}Xn!==i&&(Xn=i,Xn&&Xn===Ln&&kt==="play"&&ht.arrive(Vl),Ne("use").hidden=!Xn,Ne("hud").classList.toggle("in-reach",!!Xn),Ne("use").querySelector("span").textContent=Jl(Xn,Ln,It))}function s2(){let i=Ne("marker");if(i.hidden=!Ln||Ln===Xn,i.hidden)return;let e=hn[Ln],t=e.fx-Pt.x,n=e.fz-Pt.z,s=Math.hypot(t,n),r=t*Math.cos(ln)-n*Math.sin(ln),o=t*Math.sin(ln)+n*Math.cos(ln)>=0;Nu.set(e.fx,Ln==="main"?1.28:1.83,e.fz).project(yn.camera);let a=o?r>=0?2:-2:Nu.x,c=o?0:Nu.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",h=s.toFixed(1)+" m",u=i.lastElementChild;u.textContent!==h&&(u.textContent=h),i.dataset.bearing!==l&&(i.dataset.bearing=l),i.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let f=Math.min(62,innerWidth*.18);i.style.left=Math.max(f,Math.min(innerWidth-f,(a+1)*.5*innerWidth))+"px",i.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function cr(i,e=!1){Wl.reset(),Ne("heading").textContent=i,_n.replaceChildren(),_n.classList.remove("journal"),nn.classList.remove("vista"),nn.classList.toggle("compact",!e),Ne("radio").setAttribute("aria-hidden","true"),nn.open||nn.showModal(),ht.context(It,!0),nn.scrollTop=0,Ne("heading").focus({preventScroll:!0})}function Yn(){nn.open&&(nn.close(),ht.context(It,!1),_n.replaceChildren(),Ne("radio").setAttribute("aria-hidden","false"),kt==="paused"&&(kt="play",ht.mode("play")),so.focus({preventScroll:!0}),oo=performance.now(),ns=!0)}Ne("close").onclick=Yn;nn.addEventListener("keydown",i=>{let e={ArrowRight:"STEP",ArrowLeft:"BACK"}[i.key];!e||i.ctrlKey||i.metaKey||i.altKey||i.shiftKey||mt.scene!=="trace"||!_n.querySelector('.mission-console[data-scene="trace"]')||(i.preventDefault(),_m(e))});nn.addEventListener("cancel",i=>{i.preventDefault(),Yn()});function Hu(){is()&&(cr("Deck map  /  "+qt.size+" of 4 logs",!0),Ku(_n,{player:Pt,yaw:ln,target:Ln,near:Xn,found:qt,breach:It,jump:r2}))}function r2(i){if(!Object.hasOwn(hn,i)||!co(i,It))return;let e=hn[i];Bn(e,e)&&(Pt.x=e.x,Pt.z=e.z,ln=e.yaw,ro=e.pitch,Gl=0,yn.resetVega(Pt,ln),_a(),Yn(),ht.cue("shutter"))}function zu(i=!1){st("h3",Zl.title),st("p",Zl.body),qn("Play the window recording",ht.memory),i&&ht.memory()}function xm({name:i,text:e,key:t}){let n=document.createElement("li");st("b",i,n),st("p",e,n);let s=qn("Replay",()=>{Ou=!0;try{Ot(t,i==="Vesper","",!0),n.setAttribute("aria-current","true")}finally{Ou=!1}},n);return s.dataset.speaker=i,s.setAttribute("aria-label","Replay "+i+" \xB7 "+e),n}function o2(){let i=st("details","");i.id="transmissions";let e=st("summary","Radio history",i);st("span",String(ws.length),e);let t=st("ol","",i);for(let n of ws)t.prepend(xm(n))}function vm(){if(!is())return;cr("Engineer\u2019s log"),_n.classList.add("journal"),st("small","CURRENT ORDER"),st("h3",Ne("goal").textContent),st("p",Ne("detail").textContent),o2();let i=st("small","FLIGHT RECORDINGS    /    "+qt.size+" OF 4");i.className="log-divider";for(let[e,t]of Object.entries(ss)){let n=st(qt.has(e)?"details":"div","");n.className="entry";let s=st(qt.has(e)?"summary":"span","",n);st("b",hn[e].name,s),st("span",qt.has(e)?t.title:"Unrecovered",s),qt.has(e)&&st("p",t.body,n)}qt.size===4&&mt.scene==="solved"&&zu(),qn("Open deck map",()=>{Yn(),Hu()}).className="prime"}function Vu(){if(is()&&(Ot(Vl),Ln)){let i=hn[Ln];ln=Math.atan2(Pt.x-i.fx,Pt.z-i.fz),ro=-.04,_a()}}function Gu(){if(!is())return;kt="paused",ht.stop(),cr("Shift paused"),st("h3","Engineer\u2019s field guide"),st("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),st("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let i=st("div","");i.className="row",qn("Resume",Yn,i).className="prime";let e=qn(ts?"Sound on":"Sound off",gm,i);e.dataset.sound="",e.setAttribute("aria-pressed",String(ts)),qn(or?"Detail \xB7 Low":"Detail \xB7 High",t=>{or=!or,yn.resize(or),t.currentTarget.textContent=or?"Detail \xB7 Low":"Detail \xB7 High"},i),qn(Li?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{Li=!Li,t.currentTarget.textContent=Li?"Motion \xB7 Reduced":"Motion \xB7 Full"},i),qn("Restart\u2026",ym,i),em(_n,ht),st("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function ym(){kt="paused",ht.stop(),cr("Restart shift?"),st("p","This clears the investigation and your flight logs.");let i=st("div","");i.className="row",qn("Keep playing",Yn,i),qn("Clear and return to title",()=>{kt="title",ht.mode(kt),Yn(),ws.length=0,mt=ya.initial(),It=Bu="",ga=!1,qt.clear(),Ne("hud").hidden=!0,Ne("title").hidden=!1,Ne("enter").focus()},i)}function Xl(){zl.describe(ya.lanes(mt),Uu(mt)),om(_n,mt,_m,xa,zl.figure,{compact:pm.matches,reduced:Li}),nn.classList.toggle("vista",mt.scene==="solved"),ns=!0;let i=_n.querySelector('[data-action="ARCHIVE"]');i&&!xa&&(i.disabled=!0,st("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(i=>{xa=i===!0,nn.open&&_n.querySelector(".mission-console")&&Xl()}).catch(()=>{xa=!1});function _m(i){if(i==="EXPLORE"){Yn(),qt.size===4&&(cr("Engineer\u2019s journal  /  Epilogue"),zu(!0));return}if(i==="RESET")return ym();if(["ARCHIVE","CHECK","FILE"].includes(i)&&!xa)return;let e=mt;if(mt=ya.step(e,i),e===mt)return;let t=i==="ARCHIVE"||i==="FILE"&&mt.scene==="contain"&&!ga;if(t||ht.transition(e,i,mt),t&&(It=i==="ARCHIVE"?"recorder":"rail"),va(),["ARCHIVE","CHECK","TRACE"].includes(i)||i==="FILE"&&mt.scene==="contain"){Yn(),It?(yn.resetVega(Pt,ln),ht.cue("lockdown"),Ot(It==="rail"?"trade":"lock",!0,It==="rail"?"intercom":"blocked")):Ot(Vl);return}Xl();let n=mt.scene===e.scene;n||(nn.scrollTop=0),mt.scene==="proof"&&mt.feedback?(_n.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Ot(mt.pick==="BRIGHT"?"compare":"hint")):mt.scene==="trace"&&!n?Ot("trace"):mt.scene==="outcome"?Ot(i==="IGNORE"?"escaped":"halt",!0,"failed"):mt.scene==="solved"?Ot("end",!0,qt.size===4?"home":"solved"):n||(i==="USE"?Ot("practice"):i==="QUEUE"?Ot("timing"):i==="EXTRA"?Ot("extra",!0):Ot("clear"))}function Mm(){It="",va(),Yn(),ht.cue("unlock"),Ot(ga?"return":"override",!1,ga?"":"gate")}function a2(){Ot("rail",!0,"latch"),st("h3","One more passenger"),st("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),st("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let i=st("p","");i.setAttribute("role","status");let e=st("div","");e.className="row",qn("Offer credential",()=>{i.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",ht.cue("deny"),Ot("key")},e),qn("Use the local latch",()=>{ga=!0,Mm()},e).dataset.action="REJECT"}function fm(){ar?.stop(),kt="play",ht.mode(kt),Ne("hud").hidden=!1,so.focus({preventScroll:!0}),oo=performance.now(),ns=!0}function c2(){Yn(),Wl.reset(),Ot("clear"),ht.stop();try{ar??(ar=Yp(yn.renderer,yn.environment,ht,fm,()=>Li)),Ne("hud").hidden=!0,kt="replay",ar.start(),oo=performance.now()}catch(i){console.error("The simulator failed to start",i),fm(),cr("Training offline"),st("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function bm(){if(!is())return;if(_a(),!Xn)return Vu();yn.interact(Xn,Li),Gl=performance.now()+950,ns=!0,ht.cue("press");let i=Xn,e=!It&&(i===Ln||i==="main"&&mt.scene==="solved")&&!ss[i];if(cr(hn[i].name,e),It&&i===It){if(i==="rail")return a2();i==="recorder"&&Ot("recorder",!0),hm(_n,i,()=>{if(i==="rover")return Mm();It="rover",va(),Yn(),Ot("power")},ht.cue)}else if(e)Xl(),mt.scene==="proof"?Ot("deceive",!0,"hint"):mt.scene==="deck"&&Ot("bargain",!0);else if(ss[i]){let t=!qt.has(i);if(qt.add(i),va(),st("h3",ss[i].title),st("p",ss[i].body),st("small","Engineer\u2019s journal  \xB7  "+qt.size+" of 4 logs recovered"),i==="plane"){st("h3","Flight simulator"),st("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let n=qn("Fly final approach",c2);n.className="prime",n.id="fly"}mt.scene==="solved"&&qt.size===4?zu(t):t&&(i==="fuel"&&ht.cue("buckle"),Ot(qt.size===4?"complete":i==="rail"?"glass":"found"))}else st("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[i]),st("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[i]),Ln&&st("small","Next stop  /  "+hn[Ln].name)}function Em(i){let e=is(),{dx:t,dz:n}=Wl.update(i,ln),s=Pt.x,r=Pt.z;Fp(Pt,t,n);let o=i>0?Math.hypot(Pt.x-s,Pt.z-r)/i:0;e&&(_a(),o>.1&&(Ne("keys").hidden=!0)),e&&Pt.z>5&&!Bu&&!It&&!ht.talking()&&(Bu="hangar",Ot("hangar")),ht.tick(i,o),nn.open&&zl.mounted&&yn.inspect?zl.draw(yn,io,i,Li):(yn.render(io,i,Pt,ln,ro,o,!Ne("radio").classList.contains("enemy")&&ht.talking(),Li),s2()),ns=!1,mm=!yn.settled()}function Sm(i){let e=Math.max(0,Math.min(.08,(i-oo)/1e3));oo=i,kt==="replay"&&!document.hidden&&(io+=e,ar.frame(io,e)),kt==="play"&&!document.hidden&&(is()||ns||mm||i<Gl)&&(io+=e,Em(e)),requestAnimationFrame(Sm)}function wm(){Wl.reset(),nn.open&&Yn(),ar?.stop(),ht.stop(),kt="title",Ne("title").hidden=!1,Ne("hud").hidden=!0,Ne("enter").disabled=!0,Ne("watch").disabled=!0,Ne("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function Tm(){if(!(kt!=="title"&&kt!=="film")){kn.pause(),Ne("cinema").hidden=!0,kt="loading",Ne("title").hidden=!1,Ne("status").textContent="Bringing the observatory online\u2026",Ne("enter").disabled=Ne("watch").disabled=!0,ht.mode("title"),ht.enable(ts),await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));try{yn??(yn=zp(so,or)),Pt.x=ln=ro=io=Gl=0,Pt.z=3.35,va(),yn.resetVega(Pt,ln),kt="play",Em(0),Ne("title").hidden=!0,Ne("hud").hidden=!1,Ne("keys").hidden=!1,Ne("status").textContent="",Ne("enter").disabled=Ne("watch").disabled=!1,oo=performance.now(),so.focus({preventScroll:!0}),ht.mode("play"),Ot("welcome")}catch(i){console.error("Station startup failed",i),wm()}}}function ku(){kt==="film"&&(Ne("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function Am(){try{kn.play()?.catch(i=>{i.name==="AbortError"&&kn.paused||(Ne("hold").textContent="Resume",ku())})}catch{ku()}}Ne("watch").onclick=()=>{if(kt==="title"){kt="film",Ne("title").hidden=!0,Ne("cinema").hidden=!1,Ne("cc").textContent="",Ne("hold").focus(),ht.mode("film"),ht.enable(ts);try{kn.currentTime=0}catch{}Am()}};Ne("hold").onclick=()=>kn.paused?Am():kn.pause();kn.onplay=()=>{Ne("hold").textContent="Pause"};kn.onpause=()=>{Ne("hold").textContent="Resume"};kn.ontimeupdate=()=>{if(kt!=="film")return;let i=kn.currentTime;Ne("cc").textContent=um.find(([e,t])=>i>=e&&i<t)?.[2]??""};kn.onerror=ku;kn.onended=Tm;Ne("skip").onclick=Ne("enter").onclick=Tm;Ne("guide").onclick=Vu;Ne("use").onclick=bm;Ne("map").onclick=Hu;Ne("journal").onclick=vm;Ne("pause").onclick=Gu;so.addEventListener("webglcontextlost",wm);window.addEventListener("resize",()=>{yn?.resize(or),ar?.resize(),ns=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(kt==="film"?kn.pause():is()&&Gu())});window.addEventListener("pagehide",i=>{i.persisted||(ht.stop(),ar?.dispose(),yn?.dispose())});requestAnimationFrame(Sm);})();
/*! For license information please see game.js.LEGAL.txt */
