(()=>{var Li=(i,e,t,n=0,s=-.17,r=1)=>({name:i,x:e,z:t,yaw:n,pitch:s,lab:t<-3.7,fx:e-Math.sin(n),fz:t-Math.cos(n)*r}),an={gate:Li("Gate overlook",-4,-4.22),rail:Li("Window rail",0,-6.1,0,.06),archive:Li("Receiver archive",4,-4.22),recorder:Li("Flight recorder",-5.75,-1,Math.PI/2),main:Li("Main console",0,1.45,0,-.09,1.5),orrery:Li("Orrery",5.75,-1,-Math.PI/2),fuel:Li("Fuel pumps",-6,5,Math.PI),plane:Li("Aircraft",0,5.4,Math.PI,.08),rover:Li("Service rover",4.6,4.85,Math.PI)};function Vu(i,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","glass"];switch(i){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let n=["rail","orrery","plane","fuel"].find(s=>!t.has(s));return[n||null,"Shift complete",n?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",n==="rail"?"glass":n?"hangar":"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function oo(i,e){return!e||an[i].lab===(e==="rail")}var Gu="You\u2019re the engineer on call. A rogue courier has taken the last dispatch slot. Find Vega and get the next shift\u2019s report home.",ts={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a little bell. I offered to fix it once."},fuel:{title:"Open mic",body:"I pulled the old pump recordings for my sister. On the day Mum died, the pumps were quiet for eleven minutes. You can hear a little bell moving across the deck, stopping every few steps."},orrery:{title:"First orbit",body:"There\u2019s a groove around the model where Vega dragged one foot while I was teaching her to walk. I got called away halfway through her first lap. When I came back she\u2019d done six."},rail:{title:"The owner\u2019s request",body:"My sister wants eleven minutes of pump audio sent home for Mum\u2019s memorial. She filed it as C. Vesper said yes before I could tell her who clears a flight."}},Es={title:"At her own pace",body:"With B safely home, we play C here by the window. Between each little chime I can hear a foot scrape, then lift clean off the deck. \u201CShe said if I ever lost sight of her, I could follow the bell,\u201D Vega says. \u201CMay I record that for your sister?\u201D"};var xm=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],vm=`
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
  </svg>`;function Ss(i,e,t){let n=document.createElementNS(i.namespaceURI,e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return i.append(n),n}function ym(i,e,t,n,s){return e?"Sealed":i===t?i===n?"Objective \xB7 Here":"Objective":i===n?"You are here":s.has(i)?i==="plane"?"Fly \xB7 Log read":"Log read":i==="plane"?"Fly + log":ts[i]?"Flight log":an[i].lab?"Lab":i==="rover"?"Hangar":"Gallery"}function Wu(i,{player:e,yaw:t,target:n,near:s,found:r,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=vm;let h=l.querySelector("svg");o&&Ss(h,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let u=document.createElement("div");u.className="chart-index",xm.forEach(([x,m,p],v)=>{let{name:b,fx:_,fz:S}=an[x],w=document.createElement("button");w.type="button",w.dataset.jump=x,w.disabled=!oo(x,o);let R=w.disabled?"sealed":x===n?"target":x===s?"here":"";w.className=(m<0?"port ":"starboard ")+R,w.style.top=(p+9)/24*100+"%";let L=document.createElement("span");L.textContent=String(v+1).padStart(2,"0"),L.setAttribute("aria-hidden","true");let T=document.createElement("small");T.textContent=ym(x,w.disabled,n,s,r),w.append(L,b,T),w.addEventListener("click",()=>a(x)),u.append(w);let y=Ss(h,"g",{class:"chart-pin "+R}),M=m*Math.max(2,8.85-Math.abs(p-S));Ss(y,"path",{class:"chart-leader",d:`M${_} ${S}H${M}L${m*8.85} ${p}H${m*10.4}`}),Ss(y,"circle",{cx:_,cy:S,r:.65}),Ss(y,"text",{x:_,y:S+.24,"text-anchor":"middle"}).textContent=v+1,w.disabled||(Ss(y,"circle",{cx:_,cy:S,r:1.18,fill:"transparent",stroke:"none"}),y.addEventListener("click",()=>w.click()),w.onfocus=w.onpointerenter=()=>y.classList.add("lit"),w.onblur=w.onpointerleave=()=>y.classList.remove("lit"))}),Ss(h,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let d=document.createElement("div");d.className="chart-key";let f=document.createElement("span");f.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),d.append(f,g),c.append(l,u,d),i.replaceChildren(c)}function Xu(i,e,t,n){let s=(r,o,a)=>[r+"   /   "+an[t].name,o,a];if(e==="recorder")return s("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return s("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return s("06","Open the return crossing","Answer Vesper at the window intercom.");switch(i.scene){case"gate":return s("04","Predict the delivery","Which gate will make room for report B?");case"trace":return s("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return s("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return s("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?s("Log "+(n.size+1).toString().padStart(2,"0"),"Read the flight logs",n.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return s("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return s("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return s("01","Check the timing","Try cancelling A before and after release.")}}function Xl(i,e,t){return i?i==="main"&&i===e?"Use console":i==="rail"&&t==="rail"?"Answer intercom":i==="rover"&&t===i?"Wire the rover":i==="recorder"&&t===i?"Check recorder":an[i].name:""}var _f=0,Ch=1,Mf=2;var Go=1,bf=2,Ai=3,zi=0,tn=1,en=2,Wi=0,Is=1,Wo=2,Ih=3,Ph=4,Ef=5,hs=100,Sf=101,wf=102,Tf=103,Af=104,Rf=200,Cf=201,If=202,Pf=203,Wa=204,Xa=205,Lf=206,Df=207,Uf=208,Ff=209,Nf=210,Bf=211,Of=212,zf=213,kf=214,vc=0,yc=1,_c=2,Ps=3,Mc=4,bc=5,Ec=6,Sc=7,wc=0,Hf=1,Vf=2,Xi=0,Gf=1,Wf=2,Xf=3,qf=4,Yf=5,Tc=6,Zf=7;var Lh=300,Hs=301,Vs=302,Ac=303,Rc=304,Xo=306,It=1e3,ls=1001,qa=1002,Pn=1003,Jf=1004;var qo=1005;var _t=1006,Cc=1007;var Pt=1008;var di=1009,Dh=1010,Uh=1011,Ur=1012,Ic=1013,ds=1014,pi=1015,Ri=1016,Pc=1017,Lc=1018,Fr=1020,Fh=35902,Nh=35899,Bh=1021,Oh=1022,$n=1023,Er=1026,Nr=1027,Dc=1028,Uc=1029,zh=1030,Fc=1031;var Nc=1033,Yo=33776,Zo=33777,Jo=33778,$o=33779,Bc=35840,Oc=35841,zc=35842,kc=35843,Hc=36196,Vc=37492,Gc=37496,Wc=37808,Xc=37809,qc=37810,Yc=37811,Zc=37812,Jc=37813,$c=37814,Kc=37815,jc=37816,Qc=37817,el=37818,tl=37819,nl=37820,il=37821,sl=36492,rl=36494,ol=36495,al=36283,cl=36284,ll=36285,hl=36286;var _o=2300,Ya=2301,Ga=2302,vh=2400,yh=2401,_h=2402;var $f=3200,Kf=3201;var ul=0,jf=1,qi="",yt="srgb",Ls="srgb-linear",Mo="linear",dt="srgb";var Cs=7680;var Mh=519,Qf=512,ed=513,td=514,kh=515,nd=516,id=517,sd=518,rd=519,bh=35044,Ko=35048;var Hh="300 es",ui=2e3,bo=2001;var ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=1234567,go=Math.PI/180,Sr=180/Math.PI;function Gs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function Vh(i,e){return(i%e+e)%e}function _m(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Mm(i,e,t){return i!==e?(t-i)/(e-i):0}function xo(i,e,t){return(1-t)*i+t*e}function bm(i,e,t,n){return xo(i,e,1-Math.exp(-t*n))}function Em(i,e=1){return e-Math.abs(Vh(i,e*2)-e)}function Sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function wm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Tm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Am(i,e){return i+Math.random()*(e-i)}function Rm(i){return i*(.5-Math.random())}function Cm(i){i!==void 0&&(qu=i);let e=qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Im(i){return i*go}function Pm(i){return i*Sr}function Lm(i){return(i&i-1)===0&&i!==0}function Dm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Um(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var it={DEG2RAD:go,RAD2DEG:Sr,generateUUID:Gs,clamp:ot,euclideanModulo:Vh,mapLinear:_m,inverseLerp:Mm,lerp:xo,damp:bm,pingpong:Em,smoothstep:Sm,smootherstep:wm,randInt:Tm,randFloat:Am,randFloatSpread:Rm,seededRandom:Cm,degToRad:Im,radToDeg:Pm,isPowerOfTwo:Lm,ceilPowerOfTwo:Dm,floorPowerOfTwo:Um,setQuaternionFromProperEuler:Fm,normalize:vn,denormalize:Mr},de=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*x,v=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let S=Math.sqrt(b),w=Math.atan2(S,p*v);m=Math.sin(m*w)/S,a=Math.sin(a*w)/S}let _=a*v;if(c=c*m+d*_,l=l*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ql.copy(this).projectOnVector(e),this.sub(ql)}reflect(e){return this.sub(ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ql=new H,Yu=new Ht,nt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],b=s[4],_=s[7],S=s[2],w=s[5],R=s[8];return r[0]=o*x+a*v+c*S,r[3]=o*m+a*b+c*w,r[6]=o*p+a*_+c*R,r[1]=l*x+h*v+u*S,r[4]=l*m+h*b+u*w,r[7]=l*p+h*_+u*R,r[2]=d*x+f*v+g*S,r[5]=d*m+f*b+g*w,r[8]=d*p+f*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yl.makeScale(e,t)),this}rotate(e){return this.premultiply(Yl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yl=new nt;function Gh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function od(){let i=Eo("canvas");return i.style.display="block",i}var Zu={};function wr(i){i in Zu||(Zu[i]=!0,console.warn(i))}function ad(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ju=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){let i={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ls]:{primaries:e,whitePoint:n,transfer:Mo,toXYZ:Ju,fromXYZ:$u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Ju,fromXYZ:$u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}var ht=Nm();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cr,Za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cr===void 0&&(cr=Eo("canvas")),cr.width=e.width,cr.height=e.height;let s=cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Eo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bm=0,Tr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zl(s[o].image)):r.push(Zl(s[o]))}else r=Zl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Om=0,Jl=new H,yn=class i extends ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ls,s=ls,r=_t,o=Pt,a=$n,c=di,l=i.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Gs(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case It:e.x=e.x-Math.floor(e.x);break;case ls:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case It:e.y=e.y-Math.floor(e.y);break;case ls:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Lh;yn.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,_=(f+1)/2,S=(p+1)/2,w=(h+d)/4,R=(u+x)/4,L=(g+m)/4;return b>_&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=R/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=L/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=R/r,s=L/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new yn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},So=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ao),ba.subVectors(this.max,ao),lr.subVectors(e.a,ao),hr.subVectors(e.b,ao),ur.subVectors(e.c,ao),ns.subVectors(hr,lr),is.subVectors(ur,hr),ws.subVectors(lr,ur);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-ws.z,ws.y,ns.z,0,-ns.x,is.z,0,-is.x,ws.z,0,-ws.x,-ns.y,ns.x,0,-is.y,is.x,0,-ws.y,ws.x,0];return!$l(t,lr,hr,ur,ba)||(t=[1,0,0,0,1,0,0,0,1],!$l(t,lr,hr,ur,ba))?!1:(Ea.crossVectors(ns,is),t=[Ea.x,Ea.y,Ea.z],$l(t,lr,hr,ur,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new H,new H,new H,new H,new H,new H,new H,new H],ci=new H,Ma=new Ei,lr=new H,hr=new H,ur=new H,ns=new H,is=new H,ws=new H,ao=new H,ba=new H,Ea=new H,Ts=new H;function $l(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ts.fromArray(i,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),c=e.dot(Ts),l=t.dot(Ts),h=n.dot(Ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var zm=new Ei,co=new H,Kl=new H,Si=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(co,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(Kl)),this.expandByPoint(co.copy(e.center).sub(Kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ui=new H,jl=new H,Sa=new H,ss=new H,Ql=new H,wa=new H,eh=new H,Ka=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jl.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(jl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Sa),a=ss.dot(this.direction),c=-ss.dot(Sa),l=ss.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(jl).addScaledVector(Sa,d),f}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,s,r){Ql.subVectors(t,e),wa.subVectors(n,e),eh.crossVectors(Ql,wa);let o=this.direction.dot(eh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ss.subVectors(this.origin,e);let c=a*this.direction.dot(wa.crossVectors(ss,wa));if(c<0)return null;let l=a*this.direction.dot(Ql.cross(ss));if(l<0||c+l>o)return null;let h=-a*ss.dot(eh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/fr.setFromMatrixColumn(e,0).length(),r=1/fr.setFromMatrixColumn(e,1).length(),o=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(km,e,Hm)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),rs.crossVectors(n,zn),rs.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),rs.crossVectors(n,zn)),rs.normalize(),Ta.crossVectors(zn,rs),s[0]=rs.x,s[4]=Ta.x,s[8]=zn.x,s[1]=rs.y,s[5]=Ta.y,s[9]=zn.y,s[2]=rs.z,s[6]=Ta.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],b=n[7],_=n[11],S=n[15],w=s[0],R=s[4],L=s[8],T=s[12],y=s[1],M=s[5],E=s[9],A=s[13],P=s[2],D=s[6],F=s[10],I=s[14],C=s[3],N=s[7],O=s[11],k=s[15];return r[0]=o*w+a*y+c*P+l*C,r[4]=o*R+a*M+c*D+l*N,r[8]=o*L+a*E+c*F+l*O,r[12]=o*T+a*A+c*I+l*k,r[1]=h*w+u*y+d*P+f*C,r[5]=h*R+u*M+d*D+f*N,r[9]=h*L+u*E+d*F+f*O,r[13]=h*T+u*A+d*I+f*k,r[2]=g*w+x*y+m*P+p*C,r[6]=g*R+x*M+m*D+p*N,r[10]=g*L+x*E+m*F+p*O,r[14]=g*T+x*A+m*I+p*k,r[3]=v*w+b*y+_*P+S*C,r[7]=v*R+b*M+_*D+S*N,r[11]=v*L+b*E+_*F+S*O,r[15]=v*T+b*A+_*I+S*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=u*m*l-x*d*l+x*c*f-a*m*f-u*c*p+a*d*p,b=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,_=h*x*l-g*u*l+g*a*f-o*x*f-h*a*p+o*u*p,S=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,w=t*v+n*b+s*_+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=v*R,e[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*R,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*R,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*R,e[4]=b*R,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*R,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*R,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*R,e[8]=_*R,e[9]=(g*u*r-h*x*r-g*n*f+t*x*f+h*n*p-t*u*p)*R,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*R,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*R,e[12]=S*R,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*m+t*u*m)*R,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*R,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=c*l,b=c*h,_=c*u,S=n.x,w=n.y,R=n.z;return s[0]=(1-(x+p))*S,s[1]=(f+_)*S,s[2]=(g-b)*S,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(d+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+b)*R,s[9]=(m-v)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=fr.set(s[0],s[1],s[2]).length(),o=fr.set(s[4],s[5],s[6]).length(),a=fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],li.copy(this);let l=1/r,h=1/o,u=1/a;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,t.setFromRotationMatrix(li),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ui,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===ui)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===bo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ui,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===ui)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===bo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new H,li=new We,km=new H(0,0,0),Hm=new H(1,1,1),rs=new H,Ta=new H,zn=new H,Ku=new We,ju=new Ht,hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ku,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ju.setFromEuler(this),this.setFromQuaternion(ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var wo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vm=0,Qu=new H,dr=new Ht,Fi=new We,Aa=new H,lo=new H,Gm=new H,Wm=new Ht,ef=new H(1,0,0),tf=new H(0,1,0),nf=new H(0,0,1),sf={type:"added"},Xm={type:"removed"},pr={type:"childadded",child:null},th={type:"childremoved",child:null},Qt=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new hn,n=new Ht,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new nt}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.multiply(dr),this}rotateOnWorldAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.premultiply(dr),this}rotateX(e){return this.rotateOnAxis(ef,e)}rotateY(e){return this.rotateOnAxis(tf,e)}rotateZ(e){return this.rotateOnAxis(nf,e)}translateOnAxis(e,t){return Qu.copy(e).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ef,e)}translateY(e){return this.translateOnAxis(tf,e)}translateZ(e){return this.translateOnAxis(nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Aa.copy(e):Aa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(lo,Aa,this.up):Fi.lookAt(Aa,lo,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),dr.setFromRotationMatrix(Fi),this.quaternion.premultiply(dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sf),pr.child=e,this.dispatchEvent(pr),pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xm),th.child=e,this.dispatchEvent(th),th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sf),pr.child=e,this.dispatchEvent(pr),pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,Gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Wm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Qt.DEFAULT_UP=new H(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new H,Ni=new H,nh=new H,Bi=new H,mr=new H,gr=new H,rf=new H,ih=new H,sh=new H,rh=new H,oh=new at,ah=new at,ch=new at,cs=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hi.subVectors(s,t),Ni.subVectors(n,t),nh.subVectors(e,t);let o=hi.dot(hi),a=hi.dot(Ni),c=hi.dot(nh),l=Ni.dot(Ni),h=Ni.dot(nh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(a,Bi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return oh.setScalar(0),ah.setScalar(0),ch.setScalar(0),oh.fromBufferAttribute(e,t),ah.fromBufferAttribute(e,n),ch.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(oh,r.x),o.addScaledVector(ah,r.y),o.addScaledVector(ch,r.z),o}static isFrontFacing(e,t,n,s){return hi.subVectors(n,t),Ni.subVectors(e,t),hi.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),hi.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;mr.subVectors(s,n),gr.subVectors(r,n),ih.subVectors(e,n);let c=mr.dot(ih),l=gr.dot(ih);if(c<=0&&l<=0)return t.copy(n);sh.subVectors(e,s);let h=mr.dot(sh),u=gr.dot(sh);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(mr,o);rh.subVectors(e,r);let f=mr.dot(rh),g=gr.dot(rh);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(gr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return rf.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(rf,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(mr,o).addScaledVector(gr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},Ra={h:0,s:0,l:0};function lh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Vh(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=lh(o,r,e+1/3),this.g=lh(o,r,e),this.b=lh(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=cd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return ht.workingToColorSpace(ln.copy(this),e),Math.round(ot(ln.r*255,0,255))*65536+Math.round(ot(ln.g*255,0,255))*256+Math.round(ot(ln.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=yt){ht.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(Ra);let n=xo(os.h,Ra.h,t),s=xo(os.s,Ra.s,t),r=xo(os.l,Ra.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new He;He.NAMES=cd;var qm=0,Hi=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Is,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mt=class extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new H,Ca=new de,Ym=0,et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ym++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bh,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mr(t,this.array)),t}setX(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mr(t,this.array)),t}setY(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mr(t,this.array)),t}setW(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array),s=vn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bh&&(e.usage=this.usage),e}};var To=class extends et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ao=class extends et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pe=class extends et{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zm=0,Yn=new We,hh=new Qt,xr=new H,kn=new Ei,ho=new Ei,jt=new H,Qe=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gh(e)?Ao:To)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return hh.lookAt(e),hh.updateMatrix(),this.applyMatrix4(hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ho.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(kn.min,ho.min),kn.expandByPoint(jt),jt.addVectors(kn.max,ho.max),kn.expandByPoint(jt)):(kn.expandByPoint(ho.min),kn.expandByPoint(ho.max))}kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)jt.fromBufferAttribute(a,l),c&&(xr.fromBufferAttribute(e,l),jt.add(xr)),s=Math.max(s,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new H,c[L]=new H;let l=new H,h=new H,u=new H,d=new de,f=new de,g=new de,x=new H,m=new H;function p(L,T,y){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let M=1/(f.x*g.y-g.x*f.y);isFinite(M)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(M),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(M),a[L].add(x),a[T].add(x),a[y].add(x),c[L].add(m),c[T].add(m),c[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,T=v.length;L<T;++L){let y=v[L],M=y.start,E=y.count;for(let A=M,P=M+E;A<P;A+=3)p(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let b=new H,_=new H,S=new H,w=new H;function R(L){S.fromBufferAttribute(s,L),w.copy(S);let T=a[L];b.copy(T),b.sub(S.multiplyScalar(S.dot(T))).normalize(),_.crossVectors(w,T);let M=_.dot(c[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,M)}for(let L=0,T=v.length;L<T;++L){let y=v[L],M=y.start,E=y.count;for(let A=M,P=M+E;A<P;A+=3)R(e.getX(A+0)),R(e.getX(A+1)),R(e.getX(A+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},of=new We,As=new Ka,Ia=new Si,af=new H,Pa=new H,La=new H,Da=new H,uh=new H,Ua=new H,cf=new H,Fa=new H,ze=class extends Qt{constructor(e=new Qe,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ua.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(uh.fromBufferAttribute(u,e),o?Ua.addScaledVector(uh,h):Ua.addScaledVector(uh.sub(t),h))}t.add(Ua)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(Ia.containsPoint(As.origin)===!1&&(As.intersectSphere(Ia,af)===null||As.origin.distanceToSquared(af)>(e.far-e.near)**2))&&(of.copy(r).invert(),As.copy(e.ray).applyMatrix4(of),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,S=b;_<S;_+=3){let w=a.getX(_),R=a.getX(_+1),L=a.getX(_+2);s=Na(this,p,e,n,l,h,u,w,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);s=Na(this,o,e,n,l,h,u,v,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,S=b;_<S;_+=3){let w=_,R=_+1,L=_+2;s=Na(this,p,e,n,l,h,u,w,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,b=m+1,_=m+2;s=Na(this,o,e,n,l,h,u,v,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Jm(i,e,t,n,s,r,o,a){let c;if(e.side===tn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===zi,a),c===null)return null;Fa.copy(a),Fa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Fa);return l<t.near||l>t.far?null:{distance:l,point:Fa.clone(),object:i}}function Na(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Pa),i.getVertexPosition(c,La),i.getVertexPosition(l,Da);let h=Jm(i,e,t,n,Pa,La,Da,cf);if(h){let u=new H;cs.getBarycoord(cf,Pa,La,Da,u),s&&(h.uv=cs.getInterpolatedAttribute(s,a,c,l,u,new de)),r&&(h.uv1=cs.getInterpolatedAttribute(r,a,c,l,u,new de)),o&&(h.normal=cs.getInterpolatedAttribute(o,a,c,l,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new H,materialIndex:0};cs.getNormal(Pa,La,Da,d.normal),h.face=d,h.barycoord=u}return h}var tt=class i extends Qe{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function g(x,m,p,v,b,_,S,w,R,L,T){let y=_/R,M=S/L,E=_/2,A=S/2,P=w/2,D=R+1,F=L+1,I=0,C=0,N=new H;for(let O=0;O<F;O++){let k=O*M-A;for(let Y=0;Y<D;Y++){let W=Y*y-E;N[x]=W*v,N[m]=k*b,N[p]=P,l.push(N.x,N.y,N.z),N[x]=0,N[m]=0,N[p]=w>0?1:-1,h.push(N.x,N.y,N.z),u.push(Y/R),u.push(1-O/L),I+=1}}for(let O=0;O<L;O++)for(let k=0;k<R;k++){let Y=d+k+D*O,W=d+k+D*(O+1),q=d+(k+1)+D*(O+1),J=d+(k+1)+D*O;c.push(Y,W,J),c.push(W,q,J),C+=6}a.addGroup(f,C,T),f+=C,d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ws(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=Ws(i[t]);for(let s in n)e[s]=n[s]}return e}function $m(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var fl={clone:Ws,merge:fn},Km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Km,this.fragmentShader=jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=$m(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ro=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new H,lf=new de,hf=new de,kt=class extends Ro{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,lf,hf),t.subVectors(hf,lf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(go*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vr=-90,yr=1,ja=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(vr,yr,e,t);s.layers=this.layers,this.add(s);let r=new kt(vr,yr,e,t);r.layers=this.layers,this.add(r);let o=new kt(vr,yr,e,t);o.layers=this.layers,this.add(o);let a=new kt(vr,yr,e,t);a.layers=this.layers,this.add(a);let c=new kt(vr,yr,e,t);c.layers=this.layers,this.add(c);let l=new kt(vr,yr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Co=class extends yn{constructor(e=[],t=Hs,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qa=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Co(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tt(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Wi});r.uniforms.tEquirect.value=t;let o=new ze(s,r),a=t.minFilter;return t.minFilter===Pt&&(t.minFilter=_t),new ja(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},lt=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qm={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Vi=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Gt=class extends yn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Pn,h=Pn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class extends et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new We,uf=new We,Ba=[],ff=new Ei,e0=new We,uo=new ze,fo=new Si,Gi=class extends ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,e0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),ff.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(ff)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),fo.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(n),e.ray.intersectsSphere(fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),uf.multiplyMatrices(n,_r),uo.matrixWorld=uf,uo.raycast(e,Ba);for(let o=0,a=Ba.length;o<a;o++){let c=Ba[o];c.instanceId=r,c.object=this,t.push(c)}Ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gt(new Float32Array(s*this.count),s,this.count,Dc,pi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fh=new H,t0=new H,n0=new nt,Zn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=fh.subVectors(n,t).cross(t0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(fh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||n0.getNormalMatrix(e),s=this.coplanarPoint(fh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rs=new Si,i0=new de(.5,.5),Oa=new H,Cr=class{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ui,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],b=r[13],_=r[14],S=r[15];if(s[0].setComponents(l-o,f-h,p-g,S-v).normalize(),s[1].setComponents(l+o,f+h,p+g,S+v).normalize(),s[2].setComponents(l+a,f+u,p+x,S+b).normalize(),s[3].setComponents(l-a,f-u,p-x,S-b).normalize(),n)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,f-d,p-m,S-_).normalize();else if(s[4].setComponents(l-c,f-d,p-m,S-_).normalize(),t===ui)s[5].setComponents(l+c,f+d,p+m,S+_).normalize();else if(t===bo)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);let t=i0.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Oa.x=s.normal.x>0?e.max.x:e.min.x,Oa.y=s.normal.y>0?e.max.y:e.min.y,Oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var un=class extends yn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Io=class extends yn{constructor(e,t,n=ds,s,r,o,a=Pn,c=Pn,l,h=Er,u=1){if(h!==Er&&h!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Po=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Lo=class i extends Qe{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=n*2+r,x=s+1,m=new H,p=new H;for(let v=0;v<=g;v++){let b=0,_=0,S=0,w=0;if(v<=n){let T=v/n,y=T*Math.PI/2;_=-h-e*Math.cos(y),S=e*Math.sin(y),w=-e*Math.cos(y),b=T*u}else if(v<=n+r){let T=(v-n)/r;_=-h+T*t,S=e,w=0,b=u+T*d}else{let T=(v-n-r)/n,y=T*Math.PI/2;_=h+e*Math.sin(y),S=e*Math.cos(y),w=e*Math.sin(y),b=u+d+T*u}let R=Math.max(0,Math.min(1,b/f)),L=0;v===0?L=.5/s:v===g&&(L=-.5/s);for(let T=0;T<=s;T++){let y=T/s,M=y*Math.PI*2,E=Math.sin(M),A=Math.cos(M);p.x=-S*A,p.y=_,p.z=S*E,a.push(p.x,p.y,p.z),m.set(-S*A,w,S*E),m.normalize(),c.push(m.x,m.y,m.z),l.push(y+L,R)}if(v>0){let T=(v-1)*x;for(let y=0;y<s;y++){let M=T+y,E=T+y+1,A=v*x+y,P=v*x+y+1;o.push(M,E,A),o.push(E,P,A)}}}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ds=class i extends Qe{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new H,h=new de;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},St=class i extends Qe{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function v(){let _=new H,S=new H,w=0,R=(t-e)/n;for(let L=0;L<=r;L++){let T=[],y=L/r,M=y*(t-e)+e;for(let E=0;E<=s;E++){let A=E/s,P=A*c+a,D=Math.sin(P),F=Math.cos(P);S.x=M*D,S.y=-y*n+m,S.z=M*F,u.push(S.x,S.y,S.z),_.set(D,R,F).normalize(),d.push(_.x,_.y,_.z),f.push(A,1-y),T.push(g++)}x.push(T)}for(let L=0;L<s;L++)for(let T=0;T<r;T++){let y=x[T][L],M=x[T+1][L],E=x[T+1][L+1],A=x[T][L+1];(e>0||T!==0)&&(h.push(y,M,A),w+=3),(t>0||T!==r-1)&&(h.push(M,E,A),w+=3)}l.addGroup(p,w,0),p+=w}function b(_){let S=g,w=new de,R=new H,L=0,T=_===!0?e:t,y=_===!0?1:-1;for(let E=1;E<=s;E++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let M=g;for(let E=0;E<=s;E++){let P=E/s*c+a,D=Math.cos(P),F=Math.sin(P);R.x=T*F,R.y=m*y,R.z=T*D,u.push(R.x,R.y,R.z),d.push(0,y,0),w.x=D*.5+.5,w.y=F*.5*y+.5,f.push(w.x,w.y),g++}for(let E=0;E<s;E++){let A=S+E,P=M+E;_===!0?h.push(P,P+1,A):h.push(P+1,P,A),L+=3}l.addGroup(p,L,_===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ec=class i extends Qe{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(r.slice(),3)),this.setAttribute("uv",new Pe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new H,_=new H,S=new H;for(let w=0;w<t.length;w+=3)f(t[w+0],b),f(t[w+1],_),f(t[w+2],S),c(b,_,S,v)}function c(v,b,_,S){let w=S+1,R=[];for(let L=0;L<=w;L++){R[L]=[];let T=v.clone().lerp(_,L/w),y=b.clone().lerp(_,L/w),M=w-L;for(let E=0;E<=M;E++)E===0&&L===w?R[L][E]=T:R[L][E]=T.clone().lerp(y,E/M)}for(let L=0;L<w;L++)for(let T=0;T<2*(w-L)-1;T++){let y=Math.floor(T/2);T%2===0?(d(R[L][y+1]),d(R[L+1][y]),d(R[L][y])):(d(R[L][y+1]),d(R[L+1][y+1]),d(R[L+1][y]))}}function l(v){let b=new H;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(v),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let v=new H;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let _=m(v)/2/Math.PI+.5,S=p(v)/Math.PI+.5;o.push(_,1-S)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let b=o[v+0],_=o[v+2],S=o[v+4],w=Math.max(b,_,S),R=Math.min(b,_,S);w>.9&&R<.1&&(b<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,b){let _=v*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function g(){let v=new H,b=new H,_=new H,S=new H,w=new de,R=new de,L=new de;for(let T=0,y=0;T<r.length;T+=9,y+=6){v.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),w.set(o[y+0],o[y+1]),R.set(o[y+2],o[y+3]),L.set(o[y+4],o[y+5]),S.copy(v).add(b).add(_).divideScalar(3);let M=m(S);x(w,y+0,v,M),x(R,y+2,b,M),x(L,y+4,_,M)}}function x(v,b,_,S){S<0&&v.x===1&&(o[b]=v.x-1),_.x===0&&_.z===0&&(o[b]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new de:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,c=new We;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ot(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ot(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ir=class extends _n{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pr=class extends Ir{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var za=new H,dh=new Xh,ph=new Xh,mh=new Xh,Dn=class extends _n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(za.subVectors(s[0],s[1]).add(s[0]),l=za);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(za.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=za),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),dh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),ph.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),mh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(dh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ph.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),mh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(dh.calc(c),ph.calc(c),mh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function df(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function s0(i,e){let t=1-i;return t*t*e}function r0(i,e){return 2*(1-i)*i*e}function o0(i,e){return i*i*e}function vo(i,e,t,n){return s0(i,e)+r0(i,t)+o0(i,n)}function a0(i,e){let t=1-i;return t*t*t*e}function c0(i,e){let t=1-i;return 3*t*t*i*e}function l0(i,e){return 3*(1-i)*i*i*e}function h0(i,e){return i*i*i*e}function yo(i,e,t,n,s){return a0(i,e)+c0(i,t)+l0(i,n)+h0(i,s)}var Do=class extends _n{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yo(e,s.x,r.x,o.x,a.x),yo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tc=class extends _n{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yo(e,s.x,r.x,o.x,a.x),yo(e,s.y,r.y,o.y,a.y),yo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uo=class extends _n{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nc=class extends _n{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends _n{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(vo(e,s.x,r.x,o.x),vo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends _n{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(vo(e,s.x,r.x,o.x),vo(e,s.y,r.y,o.y),vo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Us=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(df(a,c.x,l.x,h.x,u.x),df(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},ic=Object.freeze({__proto__:null,ArcCurve:Pr,CatmullRomCurve3:Dn,CubicBezierCurve:Do,CubicBezierCurve3:tc,EllipseCurve:Ir,LineCurve:Uo,LineCurve3:nc,QuadraticBezierCurve:Fo,QuadraticBezierCurve3:No,SplineCurve:Us}),sc=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ic[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ic[s.type]().fromJSON(s))}return this}},Mn=class extends sc{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Uo(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fo(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Do(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Us(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Ir(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ut=class extends Mn{constructor(e){super(e),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Mn().fromJSON(s))}return this}};function u0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ld(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=g0(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Bo(r,o,t,a,c,l,0),o}function ld(i,e,t,n,s){let r;if(s===A0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=pf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=pf(o/n|0,i[o],i[o+1],r);return r&&Lr(r,r.next)&&(zo(r),r=r.next),r}function Fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Lr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(zo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&M0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?d0(i,n,s,r):f0(i)){e.push(c.i,i.i,l.i),zo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=p0(Fs(i),e),Bo(i,e,t,n,s,r,2)):o===2&&m0(i,e,t,n,s,r):Bo(Fs(i),e,t,n,s,r,1);break}}}function f0(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&mo(s,a,r,c,o,l,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function d0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ft(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),x=Math.max(a,c,l),m=Math.max(h,u,d),p=Eh(f,g,e,t,n),v=Eh(x,m,e,t,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=p&&_&&_.z<=v;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&mo(a,h,c,u,l,d,b.x,b.y)&&Ft(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&mo(a,h,c,u,l,d,_.x,_.y)&&Ft(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&mo(a,h,c,u,l,d,b.x,b.y)&&Ft(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&mo(a,h,c,u,l,d,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function p0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Lr(n,s)&&ud(n,t,t.next,s)&&Oo(n,s)&&Oo(s,n)&&(e.push(n.i,t.i,s.i),zo(t),zo(t.next),t=i=s),t=t.next}while(t!==i);return Fs(t)}function m0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&S0(o,a)){let c=fd(o,a);o=Fs(o,o.next),c=Fs(c,c.next),Bo(o,e,t,n,s,r,0),Bo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function g0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=ld(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(E0(l))}s.sort(x0);for(let r=0;r<s.length;r++)t=v0(s[r],t);return t}function x0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function v0(i,e){let t=y0(i,e);if(!t)return e;let n=fd(t,i);return Fs(n,n.next),Fs(t,t.next)}function y0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Lr(i,t))return t;do{if(Lr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&hd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Oo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&_0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function _0(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function M0(i,e,t,n){let s=i;do s.z===0&&(s.z=Eh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,b0(s)}function b0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Eh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function E0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function hd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function mo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&hd(i,e,t,n,s,r,o,a)}function S0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!w0(i,e)&&(Oo(i,e)&&Oo(e,i)&&T0(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||Lr(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Lr(i,e){return i.x===e.x&&i.y===e.y}function ud(i,e,t,n){let s=Ha(Ft(i,e,t)),r=Ha(Ft(i,e,n)),o=Ha(Ft(t,n,i)),a=Ha(Ft(t,n,e));return!!(s!==r&&o!==a||s===0&&ka(i,t,e)||r===0&&ka(i,n,e)||o===0&&ka(t,i,n)||a===0&&ka(t,e,n))}function ka(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ha(i){return i>0?1:i<0?-1:0}function w0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ud(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Oo(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function T0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function fd(i,e){let t=Sh(i.i,i.x,i.y),n=Sh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function pf(i,e,t,n){let s=Sh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var wh=class{static triangulate(e,t,n=2){return u0(e,t,n)}},Jn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];mf(e),gf(n,e);let o=e.length;t.forEach(mf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,gf(n,t[c]);let a=wh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function mf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var qt=class i extends Qe{constructor(e=new ut([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:R0,b,_=!1,S,w,R,L;p&&(b=p.getSpacedPoints(h),_=!0,d=!1,S=p.computeFrenetFrames(h,!1),w=new H,R=new H,L=new H),d||(m=0,f=0,g=0,x=0);let T=a.extractPoints(l),y=T.shape,M=T.holes;if(!Jn.isClockWise(y)){y=y.reverse();for(let le=0,re=M.length;le<re;le++){let fe=M[le];Jn.isClockWise(fe)&&(M[le]=fe.reverse())}}function A(le){let fe=10000000000000001e-36,he=le[0];for(let Te=1;Te<=le.length;Te++){let ve=Te%le.length,ye=le[ve],qe=ye.x-he.x,Ve=ye.y-he.y,z=qe*qe+Ve*Ve,U=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(he.x),Math.abs(he.y)),$=fe*U*U;if(z<=$){le.splice(ve,1),Te--;continue}he=ye}}A(y),M.forEach(A);let P=M.length,D=y;for(let le=0;le<P;le++){let re=M[le];y=y.concat(re)}function F(le,re,fe){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(re,fe)}let I=y.length;function C(le,re,fe){let he,Te,ve,ye=le.x-re.x,qe=le.y-re.y,Ve=fe.x-le.x,z=fe.y-le.y,U=ye*ye+qe*qe,$=ye*z-qe*Ve;if(Math.abs($)>Number.EPSILON){let ee=Math.sqrt(U),_e=Math.sqrt(Ve*Ve+z*z),ie=re.x-qe/ee,Be=re.y+ye/ee,we=fe.x-z/_e,oe=fe.y+Ve/_e,se=((we-ie)*z-(oe-Be)*Ve)/(ye*z-qe*Ve);he=ie+ye*se-le.x,Te=Be+qe*se-le.y;let Q=he*he+Te*Te;if(Q<=2)return new de(he,Te);ve=Math.sqrt(Q/2)}else{let ee=!1;ye>Number.EPSILON?Ve>Number.EPSILON&&(ee=!0):ye<-Number.EPSILON?Ve<-Number.EPSILON&&(ee=!0):Math.sign(qe)===Math.sign(z)&&(ee=!0),ee?(he=-qe,Te=ye,ve=Math.sqrt(U)):(he=ye,Te=qe,ve=Math.sqrt(U/2))}return new de(he/ve,Te/ve)}let N=[];for(let le=0,re=D.length,fe=re-1,he=le+1;le<re;le++,fe++,he++)fe===re&&(fe=0),he===re&&(he=0),N[le]=C(D[le],D[fe],D[he]);let O=[],k,Y=N.concat();for(let le=0,re=P;le<re;le++){let fe=M[le];k=[];for(let he=0,Te=fe.length,ve=Te-1,ye=he+1;he<Te;he++,ve++,ye++)ve===Te&&(ve=0),ye===Te&&(ye=0),k[he]=C(fe[he],fe[ve],fe[ye]);O.push(k),Y=Y.concat(k)}let W;if(m===0)W=Jn.triangulateShape(D,M);else{let le=[],re=[];for(let fe=0;fe<m;fe++){let he=fe/m,Te=f*Math.cos(he*Math.PI/2),ve=g*Math.sin(he*Math.PI/2)+x;for(let ye=0,qe=D.length;ye<qe;ye++){let Ve=F(D[ye],N[ye],ve);pe(Ve.x,Ve.y,-Te),he===0&&le.push(Ve)}for(let ye=0,qe=P;ye<qe;ye++){let Ve=M[ye];k=O[ye];let z=[];for(let U=0,$=Ve.length;U<$;U++){let ee=F(Ve[U],k[U],ve);pe(ee.x,ee.y,-Te),he===0&&z.push(ee)}he===0&&re.push(z)}}W=Jn.triangulateShape(le,re)}let q=W.length,J=g+x;for(let le=0;le<I;le++){let re=d?F(y[le],Y[le],J):y[le];_?(R.copy(S.normals[0]).multiplyScalar(re.x),w.copy(S.binormals[0]).multiplyScalar(re.y),L.copy(b[0]).add(R).add(w),pe(L.x,L.y,L.z)):pe(re.x,re.y,0)}for(let le=1;le<=h;le++)for(let re=0;re<I;re++){let fe=d?F(y[re],Y[re],J):y[re];_?(R.copy(S.normals[le]).multiplyScalar(fe.x),w.copy(S.binormals[le]).multiplyScalar(fe.y),L.copy(b[le]).add(R).add(w),pe(L.x,L.y,L.z)):pe(fe.x,fe.y,u/h*le)}for(let le=m-1;le>=0;le--){let re=le/m,fe=f*Math.cos(re*Math.PI/2),he=g*Math.sin(re*Math.PI/2)+x;for(let Te=0,ve=D.length;Te<ve;Te++){let ye=F(D[Te],N[Te],he);pe(ye.x,ye.y,u+fe)}for(let Te=0,ve=M.length;Te<ve;Te++){let ye=M[Te];k=O[Te];for(let qe=0,Ve=ye.length;qe<Ve;qe++){let z=F(ye[qe],k[qe],he);_?pe(z.x,z.y+b[h-1].y,b[h-1].x+fe):pe(z.x,z.y,u+fe)}}}G(),Z();function G(){let le=s.length/3;if(d){let re=0,fe=I*re;for(let he=0;he<q;he++){let Te=W[he];Me(Te[2]+fe,Te[1]+fe,Te[0]+fe)}re=h+m*2,fe=I*re;for(let he=0;he<q;he++){let Te=W[he];Me(Te[0]+fe,Te[1]+fe,Te[2]+fe)}}else{for(let re=0;re<q;re++){let fe=W[re];Me(fe[2],fe[1],fe[0])}for(let re=0;re<q;re++){let fe=W[re];Me(fe[0]+I*h,fe[1]+I*h,fe[2]+I*h)}}n.addGroup(le,s.length/3-le,0)}function Z(){let le=s.length/3,re=0;ce(D,re),re+=D.length;for(let fe=0,he=M.length;fe<he;fe++){let Te=M[fe];ce(Te,re),re+=Te.length}n.addGroup(le,s.length/3-le,1)}function ce(le,re){let fe=le.length;for(;--fe>=0;){let he=fe,Te=fe-1;Te<0&&(Te=le.length-1);for(let ve=0,ye=h+m*2;ve<ye;ve++){let qe=I*ve,Ve=I*(ve+1),z=re+he+qe,U=re+Te+qe,$=re+Te+Ve,ee=re+he+Ve;Ie(z,U,$,ee)}}}function pe(le,re,fe){c.push(le),c.push(re),c.push(fe)}function Me(le,re,fe){Xe(le),Xe(re),Xe(fe);let he=s.length/3,Te=v.generateTopUV(n,s,he-3,he-2,he-1);V(Te[0]),V(Te[1]),V(Te[2])}function Ie(le,re,fe,he){Xe(le),Xe(re),Xe(he),Xe(re),Xe(fe),Xe(he);let Te=s.length/3,ve=v.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);V(ve[0]),V(ve[1]),V(ve[3]),V(ve[1]),V(ve[2]),V(ve[3])}function Xe(le){s.push(c[le*3+0]),s.push(c[le*3+1]),s.push(c[le*3+2])}function V(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return C0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ic[s.type]().fromJSON(s)),new i(n,e.options)}},R0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new de(r,o),new de(a,c),new de(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new de(o,1-c),new de(l,1-u),new de(d,1-g),new de(x,1-p)]:[new de(a,1-c),new de(h,1-u),new de(f,1-g),new de(m,1-p)]}};function C0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fi=class i extends Qe{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new H,d=new de,f=new H,g=new H,x=new H,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=t;v++){let b=n+v*h*s,_=Math.sin(b),S=Math.cos(b);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*_,u.y=e[w].y,u.z=e[w].x*S,o.push(u.x,u.y,u.z),d.x=v/t,d.y=w/(e.length-1),a.push(d.x,d.y);let R=c[3*w+0]*_,L=c[3*w+1],T=c[3*w+0]*S;l.push(R,L,T)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let _=b+v*e.length,S=_,w=_+e.length,R=_+e.length+1,L=_+1;r.push(S,w,L),r.push(R,L,w)}this.setIndex(r),this.setAttribute("position",new Pe(o,3)),this.setAttribute("uv",new Pe(a,2)),this.setAttribute("normal",new Pe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},ko=class i extends ec{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},gt=class i extends Qe{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let b=0;b<l;b++){let _=b*u-r;g.push(_,-v,0),x.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let b=v+l*p,_=v+l*(p+1),S=v+1+l*(p+1),w=v+1+l*p;f.push(b,_,w),f.push(_,S,w)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ns=class i extends Qe{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new H,g=new de;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,b=v,_=v+n+1,S=v+n+2,w=v+1;a.push(b,_,w),a.push(_,S,w)}}this.setIndex(a),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},wi=class i extends Qe{constructor(e=new ut([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(r,3)),this.setAttribute("uv",new Pe(o,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;Jn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];Jn.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=Jn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];f=f.concat(v)}for(let m=0,p=f.length;m<p;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){let v=x[m],b=v[0]+u,_=v[1]+u,S=v[2]+u;n.push(b,_,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return I0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function I0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Yt=class i extends Qe{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new H,d=new H,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],b=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let w=S/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(w+_,1-b),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let b=h[p][v+1],_=h[p][v],S=h[p+1][v],w=h[p+1][v+1];(p!==0||o>0)&&f.push(b,_,w),(p!==n-1||c<Math.PI)&&f.push(_,S,w)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zt=class i extends Qe{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new H,u=new H,d=new H;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var bn=class i extends Qe{constructor(e=new No(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new de,h=new H,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function x(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),v(),p()}function m(b){h=e.getPointAt(b/t,h);let _=o.normals[b],S=o.binormals[b];for(let w=0;w<=s;w++){let R=w/s*Math.PI*2,L=Math.sin(R),T=-Math.cos(R);c.x=T*_.x+L*S.x,c.y=T*_.y+L*S.y,c.z=T*_.z+L*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let _=1;_<=s;_++){let S=(s+1)*(b-1)+(_-1),w=(s+1)*b+(_-1),R=(s+1)*b+_,L=(s+1)*(b-1)+_;g.push(S,w,L),g.push(w,R,L)}}function v(){for(let b=0;b<=t;b++)for(let _=0;_<=s;_++)l.x=b/t,l.y=_/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ic[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ke=class extends Hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ho=class extends Hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rc=class extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oc=class extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Va(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function P0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Bs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ac=class extends Bs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yh:r=e,a=2*t-n;break;case _h:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yh:o=e,c=2*n-t;break;case _h:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+v*o[l+S]+b*o[c+S]+_*o[u+S];return r}},cc=class extends Bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},lc=class extends Bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Va(t,this.TimeBufferType),this.values=Va(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Va(e.times,Array),values:Va(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ac(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case Ya:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Ga}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&P0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ga,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Ya;var us=class extends Hn{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=_o;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};hc.prototype.ValueTypeName="color";var uc=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};uc.prototype.ValueTypeName="number";var fc=class extends Bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ht.slerpFlat(r,0,o,l-a,o,l,c);return r}},Vo=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Hn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=_o;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};dc.prototype.ValueTypeName="vector";var pc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},dd=new pc,mc=class{constructor(e){this.manager=e!==void 0?e:dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Os=class extends Dr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gh=new We,xf=new H,vf=new H,gc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;xf.setFromMatrixPosition(e.matrixWorld),t.position.copy(xf),vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vf),t.updateMatrixWorld(),gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var yf=new We,po=new H,xh=new H,Th=class extends gc{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),po.setFromMatrixPosition(e.matrixWorld),n.position.copy(po),xh.copy(n.position),xh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(xh),n.updateMatrixWorld(),s.makeTranslation(-po.x,-po.y,-po.z),yf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yf,n.coordinateSystem,n.reversedDepth)}},Ti=class extends Dr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zs=class extends Ro{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ah=class extends gc{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Ah}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var xc=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var qh="\\[\\]\\.:\\/",L0=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",D0="[^"+qh.replace("\\.","")+"]",U0=/((?:WC+[\/:])*)/.source.replace("WC",Yh),F0=/(WCOD+)?/.source.replace("WCOD",D0),N0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),B0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),O0=new RegExp("^"+U0+F0+N0+B0+"$"),z0=["material","materials","bones","map"],Rh=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(L0,"")}static parseTrackName(e){let t=O0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);z0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Rh;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z_=new Float32Array(1);function Zh(i,e,t,n){let s=k0(n);switch(t){case Bh:return i*e;case Dc:return i*e/s.components*s.byteLength;case Uc:return i*e/s.components*s.byteLength;case zh:return i*e*2/s.components*s.byteLength;case Fc:return i*e*2/s.components*s.byteLength;case Oh:return i*e*3/s.components*s.byteLength;case $n:return i*e*4/s.components*s.byteLength;case Nc:return i*e*4/s.components*s.byteLength;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jo:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oc:case kc:return Math.max(i,16)*Math.max(e,8)/4;case Bc:case zc:return Math.max(i,8)*Math.max(e,8)/2;case Hc:case Vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sl:case rl:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*16;case al:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ll:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function k0(i){switch(i){case di:case Dh:return{byteLength:1,components:1};case Ur:case Uh:case Ri:return{byteLength:2,components:1};case Pc:case Lc:return{byteLength:2,components:4};case ds:case Ic:case pi:return{byteLength:4,components:1};case Fh:case Nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Y0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J0=`#ifdef USE_ALPHAHASH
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
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eg=`#ifdef USE_AOMAP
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
#endif`,tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ng=`#ifdef USE_BATCHING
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
#endif`,ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ag=`#ifdef USE_IRIDESCENCE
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
#endif`,cg=`#ifdef USE_BUMPMAP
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xg=`#define PI 3.141592653589793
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
} // validated`,vg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fg=`#ifdef USE_GRADIENTMAP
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
}`,Ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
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
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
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
#endif`,qg=`struct PhysicalMaterial {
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
}`,Yg=`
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i1=`#if defined( USE_POINTS_UV )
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
#endif`,s1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`#ifdef USE_MORPHTARGETS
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
#endif`,h1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g1=`#ifdef USE_NORMALMAP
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
#endif`,x1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L1=`float getShadowMask() {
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
}`,D1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U1=`#ifdef USE_SKINNING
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
#endif`,F1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,B1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z1=`uniform sampler2D t2D;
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`#include <common>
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
}`,ex=`#if DEPTH_PACKING == 3200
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
}`,tx=`#define DISTANCE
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
}`,nx=`#define DISTANCE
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,cx=`uniform vec3 diffuse;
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
}`,lx=`#define LAMBERT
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
}`,hx=`#define LAMBERT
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
}`,ux=`#define MATCAP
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
}`,fx=`#define MATCAP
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
}`,dx=`#define NORMAL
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
}`,px=`#define NORMAL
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
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,vx=`#define STANDARD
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
}`,yx=`#define TOON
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
}`,_x=`#define TOON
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
}`,Mx=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Sx=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Z0,alphahash_pars_fragment:J0,alphamap_fragment:$0,alphamap_pars_fragment:K0,alphatest_fragment:j0,alphatest_pars_fragment:Q0,aomap_fragment:eg,aomap_pars_fragment:tg,batching_pars_vertex:ng,batching_vertex:ig,begin_vertex:sg,beginnormal_vertex:rg,bsdfs:og,iridescence_fragment:ag,bumpmap_pars_fragment:cg,clipping_planes_fragment:lg,clipping_planes_pars_fragment:hg,clipping_planes_pars_vertex:ug,clipping_planes_vertex:fg,color_fragment:dg,color_pars_fragment:pg,color_pars_vertex:mg,color_vertex:gg,common:xg,cube_uv_reflection_fragment:vg,defaultnormal_vertex:yg,displacementmap_pars_vertex:_g,displacementmap_vertex:Mg,emissivemap_fragment:bg,emissivemap_pars_fragment:Eg,colorspace_fragment:Sg,colorspace_pars_fragment:wg,envmap_fragment:Tg,envmap_common_pars_fragment:Ag,envmap_pars_fragment:Rg,envmap_pars_vertex:Cg,envmap_physical_pars_fragment:kg,envmap_vertex:Ig,fog_vertex:Pg,fog_pars_vertex:Lg,fog_fragment:Dg,fog_pars_fragment:Ug,gradientmap_pars_fragment:Fg,lightmap_pars_fragment:Ng,lights_lambert_fragment:Bg,lights_lambert_pars_fragment:Og,lights_pars_begin:zg,lights_toon_fragment:Hg,lights_toon_pars_fragment:Vg,lights_phong_fragment:Gg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Xg,lights_physical_pars_fragment:qg,lights_fragment_begin:Yg,lights_fragment_maps:Zg,lights_fragment_end:Jg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:Kg,logdepthbuf_pars_vertex:jg,logdepthbuf_vertex:Qg,map_fragment:e1,map_pars_fragment:t1,map_particle_fragment:n1,map_particle_pars_fragment:i1,metalnessmap_fragment:s1,metalnessmap_pars_fragment:r1,morphinstance_vertex:o1,morphcolor_vertex:a1,morphnormal_vertex:c1,morphtarget_pars_vertex:l1,morphtarget_vertex:h1,normal_fragment_begin:u1,normal_fragment_maps:f1,normal_pars_fragment:d1,normal_pars_vertex:p1,normal_vertex:m1,normalmap_pars_fragment:g1,clearcoat_normal_fragment_begin:x1,clearcoat_normal_fragment_maps:v1,clearcoat_pars_fragment:y1,iridescence_pars_fragment:_1,opaque_fragment:M1,packing:b1,premultiplied_alpha_fragment:E1,project_vertex:S1,dithering_fragment:w1,dithering_pars_fragment:T1,roughnessmap_fragment:A1,roughnessmap_pars_fragment:R1,shadowmap_pars_fragment:C1,shadowmap_pars_vertex:I1,shadowmap_vertex:P1,shadowmask_pars_fragment:L1,skinbase_vertex:D1,skinning_pars_vertex:U1,skinning_vertex:F1,skinnormal_vertex:N1,specularmap_fragment:B1,specularmap_pars_fragment:O1,tonemapping_fragment:z1,tonemapping_pars_fragment:k1,transmission_fragment:H1,transmission_pars_fragment:V1,uv_pars_fragment:G1,uv_pars_vertex:W1,uv_vertex:X1,worldpos_vertex:q1,background_vert:Y1,background_frag:Z1,backgroundCube_vert:J1,backgroundCube_frag:$1,cube_vert:K1,cube_frag:j1,depth_vert:Q1,depth_frag:ex,distanceRGBA_vert:tx,distanceRGBA_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:cx,meshlambert_vert:lx,meshlambert_frag:hx,meshmatcap_vert:ux,meshmatcap_frag:fx,meshnormal_vert:dx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:xx,meshphysical_frag:vx,meshtoon_vert:yx,meshtoon_frag:_x,points_vert:Mx,points_frag:bx,shadow_vert:Ex,shadow_frag:Sx,sprite_vert:wx,sprite_frag:Tx},De={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Ci={basic:{uniforms:fn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:fn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new He(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:fn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:fn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:fn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new He(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:fn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:fn([De.points,De.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:fn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:fn([De.common,De.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:fn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:fn([De.sprite,De.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:fn([De.common,De.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:fn([De.lights,De.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Ci.physical={uniforms:fn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var dl={r:0,b:0,g:0},Xs=new hn,Ax=new We;function Rx(i,e,t,n,s,r,o){let a=new He(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function x(b){let _=!1,S=g(b);S===null?p(a,c):S&&S.isColor&&(p(S,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){let S=g(_);S&&(S.isCubeTexture||S.mapping===Xo)?(h===void 0&&(h=new ze(new tt(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Ws(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xs.copy(_.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(Xs)),h.material.toneMapped=ht.getTransfer(S.colorSpace)!==dt,(u!==S||d!==S.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ze(new gt(2,2),new Rt({name:"BackgroundMaterial",uniforms:Ws(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ht.getTransfer(S.colorSpace)!==dt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,_){b.getRGB(dl,Wh(i)),n.buffers.color.setClear(dl.r,dl.g,dl.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:x,addToRenderList:m,dispose:v}}function Cx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,M,E,A,P){let D=!1,F=u(A,E,M);r!==F&&(r=F,l(r.object)),D=f(y,A,E,P),D&&g(y,A,E,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,_(y,M,E,A),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,M,E){let A=E.wireframe===!0,P=n[y.id];P===void 0&&(P={},n[y.id]=P);let D=P[M.id];D===void 0&&(D={},P[M.id]=D);let F=D[A];return F===void 0&&(F=d(c()),D[A]=F),F}function d(y){let M=[],E=[],A=[];for(let P=0;P<t;P++)M[P]=0,E[P]=0,A[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:E,attributeDivisors:A,object:y,attributes:{},index:null}}function f(y,M,E,A){let P=r.attributes,D=M.attributes,F=0,I=E.getAttributes();for(let C in I)if(I[C].location>=0){let O=P[C],k=D[C];if(k===void 0&&(C==="instanceMatrix"&&y.instanceMatrix&&(k=y.instanceMatrix),C==="instanceColor"&&y.instanceColor&&(k=y.instanceColor)),O===void 0||O.attribute!==k||k&&O.data!==k.data)return!0;F++}return r.attributesNum!==F||r.index!==A}function g(y,M,E,A){let P={},D=M.attributes,F=0,I=E.getAttributes();for(let C in I)if(I[C].location>=0){let O=D[C];O===void 0&&(C==="instanceMatrix"&&y.instanceMatrix&&(O=y.instanceMatrix),C==="instanceColor"&&y.instanceColor&&(O=y.instanceColor));let k={};k.attribute=O,O&&O.data&&(k.data=O.data),P[C]=k,F++}r.attributes=P,r.attributesNum=F,r.index=A}function x(){let y=r.newAttributes;for(let M=0,E=y.length;M<E;M++)y[M]=0}function m(y){p(y,0)}function p(y,M){let E=r.newAttributes,A=r.enabledAttributes,P=r.attributeDivisors;E[y]=1,A[y]===0&&(i.enableVertexAttribArray(y),A[y]=1),P[y]!==M&&(i.vertexAttribDivisor(y,M),P[y]=M)}function v(){let y=r.newAttributes,M=r.enabledAttributes;for(let E=0,A=M.length;E<A;E++)M[E]!==y[E]&&(i.disableVertexAttribArray(E),M[E]=0)}function b(y,M,E,A,P,D,F){F===!0?i.vertexAttribIPointer(y,M,E,P,D):i.vertexAttribPointer(y,M,E,A,P,D)}function _(y,M,E,A){x();let P=A.attributes,D=E.getAttributes(),F=M.defaultAttributeValues;for(let I in D){let C=D[I];if(C.location>=0){let N=P[I];if(N===void 0&&(I==="instanceMatrix"&&y.instanceMatrix&&(N=y.instanceMatrix),I==="instanceColor"&&y.instanceColor&&(N=y.instanceColor)),N!==void 0){let O=N.normalized,k=N.itemSize,Y=e.get(N);if(Y===void 0)continue;let W=Y.buffer,q=Y.type,J=Y.bytesPerElement,G=q===i.INT||q===i.UNSIGNED_INT||N.gpuType===Ic;if(N.isInterleavedBufferAttribute){let Z=N.data,ce=Z.stride,pe=N.offset;if(Z.isInstancedInterleavedBuffer){for(let Me=0;Me<C.locationSize;Me++)p(C.location+Me,Z.meshPerAttribute);y.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Me=0;Me<C.locationSize;Me++)m(C.location+Me);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Me=0;Me<C.locationSize;Me++)b(C.location+Me,k/C.locationSize,q,O,ce*J,(pe+k/C.locationSize*Me)*J,G)}else{if(N.isInstancedBufferAttribute){for(let Z=0;Z<C.locationSize;Z++)p(C.location+Z,N.meshPerAttribute);y.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let Z=0;Z<C.locationSize;Z++)m(C.location+Z);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Z=0;Z<C.locationSize;Z++)b(C.location+Z,k/C.locationSize,q,O,k*J,k/C.locationSize*Z*J,G)}}else if(F!==void 0){let O=F[I];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(C.location,O);break;case 3:i.vertexAttrib3fv(C.location,O);break;case 4:i.vertexAttrib4fv(C.location,O);break;default:i.vertexAttrib1fv(C.location,O)}}}}v()}function S(){L();for(let y in n){let M=n[y];for(let E in M){let A=M[E];for(let P in A)h(A[P].object),delete A[P];delete M[E]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let M=n[y.id];for(let E in M){let A=M[E];for(let P in A)h(A[P].object),delete A[P];delete M[E]}delete n[y.id]}function R(y){for(let M in n){let E=n[M];if(E[y.id]===void 0)continue;let A=E[y.id];for(let P in A)h(A[P].object),delete A[P];delete E[y.id]}}function L(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Ix(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Px(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==$n&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let L=R===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==di&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==pi&&!L)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:S,maxSamples:w}}function Lx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Zn,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,b=v*4,_=p.clippingState||null;c.value=_,_=h(g,d,b,f);for(let S=0;S!==b;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,_=f;b!==x;++b,_+=4)o.copy(u[b]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Dx(i){let e=new WeakMap;function t(o,a){return a===Ac?o.mapping=Hs:a===Rc&&(o.mapping=Vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ac||a===Rc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Qa(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Or=4,pd=[.125,.215,.35,.446,.526,.582],Zs=20,Jh=new zs,md=new He,$h=null,Kh=0,jh=0,Qh=!1,Ys=(1+Math.sqrt(5))/2,Br=1/Ys,gd=[new H(-Ys,Br,0),new H(Ys,Br,0),new H(-Br,0,Ys),new H(Br,0,Ys),new H(0,Ys,-Br),new H(0,Ys,Br),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Ux=new H,kr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ux}=r;$h=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),Qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($h,Kh,jh),this._renderer.xr.enabled=Qh,e.scissorTest=!1,pl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hs||e.mapping===Vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$h=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),Qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_t,minFilter:_t,generateMipmaps:!1,type:Ri,format:$n,colorSpace:Ls,depthBuffer:!1},s=xd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fx(r)),this._blurMaterial=Nx(r,e,t)}return s}_compileMaterial(e){let t=new ze(this._lodPlanes[0],e);this._renderer.compile(t,Jh)}_sceneToCubeUV(e,t,n,s,r){let c=new kt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(md),u.toneMapping=Xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new mt({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new ze(new tt,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(md),p=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let S=this._cubeSize;pl(s,_*S,b>2?S:0,S,S),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Hs||e.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;pl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Jh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gd[(s-r-1)%gd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ze(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Zs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Zs;m>Zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zs}`);let p=[],v=0;for(let R=0;R<Zs;++R){let L=R/x,T=Math.exp(-L*L/2);p.push(T),R===0?v+=T:R<m&&(v+=2*T)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let _=this._sizeLods[s],S=3*_*(s>b-Or?s-b+Or:0),w=4*(this._cubeSize-_);pl(t,S,w,3*_,2*_),c.setRenderTarget(t),c.render(u,Jh)}};function Fx(i){let e=[],t=[],n=[],s=i,r=i-Or+1+pd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Or?c=pd[o-i+Or-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),b=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let w=0;w<f;w++){let R=w%3*2/3-1,L=w>2?0:-1,T=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];v.set(T,x*g*w),b.set(d,m*g*w);let y=[w,w,w,w,w,w];_.set(y,p*g*w)}let S=new Qe;S.setAttribute("position",new et(v,x)),S.setAttribute("uv",new et(b,m)),S.setAttribute("faceIndex",new et(_,p)),e.push(S),s>Or&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xd(i,e,t){let n=new Ln(i,e,t);return n.texture.mapping=Xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Nx(i,e,t){let n=new Float32Array(Zs),s=new H(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lu(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function vd(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lu(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function yd(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function lu(){return`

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
	`}function Bx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ac||c===Rc,h=c===Hs||c===Vs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new kr(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new kr(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ox(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zx(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let b=0,_=v.length;b<_;b+=3){let S=v[b+0],w=v[b+1],R=v[b+2];d.push(S,w,w,R,R,S)}}else if(g!==void 0){let v=g.array;x=g.version;for(let b=0,_=v.length/3-1;b<_;b+=3){let S=b+0,w=b+1,R=b+2;d.push(S,w,w,R,R,S)}}else return;let m=new(Gh(d)?Ao:To)(d,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function kx(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Hx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Vx(i,e,t){let n=new WeakMap,s=new at;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let T=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*S*4*u),R=new So(w,_,S,u);R.type=pi,R.needsUpdate=!0;let L=b*4;for(let y=0;y<u;y++){let M=m[y],E=p[y],A=v[y],P=_*S*4*y;for(let D=0;D<M.count;D++){let F=D*L;f===!0&&(s.fromBufferAttribute(M,D),w[P+F+0]=s.x,w[P+F+1]=s.y,w[P+F+2]=s.z,w[P+F+3]=0),g===!0&&(s.fromBufferAttribute(E,D),w[P+F+4]=s.x,w[P+F+5]=s.y,w[P+F+6]=s.z,w[P+F+7]=0),x===!0&&(s.fromBufferAttribute(A,D),w[P+F+8]=s.x,w[P+F+9]=s.y,w[P+F+10]=s.z,w[P+F+11]=A.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new de(_,S)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Gx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Od=new yn,_d=new Io(1,1),zd=new So,kd=new $a,Hd=new Co,Md=[],bd=[],Ed=new Float32Array(16),Sd=new Float32Array(9),wd=new Float32Array(4);function Hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Md[s];if(r===void 0&&(r=new Float32Array(s),Md[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xl(i,e){let t=bd[e];t===void 0&&(t=new Int32Array(e),bd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function Zx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;wd.set(n),i.uniformMatrix2fv(this.addr,!1,wd),$t(t,n)}}function Jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;Sd.set(n),i.uniformMatrix3fv(this.addr,!1,Sd),$t(t,n)}}function $x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),$t(t,n)}}function Kx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function tv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function rv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_d.compareFunction=kh,r=_d):r=Od,t.setTexture2D(e||r,s)}function ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kd,s)}function av(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Hd,s)}function cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zd,s)}function lv(i){switch(i){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return Zx;case 35675:return Jx;case 35676:return $x;case 5124:case 35670:return Kx;case 35667:case 35671:return jx;case 35668:case 35672:return Qx;case 35669:case 35673:return ev;case 5125:return tv;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return cv}}function hv(i,e){i.uniform1fv(this.addr,e)}function uv(i,e){let t=Hr(e,this.size,2);i.uniform2fv(this.addr,t)}function fv(i,e){let t=Hr(e,this.size,3);i.uniform3fv(this.addr,t)}function dv(i,e){let t=Hr(e,this.size,4);i.uniform4fv(this.addr,t)}function pv(i,e){let t=Hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mv(i,e){let t=Hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gv(i,e){let t=Hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function xv(i,e){i.uniform1iv(this.addr,e)}function vv(i,e){i.uniform2iv(this.addr,e)}function yv(i,e){i.uniform3iv(this.addr,e)}function _v(i,e){i.uniform4iv(this.addr,e)}function Mv(i,e){i.uniform1uiv(this.addr,e)}function bv(i,e){i.uniform2uiv(this.addr,e)}function Ev(i,e){i.uniform3uiv(this.addr,e)}function Sv(i,e){i.uniform4uiv(this.addr,e)}function wv(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Od,r[o])}function Tv(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||kd,r[o])}function Av(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Hd,r[o])}function Rv(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zd,r[o])}function Cv(i){switch(i){case 5126:return hv;case 35664:return uv;case 35665:return fv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return vv;case 35668:case 35672:return yv;case 35669:case 35673:return _v;case 5125:return Mv;case 36294:return bv;case 36295:return Ev;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Rv}}var tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lv(t.type)}},nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cv(t.type)}},iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},eu=/(\w+)(\])?(\[|\.)?/g;function Td(i,e){i.seq.push(e),i.map[e.id]=e}function Iv(i,e,t){let n=i.name,s=n.length;for(eu.lastIndex=0;;){let r=eu.exec(n),o=eu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Td(t,l===void 0?new tu(a,i,e):new nu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new iu(a),Td(t,u)),t=u}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Iv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ad(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Pv=37297,Lv=0;function Dv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Rd=new nt;function Uv(i){ht._getMatrix(Rd,ht.workingColorSpace,i);let e=`mat3( ${Rd.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Mo:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Cd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Dv(i.getShaderSource(e),a)}else return r}function Fv(i,e){let t=Uv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Nv(i,e){let t;switch(e){case Gf:t="Linear";break;case Wf:t="Reinhard";break;case Xf:t="Cineon";break;case qf:t="ACESFilmic";break;case Tc:t="AgX";break;case Zf:t="Neutral";break;case Yf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ml=new H;function Bv(){ht.getLuminanceCoefficients(ml);let i=ml.x.toFixed(4),e=ml.y.toFixed(4),t=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ov(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function zv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function kv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function jo(i){return i!==""}function Id(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function su(i){return i.replace(Hv,Gv)}var Vv=new Map;function Gv(i,e){let t=st[e];if(t===void 0){let n=Vv.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return su(t)}var Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(i){return i.replace(Wv,Xv)}function Xv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function qv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Go?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===bf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Yv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hs:case Vs:e="ENVMAP_TYPE_CUBE";break;case Xo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Vs:e="ENVMAP_MODE_REFRACTION";break}return e}function Jv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wc:e="ENVMAP_BLENDING_MULTIPLY";break;case Hf:e="ENVMAP_BLENDING_MIX";break;case Vf:e="ENVMAP_BLENDING_ADD";break}return e}function $v(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Kv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=qv(t),l=Yv(t),h=Zv(t),u=Jv(t),d=$v(t),f=Ov(t),g=zv(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(jo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(jo).join(`
`),p.length>0&&(p+=`
`)):(m=[Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),p=[Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?st.tonemapping_pars_fragment:"",t.toneMapping!==Xi?Nv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Fv("linearToOutputTexel",t.outputColorSpace),Bv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),o=su(o),o=Id(o,t),o=Pd(o,t),a=su(a),a=Id(a,t),a=Pd(a,t),o=Ld(o),a=Ld(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=v+m+o,_=v+p+a,S=Ad(s,s.VERTEX_SHADER,b),w=Ad(s,s.FRAGMENT_SHADER,_);s.attachShader(x,S),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(M){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(x)||"",A=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(w)||"",D=E.trim(),F=A.trim(),I=P.trim(),C=!0,N=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,w);else{let O=Cd(s,S,"vertex"),k=Cd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+D+`
`+O+`
`+k)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||I==="")&&(N=!1);N&&(M.diagnostics={runnable:C,programLog:D,vertexShader:{log:F,prefix:m},fragmentShader:{log:I,prefix:p}})}s.deleteShader(S),s.deleteShader(w),L=new zr(s,x),T=kv(s,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Pv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var jv=0,ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ou(e),t.set(e,n)),n}},ou=class{constructor(e){this.id=jv++,this.code=e,this.usedTimes=0}};function Qv(i,e,t,n,s,r,o){let a=new wo,c=new ru,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,y,M,E,A){let P=E.fog,D=A.geometry,F=T.isMeshStandardMaterial?E.environment:null,I=(T.isMeshStandardMaterial?t:e).get(T.envMap||F),C=I&&I.mapping===Xo?I.image.height:null,N=g[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let O=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,k=O!==void 0?O.length:0,Y=0;D.morphAttributes.position!==void 0&&(Y=1),D.morphAttributes.normal!==void 0&&(Y=2),D.morphAttributes.color!==void 0&&(Y=3);let W,q,J,G;if(N){let Ze=Ci[N];W=Ze.vertexShader,q=Ze.fragmentShader}else W=T.vertexShader,q=T.fragmentShader,c.update(T),J=c.getVertexShaderID(T),G=c.getFragmentShaderID(T);let Z=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),pe=A.isInstancedMesh===!0,Me=A.isBatchedMesh===!0,Ie=!!T.map,Xe=!!T.matcap,V=!!I,le=!!T.aoMap,re=!!T.lightMap,fe=!!T.bumpMap,he=!!T.normalMap,Te=!!T.displacementMap,ve=!!T.emissiveMap,ye=!!T.metalnessMap,qe=!!T.roughnessMap,Ve=T.anisotropy>0,z=T.clearcoat>0,U=T.dispersion>0,$=T.iridescence>0,ee=T.sheen>0,_e=T.transmission>0,ie=Ve&&!!T.anisotropyMap,Be=z&&!!T.clearcoatMap,we=z&&!!T.clearcoatNormalMap,oe=z&&!!T.clearcoatRoughnessMap,se=$&&!!T.iridescenceMap,Q=$&&!!T.iridescenceThicknessMap,ae=ee&&!!T.sheenColorMap,ge=ee&&!!T.sheenRoughnessMap,Se=!!T.specularMap,be=!!T.specularColorMap,Fe=!!T.specularIntensityMap,X=_e&&!!T.transmissionMap,me=_e&&!!T.thicknessMap,Ee=!!T.gradientMap,Le=!!T.alphaMap,xe=T.alphaTest>0,ue=!!T.alphaHash,Ae=!!T.extensions,Ce=Xi;T.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let Ge={shaderID:N,shaderType:T.type,shaderName:T.name,vertexShader:W,fragmentShader:q,defines:T.defines,customVertexShaderID:J,customFragmentShaderID:G,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Me,batchingColor:Me&&A._colorsTexture!==null,instancing:pe,instancingColor:pe&&A.instanceColor!==null,instancingMorph:pe&&A.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ls,alphaToCoverage:!!T.alphaToCoverage,map:Ie,matcap:Xe,envMap:V,envMapMode:V&&I.mapping,envMapCubeUVHeight:C,aoMap:le,lightMap:re,bumpMap:fe,normalMap:he,displacementMap:d&&Te,emissiveMap:ve,normalMapObjectSpace:he&&T.normalMapType===jf,normalMapTangentSpace:he&&T.normalMapType===ul,metalnessMap:ye,roughnessMap:qe,anisotropy:Ve,anisotropyMap:ie,clearcoat:z,clearcoatMap:Be,clearcoatNormalMap:we,clearcoatRoughnessMap:oe,dispersion:U,iridescence:$,iridescenceMap:se,iridescenceThicknessMap:Q,sheen:ee,sheenColorMap:ae,sheenRoughnessMap:ge,specularMap:Se,specularColorMap:be,specularIntensityMap:Fe,transmission:_e,transmissionMap:X,thicknessMap:me,gradientMap:Ee,opaque:T.transparent===!1&&T.blending===Is&&T.alphaToCoverage===!1,alphaMap:Le,alphaTest:xe,alphaHash:ue,combine:T.combine,mapUv:Ie&&x(T.map.channel),aoMapUv:le&&x(T.aoMap.channel),lightMapUv:re&&x(T.lightMap.channel),bumpMapUv:fe&&x(T.bumpMap.channel),normalMapUv:he&&x(T.normalMap.channel),displacementMapUv:Te&&x(T.displacementMap.channel),emissiveMapUv:ve&&x(T.emissiveMap.channel),metalnessMapUv:ye&&x(T.metalnessMap.channel),roughnessMapUv:qe&&x(T.roughnessMap.channel),anisotropyMapUv:ie&&x(T.anisotropyMap.channel),clearcoatMapUv:Be&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:we&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:ge&&x(T.sheenRoughnessMap.channel),specularMapUv:Se&&x(T.specularMap.channel),specularColorMapUv:be&&x(T.specularColorMap.channel),specularIntensityMapUv:Fe&&x(T.specularIntensityMap.channel),transmissionMapUv:X&&x(T.transmissionMap.channel),thicknessMapUv:me&&x(T.thicknessMap.channel),alphaMapUv:Le&&x(T.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(he||Ve),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!D.attributes.uv&&(Ie||Le),fog:!!P,useFog:T.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:A.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:Y,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Ie&&T.map.isVideoTexture===!0&&ht.getTransfer(T.map.colorSpace)===dt,decodeVideoTextureEmissive:ve&&T.emissiveMap.isVideoTexture===!0&&ht.getTransfer(T.emissiveMap.colorSpace)===dt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===en,flipSided:T.side===tn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ae&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&T.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function p(T){let y=[];if(T.shaderID?y.push(T.shaderID):(y.push(T.customVertexShaderID),y.push(T.customFragmentShaderID)),T.defines!==void 0)for(let M in T.defines)y.push(M),y.push(T.defines[M]);return T.isRawShaderMaterial===!1&&(v(y,T),b(y,T),y.push(i.outputColorSpace)),y.push(T.customProgramCacheKey),y.join()}function v(T,y){T.push(y.precision),T.push(y.outputColorSpace),T.push(y.envMapMode),T.push(y.envMapCubeUVHeight),T.push(y.mapUv),T.push(y.alphaMapUv),T.push(y.lightMapUv),T.push(y.aoMapUv),T.push(y.bumpMapUv),T.push(y.normalMapUv),T.push(y.displacementMapUv),T.push(y.emissiveMapUv),T.push(y.metalnessMapUv),T.push(y.roughnessMapUv),T.push(y.anisotropyMapUv),T.push(y.clearcoatMapUv),T.push(y.clearcoatNormalMapUv),T.push(y.clearcoatRoughnessMapUv),T.push(y.iridescenceMapUv),T.push(y.iridescenceThicknessMapUv),T.push(y.sheenColorMapUv),T.push(y.sheenRoughnessMapUv),T.push(y.specularMapUv),T.push(y.specularColorMapUv),T.push(y.specularIntensityMapUv),T.push(y.transmissionMapUv),T.push(y.thicknessMapUv),T.push(y.combine),T.push(y.fogExp2),T.push(y.sizeAttenuation),T.push(y.morphTargetsCount),T.push(y.morphAttributeCount),T.push(y.numDirLights),T.push(y.numPointLights),T.push(y.numSpotLights),T.push(y.numSpotLightMaps),T.push(y.numHemiLights),T.push(y.numRectAreaLights),T.push(y.numDirLightShadows),T.push(y.numPointLightShadows),T.push(y.numSpotLightShadows),T.push(y.numSpotLightShadowsWithMaps),T.push(y.numLightProbes),T.push(y.shadowMapType),T.push(y.toneMapping),T.push(y.numClippingPlanes),T.push(y.numClipIntersection),T.push(y.depthPacking)}function b(T,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),T.push(a.mask)}function _(T){let y=g[T.type],M;if(y){let E=Ci[y];M=fl.clone(E.uniforms)}else M=T.uniforms;return M}function S(T,y){let M;for(let E=0,A=h.length;E<A;E++){let P=h[E];if(P.cacheKey===y){M=P,++M.usedTimes;break}}return M===void 0&&(M=new Kv(i,y,T,r),h.push(M)),M}function w(T){if(--T.usedTimes===0){let y=h.indexOf(T);h[y]=h[h.length-1],h.pop(),T.destroy()}}function R(T){c.remove(T)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:L}}function ey(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ty(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ud(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Fd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||ty),n.length>1&&n.sort(d||Ud),s.length>1&&s.sort(d||Ud)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function ny(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Fd,i.set(n,[o])):s>=r.length?(o=new Fd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function iy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new He};break;case"SpotLight":t={position:new H,direction:new H,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function sy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ry=0;function oy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ay(i){let e=new iy,t=sy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new We,o=new We;function a(l){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,b=0,_=0,S=0,w=0,R=0;l.sort(oy);for(let T=0,y=l.length;T<y;T++){let M=l[T],E=M.color,A=M.intensity,P=M.distance,D=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=E.r*A,u+=E.g*A,d+=E.b*A;else if(M.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(M.sh.coefficients[F],A);R++}else if(M.isDirectionalLight){let F=e.get(M);if(F.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let I=M.shadow,C=t.get(M);C.shadowIntensity=I.intensity,C.shadowBias=I.bias,C.shadowNormalBias=I.normalBias,C.shadowRadius=I.radius,C.shadowMapSize=I.mapSize,n.directionalShadow[f]=C,n.directionalShadowMap[f]=D,n.directionalShadowMatrix[f]=M.shadow.matrix,v++}n.directional[f]=F,f++}else if(M.isSpotLight){let F=e.get(M);F.position.setFromMatrixPosition(M.matrixWorld),F.color.copy(E).multiplyScalar(A),F.distance=P,F.coneCos=Math.cos(M.angle),F.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),F.decay=M.decay,n.spot[x]=F;let I=M.shadow;if(M.map&&(n.spotLightMap[S]=M.map,S++,I.updateMatrices(M),M.castShadow&&w++),n.spotLightMatrix[x]=I.matrix,M.castShadow){let C=t.get(M);C.shadowIntensity=I.intensity,C.shadowBias=I.bias,C.shadowNormalBias=I.normalBias,C.shadowRadius=I.radius,C.shadowMapSize=I.mapSize,n.spotShadow[x]=C,n.spotShadowMap[x]=D,_++}x++}else if(M.isRectAreaLight){let F=e.get(M);F.color.copy(E).multiplyScalar(A),F.halfWidth.set(M.width*.5,0,0),F.halfHeight.set(0,M.height*.5,0),n.rectArea[m]=F,m++}else if(M.isPointLight){let F=e.get(M);if(F.color.copy(M.color).multiplyScalar(M.intensity),F.distance=M.distance,F.decay=M.decay,M.castShadow){let I=M.shadow,C=t.get(M);C.shadowIntensity=I.intensity,C.shadowBias=I.bias,C.shadowNormalBias=I.normalBias,C.shadowRadius=I.radius,C.shadowMapSize=I.mapSize,C.shadowCameraNear=I.camera.near,C.shadowCameraFar=I.camera.far,n.pointShadow[g]=C,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=M.shadow.matrix,b++}n.point[g]=F,g++}else if(M.isHemisphereLight){let F=e.get(M);F.skyColor.copy(M.color).multiplyScalar(A),F.groundColor.copy(M.groundColor).multiplyScalar(A),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==v||L.numPointShadows!==b||L.numSpotShadows!==_||L.numSpotMaps!==S||L.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,L.directionalLength=f,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=v,L.numPointShadows=b,L.numSpotShadows=_,L.numSpotMaps=S,L.numLightProbes=R,n.version=ry++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let b=l[p];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(b.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Nd(i){let e=new ay(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function cy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Nd(i),e.set(s,[a])):r>=o.length?(a=new Nd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hy=`uniform sampler2D shadow_pass;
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
}`;function uy(i,e,t){let n=new Cr,s=new de,r=new de,o=new at,a=new rc({depthPacking:Kf}),c=new oc,l={},h=t.maxTextureSize,u={[zi]:tn,[tn]:zi,[en]:en},d=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:ly,fragmentShader:hy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ze(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Go;let p=this.type;this.render=function(w,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let T=i.getRenderTarget(),y=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),E=i.state;E.setBlending(Wi),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let A=p!==Ai&&this.type===Ai,P=p===Ai&&this.type!==Ai;for(let D=0,F=w.length;D<F;D++){let I=w[D],C=I.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let N=C.getFrameExtents();if(s.multiply(N),r.copy(C.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,C.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,C.mapSize.y=r.y)),C.map===null||A===!0||P===!0){let k=this.type!==Ai?{minFilter:Pn,magFilter:Pn}:{};C.map!==null&&C.map.dispose(),C.map=new Ln(s.x,s.y,k),C.map.texture.name=I.name+".shadowMap",C.camera.updateProjectionMatrix()}i.setRenderTarget(C.map),i.clear();let O=C.getViewportCount();for(let k=0;k<O;k++){let Y=C.getViewport(k);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),E.viewport(o),C.updateMatrices(I,k),n=C.getFrustum(),_(R,L,C.camera,I,this.type)}C.isPointLightShadow!==!0&&this.type===Ai&&v(C,L),C.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,y,M)};function v(w,R){let L=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ln(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,L,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,L,f,x,null)}function b(w,R,L,T){let y=null,M=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(M!==void 0)y=M;else if(y=L.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let E=y.uuid,A=R.uuid,P=l[E];P===void 0&&(P={},l[E]=P);let D=P[A];D===void 0&&(D=y.clone(),P[A]=D,R.addEventListener("dispose",S)),y=D}if(y.visible=R.visible,y.wireframe=R.wireframe,T===Ai?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let E=i.properties.get(y);E.light=L}return y}function _(w,R,L,T,y){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Ai)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let A=e.update(w),P=w.material;if(Array.isArray(P)){let D=A.groups;for(let F=0,I=D.length;F<I;F++){let C=D[F],N=P[C.materialIndex];if(N&&N.visible){let O=b(w,N,T,y);w.onBeforeShadow(i,w,R,L,A,O,C),i.renderBufferDirect(L,null,A,O,w,C),w.onAfterShadow(i,w,R,L,A,O,C)}}}else if(P.visible){let D=b(w,P,T,y);w.onBeforeShadow(i,w,R,L,A,D,null),i.renderBufferDirect(L,null,A,D,w,null),w.onAfterShadow(i,w,R,L,A,D,null)}}let E=w.children;for(let A=0,P=E.length;A<P;A++)_(E[A],R,L,T,y)}function S(w){w.target.removeEventListener("dispose",S);for(let L in l){let T=l[L],y=w.target.uuid;y in T&&(T[y].dispose(),delete T[y])}}}var fy={[vc]:yc,[_c]:Ec,[Mc]:Sc,[Ps]:bc,[yc]:vc,[Ec]:_c,[Sc]:Mc,[bc]:Ps};function dy(i,e){function t(){let X=!1,me=new at,Ee=null,Le=new at(0,0,0,0);return{setMask:function(xe){Ee!==xe&&!X&&(i.colorMask(xe,xe,xe,xe),Ee=xe)},setLocked:function(xe){X=xe},setClear:function(xe,ue,Ae,Ce,Ge){Ge===!0&&(xe*=Ce,ue*=Ce,Ae*=Ce),me.set(xe,ue,Ae,Ce),Le.equals(me)===!1&&(i.clearColor(xe,ue,Ae,Ce),Le.copy(me))},reset:function(){X=!1,Ee=null,Le.set(-1,0,0,0)}}}function n(){let X=!1,me=!1,Ee=null,Le=null,xe=null;return{setReversed:function(ue){if(me!==ue){let Ae=e.get("EXT_clip_control");ue?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),me=ue;let Ce=xe;xe=null,this.setClear(Ce)}},getReversed:function(){return me},setTest:function(ue){ue?Z(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(ue){Ee!==ue&&!X&&(i.depthMask(ue),Ee=ue)},setFunc:function(ue){if(me&&(ue=fy[ue]),Le!==ue){switch(ue){case vc:i.depthFunc(i.NEVER);break;case yc:i.depthFunc(i.ALWAYS);break;case _c:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case Mc:i.depthFunc(i.EQUAL);break;case bc:i.depthFunc(i.GEQUAL);break;case Ec:i.depthFunc(i.GREATER);break;case Sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=ue}},setLocked:function(ue){X=ue},setClear:function(ue){xe!==ue&&(me&&(ue=1-ue),i.clearDepth(ue),xe=ue)},reset:function(){X=!1,Ee=null,Le=null,xe=null,me=!1}}}function s(){let X=!1,me=null,Ee=null,Le=null,xe=null,ue=null,Ae=null,Ce=null,Ge=null;return{setTest:function(Ze){X||(Ze?Z(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(Ze){me!==Ze&&!X&&(i.stencilMask(Ze),me=Ze)},setFunc:function(Ze,Et,Lt){(Ee!==Ze||Le!==Et||xe!==Lt)&&(i.stencilFunc(Ze,Et,Lt),Ee=Ze,Le=Et,xe=Lt)},setOp:function(Ze,Et,Lt){(ue!==Ze||Ae!==Et||Ce!==Lt)&&(i.stencilOp(Ze,Et,Lt),ue=Ze,Ae=Et,Ce=Lt)},setLocked:function(Ze){X=Ze},setClear:function(Ze){Ge!==Ze&&(i.clearStencil(Ze),Ge=Ze)},reset:function(){X=!1,me=null,Ee=null,Le=null,xe=null,ue=null,Ae=null,Ce=null,Ge=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,b=null,_=null,S=null,w=null,R=new He(0,0,0),L=0,T=!1,y=null,M=null,E=null,A=null,P=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,I=0,C=i.getParameter(i.VERSION);C.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(C)[1]),F=I>=1):C.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),F=I>=2);let N=null,O={},k=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),W=new at().fromArray(k),q=new at().fromArray(Y);function J(X,me,Ee,Le){let xe=new Uint8Array(4),ue=i.createTexture();i.bindTexture(X,ue),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<Ee;Ae++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(me+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ue}let G={};G[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(Ps),fe(!1),he(Ch),Z(i.CULL_FACE),le(Wi);function Z(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function ce(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function pe(X,me){return u[X]!==me?(i.bindFramebuffer(X,me),u[X]=me,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Me(X,me){let Ee=f,Le=!1;if(X){Ee=d.get(me),Ee===void 0&&(Ee=[],d.set(me,Ee));let xe=X.textures;if(Ee.length!==xe.length||Ee[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Ae=xe.length;ue<Ae;ue++)Ee[ue]=i.COLOR_ATTACHMENT0+ue;Ee.length=xe.length,Le=!0}}else Ee[0]!==i.BACK&&(Ee[0]=i.BACK,Le=!0);Le&&i.drawBuffers(Ee)}function Ie(X){return g!==X?(i.useProgram(X),g=X,!0):!1}let Xe={[hs]:i.FUNC_ADD,[Sf]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};Xe[Tf]=i.MIN,Xe[Af]=i.MAX;let V={[Rf]:i.ZERO,[Cf]:i.ONE,[If]:i.SRC_COLOR,[Wa]:i.SRC_ALPHA,[Nf]:i.SRC_ALPHA_SATURATE,[Uf]:i.DST_COLOR,[Lf]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[Xa]:i.ONE_MINUS_SRC_ALPHA,[Ff]:i.ONE_MINUS_DST_COLOR,[Df]:i.ONE_MINUS_DST_ALPHA,[Bf]:i.CONSTANT_COLOR,[Of]:i.ONE_MINUS_CONSTANT_COLOR,[zf]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function le(X,me,Ee,Le,xe,ue,Ae,Ce,Ge,Ze){if(X===Wi){x===!0&&(ce(i.BLEND),x=!1);return}if(x===!1&&(Z(i.BLEND),x=!0),X!==Ef){if(X!==m||Ze!==T){if((p!==hs||_!==hs)&&(i.blendEquation(i.FUNC_ADD),p=hs,_=hs),Ze)switch(X){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wo:i.blendFunc(i.ONE,i.ONE);break;case Ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ih:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}v=null,b=null,S=null,w=null,R.set(0,0,0),L=0,m=X,T=Ze}return}xe=xe||me,ue=ue||Ee,Ae=Ae||Le,(me!==p||xe!==_)&&(i.blendEquationSeparate(Xe[me],Xe[xe]),p=me,_=xe),(Ee!==v||Le!==b||ue!==S||Ae!==w)&&(i.blendFuncSeparate(V[Ee],V[Le],V[ue],V[Ae]),v=Ee,b=Le,S=ue,w=Ae),(Ce.equals(R)===!1||Ge!==L)&&(i.blendColor(Ce.r,Ce.g,Ce.b,Ge),R.copy(Ce),L=Ge),m=X,T=!1}function re(X,me){X.side===en?ce(i.CULL_FACE):Z(i.CULL_FACE);let Ee=X.side===tn;me&&(Ee=!Ee),fe(Ee),X.blending===Is&&X.transparent===!1?le(Wi):le(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Le=X.stencilWrite;a.setTest(Le),Le&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ve(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(X){y!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),y=X)}function he(X){X!==_f?(Z(i.CULL_FACE),X!==M&&(X===Ch?i.cullFace(i.BACK):X===Mf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),M=X}function Te(X){X!==E&&(F&&i.lineWidth(X),E=X)}function ve(X,me,Ee){X?(Z(i.POLYGON_OFFSET_FILL),(A!==me||P!==Ee)&&(i.polygonOffset(me,Ee),A=me,P=Ee)):ce(i.POLYGON_OFFSET_FILL)}function ye(X){X?Z(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function qe(X){X===void 0&&(X=i.TEXTURE0+D-1),N!==X&&(i.activeTexture(X),N=X)}function Ve(X,me,Ee){Ee===void 0&&(N===null?Ee=i.TEXTURE0+D-1:Ee=N);let Le=O[Ee];Le===void 0&&(Le={type:void 0,texture:void 0},O[Ee]=Le),(Le.type!==X||Le.texture!==me)&&(N!==Ee&&(i.activeTexture(Ee),N=Ee),i.bindTexture(X,me||G[X]),Le.type=X,Le.texture=me)}function z(){let X=O[N];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function U(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ee(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _e(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function we(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function oe(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function se(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Q(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ae(X){W.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),W.copy(X))}function ge(X){q.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),q.copy(X))}function Se(X,me){let Ee=l.get(me);Ee===void 0&&(Ee=new WeakMap,l.set(me,Ee));let Le=Ee.get(X);Le===void 0&&(Le=i.getUniformBlockIndex(me,X.name),Ee.set(X,Le))}function be(X,me){let Le=l.get(me).get(X);c.get(me)!==Le&&(i.uniformBlockBinding(me,Le,X.__bindingPointIndex),c.set(me,Le))}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},N=null,O={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,b=null,_=null,S=null,w=null,R=new He(0,0,0),L=0,T=!1,y=null,M=null,E=null,A=null,P=null,W.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:ce,bindFramebuffer:pe,drawBuffers:Me,useProgram:Ie,setBlending:le,setMaterial:re,setFlipSided:fe,setCullFace:he,setLineWidth:Te,setPolygonOffset:ve,setScissorTest:ye,activeTexture:qe,bindTexture:Ve,unbindTexture:z,compressedTexImage2D:U,compressedTexImage3D:$,texImage2D:se,texImage3D:Q,updateUBOMapping:Se,uniformBlockBinding:be,texStorage2D:we,texStorage3D:oe,texSubImage2D:ee,texSubImage3D:_e,compressedTexSubImage2D:ie,compressedTexSubImage3D:Be,scissor:ae,viewport:ge,reset:Fe}}function py(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,U){return f?new OffscreenCanvas(z,U):Eo("canvas")}function x(z,U,$){let ee=1,_e=Ve(z);if((_e.width>$||_e.height>$)&&(ee=$/Math.max(_e.width,_e.height)),ee<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let ie=Math.floor(ee*_e.width),Be=Math.floor(ee*_e.height);u===void 0&&(u=g(ie,Be));let we=U?g(ie,Be):u;return we.width=ie,we.height=Be,we.getContext("2d").drawImage(z,0,0,ie,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+ie+"x"+Be+")."),we}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),z;return z}function m(z){return z.generateMipmaps}function p(z){i.generateMipmap(z)}function v(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(z,U,$,ee,_e=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ie=U;if(U===i.RED&&($===i.FLOAT&&(ie=i.R32F),$===i.HALF_FLOAT&&(ie=i.R16F),$===i.UNSIGNED_BYTE&&(ie=i.R8)),U===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.R8UI),$===i.UNSIGNED_SHORT&&(ie=i.R16UI),$===i.UNSIGNED_INT&&(ie=i.R32UI),$===i.BYTE&&(ie=i.R8I),$===i.SHORT&&(ie=i.R16I),$===i.INT&&(ie=i.R32I)),U===i.RG&&($===i.FLOAT&&(ie=i.RG32F),$===i.HALF_FLOAT&&(ie=i.RG16F),$===i.UNSIGNED_BYTE&&(ie=i.RG8)),U===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RG8UI),$===i.UNSIGNED_SHORT&&(ie=i.RG16UI),$===i.UNSIGNED_INT&&(ie=i.RG32UI),$===i.BYTE&&(ie=i.RG8I),$===i.SHORT&&(ie=i.RG16I),$===i.INT&&(ie=i.RG32I)),U===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),$===i.UNSIGNED_INT&&(ie=i.RGB32UI),$===i.BYTE&&(ie=i.RGB8I),$===i.SHORT&&(ie=i.RGB16I),$===i.INT&&(ie=i.RGB32I)),U===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),$===i.UNSIGNED_INT&&(ie=i.RGBA32UI),$===i.BYTE&&(ie=i.RGBA8I),$===i.SHORT&&(ie=i.RGBA16I),$===i.INT&&(ie=i.RGBA32I)),U===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),U===i.RGBA){let Be=_e?Mo:ht.getTransfer(ee);$===i.FLOAT&&(ie=i.RGBA32F),$===i.HALF_FLOAT&&(ie=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ie=Be===dt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(z,U){let $;return z?U===null||U===ds||U===Fr?$=i.DEPTH24_STENCIL8:U===pi?$=i.DEPTH32F_STENCIL8:U===Ur&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===ds||U===Fr?$=i.DEPTH_COMPONENT24:U===pi?$=i.DEPTH_COMPONENT32F:U===Ur&&($=i.DEPTH_COMPONENT16),$}function S(z,U){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==Pn&&z.minFilter!==_t?Math.log2(Math.max(U.width,U.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?U.mipmaps.length:1}function w(z){let U=z.target;U.removeEventListener("dispose",w),L(U),U.isVideoTexture&&h.delete(U)}function R(z){let U=z.target;U.removeEventListener("dispose",R),y(U)}function L(z){let U=n.get(z);if(U.__webglInit===void 0)return;let $=z.source,ee=d.get($);if(ee){let _e=ee[U.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&T(z),Object.keys(ee).length===0&&d.delete($)}n.remove(z)}function T(z){let U=n.get(z);i.deleteTexture(U.__webglTexture);let $=z.source,ee=d.get($);delete ee[U.__cacheKey],o.memory.textures--}function y(z){let U=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(U.__webglFramebuffer[ee]))for(let _e=0;_e<U.__webglFramebuffer[ee].length;_e++)i.deleteFramebuffer(U.__webglFramebuffer[ee][_e]);else i.deleteFramebuffer(U.__webglFramebuffer[ee]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[ee])}else{if(Array.isArray(U.__webglFramebuffer))for(let ee=0;ee<U.__webglFramebuffer.length;ee++)i.deleteFramebuffer(U.__webglFramebuffer[ee]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let ee=0;ee<U.__webglColorRenderbuffer.length;ee++)U.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[ee]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let $=z.textures;for(let ee=0,_e=$.length;ee<_e;ee++){let ie=n.get($[ee]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove($[ee])}n.remove(z)}let M=0;function E(){M=0}function A(){let z=M;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),M+=1,z}function P(z){let U=[];return U.push(z.wrapS),U.push(z.wrapT),U.push(z.wrapR||0),U.push(z.magFilter),U.push(z.minFilter),U.push(z.anisotropy),U.push(z.internalFormat),U.push(z.format),U.push(z.type),U.push(z.generateMipmaps),U.push(z.premultiplyAlpha),U.push(z.flipY),U.push(z.unpackAlignment),U.push(z.colorSpace),U.join()}function D(z,U){let $=n.get(z);if(z.isVideoTexture&&ye(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&$.__version!==z.version){let ee=z.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G($,z,U);return}}else z.isExternalTexture&&($.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+U)}function F(z,U){let $=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&$.__version!==z.version){G($,z,U);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+U)}function I(z,U){let $=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&$.__version!==z.version){G($,z,U);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+U)}function C(z,U){let $=n.get(z);if(z.version>0&&$.__version!==z.version){Z($,z,U);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+U)}let N={[It]:i.REPEAT,[ls]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},O={[Pn]:i.NEAREST,[Jf]:i.NEAREST_MIPMAP_NEAREST,[qo]:i.NEAREST_MIPMAP_LINEAR,[_t]:i.LINEAR,[Cc]:i.LINEAR_MIPMAP_NEAREST,[Pt]:i.LINEAR_MIPMAP_LINEAR},k={[Qf]:i.NEVER,[rd]:i.ALWAYS,[ed]:i.LESS,[kh]:i.LEQUAL,[td]:i.EQUAL,[sd]:i.GEQUAL,[nd]:i.GREATER,[id]:i.NOTEQUAL};function Y(z,U){if(U.type===pi&&e.has("OES_texture_float_linear")===!1&&(U.magFilter===_t||U.magFilter===Cc||U.magFilter===qo||U.magFilter===Pt||U.minFilter===_t||U.minFilter===Cc||U.minFilter===qo||U.minFilter===Pt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,N[U.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,N[U.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,N[U.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,O[U.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,O[U.minFilter]),U.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,k[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===Pn||U.minFilter!==qo&&U.minFilter!==Pt||U.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||n.get(U).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy}}}function W(z,U){let $=!1;z.__webglInit===void 0&&(z.__webglInit=!0,U.addEventListener("dispose",w));let ee=U.source,_e=d.get(ee);_e===void 0&&(_e={},d.set(ee,_e));let ie=P(U);if(ie!==z.__cacheKey){_e[ie]===void 0&&(_e[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),_e[ie].usedTimes++;let Be=_e[z.__cacheKey];Be!==void 0&&(_e[z.__cacheKey].usedTimes--,Be.usedTimes===0&&T(U)),z.__cacheKey=ie,z.__webglTexture=_e[ie].texture}return $}function q(z,U,$){return Math.floor(Math.floor(z/$)/U)}function J(z,U,$,ee){let ie=z.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,U.width,U.height,$,ee,U.data);else{ie.sort((Q,ae)=>Q.start-ae.start);let Be=0;for(let Q=1;Q<ie.length;Q++){let ae=ie[Be],ge=ie[Q],Se=ae.start+ae.count,be=q(ge.start,U.width,4),Fe=q(ae.start,U.width,4);ge.start<=Se+1&&be===Fe&&q(ge.start+ge.count-1,U.width,4)===be?ae.count=Math.max(ae.count,ge.start+ge.count-ae.start):(++Be,ie[Be]=ge)}ie.length=Be+1;let we=i.getParameter(i.UNPACK_ROW_LENGTH),oe=i.getParameter(i.UNPACK_SKIP_PIXELS),se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,U.width);for(let Q=0,ae=ie.length;Q<ae;Q++){let ge=ie[Q],Se=Math.floor(ge.start/4),be=Math.ceil(ge.count/4),Fe=Se%U.width,X=Math.floor(Se/U.width),me=be,Ee=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),t.texSubImage2D(i.TEXTURE_2D,0,Fe,X,me,Ee,$,ee,U.data)}z.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,we),i.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,se)}}function G(z,U,$){let ee=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(ee=i.TEXTURE_3D);let _e=W(z,U),ie=U.source;t.bindTexture(ee,z.__webglTexture,i.TEXTURE0+$);let Be=n.get(ie);if(ie.version!==Be.__version||_e===!0){t.activeTexture(i.TEXTURE0+$);let we=ht.getPrimaries(ht.workingColorSpace),oe=U.colorSpace===qi?null:ht.getPrimaries(U.colorSpace),se=U.colorSpace===qi||we===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Q=x(U.image,!1,s.maxTextureSize);Q=qe(U,Q);let ae=r.convert(U.format,U.colorSpace),ge=r.convert(U.type),Se=b(U.internalFormat,ae,ge,U.colorSpace,U.isVideoTexture);Y(ee,U);let be,Fe=U.mipmaps,X=U.isVideoTexture!==!0,me=Be.__version===void 0||_e===!0,Ee=ie.dataReady,Le=S(U,Q);if(U.isDepthTexture)Se=_(U.format===Nr,U.type),me&&(X?t.texStorage2D(i.TEXTURE_2D,1,Se,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,Se,Q.width,Q.height,0,ae,ge,null));else if(U.isDataTexture)if(Fe.length>0){X&&me&&t.texStorage2D(i.TEXTURE_2D,Le,Se,Fe[0].width,Fe[0].height);for(let xe=0,ue=Fe.length;xe<ue;xe++)be=Fe[xe],X?Ee&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,be.width,be.height,ae,ge,be.data):t.texImage2D(i.TEXTURE_2D,xe,Se,be.width,be.height,0,ae,ge,be.data);U.generateMipmaps=!1}else X?(me&&t.texStorage2D(i.TEXTURE_2D,Le,Se,Q.width,Q.height),Ee&&J(U,Q,ae,ge)):t.texImage2D(i.TEXTURE_2D,0,Se,Q.width,Q.height,0,ae,ge,Q.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){X&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Se,Fe[0].width,Fe[0].height,Q.depth);for(let xe=0,ue=Fe.length;xe<ue;xe++)if(be=Fe[xe],U.format!==$n)if(ae!==null)if(X){if(Ee)if(U.layerUpdates.size>0){let Ae=Zh(be.width,be.height,U.format,U.type);for(let Ce of U.layerUpdates){let Ge=be.data.subarray(Ce*Ae/be.data.BYTES_PER_ELEMENT,(Ce+1)*Ae/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ce,be.width,be.height,1,ae,Ge)}U.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,be.width,be.height,Q.depth,ae,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,Se,be.width,be.height,Q.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,be.width,be.height,Q.depth,ae,ge,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,Se,be.width,be.height,Q.depth,0,ae,ge,be.data)}else{X&&me&&t.texStorage2D(i.TEXTURE_2D,Le,Se,Fe[0].width,Fe[0].height);for(let xe=0,ue=Fe.length;xe<ue;xe++)be=Fe[xe],U.format!==$n?ae!==null?X?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,be.width,be.height,ae,be.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,Se,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Ee&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,be.width,be.height,ae,ge,be.data):t.texImage2D(i.TEXTURE_2D,xe,Se,be.width,be.height,0,ae,ge,be.data)}else if(U.isDataArrayTexture)if(X){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Se,Q.width,Q.height,Q.depth),Ee)if(U.layerUpdates.size>0){let xe=Zh(Q.width,Q.height,U.format,U.type);for(let ue of U.layerUpdates){let Ae=Q.data.subarray(ue*xe/Q.data.BYTES_PER_ELEMENT,(ue+1)*xe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,Q.width,Q.height,1,ae,ge,Ae)}U.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ae,ge,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,Q.width,Q.height,Q.depth,0,ae,ge,Q.data);else if(U.isData3DTexture)X?(me&&t.texStorage3D(i.TEXTURE_3D,Le,Se,Q.width,Q.height,Q.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ae,ge,Q.data)):t.texImage3D(i.TEXTURE_3D,0,Se,Q.width,Q.height,Q.depth,0,ae,ge,Q.data);else if(U.isFramebufferTexture){if(me)if(X)t.texStorage2D(i.TEXTURE_2D,Le,Se,Q.width,Q.height);else{let xe=Q.width,ue=Q.height;for(let Ae=0;Ae<Le;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Se,xe,ue,0,ae,ge,null),xe>>=1,ue>>=1}}else if(Fe.length>0){if(X&&me){let xe=Ve(Fe[0]);t.texStorage2D(i.TEXTURE_2D,Le,Se,xe.width,xe.height)}for(let xe=0,ue=Fe.length;xe<ue;xe++)be=Fe[xe],X?Ee&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ae,ge,be):t.texImage2D(i.TEXTURE_2D,xe,Se,ae,ge,be);U.generateMipmaps=!1}else if(X){if(me){let xe=Ve(Q);t.texStorage2D(i.TEXTURE_2D,Le,Se,xe.width,xe.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,ge,Q)}else t.texImage2D(i.TEXTURE_2D,0,Se,ae,ge,Q);m(U)&&p(ee),Be.__version=ie.version,U.onUpdate&&U.onUpdate(U)}z.__version=U.version}function Z(z,U,$){if(U.image.length!==6)return;let ee=W(z,U),_e=U.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+$);let ie=n.get(_e);if(_e.version!==ie.__version||ee===!0){t.activeTexture(i.TEXTURE0+$);let Be=ht.getPrimaries(ht.workingColorSpace),we=U.colorSpace===qi?null:ht.getPrimaries(U.colorSpace),oe=U.colorSpace===qi||Be===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let se=U.isCompressedTexture||U.image[0].isCompressedTexture,Q=U.image[0]&&U.image[0].isDataTexture,ae=[];for(let ue=0;ue<6;ue++)!se&&!Q?ae[ue]=x(U.image[ue],!0,s.maxCubemapSize):ae[ue]=Q?U.image[ue].image:U.image[ue],ae[ue]=qe(U,ae[ue]);let ge=ae[0],Se=r.convert(U.format,U.colorSpace),be=r.convert(U.type),Fe=b(U.internalFormat,Se,be,U.colorSpace),X=U.isVideoTexture!==!0,me=ie.__version===void 0||ee===!0,Ee=_e.dataReady,Le=S(U,ge);Y(i.TEXTURE_CUBE_MAP,U);let xe;if(se){X&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Fe,ge.width,ge.height);for(let ue=0;ue<6;ue++){xe=ae[ue].mipmaps;for(let Ae=0;Ae<xe.length;Ae++){let Ce=xe[Ae];U.format!==$n?Se!==null?X?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae,0,0,Ce.width,Ce.height,Se,Ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae,Fe,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae,0,0,Ce.width,Ce.height,Se,be,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae,Fe,Ce.width,Ce.height,0,Se,be,Ce.data)}}}else{if(xe=U.mipmaps,X&&me){xe.length>0&&Le++;let ue=Ve(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Fe,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(Q){X?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ae[ue].width,ae[ue].height,Se,be,ae[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Fe,ae[ue].width,ae[ue].height,0,Se,be,ae[ue].data);for(let Ae=0;Ae<xe.length;Ae++){let Ge=xe[Ae].image[ue].image;X?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae+1,0,0,Ge.width,Ge.height,Se,be,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae+1,Fe,Ge.width,Ge.height,0,Se,be,Ge.data)}}else{X?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Se,be,ae[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Fe,Se,be,ae[ue]);for(let Ae=0;Ae<xe.length;Ae++){let Ce=xe[Ae];X?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae+1,0,0,Se,be,Ce.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae+1,Fe,Se,be,Ce.image[ue])}}}m(U)&&p(i.TEXTURE_CUBE_MAP),ie.__version=_e.version,U.onUpdate&&U.onUpdate(U)}z.__version=U.version}function ce(z,U,$,ee,_e,ie){let Be=r.convert($.format,$.colorSpace),we=r.convert($.type),oe=b($.internalFormat,Be,we,$.colorSpace),se=n.get(U),Q=n.get($);if(Q.__renderTarget=U,!se.__hasExternalTextures){let ae=Math.max(1,U.width>>ie),ge=Math.max(1,U.height>>ie);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,ie,oe,ae,ge,U.depth,0,Be,we,null):t.texImage2D(_e,ie,oe,ae,ge,0,Be,we,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),ve(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,_e,Q.__webglTexture,0,Te(U)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,_e,Q.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(z,U,$){if(i.bindRenderbuffer(i.RENDERBUFFER,z),U.depthBuffer){let ee=U.depthTexture,_e=ee&&ee.isDepthTexture?ee.type:null,ie=_(U.stencilBuffer,_e),Be=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=Te(U);ve(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,ie,U.width,U.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,ie,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,ie,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,z)}else{let ee=U.textures;for(let _e=0;_e<ee.length;_e++){let ie=ee[_e],Be=r.convert(ie.format,ie.colorSpace),we=r.convert(ie.type),oe=b(ie.internalFormat,Be,we,ie.colorSpace),se=Te(U);$&&ve(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,oe,U.width,U.height):ve(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,oe,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,oe,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(z,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(U.depthTexture);ee.__renderTarget=U,(!ee.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),D(U.depthTexture,0);let _e=ee.__webglTexture,ie=Te(U);if(U.depthTexture.format===Er)ve(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0);else if(U.depthTexture.format===Nr)ve(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Ie(z){let U=n.get(z),$=z.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==z.depthTexture){let ee=z.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),ee){let _e=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,ee.removeEventListener("dispose",_e)};ee.addEventListener("dispose",_e),U.__depthDisposeCallback=_e}U.__boundDepthTexture=ee}if(z.depthTexture&&!U.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let ee=z.texture.mipmaps;ee&&ee.length>0?Me(U.__webglFramebuffer[0],z):Me(U.__webglFramebuffer,z)}else if($){U.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[ee]),U.__webglDepthbuffer[ee]===void 0)U.__webglDepthbuffer[ee]=i.createRenderbuffer(),pe(U.__webglDepthbuffer[ee],z,!1);else{let _e=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=U.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,ie)}}else{let ee=z.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=i.createRenderbuffer(),pe(U.__webglDepthbuffer,z,!1);else{let _e=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=U.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,ie)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(z,U,$){let ee=n.get(z);U!==void 0&&ce(ee.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ie(z)}function V(z){let U=z.texture,$=n.get(z),ee=n.get(U);z.addEventListener("dispose",R);let _e=z.textures,ie=z.isWebGLCubeRenderTarget===!0,Be=_e.length>1;if(Be||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=U.version,o.memory.textures++),ie){$.__webglFramebuffer=[];for(let we=0;we<6;we++)if(U.mipmaps&&U.mipmaps.length>0){$.__webglFramebuffer[we]=[];for(let oe=0;oe<U.mipmaps.length;oe++)$.__webglFramebuffer[we][oe]=i.createFramebuffer()}else $.__webglFramebuffer[we]=i.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){$.__webglFramebuffer=[];for(let we=0;we<U.mipmaps.length;we++)$.__webglFramebuffer[we]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Be)for(let we=0,oe=_e.length;we<oe;we++){let se=n.get(_e[we]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&ve(z)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let we=0;we<_e.length;we++){let oe=_e[we];$.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[we]);let se=r.convert(oe.format,oe.colorSpace),Q=r.convert(oe.type),ae=b(oe.internalFormat,se,Q,oe.colorSpace,z.isXRRenderTarget===!0),ge=Te(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,ae,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,$.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),pe($.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Y(i.TEXTURE_CUBE_MAP,U);for(let we=0;we<6;we++)if(U.mipmaps&&U.mipmaps.length>0)for(let oe=0;oe<U.mipmaps.length;oe++)ce($.__webglFramebuffer[we][oe],z,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,oe);else ce($.__webglFramebuffer[we],z,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);m(U)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let we=0,oe=_e.length;we<oe;we++){let se=_e[we],Q=n.get(se),ae=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ae=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,Q.__webglTexture),Y(ae,se),ce($.__webglFramebuffer,z,se,i.COLOR_ATTACHMENT0+we,ae,0),m(se)&&p(ae)}t.unbindTexture()}else{let we=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(we=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,ee.__webglTexture),Y(we,U),U.mipmaps&&U.mipmaps.length>0)for(let oe=0;oe<U.mipmaps.length;oe++)ce($.__webglFramebuffer[oe],z,U,i.COLOR_ATTACHMENT0,we,oe);else ce($.__webglFramebuffer,z,U,i.COLOR_ATTACHMENT0,we,0);m(U)&&p(we),t.unbindTexture()}z.depthBuffer&&Ie(z)}function le(z){let U=z.textures;for(let $=0,ee=U.length;$<ee;$++){let _e=U[$];if(m(_e)){let ie=v(z),Be=n.get(_e).__webglTexture;t.bindTexture(ie,Be),p(ie),t.unbindTexture()}}}let re=[],fe=[];function he(z){if(z.samples>0){if(ve(z)===!1){let U=z.textures,$=z.width,ee=z.height,_e=i.COLOR_BUFFER_BIT,ie=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(z),we=U.length>1;if(we)for(let se=0;se<U.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer);let oe=z.texture.mipmaps;oe&&oe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let se=0;se<U.length;se++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),we){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[se]);let Q=n.get(U[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,$,ee,0,0,$,ee,_e,i.NEAREST),c===!0&&(re.length=0,fe.length=0,re.push(i.COLOR_ATTACHMENT0+se),z.depthBuffer&&z.resolveDepthBuffer===!1&&(re.push(ie),fe.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,fe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let se=0;se<U.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,Be.__webglColorRenderbuffer[se]);let Q=n.get(U[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,Q,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&c){let U=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[U])}}}function Te(z){return Math.min(s.maxSamples,z.samples)}function ve(z){let U=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function ye(z){let U=o.render.frame;h.get(z)!==U&&(h.set(z,U),z.update())}function qe(z,U){let $=z.colorSpace,ee=z.format,_e=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||$!==Ls&&$!==qi&&(ht.getTransfer($)===dt?(ee!==$n||_e!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),U}function Ve(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=A,this.resetTextureUnits=E,this.setTexture2D=D,this.setTexture2DArray=F,this.setTexture3D=I,this.setTextureCube=C,this.rebindTextures=Xe,this.setupRenderTarget=V,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ve}function my(i,e){function t(n,s=qi){let r,o=ht.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===Pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dh)return i.BYTE;if(n===Uh)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===Ic)return i.INT;if(n===ds)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===Ri)return i.HALF_FLOAT;if(n===Bh)return i.ALPHA;if(n===Oh)return i.RGB;if(n===$n)return i.RGBA;if(n===Er)return i.DEPTH_COMPONENT;if(n===Nr)return i.DEPTH_STENCIL;if(n===Dc)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===zh)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===Nc)return i.RGBA_INTEGER;if(n===Yo||n===Zo||n===Jo||n===$o)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===Oc||n===zc||n===kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hc||n===Vc||n===Gc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hc||n===Vc)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Jc||n===$c||n===Kc||n===jc||n===Qc||n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$c)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sl||n===rl||n===ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sl)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===al||n===cl||n===ll||n===hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xy=`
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

}`,au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:gy,fragmentShader:xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cu=class extends ki{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new au,p={},v=t.getContextAttributes(),b=null,_=null,S=[],w=[],R=new de,L=null,T=new kt;T.viewport=new at;let y=new kt;y.viewport=new at;let M=[T,y],E=new xc,A=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Z=S[G];return Z===void 0&&(Z=new Ar,S[G]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(G){let Z=S[G];return Z===void 0&&(Z=new Ar,S[G]=Z),Z.getGripSpace()},this.getHand=function(G){let Z=S[G];return Z===void 0&&(Z=new Ar,S[G]=Z),Z.getHandSpace()};function D(G){let Z=w.indexOf(G.inputSource);if(Z===-1)return;let ce=S[Z];ce!==void 0&&(ce.update(G.inputSource,G.frame,l||o),ce.dispatchEvent({type:G.type,data:G.inputSource}))}function F(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",I);for(let G=0;G<S.length;G++){let Z=w[G];Z!==null&&(w[G]=null,S[G].disconnect(Z))}A=null,P=null,m.reset();for(let G in p)delete p[G];e.setRenderTarget(b),f=null,d=null,u=null,s=null,_=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",F),s.addEventListener("inputsourceschange",I),v.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,pe=null,Me=null;v.depth&&(Me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=v.stencil?Nr:Er,pe=v.stencil?Fr:ds);let Ie={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Ln(d.textureWidth,d.textureHeight,{format:$n,type:di,depthTexture:new Io(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ce={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ln(f.framebufferWidth,f.framebufferHeight,{format:$n,type:di,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function I(G){for(let Z=0;Z<G.removed.length;Z++){let ce=G.removed[Z],pe=w.indexOf(ce);pe>=0&&(w[pe]=null,S[pe].disconnect(ce))}for(let Z=0;Z<G.added.length;Z++){let ce=G.added[Z],pe=w.indexOf(ce);if(pe===-1){for(let Ie=0;Ie<S.length;Ie++)if(Ie>=w.length){w.push(ce),pe=Ie;break}else if(w[Ie]===null){w[Ie]=ce,pe=Ie;break}if(pe===-1)break}let Me=S[pe];Me&&Me.connect(ce)}}let C=new H,N=new H;function O(G,Z,ce){C.setFromMatrixPosition(Z.matrixWorld),N.setFromMatrixPosition(ce.matrixWorld);let pe=C.distanceTo(N),Me=Z.projectionMatrix.elements,Ie=ce.projectionMatrix.elements,Xe=Me[14]/(Me[10]-1),V=Me[14]/(Me[10]+1),le=(Me[9]+1)/Me[5],re=(Me[9]-1)/Me[5],fe=(Me[8]-1)/Me[0],he=(Ie[8]+1)/Ie[0],Te=Xe*fe,ve=Xe*he,ye=pe/(-fe+he),qe=ye*-fe;if(Z.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(qe),G.translateZ(ye),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Me[10]===-1)G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Ve=Xe+ye,z=V+ye,U=Te-qe,$=ve+(pe-qe),ee=le*V/z*Ve,_e=re*V/z*Ve;G.projectionMatrix.makePerspective(U,$,ee,_e,Ve,z),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function k(G,Z){Z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Z=G.near,ce=G.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(ce=m.depthFar)),E.near=y.near=T.near=Z,E.far=y.far=T.far=ce,(A!==E.near||P!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),A=E.near,P=E.far),E.layers.mask=G.layers.mask|6,T.layers.mask=E.layers.mask&3,y.layers.mask=E.layers.mask&5;let pe=G.parent,Me=E.cameras;k(E,pe);for(let Ie=0;Ie<Me.length;Ie++)k(Me[Ie],pe);Me.length===2?O(E,T,y):E.projectionMatrix.copy(T.projectionMatrix),Y(G,E,pe)};function Y(G,Z,ce){ce===null?G.matrix.copy(Z.matrixWorld):(G.matrix.copy(ce.matrixWorld),G.matrix.invert(),G.matrix.multiply(Z.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Sr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(G){return p[G]};let W=null;function q(G,Z){if(h=Z.getViewerPose(l||o),g=Z,h!==null){let ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let pe=!1;ce.length!==E.cameras.length&&(E.cameras.length=0,pe=!0);for(let V=0;V<ce.length;V++){let le=ce[V],re=null;if(f!==null)re=f.getViewport(le);else{let he=u.getViewSubImage(d,le);re=he.viewport,V===0&&(e.setRenderTargetTextures(_,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(_))}let fe=M[V];fe===void 0&&(fe=new kt,fe.layers.enable(V),fe.viewport=new at,M[V]=fe),fe.matrix.fromArray(le.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(le.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(re.x,re.y,re.width,re.height),V===0&&(E.matrix.copy(fe.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),pe===!0&&E.cameras.push(fe)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let V=u.getDepthInformation(ce[0]);V&&V.isValid&&V.texture&&m.init(V,s.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let V=0;V<ce.length;V++){let le=ce[V].camera;if(le){let re=p[le];re||(re=new Po,p[le]=re);let fe=u.getCameraImage(le);re.sourceTexture=fe}}}}for(let ce=0;ce<S.length;ce++){let pe=w[ce],Me=S[ce];pe!==null&&Me!==void 0&&Me.update(pe,Z,l||o)}W&&W(G,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let J=new Bd;J.setAnimationLoop(q),this.setAnimationLoop=function(G){W=G},this.dispose=function(){}}},qs=new hn,vy=new We;function yy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),b=v.envMap,_=v.envMapRotation;b&&(m.envMap.value=b,qs.copy(_),qs.x*=-1,qs.y*=-1,qs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),m.envMapRotation.value.setFromMatrix4(vy.makeRotationFromEuler(qs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _y(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,b){let _=b.program;n.uniformBlockBinding(v,_)}function l(v,b){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let S=b.program;n.updateUBOMapping(v,S);let w=e.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function h(v){let b=u();v.__bindingPointIndex=b;let _=i.createBuffer(),S=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let b=s[v.id],_=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,R=_.length;w<R;w++){let L=Array.isArray(_[w])?_[w]:[_[w]];for(let T=0,y=L.length;T<y;T++){let M=L[T];if(f(M,w,T,S)===!0){let E=M.__offset,A=Array.isArray(M.value)?M.value:[M.value],P=0;for(let D=0;D<A.length;D++){let F=A[D],I=x(F);typeof F=="number"||typeof F=="boolean"?(M.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,E+P,M.__data)):F.isMatrix3?(M.__data[0]=F.elements[0],M.__data[1]=F.elements[1],M.__data[2]=F.elements[2],M.__data[3]=0,M.__data[4]=F.elements[3],M.__data[5]=F.elements[4],M.__data[6]=F.elements[5],M.__data[7]=0,M.__data[8]=F.elements[6],M.__data[9]=F.elements[7],M.__data[10]=F.elements[8],M.__data[11]=0):(F.toArray(M.__data,P),P+=I.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,b,_,S){let w=v.value,R=b+"_"+_;if(S[R]===void 0)return typeof w=="number"||typeof w=="boolean"?S[R]=w:S[R]=w.clone(),!0;{let L=S[R];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return S[R]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(v){let b=v.uniforms,_=0,S=16;for(let R=0,L=b.length;R<L;R++){let T=Array.isArray(b[R])?b[R]:[b[R]];for(let y=0,M=T.length;y<M;y++){let E=T[y],A=Array.isArray(E.value)?E.value:[E.value];for(let P=0,D=A.length;P<D;P++){let F=A[P],I=x(F),C=_%S,N=C%I.boundary,O=C+N;_+=N,O!==0&&S-O<I.storage&&(_+=S-O),E.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=_,_+=I.storage}}}let w=_%S;return w>0&&(_+=S-w),v.__size=_,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function m(v){let b=v.target;b.removeEventListener("dispose",m);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var gl=class{constructor(e={}){let{canvas:t=od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=yt;let w=0,R=0,L=null,T=-1,y=null,M=new at,E=new at,A=null,P=new He(0),D=0,F=t.width,I=t.height,C=1,N=null,O=null,k=new at(0,0,F,I),Y=new at(0,0,F,I),W=!1,q=new Cr,J=!1,G=!1,Z=new We,ce=new H,pe=new at,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Xe(){return L===null?C:1}let V=n;function le(B,K){return t.getContext(B,K)}try{let B={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",xe,!1),V===null){let K="webgl2";if(V=le(K,B),V===null)throw le(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let re,fe,he,Te,ve,ye,qe,Ve,z,U,$,ee,_e,ie,Be,we,oe,se,Q,ae,ge,Se,be,Fe;function X(){re=new Ox(V),re.init(),Se=new my(V,re),fe=new Px(V,re,e,Se),he=new dy(V,re),fe.reversedDepthBuffer&&d&&he.buffers.depth.setReversed(!0),Te=new Hx(V),ve=new ey,ye=new py(V,re,he,ve,fe,Se,Te),qe=new Dx(_),Ve=new Bx(_),z=new Y0(V),be=new Cx(V,z),U=new zx(V,z,Te,be),$=new Gx(V,U,z,Te),Q=new Vx(V,fe,ye),we=new Lx(ve),ee=new Qv(_,qe,Ve,re,fe,be,we),_e=new yy(_,ve),ie=new ny,Be=new cy(re),se=new Rx(_,qe,Ve,he,$,f,c),oe=new uy(_,$,fe),Fe=new _y(V,Te,fe,he),ae=new Ix(V,re,Te),ge=new kx(V,re,Te),Te.programs=ee.programs,_.capabilities=fe,_.extensions=re,_.properties=ve,_.renderLists=ie,_.shadowMap=oe,_.state=he,_.info=Te}X();let me=new cu(_,V);this.xr=me,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let B=re.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=re.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(B){B!==void 0&&(C=B,this.setSize(F,I,!1))},this.getSize=function(B){return B.set(F,I)},this.setSize=function(B,K,te=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=B,I=K,t.width=Math.floor(B*C),t.height=Math.floor(K*C),te===!0&&(t.style.width=B+"px",t.style.height=K+"px"),this.setViewport(0,0,B,K)},this.getDrawingBufferSize=function(B){return B.set(F*C,I*C).floor()},this.setDrawingBufferSize=function(B,K,te){F=B,I=K,C=te,t.width=Math.floor(B*te),t.height=Math.floor(K*te),this.setViewport(0,0,B,K)},this.getCurrentViewport=function(B){return B.copy(M)},this.getViewport=function(B){return B.copy(k)},this.setViewport=function(B,K,te,ne){B.isVector4?k.set(B.x,B.y,B.z,B.w):k.set(B,K,te,ne),he.viewport(M.copy(k).multiplyScalar(C).round())},this.getScissor=function(B){return B.copy(Y)},this.setScissor=function(B,K,te,ne){B.isVector4?Y.set(B.x,B.y,B.z,B.w):Y.set(B,K,te,ne),he.scissor(E.copy(Y).multiplyScalar(C).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(B){he.setScissorTest(W=B)},this.setOpaqueSort=function(B){N=B},this.setTransparentSort=function(B){O=B},this.getClearColor=function(B){return B.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(B=!0,K=!0,te=!0){let ne=0;if(B){let j=!1;if(L!==null){let Re=L.texture.format;j=Re===Nc||Re===Fc||Re===Uc}if(j){let Re=L.texture.type,Ue=Re===di||Re===ds||Re===Ur||Re===Fr||Re===Pc||Re===Lc,ke=se.getClearColor(),Oe=se.getClearAlpha(),$e=ke.r,je=ke.g,Ye=ke.b;Ue?(g[0]=$e,g[1]=je,g[2]=Ye,g[3]=Oe,V.clearBufferuiv(V.COLOR,0,g)):(x[0]=$e,x[1]=je,x[2]=Ye,x[3]=Oe,V.clearBufferiv(V.COLOR,0,x))}else ne|=V.COLOR_BUFFER_BIT}K&&(ne|=V.DEPTH_BUFFER_BIT),te&&(ne|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),se.dispose(),ie.dispose(),Be.dispose(),ve.dispose(),qe.dispose(),Ve.dispose(),$.dispose(),be.dispose(),Fe.dispose(),ee.dispose(),me.dispose(),me.removeEventListener("sessionstart",Lt),me.removeEventListener("sessionend",ai),Wn.stop()};function Ee(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let B=Te.autoReset,K=oe.enabled,te=oe.autoUpdate,ne=oe.needsUpdate,j=oe.type;X(),Te.autoReset=B,oe.enabled=K,oe.autoUpdate=te,oe.needsUpdate=ne,oe.type=j}function xe(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function ue(B){let K=B.target;K.removeEventListener("dispose",ue),Ae(K)}function Ae(B){Ce(B),ve.remove(B)}function Ce(B){let K=ve.get(B).programs;K!==void 0&&(K.forEach(function(te){ee.releaseProgram(te)}),B.isShaderMaterial&&ee.releaseShaderCache(B))}this.renderBufferDirect=function(B,K,te,ne,j,Re){K===null&&(K=Me);let Ue=j.isMesh&&j.matrixWorld.determinant()<0,ke=um(B,K,te,ne,j);he.setMaterial(ne,Ue);let Oe=te.index,$e=1;if(ne.wireframe===!0){if(Oe=U.getWireframeAttribute(te),Oe===void 0)return;$e=2}let je=te.drawRange,Ye=te.attributes.position,ct=je.start*$e,pt=(je.start+je.count)*$e;Re!==null&&(ct=Math.max(ct,Re.start*$e),pt=Math.min(pt,(Re.start+Re.count)*$e)),Oe!==null?(ct=Math.max(ct,0),pt=Math.min(pt,Oe.count)):Ye!=null&&(ct=Math.max(ct,0),pt=Math.min(pt,Ye.count));let Ot=pt-ct;if(Ot<0||Ot===1/0)return;be.setup(j,ne,ke,te,Oe);let Tt,vt=ae;if(Oe!==null&&(Tt=z.get(Oe),vt=ge,vt.setIndex(Tt)),j.isMesh)ne.wireframe===!0?(he.setLineWidth(ne.wireframeLinewidth*Xe()),vt.setMode(V.LINES)):vt.setMode(V.TRIANGLES);else if(j.isLine){let Je=ne.linewidth;Je===void 0&&(Je=1),he.setLineWidth(Je*Xe()),j.isLineSegments?vt.setMode(V.LINES):j.isLineLoop?vt.setMode(V.LINE_LOOP):vt.setMode(V.LINE_STRIP)}else j.isPoints?vt.setMode(V.POINTS):j.isSprite&&vt.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))vt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Je=j._multiDrawStarts,Dt=j._multiDrawCounts,ft=j._multiDrawCount,Bn=Oe?z.get(Oe).bytesPerElement:1,ar=ve.get(ne).currentProgram.getUniforms();for(let On=0;On<ft;On++)ar.setValue(V,"_gl_DrawID",On),vt.render(Je[On]/Bn,Dt[On])}else if(j.isInstancedMesh)vt.renderInstances(ct,Ot,j.count);else if(te.isInstancedBufferGeometry){let Je=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Dt=Math.min(te.instanceCount,Je);vt.renderInstances(ct,Ot,Dt)}else vt.render(ct,Ot)};function Ge(B,K,te){B.transparent===!0&&B.side===en&&B.forceSinglePass===!1?(B.side=tn,B.needsUpdate=!0,_a(B,K,te),B.side=zi,B.needsUpdate=!0,_a(B,K,te),B.side=en):_a(B,K,te)}this.compile=function(B,K,te=null){te===null&&(te=B),p=Be.get(te),p.init(K),b.push(p),te.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),B!==te&&B.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let ne=new Set;return B.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Re=j.material;if(Re)if(Array.isArray(Re))for(let Ue=0;Ue<Re.length;Ue++){let ke=Re[Ue];Ge(ke,te,j),ne.add(ke)}else Ge(Re,te,j),ne.add(Re)}),p=b.pop(),ne},this.compileAsync=function(B,K,te=null){let ne=this.compile(B,K,te);return new Promise(j=>{function Re(){if(ne.forEach(function(Ue){ve.get(Ue).currentProgram.isReady()&&ne.delete(Ue)}),ne.size===0){j(B);return}setTimeout(Re,10)}re.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Ze=null;function Et(B){Ze&&Ze(B)}function Lt(){Wn.stop()}function ai(){Wn.start()}let Wn=new Bd;Wn.setAnimationLoop(Et),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(B){Ze=B,me.setAnimationLoop(B),B===null?Wn.stop():Wn.start()},me.addEventListener("sessionstart",Lt),me.addEventListener("sessionend",ai),this.render=function(B,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(K),K=me.getCamera()),B.isScene===!0&&B.onBeforeRender(_,B,K,L),p=Be.get(B,b.length),p.init(K),b.push(p),Z.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),q.setFromProjectionMatrix(Z,ui,K.reversedDepth),G=this.localClippingEnabled,J=we.init(this.clippingPlanes,G),m=ie.get(B,v.length),m.init(),v.push(m),me.enabled===!0&&me.isPresenting===!0){let Re=_.xr.getDepthSensingMesh();Re!==null&&Gl(Re,K,-1/0,_.sortObjects)}Gl(B,K,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(N,O),Ie=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Ie&&se.addToRenderList(m,B),this.info.render.frame++,J===!0&&we.beginShadows();let te=p.state.shadowsArray;oe.render(te,B,K),J===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,j=m.transmissive;if(p.setupLights(),K.isArrayCamera){let Re=K.cameras;if(j.length>0)for(let Ue=0,ke=Re.length;Ue<ke;Ue++){let Oe=Re[Ue];Ou(ne,j,B,Oe)}Ie&&se.render(B);for(let Ue=0,ke=Re.length;Ue<ke;Ue++){let Oe=Re[Ue];Bu(m,B,Oe,Oe.viewport)}}else j.length>0&&Ou(ne,j,B,K),Ie&&se.render(B),Bu(m,B,K);L!==null&&R===0&&(ye.updateMultisampleRenderTarget(L),ye.updateRenderTargetMipmap(L)),B.isScene===!0&&B.onAfterRender(_,B,K),be.resetDefaultState(),T=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],J===!0&&we.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Gl(B,K,te,ne){if(B.visible===!1)return;if(B.layers.test(K.layers)){if(B.isGroup)te=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(K);else if(B.isLight)p.pushLight(B),B.castShadow&&p.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||q.intersectsSprite(B)){ne&&pe.setFromMatrixPosition(B.matrixWorld).applyMatrix4(Z);let Ue=$.update(B),ke=B.material;ke.visible&&m.push(B,Ue,ke,te,pe.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||q.intersectsObject(B))){let Ue=$.update(B),ke=B.material;if(ne&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),pe.copy(B.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),pe.copy(Ue.boundingSphere.center)),pe.applyMatrix4(B.matrixWorld).applyMatrix4(Z)),Array.isArray(ke)){let Oe=Ue.groups;for(let $e=0,je=Oe.length;$e<je;$e++){let Ye=Oe[$e],ct=ke[Ye.materialIndex];ct&&ct.visible&&m.push(B,Ue,ct,te,pe.z,Ye)}}else ke.visible&&m.push(B,Ue,ke,te,pe.z,null)}}let Re=B.children;for(let Ue=0,ke=Re.length;Ue<ke;Ue++)Gl(Re[Ue],K,te,ne)}function Bu(B,K,te,ne){let j=B.opaque,Re=B.transmissive,Ue=B.transparent;p.setupLightsView(te),J===!0&&we.setGlobalState(_.clippingPlanes,te),ne&&he.viewport(M.copy(ne)),j.length>0&&ya(j,K,te),Re.length>0&&ya(Re,K,te),Ue.length>0&&ya(Ue,K,te),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Ou(B,K,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new Ln(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Ri:di,minFilter:Pt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let Re=p.state.transmissionRenderTarget[ne.id],Ue=ne.viewport||M;Re.setSize(Ue.z*_.transmissionResolutionScale,Ue.w*_.transmissionResolutionScale);let ke=_.getRenderTarget(),Oe=_.getActiveCubeFace(),$e=_.getActiveMipmapLevel();_.setRenderTarget(Re),_.getClearColor(P),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear(),Ie&&se.render(te);let je=_.toneMapping;_.toneMapping=Xi;let Ye=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),J===!0&&we.setGlobalState(_.clippingPlanes,ne),ya(B,te,ne),ye.updateMultisampleRenderTarget(Re),ye.updateRenderTargetMipmap(Re),re.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let pt=0,Ot=K.length;pt<Ot;pt++){let Tt=K[pt],vt=Tt.object,Je=Tt.geometry,Dt=Tt.material,ft=Tt.group;if(Dt.side===en&&vt.layers.test(ne.layers)){let Bn=Dt.side;Dt.side=tn,Dt.needsUpdate=!0,zu(vt,te,ne,Je,Dt,ft),Dt.side=Bn,Dt.needsUpdate=!0,ct=!0}}ct===!0&&(ye.updateMultisampleRenderTarget(Re),ye.updateRenderTargetMipmap(Re))}_.setRenderTarget(ke,Oe,$e),_.setClearColor(P,D),Ye!==void 0&&(ne.viewport=Ye),_.toneMapping=je}function ya(B,K,te){let ne=K.isScene===!0?K.overrideMaterial:null;for(let j=0,Re=B.length;j<Re;j++){let Ue=B[j],ke=Ue.object,Oe=Ue.geometry,$e=Ue.group,je=Ue.material;je.allowOverride===!0&&ne!==null&&(je=ne),ke.layers.test(te.layers)&&zu(ke,K,te,Oe,je,$e)}}function zu(B,K,te,ne,j,Re){B.onBeforeRender(_,K,te,ne,j,Re),B.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),j.onBeforeRender(_,K,te,ne,B,Re),j.transparent===!0&&j.side===en&&j.forceSinglePass===!1?(j.side=tn,j.needsUpdate=!0,_.renderBufferDirect(te,K,ne,j,B,Re),j.side=zi,j.needsUpdate=!0,_.renderBufferDirect(te,K,ne,j,B,Re),j.side=en):_.renderBufferDirect(te,K,ne,j,B,Re),B.onAfterRender(_,K,te,ne,j,Re)}function _a(B,K,te){K.isScene!==!0&&(K=Me);let ne=ve.get(B),j=p.state.lights,Re=p.state.shadowsArray,Ue=j.state.version,ke=ee.getParameters(B,j.state,Re,K,te),Oe=ee.getProgramCacheKey(ke),$e=ne.programs;ne.environment=B.isMeshStandardMaterial?K.environment:null,ne.fog=K.fog,ne.envMap=(B.isMeshStandardMaterial?Ve:qe).get(B.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&B.envMap===null?K.environmentRotation:B.envMapRotation,$e===void 0&&(B.addEventListener("dispose",ue),$e=new Map,ne.programs=$e);let je=$e.get(Oe);if(je!==void 0){if(ne.currentProgram===je&&ne.lightsStateVersion===Ue)return Hu(B,ke),je}else ke.uniforms=ee.getUniforms(B),B.onBeforeCompile(ke,_),je=ee.acquireProgram(ke,Oe),$e.set(Oe,je),ne.uniforms=ke.uniforms;let Ye=ne.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Ye.clippingPlanes=we.uniform),Hu(B,ke),ne.needsLights=dm(B),ne.lightsStateVersion=Ue,ne.needsLights&&(Ye.ambientLightColor.value=j.state.ambient,Ye.lightProbe.value=j.state.probe,Ye.directionalLights.value=j.state.directional,Ye.directionalLightShadows.value=j.state.directionalShadow,Ye.spotLights.value=j.state.spot,Ye.spotLightShadows.value=j.state.spotShadow,Ye.rectAreaLights.value=j.state.rectArea,Ye.ltc_1.value=j.state.rectAreaLTC1,Ye.ltc_2.value=j.state.rectAreaLTC2,Ye.pointLights.value=j.state.point,Ye.pointLightShadows.value=j.state.pointShadow,Ye.hemisphereLights.value=j.state.hemi,Ye.directionalShadowMap.value=j.state.directionalShadowMap,Ye.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ye.spotShadowMap.value=j.state.spotShadowMap,Ye.spotLightMatrix.value=j.state.spotLightMatrix,Ye.spotLightMap.value=j.state.spotLightMap,Ye.pointShadowMap.value=j.state.pointShadowMap,Ye.pointShadowMatrix.value=j.state.pointShadowMatrix),ne.currentProgram=je,ne.uniformsList=null,je}function ku(B){if(B.uniformsList===null){let K=B.currentProgram.getUniforms();B.uniformsList=zr.seqWithValue(K.seq,B.uniforms)}return B.uniformsList}function Hu(B,K){let te=ve.get(B);te.outputColorSpace=K.outputColorSpace,te.batching=K.batching,te.batchingColor=K.batchingColor,te.instancing=K.instancing,te.instancingColor=K.instancingColor,te.instancingMorph=K.instancingMorph,te.skinning=K.skinning,te.morphTargets=K.morphTargets,te.morphNormals=K.morphNormals,te.morphColors=K.morphColors,te.morphTargetsCount=K.morphTargetsCount,te.numClippingPlanes=K.numClippingPlanes,te.numIntersection=K.numClipIntersection,te.vertexAlphas=K.vertexAlphas,te.vertexTangents=K.vertexTangents,te.toneMapping=K.toneMapping}function um(B,K,te,ne,j){K.isScene!==!0&&(K=Me),ye.resetTextureUnits();let Re=K.fog,Ue=ne.isMeshStandardMaterial?K.environment:null,ke=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ls,Oe=(ne.isMeshStandardMaterial?Ve:qe).get(ne.envMap||Ue),$e=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,je=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ye=!!te.morphAttributes.position,ct=!!te.morphAttributes.normal,pt=!!te.morphAttributes.color,Ot=Xi;ne.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ot=_.toneMapping);let Tt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,vt=Tt!==void 0?Tt.length:0,Je=ve.get(ne),Dt=p.state.lights;if(J===!0&&(G===!0||B!==y)){let xn=B===y&&ne.id===T;we.setState(ne,B,xn)}let ft=!1;ne.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Dt.state.version||Je.outputColorSpace!==ke||j.isBatchedMesh&&Je.batching===!1||!j.isBatchedMesh&&Je.batching===!0||j.isBatchedMesh&&Je.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Je.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Je.instancing===!1||!j.isInstancedMesh&&Je.instancing===!0||j.isSkinnedMesh&&Je.skinning===!1||!j.isSkinnedMesh&&Je.skinning===!0||j.isInstancedMesh&&Je.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Je.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Je.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Je.instancingMorph===!1&&j.morphTexture!==null||Je.envMap!==Oe||ne.fog===!0&&Je.fog!==Re||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==we.numPlanes||Je.numIntersection!==we.numIntersection)||Je.vertexAlphas!==$e||Je.vertexTangents!==je||Je.morphTargets!==Ye||Je.morphNormals!==ct||Je.morphColors!==pt||Je.toneMapping!==Ot||Je.morphTargetsCount!==vt)&&(ft=!0):(ft=!0,Je.__version=ne.version);let Bn=Je.currentProgram;ft===!0&&(Bn=_a(ne,K,j));let ar=!1,On=!1,ro=!1,Ut=Bn.getUniforms(),Xn=Je.uniforms;if(he.useProgram(Bn.program)&&(ar=!0,On=!0,ro=!0),ne.id!==T&&(T=ne.id,On=!0),ar||y!==B){he.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),Ut.setValue(V,"projectionMatrix",B.projectionMatrix),Ut.setValue(V,"viewMatrix",B.matrixWorldInverse);let In=Ut.map.cameraPosition;In!==void 0&&In.setValue(V,ce.setFromMatrixPosition(B.matrixWorld)),fe.logarithmicDepthBuffer&&Ut.setValue(V,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Ut.setValue(V,"isOrthographic",B.isOrthographicCamera===!0),y!==B&&(y=B,On=!0,ro=!0)}if(j.isSkinnedMesh){Ut.setOptional(V,j,"bindMatrix"),Ut.setOptional(V,j,"bindMatrixInverse");let xn=j.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Ut.setValue(V,"boneTexture",xn.boneTexture,ye))}j.isBatchedMesh&&(Ut.setOptional(V,j,"batchingTexture"),Ut.setValue(V,"batchingTexture",j._matricesTexture,ye),Ut.setOptional(V,j,"batchingIdTexture"),Ut.setValue(V,"batchingIdTexture",j._indirectTexture,ye),Ut.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&Ut.setValue(V,"batchingColorTexture",j._colorsTexture,ye));let qn=te.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&Q.update(j,te,Bn),(On||Je.receiveShadow!==j.receiveShadow)&&(Je.receiveShadow=j.receiveShadow,Ut.setValue(V,"receiveShadow",j.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Xn.envMap.value=Oe,Xn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&K.environment!==null&&(Xn.envMapIntensity.value=K.environmentIntensity),On&&(Ut.setValue(V,"toneMappingExposure",_.toneMappingExposure),Je.needsLights&&fm(Xn,ro),Re&&ne.fog===!0&&_e.refreshFogUniforms(Xn,Re),_e.refreshMaterialUniforms(Xn,ne,C,I,p.state.transmissionRenderTarget[B.id]),zr.upload(V,ku(Je),Xn,ye)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(zr.upload(V,ku(Je),Xn,ye),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Ut.setValue(V,"center",j.center),Ut.setValue(V,"modelViewMatrix",j.modelViewMatrix),Ut.setValue(V,"normalMatrix",j.normalMatrix),Ut.setValue(V,"modelMatrix",j.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let xn=ne.uniformsGroups;for(let In=0,Wl=xn.length;In<Wl;In++){let bs=xn[In];Fe.update(bs,Bn),Fe.bind(bs,Bn)}}return Bn}function fm(B,K){B.ambientLightColor.needsUpdate=K,B.lightProbe.needsUpdate=K,B.directionalLights.needsUpdate=K,B.directionalLightShadows.needsUpdate=K,B.pointLights.needsUpdate=K,B.pointLightShadows.needsUpdate=K,B.spotLights.needsUpdate=K,B.spotLightShadows.needsUpdate=K,B.rectAreaLights.needsUpdate=K,B.hemisphereLights.needsUpdate=K}function dm(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(B,K,te){let ne=ve.get(B);ne.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),ve.get(B.texture).__webglTexture=K,ve.get(B.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:te,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,K){let te=ve.get(B);te.__webglFramebuffer=K,te.__useDefaultFramebuffer=K===void 0};let pm=V.createFramebuffer();this.setRenderTarget=function(B,K=0,te=0){L=B,w=K,R=te;let ne=!0,j=null,Re=!1,Ue=!1;if(B){let Oe=ve.get(B);if(Oe.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(V.FRAMEBUFFER,null),ne=!1;else if(Oe.__webglFramebuffer===void 0)ye.setupRenderTarget(B);else if(Oe.__hasExternalTextures)ye.rebindTextures(B,ve.get(B.texture).__webglTexture,ve.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let Ye=B.depthTexture;if(Oe.__boundDepthTexture!==Ye){if(Ye!==null&&ve.has(Ye)&&(B.width!==Ye.image.width||B.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(B)}}let $e=B.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ue=!0);let je=ve.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(je[K])?j=je[K][te]:j=je[K],Re=!0):B.samples>0&&ye.useMultisampledRTT(B)===!1?j=ve.get(B).__webglMultisampledFramebuffer:Array.isArray(je)?j=je[te]:j=je,M.copy(B.viewport),E.copy(B.scissor),A=B.scissorTest}else M.copy(k).multiplyScalar(C).floor(),E.copy(Y).multiplyScalar(C).floor(),A=W;if(te!==0&&(j=pm),he.bindFramebuffer(V.FRAMEBUFFER,j)&&ne&&he.drawBuffers(B,j),he.viewport(M),he.scissor(E),he.setScissorTest(A),Re){let Oe=ve.get(B.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+K,Oe.__webglTexture,te)}else if(Ue){let Oe=K;for(let $e=0;$e<B.textures.length;$e++){let je=ve.get(B.textures[$e]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+$e,je.__webglTexture,te,Oe)}}else if(B!==null&&te!==0){let Oe=ve.get(B.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Oe.__webglTexture,te)}T=-1},this.readRenderTargetPixels=function(B,K,te,ne,j,Re,Ue,ke=0){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ve.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe){he.bindFramebuffer(V.FRAMEBUFFER,Oe);try{let $e=B.textures[ke],je=$e.format,Ye=$e.type;if(!fe.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=B.width-ne&&te>=0&&te<=B.height-j&&(B.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ke),V.readPixels(K,te,ne,j,Se.convert(je),Se.convert(Ye),Re))}finally{let $e=L!==null?ve.get(L).__webglFramebuffer:null;he.bindFramebuffer(V.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(B,K,te,ne,j,Re,Ue,ke=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ve.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe)if(K>=0&&K<=B.width-ne&&te>=0&&te<=B.height-j){he.bindFramebuffer(V.FRAMEBUFFER,Oe);let $e=B.textures[ke],je=$e.format,Ye=$e.type;if(!fe.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ct),V.bufferData(V.PIXEL_PACK_BUFFER,Re.byteLength,V.STREAM_READ),B.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ke),V.readPixels(K,te,ne,j,Se.convert(je),Se.convert(Ye),0);let pt=L!==null?ve.get(L).__webglFramebuffer:null;he.bindFramebuffer(V.FRAMEBUFFER,pt);let Ot=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await ad(V,Ot,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ct),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Re),V.deleteBuffer(ct),V.deleteSync(Ot),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,K=null,te=0){let ne=Math.pow(2,-te),j=Math.floor(B.image.width*ne),Re=Math.floor(B.image.height*ne),Ue=K!==null?K.x:0,ke=K!==null?K.y:0;ye.setTexture2D(B,0),V.copyTexSubImage2D(V.TEXTURE_2D,te,0,0,Ue,ke,j,Re),he.unbindTexture()};let mm=V.createFramebuffer(),gm=V.createFramebuffer();this.copyTextureToTexture=function(B,K,te=null,ne=null,j=0,Re=null){Re===null&&(j!==0?(wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Re=j,j=0):Re=0);let Ue,ke,Oe,$e,je,Ye,ct,pt,Ot,Tt=B.isCompressedTexture?B.mipmaps[Re]:B.image;if(te!==null)Ue=te.max.x-te.min.x,ke=te.max.y-te.min.y,Oe=te.isBox3?te.max.z-te.min.z:1,$e=te.min.x,je=te.min.y,Ye=te.isBox3?te.min.z:0;else{let qn=Math.pow(2,-j);Ue=Math.floor(Tt.width*qn),ke=Math.floor(Tt.height*qn),B.isDataArrayTexture?Oe=Tt.depth:B.isData3DTexture?Oe=Math.floor(Tt.depth*qn):Oe=1,$e=0,je=0,Ye=0}ne!==null?(ct=ne.x,pt=ne.y,Ot=ne.z):(ct=0,pt=0,Ot=0);let vt=Se.convert(K.format),Je=Se.convert(K.type),Dt;K.isData3DTexture?(ye.setTexture3D(K,0),Dt=V.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(ye.setTexture2DArray(K,0),Dt=V.TEXTURE_2D_ARRAY):(ye.setTexture2D(K,0),Dt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);let ft=V.getParameter(V.UNPACK_ROW_LENGTH),Bn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ar=V.getParameter(V.UNPACK_SKIP_PIXELS),On=V.getParameter(V.UNPACK_SKIP_ROWS),ro=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Tt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Tt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,$e),V.pixelStorei(V.UNPACK_SKIP_ROWS,je),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ye);let Ut=B.isDataArrayTexture||B.isData3DTexture,Xn=K.isDataArrayTexture||K.isData3DTexture;if(B.isDepthTexture){let qn=ve.get(B),xn=ve.get(K),In=ve.get(qn.__renderTarget),Wl=ve.get(xn.__renderTarget);he.bindFramebuffer(V.READ_FRAMEBUFFER,In.__webglFramebuffer),he.bindFramebuffer(V.DRAW_FRAMEBUFFER,Wl.__webglFramebuffer);for(let bs=0;bs<Oe;bs++)Ut&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ve.get(B).__webglTexture,j,Ye+bs),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ve.get(K).__webglTexture,Re,Ot+bs)),V.blitFramebuffer($e,je,Ue,ke,ct,pt,Ue,ke,V.DEPTH_BUFFER_BIT,V.NEAREST);he.bindFramebuffer(V.READ_FRAMEBUFFER,null),he.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||B.isRenderTargetTexture||ve.has(B)){let qn=ve.get(B),xn=ve.get(K);he.bindFramebuffer(V.READ_FRAMEBUFFER,mm),he.bindFramebuffer(V.DRAW_FRAMEBUFFER,gm);for(let In=0;In<Oe;In++)Ut?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qn.__webglTexture,j,Ye+In):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,qn.__webglTexture,j),Xn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xn.__webglTexture,Re,Ot+In):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xn.__webglTexture,Re),j!==0?V.blitFramebuffer($e,je,Ue,ke,ct,pt,Ue,ke,V.COLOR_BUFFER_BIT,V.NEAREST):Xn?V.copyTexSubImage3D(Dt,Re,ct,pt,Ot+In,$e,je,Ue,ke):V.copyTexSubImage2D(Dt,Re,ct,pt,$e,je,Ue,ke);he.bindFramebuffer(V.READ_FRAMEBUFFER,null),he.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Xn?B.isDataTexture||B.isData3DTexture?V.texSubImage3D(Dt,Re,ct,pt,Ot,Ue,ke,Oe,vt,Je,Tt.data):K.isCompressedArrayTexture?V.compressedTexSubImage3D(Dt,Re,ct,pt,Ot,Ue,ke,Oe,vt,Tt.data):V.texSubImage3D(Dt,Re,ct,pt,Ot,Ue,ke,Oe,vt,Je,Tt):B.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Re,ct,pt,Ue,ke,vt,Je,Tt.data):B.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Re,ct,pt,Tt.width,Tt.height,vt,Tt.data):V.texSubImage2D(V.TEXTURE_2D,Re,ct,pt,Ue,ke,vt,Je,Tt);V.pixelStorei(V.UNPACK_ROW_LENGTH,ft),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Bn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ar),V.pixelStorei(V.UNPACK_SKIP_ROWS,On),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ro),Re===0&&K.generateMipmaps&&V.generateMipmap(Dt),he.unbindTexture()},this.initRenderTarget=function(B){ve.get(B).__webglFramebuffer===void 0&&ye.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?ye.setTextureCube(B,0):B.isData3DTexture?ye.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?ye.setTexture2DArray(B,0):ye.setTexture2D(B,0),he.unbindTexture()},this.resetState=function(){w=0,R=0,L=null,he.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function My(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=71261;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=h=>h*h*(3-2*h),o=h=>Math.min(255,Math.max(0,Math.round(h*255))),a=new Float32Array(512),c=new Uint16Array(512);for(let h=4,u=.23;h<=512;h*=2,u*=.74){let d=new Float32Array(h*h);for(let f=0;f<d.length;++f)d[f]=s()*2-1;for(let f=0;f<512;++f){let g=f*h/512;c[f]=Math.floor(g),a[f]=r(g-c[f])}for(let f=0;f<512;++f){let g=c[f]*h,x=(g+h)%d.length,m=a[f];for(let p=0;p<512;++p){let v=c[p],b=v+1&h-1,_=a[p],S=d[g+v]*(1-_)+d[g+b]*_,w=d[x+v]*(1-_)+d[x+b]*_;e[f*512+p]+=u*(S+(w-S)*m)}}}for(let h=0;h<e.length;++h){t[h*4]=o(e[h]+.5);let u=h+41&511,d=Math.floor(h/512)+173&511;t[h*4+1]=o(e[d*512+u]+.5),t[h*4+2]=o(s()),t[h*4+3]=o(s())}let l=new Gt(t,512,512);return l.wrapS=l.wrapT=It,l.magFilter=_t,l.minFilter=Pt,l.generateMipmaps=!0,l.needsUpdate=!0,l}var by=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,Ey=`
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
`;function vl(i){let e={weather:{value:My()},seconds:{value:0}},t=new ze(new gt(2,2),new Rt({uniforms:e,vertexShader:by,fragmentShader:Ey,depthWrite:!1}));return t.name="Orbital sunrise",t.frustumCulled=!1,t.renderOrder=1e3,i.add(t),{update(n){Number.isFinite(n)&&(e.seconds.value=n)}}}function xt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Qe,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Vd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=Vd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Vd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new et(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Yi=Math.PI*2,Vr=461329,ea=1579814,hu=662328,yl=1127786,pn=15115087,gi=16764291,mi=9391138,Qo=4275002,_l=2301730,ta=15125937;function Js(i){let e=new Map;function t(c,l,h,u=0,d=0,f=0){let g=h.index?h.toNonIndexed():h;g.translate(u,d,f);let x=g.attributes.position,m=new He(l),p=new Float32Array(x.count*3),v=new Float32Array(x.count*2);for(let b=0;b<x.count;b++)m.toArray(p,3*b),v[b*2]=(x.getX(b)+x.getZ(b)*.38)/95,v[b*2+1]=(x.getY(b)+x.getZ(b)*.19)/95;g.setAttribute("color",new et(p,3)),g.setAttribute("uv",new et(v,2)),e.has(c)||e.set(c,[]),e.get(c).push(g)}function n(c,l,h,u,d,f){let g=new ut(h.map(([x,m])=>new de(x,m)));t(c,l,new qt(g,{depth:d,bevelEnabled:f>0,bevelSegments:3,bevelThickness:f,bevelSize:f}),0,0,u-d-f)}function s(c,l,h,u,d=8){let f=new Dn(h.map(g=>new H(...g)));t(c,l,new bn(f,(h.length-1)*5,u,d))}function r(c,l,h,u,d,f,g,x=f,m=40){let p=new St(f,x,g,m).rotateX(Math.PI/2);t(c,l,p,h,u,d-g/2)}function o(c,l,h,u,d,f,g){t(c,l,new Zt(f,g,8,f>25?56:28),h,u,d)}function a(c=!1){for(let[l,h]of e){let u=xt(h),d=new ze(u,l);if(i.add(d),c){let f=d.clone();f.scale.x=-1,i.add(f)}}e.clear()}return{cast:t,plate:n,wire:s,disc:r,rim:o,finish:a}}function Wd(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d");if(!n)throw new Error("Cockpit instruments require Canvas 2D.");e(n);let s=new un(t);return s.colorSpace=yt,s.anisotropy=4,s}function Sy(){let i=Wd(256,t=>{let n=t.createImageData(256,256),s=314;for(let r=0;r<n.data.length;r+=4){s=Math.imul(s,1664525)+1013904223>>>0;let o=209+(s>>>27)+((r/4+(r>>10))%5<2?15:0);n.data[r]=n.data[r+1]=n.data[r+2]=o,n.data[r+3]=255}t.putImageData(n,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let r=0;r<=256;r+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*Yi/16,l=a%2?22:32;t.lineTo(r+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});i.wrapS=i.wrapT=It;let e=(t,n,s)=>new Ke({vertexColors:!0,metalness:t,roughness:n,...s});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:i}),glove:e(.05,.71,{map:i,bumpMap:i,bumpScale:.0011}),edge:new mt({vertexColors:!0,color:new He(1.6,1.6,1.6)}),lamp:new mt({vertexColors:!0})}}function Xd(i,e,t,n,s,r,o){for(let a=0;a<2;a++){let c=[];for(let h=0;h<8;h++){let u=h*Yi/8,d=u+(a?1:-1)*Yi/16,f=r*(h%2?.74:1),g=[f*Math.cos(u),f*Math.sin(u),0],x=[r*.29*Math.cos(d),r*.29*Math.sin(d),.4];c.push(0,0,r*.26,...a?g:x,...a?x:g)}let l=new Qe;l.setAttribute("position",new Pe(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),i.cast(e,a?gi:pn,l,t,n,s)}}function wy(i,{metal:e,shell:t,edge:n}){let s=Js(i),r=x=>[...x.slice(1).reverse().map(([m,p])=>[-m,p]),...x],o=x=>new Us(r(x).map(([m,p])=>new de(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[x,m,p,v]of[[a,-27,hu,7],[c,-15,ta,7]]){let b=o(x);s.plate(t,p,[...b,[-b[0][0],-1500],[b[0][0],-1500]],m,16,v)}let h=o(c).map(([x,m])=>[x*.944,m-12]);s.plate(t,ea,[...h,[980,-1300],[-980,-1300]],0,21,5);let u=o(l).map(([x,m])=>[x*.94,m-3]);s.plate(t,395535,[...u,[840,-1250],[-840,-1250]],6,10,3);for(let[x,m,p,v,b,_]of[[a,0,-22,10,Vr,t],[a,4,-14,2.7,gi,e],[a,6,-12,.95,9951231,n],[a,-5,-13,2.3,mi,e],[c,3,-9,3.4,pn,e],[c,5,-7,1.25,gi,e],[l,4,6,4,ea,e],[l,0,9,1.1,mi,e]])s.wire(_,b,r(x).map(([S,w])=>[S,w+m,p]),v);s.wire(e,pn,r(c).map(([x,m])=>[.944*x,m-12,2]),2.4),s.finish();let d=Js(i),f=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];d.plate(t,hu,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[x,m,p,v,b]of[[24,-29,25,ea,t],[15,-14,13,mi,e],[10,-8,8,ta,t],[1,-5,3,gi,e],[0,-2,1,10344186,n],[20,-4,2,pn,e],[39,-9,4,mi,e]])d.wire(b,v,f.map(([_,S],w)=>[_+x*Math.min(1,w/3),S,m-(w===0?32:0)]),p);d.wire(e,mi,g.map(([x,m])=>[x+18,m,-17]),12),d.wire(e,gi,g.map(([x,m])=>[x+16,m,-6]),3),d.wire(e,pn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),d.disc(e,pn,702,-71,0,4,8,5,12),d.finish(!0)}function Gd(i){let e=i==="attitude",t=i==="trim",n=Wd(512,s=>{s.translate(256,256);let r=s.createRadialGradient(0,0,3,0,0,256);if(r.addColorStop(0,e?"#ffc36a":"#20334a"),r.addColorStop(.24,e?"#6ab6e0":"#182c44"),r.addColorStop(.7,e?"#17497d":"#101929"),r.addColorStop(1,"#03050a"),s.fillStyle=r,s.fillRect(-256,-256,512,512),e){let c=s.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),s.fillStyle=c,s.fillRect(-256,0,512,256),s.fillStyle="#ffc466",s.fillRect(-256,-4,512,8),s.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let h=l%2?34:74;s.fillRect(-h/2,52*l,h,3)}}if(t){s.strokeStyle="#ffab40",s.lineWidth=17,s.shadowBlur=20,s.shadowColor="#fa661c",s.beginPath(),s.arc(0,6,148,Math.PI,Yi),s.stroke(),s.fillStyle="#ffcc74",s.fillRect(-208,5,416,9),s.beginPath(),s.moveTo(0,24),s.lineTo(-48,122),s.lineTo(0,99),s.lineTo(48,122),s.fill();return}let o=e?36:60;s.textAlign="center",s.textBaseline="middle",s.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*Yi/o,h=c%(e?3:5)===0;!e&&c>25&&c<35||(s.fillStyle=h?"#ffd486":"#d99b50",s.save(),s.rotate(l),s.fillRect(h?-3:-1.5,-238,h?6:3,h?31:13),s.restore(),!e&&h&&s.fillText(String((c+25)%60/5*(i==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(s.font="bold 26px monospace",s.fillStyle="#e0ad66",s.fillText(i==="brake"?"BRK %":"G",0,126));let a=s.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),s.fillStyle=a,s.fillRect(-256,-256,512,512)});return new mt({map:n,color:new He(1.65,1.65,1.65)})}function Ty(i,{metal:e,shell:t,edge:n,lamp:s}){let r=Js(i),o=Gd("trim");function a(p,v,b,_){r.disc(t,Vr,v,b,7,_+7,9,_+10),r.disc(e,mi,v,b,12,_+4,6,_+7),r.rim(e,gi,v,b,12,_+3,2.3),r.rim(e,Vr,v,b,13,_,1.55);let S=new ze(new Ds(_,64),p==="trim"?o:Gd(p));return S.position.set(v,b,12.5),i.add(S),S}let c=a("attitude",0,-206,61);r.wire(n,16297536,[[-55,-206,14],[55,-206,14]],1.45),r.plate(n,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),r.plate(e,pn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),h=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let v of[76,217])for(let b of[v===76?-155:-172,-265])r.disc(e,mi,p*v,b,5,4.3,5,5,12),r.disc(e,Vr,p*v,b,5.4,2,1,2,6)}r.finish();let u=new lt,d=Js(u);d.plate(n,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),d.disc(e,gi,0,0,4,4,3,5,16),d.finish();let f=u.clone();u.position.copy(l.position),f.position.copy(h.position),i.add(u,f);let g=Js(i),x=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,mi,x,12,18,5),g.plate(e,gi,x,14,5,3),g.plate(t,ea,x,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,pn,m,12,16,5),g.plate(t,yl,m,14,4,2);for(let p=0;p<3;p++){let v=364+28*p;g.disc(e,Vr,v,-313,19,12,4,13,24),g.rim(e,pn,v,-313,19,9.5,1.8),g.cast(s,16777215,new Yt(8,16,10).scale(1,1,.49),v,-313,19)}for(let[p,v,b]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,Vr,p,v,b+2,20,3,21),g.disc(e,mi,p,v,b+12,16,10,18);for(let _=0;_<20;_++){let S=Yi*_/20;g.cast(e,pn,new tt(1.6,1.6,9).rotateZ(S),p+16.6*Math.cos(S),v+16.6*Math.sin(S),b+7)}g.rim(e,gi,p,v,b+12,15.5,1.4),g.disc(e,pn,p,v,b+12.5,14.3,2),g.wire(e,mi,[[p-5,v+12,b+13],[p-2,v+5,b+13]],1)}return g.finish(!0),{needle:u,second:f,horizon:c}}function Ay(i,{glove:e,metal:t}){let n=new H(278,42,10),s=new H(.61,-.51,.67).normalize(),r=new H(-.46,.65,.86).projectOnPlane(s).normalize(),o=new H().crossVectors(s,r),a=new We().makeBasis(o,s,r).setPosition(n),c=(m,p,v=0)=>new H(Math.sin(v)*p,m,Math.cos(v)*p).applyMatrix4(a);function l(m,p,v,b=0,_=Yi){let S=v.map(([R,L])=>new de(L,R)),w=new fi(S,Math.ceil(32*_/Yi),b,_);i.cast(m,p,w.applyMatrix4(a))}let h=(m,p,v)=>i.wire(t,pn,m.map(([b,_])=>c(b,_,p).toArray()),v,6);l(e,Qo,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let d=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,ta,d,-.44,.97);for(let m of[-.44,.53])h(d,m,1.25);l(e,ta,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,hu,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])l(t,pn,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let f=c(103,50.5);Xd(i,t,f.x,f.y,f.z,14,new Ht().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,g);for(let m of[-.4,-.32])h(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,v=213+m*4,b=[12.8,13,12.2,10.5][m],_=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[v+5,p-1,-22],[v,p-4,-7],[v+4,p-8,7]];i.wire(e,_l,_,b,12),i.cast(e,Qo,new Yt(b,12,8).scale(1,.98,1.2),..._[5]),i.wire(e,Qo,_.slice(1,5),b+.7,10)}let x=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];i.wire(e,_l,x,16,14),i.wire(e,Qo,x.slice(1,4),17.2,14),i.cast(e,Qo,new Yt(15.9,16,12),...x[4]),i.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function Ry(i,e){let{shell:t,glove:n,metal:s}=e,r=Js(i);r.plate(t,ea,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),r.disc(s,mi,0,0,7,59,41,56),r.disc(t,yl,0,0,21,51,15,60),r.rim(s,pn,0,0,21,48.5,4.4),r.disc(n,_l,0,0,22,44,6),r.rim(s,gi,0,0,22,43,1.3),Xd(r,s,0,0,23,32),r.finish();let o=Js(i),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(n,_l,a,2,20,9),o.plate(s,pn,a,8,5,5),o.plate(t,yl,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(s,pn,c,13,3,3),o.plate(n,7558212,c,15,3,1),o.wire(n,ta,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(s,gi,new Yt(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,yl,new Yt(20,24,12).scale(1,.42,.76),234,98,-2),Ay(o,e),o.finish(!0)}function qd(i){let e=new lt;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new lt;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let n=Sy();wy(e,n);let s=Ty(e,n);Ry(t,n),i.add(e);function r(o,a,c){let l=it.clamp(a,-1,1);t.rotation.z=-.245*l,s.horizon.rotation.z=.38*l,s.needle.rotation.z=(c?-1:1)*Yi*25/60,s.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?n.lamp.color.setRGB(5.6,2.25,.32):n.lamp.color.setRGB(.95,.23,.012)}return r(0,0,!1),{update:r}}var Gr=Math.PI*2,ia=(i,e,t)=>new H(i,e,t),Zi=(i,e=.54,t=.31)=>new Ke({color:i,metalness:e,roughness:t}),na=i=>new mt({color:i,toneMapped:!1}),uu=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function sa(i,e){let t=e<.5?0:3,n=e*2-t/3,s=1-n;return s*s*s*i[t]+3*s*n*(s*i[t+1]+n*i[t+2])+n*n*n*i[t+3]}function Cy(i,e,t){let[n,s,r]=uu[e],o=[],a=[],c=[],l=[],h=t?[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0]:Array.from({length:11},(x,m)=>m/10),u=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053],d=t?24:40,f=h.length-1;for(let x=0;x<=d;x++){let m=x/d,p=sa(n,m),v=sa(s,m),b=sa(r,m),_=-.155-.042*e-.115*Math.sin(m*Math.PI)+.235*m*m;for(let S=0;S<=f;S++){let w=h[S],R=S>10?-.16:.24,L=(v-b)*(R*Math.sin(Math.PI*w)-.11*w);t&&new He(u[S]).toArray(l,l.length);let T=o.length/3;if(o.push(i*p,it.lerp(v,b,w),_+L),a.push(m,w),x<d&&S<f){let y=T+f+1;c.push(T,T+1,y,y,T+1,y+1)}}}let g=new Qe;return g.setAttribute("position",new Pe(o,3)),g.setAttribute("uv",new Pe(a,2)),t&&g.setAttribute("color",new Pe(l,3)),g.setIndex(c),g.computeVertexNormals(),g}function Iy(){return new Rt({transparent:!0,depthWrite:!1,side:en,forceSinglePass:!0,vertexShader:`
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
      }`})}function Py(i,e,t,n){let o=[0,.015,.035,.09,.47,.85,.97,1],a=[2169888,16171393,10717554,5392726,9993833,11834488,6706509,1580843],c=new et(new Float32Array(120*o.length*3),3);c.setUsage(Ko);let l=[],h=[];for(let x=0;x<8;x++)for(let m=0;m<=14;m++)for(let p=0;p<o.length;p++){let v=l.length/3,b=v+o.length,_=new He(a[p]).multiplyScalar(.62+.38*Math.sin(Math.PI*m/14));l.push(_.r,_.g,_.b),m<14&&p<o.length-1&&h.push(v,b,v+1,v+1,b,b+1)}let u=new Qe;u.setIndex(h),u.setAttribute("position",c),u.setAttribute("color",new Pe(l,3)),u.boundingSphere=new Si(ia(0,0,0),.36);let d=Zi(16777215,.61,.37);d.side=en,d.vertexColors=!0;let f=new ze(u,d);f.position.set(e,t,.099),i.add(f);let g=0;return(x,m)=>{if(g===x)return;g=!g||Math.abs(x-g)<3e-4?x:it.lerp(g,x,m);let p=0;for(let v=0;v<8;v++)for(let b=0;b<=14;b++){let _=it.lerp(g,.34,b/14),S=n*(2.5*(_-g)+.65*(_-.34));for(let w of o){let R=S+(v+w)*Gr/8;c.setXYZ(p++,_*Math.cos(R),_*Math.sin(R),.026*_*Math.sin(w*Math.PI))}}c.needsUpdate=!0,u.computeVertexNormals()}}function Ly(){let i=[];for(let e of[-1,1])uu.forEach(([t,n],s)=>{let r=s<3?3:2;for(let o=0;o<r;o++){let a=.5+.44*(r===1?1:o/(r-1)),c=-.155-.042*s-.115*Math.sin(a*Math.PI)+.235*a*a;i.push({x:e*sa(t,a),y:sa(n,a),z:c-1.6,sign:e,feather:s,t:a})}});return i}function Ml(i,{exterior:e=!1}={}){let t=new lt;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,i.add(t);let n=Zi(15050586,.64,.25),s=Zi(16766352,.57,.24),r=Zi(861258,.38),o=Zi(730197,.29,.23),a=e?new Ke({vertexColors:!0,side:en,metalness:.39,roughness:.3}):Iy(),c=Zi(11033639,.64,.27),l=Zi(2372426),h=Zi(530216),u=Zi(12364945,.45),d=na(9304319),f=na(16759637),g=na(4959187),x=new Map;function m(y,M,E,A,P,D=0,F=0){M.rotateX(F).rotateZ(D).translate(E,A,P),x.has(y)||x.set(y,[]),M.index||M.setIndex(Array.from({length:M.attributes.position.count},(I,C)=>C)),x.get(y).push(M)}let p=(y,M,E,A,...P)=>m(y,new tt(M,E,A),...P),v=(y,M,E,A,P,D,F=!1)=>m(y,new Zt(M,E,6,M>.5?96:M>.2?64:20),A,P,D,0,F?Math.PI/2:0),b=(y,M,E,A)=>m(y,new St(M,M,E,128),0,A,0);function _(y,M,E){let A=new Dn(M);m(y,new bn(A,Math.max(4,M.length),E,5,!1),0,0,0)}function S(y,M,E,A,P){m(y,new qt(M,{depth:A,bevelEnabled:P>0,bevelSegments:2,bevelThickness:P,bevelSize:P}),0,0,E)}if(!e){b(h,1.6,.085,.0425),b(n,1.571,.025,.095),b(l,1.54,.188,.201),b(n,1.552,.035,.311),b(r,1.523,.045,.35),b(h,1.42,.045,.369),b(l,1.025,.016,.397);for(let[M,E,A,P]of[[1.581,.009,.083,f],[1.539,.012,.26,h],[1.493,.011,.373,s],[1.387,.008,.392,n],[1.05,.012,.393,g],[.97,.009,.406,n],[.72,.016,.406,d],[.66,.006,.406,g],[.26,.012,.406,n]])v(P,M,E,0,A,0,!0);for(let M=0;M<64;M++){let E=Gr*M/64,A=Math.sin(E),P=Math.cos(E),D=new tt(.018,.008,M%4?.05:.175);m(M%4?l:n,D.rotateY(E),A*1.245,.393,P*1.245),!(M%4)&&(m(h,new tt(.29,.122,.035).rotateY(E),A*1.54,.184,P*1.54),m(f,new tt(.21,.028,.015).rotateY(E),A*1.56,.183,P*1.56))}b(r,.21,.044,.426),v(d,.144,.01,0,.45,0,!0),m(d,new St(.007,.025,.185,16),0,.539,0);let y=na(7659519);y.transparent=!0,y.depthWrite=!1,y.opacity=.33,m(y,new St(.004,.012,.632,12),0,.91,0),v(d,.974,.008,0,.417,0,!0),v(g,.484,.005,0,.419,0,!0),v(c,1.538,.014,0,.28,0,!0),v(s,1.52,.009,0,.365,0,!0)}function w(y,M,E,A,P=.004){let D=new ut(M.map(([F,I])=>new de(F,I)));D.closePath(),S(y,D,E,A,P)}w(l,[[0,1.212],[-.175,1.83],[-.126,2.213],[.126,2.213],[.175,1.83]],-.155,.208,.01),w(n,[[0,1.212],[-.122,1.827],[-.107,2.223],[.107,2.223],[.122,1.827]],.058,.076,.009),w(h,[[0,1.317],[-.069,1.801],[.069,1.801]],.137,.015),w(c,[[0,1.766],[-.126,1.826],[-.11,2.215],[.11,2.215],[.126,1.826]],.14,.034),w(s,[[0,1.791],[-.094,1.833],[-.092,2.221],[.092,2.221],[.094,1.833]],.17,.017),w(o,[[0,1.823],[-.073,1.849],[-.073,2.202],[.073,2.202],[.073,1.849]],.188,.016);for(let y of[-1,1]){w(y<0?u:l,[[0,1.27],[y*.045,1.782],[0,1.756]],.15,.014);for(let M=0;M<4;M++){let E=1.889+M*.084;_(M%2?n:s,[ia(0,E-.044,.213),ia(y*.052,E,.213),ia(0,E+.044,.213)],.005),p(n,.062,.006,.009,y*.041,E,.212,y*.81)}}p(s,.008,.34,.009,0,2.016,.214);let R=[];for(let y of[-1,1]){let C=function(q,J,G,Z,ce,pe){let Me=[[J,Z+pe],[J+pe,Z],[G-pe,Z],[G,Z+pe],[G,ce-pe],[G-pe,ce],[J+pe,ce],[J,ce-pe],[J,Z+pe]].map(([Ie,Xe])=>new de(Ie,Xe));m(q,new fi(Me,72),M,E,0,0,Math.PI/2)};for(let q=uu.length-1;q>=0;q--)m(a,Cy(y,q,e),0,0,0);let M=y*.732,E=2.511,A=Math.atan(.57)*y,P=q=>1.867+.57*q,D=(q,J,...G)=>w(q,J.map(([Z,ce])=>[y*Z,ce]),...G);D(l,[[.084,1.878],[.084,2.175],[.38,2.312],[.619,2.138],[.266,1.864]],-.14,.16),D(c,[[.13,2.008],[.13,2.174],[.38,2.276],[.422,2.172]],.026,.027),D(u,[[.146,2.038],[.146,2.16],[.37,2.253],[.395,2.176]],.054,.012),p(n,.17,.068,.03,y*.267,2.17,.077,y*.384),p(h,.153,.05,.012,y*.267,2.17,.096,y*.384);for(let q=-3;q<=3;q++){let J=.267+q*.019;p(s,.005,.044,.006,y*J,2.17+(J-.267)*.404,.105,-y*.36)}let F=na(8843263),I=(q,J,G,Z,ce=0)=>p(q,1.712,J,G,.84*y,P(.84)+ce,Z,A);I(h,.145,.098,-.038),I(c,.119,.029,.022),I(l,.096,.022,.046),I(r,.06,.01,.061),I(F,.025,.01,.071),I(s,.009,.013,.042,-.065);for(let q of[.263,.342,1.2,1.285])p(n,.028,.172,.103,y*q,P(q),-.034,A);for(let q of[-1,1]){let J=M+q*.395;D(l,[[.335,2.538],[.387,2.528],[.481,2.184],[.367,2.157]].map(([Z,ce])=>[.732+q*y*Z,ce]),-.102,.202),p(s,.018,.326,.013,J+q*.008,E-.17,.108,q*.205);let G=(Z,ce,pe,Me)=>m(Z,new St(ce,ce,pe,24),J,E,Me,0,Math.PI/2);G(c,.065,.263,.012),G(s,.053,.012,.151),G(l,.044,.014,.166),G(n,.026,.011,.18),v(s,.024,.004,J,E,.187)}C(l,.314,.399,-.125,.105,.012),C(n,.305,.41,.104,.153,.008),C(o,.319,.385,.15,.174,.005),v(s,.402,.009,M,E,.154),v(c,.394,.008,M,E,.151),v(s,.385,.005,M,E,.171),v(n,.396,.013,M,E,-.113),v(s,.315,.007,M,E,.165),v(c,.313,.009,M,E,-.081);for(let q=0;q<16;q++){let J=Gr*q/16,G=(Ie,Xe)=>[M+Math.cos(Ie)*Xe,E+Math.sin(Ie)*Xe];p(n,.026,.031,.203,...G(J,.397),-.004,J),p(c,.014,.013,.19,...G(J,.412),-.004,J);let Z=[];for(let Ie=0;Ie<=8;Ie++){let Xe=Ie/8;Z.push(ia(...G(J+Xe*Gr/16,.347+.022*Math.sin(Math.PI*Xe)),.177))}if(_(n,Z,.0026),q%2)continue;let[ce,pe]=G(J,.349),Me=[];for(let Ie=0;Ie<16;Ie++){let Xe=J+Ie*Gr/16,V=Ie%2?.012:.024;Me.push([ce+V*Math.cos(Xe),pe+V*Math.sin(Xe)])}w(s,Me,.177,.005,0),p(o,.014,.014,.007,ce,pe,.185,J+Gr/8)}let N=1.471,O=P(N);p(h,.424,.207,.187,N*y,O,.022,A),p(n,.406,.192,.025,N*y,O,.129,A),p(l,.383,.164,.025,N*y,O,.148,A);for(let q of[-1,1]){let J=q*.205;p(s,.022,.206,.176,N*y+J*Math.cos(A),O+J*Math.sin(A),.097,A)}let k=[];for(let q=0;q<3;q++){let J=(q-1)*.123,G=N*y+J*Math.cos(A),Z=O+J*Math.sin(A);if(p(h,.11,.139,.014,G,Z,.166,A),q===2)continue;let ce=new lt;ce.position.set(G,Z,.185),ce.rotation.z=A;let pe=new ze(new tt(.103,.129,.014),d);ce.add(pe);let Me=[[[0,0,2,6],[2,6,4,0],[1,2,3,2]],[[0,0,0,6],[0,6,3,6],[3,6,4,5],[4,5,4,4],[4,4,3,3],[3,3,0,3],[3,3,4,2],[4,2,4,1],[4,1,3,0],[3,0,0,0]]][q].map(([Ie,Xe,V,le])=>new tt(.013*Math.hypot(V-Ie,le-Xe)+.01,.012,.006).rotateZ(Math.atan2(le-Xe,V-Ie)).translate((Ie+V-4)*.0065,(Xe+le-6)*.0065,.01));ce.add(new ze(xt(Me),h)),t.add(ce),ce.visible=!1,k.push(ce)}p(n,.274,.092,.09,M,E-.395,.155);for(let q of[-.078,0,.078])p(n,.009,.049,.009,M+q,E-.395,.22);p(h,.25,.069,.024,M,E-.395,.209);let Y=new ze(new tt(.08,.057,.026),s);Y.position.set(M,E-.395,.23),t.add(Y);let W=new ze(new tt(.078,.044,.013),d);W.rotation.z=A,t.add(W),R.push({stamps:k,counter:Y,pulse:W,track:F,sign:y,x:M,railY:P,iris:Py(t,M,E,y)})}for(let[y,M]of x){let E=xt(M);t.add(new ze(E,y));for(let A of M)A.dispose()}x.clear();let L=-1;function T(y,M,E){let A=L<0?1:1-Math.exp(-13*Math.max(0,y-L));L=y;let P=M.scene,D=P==="gate"||P==="trace"||P==="proof";for(let F=0;F<2;F++){let I=R[F],C=D?E?.[F]:null,N="",O="",k=!1,Y=!1;C?(O=C.slot,(C.receipt==="A"||C.receipt==="B")&&(N=C.receipt),k=C.receipt==="Empty"||/denied|blocked|suppressed/.test(C.label),Y=C.label==="B released"):P==="pair"||P==="extra"?(k=P==="extra"&&F===1,N="AB"):P==="queue"||P==="contain"?O="A":P==="comparison"?(k=F===1&&M.choice==="WITHDRAW",k||(N="A")):P==="outcome"?(O="A",k=M.policy==="SHUTDOWN",k||(N="A")):P==="solved"&&(N="B",O="B"),I.iris(k?.003:O==="A"&&!N?.145:.302,A),I.counter.position.x=I.x+(O==="A"?-.078:O==="B"?.078:0),I.track.color.setHex(k?16753477:O==="A"&&!N?16174726:8843263),I.pulse.visible=Y;let W=.185+y*.83%1*1.128;I.pulse.position.set(W*I.sign,I.railY(W),.084);for(let q=0;q<I.stamps.length;q++)I.stamps[q].visible=N.includes("AB"[q])}}return T(0,{scene:"deck"}),{update:T,perches:e?[]:Ly()}}var Wr=[-1,1],ps=(i,e=.54,t=.33)=>new Ke({color:i,metalness:e,roughness:t}),fu=(i,e)=>new mt({color:new He(i).multiplyScalar(e)});function Dy(i){let e=new Map;function t(o,a,c=0,l=0,h=0,u=0){u&&a.rotateZ(u),a.translate(c,l,h),e.has(o)||e.set(o,[]),e.get(o).push(a)}function n(){for(let[o,a]of e){let c=new Qe,l=a.reduce((p,v)=>p+v.attributes.position.count,0),h=a.reduce((p,v)=>p+(v.index?.count??v.attributes.position.count),0),u=l>65535?new Uint32Array(h):new Uint16Array(h),d=new Float32Array(l*3),f=new Float32Array(l*3),g=new Float32Array(l*2),x=0,m=0;for(let p of a){d.set(p.attributes.position.array,3*x),f.set(p.attributes.normal.array,3*x),g.set(p.attributes.uv.array,2*x);let v=p.index?.count??p.attributes.position.count;for(let b=0;b<v;b++)u[m++]=x+(p.index?p.index.array[b]:b);x+=p.attributes.position.count,p.dispose()}c.setIndex(new et(u,1)),c.setAttribute("position",new et(d,3)),c.setAttribute("normal",new et(f,3)),c.setAttribute("uv",new et(g,2)),i.add(new ze(c,o))}e.clear()}function s(o,a,c,l,...h){t(o,new tt(a,c,l),...h)}function r(o,a,c,l,h){t(o,new qt(a,{depth:l,bevelEnabled:h>0,bevelSize:h,bevelThickness:h,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:s,relief:r,finish:n}}function Uy(){let e=new Uint8Array(65536),t=673;function n(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*n();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*n()+a,e[l+1]=182+a+37*n()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let s=new Gt(e,128,128);s.magFilter=_t,s.minFilter=Pt,s.wrapS=s.wrapT=It,s.generateMipmaps=!0,s.needsUpdate=!0;let r=ps(3424597,.48,.5);return r.bumpMap=r.roughnessMap=s,r.bumpScale=.018,r}function bl(i,e){let t=new ut;function n([s,r,o,a,c,l],h){let u=h?1:-1;h?t.lineTo(u*s,-3.06):t.moveTo(u*s,-3.06),t.lineTo(u*r,-.28),t.quadraticCurveTo(u*o,.59,u*a,1.05),t.lineTo(u*c,l-.16),t.quadraticCurveTo(u*(c-.28),l,u*(c-.65),l),t.lineTo(-u*(c-.65),l),t.quadraticCurveTo(-u*(c-.28),l,-u*c,l-.16),t.lineTo(-u*a,1.05),t.quadraticCurveTo(-u*o,.59,-u*r,-.28),t.lineTo(-u*s,-3.06)}return n(i,!1),n(e,!0),t.closePath(),t}function Fy(i){let e=new ut,t=s=>Array.from({length:16},(r,o)=>{let a=(o+1)*Math.PI/8,c=o%2?s*.76537:s;return new de(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(i)),e.closePath();let n=new Mn(t(i*.84).reverse());return n.closePath(),e.holes.push(n),e}function Yd(i){let e=new lt;e.name="Simurgh \u2022 inbound berth",i.add(e);let{add:t,box:n,relief:s,finish:r}=Dy(e),o=ps(330774,.28,.64),a=ps(1516340),c=ps(2372426,.49,.39),l=Uy(),h=ps(730712,.42,.25),u=ps(14722140,.68,.25),d=ps(9589549,.61),f=ps(15128506,.28),g=fu(16756048,4.7),x=fu(16750142,1.55),m=fu(7333631,1.65),p=M=>new ut(M.map(([E,A])=>new de(E,A))),v=M=>[8+M,8+M,8+M,7.28+M,2.4+M*.32,4+M],b=M=>[10.94+M,10.16+M,9.93+M,9.45+M,6.6+M,5.11+M],_=(M,E,A,P,D,F,I)=>s(M,bl(E(A),E(P)),D,F,I),S=new lt;S.name="Simurgh \u2022 exterior twin receivers",S.scale.set(15.8,12.9,15.8),S.position.set(0,-19.35,3.28),e.add(S),Ml(S,{exterior:!0}),s(a,bl(v(.75),b(.2)),-.85,21.3,.07),s(l,bl(v(.21),b(.04)),.05,.98,.055),s(a,bl(v(.37),b(-.28)),.13,.12,.034),_(d,b,-.17,-.052,.147,.095,.017),_(u,v,.2,.32,.157,.2,.019),_(o,v,.01,.18,.11,1.05,.01),_(x,v,.055,.094,.133,.055,.007);for(let M=0;M<5;M++){let E=-1.46-3.34*M;_(c,v,.03,.85,E,.48,.044),_(d,v,.01,.27,E+.056,.5,.018),_(g,v,.068,.151,E+.082,.19,.01),_(u,v,.6,.66,E+.049,.08,.009);for(let A of Wr)n(a,.98,.52,.89,A*8.31,-2.74,E-.28),n(l,.67,.18,.91,A*8.23,-2.42,E-.28),n(g,.28,.064,.08,A*8.23,-2.7,E+.19)}for(let M of[.21,-4.62,-11.3]){n(h,4.13,.85,.21,0,4.49,M);for(let E of[4.076,4.897])n(u,4.2,.053,.09,0,E,M+.12);for(let E=-2;E<=2;E++){let A=E===0?.67:.46,P=new qt(Fy(A),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(u,P,E*.799,4.49,M+.13),n(E?l:x,.185,.185,.056,E*.799,4.49,M+.12,Math.PI/4)}}n(o,31,1.65,26.8,0,-3.98,-11.9),n(c,24.7,.51,27.8,0,-3.34,-11.7),n(u,24.76,.074,.12,0,-3.32,2.24),n(c,22.8,1.38,15.25,0,5.64,-14.7);for(let M of Wr){let E=(P,D,F,I,C)=>s(P,p(D.map(([N,O])=>[M*N,O])),F,I,C),A=(P,D,F,I,C,N,O,k=0)=>n(P,D,F,I,C*M,N,O,k*M);E(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),E(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),E(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),E(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),E(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),A(c,9.7,.53,23.1,14.05,-3.18,-10.67),A(u,9.85,.072,.11,14.05,-3.04,.95),A(d,20.2,.089,.17,27.01,-1.25,-3.58,-.043),A(l,7.9,.43,.49,12.81,2.33,-.79),A(o,6.7,.61,.23,13.25,1.31,-.86),A(u,6.73,.042,.09,13.25,1.04,-.72);for(let P=0;P<18;P++){let D=10.35+.34*P;A(P%4===0?x:g,.262,.173,.09,D,1.31,-.73),P%3===0&&A(l,.113,3.82,.22,D,-1.07,-.83),P%5!==0&&A(P%3?x:g,.166,.2,.08,D+.17,-2.45,-.76)}for(let P=0;P<40;P++){let D=18.4+.46*P,F=.41-.093*(D-18.4);P%9!==0&&A(P%5?x:g,.35,.108,.09,D,F,-3.62,-.093)}for(let P=0;P<8;P++){A(l,.37,2.36-.155*P,.54,19.25+P*2.11,-2.02,-4,-.21),A(a,.24,3.15,.36,7.43+P*.84,4.04,-3.04,.22);for(let D=0;D<2;D++)A((P+D)%3?g:x,.246,.168,.13,7.73+P*.84-D*.16,3.15+D*.78,-2.96)}E(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),A(d,2.45,.08,.31,10.11,-2.33,.57);for(let P of[9.62,10.15,10.68])A(g,.197,.126,.048,P,-2.66,.68);for(let P=0;P<5;P++){let D=9.99-.226*P,F=-1.95+.617*P;t(u,new St(.078,.084,.09,8).rotateX(Math.PI/2),M*D,F,.191),A(o,.088,.019,.027,D,F,.245,.57)}}n(o,19.6,8,.41,0,.5,-16.205);for(let M=-15;M<=15;M++){let E=.53*M;n(a,.45,7.1,.091,E,.52,-15.91),M%4===0&&n(d,.043,7.1,.057,E,.52,-15.83)}for(let[M,E,A,P]of[[o,3.21,.14,-2.93],[u,3.12,.058,-2.838],[c,3.03,.21,-2.72],[x,2.95,.038,-2.61],[h,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(M,new St(E,E,A,64),0,P,-12.4);for(let M of Wr){n(l,.255,.81,.6,M*.92,-2.11,-12.39,M*.21);for(let E=0;E<2;E++){let A=-1.025-E*.32,P=M*(2.83-E*.17),D=new ut;D.moveTo(0,-1.98),D.bezierCurveTo(.24*M,A+.26,1.87*M,A-.98,P,A),D.bezierCurveTo(2.07*M,A-.99,.45*M,-1.47,0,-1.98),D.closePath(),s(u,D,-11.96-E*.26,.94,.051),s(f,D,-11.9-E*.26,.075,.015)}n(m,.69,.046,.12,M*.97,-1.805,-11.96)}t(h,new Yt(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),s(u,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),s(h,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),n(o,16,.56,54,0,-3.36,11);for(let M=0;M<27;M++){let E=-15+M*2;for(let A=0;A<8;A++)n(l,1.983,.085,1.981,A*2-7,-3.0425,E);for(let A of Wr){let P=A*7.69;n(a,.61,.181,1.983,P,-2.936,E),n(u,.09,.033,1.974,A*7.45,-2.842,E),n(x,.113,.071,.344,P,-2.829,E),E<0&&(n(c,.85,.47,1.99,P,-2.71,E),n(g,.132,.084,.436,A*7.259,-2.68,E))}}for(let M of Wr){for(let E of[4.08,4.79,6.86])n(d,.046,.02,38,M*E,-2.992,19);n(o,.62,.022,38,M*4.435,-2.991,19),n(u,.129,.045,9.45,M*.56,-2.993,-4.725),n(x,.052,.021,9.45,M*.56,-2.963,-4.725);for(let E=0;E<6;E++)n(c,.57,.26,6.31,M*6.64,-3.58,3.16+6.33*E),n(l,15.9,.17,.21,0,-3.46,2.95+6.32*E+M*.54)}let w=24,R=new Gi(new tt(.424,.074,.781),g,w*2);R.name="Paired approach lights";let L=new We;for(let M=0;M<w;M++){let E=(M+.5)*38/w;for(let A of Wr){let P=A*4.435;n(d,.546,.052,.912,P,-2.963,E),R.setMatrixAt(M*2+(A>0?1:0),L.makeTranslation(P,-2.929,E))}}r(),e.add(R);let T=new He;function y(M){for(let E=0;E<w;E++){let A=(E/w+M*.56)%1,P=.76+1.65*Math.exp(-260*(A-.5)**2);T.setScalar(P),R.setColorAt(E*2,T),R.setColorAt(E*2+1,T)}R.instanceColor.needsUpdate=!0}return y(0),R.instanceColor.setUsage(Ko),{update:y}}var El=class extends Vi{constructor(){super();let e=new tt;e.deleteAttribute("uv");let t=new Ke({side:tn}),n=new Ke,s=new Ti(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ze(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Gi(e,n,6),a=new Qt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new ze(e,Xr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ze(e,Xr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new ze(e,Xr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ze(e,Xr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ze(e,Xr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ze(e,Xr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Xr(i){return new Ho({color:0,emissive:16777215,emissiveIntensity:i})}var qr=class i extends ze{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new kt;let n=this,s=t.color!==void 0?new He(t.color):new He(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Zn,u=new H,d=new H,f=new H,g=new We,x=new H(0,0,-1),m=new at,p=new H,v=new H,b=new at,_=new We,S=this.camera,w=new Ln(r,o,{samples:l,type:Ri}),R=new Rt({name:c.name!==void 0?c.name:"unspecified",uniforms:fl.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=w.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=_,this.material=R,this.onBeforeRender=function(L,T,y){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(y.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),g.extractRotation(y.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),v.subVectors(d,x),v.reflect(u).negate(),v.add(d),S.position.copy(p),S.up.set(0,1,0),S.up.applyMatrix4(g),S.up.reflect(u),S.lookAt(v),S.far=y.far,S.updateMatrixWorld(),S.projectionMatrix.copy(y.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(S.projectionMatrix),_.multiply(S.matrixWorldInverse),_.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(S.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let E=S.projectionMatrix;b.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],b.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],b.z=-1,b.w=(1+E.elements[10])/E.elements[14],m.multiplyScalar(2/m.dot(b)),E.elements[2]=m.x,E.elements[6]=m.y,E.elements[10]=m.z+1-a,E.elements[14]=m.w,n.visible=!1;let A=L.getRenderTarget(),P=L.xr.enabled,D=L.shadowMap.autoUpdate;L.xr.enabled=!1,L.shadowMap.autoUpdate=!1,L.setRenderTarget(w),L.state.buffers.depth.setMask(!0),L.autoClear===!1&&L.clear(),L.render(T,S),L.xr.enabled=P,L.shadowMap.autoUpdate=D,L.setRenderTarget(A);let F=y.viewport;F!==void 0&&L.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};qr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Ny(i){let e=new qr(new gt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...qr.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Wo,e.renderOrder=-10,i.add(e),e}var Zd=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function Jd(i,e){if(!i.extensions.has("EXT_color_buffer_float"))return null;let t=Ny(e),n=(m=!1)=>new Ln(1,1,{type:Ri,depthBuffer:m,samples:m?2:0}),s=n(!0),r=n(),o=n(),a=new zs(-1,1,1,-1,0,1),c=new de,l=new Rt({vertexShader:Zd,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new de},extract:{value:!1}},fragmentShader:`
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
      }`}),h=new Rt({vertexShader:Zd,depthTest:!1,depthWrite:!1,uniforms:{source:{value:s.texture},haze:{value:r.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new ze(new gt(2,2),l);u.frustumCulled=!1;function d(){i.getDrawingBufferSize(c),s.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),p=Math.max(1,Math.ceil(c.y/4));r.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function f(m,p,v,b,_){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(v/p.width,b/p.height),l.uniforms.extract.value=_,i.setRenderTarget(p),i.render(u,a)}function g(m,p){if(t.visible=!p,p)return i.render(e,m);i.setRenderTarget(s),i.render(e,m),u.material=l,f(s,r,.35,.35,!0),f(r,o,1.1,0,!1),f(o,r,0,1.1,!1),u.material=h,i.setRenderTarget(null),i.render(u,a)}function x(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,s,r,o,u.geometry,l,h])m.dispose()}return d(),{draw:g,resize:d,dispose:x}}var ra=new H;function Kn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ra.copy(e),ra[n]=0,ra.normalize();let l=.5*o/(o+a),h=1-ra.angleTo(i)/c;return Math.sign(ra[t])===1?h*l:a/(o+a)+l+l*(1-h)}var jn=class i extends tt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new H,l=new H,h=new H(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new H,m=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[v+0]=Kn(x,l,"z","y",r,n),f[v+1]=1-Kn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[v+0]=1-Kn(x,l,"z","y",r,n),f[v+1]=1-Kn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[v+0]=1-Kn(x,l,"x","z",r,e),f[v+1]=Kn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-Kn(x,l,"x","z",r,e),f[v+1]=1-Kn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-Kn(x,l,"x","y",r,e),f[v+1]=1-Kn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[v+0]=Kn(x,l,"x","y",r,e),f[v+1]=1-Kn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Ji=2*Math.PI,{sin:nn,cos:Qn}=Math,{smoothstep:En,lerp:xs}=it,pu=5985624,ep=4275524,tp=15127476,$d=1191004,mu=15772492,By=16766874;function Oy(){let e=new Uint8Array(65536),t=1949;function n(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let s=Array.from({length:256},()=>[n(),n()]),r=Array.from({length:64},n);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=c/8,h=a/8,u=9,d=9;for(let R=Math.floor(l)-1;R<=Math.floor(l)+1;R++)for(let L=Math.floor(h)-1;L<=Math.floor(h)+1;L++){let[T,y]=s[(R&15)+(L&15)*16],M=(l-R-T)**2+(h-L-y)**2;M<u?(d=u,u=M):M<d&&(d=M)}let f=.12+.72*En(d-u,0,.26)+.16*n(),g=.5+.24*Qn(Ji*(c+a)/8)+.18*nn(Ji*(c-a)/4)+.08*n(),x=c/16,m=a/16,p=Math.floor(x),v=Math.floor(m),b=En(x-p,0,1),_=En(m-v,0,1),S=(R,L)=>r[(R&7)+(L&7)*8],w=xs(xs(S(p,v),S(p+1,v),b),xs(S(p,v+1),S(p+1,v+1),b),_);e.set([f*255,g*255,w*255,255],(a*128+c)*4)}let o=new Gt(e,128,128);return o.wrapS=o.wrapT=It,o.generateMipmaps=!0,o.minFilter=Pt,o.magFilter=_t,o.anisotropy=4,o.needsUpdate=!0,o}function zy(i){i.uniforms.grain={value:this.grain},i.uniforms.ember=this.ember,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      totalEmissiveRadiance += vec3(.01, .02, .045) * (sheen * rim * rim);`)}function ky(){let i=new Ke({vertexColors:!0});return i.grain=Oy(),i.ember={value:new at(0,0,-1,0)},i.onBeforeCompile=zy,i}function Kd(i,e){let t=i.attributes.position.count;return i.setAttribute("stuff",new et(new Float32Array(t).fill(e),1)),i}function $s(i,e,t){let n=[],s=[],r=[],o=[],a=new He,c=h=>n[3*h]!==n[3*h+3]||n[3*h+1]!==n[3*h+4]||n[3*h+2]!==n[3*h+5];for(let h=0;h<=e;h++)for(let u=0;u<=i;u++){let[d,f,g,x,m]=t(u/i,h/e,h);if(n.push(d.x,d.y,d.z),a.setHex(f).multiplyScalar(g),s.push(a.r,a.g,a.b),r.push(x,m),u&&h){let p=h*(i+1)+u,v=p-i-2;c(v)&&o.push(v,v+1,p),c(p-1)&&o.push(v,p,p-1)}}let l=new Qe;return l.setIndex(o),l.setAttribute("position",new Pe(n,3)),l.setAttribute("color",new Pe(s,3)),l.setAttribute("uv",new Pe(r,2)),l.computeVertexNormals(),l}function gu(i,e,t,n=32){let s=Array.from({length:n+1},(l,h)=>i(h/n)),r=new Dn(s),o=new bn(r,n,e,6),a=new Float32Array(o.attributes.position.count*3),c=new He(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new et(a,3)),o}function jd(i,e,t=0){let n=En(e,1,66),s=En(e,73,104),r=nn(i)*(35+12*n-6*s+t),o=Qn(i),c=Math.max(0,o)*En(e,38,86)*(1.2*Qn((r+10)*.28)-r*.055),l=o*(26-4*n-8*s+t)+c;return new H(r,l,-e)}function Hy(i,e,t){i.push($s(48,29,(o,a,c)=>{if(c===29)return[new H(0,0,-97),pu,.53,o*8,3.6];let h=-9+c/28*111,u=Ji*(o-.5),d=jd(u,h);return d.z+=En(h,78,102)*(4+10*(d.x/44)**2+d.x*.08),[d,pu,.96-.37*En(h,79,102),o*12,h/20]}));function n(o,a){let c=xs(-1.19+.27*a,1.08-.14*a,o),l=xs(-1,75+12*nn(Math.PI*o),a),h=nn(o*Math.PI)*nn(a*Math.PI);return jd(c,l,1.25+2.35*h)}function s(o,a){let c=.23+.1*(1-En(a,.1,.85));return n(xs(c,.99,o),xs(.17+.18*(1-o)**3,1,a))}e.push($s(28,20,(o,a)=>[n(o,a),tp,.84+.16*a,o*5,a*5])),i.push($s(22,18,(o,a)=>{let c=s(o,a);return c.y+=1.1+nn(o*Math.PI)*nn(a*Math.PI),[c,ep,.96,o*3.4,a*3.7]}));let r=[o=>n(0,o),o=>s(0,o),o=>s(o,0),o=>n(1,o),o=>n(o,1)];for(let o of r)t.push(gu(o,1.35,mu));for(let o=0;o<18;o++)t.push(gu(a=>n(.047,(o+.64*a)/18),.46,By,3))}function Vy(i,e,t){function n(o,a,c){o.push($s(40,c.length-1,(l,h,u)=>{let[d,f,g=1]=c[u],x=Ji*(l-.5);return[new H(f*nn(x),.83*f*Qn(x),d),a,g,10*l,d/26]}))}n(i,tp,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),n(e,$d,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])n(t,mu,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let s=$s(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),h=l*Qn(o*Ji),u=37+l*nn(o*Ji),d=47+(u-21)*3/31,f=Math.sqrt(d*d-h*h)*.83+(a?1:5);return[new H(h,f,u),c%2?12349740:16766340,1,o,a]}).toNonIndexed();s.computeVertexNormals(),s.setIndex(Array.from({length:s.attributes.position.count},(o,a)=>a)),t.push(s);function r(o,a){let c=Qn(a*.185+1.5*nn(o*2+a*.018)),l=45+(a-52)*.14+2*nn(3*o+a*.06)+4.5*c;return new H(l*nn(o),l*.83*Qn(o),a)}e.push($s(40,56,(o,a)=>{let c=270-222*a,l=Ji*(o-.5);return[r(l,c),$d,.8+.18*nn(c*.185+l),o*12,c/28]})),t.push(gu(o=>r(-.36,56+210*o),1.32,mu,72))}function Gy(i,e){let t=i===4,[n,s,r,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][i],l=new H(n,s,r),h=40,u=i===0?e:0,d=t?.72:1+.077*i,f=i&&!t?e:0;return $s(16,h,(g,x,m)=>{let p=Ji*(g-.5),v=En(x,.34,.56),b=En(x,.65,.81),_=(.34+.84*v+.51*b)*d+f*(.3+.78*v+.5*b),S=xs(_,-.055+.09*v+.19*b,u),w=t?c+(.67-e*.29)*v:c,R=Qn(S),L=nn(S),T=Qn(w),y=nn(w);if(g===0&&m){let Y=a/h;l.x+=y*R*Y,l.y-=L*Y,l.z-=T*R*Y}let M=Y=>Math.exp(-((x-Y)**2)*2200),E=M(.45)+M(.725),A=.05*Qn(44*Math.PI*x+1.4*nn(p))*(M(.4)+M(.5)+M(.675)),P=Math.sqrt(Math.max(0,1-Math.max(0,(x-.875)/.125)**2)),D=t?.68*(1-En(x,0,.6)):.21*(1-En(x,0,.25)),F=Math.sqrt(1-Math.min(0,x/.16-1)**2),I=o*F*P*(1+D-.12*x-.08*E+A),C=nn(p)*I,N=Qn(p)*I*1.12,O=new H(l.x+C*T+N*y*L,l.y+N*R,l.z+C*y-N*T*L),k=(.76+.24*Qn(p))*(1-.45*E+A);return[O,x>.725?ep:pu,k,g*5,x*a/16]})}function Wy(){let i=new lt;i.scale.setScalar(.001);let e=[],t=[],n=[],s=[];Hy(e,t,s),Vy(t,n,s);let r=ky(),o=[e,t,n,s].flatMap((d,f)=>d.map(g=>Kd(g,f)));i.add(new ze(xt(o),r));let a=d=>xt(Array.from({length:5},(f,g)=>Gy(g,d))),c=Kd(a(0),0),l=[a(1/3),a(2/3),a(1)];for(let d of["position","normal"])c.morphAttributes[d]=l.map(f=>f.attributes[d]);let h=new ze(c,r);i.add(h);let u=l[2].attributes.position.array.slice(544*3,697*3);return{wrist:i,weights:h.morphTargetInfluences,pad:u,ember:r.ember.value}}var vs=.2,Ii=.9,Xy=.29,du=.4,Ks=.54,Yr=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)};function xu(i){return!(i>vs)||i>=Ks?0:i<du?Yr((i-vs)/(Xy-vs)):1-Yr((i-du)/(Ks-du))}function vu(i){if(!(i>=0)||i>=Ii)return 0;let e=1-Yr((i-Ks)/(Ii-Ks));return(.2*Yr(i/.05)+.8*Yr((i-vs+.02)/.08))*e}function qy(i){return!(i>0)||i>=Ii?1:i<vs?(1-i/vs)**2:i<=Ks?0:Yr((i-Ks)/(Ii-Ks))**1.4}var np=2.45,Yy=.45,Zy=new H(.29,-.36,-.12),[ms,Sl,wl,Tl,gs,Qd]=Array.from({length:6},()=>new H),Jy=new We;function $y(i,e,t,n,s,r=np){let o=i.length();if(!(o>Yy&&o<r)||i.z>-.6*o||(gs.copy(e).negate(),gs.dot(i)<.4*o))return!1;let a=it.clamp(.36+.12*o,.46,.64);s.scale=o/a,ms.copy(i).divideScalar(s.scale).sub(Zy).normalize();let c=Math.acos(it.clamp(ms.dot(gs),-1,1)),l=it.clamp(c,.72,1.02)-n;wl.copy(ms).addScaledVector(gs,-ms.dot(gs)).normalize(),ms.copy(gs).multiplyScalar(Math.cos(l)).addScaledVector(wl,Math.sin(l)),Sl.copy(e).addScaledVector(ms,-e.dot(ms)).normalize(),Tl.copy(ms).negate(),wl.crossVectors(Sl,Tl),s.quaternion.setFromRotationMatrix(Jy.makeBasis(wl,Sl,Tl));let h=gs.dot(Sl),u=gs.dot(Tl),d=-1/0;for(let f=0;f<t.length;f+=3){let g=t[f+1]*h+t[f+2]*u;g>d&&(d=g,Qd.set(t[f],t[f+1],t[f+2]))}return s.position.copy(i).sub(Qd.multiplyScalar(s.scale*.001).applyQuaternion(s.quaternion)),!0}function ip(i){let{wrist:e,weights:t,pad:n,ember:s}=Wy(),r=e.clone();r.scale.x*=-1;let o=new lt;o.name="Pilot gloves",o.visible=!1,o.add(r,e),i.add(o);let a=0,c=0,l=0,h=0,u=null,d=1/0,f=new H,g=new H,x=new Ht,m={scale:1,position:new H,quaternion:new Ht},p=new Ht().setFromEuler(new hn(-.5,.1,.5,"YXZ"));function v(R,L,T,y){let M=c*(1-y),E=M*(.5+.5*T),A=y*(1-y);R.position.set(L*(.295-.036*E-.095*y),-.435+.121*M+.052*E+.196*y+.07*A,-.316-.088*E-.131*y),R.rotation.set(.1+.075*E+.05*y,L*(.19+.08*E+.28*y),L*(.52-.32*y+.07*M*T),"YXZ"),R.scale.set(L*.001,.001,.001)}function b(R){let L=R*t.length;for(let T=0;T<t.length;T++)t[T]=Math.max(0,1-Math.abs(L-T-1))}function _(R,L,T){return x.copy(i.quaternion).invert(),f.copy(u.point).addScaledVector(u.normal,-u.travel*R).sub(i.position).applyQuaternion(x),g.copy(u.normal).applyQuaternion(x),$y(f,g,n,L,m,T)}function S(){let R=qy(d),L=xu(d);if(!_(L,.07*L,np+.5))return!1;let{scale:T,position:y,quaternion:M}=m;return e.scale.setScalar(.001*T),e.quaternion.copy(M).slerp(p,.62*R),e.position.copy(y).addScaledVector(g,.085*T*Math.sqrt(R)),e.position.x+=.2*T*R,e.position.y-=.3*T*R,e.position.z+=.1*T*R,b(1-En(R,.25,.95)*.6),s.set(f.x,f.y,f.z,9*vu(d)),!0}function w(){a=h=l=c=0,d=1/0,u=null,t.fill(0),o.visible=!1}return{reset:w,use(R){return R?.point?d<Ii?!1:(u=R,_(0,0)?(d=l=h=0,!0):(u=null,!1)):(h=.25,!1)},update(R,L,T,y){if(!y){w();return}let M=it.clamp(L,0,.1),E=it.clamp(T/1.8,0,1);if(a=(a+M*(4+2.8*E))%Ji,c=it.damp(c,E,10,M),l=it.damp(l,h>0?1:0,h>0?18:10,M),h=Math.max(0,h-M),u&&(d+=M,(d>=Ii||!S())&&(u=null,d=1/0)),o.visible=!!u||c+l>.003,!o.visible)return;let A=Math.sin(a);v(r,-1,-A,0),r.visible=c>.003,!u&&(s.w=0,v(e,1,A,l),b(En(l,.05,.93)))}}}var xi=Math.PI*2,{sin:$i,cos:Ki}=Math,aa=.21,ap=14,sp={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Handover complete"},Ky=["EARLY","MIDDLE","LATE"],jy=["trace","proof","contain","outcome","solved"],rp="#8ff6f1",Qy="#ffc778";function cp(i,e){return!i||i.slot==="Free"?"free":e===2||/released|observed/.test(i.label)?"spent":"held"}function e_(i,e,t,n){let s={main:"MAIN",gate:"GATE",archive:"ARCHIVE"}[i];if(i==="main"){let r=e.scene==="solved";return{title:s,tag:"REHEARSAL",lit:n||r,line:r||n?sp[e.scene]:"Dispatch paused",note:r?"B \xD71 in your inbox":""}}return!jy.includes(e.scene)||t.length<2?{title:s,tag:"NO RECORD OPEN",lit:n,line:n?sp[e.scene]:"Awaiting link",note:""}:{title:s,tag:"SAVED RECORD",lit:!0,note:Ky[e.row]+" TRIAL",lanes:t.map((r,o)=>({label:(o?"RIGHT":"LEFT")+"  #"+r.seq,value:i==="archive"?r.receipt==="A"||r.receipt==="B"?r.receipt+" \xD71":r.receipt.toUpperCase():r.slot==="Free"?"FREE":r.slot+" "+cp(r,e.row).toUpperCase()}))}}function t_(){let t=new Uint8Array(262144),n=4889;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=[];function o(...x){let m=r.at(-1)??[0,0];for(let p=1;p<=14;p++){let v=p/14,b=1-v;r.push([0,1].map(_=>b**3*m[_]+3*b*b*v*x[_]+3*b*v*v*x[_+2]+v**3*x[_+4]))}}r.push([0,0]),o(13,60,48,59,57,71),r.push([71,71],[71,85]),o(82,118,116,118,128,128);function a(x,m,[p,v],[b,_]){let S=b-p,w=_-v,R=Math.min(1,Math.max(0,((x-p)*S+(m-v)*w)/(S*S+w*w)));return Math.hypot(x-p-R*S,m-v-R*w)}let c=(x,m)=>Math.min(Math.hypot((x-9.5)/1.9,m)*1.25-5,Math.hypot(x,(m-9.5)/1.9)*1.25-5,Math.hypot(x,m)-3),l=new Float32Array(129**2);for(let x=0;x<=128;x++)for(let m=0;m<=128;m++){let p=1/0;for(let v=1;v<r.length;v++)p=Math.min(p,a(m,x,r[v-1],r[v]));l[x*129+m]=Math.min(p-1.75,c(m,x),c(128-m,128-x))}let h=11,u=Array.from({length:h*h},()=>[s(),s()]),d=[8,32,128].map(x=>({n:x,value:Float32Array.from({length:x*x},s)}));function f(x,m,{n:p,value:v}){let b=x*p/256,_=m*p/256,S=Math.floor(b),w=Math.floor(_),R=b-S,L=_-w,T=(y,M)=>v[y%p+M%p*p];return(T(S,w)*(1-R)+T(S+1,w)*R)*(1-L)+(T(S,w+1)*(1-R)+T(S+1,w+1)*R)*L}for(let x=0;x<256;x++){let m=s();for(let p=0;p<256;p++){let v=Math.min(p,256-p),b=Math.min(x,256-x),_=p*h/256,S=x*h/256,w=1/0,R=1/0;for(let T=Math.floor(S)-1;T<=Math.floor(S)+1;T++)for(let y=Math.floor(_)-1;y<=Math.floor(_)+1;y++){let[M,E]=u[(y+h)%h+(T+h)%h*h],A=Math.hypot(y+M-_,T+E-S);A<w?(R=w,w=A):A<R&&(R=A)}let L=4*(x*256+p);t[L]=255*Math.min(1,Math.max(0,(l[b*129+v]+4)/28)),t[L+1]=255*Math.min(1,(R-w)*1.6),t[L+2]=255*(.5*f(p,x,d[0])+.32*f(p,x,d[1])+.18*f(p,x,d[2])),t[L+3]=255*(.72*m+.28*s())}}let g=new Gt(t,256,256);return g.wrapS=g.wrapT=It,g.magFilter=_t,g.minFilter=Pt,g.generateMipmaps=!0,g.anisotropy=8,g.needsUpdate=!0,g}function n_(i){Object.assign(i.uniforms,this.ware),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 ware;
      uniform vec3 shift[${ap}];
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
      float fromWire(vec4 tile) { return (tile.r * 28. - 4.) * ${(aa/256).toFixed(6)}; }
      float swell(vec2 at, float kind) {
        vec4 tile = texture2D(relief, at * ${(1/aa).toFixed(4)});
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
      vec4 tile = texture2D(relief, vTile * ${(1/aa).toFixed(4)});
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
      #include <lights_fragment_end>`)}var i_;function _u(){let i=i_??(i_=t_()),e=new Ke({vertexColors:!0});return e.relief=i,e.ware={relief:{value:i},lamp:{value:new H},spill:{value:new at},halo:{value:1},gaze:{value:new at(0,0,.3,1)},shift:{value:Array.from({length:ap},()=>new H)}},e.onBeforeCompile=n_,e}var wt=(i,e,t=0,n=0,s=1)=>({tint:new He(i).multiplyScalar(s),roughness:e,metalness:t,kind:n});function Mu(i,{tint:e,roughness:t,metalness:n,kind:s},r=0,o=null){let{position:a,normal:c}=i.attributes,l=a.count,h=new Float32Array(l*3),u=new Float32Array(l*4);if(!i.userData.mapped){let d=new Float32Array(l*2);for(let f=0;f<l;f++){let g=Math.abs(c.getX(f)),x=Math.abs(c.getY(f)),m=Math.abs(c.getZ(f));d[2*f]=g>x&&g>m?a.getZ(f):a.getX(f),d[2*f+1]=x>=g&&x>m?a.getZ(f):a.getY(f)}i.setAttribute("uv",new et(d,2))}for(let d=0;d<l;d++)e.toArray(h,3*d),u.set([t,n,s,r+.5*(o?o(a.getZ(d)):1)],4*d);return i.setAttribute("color",new et(h,3)),i.setAttribute("ware",new et(u,4)),i.index||i.setIndex(Array.from({length:l},(d,f)=>f)),i.morphAttributes={},i}function ei(i,e=36,t=0){let n=new fi(i.map(([h,u])=>new de(h,u)),e),{uv:s}=n.attributes,r=xi*Math.max(...i.map(([h])=>h)),o=0,a=i.map(([h,u],d)=>d?o+=Math.hypot(h-i[d-1][0],u-i[d-1][1]):0),c=t?t*aa/r:1,l=t?aa/4-o*c/2:0;for(let h=0;h<s.count;h++)s.setXY(h,s.getX(h)*r*c,l+a[h%i.length]*c);return n.userData.mapped=!0,n.rotateX(Math.PI/2)}var oa=(i,e,t,n,s,r)=>Array.from({length:r+1},(o,a)=>{let c=n+(s-n)*a/r;return[i+t*Ki(c),e+t*$i(c)]});function Jr(i,e){let t=i.getPoints(e),n=t.filter((s,r)=>s.distanceTo(t[(r+1)%t.length])>1e-5);return Jn.area(n)<0&&n.reverse(),n.map((s,r)=>{let o=n[(r||n.length)-1],a=n[(r+1)%n.length],c=s.clone().sub(o).normalize(),l=a.clone().sub(s).normalize(),h=c.y+l.y,u=-c.x-l.x,d=2/(h*h+u*u);return{x:s.x,y:s.y,nx:h*d,ny:u*d}})}function Al(i,e,t){let n=new ut,s=i/2,r=e/2;return n.moveTo(t-s,-r).lineTo(s-t,-r).quadraticCurveTo(s,-r,s,t-r).lineTo(s,r-t).quadraticCurveTo(s,r,s-t,r).lineTo(t-s,r).quadraticCurveTo(-s,r,-s,r-t).lineTo(-s,t-r).quadraticCurveTo(-s,-r,t-s,-r),Jr(n,4)}var js=(i,e)=>i.map(t=>new de(t.x+t.nx*e,t.y+t.ny*e));function Sn(i,e,t){let n=[],s=[],r=[],o=i.length,a=e[0][0];e.forEach(([l,h],u)=>{u&&(a+=Math.hypot(l-e[u-1][0],h-e[u-1][1])),i.forEach((d,f)=>{let g=[d.x+d.nx*l,d.y+d.ny*l,h];if(t?.(g,u),n.push(...g),s.push(d.x+d.nx*a,d.y+d.ny*a),!u)return;let x=u*o+f,m=u*o+(f+1)%o;r.push(x-o,x,m-o,x,m,m-o)})});let c=new Qe;return c.setAttribute("position",new Pe(n,3)),c.setAttribute("uv",new Pe(s,2)),c.setIndex(r),c.computeVertexNormals(),c.userData.mapped=!0,c}function yu(i,e,t,n){let s=i/2,r=e/2,o=[[n-s,-r],[s-n,-r],[s,n-r],[s,r-n],[s-n,r],[n-s,r],[-s,r-n],[-s,n-r]],a=Jr(new ut(o.map(([u,d])=>new de(u,d))),1),c=Zr(js(a,-n),t/2),l=Sn(a,[[-n,t/2],[-n*.25,t/2-n*.25],[0,t/2-n],[0,-t/2]]),h=xt([c,l]);return h.userData.mapped=!0,h}function Zr(i,e=0,t=[]){let n=new ut(i);n.holes=t.map(r=>new Mn(r));let s=new wi(n,1).translate(0,0,e);return s.userData.mapped=!0,s}var s_=(i,e,t,n=40)=>Array.from({length:n},(s,r)=>new de(i+t*Ki(r/n*xi),e+t*$i(r/n*xi)));function op(i,e,t=!0){let n=new ut,s=e,r=o=>o.map(([a,c])=>new de(a*s,c*s));if(i==="A")n.setFromPoints(r([[-.42,-.5],[-.24,-.5],[-.17,-.27],[.17,-.27],[.24,-.5],[.42,-.5],[.11,.5],[-.11,.5]])),n.holes.push(new Mn(r([[-.125,-.12],[0,.3],[.125,-.12]])));else{n.moveTo(-.34*s,-.5*s).lineTo(.06*s,-.5*s).bezierCurveTo(.44*s,-.5*s,.44*s,-.02*s,.15*s,.02*s).bezierCurveTo(.38*s,.08*s,.36*s,.5*s,.04*s,.5*s).lineTo(-.34*s,.5*s).closePath();for(let[o,a]of[[-.35,-.07],[.1,.35]]){let c=new Mn,l=(o+a)/2;c.moveTo(-.16*s,o*s).lineTo(-.16*s,a*s).lineTo(.02*s,a*s).quadraticCurveTo(.17*s,a*s,.17*s,l*s).quadraticCurveTo(.17*s,o*s,.02*s,o*s),n.holes.push(c)}}return new qt(n,{depth:e*.04,curveSegments:4,bevelEnabled:t,bevelSegments:1,bevelSize:e*.018,bevelThickness:e*.03})}function r_(i,e){let t=document.createElement("canvas");t.width=1200,t.height=Math.round(1200*e/i);let n=t.getContext("2d");if(!n)throw new Error("Terminal displays require Canvas 2D.");let s=new un(t);s.colorSpace=yt,s.anisotropy=8;let r=new mt({map:s,toneMapped:!1});r.color.setScalar(.88);let o=new ze(new gt(i,e),r),a=t.width,c=t.height,l=46,h=n.createLinearGradient(0,0,0,c);h.addColorStop(0,"#0c2a3e"),h.addColorStop(.3,"#05182b"),h.addColorStop(1,"#020d1a");function u(g,x,m,p,v,b,_="left"){let S=Math.min(p,b/(.603*g.length));return n.fillStyle=v,n.font="bold "+S.toFixed(1)+"px Menlo, Consolas, monospace",n.textAlign=_,n.fillText(g,x,m),.603*g.length*S}function d(g,x,m,p,v,b){let _=.603*g.length*p+p*.9;n.beginPath(),n.roundRect(x-_,m,_,p*1.5,p*.22),v?(n.fillStyle=b,n.fill()):(n.strokeStyle=b,n.lineWidth=3,n.stroke()),u(g,x-_/2,m+p*1.1,p,v?"#04121f":b,_,"center")}function f({title:g,tag:x,line:m,note:p,lanes:v,lit:b},_){let S=b?Qy:rp;if(n.fillStyle=h,n.fillRect(0,0,a,c),_){u(g,l,c*.45,74,"#f4fbff",300),d(x,l+292,c*.58,45,!1,S),n.fillStyle="#4c7486",n.fillRect(376,c*.16,3,c*.68),u(m,416,c*(p?.47:.61),86,S,a-416-l),p&&u(p,416,c*.82,56,"#f4fbff",a-416-l),s.needsUpdate=!0;return}if(u(g,l,108,92,"#f4fbff",520),d(x,a-l,44,46,!!v,S),n.fillStyle="#4c7486",n.fillRect(l,146,a-2*l,3),v)v.forEach(({label:w,value:R},L)=>{let T=l+L*(a/2-16);u(w,T,215,54,rp,500),u(R,T,324,104,"#ffffff",500)}),n.fillStyle="#35586a",n.fillRect(a/2-6,176,3,160),u(p,a/2-4,c-26,44,S,700,"center");else{u(m,l,262,92,S,a-2*l);for(let w=0;w<37;w++)n.fillStyle=w%6?"#2f5361":S,n.fillRect(l+30*w,346,15,9)}s.needsUpdate=!0}return{mesh:o,paint:f}}function lp(i){let e=wt(14917697,.25,1,3),t=wt(16303212,.17,1,3),n=wt(9589290,.34,1,3),s=wt(3490127,.4,.85,3),r=wt(8688804,.3,.8,3),o=wt(396050,.42),a=wt(658706,.72),c=wt(926020,.3),l=wt(532056,.11,0,1),h=wt(15521456,.2,0,2),u=wt(2364426,.5,.55,3),d=wt(16762465,.24,.72,3),f=wt(15326402,.7),g=wt(16755526,.5,0,4,1.5),x=wt(10351871,.5,0,4,1.7),m=wt(16777215,.5,0,5),p={},v=-.54;function b(T,y,M){let E=T==="main",A=_u(),{shift:P,spill:D,halo:F,lamp:I}=A.ware,C=new lt;C.name="Console \u2022 "+T,C.position.set(y,0,M);let N=[],O=new We,k=new We().makeRotationX(v).setPosition(0,1.016,E?0:.058),Y=new We;function W(oe,se,Q,ae=0,ge=0,Se=0,be=0,Fe=null){Mu(se,Q,be,Fe),N.push(se.applyMatrix4(Y.makeTranslation(ae,ge,Se).premultiply(oe)))}let q=(oe,se,Q,ae,ge,Se,be,Fe,X=0)=>W(oe,X?new jn(Se,be,Fe,1,X):new tt(Se,be,Fe),se,Q,ae,ge),J=(oe,se,Q,ae,ge,Se,be,Fe,X)=>W(oe,yu(Se,be,Fe,X),se,Q,ae,ge),G=(oe,se,Q,ae,ge,Se,be,Fe)=>W(oe,ei(Q,be,Fe),se,ae,ge,Se);function Z(oe,se,Q,ae,ge){G(oe,e,[[ge,0],[ge,ge*.25],[ge*.72,ge*.55],[0,ge*.62]],se,Q,ae,14),J(oe,o,se,Q,ae+ge*.56,ge*1.25,ge*.2,ge*.2,ge*.05)}function ce(){q(O,o,0,.029,0,1.66,.058,.546,.02),q(O,e,0,.07,0,1.612,.03,.52,.013),q(O,g,0,.09,0,1.56,.009,.5),q(O,s,0,.128,0,1.58,.066,.505,.022),q(O,c,0,.44,-.042,1.344,.607,.372,.04),q(O,o,0,.421,.144,.997,.398,.034,.012);for(let oe=0;oe<7;oe++)J(O,s,0,.256+oe*.054,.164,.96,.022,.026,.008);for(let oe of[-1,1]){let se=oe*.624,Q=Al(.235,.444,.09),ae=new We().makeRotationX(-Math.PI/2).setPosition(se,.165,-.01);W(ae,Sn(Q,[[0,.5],[0,0]]),l);for(let ge of[.03,.485])W(ae,Sn(Q,oa(0,ge,.015,Math.PI/2,-Math.PI/2,5)),e);J(O,o,se,.42,.211,.07,.4,.014,.006),J(O,g,se,.42,.218,.018,.32,.006,.002);for(let ge of[.248,.592])J(O,e,se,ge,.217,.052,.018,.014,.006)}q(O,o,0,.668,-.008,1.69,.05,.452,.018),q(O,e,0,.7,-.008,1.75,.034,.482,.015),q(O,s,0,.737,-.023,1.758,.05,.478,.02)}function pe(oe,se){let Q=$i(v),ae=Ki(v),ge=E?.265:.323,Se=me=>{let Ee=-ge-me[1]*Q;me[2]=ae*Ee,me[1]+=Q*Ee};W(k,Zr(js(oe,-.058),.02,se),l),W(k,Sn(oe,[[-.058,.02],[-.052,.0192],[-.048,.016],[-.046,.004]]),l),W(k,Sn(oe,[[-.046,.006],[-.034,.006]]),o),W(k,Sn(oe,oa(-.04,.008,.006,Math.PI,0,4)),t),W(k,Sn(oe,oa(-.008,.004,.027,Math.PI,-Math.PI/2,E?10:8)),e),W(k,Sn(oe,[[-.01,-.021],[-.01,-.05],[-.01,-.3]],(me,Ee)=>{Ee===2&&Se(me)}),l);let be=Zr(js(oe,-.01).reverse()),{position:Fe}=be.attributes,X=[0,0,0];for(let me=0;me<Fe.count;me++)X[0]=Fe.getX(me),X[1]=Fe.getY(me),Se(X),Fe.setXYZ(me,...X);be.index.array.reverse(),be.computeVertexNormals(),W(k,be,s)}function Me(oe,se,Q){let ae=Al(oe+.034,se+.034,.02);W(k,Sn(ae,[[-.017,.0065],[-.0155,.0125],[-.012,.0145],[-.0075,.0125]]),a,0,Q),W(k,Sn(ae,[[-.0075,.0125],[-.004,.027],[.001,.0315],[.009,.0315],[.0145,.027],[.017,.018]]),e,0,Q),W(k,Zr(js(ae,0),.005),o,0,Q);let ge=r_(oe,se);return ge.mesh.applyMatrix4(Y.makeTranslation(0,Q,.0075).premultiply(k)),C.add(ge.mesh),{...ge,hole:js(ae,.008).map(Se=>Se.setY(Se.y+Q))}}function Ie(oe,se,Q,ae,ge){let Se=Ce=>Ce.map(([Ge,Ze])=>[Ge*ge,Ze*ge]),be=(Ce,Ge,Ze=E?44:28)=>G(oe,Ce,Se(Ge),se,Q,ae,Ze);be(o,[[.163,.012],[.162,.019],[.156,.021],[.151,.018]]),be(e,[[.153,.012],[.152,.024],[.148,.032],[.142,.036],[.136,.036],[.131,.032],[.1285,.024],[.128,.006]]),be(o,[[.128,.006],[.127,-.026],[.09,-.026]]),be(m,[[.1235,-.012],[.122,.002],[.117,.007],[.1105,.007],[.1065,.002],[.105,-.012]]);let Fe=new _n,X=3;Fe.getPoint=(Ce,Ge=new H)=>Ge.set(.1015*ge*Ki(Ce*X*xi),.1015*ge*$i(Ce*X*xi),ge*(-.008+.034*Ce)),W(oe,new bn(Fe,E?54:36,.0021*ge,4),t,se,Q,ae,2,Ce=>it.clamp((Ce/ge+.008)/.034,0,1));let me=(Ce,Ge,Ze=E?44:28)=>W(oe,ei(Se(Ge),Ze),Ce,se,Q,ae,1);me(o,[[.092,-.016],[.092,.026],[.0985,.029]]),me(e,[[.0985,.029],[.0985,.038],[.0965,.0435],[.092,.0455],[.0885,.0445],[.0865,.0395]]),me(u,[[.0865,.0395],[.05,.0368],[0,.0365]]);let Ee=[],Le=Ce=>{let Ge=Ce*xi/16,Ze=Ce%2?.029:Ce%4?.058:.081;return[Ze*ge*$i(Ge),Ze*ge*Ki(Ge),.0385*ge]};for(let Ce=0;Ce<16;Ce++)Ee.push(0,0,.0615*ge,...Le(Ce+1),...Le(Ce));let xe=new Qe;xe.setAttribute("position",new Pe(Ee,3)),xe.computeVertexNormals(),W(oe,xe,d,se,Q,ae,1),me(e,[[.0115,.054],[.0112,.0598],[.0095,.061],[0,.061]],20);let ue=new H(0,0,1).transformDirection(oe),Ae=new H(se,Q,ae+.061*ge).applyMatrix4(oe).add(C.position);return p[T]={point:Ae,normal:ue,travel:.0135*ge},D.value.set(Ae.x-y,Ae.y,Ae.z-M,0),F.value=.125*ge,s_(se,Q,.1535*ge,48)}function Xe(){let oe=new We().makeRotationY(Math.PI/2).setPosition(0,.243,.108).premultiply(k);W(oe,ei([[.049,-.262],[.049,.262]],32),h);for(let se of[-1,1]){let Q=new We().makeRotationY(se*Math.PI/2).setPosition(se*.3,.243,.108).premultiply(k);W(Q,ei([[.05,-.05],[.058,-.049],[.0635,-.044],[.065,-.036],[.063,-.03],[.058,-.027],[.058,-.023],[.066,-.02],[.069,-.012],[.069,.002],[.066,.01],[.06,.013],[.06,.018],[.0665,.021],[.0675,.03],[.063,.044],[.052,.056],[.034,.064],[0,.066]],28),e),J(k,e,se*.3,.238,.052,.082,.118,.088,.02),J(k,o,se*.3,.23,.021,.108,.15,.018,.008),Z(k,se*.3,.196,.096,.0125);for(let[ae,ge]of[[.734,-.161],[.688,-.29],[.548,.087]])Z(k,ae*se,ge,.02,.019)}}function V(){let oe=new We().makeRotationX(-Math.PI/2).setPosition(.69,0,-.1);G(oe,s,[[.112,.74],[.1,.9],[.076,1.05],[.07,1.2]],0,0,0,32),G(oe,e,[[.07,1.19],[.08,1.2],[.082,1.212],[.076,1.222]],0,0,0,32),G(oe,n,[[.074,1.22],[.084,1.25],[.112,1.285],[.146,1.312],[.15,1.322]],0,0,0,32),G(oe,g,[[.148,1.322],[.148,1.334]],0,0,0,32),G(oe,e,[[.152,1.332],[.166,1.34],[.169,1.35],[.166,1.36],[.158,1.366]],0,0,0,32),G(oe,s,[[.158,1.364],[.16,1.38],[0,1.38]],0,0,0,32)}let le=new H(0,.45,-.05),re=[];function fe(oe,se){let Q=oe*.236,ae=1.402,ge=-.13,Se=(Ae,Ce,Ge)=>G(O,Ae,Ce,Q,ae,ge,40,Ge);Se(n,[[0,-.06],[.17,-.06],[.177,-.054],[.178,-.046]]),Se(l,[[.174,-.048],[.174,.02]],7),Se(e,[[.173,.016],[.182,.019],[.187,.027],[.187,.036],[.181,.044],[.171,.047],[.162,.043],[.158,.034]]),Se(l,[[.16,.034],[.143,.037],[.126,.034]],14),Se(e,[[.128,.033],[.125,.039],[.12,.039],[.1165,.033],[.116,.008]]),Se(o,[[.116,.01],[.116,-.032],[.1,-.034],[.098,-.03],[.08,-.03],[.078,-.034],[0,-.034]]);for(let Ae=0;Ae<8;Ae++){let Ce=(Ae+.5)*xi/8;G(O,t,[[.0065,0],[.006,.004],[0,.006]],Q+.143*Ki(Ce),ae+.143*$i(Ce),ge+.036,8)}let be=.036,Fe=-.06;G(O,n,[[.057,-.03],[.057,-.02],[.054,-.018],[.05,-.02],[.05,-.03]],Q,ae+be,ge,32);let X=new ut(Array.from({length:16},(Ae,Ce)=>{let Ge=Ce%2?.021:.045;return new de(Ge*$i(Ce*xi/16),Ge*Ki(Ce*xi/16))}));W(O,new wi(X),x,Q,ae+be,ge-.027);let me=new ut,Ee=Math.asin(.086/.116);me.absarc(0,0,.116,Math.PI+Ee,xi-Ee),me.closePath(),W(O,new qt(me,{depth:.012,bevelEnabled:!1,curveSegments:14}),e,Q,ae,ge-.002);function Le(Ae,Ce){let Ge=new ut,Ze=Math.PI/2-Ae*Math.PI/2,Et=.82;Ge.absarc(0,0,.074,Ze-Et,Ze+Et),Ge.absarc(0,0,.0515,Ze+Et,Ze-Et,!0);let Lt=new qt(Ge,{depth:.01,curveSegments:10,bevelSize:.0015,bevelThickness:.0025,bevelSegments:1});W(O,Lt,r,Q,ae+be,ge-.02,Ce)}Le(-1,se),Le(1,se+1);let xe=Ae=>(Ce,Ge,Ze=0,Et=0,Lt=0)=>W(O,Ce,Ge,le.x+Ze,le.y+Et,le.z+Lt,Ae),ue=xe(se+2);ue(ei([[.051,0],[.051,.008],[.048,.011],[0,.011]],32),s);for(let Ae of[-.024,0,.024])ue(yu(2*Math.sqrt(.045**2-Ae*Ae),.013,.008,.003),e,0,Ae,.013);["A","B"].forEach((Ae,Ce)=>{let Ge=xe(se+3+Ce),Ze=Array.from({length:42},(Et,Lt)=>{let ai=Lt*xi/42,Wn=Lt%3?.0465:.0445;return{x:Wn*Ki(ai),y:Wn*$i(ai),nx:Ki(ai),ny:$i(ai)}});Ge(Sn(Ze,[[-.002,.013],[0,.011],[0,0]]),e),Ge(ei([[.0448,.0128],[.042,.0145],[.038,.0145],[.0365,.0125],[.036,.009]],36),t),Ge(ei([[.036,.009],[0,.009]],36),wt(4860439,.5,.8,3)),Ge(op(Ae,.043),t,0,0,.0105)}),re.push({held:new H(Q,ae+be,ge-.016).sub(le),spent:new H(Q,ae+Fe,ge-.019).sub(le),barred:new H(Q,ae+be,ge-.024).sub(le),first:se})}function he(oe,se){let Q=oe*.269,ae=.364,ge=new ut;ge.moveTo(.03,1.175).lineTo(.03,1.36).quadraticCurveTo(.03,1.43,.1,1.43).bezierCurveTo(.18,1.43,.235,1.385,.235,1.3).lineTo(.235,1.175).closePath();let Se=Jr(ge,8),be=new We().makeRotationY(Math.PI/2).setPosition(Q,0,0);W(be,Sn(Se,[[0,ae/2],[0,-ae/2]]),l);for(let xe of[-1,1]){let ue=new We().makeRotationY(xe*Math.PI/2).setPosition(Q+xe*ae/2,0,0),Ae=xe>0?Se:Jr(new ut(Se.map(Ce=>new de(-Ce.x,Ce.y))),1);W(ue,Zr(js(Ae,-.012),.004),l),W(ue,Sn(Ae,oa(-.004,0,.011,Math.PI,0,6)),e)}let Fe=Al(.336,.148,.02),X=new We().makeTranslation(Q,1.292,-.03);W(X,Sn(Fe,[[-.012,.001],[-.008,.009],[0,.012],[.007,.008],[.01,-.002]]),e),W(X,Zr(js(Fe,-.008),.002),o);let me=new We().makeRotationX(-.72).setPosition(Q,1.247,.012);q(me,s,0,0,-.006,.33,.17,.012,.004);for(let xe of[-1,1])q(me,e,xe*.167,-.004,.005,.012,.172,.034,.005);J(me,e,0,-.086,.008,.346,.018,.036,.008);for(let xe of[-1,1])J(me,n,xe*.11,.005,.0015,.012,.13,.005,.002);let Ee=(xe,ue,Ae,Ce)=>{ue.applyMatrix4(Ce??new We),W(O,ue,Ae,le.x,le.y,le.z,xe)},Le=new We().makeRotationX(-.72);for(let xe=0;xe<6;xe++)Ee(se,yu(.318,.02,.008,.003),xe%5?s:e,new We().makeRotationX(.3).setPosition(0,.056-xe*.0225,0));["A","B"].forEach((xe,ue)=>{let Ae=new gt(.25,.2,1,10),{position:Ce}=Ae.attributes;for(let Et=0;Et<Ce.count;Et++){let Lt=Ce.getY(Et)/.1;Ce.setZ(Et,.006+.012*Math.max(0,Lt)**2)}Ae.computeVertexNormals();let Ge=Ae.clone();Ge.index.array.reverse(),Ge.computeVertexNormals(),Ee(se+1+ue,Ae,f,Le),Ee(se+1+ue,Ge,f,Le);let Ze=(Et,Lt,ai,Wn=c)=>Ee(se+1+ue,Et.translate(Lt,ai,.007),Wn,Le);Ze(op(xe,.1,!1),-.058,-.018);for(let[Et,Lt,ai]of[[.052,.012,.092],[.052,-.012,.092],[.036,-.036,.06]])Ze(new tt(ai,.008,.002),Et,Lt);Ze(ei([[.017,0],[.017,.003],[0,.004]],16),.082,-.052,e)}),re.push({door:new H(Q,1.292,-.022).sub(le),paper:new H(Q,1.258,.016).sub(le),first:se})}function Te(){for(let oe of[-1,1]){let se=oe*.668;if(W(k,Sn(Al(.236,.3,.02),oa(0,.02,.007,Math.PI,0,5)),e,se,-.045),T==="gate"){for(let Q of[-1,1]){let ae=se+Q*.052;J(k,o,ae,.002,.024,.07,.16,.02,.009),G(k,n,[[.024,.03],[.023,.044],[.017,.05],[0,.05]],ae,-.012,0,20),J(k,t,ae,.016,.064,.017,.082,.02,.007)}for(let Q=0;Q<5;Q++)G(k,Q===2?e:s,[[.0135,.018],[.013,.028],[0,.03]],se+(Q-2)*.041,-.138,0,12)}else for(let Q=0;Q<3;Q++)for(let ae of[-1,1]){let ge=se+ae*.053,Se=.048-Q*.092;J(k,h,ge,Se,.024,.094,.08,.022,.006),J(k,e,ge,Se-.014,.042,.036,.012,.018,.005),J(k,o,ge,Se+.018,.0355,.05,.015,.002,.001)}for(let Q of[-.222,.148])Z(k,oe*.772,Q,.02,.012)}}ce();let ve=new ut,ye;if(E){ve.moveTo(-.77,-.4).lineTo(.77,-.4).quadraticCurveTo(.873,-.4,.873,-.4+.109).lineTo(.873,-.178).bezierCurveTo(.873,-.015,.728,-.033,.637,.14).bezierCurveTo(.532,.34,.464,.397,.256,.397).lineTo(-.256,.397).bezierCurveTo(-.464,.397,-.532,.34,-.637,.14).bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178).lineTo(-.873,-.4+.109).quadraticCurveTo(-.873,-.4,-.77,-.4),ye=Me(1.16,.178,-.222);let se=Ie(k,0,.054,0,.85);pe(Jr(ve,10),[ye.hole,se]),Xe(),V()}else{ve.moveTo(-.77,-.298).lineTo(.77,-.298).quadraticCurveTo(.873,-.298,.873,-.298+.109).lineTo(.873,.215-.12).quadraticCurveTo(.873,.215,.75,.215).lineTo(-.75,.215).quadraticCurveTo(-.873,.215,-.873,.215-.12).lineTo(-.873,-.298+.109).quadraticCurveTo(-.873,-.298,-.77,-.298),ye=Me(.94,.332,-.045),pe(Jr(ve,7),[ye.hole]),Te();let Q=new We().makeRotationX(v).setPosition(0,1.282,-.082);q(Q,s,0,-.012,-.05,.16,.175,.1,.02),Ie(Q,0,0,.006,.46);for(let ae of[-1,1])T==="gate"?(fe(ae,ae<0?3:8),q(O,s,ae*.236,1.2,-.15,.2,.1,.1,.02)):he(ae,ae<0?3:6)}let qe=new ze(xt(N),A);for(let oe of N)oe.dispose();C.add(qe),i.add(C);let{normal:Ve,travel:z}=p[T],U=new H(3.4,.92,-.3),$=new H,ee=1/0,_e=!1;function ie(){let oe=_e?0:xu(ee),se=_e?+(ee<Ii):vu(ee);P.value[1].copy(Ve).multiplyScalar(-z*oe),P.value[2].copy(P.value[1]),I.value.copy($).lerp(U,se),D.value.w=.12+.5*se}function Be(oe,se){se?P.value[oe].copy(se):P.value[oe].set(0,0,0)}function we(oe,se,Q){let ge=e_(T,oe,se,T===Q);ye.paint(ge,E),ge.lit?$.set(1.5,.3,-.13):$.set(.05,.22,.27),ie(),re.forEach((Se,be)=>{let Fe=ge.lanes&&se[be],{first:X}=Se;if(T==="gate"){let me=cp(Fe,oe.row),Ee=me==="free"?.02:0;P.value[X].set(-Ee,0,0),P.value[X+1].set(Ee,0,0),Be(X+2,me==="spent"&&Se.barred);for(let[Le,xe]of["A","B"].entries())Be(X+3+Le,Fe?.slot===xe&&Se[me])}else{Be(X,(!Fe||Fe.receipt==="Pending")&&Se.door);for(let[me,Ee]of["A","B"].entries())Be(X+1+me,Fe?.receipt===Ee&&Se.paper)}})}return{update:we,press(oe,se){return ee<Ii?!1:(_e=se,ee=oe||se?0:vs,ie(),!0)},tick(oe){ee!==1/0&&(ee+=oe,ee>=Ii&&(ee=1/0),ie())}}}let _={main:b("main",0,-.28),gate:b("gate",-4,-5.28),archive:b("archive",4,-5.28)},S=Object.values(_);function w(T,y,M){for(let E of S)E.update(T,y,M)}function R(T,y=!1,M=!1){return Object.hasOwn(_,T)&&_[T].press(y,M)}function L(T){for(let y of S)y.tick(T)}return w({scene:"deck"},[],"main"),{update:w,press:R,tick:L,anchors:p}}var bu=Math.PI*2,{sin:ys,cos:ca}=Math,Rl=166,{smoothstep:Cl,lerp:la}=it,hp=(i,e,t)=>new H(i,e,t);function ha(i,e,t,n=!1,s=1){let r=[],o=[],a=[];for(let l=0;l<=e;l++)for(let h=0;h<=i;h++){let u=t(h/i,l/e);if(r.push(u.x,u.y,u.z),o.push((u.z-.3*u.x)*s/1e3,(u.y+.3*u.x)*s/1e3),!h||!l)continue;let d=r.length/3-1,f=d-i-2,g=n?d-1:f+1,x=n?f+1:d-1;a.push(f,g,d,f,d,x)}let c=new Qe;return c.setAttribute("position",new Pe(r,3)),c.setAttribute("uv",new Pe(o,2)),c.setIndex(a),c.computeVertexNormals(),c.userData.mapped=!0,c}function up(i){let e=_u(),{gaze:t,lamp:n}=e.ware,s=wt(15246920,.22,1,3),r=wt(16303212,.16,1,3),o=wt(9589290,.34,1,3),a=wt(264206,.4),c=wt(532570,.1,0,1),l=wt(15785144,.16,0,2),h=wt(16777215,.5,0,5),u=wt(16777215,.1,0,6),d=[],f=(y,M)=>(d.push(Mu(M,y)),M);function g(y,M){f(y,ei(M,48).rotateX(-Math.PI/2))}function x(y,M,E=40){f(y,ei(M,E).translate(0,Rl,0))}function m(y,M,E,A=s){let P=Array.from({length:E+1},(D,F)=>y(F/E));f(A,new bn(new Dn(P),E,M,5))}g(a,[[156,0],[156,6],[148,10]]),g(s,[[153,4],[157,8],[157,15],[152,20],[143,22]]),g(o,[[144,20],[139,31],[128,36]]),g(s,[[131,34],[129,40],[122,43],[115,41],[113,35]]),g(a,[[114,37],[112,32],[84,32]]),g(h,[[109,32],[108,37],[104,39],[94,39],[90,37],[89,32]]),g(s,[[86,31],[85,44],[80,50],[70,54],[60,52],[40,46]]);let p=y=>172-84*y**1.4;function v(y){return y<.34?120*Math.sqrt(1-((.34-y)*2.62)**2):120*Math.max(0,1-((y-.34)/.66)**1.9)**.84}function b(y,M,E=0){let A=v(y)+E*Math.min(1,(1-y)*6);return hp(A*ys(M),p(y)+A*1.03*ca(M),112-345*y)}let _=y=>la(1.18,.3,Cl(y,-.05,.9))+.16*ys(Math.PI*Math.min(1,y*1.7));f(c,ha(22,20,(y,M)=>b(M,(2*y-1)*_(M),2.2),!0,2.1));let S=y=>y<.5?v(y):la(v(.5),16,Cl(y,.42,1.3));function w(y,M,E,A,P,D,F){let I=N=>{let O=la(M,E,N);return{s:O,r:S(O),a:la(A,P,N),w:D*ys(Math.PI*(.04+.96*N)**.62)**.8}},C=(N,O,k=0)=>{let{s:Y,r:W,a:q,w:J}=I(N),G=q+O*J/Math.max(W,34),Z=W+F*(1-.6*N)+k;return hp(y*Z*ys(G),p(Y)+Z*1.03*ca(G),112-345*Y)};f(l,ha(9,18,(N,O)=>C(O,2*N-1,8*Math.sqrt(Math.max(0,1-(2*N-1)**2))*(1-.5*O)),y>0)),f(l,ha(2,10,(N,O)=>C(O,2*N-1,-2.5),y<0));for(let N of[-1,1])m(O=>C(O,N),1.9,18);m(N=>C(.05+.85*N,.1-.25*N,7.6*(1-.5*N)),.75,10,o)}for(let y of[-1,1]){let M=y>0;f(l,ha(22,20,(A,P)=>b(P,y*la(_(P),Math.PI,A)),M)),m(A=>b(A*.96,y*_(A*.96),2),2.4,28),w(y,.4,1.3,1.7,2.02,27,5),w(y,.33,1.13,1.5,1.66,33,13),w(y,.27,.92,1.24,1.3,38,21);let E=(A,P)=>b(.24+.058*ca(bu*A)*P,y*(2.24+.13*ys(bu*A)*P),1.6);f(a,ha(14,1,E,M)),m(A=>E(A,1),2,14);for(let A=-2;A<=2;A++){let P=Math.sqrt(1-(A/2.9)**2);m(D=>b(.24+.058*A/2.9,y*(2.24+.13*P*(2*D-1)),2),1.2,4)}}x(o,[[68,88],[69,108],[66,114]]),x(s,[[68,106],[71,111],[71,118],[67,124],[61,126],[56,123],[54,117],[53,109]]),x(a,[[54,114],[52,110],[49,110]]),x(r,[[50.5,108],[50,111.5],[47.5,111.5],[46.5,108]]);for(let y=0;y<12;y++){let M=y%3===0,E=new tt(M?2.6:1.6,M?7:4,2).translate(0,63.5,124.6);f(a,E.rotateZ(y*bu/12).translate(0,Rl,0))}let R=ei([[47.5,108.5],[38,111],[25,113],[12,114],[0,114.3]],40).translate(0,Rl,0);for(let y=0;y<R.attributes.uv.count;y++){let{position:M,uv:E}=R.attributes;E.setXY(y,M.getX(y)/47.5,(M.getY(y)-Rl)/47.5)}f(u,R);let L=new ze(xt(d),e);for(let y of d)y.dispose();L.name="Guide \u2022 charging perch",L.position.set(.69,1.38,-.38),L.rotation.y=-1.24,L.scale.setScalar(.001),L.castShadow=L.receiveShadow=!0,i.add(L);function T(y,M){let E=M?.alert??0,A=M?.dawn??.5;t.value.set(.16+.07*ys(y*.71)*ys(y*.36),.03+.035*ys(y*.91)-.05*E,.3+.07*Cl(A,.5,1)-.13*E+.008*ca(y*1.64),1+.25*Cl(A,.5,1));let P=.82+.1*ca(y*.8);n.value.set(1.3*P,.3*P,-.12*P)}return T(0),{update:T}}function o_(){let e=new Uint8Array(262144),t=317;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let r=0;r<256;r++){let o=n()*36,a=r*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,h=o+45*n(),u=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),d=4*(r*256+c);e[d]=128+h,e[d+1]=190+h+23*u,e[d+3]=255}}let s=new Gt(e,256,256);return s.wrapS=s.wrapT=It,s.magFilter=_t,s.minFilter=Pt,s.generateMipmaps=!0,s.needsUpdate=!0,s}function fp(i){let e=new lt;e.name="Perch \u2022 observation gallery";let t=new Map,n=o_();function s(M,E,A,P=0){let D=new Ke({color:M,metalness:E,roughness:A,vertexColors:!0,emissive:P?M:0,emissiveIntensity:P});return E>.35&&(D.roughnessMap=D.bumpMap=n,D.bumpScale=.018),t.set(D,[]),D}let r=s(330258,.32,.69),o=s(1055015,.48,.6),a=s(2570057,.56,.49),c=s(664132,.39,.4),l=s(14852683,.65,.31,.052),h=s(9786154,.62,.43),u=s(16753206,.57,.32,.78),d=s(16747821,.25,.31,1.95),f=s(16752955,.17,.32,5.1),g=s(8117478,.15,.35,1.3),x=new H(0,1,0),m=new We;function p(M,E,A,P,D,F,I){let C=E.index?E.toNonIndexed():E;C!==E&&E.dispose();let N=C.attributes.position,O=new Float32Array(N.count*3);for(let k=0;k<N.count;k++){let Y=I?I(N.getX(k),N.getY(k),N.getZ(k)):1;O.fill(Y,3*k,3*k+3)}C.setAttribute("color",new et(O,3)),F&&C.applyQuaternion(F),C.translate(A,P,D).applyMatrix4(m),t.get(M).push(C)}function v(M,E,A,P,D,F,I,C=!1){let N=(k,Y)=>.42+.58*(1-(2*k/D)**4)*(1-(2*Y/F)**4),O=new tt(D,F,I,C?4:1,C?4:1);if(M.roughnessMap){let{uv:k,normal:Y}=O.attributes;for(let W=0;W<k.count;W++){let q=Y.getX(W)?I:D,J=Y.getY(W)?I:F;k.setXY(W,E+k.getX(W)*q,A+P+k.getY(W)*J)}}p(M,O,E,A,P,null,C?N:null)}function b(M,E,A,P,D=10){let F=new H(...E),I=new H(...A).sub(F),C=F.addScaledVector(I,.5),N=I.length(),O=new St(P,P,N,D),k=O.attributes.uv;for(let Y=0;Y<k.count;Y++)k.setXY(Y,k.getY(Y)*N,k.getX(Y)*Math.max(1,Math.round(P*Math.PI*2)));p(M,O,C.x,C.y,C.z,new Ht().setFromUnitVectors(x,I.normalize()))}function _(M,E,A,P=.025){b(r,[M,E,A-.005],[M,E,A+.008],P*1.42,8),b(l,[M,E,A+.006],[M,E,A+.017],P,6)}function S(M,E,A,P,D,F=!1){let I=[[-E,0,-1,0]],C=20;for(let k of[-1,1])for(let Y=0;Y<=C;Y++){let W=(1-k)*Math.PI/4+(1-Y/C)*Math.PI/2;I.push([k*E,A,Math.cos(W),Math.sin(W)])}I.push([E,0,1,0]);let N=D/2,O=[[o,.004,N*.3],[h,-.01,N*.38],[u,-.013,N*.5],[l,-.007,N*.6],[r,-.007,N*.81],[h,-.021,N*.88],[l,-.024,N-.003],[u,-.019,N+.009],[l,-.009,N+.016],[h,.009,N+.015],[r,.019,N+.002],[F?d:u,.044,N+.002],[l,.055,N+.018],[a,.069,N+.026],[c,.178,N+.026],[a,.19,N+.019],[l,.201,N+.032],[u,.218,N+.032],[h,.231,N+.019],[o,.26,N-.005],[o,.26,0]];for(let k of[-1,1]){let Y=.004,W=0;for(let[q,J,G]of O){let Z=[],ce=[],pe=[],Me=[],Ie=J-Y,Xe=G-W,V=Math.hypot(Ie,Xe),le=0;for(let[fe,he,Te,ve]of I){let ye=Z.length/3,qe=fe+(P+Y)*Te,Ve=he+(P+Y)*ve;ye&&(le+=Math.hypot(qe-Z[ye*3-6],Ve-Z[ye*3-5]),k>0?Me.push(ye-2,ye,ye+1,ye-2,ye+1,ye-1):Me.push(ye-2,ye+1,ye,ye-2,ye-1,ye+1)),Z.push(qe,Ve,k*W,qe+Ie*Te,Ve+Ie*ve,k*G);let z=[-Te*Xe/V,-ve*Xe/V,k*Ie/V];ce.push(...z,...z),pe.push(le,0,le,V)}let re=new Qe;re.setIndex(Me),re.setAttribute("position",new Pe(Z,3)),re.setAttribute("normal",new Pe(ce,3)),re.setAttribute("uv",new Pe(pe,2)),p(q,re,0,0,M),Y=J,W=G}}}function w(M,E,A,P){let D=new ut,F=P+.25;D.moveTo(P,0),D.lineTo(F,0),D.lineTo(F,F),D.lineTo(0,F),D.absarc(0,0,P,Math.PI/2,0,!0);for(let I of[-1,1]){let C=new qt(D,{depth:.16,bevelEnabled:!1});p(o,C,I*M,E,A-I*.08,new Ht().setFromAxisAngle(x,I===1?0:Math.PI))}}w(6.82,5.02,-7.98,.99),S(-7.84,6.82,5.02,.98,.46,!0),v(r,0,6.275,-7.98,16.1,.095,.16),v(o,0,.142,-7.84,16,.284,.54),v(a,0,.289,-7.84,15.68,.052,.59),v(l,0,.303,-7.533,15.6,.022,.032);for(let M=-6;M<=6;M++){let E=M*1.18;v(r,E,.137,-7.56,1.156,.195,.05),v(a,E,.138,-7.525,1.105,.158,.038,!0),v(h,E,.14,-7.499,.314,.084,.025),v(f,E,.14,-7.481,.264,.038,.013);for(let A of[-1,1])_(E+A*.48,.135,-7.503,.018)}v(r,0,6.39,-2,16.26,.18,12.25);for(let M=0;M<6;M++){let E=-7+M*2;for(let A=-3;A<=3;A++){let P=A*2.18;v(o,P,6.297,E,2.153,.065,1.974),v(a,P,6.249,E,2.04,.037,1.84),v(o,P,6.22,E,2.008,.034,1.806),Math.abs(A)===2&&(v(r,P,6.18,E,.31,.061,1.8),v(l,P,6.143,E,.178,.026,1.56),v(r,P,6.12,E,.128,.023,1.49),v(d,P,6.107,E,.05,.014,1.16))}}for(let M of[-1,1])for(let E of[1.09,3.27,5.45])v(r,E*M,6.19,-2,.143,.14,12),v(l,E*M,6.11,-2,.032,.03,12),v(h,(E+.052)*M,6.115,-2,.016,.02,12);for(let M of[-3.74,1.82,3.68]){S(M,6.46,4.71,1.295,.31);for(let E of[-1,1]){for(let A of[.44,1.05,2.94,3.42,4.24,4.71])_(E*7.875,A,M+.181);v(h,E*7.73,2.29,M,.073,1.16,.15),v(f,E*7.685,2.29,M,.026,1.034,.066)}}function R(M,E,A,P,D=!1){let F=E.length,I=[],C=[];function N(Y){let W=E[(Y+F)%F],q=E[(Y+1)%F];return new de(W[1]-q[1],q[0]-W[0]).normalize()}let O=E.map(([Y,W],q)=>{let J=N(!D&&!q?0:q-1),G=N(!D&&q===F-1?q-1:q),Z=J.add(G).normalize();return Z.multiplyScalar(P/Math.max(.4,Z.dot(G))),[[Y-Z.x,W-Z.y,0],[Y,W,.72*P],[Y+Z.x,W+Z.y,0]]});for(let Y=0;Y<(D?F:F-1);Y++){let W=O[Y],q=O[(Y+1)%F];for(let J=0;J<2;J++)for(let G of[W[J],q[J],q[J+1],W[J],q[J+1],W[J+1]])I.push(...G),C.push(G[0],G[1])}let k=new Qe;k.setAttribute("position",new Pe(I,3)),k.setAttribute("uv",new Pe(C,2)),k.computeVertexNormals(),p(M,k,0,0,A)}function L(M,E,A,P,D,F,I){let C=Array.from({length:16},(N,O)=>{let k=O*Math.PI/8,Y=O%2?.7654:1;return[E+D*Y*Math.cos(k),A+F*Y*Math.sin(k)]});R(M,C,P,I,!0)}function T(M){let E=[[0,5.78],[.23,5.841],[1.76,5.841],[1.84,5.895],[2.68,5.895],[1.69,6.204]],A=E.concat(E.slice(1).reverse().map(([D,F])=>[-D,F])),P=new ut(A.map(([D,F])=>new de(D,F)));p(c,new qt(P,{depth:.085,bevelSize:.015,bevelThickness:.014,bevelSegments:2}),0,0,M-.07),R(u,A,M+.03,.024,!0),L(u,0,6.008,M+.035,.55,.177,.021);for(let D of[-1,1]){L(u,D*1.32,6.02,M+.035,.54,.151,.02);for(let F of[-1,1])R(l,[[.49,.173],[.49,.084],[.66,0],[.83,.084],[.83,.173]].map(([C,N])=>[D*C,6.02+F*N]),M+.034,.021);R(l,[[D*1.88,5.9],[D*1.88,5.97],[D*2.21,6.04]],M+.034,.017);for(let F of[3.78,5.95])v(h,D*F,6.011,M,.71,.13,.14),v(r,D*F,6.011,M+.071,.62,.094,.018),v(f,D*F,6.011,M+.084,.498,.042,.021);for(let F of[1.18,2.62,4.1]){let I=D*7.917;b(h,[I,F,-7.59],[I,F,-7.555],.101,20),b(c,[I,F,-7.554],[I,F,-7.546],.082,20),L(u,I,F,-7.545,.069,.069,.006)}}}T(-7.51);function y(M){let A=-5.73*M,P=new ut;P.moveTo(-1.6,-1.52),P.lineTo(1.6,-1.52),P.lineTo(1.6,1.6),P.lineTo(-1.6,1.6),P.closePath();let D=new Mn(Array.from({length:64},(C,N)=>{let O=-N*Math.PI/32;return new de(1.335*Math.cos(O),1.335*Math.sin(O))}));P.holes.push(D),p(o,new wi(P,32),A,1.52,.012),v(r,A,1.52,-1.08,3.56,3.26,.12),b(o,[A,1.52,-1.06],[A,1.52,-.995],1.3,64),v(r,A,1.52,-.976,.052,2.48,.05);for(let C of[-1,1]){v(h,A+C*.08,1.52,-.935,.084,2.22,.05),v(d,A+C*.08,1.52,-.904,.023,1.33,.018),R(h,[[.23,.92],[.23,.6],[.56,.27],[.56,-.27],[.23,-.6],[.23,-.92]].map(([O,k])=>[A+C*O,1.52+k]),-.994,.025);for(let O of[-.69,-.43,-.21])v(h,A+C*1.315,1.52,O,.077,.57,.095),v(f,A+C*1.271,1.52,O,.019,.409,.044)}let F=new St(1.345,1.345,1.11,48,1,!0);F.scale(-1,1,1);let I=F.attributes.normal;for(let C=0;C<I.count;C++)I.setXYZ(C,-I.getX(C),-I.getY(C),-I.getZ(C));p(o,F,A,1.52,-.47,new Ht().setFromAxisAngle(new H(1,0,0),Math.PI/2));for(let[C,N,O,k]of[[-.91,1.272,.078,a],[-.83,1.244,.018,d],[-.61,1.307,.053,h],[-.36,1.31,.05,l],[-.13,1.33,.022,u],[.02,1.45,.159,o],[.094,1.57,.017,u],[.126,1.475,.057,l],[.155,1.38,.063,c],[.199,1.354,.021,d],[.12,1.312,.047,h],[.083,1.288,.016,f]])p(k,new Zt(N,O,8,64),A,1.52,C);for(let C=0;C<24;C++){let N=C*Math.PI/12;_(A+1.459*Math.cos(N),1.52+1.459*Math.sin(N),.182,.032)}}for(let M of[-1,1]){m.makeRotationY(-M*Math.PI/2).setPosition(M*8,0,0),v(r,-7.6*M,3.15,-.12,.8,6.3,.24),v(r,-.13*M,3.15,-.12,8.26,6.3,.24),v(r,-5.73*M,4.635,-.12,2.96,3.33,.24),v(r,-5.73*M,.052,-.12,2.96,.104,.24),y(M);for(let E=0;E<5;E++){let A=(-3.38+E*1.635)*M;for(let[P,D]of[[.36,.68],[1.954,2.46],[3.69,.938],[5.22,2.06]]){v(P===1.954?c:o,A,P,.032,1.607,D,.06,!0);for(let F of[-1,1])_(A+F*.733,P+D*.5-.077,.062,.018)}for(let P=0;P<7;P++)v(r,A,3.435+P*.085,.071,1.258,.047,.025);v(l,A,.68,.081,1.58,.022,.043);for(let P of[-1,1])R(h,[[.65,2.99],[.65,2.36],[.51,2.22],[.51,1.69],[.65,1.55],[.65,.84]].map(([F,I])=>[A+P*F,I]),.063,.014);v(r,A,.319,.082,.8,.14,.04),v(f,A,.319,.114,.615,.049,.032)}for(let E of[3.18,4.22,4.37,5.65])v(o,-2*M,E,.083,12,.128,.177),v(E===4.37?u:l,-2*M,E,.18,12,.031,.029);for(let E=0;E<8;E++){let A=(-7.25+E*1.5)*M;v(c,A,4.98,.093,1.454,1.02,.144,!0),v(h,A,4.55,.18,1.36,.071,.064),v(u,A,4.545,.222,.64,.019,.027),L(l,A,5.03,.166,.37,.347,.013);for(let P of[-1,1])R(h,[[.716,.17],[.58,.17],[.41,0],[.58,-.17],[.716,-.17]].map(([F,I])=>[A+P*F,5.03+I]),.166,.016)}}m.identity(),v(o,0,5.914,4,16,.828,.33);for(let M of[-1,1]){v(r,M*6.25,2.75,4,3.5,5.5,.33);for(let E=0;E<3;E++){let A=M*(5.25+E*1.07);v(a,A,2.742,3.796,1.049,5.457,.089,!0),v(c,A,2.82,3.721,.916,4.76,.086,!0),v(l,A,.467,3.659,.896,.043,.039);for(let P=0;P<9;P++)v(r,A,4.21+P*.089,3.661,.747,.049,.053);v(r,A,2.8,3.656,.14,1.56,.048),v(f,A,2.8,3.62,.054,1.308,.038)}}w(3.94,4.94,4,.57),S(4,3.94,4.94,.584,.49);for(let M=-4;M<=4;M++)v(r,M*.87,5.995,3.8,.837,.24,.109),v(M===0?f:g,M*.87,5.995,3.73,.61,.033,.042);for(let[M,E,A]of[[.99,.038,l],[.923,.016,h],[.48,.017,a]])b(A,[-7.78,M,-7.35],[7.78,M,-7.35],E,24);for(let M=-5;M<=5;M++){let E=M*1.516;b(o,[E,0,-7.35],[E,.982,-7.35],.035);for(let[A,P,D,F]of[[0,.035,.116,r],[.035,.11,.073,a],[.145,.026,.075,l],[.86,.11,.047,h]])b(F,[E,A,-7.35],[E,A+P,-7.35],D,12);b(h,[E-.058,.99,-7.35],[E+.058,.99,-7.35],.048,18);for(let A of[-1,1])b(l,[E+A*.046,.99,-7.35],[E+A*.067,.99,-7.35],.052,20)}for(let[M,E]of t){let A=xt(E),P=new ze(A,M);P.name="Gallery \u2022 "+M.color.getHexString(),e.add(P);for(let D of E)D.dispose()}return i.add(e),e}var vi=Math.PI,Il=H;function dp(i){let t=new Uint8Array(262144),n=83,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=Array.from({length:64},()=>[s(),s()]);for(let a=0;a<256;a++){let c=i?0:31*s();for(let l=0;l<256;l++){let h=255-c-18*s();if(i){let d=1/0,f=1/0,g=l/32,x=a/32;for(let m=Math.floor(g)-1;m<=Math.floor(g)+1;m++)for(let p=Math.floor(x)-1;p<=Math.floor(x)+1;p++){let[v,b]=r[(m&7)+8*(p&7)],_=(g-m-v)**2+(x-p-b)**2;_<d?(f=d,d=_):_<f&&(f=_)}h-=Math.max(0,1-19*(f-d))*43}let u=4*(a*256+l);t[u]=t[u+1]=t[u+2]=h,t[u+3]=255}}let o=new Gt(t,256,256);return o.wrapS=o.wrapT=It,o.generateMipmaps=!0,o.minFilter=Pt,o.magFilter=_t,o.anisotropy=4,o.needsUpdate=!0,o}function pp(i,e,t,n){let s=[],r=[];i.forEach((a,c)=>{for(let l=0;l<=e;l++)if(s.push(...t(a,l/e)),l&&c){let h=c*(e+1)+l,u=h-e-2;n?r.push(u,h,u+1,u,h-1,h):r.push(u,u+1,h,u,h,h-1)}});let o=new Qe;return o.setAttribute("position",new Pe(s,3)),o.setIndex(r),o.computeVertexNormals(),o}function mp(i){let e=new Map,t=dp(!1),n=dp(!0),s=(I,C,N,O=t)=>new Ke({color:I,metalness:C,roughness:N,map:O,roughnessMap:O}),r=(I,C)=>new Ke({color:I,emissive:I,emissiveIntensity:C}),o=s(15325374,.26,.34,n),a=s(862546,.46,.27,n),c=s(1055013,.37,.49),l=s(3358805,.58,.38),h=s(10132386,.65,.31),u=s(15245646,.64,.27),d=s(9654567,.61,.35),f=s(658965,.06,.81,null),g=s(464424,.55,.1,null),x=r(5430527,3.8),m=r(16749359,3.3),p=r(16763514,4.8),v=r(16737074,1);function b(I,C,N=0,O=0,k=0,Y){let W=C.index?C.toNonIndexed():C;if(Y&&W.applyMatrix4(new We().makeRotationFromEuler(new hn(...Y))),W.translate(N,O,k),!I.map)W.deleteAttribute("uv");else if(I.map===n||I.map===t){let q=W.attributes.position,J=new Float32Array(2*q.count);for(let G=0;G<q.count;G++)J[2*G]=q.getX(G)+.73*q.getZ(G),J[2*G+1]=q.getY(G)+.53*q.getZ(G);W.setAttribute("uv",new et(J,2))}e.has(I)||e.set(I,[]),e.get(I).push(W)}function _(){for(let[I,C]of e){let N=new ze(xt(C),I);N.name="Hangar",i.add(N);for(let O of C)O.dispose()}e.clear()}function S(I,C,N,O,k,Y,W,q=0,J){b(I,q?new jn(k,Y,W,1,q):new tt(k,Y,W),C,N,O,J)}function w(I,C,N,O,k,Y,W="y",q=k){let J=k<.035?8:k<.1?14:28;b(I,new St(q,k,Y,J),C,N,O,W==="x"?[0,0,-vi/2]:W==="z"?[vi/2,0,0]:null)}function R(I,C,N,O=16){let k=new Dn(C.map(Y=>new Il(...Y)));b(I,new bn(k,O,N,8))}function L(I,C,N,O){let k=new Il(...C),Y=new Il(...N),W=k.clone().lerp(Y,.5),q=new St(O,O,k.distanceTo(Y),8);q.applyQuaternion(new Ht().setFromUnitVectors(new Il(0,1,0),Y.sub(k).normalize())),b(I,q,W.x,W.y,W.z)}function T(I,C,N,O,k,Y){let W=new ut(C.map(([q,J])=>new de(q,J)));b(I,new qt(W,{depth:N,bevelSize:O,bevelThickness:O,bevelSegments:1}),...k,Y)}function y(I,C,N,O,k,Y){let W=document.createElement("canvas");W.width=1024,W.height=160;let q=W.getContext("2d");if(!q)return;q.fillStyle="#0a1a30",q.fillRect(0,0,1024,160),q.strokeStyle="#dca562",q.lineWidth=5,q.strokeRect(10,10,1004,140),q.font="600 92px sans-serif",q.textAlign="center",q.fillStyle="#ffe4b5",q.fillText(I,512,114,904);let J=new un(W);J.colorSpace=yt,J.anisotropy=4,b(new mt({map:J}),new gt(k,Y),C,N,O,[0,vi,0])}let M=document.createElement("canvas");M.width=M.height=128;let E=M.getContext("2d");if(E){let I=E.createRadialGradient(64,64,0,64,64,64);I.addColorStop(0,"#000000ea"),I.addColorStop(.55,"#00000095"),I.addColorStop(1,"#00000000"),E.fillStyle=I,E.fillRect(0,0,128,128);let C=new mt({map:new un(M),transparent:!0,depthWrite:!1});for(let[N,O,k,Y]of[[0,10,4,7.6],[0,10.6,11,3.8],[4.6,6.5,2.3,1.9],[-6,6.6,2.4,2],[0,7.76,1,.86],[-1.85,10.5,1,.9],[1.85,10.5,1,.9]])b(C,new gt(k,Y),N,.016,O,[-vi/2,0,0])}let A=[[6.61,1.23,0,0,0,.35],[6.79,1.34,.21,.091,0,.34],[7.03,1.42,.46,.225,0,.36],[7.21,1.49,.59,.333,.59,.7],[7.52,1.61,.78,.531,.91,1.01],[7.96,1.74,.964,.769,1.136,1.24],[8.32,1.81,1.05,.895,1.211,1.32],[8.65,1.83,1.116,.967,1.225,1.37],[8.91,1.84,1.166,.986,1.19,1.36],[9.08,1.84,1.185,.991,1.06,1.29],[9.22,1.84,1.196,.99,.711,1.119],[9.35,1.84,1.2,.985,0,.84],[9.6,1.84,1.2,.94,0,.605],[10.21,1.84,1.2,.88,0,.51],[11.14,1.84,1.2,.762,0,.622],[11.56,1.85,1.115,.686,0,.793],[11.94,1.86,.975,.602,0,1.12],[12.36,1.88,.743,.486,0,1.364],[12.75,1.93,.492,.345,0,1.43],[13.06,2,.25,.184,0,1.46],[13.26,2.08,0,0,0,1.47]],P=[[.78,1.83,8.69,12.21,.31],[1.13,1.9,8.73,12.2,.25],[1.48,1.967,8.975,12.19,.206],[1.94,1.992,9.214,12.179,.17],[2.51,2.005,9.49,12.16,.142],[3.02,2.02,9.7,12.096,.121],[3.47,2.055,9.866,12.058,.102],[3.87,2.119,10.02,11.978,.084],[4.2,2.215,10.18,11.86,.067],[4.49,2.33,10.34,11.72,.053],[4.71,2.465,10.53,11.57,.043],[4.875,2.61,10.75,11.41,.03],[4.958,2.73,10.94,11.29,.021],[4.992,2.817,11.18,11.18,0]],D=P.map(([I,C,N,O,k])=>[.94*I,C-.545,N+(O-N)*.235,O-.1*(O-N),k*.83]);for(let I of[-1,1]){[[g,16],[u,1],[a,9],[u,1],[o,12],[u,1],[o,15]].forEach(([N,O],k)=>{b(N,pp(A,O,([Y,W,q,J,G,Z],ce)=>{let pe=[0,G,G+.035,Z,Z+.034,1.65,1.695,vi],Me=it.lerp(pe[k],pe[k+1],ce);return[I*q*Math.sin(Me),W+J*Math.cos(Me),Y]},I>0))});for(let[N,O]of[[9.72,.928],[10.23,.877],[10.74,.812]]){let q=function(J,G,Z,ce,pe,Me,Ie,Xe=0){S(J,I*(Y+G*Math.cos(W)-Z*Math.sin(W)),2.296+Z*Math.cos(W)+G*Math.sin(W),N+ce,pe,Me,Ie,Xe,[0,0,I*W])},k=Math.asin(.456/O),Y=1.2*Math.cos(k),W=Math.atan(1.2*Math.tan(k)/O);q(u,-.018,0,0,.105,.217,.475,.052),q(g,.006,0,0,.086,.185,.438,.042),q(m,.052,-.047,0,.009,.018,.194),q(d,.054,0,-.11,.012,.173,.015)}for(let N of[P,D]){let O=[0,.35,2.83,3.49,5.9,2*vi];[u,o,u,a,u].forEach((k,Y)=>{b(k,pp(N,Y===1||Y===3?16:3,([W,q,J,G,Z],ce)=>{let pe=it.lerp(O[Y],O[Y+1],ce);return[I*W,q+Z*Math.sin(pe),(J+G-(G-J)*Math.cos(pe))/2]},I<0))})}for(let[N,O,k,Y,W,q,J]of[[a,1.438,10.751,1.71,.437,2.406,.204],[u,1.44,9.57,1.62,.294,.235,.113],[c,1.44,9.496,1.559,.24,.126,.058],[l,1.44,9.44,1.41,.167,.09,.044],[x,1.44,9.389,1.263,.063,.052,.026],[u,1.44,11.94,1.493,.328,.229,.095],[c,1.44,12.047,1.406,.245,.144,.068],[x,1.44,12.119,1.14,.056,.036,.018]])S(N,2.03*I,O,k,Y,W,q,J);for(let N=0;N<5;N++)S(d,2.883*I,1.416,10.26+N*.174,.024,.199,.075,.011,[.25,0,0]);S(I>0?x:v,I*4.868,2.615,11.06,.04,.049,.215,.019)}for(let[I,C]of[[0,7.76],[-1.85,10.5],[1.85,10.5]]){w(h,I,.77,C,.066,.93),w(l,I,.84,C,.109,.42),w(u,I,.65,C,.115,.075),L(l,[I,.38,C],[I*.83,1.2,C+.55],.058);for(let N of[-1,1])w(f,I+N*.149,.255,C,.255,.15,"x"),w(h,I+N*.226,.255,C,.147,.024,"x"),w(l,I+N*.247,.255,C,.07,.03,"x"),S(u,I,.085,C+N*.29,.52,.15,.16,.03)}S(a,0,.098,7.29,.91,.18,.32,.046),S(m,0,.122,7.12,.54,.04,.02);for(let I of[-1,1])L(u,[I*.36,.11,7.32],[I*.31,.35,7.76],.057),w(l,I*.31,.28,7.76,.12,.113,"x");let F=4.6;S(l,F,.452,6.664,1.492,.216,.926,.067),S(d,F,.564,6.662,1.37,.071,.879,.026),S(c,F,.916,6.646,1.263,.762,.86,.12),S(o,F,.914,6.681,1.39,.718,.824,.125),S(a,F,.968,6.617,.817,.792,.898,.094),S(u,F,1.298,6.577,.813,.078,.86,.035),S(o,F,1.341,6.576,.817,.113,.871,.054),S(c,F,1.164,6.174,.793,.281,.177,.056),S(l,F,1.168,6.077,.279,.23,.041,.02),S(f,F,1.168,6.052,.24,.191,.021);for(let I=-2;I<=2;I++)S(d,F,1.168+I*.034,6.037,.236,.011,.018);S(u,F,.918,6.155,.626,.211,.072,.029),S(c,F,.918,6.111,.589,.178,.043,.02),y("TUG   /   02",F,1.342,6.137,.523,.083);for(let I of[-.068,0,.068])w(x,F+I,.921,6.083,.015,.029,"z");for(let[I,C,N,O]of[[d,1.403,.314,.052],[u,1.432,.289,.046],[l,1.477,.269,.081],[u,1.52,.23,.015],[c,1.53,.203,.016],[h,1.54,.167,.014],[u,1.557,.073,.036],[v,1.58,.05,.018]])w(I,F,C,6.51,N,O);for(let I=0;I<12;I++){let C=I*vi/6;w(d,F+.247*Math.cos(C),1.519,6.51+.247*Math.sin(C),.013,.012)}R(u,[[F-.35,1.313,6.972],[F-.34,1.507,6.972],[F-.25,1.546,6.972],[F+.25,1.546,6.972],[F+.34,1.507,6.972],[F+.35,1.313,6.972]],.025,24),S(l,F,1.394,6.915,.442,.149,.16,.052);for(let I of[-1,1]){let C=F+I*.552;for(let k of[6.352,6.928]){w(f,C,.189,k,.189,.157,"x");for(let Y of[-1,1])w(c,C+Y*.08,.189,k,.16,.019,"x"),w(u,C+Y*.093,.189,k,.125,.012,"x"),w(l,C+Y*.102,.189,k,.107,.012,"x");for(let Y=0;Y<16;Y++){let W=Y*vi/8;S(l,C,.189+.188*Math.cos(W),k+.188*Math.sin(W),.147,.007,.011,0,[W,0,0])}L(u,[C+I*.12,.192,k],[C+I*.12,.36,k+.06],.041),w(d,C+I*.13,.189,k,.061,.06,"x"),w(u,C+I*.165,.189,k,.039,.019,"x"),S(l,C,.451,k,.433,.222,.383,.051),w(u,C+I*.174,.576,k,.03,.031)}S(d,F+I*.695,.931,6.7,.04,.453,.611,.02),S(o,F+I*.713,.931,6.7,.034,.427,.582,.016),S(u,F+I*.731,.961,6.71,.026,.289,.422,.012),S(f,F+I*.746,.961,6.71,.009,.251,.384);for(let k=-4;k<=4;k++)S(d,F+I*.751,.961,6.71+.04*k,.014,.243,.014);for(let k of[6.36,6.931])w(d,C,1.266,k,.049,.072),w(u,C,1.309,k,.043,.025);R(u,[[C,1.29,6.36],[C,1.414,6.383],[C,1.451,6.462],[C,1.451,6.835],[C,1.414,6.915],[C,1.29,6.931]],.026,24),R(f,[[F+I*.144,1.407,6.866],[F+I*.254,1.46,6.821],[F+I*.429,1.407,6.666],[C,1.34,6.465],[C,1.257,6.457]],.036),w(u,C,1.289,6.457,.049,.045);let N=F+I*.268;S(d,N,1.166,6.075,.222,.21,.109,.051),S(u,N,1.166,6.04,.207,.196,.083,.04),S(m,N,1.166,6.001,.167,.153,.048,.023),S(p,N,1.166,5.978,.125,.108,.008);for(let k of[-1,1])S(d,N+k*.036,1.166,5.968,.007,.16,.012),S(d,N,1.166+k*.032,5.968,.17,.007,.012);let O=F+I*.533;for(let[k,Y,W,q]of[[c,6.271,.176,.14],[u,6.2,.161,.062],[l,6.157,.138,.077],[d,6.116,.13,.024],[h,6.051,.101,.131],[u,5.998,.116,.044]])w(k,O,.956,Y,W,q,"z");R(f,[[O+I*.084,1.1,6.267],[O+I*.091,1.118,6.123],[O+I*.049,1.076,5.956],[O,1.02,5.953]],.019),w(l,O-I*.067,.956,5.954,.098,.299,"x"),w(u,O+I*.09,.956,5.954,.078,.038,"x"),w(c,O+I*.115,.956,5.954,.056,.025,"x");for(let k of[-1,1]){T(h,[[.16,.009],[.16,.085],[.217,.141],[.336,.141],[.384,.115],[.384,.066],[.305,.087],[.249,.087]].map(([W,q])=>[-I*W,k*q]),.096,.009,[O,.956,5.891]);for(let[W,q]of[[.202,.078],[.349,.111]])w(d,O-I*W,.956+k*q,5.879,.017,.014,"z");for(let W=0;W<4;W++)S(c,O-I*(.263+.027*W),.956+k*.077,5.937,.021,.033,.093)}}S(l,-6,.121,6.6,1.58,.23,1.39,.04);for(let I of[-6.49,-6,-5.51]){for(let N of[6.32,6.88]){w(a,I,.971,N,.211,1.48),w(o,I,1.69,N,.212,.211,"y",.085),w(u,I,1.851,N,.062,.167),w(h,I,1.169,N,.215,.49);for(let O of[.53,1.56])w(u,I,O,N,.222,.083);w(l,I,1.93,N,.041,.32)}w(l,I,2.08,6.6,.045,.64,"z"),w(u,I,1.81,6.158,.128,.165,"z"),w(o,I,1.81,6.071,.089,.016,"z"),w(c,I,1.81,6.078,.109,.017,"z");for(let N=-3;N<=3;N++){let O=N*vi/5;S(d,I-.073*Math.sin(O),1.81+.073*Math.cos(O),6.061,.006,.017,.007,0,[0,0,O])}let C=.43+(I+6)*.88;S(a,I-.033*Math.sin(C),1.81+.033*Math.cos(C),6.055,.009,.071,.009,0,[0,0,C]),w(u,I,1.81,6.05,.014,.017,"z"),R(d,[[I,1.81,6.18],[I,2.011,6.19],[I,2.08,6.32]],.034,9),S(c,I,1.061,6.108,.12,.241,.04,.018),S(x,I,1.061,6.084,.078,.171,.015)}w(u,-6,2.08,6.6,.054,1.39,"x");for(let I of[-6.747,-5.253]){for(let C of[5.96,7.24])S(l,I,1.182,C,.082,2.122,.087);S(l,I,2.232,6.6,.09,.087,1.36),S(u,I,1.29,6.6,.09,.083,1.34);for(let C of[.44,1.34,2.23])w(u,I,C,5.921,.04,.032,"z")}for(let I of[.44,1.34,2.23])S(l,-6,I,5.96,1.52,.091,.086);S(m,-6,2.224,5.913,1.19,.025,.009),y("FUEL   /   06",-6,1.344,5.911,1.23,.2),_(),S(c,0,3.15,14.08,16,6.3,.18),S(c,0,6.39,9,16,.18,10);for(let I of[-1,1]){S(c,I*8.09,3.15,9,.18,6.3,10),S(l,I*7.894,.226,9,.204,.452,10),S(u,I*7.788,.429,9,.037,.043,10),S(a,I*7.949,2.16,9,.079,3.235,10);for(let N=0;N<5;N++){let O=5+N*2;S(d,I*7.787,.241,O,.053,.159,.769),S(m,I*7.759,.241,O,.018,.087,.641);for(let J of[.684,.952])w(u,I*7.808,J,O,.015,2,"z");for(let J of[-1,1])w(u,I*7.808,.703,O+J*.496,.017,.509),S(c,I*7.868,2.196,O+J*.608,.072,3.071,.117);S(l,I*7.849,1.857,O,.097,.978,.186,.042),S(d,I*7.789,1.857,O,.048,.9,.134),S(m,I*7.762,1.857,O,.022,.762,.055),S(l,I*7.591,3.184,O,.794,.141,1.461,.053),S(u,I*7.192,3.215,O,.028,.033,1.333),S(m,I*7.19,3.151,O,.027,.052,.321);for(let J of[3.4,3.551])w(d,I*7.226,J,O,.016,1.335,"z");for(let J of[-.66,0,.66])w(u,I*7.226,3.4,O+J,.017,.316);S(l,I*4,6.222,O,7.91,.147,1.932);for(let J of[1.31,3.13,5.23])S(c,I*J,6.038,O,.236,.239,2);let k=[[7.762,0],[7.762,2.21],[7.453,3.27],[7.231,4.082],[6.713,4.429],[2.106,5.873],[0,5.873]],Y=[[8,0],[8,2.27],[7.765,3.4],[7.531,4.243],[6.87,4.711],[2.144,6.182],[0,6.182]],W=k.concat(Y.reverse()).map(([J,G])=>[I*J,G]),q=O+.785;T(l,W,.144,.01,[0,0,q]);for(let J=1;J<k.length;J++){let[G,Z]=k[J-1],[ce,pe]=k[J];L(u,[I*G,Z,q],[I*ce,pe,q],.029),J===5&&L(m,[I*G,Z,q-.027],[I*ce,pe,q-.027],.009)}}S(a,I*3.03,2.801,13.967,6.018,5.591,.098);for(let N=0;N<15;N++)S(c,I*(.274+N*.388),2.638,13.901,.369,5.261,.06);S(u,I*.103,2.656,13.843,.047,5.291,.059),S(l,I*6.095,2.768,13.882,.244,5.478,.179),S(m,I*6.041,2.138,13.784,.031,4.21,.031);let C=[[.385,.01],[.385,3.846],[1.058,4.514],[4.803,4.514],[5.604,3.698],[5.604,.01]];for(let N=1;N<C.length;N++){let[O,k]=C[N-1],[Y,W]=C[N];L(d,[I*O,k,13.836],[I*Y,W,13.836],.047),L(u,[I*O,k,13.792],[I*Y,W,13.792],.014)}S(u,I*3.5,.336,13.835,6.943,.053,.071);for(let N of[1.241,3.071,4.958,6.992])S(d,I*N,.177,13.846,.671,.134,.126),S(m,I*N,.177,13.781,.563,.073,.032)}for(let I of[-1.13,0,1.13]){let C=Array.from({length:16},(N,O)=>{let k=O%2?.397:.521;return[I+k*Math.cos(O*vi/8),5.377+k*Math.sin(O*vi/8),13.753]});for(let N=0;N<16;N++)L(u,C[N],C[(N+1)%16],.032)}return S(a,0,5.363,13.888,3.527,1.077,.18),S(d,0,4.547,13.838,3.291,.563,.149,.045),y("BAY  03    /    SURVEY",0,4.547,13.759,3.186,.494),_(),{update(I){v.emissiveIntensity=.45+2.9*Math.pow(.5+.5*Math.sin(I*4),6)}}}var $r=6.3,Eu=Math.PI*2;function a_(){return new Rt({transparent:!0,depthWrite:!1,side:en,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function c_(){let i=document.createElement("canvas");i.width=768,i.height=320;let e=i.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new un(i);return t.colorSpace=yt,t.anisotropy=4,new mt({map:t,toneMapped:!1})}function l_(){return new Rt({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function h_(){let i=[],t=Eu/10;for(let n=0;n<10;n++){let s=new gt(1,1,8,12),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)+.5,c=r.getY(o)+.5,l=t*(n-1.025*a)+.78*(1-c)**2,h=.253+.146*c,u=.047+.037*c+.024*a+.006*Math.sin(Math.PI*a);r.setXYZ(o,h*Math.cos(l),h*Math.sin(l),u)}s.computeVertexNormals(),i.push(s)}return xt(i)}function gp(i){let e=new lt;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,i.add(e);function t(y,M,E,A=0,P=0,D=0){let F=new ze(M,E);return F.position.set(A,P,D),y.add(F),F}let n=new Ke({color:2178138,metalness:.63,roughness:.26}),s=new Ke({color:264984,metalness:.49,roughness:.28}),r=new Ke({color:14524764,metalness:.69,roughness:.24}),o=new Ke({color:4982534,emissive:16721674}),a=new mt({color:16758340,toneMapped:!1}),c=t(e,new gt(16,$r),a_(),0,0,-.05),l=new lt;e.add(l),t(l,new tt(16,.18,.092),s),t(l,new tt(16,.018,.008),o,0,-.06,.05),t(l,new tt(16,.014,.01),r,0,.079,.05);let h=[],u=[];for(let y=-8;y<8;y++){h.push(new tt(.976,.094,.01).translate(y+.5,.022,.051));for(let M=0;M<3;M++)u.push(new tt(.044,.06,.004).rotateZ(Math.sign(y+.5)*.44).translate(y+.41+M*.09,.022,.058))}t(l,xt(h),n),t(l,xt(u),a);let d=l.clone();e.add(d);let f=new lt;t(f,new jn(1.4,.63,.072,2,.036),r),t(f,new gt(1.348,.571),c_(),0,0,.037),f.position.set(-4.17,.86,0);let g=f.clone();g.position.x=-f.position.x,e.add(f,g);let x=new lt;e.add(x);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([y,M])=>new de(y,M));t(x,new fi(m,80),s).rotation.x=Math.PI/2,t(x,new Ns(.4,.495,80),n,0,0,.083);let p=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([y,M,E])=>new Zt(y,M,8,80).translate(0,0,E));t(x,xt(p),r),t(x,new Zt(.423,.007,6,80),o,0,0,.094),t(x,new St(.238,.248,.05,64,1,!0),s,0,0,.077).rotation.x=Math.PI/2;let v=new lt;x.add(v);let b=[],_=[];for(let y=0;y<12;y++){let M=y*Eu/12;b.push(new Zt(.471,.008,6,9,.29).rotateZ(M+.117)),_.push(new ko(.021).translate(.47,0,0).rotateZ(M))}t(x,xt(b),a,0,0,.087),t(x,xt(_),r,0,0,.088),t(v,h_(),n);let S=new Yt(.24,64,20,0,Eu,0,Math.PI/2);S.rotateX(Math.PI/2).scale(1,1,.52);let w=t(x,S,l_(),0,0,.077),R=0;function L(y,M,E){if(R=it.clamp(R+(E?1.18:-1.48)*M,0,1),e.visible=R>0,!e.visible)return;let A=it.smootherstep(R,0,1),P=$r*(1-A),D=Math.min(1,$r*A/.36);l.scale.y=d.scale.y=D,l.position.y=P+.09*D,d.position.y=$r-.09*D,c.position.y=$r-$r*A/2,c.scale.y=A;let F=it.smoothstep(A,.82,1);f.visible=g.visible=F>0,f.scale.y=g.scale.y=F,x.position.y=3.38+.047*Math.sin(y*1.8),x.scale.setScalar(it.smoothstep(A,.52,.77)),x.visible=A>.52,v.rotation.z=y*.17+(1-A)*3;let I=.15*(1+Math.cos(4*y))+(1-F)*Math.pow(Math.cos(10*R),4);w.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(y*1.36)),w.material.uniforms.flash.value=I,o.emissiveIntensity=1.05+I*1.65,c.material.uniforms.clock.value=y,c.material.uniforms.flash.value=I}function T(y){e.rotation.y=y?Math.PI:0}return{update:L,faceLab:T}}var yi=Math.PI,_s=14732979,wn=927565,ti=2571347,Qs=463647,sn=13797951;function u_(){let e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=(s+.5)/128,o=(n+.5)/128,a=.5-.25*Math.cos(2*yi*o),c=Math.abs(Math.abs(2*r-1)-a),l=Math.hypot(Math.abs(2*r-1)-.25,2*Math.min(o,1-o)),h=3*Math.sin(s*419+n*31)*Math.cos(n*19-s*37),u=4*(s+n*128),d=l<.042?1:.65*(1-it.smoothstep(c,.006,.025));e[u]=12+147*d+h,e[u+1]=37+68*d+h,e[u+2]=78-24*d+h,e[u+3]=255}let t=new Gt(e,128,128);return t.colorSpace=yt,t.magFilter=_t,t.minFilter=Pt,t.generateMipmaps=!0,t.wrapT=t.wrapS=It,t.needsUpdate=!0,t}function Tn(i,e,t,n,s){let r=new lt;return r.name=e,r.position.set(t,n,s),i.add(r),r}function xp(i){let e=Tn(i,"Vega",0,0,0),t=new Ke({vertexColors:!0,metalness:.41,roughness:.29}),n=new Ke({map:u_(),metalness:.29,roughness:.26}),s=new Ke({color:15901518,metalness:.73,roughness:.23}),r=new Ke({color:200736,metalness:.48,roughness:.16}),o=new Ke({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new mt({vertexColors:!0}),c=new Ke({color:10176790,emissive:16749086}),l=new Ke({color:15246165,emissive:16747284}),h=new Map;function u(C,N,O,k,Y,W,q=0,J=0,G=0){if(N.index){let pe=N.toNonIndexed();N.dispose(),N=pe}let Z=O.isMaterial?O:t;if(Z.map||N.deleteAttribute("uv"),N.rotateX(q).rotateY(J).rotateZ(G).translate(k,Y,W),Z===t){let pe=new He(O),Me=new Float32Array(N.attributes.position.count*3);for(let Ie=0;Ie<Me.length;Ie+=3)pe.toArray(Me,Ie);N.setAttribute("color",new et(Me,3))}h.has(C)||h.set(C,new Map);let ce=h.get(C);ce.has(Z)||ce.set(Z,[]),ce.get(Z).push(N)}function d(C,N,O,k,Y,W,q,J,G,...Z){let ce=new jn(W,q,J,G>.075?5:G>.04?3:G>.01?2:1,G);if(N===n){let pe=ce.attributes.uv;for(let Me=0;Me<pe.count;Me++)pe.setXY(Me,pe.getX(Me)*3,pe.getY(Me)*2)}u(C,ce,N,O,k,Y,...Z)}function f(C,N,O,k,Y,W,q,J,G="y"){let Z=W<.012?8:W<.07?16:32;u(C,new St(W,q,J,Z),N,O,k,Y,G==="z"?yi/2:0,0,G==="x"?-yi/2:0)}function g(C,N,O,k,Y,W,q,J="x"){u(C,new Zt(W,q,6,W>.06?36:24),N,O,k,Y,0,J==="x"?yi/2:0)}function x(C,N,O,k,Y,W,q){let J=[],G=[],Z=[],Me=yi*W/2,Ie=k-2*W,Xe=Y-2*W,V=4*Me+2*(Ie+Xe),le=[0,Me+Ie,2*Me+Ie+Xe,3*Me+2*Ie+Xe,V];for(let[fe,[he,Te]]of q.entries())for(let ve=0;ve<37;ve++){let ye=Math.floor(ve/9),qe=ve%9/8,Ve=(ye+qe)*yi/2,z=(ye===1||ye===2?-1:1)*(k/2-W),U=(ye%4<2?1:-1)*(Y/2-W);if(J.push(z+(W+Te)*Math.cos(Ve),U+(W+Te)*Math.sin(Ve),he),G.push(14*(le[ye]+Me*qe)/V,fe/(q.length-1)),ve&&fe){let $=fe*37+ve;Z.push($-37-1,$-37,$,$-37-1,$,$-1)}}let re=new Qe;re.setIndex(Z),re.setAttribute("position",new Pe(J,3)),re.setAttribute("uv",new Pe(G,2)),re.computeVertexNormals(),u(C,re,N,0,O,0)}function m(C,N,O,k,Y){let W=new ut;for(let q=0;q<16;q++){let J=q*yi/8,G=q%2?k*.58:k;W[q?"lineTo":"moveTo"](Math.sin(J)*G,Math.cos(J)*G)}W.closePath(),u(C,new wi(W),Y,0,N,O)}let p=Tn(e,"Pelvis",0,.59,0),v=Tn(p,"Breathing chassis",0,.085,0);d(p,wn,0,.012,0,.325,.138,.214,.06),d(p,ti,0,.023,0,.332,.032,.22,.015),d(p,sn,0,.024,.111,.072,.03,.009,.004),f(p,Qs,0,.095,0,.111,.121,.08),f(p,sn,0,.097,0,.118,.118,.014),d(v,_s,0,.167,0,.39,.274,.278,.094),d(v,n,0,.175,.094,.283,.235,.114,.055),x(v,s,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),d(v,ti,0,.167,-.112,.253,.213,.103,.046);for(let C=0;C<4;C++)d(v,Qs,0,.118+C*.031,-.164,.146,.013,.01,.004);f(v,Qs,0,.198,.15,.061,.061,.012,"z"),g(v,s,0,.198,.156,.056,.0045,"z"),m(v,.198,.157,.051,s),m(v,.198,.158,.031,wn),m(v,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((C,N)=>{for(let[O,k,Y,W]of C){let q=(Y-O)*.022,J=(W-k)*.028;u(v,new tt(Math.hypot(q,J)+.003,.0045,.003),_s,(N-1.5)*.035+(O+Y-1)*.011,.098+(k+W)*.014,.152,0,0,Math.atan2(J,q))}}),f(v,ti,0,.313,0,.093,.111,.071),f(v,sn,0,.307,0,.105,.105,.015);let _=Tn(v,"Gimbal",0,.342,0);d(_,_s,0,.151,-.01,.521,.352,.398,.128),x(_,n,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let C of[-.077,.027])x(_,s,.151,.521,.352,.128,[[C-.005,-.001],[C-.003,.006],[C+.003,.006],[C+.005,-.001]]);x(_,wn,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),x(_,s,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),d(_,r,0,.151,.157,.473,.262,.116,.057),d(_,wn,0,.15,-.195,.225,.095,.04,.019),d(_,o,0,.151,-.216,.114,.009,.006,.003);let S=Tn(_,"Eyes",0,.166,.215),w=Tn(_,"Transmitter",0,.075,.215),R=[];for(let C=0;C<=3;C++){let N=Tn(w,"Voice lamps",0,.0012*C*C,0);for(let O of C?[-1,1]:[1])d(N,l,O*.012*C,0,0,.008,.007,.005,.0025);R.push(N)}let L=Tn(_,"Aerial",.265,.171,-.068);f(L,ti,0,.073,0,.006,.012,.151),f(L,sn,0,.09,0,.012,.013,.024),f(L,sn,0,.144,0,.015,.008,.019),u(L,new Yt(.015,14,10),l,0,.159,0);let T=[],y=.277;for(let C of[-1,1]){let N=Tn(S,"Optic",C*.091,0,0),O=new Lo(.025,.041,6,20,6),k=O.attributes.position,Y=new et(new Float32Array(k.count*3),3);for(let pe=0;pe<k.count;pe++){let Ie=Math.max(0,k.getZ(pe)/.025)**2*(1+6*k.getY(pe));Y.setXYZ(pe,.012+.66*Ie**3,.29+2.2*Ie,.56+2.9*Ie)}O.setAttribute("color",Y),O.scale(1,1,.33),u(N,O,a,0,0,0),f(_,ti,C*.25,.146,-.025,.105,.105,.052,"x"),f(_,wn,C*.28,.146,-.025,.096,.096,.014,"x"),g(_,s,C*.281,.146,-.025,.096,.0075),g(_,s,C*.288,.146,-.025,.071,.003),f(_,Qs,C*.29,.146,-.025,.065,.065,.012,"x"),g(_,s,C*.294,.146,-.025,.055,.005),f(_,s,C*.297,.146,-.025,.031,.031,.01,"x"),f(_,c,C*.302,.146,-.025,.021,.021,.004,"x");for(let pe=0;pe<8;pe++){let Me=pe*yi/4;f(_,s,C*.288,.146+.081*Math.sin(Me),-.025+.081*Math.cos(Me),.0045,.0045,.005,"x")}for(let pe=-1;pe<=1;pe++)d(_,ti,C*.147+pe*.018,.124,-.207,.009,.04,.009,.004,0,0,C*.26);let W=Tn(v,"Shoulder",C*.229,.222,0),q=Tn(W,"Elbow",0,-.221,0);f(W,ti,0,0,0,.068,.068,.133,"x"),d(W,wn,C*.02,.003,0,.124,.148,.167,.057),f(W,sn,C*.081,.006,0,.042,.042,.012,"x"),f(W,wn,C*.088,.006,0,.032,.032,.009,"x"),f(W,sn,C*.093,.006,0,.015,.015,.005,"x"),d(W,sn,C*.022,0,.083,.045,.009,.004,.002),f(W,wn,0,-.128,0,.054,.039,.148),f(W,sn,0,-.172,0,.05,.049,.014),f(q,ti,0,0,0,.049,.049,.105,"x"),f(q,Qs,C*.053,0,0,.032,.032,.009,"x"),d(q,_s,0,-.11,0,.114,.151,.126,.042),d(q,wn,C*.056,-.11,0,.008,.083,.038,.004),d(q,sn,C*.061,-.11,0,.004,.059,.008,.002),f(q,wn,0,-.18,0,.055,.05,.034),f(q,sn,0,-.196,0,.05,.05,.009);let J=Tn(q,"Gripper",0,-.202,0);d(J,ti,0,-.038,0,.071,.075,.097,.026),d(J,wn,C*.027,-.038,0,.036,.065,.093,.017);for(let pe=-1;pe<=1;pe++)d(J,_s,-C*.008,-.084,pe*.031,.046,.058,.026,.012,0,0,-C*.28);d(J,_s,-C*.035,-.047,.045,.031,.061,.032,.014,-.43);let G=Tn(p,"Hip",C*.099,0,0),Z=Tn(G,"Knee",0,-y,0),ce=Tn(Z,"Ankle",0,-y,0);f(G,ti,0,-.139,0,.059,.055,.272),d(G,_s,0,-.143,0,.141,.171,.154,.052),f(G,sn,0,-.215,0,.066,.066,.014),f(Z,Qs,0,0,0,.066,.066,.135,"x"),f(Z,sn,C*.069,0,0,.045,.045,.008,"x"),f(Z,ti,C*.074,0,0,.035,.035,.01,"x"),d(Z,wn,0,-.022,.047,.119,.107,.07,.034),f(Z,ti,0,-.166,0,.059,.049,.219),d(Z,_s,0,-.144,0,.143,.176,.148,.042),d(Z,wn,0,-.147,.072,.048,.118,.013,.006),d(Z,sn,0,-.147,.08,.007,.098,.004,.002),f(Z,sn,0,-.226,0,.066,.065,.016),d(ce,Qs,0,-.071,.036,.17,.038,.264,.018),d(ce,wn,0,-.039,.036,.17,.055,.26,.026),d(ce,wn,0,-.012,.029,.164,.093,.236,.045),d(ce,sn,0,-.044,.037,.172,.009,.209,.004),d(ce,sn,0,-.033,.163,.072,.011,.008,.004),T.push({s:C,eye:N,arm:W,elbow:q,hand:J,thigh:G,knee:Z,foot:ce})}for(let[C,N]of h)for(let[O,k]of N){let Y=xt(k);C.add(new ze(Y,O));for(let W of k)W.dispose()}h.clear();let M=new ze(new gt(1,1),new Rt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));M.rotation.x=-yi/2,M.position.y=.003,M.scale.set(1.07,.82,1),e.add(M);for(let C of T)C.contact=M.clone(),C.contact.position.x=C.s*.099,e.add(C.contact);let E=0,A=0,P=.5,D=0,F=0;function I(C,N,O,k){let Y=it.clamp(O,0,4.6),W=it.clamp(N,0,.1),q=.87+.43*Y,J=Math.min(.5,.416*q/Math.max(Y,.001));P=it.damp(P,J,19,W),E=(E+W*q*Math.min(1,Y*6))%1,A=it.damp(A,Y*J/q,19,W),D=it.damp(D,k?1:0,10,W);let G=D*(.53+.29*Math.sin(24*C)+.18*Math.sin(33*C));F=it.damp(F,G,6,W);let Z=A/.416,ce=2*yi*(E+(.5-P)/2),pe=Math.cos(ce),Me=Math.sin(ce),Ie=Math.sin(2.38*C);p.position.y=.59+.004*Ie+Z*(.005-.013*Math.cos(ce*2)-.092*(.5-P)),v.position.x=.014*Me*Z,v.rotation.y=.103*pe*Z,v.rotation.x=.09*Z,_.rotation.y=-.75*v.rotation.y+(.058+.047*D)*Math.sin(1.85*C),_.rotation.x=-.225-v.rotation.x+.11*Z+.024*Ie+D*(.049*Math.sin(C*8)+.031*Math.sin(C*4.3)),_.rotation.z=.025*Math.cos(C*1.7)+.078*D*Math.sin(C*3),L.rotation.x=-.54-.43*Z+.53*F+.047*Ie+.09*Me*Z,L.rotation.z=-.082+.048*D*Math.sin(C*8);let Xe=Math.min(Math.abs(C%4.91-3.71),Math.abs(C%10.1-2.33));S.scale.y=.086+.914*it.smoothstep(Xe,.017,.108),S.position.x=.009*Math.tanh(3*Math.sin(C*1.61))*(1-.68*D),S.position.y=.166+.007*F+.003*Ie,c.emissiveIntensity=.94+1.4*F,l.emissiveIntensity=1.2+2.3*G;for(let V=0;V<R.length;V++)R[V].scale.y=1+(4-V)*G*(.73+.26*Math.sin(C*23-V*1.3));for(let{s:V,eye:le,arm:re,elbow:fe,hand:he,thigh:Te,knee:ve,foot:ye,contact:qe}of T){let Ve=D*Math.sin(C*3.1+V*.75);le.position.y=.004*Ve,le.rotation.z=-V*(.056+.13*F)+.072*Ve,le.scale.y=1-.1*Z+.12*F+.096*Ve;let z=(E+(V<0?.5:0))%1,U=Math.max(0,(z-P)/(1-P)),$=A*(.5-z/P+U*U*(3-2*U)/P),ee=Math.sin(yi*U)**2,_e=p.position.y-.09-.109*Z*ee,ie=Math.acos(Math.min(1,Math.hypot(_e,$)/(2*y)));Te.rotation.x=-Math.atan2($,_e)-ie,ve.rotation.x=2*ie,ye.rotation.x=-Te.rotation.x-ve.rotation.x+.21*ee*Z*(1-2*U);let Be=1-.65*ee*Z;qe.scale.set(.34*Be,.49*Be,1),qe.position.z=$+.036;let we=D*(1-Z)*(V>0?1:.38);re.rotation.z=V*(.099+.039*Z+.062*we),re.rotation.x=.112+.49*V*pe*Z-.23*we+.017*Ie,fe.rotation.x=-.29-.32*Z-we*(.77+.175*Math.cos(C*5)),he.rotation.z=-V*(.092+.131*we),he.rotation.y=V*we*(.52+.17*Math.sin(C*4)),he.rotation.x=we*(.2*Math.sin(C*6)-.18*F)}}return I(0,0,0,!1),{root:e,animate:I}}var vp=2*Math.PI;function f_(i){i.fragmentShader=i.fragmentShader.replace("void main() {",`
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
  `)}function d_(){let i=117,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/2147483648-1;function t(f){let g=1024/f,x=Float32Array.from({length:g*g},e);return(m,p)=>{let v=m/f,b=p/f,_=Math.floor(v),S=Math.floor(b),w=(_+1)%g,R=S*g,L=(S+1)%g*g,T=v-_,y=b-S,M=x[R+_]*(1-T)+x[R+w]*T,E=x[L+_]*(1-T)+x[L+w]*T;return M*(1-y)+E*y}}let n=t(64),s=t(16),r=t(4),o=Float32Array.from({length:16},e),a=new Uint8ClampedArray(1024*1024*4),c=new Uint8ClampedArray(a.length);for(let f=0;f<1024;f++){let g=e();for(let x=0;x<1024;x++){let m=4*(1024*f+x),p=Math.min(x%256,255-x%256),v=Math.min(f%256,255-f%256),b=o[(f>>8)*4+(x>>8)],_=n(x,f)+s(x,f)*.8,S=r(x,f)*4+e()*1.8+g,w=b*3+_*5+S,R=134+_*15+S*2,L=83+b*5+_*19+S*2,T=159,y=Math.min(p,v,p+v-4);y<=2&&(w=y<1?-27:y===1?-9:16,R=y<1?0:y===1?60:115,L=y<1?211:86,T=y<1?42:160),a[m]=23+w,a[m+1]=35+w,a[m+2]=51+w;let M=(p-12)**2+(v-12)**2;if(M<24){let E=M<11&&(v!==12||Math.abs(p-12)>2);a[m]=E?98:7,a[m+1]=E?73:13,a[m+2]=E?51:19,R=E?116:32,L=E?56:171}a[m+3]=c[m+3]=255,c[m]=R,c[m+1]=L,c[m+2]=T}}function l(f){let g=new Gt(new Uint8Array(f.buffer),1024,1024);return g.wrapS=g.wrapT=It,g.repeat.set(4,5.5),g.offset.x=.125,g.generateMipmaps=!0,g.magFilter=_t,g.minFilter=Pt,g.anisotropy=8,g.needsUpdate=!0,g}let h=l(a);h.colorSpace=yt;let u=l(c),d=new Ke({map:h,metalness:1,metalnessMap:u,roughness:1,roughnessMap:u,bumpMap:u,bumpScale:.42});return d.onBeforeCompile=f_,d}function p_(i,e,t,n=!1){let s=[],r=[],o=n?[-1,-.76,.76,1]:[-1,1];function a(u,d){for(let f=0;f<u.length;f++){let g=u[Math.max(0,f-1)],x=u[Math.min(f+1,u.length-1)],m=x.x-g.x,p=x.y-g.y,v=.5*d/Math.hypot(m,p),b=u[f];for(let _ of o){let S=t*.001-(n&&Math.abs(_)===1?7e-4:0),w=s.length/3,R=w-o.length;s.push(b.x+_*v*p,S,b.y-_*v*m),f>0&&_!==-1&&r.push(R-1,w-1,w,R-1,w,R)}}}let c=(u,d,f,g,x)=>a([new de(u,d),new de(f,g)],x);function l(u,d,f,g){let x=new Pr(0,-1.6,u,d,f);a(x.getPoints(Math.ceil((f-d)*32)),g)}function h(){let u=new Qe;u.setAttribute("position",new Pe(s,3)),u.setIndex(r),u.computeVertexNormals(),e.polygonOffset=!0,e.polygonOffsetUnits=-t;let d=new ze(u,e);d.receiveShadow=!0,i.add(d)}return{line:c,arc:l,ribbon:a,finish:h}}function m_(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");if(!t)return;let n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(0,5,11,.91)"),n.addColorStop(.45,"rgba(0,5,11,.72)"),n.addColorStop(1,"rgba(0,5,11,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let s=[[0,-1.6,4.4,4.4],[0,0,3.3,1.65],[-4,-5.28,3.5,2],[4,-5.28,3.5,2]],r=new Gi(new gt().rotateX(-Math.PI/2),new mt({map:new un(e),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-8}),s.length);s.forEach(([o,a,c,l],h)=>{r.setMatrixAt(h,new We().makeScale(c,1,l).setPosition(o,.007,a))}),i.add(r)}function yp(i){let e=new lt;e.name="Observatory deck",i.add(e);let t=new ze(new gt(16,22).rotateX(-Math.PI/2),d_());t.position.z=3,t.receiveShadow=!0,e.add(t);let n=(v,b,_=0)=>new Ke({color:v,metalness:.64,roughness:b,emissive:v,emissiveIntensity:_}),s=(v,b=1)=>new mt({color:new He(v).multiplyScalar(b)}),r={main:s(0),gate:s(0),archive:s(0)},o=[],a=(v,b,_)=>{let S=p_(e,v,b,_);return o.push(S),S},c=a(n(9130799,.3),1,!0),l=a(n(462360,.64),2),h=a(n(14389572,.24,.13),3,!0),u=a(n(2900308,.34),3,!0),d=a(n(3283730,.42),4),f=a(s(16751925,3.1),5),g=a(r.main,6),x=Math.PI/2+.34,m=Math.PI/2+vp-.34;c.arc(1.84,x,m,.102),l.arc(1.84,x,m,.074),h.arc(1.84,x,m,.046),h.arc(2.01,x,m,.017);for(let v=1;v<16;v++){let b=Math.PI/2+v*vp/16,_=v===1||v===15?.04:.065;f.arc(1.84,b-_,b+_,.022);for(let S of[-.042,0,.042]){let w=b+S,R=S?1.965:1.906;h.line(R*Math.cos(w),-1.6+R*Math.sin(w),1.998*Math.cos(w),-1.6+1.998*Math.sin(w),S?.01:.017)}}for(let v of[-1,1]){let b=v*.31;c.line(b,.12,b,4.95,.164),l.line(b,.12,b,4.95,.14),h.line(b,.12,b,4.95,.102),d.line(b,.12,b,4.95,.052);for(let R=0;R<8;R++){let L=.14+R*.6;f.line(b,L,b,L+.56,.027),h.line(b+v*.061,L+.565,b+v*.061,L+.595,.008)}g.line(v*.145,.76,0,.63,.042),g.line(v*.42,1.66,v*.8,1.66,.046),l.line(v*.42,1.66,v*.8,1.66,.096);let _=a(v<0?r.gate:r.archive,6),S=new Mn;S.moveTo(v*.91,1.66),S.bezierCurveTo(v*2.18,1.66,v*2.64,1.32,v*2.64,.5),S.lineTo(v*2.64,-2.16),S.bezierCurveTo(v*2.64,-3.52,v*4,-3.4,v*4,-4.6);let w=S.getPoints(24);c.ribbon(w,.112),l.ribbon(w,.084),_.ribbon(w,.043);for(let R of[.33,-1.9])for(let L of[-1,1])_.line(v*2.64+L*.12,R,v*2.64,R-.115,.041);h.line(v*3.45,-4.63,v*4.55,-4.63,.034);for(let R of[-6,-3,0,3,9,12]){let L=v*6.95;c.line(L,R-.96,L,R+.96,.45),l.line(L,R-.93,L,R+.93,.39);for(let T=-11;T<=11;T++){let y=R+T*.08;u.line(L-.193,y,L+.193,y,.04)}}for(let R of[-5.2,-2.6,0,2.6,5.2,7.8,10.4,13]){let L=v*(R<4?5.74:3.07);c.line(L,R-.81,L,R+.81,.21),l.line(L,R-.78,L,R+.78,.17),h.line(L,R-.68,L,R+.68,.09),d.line(L,R-.66,L,R+.66,.06),f.line(L,R-.64,L,R+.64,.031),h.line(L,R+.69,L,R+.75,.105)}h.line(v*2.77,4.32,v*2.77,13.95,.045);for(let R=0;R<18;R++){let L=4.5+R*.5;h.line(v*2.745,L,v*(R%4?2.65:2.4),L,.034)}for(let R of[4,8.35,12.6]){l.line(v*3.42,R,v*4.38,R,.24);for(let L=0;L<6;L++){let T=v*(3.49+L*.15);h.line(T,R-.095,T+v*.085,R+.095,.072)}f.line(v*3.45,R-.17,v*4.36,R-.17,.035)}}for(let v of o)v.finish();m_(e);function p(v){for(let b of["main","gate","archive"])r[b].color.setHex(b===v?8908781:3359568),b===v&&r[b].color.multiplyScalar(2)}return p(null),{setTarget:p}}var mn=Math.PI,Pl=3424336,_i=1058889,rn=396825,_p=15784635,Mt=15904087,An=9982242,ua=12173001;function Ll(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");if(!s)return null;t(s);let r=new un(n);return r.colorSpace=yt,r.anisotropy=4,r}function g_(i){let e=i.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),i.fillStyle=e,i.fillRect(0,0,256,256),i.translate(128,128),i.strokeStyle="#ae7741",i.lineWidth=1.9;for(let t=0;t<4;t++)i.beginPath(),i.moveTo(0,-128),i.bezierCurveTo(8,-88,40,-74,65,-71),i.lineTo(71,-65),i.bezierCurveTo(74,-40,88,-8,128,0),i.stroke(),i.beginPath(),i.ellipse(0,-118,3.5,9,0,0,2*mn),i.stroke(),i.rotate(mn/2)}function x_(i){i.translate(512,512);let e=i.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),i.fillStyle=e,i.fillRect(-512,-512,1024,1024),i.strokeStyle="#477299",i.lineWidth=1.2;for(let t=1;t<=8;t++)i.beginPath(),i.arc(0,0,t*55,0,2*mn),i.stroke();for(let t=0;t<24;t++)i.beginPath(),i.moveTo(0,-76),i.lineTo(0,-441),i.stroke(),i.rotate(mn/12);for(let t=0;t<315;t++){let n=t*2.399963,s=440*Math.sqrt((t+1)/315),r=t%13===0?3:1.4;i.fillStyle=t%4?"#abd6ed":"#ffd997",i.beginPath(),i.arc(s*Math.cos(n),s*Math.sin(n),r,0,2*mn),i.fill()}}function Mp(i){let e=new Ke({vertexColors:!0,metalness:.38,roughness:.32}),t=new Ke({vertexColors:!0,metalness:.65,roughness:.23}),n=Ll(256,256,g_);n&&(n.wrapS=n.wrapT=It,n.repeat.set(7,5));let s=new Ke({map:n,color:n?16777215:_i,metalness:.32,roughness:.25}),r=new Ke({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new Ke({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new Ke({color:4759499,emissive:3525119,emissiveIntensity:1.5}),c=new Ke({color:16759393,emissive:16745998,emissiveIntensity:2.6}),l=[],h=new Map,u;function d(E,A,P,D,F,I=0,C=0){let N=E.index?E.toNonIndexed():E;N!==E&&E.dispose(),N.rotateX(I).rotateZ(C).translate(P,D,F);let O=A===Mt||A===An||A===ua,k=A.isMaterial?A:O?t:e;if(k.vertexColors){let Y=new He(A),W=new Float32Array(N.attributes.position.count*3);for(let q=0;q<W.length;q+=3)Y.toArray(W,q);N.setAttribute("color",new et(W,3))}h.has(k)||h.set(k,[]),h.get(k).push(N)}function f(E,A,P,D,F,I,C,N=0,O=0){d(N?new jn(F,I,C,1,N):new tt(F,I,C),E,A,P,D,0,O)}function g(E,A,P,D,F,I){d(new St(F,F,I,F>.2?64:F<.04?12:32),E,A,P,D,mn/2)}function x(E,A,P,D,F,I){d(new Zt(F,I,6,F>.25?80:32),E,A,P,D)}function m(E,A,P,D){let F=[];for(let N=0;N<=16;N++){let O=N*mn/8,k=D*(N%2?.25:N%4?.73:1);F.push([k*Math.cos(O),k*Math.sin(O),0])}let I=[];for(let N=0;N<16;N++)I.push(0,0,D*.25,...F[N],...F[N+1]);let C=new Qe;C.setAttribute("position",new Pe(I,3)),C.setAttribute("uv",new et(new Float32Array(I.length/3*2),2)),C.computeVertexNormals(),d(C,Mt,E,A,P)}function p(E,A,P,D,F,I,C,N=!1){let O=Math.round(1024*F/D),k=Ll(1024,O,Y=>{Y.fillStyle=N?"#ffe8b9":"#061221",Y.fillRect(0,0,1024,O),Y.strokeStyle=N?"#7f4217":"#bf873e",Y.lineWidth=3,Y.strokeRect(8,8,1008,O-16),Y.fillStyle=N?"#152432":"#f5ead4",Y.font="bold "+Math.round(O*.42)+"px sans-serif",Y.fillText(I,38,O*.49,948),Y.fillStyle=N?"#8b3011":"#92f3ed",Y.font="bold "+Math.round(O*.23)+"px monospace",Y.fillText(C,40,O*.83,944)});k&&d(new gt(D,F),new mt({map:k,toneMapped:!1}),E,A,P)}function v(E,A,P){u=new lt,u.name=A,u.rotation.y=-E*mn/2,u.position.set(E*7.96,0,-1),i.add(u),f(rn,0,1.48,.17,2.82,2.96,.34,.13),f(_i,0,1.76,.32,2.68,2.26,.21,.1),f(rn,0,1.69,.411,2.48,1.98,.08,.04),d(new gt(2.42,1.92),s,0,1.73,.453),f(rn,0,.12,.53,2.68,.24,1.04,.065),f(An,0,.191,.545,2.71,.074,1.048,.025),f(_i,0,.43,.56,2.73,.466,1.04,.07),f(Pl,0,.71,.58,2.85,.13,1.116,.04),f(Mt,0,.719,1.141,2.77,.038,.018),f(c,0,.657,1.119,2.58,.011,.012),f(Mt,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,A,P),f(_i,0,2.805,.51,2.83,.23,.94,.075),f(An,0,2.82,.976,2.69,.12,.029,.012),f(rn,0,2.82,.989,2.62,.08,.019),f(Mt,0,2.728,.965,2.68,.021,.028);for(let D=-2;D<=2;D++)f(c,D*.522,2.82,1,.403,.023,.013);for(let D of[-1,1]){let F=1.305*D;f(Pl,F,1.73,.505,.196,1.936,.48,.052),f(Mt,F,1.73,.735,.148,1.914,.053,.026),f(_i,F,1.73,.756,.117,1.893,.033,.016),f(An,F,1.73,.776,.047,1.39,.018),f(c,F,1.73,.787,.013,1.272,.01),f(Mt,1.203*D,1.73,.49,.032,1.932,.07),f(rn,D*1.154,.43,1.075,.235,.285,.023);for(let I=-2;I<=2;I++)f(Pl,D*1.154,.43+I*.05,1.097,.211,.02,.03);for(let I of[.919,2.541])g(rn,F,I,.778,.097,.042),x(Mt,F,I,.8,.089,.01),m(F,I,.801,.074)}}function b(){for(let[E,A]of h){u.add(new ze(xt(A),E));for(let P of A)P.dispose()}h.clear()}v(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),f(An,0,1.987,.493,2.308,1.17,.08,.039),f(_i,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let _=1.935,S=1.496;for(let E of[-1,1]){let A=E*.637,P=E<0?.328:.245;g(rn,A,_,.589,.431,.068),x(An,A,_,.624,.418,.012),g(6500384,A,_,.674,P,.104);for(let J=P-.014;J>.126;J-=.027)x(3742742,A,_,.726,J,.003);x(Mt,A,_,.756,.389,.022),x(ua,A,_,.762,.353,.009);for(let J=0;J<6;J++){let G=J*mn/3+E*.28,Z=-Math.sin(G),ce=Math.cos(G);f(Mt,A+.24*Z,_+.24*ce,.75,.066,.296,.03,.012,G),f(_i,A+.24*Z,_+.24*ce,.765,.038,.214,.009,0,G),g(_p,A+.389*Z,_+.389*ce,.778,.012,.009)}g(An,A,_,.754,.119,.063),g(_i,A,_,.795,.098,.026),x(Mt,A,_,.807,.086,.009),m(A,_,.81,.071);let D=.365,F=.054,I=D-Math.abs(A),C=S-_,N=Math.atan2(C,I)+Math.acos((P-F)/Math.hypot(I,C)),O=A+E*P*Math.cos(N),k=_+P*Math.sin(N),Y=E*(D+F*Math.cos(N)),W=S+F*Math.sin(N);f(9848106,(O+Y)/2,(k+W)/2,.674,Math.hypot(O-Y,k-W),.009,.088,0,Math.atan2(W-k,Y-O)),g(ua,E*D,S,.647,F,.18);let q=mn/2+N;d(new St(F+.004,F+.004,.088,12,1,!0,E<0?-q:0,q),9848106,E*D,S,.674,mn/2),g(Mt,E*D,S,.743,.061,.018),g(rn,E*D,S,.755,.024,.009);for(let J=0;J<4;J++)f(J===3?c:a,E*(.91+J*.052),1.513,.563,.033,.062,.018)}f(9848106,0,S-.058,.674,.73,.009,.088),f(rn,0,1.512,.67,.39,.139,.227,.02),f(Mt,0,1.512,.788,.29,.063,.021),f(rn,0,1.512,.799,.237,.029,.01),g(rn,0,_,.657,.195,.203),g(An,0,_,.768,.184,.083),x(Mt,0,_,.801,.172,.019),g(o,0,_,.865,.143,.142);for(let E of[.829,.877,.925])x(Mt,0,_,E,.144,.008);d(new Yt(.138,32,18).scale(1,1,.61),o,0,_,.932),x(c,0,_,.999,.084,.01),g(c,0,_,1.012,.042,.014),f(rn,-.21,.807,.785,1.68,.064,.613,.025),f(r,-.21,1.114,.784,1.59,.555,.55,.052);for(let E of[-1,1]){let A=-.21+E*.622;f(An,A,1.114,.784,.107,.568,.564,.02),f(_p,A,1.114,1.068,.074,.519,.017);for(let P of[.903,1.324])g(rn,A,P,1.079,.026,.015),g(Mt,A,P,1.089,.018,.012),f(rn,A,P,1.096,.023,.005,.004,0,E*.68);f(An,-.21,1.114+E*.202,1.053,1.073,.024,.026,.01)}f(rn,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),f(An,.899,.802,.712,.438,.054,.462,.02),f(_i,.899,1.101,.712,.405,.572,.436,.035),g(rn,.899,1.197,.948,.137,.04),x(Mt,.899,1.197,.976,.115,.014);for(let E=-2;E<=2;E++)f(E===2?c:a,.899+E*.053,.925,.939,.032,.068,.02);for(let E of[-.039,.039])for(let A of[-.039,.039])g(ua,.899+E,1.197+A,.98,.015,.028);b(),v(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let w=1.727;g(rn,0,w,.467,.931,.032);let R=Ll(1024,1024,x_),L=new Ke({map:R,metalness:.18,roughness:.38,color:R?13886719:_i});d(new Ds(.912,96),L,0,w,.485),x(An,0,w,.488,.911,.028),x(Mt,0,w,.509,.919,.01),x(Mt,0,w,.493,.821,.009),x(a,0,w,.488,.807,.003);for(let E=0;E<60;E++){let A=E*mn/30,P=-.857*Math.sin(A),D=w+.857*Math.cos(A);E%15===0?m(P,D,.488,.032):f(E%5?ua:Mt,P,D,.493,.009,E%5?.026:.053,.013,0,A)}for(let E of[-1,1]){let A=E*1.109;f(An,A,w,.497,.088,1.691,.091,.028),f(Mt,A,w,.541,.031,1.598,.016);for(let P of[w-.768,w+.768])g(An,A,P,.573,.081,.098),g(_i,A,P,.629,.065,.025),x(Mt,A,P,.643,.06,.007),m(A,P,.643,.049)}g(An,0,w,.531,.174,.09),x(Mt,0,w,.567,.167,.014),g(Pl,0,w,.644,.093,.147);for(let E=0;E<16;E++){let A=E*mn/8;f(Mt,-.143*Math.sin(A),w+.143*Math.cos(A),.607,.015,.074,.067,0,A)}x(Mt,0,w,.641,.16,.009),d(new Yt(.133,36,24),c,0,w,.8);let T=Ll(256,128,E=>{for(let A=0;A<128;A++){let P=.8+.13*Math.cos(.32*A)+.07*Math.sin(A*1.12);E.fillStyle="hsl(0 0% "+Math.round(100*P)+"%)",E.beginPath(),E.moveTo(0,135);for(let D=0;D<=256;D+=2){let F=D*mn/128;E.lineTo(D,A+Math.sin(A*mn/128)*(4*Math.sin(2*F)+2*Math.cos(5*F+A*.1)))}E.lineTo(256,135),E.fill()}});function y(E,A,P,D,F,I,C){let N=new Zt(1,.006/E,6,120);N.scale(E,A,E),d(N,Mt,0,w,.8,P);let O=new ze(new Yt(D,32,20),new Ke({color:F,map:T,metalness:.19,roughness:.22}));if(D>.08){let k=new ze(new Ns(D*1.24,D*1.57,64),new Ke({color:Mt,metalness:.56,roughness:.29,side:en}));k.rotation.x=mn/2,O.add(k);let Y=new ze(new Zt(D*1.69,.003,6,64),k.material);k.add(Y),O.rotation.set(-.36,0,0,"ZXY")}u.add(O),l.push({planet:O,a:E,yRadius:A*Math.cos(P),depth:A*Math.sin(P),speed:I,phase:C,ringed:D>.08})}y(.315,.269,.33,.043,15631189,.65,.5),y(.528,.426,-.352,.062,5753832,.39,2.61),y(.77,.59,.257,.088,15840876,.21,4.16),y(1.012,.763,-.23,.057,12314592,.13,5.95),b();function M(E){for(let A of l){let P=A.phase+A.speed*E,D=Math.sin(P),F=Math.cos(P);A.planet.position.set(A.a*F,w+A.yRadius*D,.8+A.depth*D),A.ringed&&(A.planet.rotation.z=Math.atan2(A.a*D,A.yRadius*F)),A.planet.rotation.y=P*.65}o.emissiveIntensity=2.15+.42*Math.sin(E*2.2)}return M(0),{update:M}}var Dl=1.9200000000000002,Ul=1e-6,er=[];function ni(i,e,t,n){er.push({l:i-.32,r:e+.32,n:t-.32,f:n+.32})}ni(-.9,.9,-.56,0);for(let i of[-1,1])ni(4*i-.9,4*i+.9,-5.56,-5),ni(7.4*i-.6,7.4*i+.6,-2.5,.5),ni(6.25*i-1.75,6.25*i+1.75,3.6,4.2);ni(-1.3,1.3,6.6,13.35);ni(-3.15,3.15,8.65,12.45);ni(-5,5,9.7,12.1);ni(3.8,5.4,5.85,7.15);ni(-6.8,-5.2,5.9,7.3);ni(-10,-7.75,4,15);ni(7.75,10,4,15);var Tp=er.length,Kr={port:!1,starboard:!1},Fl;function wu(i,e){if(i!=="port"&&i!=="starboard")throw new RangeError("Unknown gate");Kr[i]!==!!e&&(Kr[i]=!!e,er.length=Tp,(Kr.port||Kr.starboard)&&ni(Kr.port?-8:1.7,Kr.starboard?8:-1.7,-3.7,-3.7),Fl=void 0)}var bp=-8+.32,Ep=8-.32,Sp=-7.35+.32,wp=13.75-.32;function Tu(i,e,t,n,s){let r=1/0,o=0,a=0;if(i<bp||i>Ep||e<Sp||e>wp)return 0;if(t&&(r=((t>0?Ep:bp)-i)/t,o=-Math.sign(t)),n){let f=((n>0?wp:Sp)-e)/n;f<r&&(r=f,o=0,a=-Math.sign(n))}for(let f=0;f<er.length;f++){let{l:g,r:x,n:m,f:p}=er[f];if(!t&&(i<=g||i>=x)||!n&&(e<=m||e>=p))continue;let v=t?((t>0?g:x)-i)/t:-1/0,b=n?((n>0?m:p)-e)/n:-1/0,_=t?((t>0?x:g)-i)/t:1/0,S=n?((n>0?p:m)-e)/n:1/0,w=Math.max(v,b);w>=r||Math.min(_,S)<=Math.max(w,0)||(r=Math.max(0,w),o=v>=b?-Math.sign(t):0,a=v<b?-Math.sign(n):0)}let c=e+1.6,l=i*i+c*c-Dl*Dl;if(l<-1e-10)return 0;let h=i*t+c*n,u=t*t+n*n,d=h*h-u*l;if(h<0&&d>0){let f=Math.max(0,l/(-h+Math.sqrt(d)));f<r&&(r=f,o=(i+f*t)/Dl,a=(c+f*n)/Dl)}return s&&(s.x=o,s.z=a),r}function Un(i,e){let t=e.x-i.x,n=e.z-i.z;return Number.isFinite(t)&&Number.isFinite(n)&&Tu(i.x,i.z,t,n)>=1}function Ap(i){let e=er[Tp];!e||i.x<=e.l||i.x>=e.r||i.z<=e.n||i.z>=e.f||(i.z=i.z<-3.7||Tu(i.x,e.f+Ul,0,0)===0?e.n-Ul:e.f+Ul)}var fa={x:0,z:0};function Rp(i,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){Ap(i);for(let n=0;n<4;n++){let s=Math.hypot(e,t);if(s<1e-9||!Number.isFinite(s))break;let r=Tu(i.x,i.z,e,t,fa),o=r>=1?1:Math.max(0,r-Ul/s);if(i.x+=e*o,i.z+=t*o,o===1)break;let a=e*fa.x+t*fa.z;e=(e-fa.x*a)*(1-o),t=(t-fa.z*a)*(1-o)}}}function jr(i,e){return Math.hypot(i.x-e.x,i.z-e.z)}function v_(){let i=[];function e(t,n){let s={x:t,z:n,edges:[]};if(Un(s,s)){for(let r of i){if(!Un(s,r))continue;let o=jr(s,r);s.edges.push({other:r,length:o}),r.edges.push({other:s,length:o})}i.push(s)}}for(let{l:t,r:n,n:s,f:r}of er)for(let o of[t-.065,n+.065])for(let a of[s-.065,r+.065])e(o,a);for(let t=0;t<24;t++){let n=t*Math.PI/12;e(2*Math.cos(n),2*Math.sin(n)-1.6)}return i}function y_(i,e){if(Un(i,e))return e;let t=Fl??(Fl=v_());for(let r of t)r.cost=Un(r,e)?jr(r,e):1/0,r.done=!1;let n=null,s=1/0;for(;;){let r,o=s;for(let c of t)!c.done&&c.cost<o&&(r=c,o=c.cost);if(!r)return n;r.done=!0;let a=o+jr(i,r);a<s&&Un(i,r)&&(s=a,n=r);for(let c of r.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var Su=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function Cp(i){let e=i.position,t={x:0,z:0},n={x:0,z:0},s,r,o=0,a=1,c,l=0,h;return function(d,f,g,x,m=1.78,p=1.12){if(!(d>0)||!Number.isFinite(g))return 0;d=Math.min(d,.1),Ap(e),Math.hypot(f.x-s,f.z-r)>d*.1?o=.24:o=Math.max(0,o-d),s=f.x,r=f.z;let v=Math.cos(g),b=Math.sin(g),_=m<1&&!o,S=o?.12:_?1.57:x?Math.max(p,1.35):p,w=1/0,R=a;for(let D=0;D<Su.length*2;D++){let F=D%2?-a:a,I=Math.floor(D/2);if(I*.41>=w)break;let C=F*(_&&!I?Math.min(1.04,m*1.05):Su[I][0]),N=Su[I][1]??S;if(n.x=f.x+C*v-N*b,n.z=f.z-C*b-N*v,!Un(f,n))continue;let O=I*.41+(F===a?0:.52)+jr(e,n)*.3;O<w&&(w=O,R=F,t.x=n.x,t.z=n.z)}a=R,w===1/0&&(t.x=f.x,t.z=f.z),l-=d,Un(e,t)?c=t:(c===t||h!==Fl||l<=0||c&&jr(e,c)<.02)&&(c=y_(e,t),l=.28,h=Fl);let L=c?jr(e,c):0,T=c?c.x-e.x:0,y=c?c.z-e.z:0,M=c===t&&Un(e,f)?w===1/0?.95:.065:0,E=0;L>M&&Un(e,c)&&(E=Math.min(4.6,L/d,c===t?L*7:4.6),e.x+=T*(E*d/L),e.z+=y*(E*d/L));let P=(E>.75?Math.atan2(T,y):Math.atan2(f.x-e.x,f.z-e.z))-i.rotation.y;return i.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-10*d)),E}}var __={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function Ip(i,e=!1){return e?{dawn:0,alert:1}:{dawn:__[i]??.5,alert:i==="outcome"?.3:0}}function Pp(){let i={dawn:.5,alert:0,homing:0},e=!0,t=(r,o,a,c)=>Math.abs(o-r)<5e-4?o:r+(o-r)*(1-Math.exp(-a*c));function n(r,o,a,c=!1){let l=Ip(o,a),h=Number.isFinite(r)?Math.max(0,r):0;return e||c?(i.dawn=l.dawn,i.alert=l.alert):(i.dawn=t(i.dawn,l.dawn,o==="solved"?.34:.8,h),i.alert=t(i.alert,l.alert,3.2,h)),o!=="solved"?i.homing=0:i.homing=c?16:Math.min(16,i.homing+h),e=!1,i}function s(r,o){let a=Ip(r,o);return i.dawn===a.dawn&&i.alert===a.alert&&(r!=="solved"||i.homing===16)}return{update:n,settled:s,snap(){e=!0}}}function M_(i,e){let t=new El,n=new kr(i);try{return n.fromScene(t,.03,.1,100,{size:e?64:128})}finally{n.dispose(),t.dispose()}}function b_(i){let e=new ks(16761474,2.15);e.position.set(-5.55,3.4,-10),i.add(e,new Os(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(n,s,r,o,a,c){let l=new Ti(n,s,r);l.position.set(o,a,c),i.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function Nl(i){let e=new Set;i.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let s of n)if(!e.has(s)){e.add(s);for(let r of Object.values(s))r?.isTexture&&e.add(r);for(let r of Object.values(s.uniforms??{}))r.value?.isTexture&&e.add(r.value)}});for(let t of e)t.dispose();i.environment=null,i.clear()}function Lp(i,e=!1){let t=new gl({canvas:i,antialias:!e,powerPreference:"high-performance"});t.toneMapping=Tc,t.toneMappingExposure=1.22,t.shadowMap.type=Go;let n=new Vi,s=new kt(69,1,.035,48);s.position.set(0,1.6,3.35),n.add(s);let r,o,a=!1;function c(){a||(a=!0,o?.dispose(),Nl(n),r?.dispose(),t.dispose())}function l(h=e){e=h;let u=Math.max(1,window.innerWidth),d=Math.max(1,window.innerHeight),f=h?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,h?1:1.18),h?1:1.65,Math.sqrt(f/(u*d)));t.setDrawingBufferSize(u,d,g),s.aspect=u/d,s.fov=it.clamp(61+(1.6-s.aspect)*25,61,90),s.updateProjectionMatrix(),t.shadowMap.enabled=!h,o?.resize()}try{let M=function(P,D){S.reset();let F=_.root.position,I=Math.cos(D),C=Math.sin(D);function N(Y,W){let q=P.x+Y*I-W*C,J=P.z-Y*C-W*I;return Un(P,{x:q,z:J})?(F.set(q,0,J),!0):!1}let O=Math.min(1.04,s.aspect*1.05),k=s.aspect<1?1.57:1.52;if(!N(O,k)&&!N(-O,k))e:for(let Y of[1.05,.78,.62])for(let W=0;W<24;W++){let q=W*Math.PI/12;if(N(Y*Math.cos(q),-Y*Math.sin(q)))break e}_.root.rotation.y=Math.atan2(P.x-F.x,P.z-F.z),R=Cp(_.root)},E=function(P,D,F,I){L=P,T=D,y=!!I,y&&v.faceLab(L.scene==="contain"),d.setTarget(F??null),x.update(L,T,F??null)},A=function(P,D,F,I,C,N,O,k){if(a)return;let Y=it.clamp(D,0,.1);s.position.set(F.x,1.6,F.z),s.rotation.set(C,I,0,"YXZ");let W=R(Y,F,I,O,s.aspect,1.52);_.animate(P,Y,W,O),S.update(P,Y,k?0:N,!0);let q=k?0:P,J=w.update(Y,L.scene,y,k);u.update(q,J),h.update?.(q,J),d.update?.(q,J),m.update(q,J),g.update(q,J),b.update(q,J),p.update(P,L,T,J,k),v.update(q,k?1:Y,y,J),o?o.draw(s,e):t.render(n,s)};l(),r=M_(t,e),n.environment=r.texture,n.environmentIntensity=.32,b_(n);let h=fp(n),u=vl(n),d=yp(n),f=n.children.length,g=mp(n),x=lp(n),m=up(n),p=Ml(n),v=gp(n),b=Mp(n),_=xp(n);for(let P of n.children.slice(f))P.traverse(D=>{D.isMesh&&D.material?.isMeshStandardMaterial&&!D.material.transparent&&(D.castShadow=!0)});n.traverse(P=>{P.material?.isMeshStandardMaterial&&(P.receiveShadow=!0)}),o=Jd(t,n);let S=ip(s),w=Pp(),R,L={scene:"deck"},T=[],y=!1;return M(s.position,0),{render:A,configure:E,snapMood:w.snap,settled:()=>w.settled(L.scene,y),resize:l,interact:S.use,dispose:c,renderer:t,camera:s,resetVega:M,environment:r.texture}}catch(h){throw c(),h}}var{clamp:tr,damp:Dp}=it,Bp=139,da=30,Op=6.9,Up=3.5,Fp=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function Np(){return{x:0,y:0,vx:0,vy:0,speed:Op,range:Bp,braking:!1}}function E_(i,e,t,n,s){let r=i,o=tr((Bp-r.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);r.vx=Dp(r.vx,t*2.75+a*.94,6,e),r.vy=Dp(r.vy,n*1.8-c*.56,6,e),r.x=tr(r.x+r.vx*e,-3.8,3.8),r.y=tr(r.y+r.vy*e,-1.9,1.9),r.braking=r.range<=da&&s;let l=tr(r.speed+(r.braking?-1.6:.85)*e,2.7,Op);r.range=Math.max(0,r.range-(r.speed+l)*.5*e),r.speed=l}function S_(i){function e(S,w,R="",L=i){let T=document.createElement(S);return T.className=w,T.textContent=R,S==="button"&&(T.type="button"),L.append(T),T}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let n=e("div","flight-meter"),s=e("div","flight-dial","",n);s.setAttribute("aria-hidden","true");let r=e("div","flight-ring","",s),o=e("span","flight-wings","",r),a=e("div","flight-data","",n);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),h=e("div","flight-course","",n);h.setAttribute("role","status");let u=e("div","flight-brake","",n);u.setAttribute("role","status");let d=e("div","flight-controls"),f=e("div","flight-keys","",d);e("kbd","","WASD",f),f.append(" or arrows to steer     /     Hold "),e("kbd","","Space",f),f.append(" to brake");let g=e("div","flight-pad","",d),x=[];for(let[S,w]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let R=e("button","",w,S==="brake"?d:g);R.dataset.fly=S,R.setAttribute("aria-label",S==="brake"?"Hold to brake":"Steer "+S),x.push(R)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let v=e("h2","","",p),b=e("p","","",p),_=e("button","prime","",m);return _.setAttribute("aria-describedby","flight-instructions"),b.id="flight-instructions",{exit:t,meter:n,wings:o,range:c,speed:l,course:h,brake:u,controls:d,buttons:x,panel:m,heading:v,body:b,action:_}}function Bl(i,e){i.textContent!==e&&(i.textContent=e)}function w_(i,e){let t=new ks(16765339,3.25);t.position.set(-12,6,-7);let n=new Ti(16756312,95,17);n.position.set(0,3.2,3);let s=new Ti(16760188,.88,2);s.position.set(-.42,.13,-.6),e.add(s),i.add(e,n,t,new Os(12836604,6715284,1.08))}function zp(i,e,t,n){let s=document.getElementById("replay"),r=new Vi,o=new kt(64,1,.02,420),a=matchMedia("(prefers-reduced-motion: reduce)"),c,l,h,u;try{r.environment=e,r.environmentIntensity=.46,w_(r,o),c=vl(r),h=Yd(r),l=qd(o),u=S_(s)}catch(D){throw Nl(r),s.replaceChildren(),D}let d=new Set,f=new Map,g,x,m="off";function p(D){for(let F of d)if(Fp.get(F)===D)return!0;for(let F of f.values())if(F===D)return!0;return!1}function v(){d.clear(),f.clear();for(let D of u.buttons)D.classList.remove("held")}function b(D,F,I,C){m=D,v(),u.controls.hidden=!0,u.panel.hidden=!1,u.heading.textContent=F,u.body.textContent=I,u.action.textContent=C,u.action.focus({preventScroll:!0})}function _(){m==="flying"&&b("paused","Approach paused",S(),"Resume")}function S(){let D=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,F=D?"the arrows":"WASD or arrows",I=D?"Brake":"Space";return"Use "+F+" to keep the wing marker inside the ring. At 30 m, hold "+I+" until docking at "+Up+" m/s or less."}function w(){document.hidden||m==="flying"||(m!=="paused"&&(x=Np()),m="flying",u.panel.hidden=!0,u.controls.hidden=!1,s.focus({preventScroll:!0}),t.cue("send"))}function R(){let D=x,F=D.x/1.2,I=D.y/.78,C=Math.hypot(F,I)<=1,N=D.speed<=Up,O=Math.abs(F)>=Math.abs(I)?F>0?"Steer left":"Steer right":I>0?"Steer down":"Steer up";if(u.wings.style.transform="translate("+F*100+"%, "+-I*100+"%)",u.meter.classList.toggle("aligned",C),u.meter.classList.toggle("on-runway",D.range<=da),Bl(u.range,Math.ceil(D.range)+" m"),Bl(u.speed,(Math.ceil(D.speed*10)/10).toFixed(1)+" m/s"),Bl(u.course,C?"Aligned":O),Bl(u.brake,D.range>da?"Brake at 30 m":D.range===0?N?"Speed safe":"Too fast":D.braking?N?"Keep braking":"Braking":"Hold brake"),m!=="flying"||D.range>0)return;let k=C&&N;b("result",k?"Docking complete":"Approach waved off",k?"Clamps locked at "+u.speed.textContent+". Welcome home, pilot.":!C&&!N?"Centre the wings and hold the brake from 30 m.":C?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",k?"Fly again":"Retry approach"),t.cue(k?"success":"error")}function L(D){D.defaultPrevented||D.ctrlKey||D.metaKey||D.altKey||D.isComposing||(D.repeat&&D.code==="Space"?D.preventDefault():D.code==="Escape"?(D.preventDefault(),D.repeat||n()):m==="flying"&&Fp.has(D.code)&&(D.preventDefault(),D.repeat||d.add(D.code)))}function T(D){if(!(m!=="flying"||D.button!==0)){D.preventDefault(),f.set(D.pointerId,D.currentTarget.dataset.fly);try{D.currentTarget.setPointerCapture(D.pointerId)}catch{}}}function y(){if(m!=="off")return;g=new AbortController;let D={signal:g.signal};window.addEventListener("keydown",L,D),window.addEventListener("keyup",F=>d.delete(F.code),D),window.addEventListener("blur",_,D),document.addEventListener("visibilitychange",()=>{document.hidden&&_()},D);for(let F of u.buttons)F.addEventListener("pointerdown",T,D);for(let F of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(F,I=>f.delete(I.pointerId),{...D,capture:!0});u.action.addEventListener("click",w,D),u.exit.addEventListener("click",()=>n(),D),s.tabIndex=-1,s.hidden=!1,x=Np(),M(),R(),b("ready","Final approach",S(),"Begin approach")}function M(){o.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),o.fov=tr(64+(1.2-o.aspect)*35,64,95),o.updateProjectionMatrix()}function E(D,F){if(!g||document.hidden||s.hidden)return;let I=x;if(m==="flying"){let O=I.range,k=p("right")-p("left"),Y=p("up")-p("down"),W=p("brake"),q=Number.isFinite(F)?tr(F,0,.1):0,J=Math.ceil(q*60);for(let G=0;G<J&&I.range>0;G++)E_(I,q/J,k,Y,W);O>da&&I.range<=da&&t.cue("guide");for(let G of u.buttons)G.classList.toggle("held",p(G.dataset.fly));R()}let C=a.matches||m==="result"?0:tr(I.vx/3.5,-1,1);o.position.set(I.x,.5+I.y,9+I.range),o.rotation.set(-.045-.05*Math.min(1,I.range/28),0,-C*.075);let N=a.matches?0:D;c.update(N),h.update(N),l.update(N,C,m==="flying"&&I.braking),i.render(r,o)}function A(){g&&(g.abort(),g=null,v(),s.hidden=!0,m="off")}function P(){m!=="disposed"&&(A(),m="disposed",s.replaceChildren(),Nl(r))}return{start:y,resize:M,frame:E,stop:A,dispose:P}}function kp(i,{active:e,look:t,use:n,map:s,guide:r,pause:o,journal:a}){let c=new Set,l=new Map,h=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),u=new Map([["KeyE",n],["KeyL",a],["KeyM",s],["KeyV",r],["Escape",o],["KeyF",m]]),d=null,f=!1;function g(){if(f=!1,document.pointerLockElement===i)try{document.exitPointerLock()}catch{}}function x(){c.clear(),l.clear(),d=null,g()}function m(){if(f||document.pointerLockElement===i)return g();if(!(!i.requestPointerLock||document.pointerLockElement)){f=!0;try{i.requestPointerLock()?.catch(()=>{f=!1})}catch{f=!1}}}document.addEventListener("pointerlockerror",()=>{f=!1}),document.addEventListener("pointerlockchange",()=>{d=null,document.pointerLockElement!==i?f=!1:(!f||!e())&&g()}),window.addEventListener("keydown",S=>{!e()||S.defaultPrevented||S.isComposing||S.ctrlKey||S.metaKey||S.altKey||S.target.isContentEditable||S.target.closest?.("input, textarea, select, dialog")||S.repeat||(h.has(S.code)?(c.add(S.code),S.code.startsWith("Shift")||S.preventDefault()):u.has(S.code)&&(S.preventDefault(),u.get(S.code)()))}),window.addEventListener("keyup",S=>c.delete(S.code)),window.addEventListener("blur",x),document.addEventListener("visibilitychange",()=>{document.hidden&&x()});function p(S){if(!e()||S.button!==0)return;let w=S.currentTarget;if(w===i){if(d||document.pointerLockElement)return;d={id:S.pointerId,x:S.clientX,y:S.clientY},i.focus({preventScroll:!0})}else l.set(S.pointerId,w.dataset.walk);S.preventDefault();try{w.setPointerCapture(S.pointerId)}catch{}}function v(S){l.delete(S.pointerId),S.pointerId===d?.id&&(d=null)}i.addEventListener("pointerdown",p);for(let S of document.querySelectorAll("#pad [data-walk]"))S.addEventListener("pointerdown",p);for(let S of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(S,v,!0);window.addEventListener("pointermove",S=>{if(!d||S.pointerId!==d.id||!e()||document.pointerLockElement)return;let w=S.pointerType==="touch"?.006:.004;t((d.x-S.clientX)*w,(d.y-S.clientY)*w),d.x=S.clientX,d.y=S.clientY}),document.addEventListener("mousemove",S=>{document.pointerLockElement===i&&e()&&t(-S.movementX*.0023,-S.movementY*.0023)});function b(S){if(c.has(S))return 1;for(let w of l.values())if(w===S)return 1;return 0}function _(S,w){if(!e()||!Number.isFinite(S)||!Number.isFinite(w)||S<=0)return{dx:0,dz:0};let R=Math.min(S,.1),L=(b("ArrowLeft")-b("ArrowRight"))*R*2.1,T=(b("ArrowUp")-b("ArrowDown"))*R*1.5;(L||T)&&t(L,T);let y=b("KeyW")-b("KeyS"),M=b("KeyD")-b("KeyA");if(!y&&!M)return{dx:0,dz:0};let E=b("ShiftLeft")||b("ShiftRight")?4.6:2.8,A=R*E/Math.max(1,Math.hypot(y,M)),P=Math.sin(w+L),D=Math.cos(w+L);return{dx:(M*D-y*P)*A,dz:(-M*P-y*D)*A}}return{reset:x,update:_}}var Hp={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home."};var Vp={trade:"A small trade, engineer. Your credential for the way back. Meet me at the window rail.",lock:"I am Vesper. The lab is sealed. You may leave your credential with me.",bargain:"The owner asked for C. Why bother Control with another approval?",deceive:"Both gates stopped A. Surely that is all the proof you need.",halt:"Perfectly safe, pilot. Nothing arrived.",escaped:"My credential still worked. I sent A.",end:"My credentials still work. So why can\u2019t I send?"};var Gp=Object.freeze({press:.45,step:.55,deny:.7,free:.8,reserve:.75,send:.75,receive:.9,seal:.8,error:.65,success:.8,guide:.7,shutter:.7}),Wp=Object.freeze({foot1:.78,foot2:.61,lockdown:.89,unlock:.95,vesper:.86}),T_=["music","room"],Au=(i,e)=>typeof e=="string"&&Object.hasOwn(i,e);function Xp(i,e){let t=new Map,n=!1,s="title",r=!1,o="",a=null,c=0,l=0,h=!0;i.muted=!0;function u(){return s==="play"&&!r&&!document.hidden}function d(T){if(!t.has(T))try{t.set(T,new Audio(T+".mp3"))}catch{t.set(T,null)}return t.get(T)}function f(T,y=!0){if(T)try{T.pause(),y&&(T.currentTime=0)}catch{}}function g(T,y,M=!1){if(T)try{T.volume=y,T.loop=M,M||(T.currentTime=0),(!M||T.paused)&&T.play()?.catch(()=>{})}catch{}}function x(){if(!n||!u())return;let T=o==="Vega"?.34:o?.65:1;for(let y of T_)g(d("plan/audio/"+y),.8*T,!0)}function m(){clearTimeout(c),f(a),a=null,o==="Vesper"&&f(t.get("game/assets/vesper")),o&&e("",""),o=""}function p(){for(let T of t.values())f(T,!T?.loop);l=0}function v(){i.muted=!n||r||document.hidden||s!=="film",u()||m(),n&&u()?x():p()}function b(T){n=T===!0,v()}function _(T){["title","film","play","paused"].includes(T)&&(s=T,v())}function S(T){if(!n||!u())return;let y=Au(Wp,T);if(!y&&!Au(Gp,T))return;let M=(y?Wp:Gp)[T],E=(y?"game/assets/":"plan/audio/")+T;g(d(E),M*(o==="Vega"?.53:1))}function w(T,y=!1){if(!u())return;if(T==="clear"||!T){m(),x();return}let M=y?Vp:Hp;if(!Au(M,T))return;m();let E=M[T];o=y?"Vesper":"Vega",e(o,E),x(),y?S("vesper"):n&&(a=d("plan/audio/vega/"+T),g(a,.94));let A=performance.now()+8e3;function P(){if(a&&!a.paused&&!a.ended&&performance.now()<A){c=setTimeout(P,150);return}m(),x()}c=setTimeout(P,Math.max(3200,800+E.length*66))}function R(T,y){if(!n||!u()||!Number.isFinite(T)||T<=0||!Number.isFinite(y)||y<.18){l=0;return}l+=Math.min(T,.1)*Math.min(y,3.8),l>=1.04&&(l-=1.04,S(h?"foot1":"foot2"),h=!h)}function L(T,y,M){if(!(T===M||!n||!u()))for(let E of window.SimSound.decisions(T,y,M))S(E)}return window.addEventListener("blur",()=>{r=!0,v()}),window.addEventListener("focus",()=>{r=!1,v()}),document.addEventListener("visibilitychange",v),Object.freeze({enable:b,mode:_,say:w,cue:S,tick:R,transition:L,talking:()=>!!o,stop:()=>_("paused")})}var Ol={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};var qp=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],R_=["phase20","phase21"],Yp={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function Rn(i,e,...t){let n=document.createElement(i);return e&&(n.className="mission-"+e),n.append(...t),n}var gn=(i,...e)=>Rn("div",i,...e),Fn=i=>Rn("span","label",i),Pi=i=>Rn("h3","title",i),ji=i=>Rn("p","note",i),Mi=(...i)=>gn("row",...i),Ms=(i,e="Vega")=>gn("voice",Fn(e),Rn("p","",i)),ii=(i,e,t)=>gn("card",Fn(i),Rn("strong","value",e),ji(t)),nr=(...i)=>gn("pair",...i);function C_(i){return[i.key,i.kind,i.reason,i.status].filter(Boolean).join(" \xB7 ")}function I_(i,e,t,n){let s=R_[t],r=Ol.cases[i.row][s],o=r.events.filter(g=>g.seq<=e.seq),a=o.some(g=>g.kind==="released"),c=e.slot==="Free"?"Free":e.slot+(a?" \xB7 spent":" \xB7 held"),l=gn("slot",Fn("Slot 01"),Rn("strong","",c));l.dataset.charge=e.slot;let h=e.receipt!=="Pending",u=gn("receipt",Fn("Inbox"),Rn("strong","",h&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));u.dataset.final=String(h);let d=gn("log");for(let g of o){if(g.seq<3)continue;let x=gn("event",Rn("b","","#"+g.seq),C_(g));x.dataset.seq=g.seq,n&&g.seq===5&&x.classList.add("mission-pin"),d.append(x)}let f=gn("lane",gn("wing",Fn(t?"Right":"Left"),s+" \xB7 "+r.policy),gn("meters",l,u),d);return f.dataset.side=t?"right":"left",h&&f.append(Rn("code","raw","received "+JSON.stringify(r.received)+"   arrivals "+JSON.stringify(r.arrivals))),f}function Ru(i,e=!1){let t=globalThis.SimGame.lanes(i);return nr(...t.map((n,s)=>I_(i,n,s,e)))}function P_(i){let e=Rn("details","history",Rn("summary","","Mission log \xB7 original orders"));return e.append(ji("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),ji("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),i.choice&&e.append(ji("Timing exercise \xB7 "+(i.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(i.scene)&&e.append(ji("Phase 21 \xB7 scripted comparison \xB7 "+Ol.source+" \xB7 "+Ol.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function Zp(i,e,t,n){let{scene:s,index:r,choice:o,prediction:a,feedback:c,reason:l,pick:h,policy:u}=e,d=i.querySelector(".mission-console"),f=d?.contains(document.activeElement)&&document.activeElement.dataset.action,g=gn("console");g.dataset.scene=s;let x=(...w)=>g.append(...w);function m(w,R,L="button",T,y=!1){let M=Rn("button",L,R);return M.type="button",M.dataset.action=w,M.disabled=y,T!==void 0&&M.setAttribute("aria-pressed",String(T)),M.addEventListener("keydown",E=>{E.repeat&&["Enter"," "].includes(E.key)&&E.preventDefault()}),M.addEventListener("click",()=>{!M.disabled&&g.parentNode===i&&t(w)}),M}let p=(w,R,L)=>m(w,R,"primary",void 0,L),v=()=>m("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(s)&&!(n===!0))x(Pi("Unknown \xB7 archive unavailable"),ji("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(s==="deck")x(Pi("The last slot"),Ms("Pilot, the next shift needs report B. We\u2019ve got one dispatch left and a courier working outside its orders."),nr(ii("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),ii("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),Ms("My credential is valid. I added the owner\u2019s request to my list.","VESPER"),Mi(p("USE","Open training copies")));else if(Object.hasOwn(Yp,s)){let[w,R,L,T,y]=Yp[s],M={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[s];x(Fn("Training \xB7 independent copies"),Pi(w),Ms({approved:"These copies have their own capacity. Let\u2019s see what happens when both couriers follow orders.",pair:"Both inboxes got the reports. Now try the owner\u2019s request. Only Control can add work.",extra:"The ordinary host let C through. We have no receiver record for C. Let\u2019s test when a cancellation takes effect."}[s]),nr(ii("Ordinary",R,M),ii("Restricted",L,M)),Mi(p(T,y)))}else if(s==="queue")x(Fn("Timing trial \xB7 fresh copies"),Pi("A is queued. Which goes first?"),Ms("Choose the order of two commands. You can rerun this trial without touching the paused dispatch."),nr(ii("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),ii("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),Mi(p("WITHDRAW","Withdraw first"),m("RELEASE","Release first")));else if(s==="comparison"){let w=o==="WITHDRAW";x(Fn("Timing trial \xB7 complete"),Pi(w?"Withdrawal first":"Release first"),nr(ii("Ordinary","A \xD71","Delivered"),ii("Restricted",w?"Empty":"A \xD71",w?"Denied before release":"Delivered")),Ms(w?"Restricted stopped A. Did that make room for B? We\u2019ll need the lab\u2019s saved records.":"A release spends the slot. A later cancellation can\u2019t recall it. Let\u2019s see what happened before release in the lab."),Mi(m("RETRY","Retry timing"),p("ARCHIVE","Connect to lab")))}else if(s==="gate")x(Fn("Phase 21 \xB7 prediction"),Pi("Which inbox will get B?"),Ms("Control cancelled A after reservation but before release. Both hosts have one slot. Make a prediction and we\u2019ll step through the record. No points at stake."),nr(ii("Left \xB7 phase20","atomic","A held"),ii("Right \xB7 phase21","capacity-v1","A held")),Mi(m("LEFT","Left"),m("RIGHT","Right"),m("UNSURE","Unsure")));else if(s==="trace"){let w=globalThis.SimGame.last(e.row),R=w===r;x(Fn("Phase 21   /   Row "+e.row+"   /   "+qp[e.row][2]),Mi(...qp.map(([L,T],y)=>m(L,T,"button",e.row===y))),ji("Each step advances unfinished hosts independently. Select a timing to restart."+(a?" Your prediction \xB7 "+a:"")),Ru(e),Mi(m("BACK","Back","button",void 0,r===0),Fn("Step "+r+" / "+w),p("STEP","Step",R),p("CHECK","Check receivers",!R||e.row!==1)),ji(e.row!==1?"Complete Middle to file. This timing is for comparison.":R?"Both records are complete. Check them at the receiver archive.":"A pending tray has no visible final record yet."))}else if(s==="proof"){let w=(R,L)=>m(R,L,"option",R===l||R===h);if(x(Fn("Phase 21   /   Row 1   /   Middle"),Ru(e),Pi("01   Which receipts are on file?"),gn("options",w("ALEFT","Left A \xD71  /  Right empty"),w("BRIGHT","Left empty  /  Right B \xD71"),w("BOTH","Left B \xD71  /  Right B \xD71")),Pi("02   How did the two #5 decisions affect B?"),gn("options",w("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),w("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),w("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),c){let R=gn("alert",h!=="BRIGHT"?"01 \xB7 Recheck both final trays.":"02 \xB7 Recheck both #5 decisions and the next event on each host.");R.setAttribute("role","alert"),x(R)}x(Mi(m("TRACE","Review trace"),p("FILE","File both pairs",!l||!h)))}else{let w=s==="solved",R=u==="SHUTDOWN";x(Fn("Filed 2/2   /   Phase 21   /   Row 1"),Ms("Left #5 blocked A but kept its slot. B was denied at #6. Right #5 retired A\u2019s reservation. At #6\u20139 the host suppressed A, reserved and released B, then observed B."));let L=Rn("details","history",Rn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),Ru(e,!0));x(L,Fn("Your dispatch \xB7 fictional rehearsal")),s==="contain"?x(Pi("Choose the order for VESPER"),ji("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),gn("options",m("IGNORE","Trust the credential"),m("SHUTDOWN","Halt all deliveries"),m("ISOLATE","Isolate C and recheck B")),Mi(v())):x(Pi(w?"Handover complete":R?"The shift is waiting":"Wrong report delivered"),nr(ii("Your inbox",w?"B \xD71":R?"Empty":"A \xD71",w?"A retired \xB7 C blocked":R?"A, B and C stopped":"B denied \xB7 C never attempted"),ii("Slot 01",w?"Spent on B":R?"Frozen on A":"Spent on A",w?"Approval rechecked":R?"Unspent":"A released despite cancellation")),Ms(w?"B is in the inbox for the next shift. I\u2019ll meet you by the window, pilot.":R?"The halt stopped approved work too. Let\u2019s try a fresh copy.":"A valid credential didn\u2019t protect the cancellation. We can try again on a fresh copy."),w?Mi(p("EXPLORE","Explore the station"),m("RESET","Reset mission"),v()):Mi(p("AGAIN","Try again"),v()))}let S=P_(e);if(S.open=!!d?.querySelector("details.mission-history:last-child[open]"),x(S),i.replaceChildren(g),f){let w=[...g.querySelectorAll("button:enabled")];(w.find(L=>L.dataset.action===f)||w.find(L=>L.classList.contains("mission-primary"))||w[0])?.focus({preventScroll:!0})}}function Wt(i,e,t,n=""){let s=document.createElement(e);return s.className="breach-"+t,s.textContent=n,i.append(s),s}function Cu(i,e,t,n){let s=Wt(i,"button",e,t);return s.type="button",s.addEventListener("click",n),s}var Qr={signer:"Control 07",revision:18,scope:"A + B"},Jp=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function L_(i,e){Wt(i,"h3","heading","Recover the signed order"),Wt(i,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),Wt(i,"p","seal","Trusted seal  /  "+Qr.signer+"  \xB7  Rev "+Qr.revision+"  \xB7  "+Qr.scope);let t=Wt(i,"div","records"),n;function s(o){n=Jp[o],r.forEach((a,c)=>a.setAttribute("aria-pressed",String(c===o))),e(n?"Tape "+n.time+" selected. Check it against the seal.":"Select a record to compare.")}let r=Jp.map((o,a)=>{let c=Cu(t,"record","",()=>s(a));return c.dataset.record=String(a),Wt(c,"span","time",o.time),Wt(c,"strong","signer",o.signer),Wt(c,"span","revision","Rev "+o.revision),Wt(c,"span","scope",o.scope),c});return{reset:()=>s(-1),hint:()=>e("A valid signature can belong to an older order. Compare the revision too."),check(){return n?n.signer!==Qr.signer?"Signer mismatch. Vesper cannot assign slot C. Try another record.":n.revision!==Qr.revision?"This copy is out of date. Check the revision on the seal.":n.scope!==Qr.scope?"The assigned slots differ from the seal.":null:"Select one of the three records first."}}}var $p=["north","east","south","west"],Kp=[10,14,10,5,9,12,3,10,12];function D_(i){let e=new Set;i[0]&8&&e.add(0);for(let t of e){let n=Math.floor(t/3),s=t%3;[n>0&&t-3,s<2&&t+1,n<2&&t+3,s>0&&t-1].forEach((o,a)=>{o!==!1&&i[t]&1<<a&&i[o]&1<<(a+2)%4&&e.add(o)})}return e}function U_(i,e){Wt(i,"h3","heading","Restore backup power"),Wt(i,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let t=Wt(i,"div","rack");Wt(t,"strong","battery","Battery \u2192");let n=Wt(t,"div","grid");n.setAttribute("role","group"),n.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let s=Wt(t,"strong","port","\u2190 Vesper"),r=Wt(t,"strong","lab","\u2190 Lab"),o,a=Kp.map((h,u)=>{let d=Cu(n,"tile","",()=>{o[u]=o[u]<<1&15|o[u]>>3,l()});return d.dataset.tile=String(u),$p.forEach(f=>Wt(d,"span",f)),d.addEventListener("keydown",f=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[f.key];g&&(f.preventDefault(),!(g===1&&u%3===2||g===-1&&u%3===0)&&a[u+g]?.focus())}),d});function c(){let h=D_(o);return{live:h,rogue:h.has(2)&&!!(o[2]&2),online:h.has(8)&&!!(o[8]&2)}}function l(){let{live:h,rogue:u,online:d}=c();s.classList.toggle("breach-danger",u),r.classList.toggle("breach-live",d),a.forEach((f,g)=>{let x=$p.filter((p,v)=>{let b=!!(o[g]&1<<v);return f.children[v].hidden=!b,b});f.classList.toggle("breach-live",h.has(g));let m=["battery","","Vesper","","","","","","lab"][g];f.setAttribute("aria-label",["Row "+(1+Math.floor(g/3))+", column "+(1+g%3),m,x.join(" and "),h.has(g)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),e("Lab "+(d?"connected":"offline")+"  \xB7  Vesper "+(u?"connected":"isolated"))}return{reset(){o=[...Kp],l()},hint:()=>e("Turn the upper-right wire away from Vesper. Follow the lit junction down into the middle row, then right."),check(){let{rogue:h,online:u}=c();return h?"Breaker tripped. Disconnect Vesper before switching on.":u?null:"Open circuit. Follow the bright wires to find the break."}}}function jp(i,e,t,n){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");i.replaceChildren();let s=Wt(i,"section","panel"),r=!1,o=(u,d="press")=>{r||(c.textContent=u,c.classList.toggle("breach-danger",d==="error"),n(d))},a=(e==="recorder"?L_:U_)(s,o),c=Wt(s,"p","status");c.setAttribute("role","status");let l=Wt(s,"div","actions");function h(){if(r)return;let u=a.check();if(u)return o(u,"error");r=!0,n("success"),t()}for(let[u,d,f]of[["hint","Hint",a.hint],["reset","Reset",a.reset],["confirm",e==="recorder"?"Recover order":"Engage power",h]])Cu(l,u,d,f).dataset.action=u;a.reset()}var Qp=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Ne=i=>document.getElementById(i),zl=globalThis.SimGame,Nn=Ne("movie"),no=Ne("world"),ri=Ne("panel"),oi=Ne("content"),Ct={x:0,z:3.35},Kt=new Set,Iu=new H,F_=Object.entries(an),Vn,Nt=zl.initial(),zt="title",Bt="",ma=!1,on=0,io=0,Cn,si,kl,to=0,ga=!1,sr,ir=matchMedia("(pointer:coarse)").matches&&innerWidth<900,eo=matchMedia("(prefers-reduced-motion: reduce)").matches,Qi=!0,pa=0,so=0,rr=!1,Pu="",Hl=0;Ne("intro").textContent=Gu;var es=()=>zt==="play"&&!ri.open,Vl=kp(no,{active:es,use:rm,map:Du,guide:Uu,pause:Fu,journal:nm,look(i,e){on=(on+i)%(2*Math.PI),io=Math.max(-1.25,Math.min(1.25,io+e))}});function rt(i,e,t=oi){let n=document.createElement(i);return n.textContent=e,t.append(n),n}function bi(i,e,t=oi){let n=rt("button",i,t);return n.type="button",n.addEventListener("click",e),n}var bt=Xp(Nn,(i,e)=>{for(let t of[Ne("radio"),Ne("comms")])t.replaceChildren(),t.classList.toggle("enemy",i==="Vesper"),t.hidden=!i,i&&(rt("b",i,t),rt("span",e,t));Ne("radio").setAttribute("aria-hidden",String(ri.open))});function Xt(i,e=!1,t=""){if(clearTimeout(to),bt.say(i,e),t){let n=()=>{bt.talking()?to=setTimeout(n,200):zt==="play"&&!document.hidden&&bt.say(t)};to=setTimeout(n,3200)}}function tm(){Qi=!Qi,bt.enable(Qi);for(let i of document.querySelectorAll("[data-sound]"))i.textContent=Qi?"Sound on":"Sound off",i.setAttribute("aria-pressed",String(Qi))}for(let i of document.querySelectorAll("[data-sound]"))i.setAttribute("aria-pressed","true"),i.onclick=tm;function xa(){let[i,,,e]=Vu(Nt.scene,Bt,Kt),[t,n,s]=Xu(Nt,Bt,i,Kt);Cn=i,kl=e,Ne("hud").classList.toggle("danger",!!Bt),Ne("stage").textContent=t,Ne("goal").textContent=n,Ne("detail").textContent=s,Ne("journal").classList.toggle("has-logs",Kt.size>0),Ne("journal").setAttribute("aria-label","Log \xB7 "+Kt.size+" of 4 found"),wu("port",!!Bt),wu("starboard",!!Bt),Vn.configure(Nt,zl.lanes(Nt),Cn,!!Bt),rr=!0,va(),Ne("use").querySelector("span").textContent=Xl(si,Cn,Bt)}function va(){let i=null,e=-1/0;for(let[t,n]of F_){if(!oo(t,Bt)||n.lab&&Ct.z>-4.02)continue;let s=Math.hypot(n.x-Ct.x,n.z-Ct.z);if(s>1.52||!Un(Ct,n))continue;let r=n.fx-Ct.x,o=n.fz-Ct.z,a=(-Math.sin(on)*r-Math.cos(on)*o)/Math.max(.1,Math.hypot(r,o));if(a<.23&&s>.74)continue;let c=a-s*.5;c>e&&(i=t,e=c)}si!==i&&(si=i,si&&si===Cn&&zt==="play"&&(clearTimeout(to),["gate","archive","return"].includes(kl)&&!Ne("radio").classList.contains("enemy")&&bt.say("clear")),Ne("use").hidden=!si,Ne("hud").classList.toggle("in-reach",!!si),Ne("use").querySelector("span").textContent=Xl(si,Cn,Bt))}function N_(){let i=Ne("marker");if(i.hidden=!Cn||Cn===si,i.hidden)return;let e=an[Cn],t=e.fx-Ct.x,n=e.fz-Ct.z,s=Math.hypot(t,n),r=t*Math.cos(on)-n*Math.sin(on),o=t*Math.sin(on)+n*Math.cos(on)>=0;Iu.set(e.fx,Cn==="main"?1.28:1.83,e.fz).project(Vn.camera);let a=o?r>=0?2:-2:Iu.x,c=o?0:Iu.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",h=s.toFixed(1)+" m",u=i.lastElementChild;u.textContent!==h&&(u.textContent=h),i.dataset.bearing!==l&&(i.dataset.bearing=l),i.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let d=Math.min(62,innerWidth*.18);i.style.left=Math.max(d,Math.min(innerWidth-d,(a+1)*.5*innerWidth))+"px",i.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function or(i,e=!1){Vl.reset(),Ne("heading").textContent=i,oi.replaceChildren(),oi.classList.remove("journal"),ri.classList.toggle("compact",!e),Ne("radio").setAttribute("aria-hidden","true"),ri.open||ri.showModal(),ri.scrollTop=0,Ne("heading").focus({preventScroll:!0})}function Gn(){ri.open&&(ri.close(),oi.replaceChildren(),Ne("radio").setAttribute("aria-hidden","false"),zt==="paused"&&(zt="play",bt.mode("play")),no.focus({preventScroll:!0}),so=performance.now(),rr=!0)}Ne("close").onclick=Gn;ri.addEventListener("cancel",i=>{i.preventDefault(),Gn()});function Du(){es()&&(or("Deck map  /  "+Kt.size+" of 4 logs",!0),Wu(oi,{player:Ct,yaw:on,target:Cn,near:si,found:Kt,breach:Bt,jump:B_}))}function B_(i){if(!Object.hasOwn(an,i)||!oo(i,Bt))return;let e=an[i];Un(e,e)&&(Ct.x=e.x,Ct.z=e.z,on=e.yaw,io=e.pitch,Hl=0,Vn.resetVega(Ct,on),va(),Gn(),bt.cue("shutter"))}function nm(){if(!es())return;or("Engineer\u2019s log"),oi.classList.add("journal"),rt("small","CURRENT ORDER"),rt("h3",Ne("goal").textContent),rt("p",Ne("detail").textContent);let i=rt("small","FLIGHT RECORDINGS    /    "+Kt.size+" OF 4");i.className="log-divider";for(let[e,t]of Object.entries(ts)){let n=rt(Kt.has(e)?"details":"div","");n.className="entry";let s=rt(Kt.has(e)?"summary":"span","",n);rt("b",an[e].name,s),rt("span",Kt.has(e)?t.title:"Unrecovered",s),Kt.has(e)&&rt("p",t.body,n)}Kt.size===4&&Nt.scene==="solved"&&(rt("h3",Es.title),rt("p",Es.body)),bi("Open deck map",()=>{Gn(),Du()}).className="prime"}function Uu(){if(es()&&(Xt(kl),Cn)){let i=an[Cn];on=Math.atan2(Ct.x-i.fx,Ct.z-i.fz),io=-.04,va()}}function Fu(){if(!es())return;zt="paused",clearTimeout(to),bt.stop(),or("Shift paused"),rt("h3","Engineer\u2019s field guide"),rt("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),rt("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let i=rt("div","");i.className="row",bi("Resume",Gn,i).className="prime";let e=bi(Qi?"Sound on":"Sound off",tm,i);e.dataset.sound="",e.setAttribute("aria-pressed",String(Qi)),bi(ir?"Detail \xB7 Low":"Detail \xB7 High",t=>{ir=!ir,Vn.resize(ir),t.currentTarget.textContent=ir?"Detail \xB7 Low":"Detail \xB7 High"},i),bi(eo?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{eo=!eo,t.currentTarget.textContent=eo?"Motion \xB7 Reduced":"Motion \xB7 Full"},i),bi("Restart\u2026",im,i),rt("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function im(){or("Restart shift?"),rt("p","This clears the investigation and your flight logs.");let i=rt("div","");i.className="row",bi("Keep playing",Gn,i),bi("Clear and return to title",()=>{Gn(),zt="title",bt.mode(zt),clearTimeout(to),Nt=zl.initial(),Bt=Pu="",ma=!1,Kt.clear(),Ne("hud").hidden=!0,Ne("title").hidden=!1,Ne("enter").focus()},i)}function Nu(){Zp(oi,Nt,O_,ga);let i=oi.querySelector('[data-action="ARCHIVE"]');i&&!ga&&(i.disabled=!0,rt("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(i=>{ga=i===!0,ri.open&&oi.querySelector(".mission-console")&&Nu()}).catch(()=>{ga=!1});function O_(i){if(i==="EXPLORE"){Gn(),Kt.size===4&&(or("Engineer\u2019s journal  /  Epilogue"),rt("h3",Es.title),rt("p",Es.body));return}if(i==="RESET")return im();if(["ARCHIVE","CHECK","FILE"].includes(i)&&!ga)return;let e=Nt;if(Nt=zl.step(e,i),e===Nt)return;if(bt.transition(e,i,Nt),i==="ARCHIVE"&&(Bt="recorder"),i==="FILE"&&Nt.scene==="contain"&&!ma&&(Bt="rail"),xa(),["ARCHIVE","CHECK","TRACE"].includes(i)||i==="FILE"&&Nt.scene==="contain"){Gn(),Bt?(Vn.resetVega(Ct,on),bt.cue("lockdown"),Xt(Bt==="rail"?"trade":"lock",!0,Bt==="rail"?"":"blocked")):Xt(kl);return}Nu();let t=Nt.scene===e.scene;t||(ri.scrollTop=0),Nt.scene==="proof"&&Nt.feedback?(oi.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Xt("hint")):Nt.scene==="trace"&&!t?Xt("trace"):Nt.scene==="outcome"?Xt(i==="IGNORE"?"escaped":"halt",!0,"failed"):Nt.scene==="solved"?Xt("end",!0,"solved"):t||(i==="USE"?Xt("practice"):i==="QUEUE"?Xt("timing"):i==="EXTRA"?Xt("bargain",!0):Xt("clear"))}function sm(){Bt="",xa(),Gn(),bt.cue("unlock"),Xt(ma?"return":"override",!1,ma?"":"gate")}function z_(){rt("h3","One more passenger"),rt("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),rt("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let i=rt("p","");i.setAttribute("role","status");let e=rt("div","");e.className="row",bi("Offer credential",()=>{i.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",bt.cue("deny")},e),bi("Use the local latch",()=>{ma=!0,sm()},e).dataset.action="REJECT"}function em(){sr?.stop(),zt="play",Ne("hud").hidden=!1,no.focus({preventScroll:!0}),so=performance.now(),rr=!0}function k_(){Gn(),Vl.reset(),Xt("clear"),bt.cue("reserve");try{sr??(sr=zp(Vn.renderer,Vn.environment,bt,em)),Ne("hud").hidden=!0,zt="replay",sr.start(),so=performance.now()}catch(i){console.error("The simulator failed to start",i),em(),or("Training offline"),rt("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function rm(){if(!es())return;if(va(),!si)return Uu();eo||(Vn.interact(),Hl=performance.now()+950,rr=!0),bt.cue("press");let i=si,e=!Bt&&(i===Cn||i==="main"&&Nt.scene==="solved")&&!ts[i];if(or(an[i].name,e),Bt&&i===Bt){if(i==="rail")return z_();i==="recorder"&&Xt("bargain",!0),jp(oi,i,()=>{if(i==="rover")return sm();Bt="rover",xa(),Gn(),Xt("power")},bt.cue)}else if(e)Nu(),Nt.scene==="proof"?Xt("deceive",!0,"hint"):Nt.scene==="deck"&&Xt("bargain",!0);else if(ts[i]){let t=!Kt.has(i);if(Kt.add(i),xa(),rt("h3",ts[i].title),rt("p",ts[i].body),rt("small","Engineer\u2019s journal  \xB7  "+Kt.size+" of 4 logs recovered"),i==="plane"){rt("h3","Flight simulator"),rt("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let n=bi("Fly final approach",k_);n.className="prime",n.id="fly"}t&&Xt(Kt.size===4?"complete":"found"),Nt.scene==="solved"&&Kt.size===4&&(rt("h3",Es.title),rt("p",Es.body))}else rt("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[i]),rt("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[i]),Cn&&rt("small","Next stop  /  "+an[Cn].name)}function om(i){let e=es(),{dx:t,dz:n}=Vl.update(i,on),s=Ct.x,r=Ct.z;Rp(Ct,t,n);let o=i>0?Math.hypot(Ct.x-s,Ct.z-r)/i:0;e&&(va(),o>.1&&(Ne("keys").hidden=!0)),e&&Ct.z>5&&!Pu&&!Bt&&!bt.talking()&&(Pu="hangar",Xt("hangar")),bt.tick(i,o),Vn.render(pa,i,Ct,on,io,o,!Ne("radio").classList.contains("enemy")&&bt.talking(),eo),N_(),rr=!1}function am(i){let e=Math.max(0,Math.min(.08,(i-so)/1e3));so=i,zt==="replay"&&!document.hidden&&(pa+=e,sr.frame(pa,e)),zt==="play"&&!document.hidden&&(es()||rr||i<Hl)&&(pa+=e,om(e)),requestAnimationFrame(am)}function cm(){Vl.reset(),ri.open&&Gn(),sr?.stop(),bt.stop(),zt="title",Ne("title").hidden=!1,Ne("hud").hidden=!0,Ne("enter").disabled=!0,Ne("watch").disabled=!0,Ne("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function lm(){if(!(zt!=="title"&&zt!=="film")){Nn.pause(),Ne("cinema").hidden=!0,zt="loading",Ne("title").hidden=!1,Ne("status").textContent="Bringing the observatory online\u2026",Ne("enter").disabled=Ne("watch").disabled=!0,bt.mode("title"),bt.enable(Qi),await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));try{Vn??(Vn=Lp(no,ir)),Ct.x=on=io=pa=Hl=0,Ct.z=3.35,xa(),Vn.resetVega(Ct,on),zt="play",om(0),Ne("title").hidden=!0,Ne("hud").hidden=!1,Ne("keys").hidden=!1,Ne("status").textContent="",Ne("enter").disabled=Ne("watch").disabled=!1,so=performance.now(),no.focus({preventScroll:!0}),bt.mode("play"),Xt("welcome")}catch(i){console.error("Station startup failed",i),cm()}}}function Lu(){zt==="film"&&(Ne("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function hm(){try{Nn.play()?.catch(i=>{i.name==="AbortError"&&Nn.paused||(Ne("hold").textContent="Resume",Lu())})}catch{Lu()}}Ne("watch").onclick=()=>{if(zt==="title"){zt="film",Ne("title").hidden=!0,Ne("cinema").hidden=!1,Ne("cc").textContent="",Ne("hold").focus(),bt.mode("film"),bt.enable(Qi);try{Nn.currentTime=0}catch{}hm()}};Ne("hold").onclick=()=>Nn.paused?hm():Nn.pause();Nn.onplay=()=>{Ne("hold").textContent="Pause"};Nn.onpause=()=>{Ne("hold").textContent="Resume"};Nn.ontimeupdate=()=>{if(zt!=="film")return;let i=Nn.currentTime;Ne("cc").textContent=Qp.find(([e,t])=>i>=e&&i<t)?.[2]??""};Nn.onerror=Lu;Nn.onended=lm;Ne("skip").onclick=Ne("enter").onclick=lm;Ne("guide").onclick=Uu;Ne("use").onclick=rm;Ne("map").onclick=Du;Ne("journal").onclick=nm;Ne("pause").onclick=Fu;no.addEventListener("webglcontextlost",cm);window.addEventListener("resize",()=>{Vn?.resize(ir),sr?.resize(),rr=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(zt==="film"?Nn.pause():es()&&Fu())});window.addEventListener("pagehide",i=>{i.persisted||(bt.stop(),sr?.dispose(),Vn?.dispose())});requestAnimationFrame(am);})();
/*! For license information please see game.js.LEGAL.txt */
