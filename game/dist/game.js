(()=>{var Oi=(i,e,t,n=0,s=-.17,r=1)=>({name:i,x:e,z:t,yaw:n,pitch:s,lab:t<-3.7,fx:e-Math.sin(n),fz:t-Math.cos(n)*r}),an={gate:Oi("Gate overlook",-4,-4.22),rail:Oi("Window rail",0,-6.1,0,.06),archive:Oi("Receiver archive",4,-4.22),recorder:Oi("Flight recorder",-5.75,-1,Math.PI/2),main:Oi("Main console",0,1.45,0,-.09,1.5),orrery:Oi("Orrery",5.75,-1,-Math.PI/2),fuel:Oi("Fuel pumps",-6,5,Math.PI),plane:Oi("Aircraft",0,5.4,Math.PI,.08),rover:Oi("Service rover",4.6,4.85,Math.PI)};function Vu(i,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","glass"];switch(i){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let n=["rail","orrery","plane","fuel"].find(s=>!t.has(s));return[n||null,"Shift complete",n?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",n==="rail"?"glass":n?"hangar":"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function ho(i,e){return!e||an[i].lab===(e==="rail")}var Gu="You\u2019re the engineer on call. A rogue courier has taken the last dispatch slot. Find Vega and get the next shift\u2019s report home.",hs={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a little bell. I offered to fix it once."},fuel:{title:"Open mic",body:"I pulled the old pump recordings for my sister. On the day Mum died, the pumps were quiet for eleven minutes. You can hear a little bell moving across the deck, stopping every few steps."},orrery:{title:"First orbit",body:"There\u2019s a groove around the model where Vega dragged one foot while I was teaching her to walk. I got called away halfway through her first lap. When I came back she\u2019d done six."},rail:{title:"The owner\u2019s request",body:"My sister wants eleven minutes of pump audio sent home for Mum\u2019s memorial. She filed it as C. Vesper said yes before I could tell her who clears a flight."}},Is={title:"At her own pace",body:"With B safely home, we play C here by the window. Between each little chime I can hear a foot scrape, then lift clean off the deck. \u201CShe said if I ever lost sight of her, I could follow the bell,\u201D Vega says. \u201CMay I record that for your sister?\u201D"};var vm=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],ym=`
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
  </svg>`;function Ps(i,e,t){let n=document.createElementNS(i.namespaceURI,e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return i.append(n),n}function _m(i,e,t,n,s){return e?"Sealed":i===t?i===n?"Objective \xB7 Here":"Objective":i===n?"You are here":s.has(i)?i==="plane"?"Fly \xB7 Log read":"Log read":i==="plane"?"Fly + log":hs[i]?"Flight log":an[i].lab?"Lab":i==="rover"?"Hangar":"Gallery"}function Wu(i,{player:e,yaw:t,target:n,near:s,found:r,breach:o,jump:a}){let l=document.createElement("div");l.className="deck-chart";let c=document.createElement("div");c.className="chart-face",c.innerHTML=ym;let h=c.querySelector("svg");o&&Ps(h,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let u=document.createElement("div");u.className="chart-index",vm.forEach(([v,m,p],y)=>{let{name:A,fx:b,fz:M}=an[v],w=document.createElement("button");w.type="button",w.dataset.jump=v,w.disabled=!ho(v,o);let P=w.disabled?"sealed":v===n?"target":v===s?"here":"";w.className=(m<0?"port ":"starboard ")+P,w.style.top=(p+9)/24*100+"%";let L=document.createElement("span");L.textContent=String(y+1).padStart(2,"0"),L.setAttribute("aria-hidden","true");let S=document.createElement("small");S.textContent=_m(v,w.disabled,n,s,r),w.append(L,A,S),w.addEventListener("click",()=>a(v)),u.append(w);let x=Ps(h,"g",{class:"chart-pin "+P}),_=m*Math.max(2,8.85-Math.abs(p-M));Ps(x,"path",{class:"chart-leader",d:`M${b} ${M}H${_}L${m*8.85} ${p}H${m*10.4}`}),Ps(x,"circle",{cx:b,cy:M,r:.65}),Ps(x,"text",{x:b,y:M+.24,"text-anchor":"middle"}).textContent=y+1,w.disabled||(Ps(x,"circle",{cx:b,cy:M,r:1.18,fill:"transparent",stroke:"none"}),x.addEventListener("click",()=>w.click()),w.onfocus=w.onpointerenter=()=>x.classList.add("lit"),w.onblur=w.onpointerleave=()=>x.classList.remove("lit"))}),Ps(h,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let d=document.createElement("div");d.className="chart-key";let f=document.createElement("span");f.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),d.append(f,g),l.append(c,u,d),i.replaceChildren(l)}function Xu(i,e,t,n){let s=(r,o,a)=>[r+"   /   "+an[t].name,o,a];if(e==="recorder")return s("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return s("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return s("06","Open the return crossing","Answer Vesper at the window intercom.");switch(i.scene){case"gate":return s("04","Predict the delivery","Which gate will make room for report B?");case"trace":return s("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return s("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return s("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?s("Log "+(n.size+1).toString().padStart(2,"0"),"Read the flight logs",n.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return s("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return s("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return s("01","Check the timing","Try cancelling A before and after release.")}}function Hl(i,e,t){return i?i==="main"&&i===e?"Use console":i==="rail"&&t==="rail"?"Answer intercom":i==="rover"&&t===i?"Wire the rover":i==="recorder"&&t===i?"Check recorder":an[i].name:""}var _f=0,Sh=1,Mf=2;var Zo=1,bf=2,Ii=3,Xi=0,tn=1,Kt=2,ji=0,Bs=1,Pi=2,Th=3,Ah=4,Ef=5,ys=100,wf=101,Sf=102,Tf=103,Af=104,Rf=200,Cf=201,If=202,Pf=203,Va=204,Ga=205,Lf=206,Df=207,Uf=208,Ff=209,Nf=210,Bf=211,Of=212,zf=213,kf=214,gc=0,xc=1,vc=2,Os=3,yc=4,_c=5,Mc=6,bc=7,Ec=0,Hf=1,Vf=2,Qi=0,Gf=1,Wf=2,Xf=3,qf=4,Yf=5,wc=6,Zf=7;var Rh=300,qs=301,Ys=302,Sc=303,Tc=304,Jo=306,At=1e3,vs=1001,Wa=1002,An=1003,Jf=1004;var $o=1005;var xt=1006,Ac=1007;var Rt=1008;var di=1009,Ch=1010,Ih=1011,zr=1012,Rc=1013,bs=1014,pi=1015,Li=1016,Cc=1017,Ic=1018,kr=1020,Ph=35902,Lh=35899,Dh=1021,Uh=1022,Kn=1023,Rr=1026,Hr=1027,Pc=1028,Lc=1029,Fh=1030,Dc=1031;var Uc=1033,Ko=33776,jo=33777,Qo=33778,ea=33779,Fc=35840,Nc=35841,Bc=35842,Oc=35843,zc=36196,kc=37492,Hc=37496,Vc=37808,Gc=37809,Wc=37810,Xc=37811,qc=37812,Yc=37813,Zc=37814,Jc=37815,$c=37816,Kc=37817,jc=37818,Qc=37819,el=37820,tl=37821,nl=36492,il=36494,sl=36495,rl=36283,ol=36284,al=36285,cl=36286;var wo=2300,Xa=2301,Ha=2302,ph=2400,mh=2401,gh=2402;var $f=3200,Kf=3201;var ll=0,jf=1,es="",mt="srgb",zs="srgb-linear",So="linear",ft="srgb";var Ns=7680;var xh=519,Qf=512,ed=513,td=514,Nh=515,nd=516,id=517,sd=518,rd=519,vh=35044,Bh=35048;var Oh="300 es",ui=2e3,To=2001;var qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=1234567,_o=Math.PI/180,Cr=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function zh(i,e){return(i%e+e)%e}function Mm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function bm(i,e,t){return i!==e?(t-i)/(e-i):0}function Mo(i,e,t){return(1-t)*i+t*e}function Em(i,e,t,n){return Mo(i,e,1-Math.exp(-t*n))}function wm(i,e=1){return e-Math.abs(zh(i,e*2)-e)}function Sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Tm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Am(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Rm(i,e){return i+Math.random()*(e-i)}function Cm(i){return i*(.5-Math.random())}function Im(i){i!==void 0&&(qu=i);let e=qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pm(i){return i*_o}function Lm(i){return i*Cr}function Dm(i){return(i&i-1)===0&&i!==0}function Um(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Tr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var it={DEG2RAD:_o,RAD2DEG:Cr,generateUUID:Zs,clamp:tt,euclideanModulo:zh,mapLinear:Mm,inverseLerp:bm,lerp:Mo,damp:Em,pingpong:wm,smoothstep:Sm,smootherstep:Tm,randInt:Am,randFloat:Rm,randFloatSpread:Cm,seededRandom:Im,degToRad:Pm,radToDeg:Lm,isPowerOfTwo:Dm,ceilPowerOfTwo:Um,floorPowerOfTwo:Fm,setQuaternionFromProperEuler:Nm,normalize:xn,denormalize:Tr},ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*v,y=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){let M=Math.sqrt(A),w=Math.atan2(M,p*y);m=Math.sin(m*w)/M,a=Math.sin(a*w)/M}let b=a*y;if(l=l*m+d*b,c=c*m+f*b,h=h*m+g*b,u=u*m+v*b,m===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vl.copy(this).projectOnVector(e),this.sub(Vl)}reflect(e){return this.sub(Vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vl=new H,Yu=new jt,$e=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],A=s[4],b=s[7],M=s[2],w=s[5],P=s[8];return r[0]=o*v+a*y+l*M,r[3]=o*m+a*A+l*w,r[6]=o*p+a*b+l*P,r[1]=c*v+h*y+u*M,r[4]=c*m+h*A+u*w,r[7]=c*p+h*b+u*P,r[2]=d*v+f*y+g*M,r[5]=d*m+f*A+g*w,r[8]=d*p+f*b+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Gl.makeScale(e,t)),this}rotate(e){return this.premultiply(Gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gl=new $e;function kh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function od(){let i=Ao("canvas");return i.style.display="block",i}var Zu={};function Ir(i){i in Zu||(Zu[i]=!0,console.warn(i))}function ad(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ju=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bm(){let i={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?So:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zs]:{primaries:e,whitePoint:n,transfer:So,toXYZ:Ju,fromXYZ:$u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:Ju,fromXYZ:$u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),i}var ct=Bm();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dr,qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dr===void 0&&(dr=Ao("canvas")),dr.width=e.width,dr.height=e.height;let s=dr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ao("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Om=0,Pr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wl(s[o].image)):r.push(Wl(s[o]))}else r=Wl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zm=0,Xl=new H,vn=class i extends qi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vs,s=vs,r=xt,o=Rt,a=Kn,l=di,c=i.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Zs(),this.name="",this.source=new Pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case At:e.x=e.x-Math.floor(e.x);break;case vs:e.x=e.x<0?0:1;break;case Wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case At:e.y=e.y-Math.floor(e.y);break;case vs:e.y=e.y<0?0:1;break;case Wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Rh;vn.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,b=(f+1)/2,M=(p+1)/2,w=(h+d)/4,P=(u+v)/4,L=(g+m)/4;return A>b&&A>M?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=w/n,r=P/n):b>M?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=L/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=P/r,s=L/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new vn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Pr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ro=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(uo),_a.subVectors(this.max,uo),pr.subVectors(e.a,uo),mr.subVectors(e.b,uo),gr.subVectors(e.c,uo),us.subVectors(mr,pr),fs.subVectors(gr,mr),Ls.subVectors(pr,gr);let t=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Ls.z,Ls.y,us.z,0,-us.x,fs.z,0,-fs.x,Ls.z,0,-Ls.x,-us.y,us.x,0,-fs.y,fs.x,0,-Ls.y,Ls.x,0];return!ql(t,pr,mr,gr,_a)||(t=[1,0,0,0,1,0,0,0,1],!ql(t,pr,mr,gr,_a))?!1:(Ma.crossVectors(us,fs),t=[Ma.x,Ma.y,Ma.z],ql(t,pr,mr,gr,_a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new H,new H,new H,new H,new H,new H,new H,new H],ci=new H,ya=new Ti,pr=new H,mr=new H,gr=new H,us=new H,fs=new H,Ls=new H,uo=new H,_a=new H,Ma=new H,Ds=new H;function ql(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ds.fromArray(i,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),h=n.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var km=new Ti,fo=new H,Yl=new H,Ai=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):km.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fo.subVectors(e,this.center);let t=fo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fo.copy(e.center).add(Yl)),this.expandByPoint(fo.copy(e.center).sub(Yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ki=new H,Zl=new H,ba=new H,ds=new H,Jl=new H,Ea=new H,$l=new H,Ja=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Zl.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(Zl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ba),a=ds.dot(this.direction),l=-ds.dot(ba),c=ds.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zl).addScaledVector(ba,d),f}intersectSphere(e,t){ki.subVectors(e.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,s,r){Jl.subVectors(t,e),Ea.subVectors(n,e),$l.crossVectors(Jl,Ea);let o=this.direction.dot($l),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ds.subVectors(this.origin,e);let l=a*this.direction.dot(Ea.crossVectors(ds,Ea));if(l<0)return null;let c=a*this.direction.dot(Jl.cross(ds));if(c<0||l+c>o)return null;let h=-a*ds.dot($l);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,v,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hm,e,Vm)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ps.crossVectors(n,zn),ps.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ps.crossVectors(n,zn)),ps.normalize(),wa.crossVectors(zn,ps),s[0]=ps.x,s[4]=wa.x,s[8]=zn.x,s[1]=ps.y,s[5]=wa.y,s[9]=zn.y,s[2]=ps.z,s[6]=wa.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],A=n[7],b=n[11],M=n[15],w=s[0],P=s[4],L=s[8],S=s[12],x=s[1],_=s[5],E=s[9],T=s[13],C=s[2],D=s[6],U=s[10],R=s[14],I=s[3],N=s[7],O=s[11],z=s[15];return r[0]=o*w+a*x+l*C+c*I,r[4]=o*P+a*_+l*D+c*N,r[8]=o*L+a*E+l*U+c*O,r[12]=o*S+a*T+l*R+c*z,r[1]=h*w+u*x+d*C+f*I,r[5]=h*P+u*_+d*D+f*N,r[9]=h*L+u*E+d*U+f*O,r[13]=h*S+u*T+d*R+f*z,r[2]=g*w+v*x+m*C+p*I,r[6]=g*P+v*_+m*D+p*N,r[10]=g*L+v*E+m*U+p*O,r[14]=g*S+v*T+m*R+p*z,r[3]=y*w+A*x+b*C+M*I,r[7]=y*P+A*_+b*D+M*N,r[11]=y*L+A*E+b*U+M*O,r[15]=y*S+A*T+b*R+M*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+v*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=u*m*c-v*d*c+v*l*f-a*m*f-u*l*p+a*d*p,A=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,b=h*v*c-g*u*c+g*a*f-o*v*f-h*a*p+o*u*p,M=g*u*l-h*v*l-g*a*d+o*v*d+h*a*m-o*u*m,w=t*y+n*A+s*b+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return e[0]=y*P,e[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*P,e[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*P,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*P,e[4]=A*P,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*P,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*P,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*P,e[8]=b*P,e[9]=(g*u*r-h*v*r-g*n*f+t*v*f+h*n*p-t*u*p)*P,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*p+t*a*p)*P,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*P,e[12]=M*P,e[13]=(h*v*s-g*u*s+g*n*d-t*v*d-h*n*m+t*u*m)*P,e[14]=(g*a*s-o*v*s-g*n*l+t*v*l+o*n*m-t*a*m)*P,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,y=l*c,A=l*h,b=l*u,M=n.x,w=n.y,P=n.z;return s[0]=(1-(v+p))*M,s[1]=(f+b)*M,s[2]=(g-A)*M,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(d+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+A)*P,s[9]=(m-y)*P,s[10]=(1-(d+v))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),a=xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],li.copy(this);let c=1/r,h=1/o,u=1/a;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,t.setFromRotationMatrix(li),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ui,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===ui)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===To)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ui,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===ui)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===To)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xr=new H,li=new nt,Hm=new H(0,0,0),Vm=new H(1,1,1),ps=new H,wa=new H,zn=new H,Ku=new nt,ju=new jt,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ku,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ju.setFromEuler(this),this.setFromQuaternion(ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gm=0,Qu=new H,vr=new jt,Hi=new nt,Sa=new H,po=new H,Wm=new H,Xm=new jt,ef=new H(1,0,0),tf=new H(0,1,0),nf=new H(0,0,1),sf={type:"added"},qm={type:"removed"},yr={type:"childadded",child:null},Kl={type:"childremoved",child:null},$t=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Cn,n=new jt,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new $e}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(ef,e)}rotateY(e){return this.rotateOnAxis(tf,e)}rotateZ(e){return this.rotateOnAxis(nf,e)}translateOnAxis(e,t){return Qu.copy(e).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ef,e)}translateY(e){return this.translateOnAxis(tf,e)}translateZ(e){return this.translateOnAxis(nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sa.copy(e):Sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(po,Sa,this.up):Hi.lookAt(Sa,po,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(Hi),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sf),yr.child=e,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qm),Kl.child=e,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sf),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,e,Wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,Xm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};$t.DEFAULT_UP=new H(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new H,Vi=new H,jl=new H,Gi=new H,_r=new H,Mr=new H,rf=new H,Ql=new H,eh=new H,th=new H,nh=new at,ih=new at,sh=new at,xs=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hi.subVectors(s,t),Vi.subVectors(n,t),jl.subVectors(e,t);let o=hi.dot(hi),a=hi.dot(Vi),l=hi.dot(jl),c=Vi.dot(Vi),h=Vi.dot(jl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(o,Gi.y),l.addScaledVector(a,Gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(e,t),ih.fromBufferAttribute(e,n),sh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(nh,r.x),o.addScaledVector(ih,r.y),o.addScaledVector(sh,r.z),o}static isFrontFacing(e,t,n,s){return hi.subVectors(n,t),Vi.subVectors(e,t),hi.cross(Vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),hi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,n),Mr.subVectors(r,n),Ql.subVectors(e,n);let l=_r.dot(Ql),c=Mr.dot(Ql);if(l<=0&&c<=0)return t.copy(n);eh.subVectors(e,s);let h=_r.dot(eh),u=Mr.dot(eh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(_r,o);th.subVectors(e,r);let f=_r.dot(th),g=Mr.dot(th);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Mr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return rf.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(rf,a);let p=1/(m+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(_r,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function rh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=zh(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=rh(o,r,e+1/3),this.g=rh(o,r,e),this.b=rh(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=cd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return ct.workingToColorSpace(ln.copy(this),e),Math.round(tt(ln.r*255,0,255))*65536+Math.round(tt(ln.g*255,0,255))*256+Math.round(tt(ln.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=mt){ct.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(Ta);let n=Mo(ms.h,Ta.h,t),s=Mo(ms.s,Ta.s,t),r=Mo(ms.l,Ta.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Be;Be.NAMES=cd;var Ym=0,Yi=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Bs,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Ga,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==Xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Va&&(n.blendSrc=this.blendSrc),this.blendDst!==Ga&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vt=class extends Yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ht=new H,Aa=new ce,Zm=0,ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vh,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vh&&(e.usage=this.usage),e}};var Io=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Po=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var be=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jm=0,Zn=new nt,oh=new $t,br=new H,kn=new Ti,mo=new Ti,Jt=new H,He=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kh(e)?Po:Io)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];mo.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(kn.min,mo.min),kn.expandByPoint(Jt),Jt.addVectors(kn.max,mo.max),kn.expandByPoint(Jt)):(kn.expandByPoint(mo.min),kn.expandByPoint(mo.max))}kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Jt.fromBufferAttribute(a,c),l&&(br.fromBufferAttribute(e,c),Jt.add(br)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new H,l[L]=new H;let c=new H,h=new H,u=new H,d=new ce,f=new ce,g=new ce,v=new H,m=new H;function p(L,S,x){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,x),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let _=1/(f.x*g.y-g.x*f.y);isFinite(_)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(_),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(_),a[L].add(v),a[S].add(v),a[x].add(v),l[L].add(m),l[S].add(m),l[x].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,S=y.length;L<S;++L){let x=y[L],_=x.start,E=x.count;for(let T=_,C=_+E;T<C;T+=3)p(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let A=new H,b=new H,M=new H,w=new H;function P(L){M.fromBufferAttribute(s,L),w.copy(M);let S=a[L];A.copy(S),A.sub(M.multiplyScalar(M.dot(S))).normalize(),b.crossVectors(w,S);let _=b.dot(l[L])<0?-1:1;o.setXYZW(L,A.x,A.y,A.z,_)}for(let L=0,S=y.length;L<S;++L){let x=y[L],_=x.start,E=x.count;for(let T=_,C=_+E;T<C;T+=3)P(e.getX(T+0)),P(e.getX(T+1)),P(e.getX(T+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ot(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},of=new nt,Us=new Ja,Ra=new Ai,af=new H,Ca=new H,Ia=new H,Pa=new H,ah=new H,La=new H,cf=new H,Da=new H,we=class extends $t{constructor(e=new He,t=new vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){La.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ah.fromBufferAttribute(u,e),o?La.addScaledVector(ah,h):La.addScaledVector(ah.sub(t),h))}t.add(La)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(Ra.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Ra,af)===null||Us.origin.distanceToSquared(af)>(e.far-e.near)**2))&&(of.copy(r).invert(),Us.copy(e.ray).applyMatrix4(of),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,M=A;b<M;b+=3){let w=a.getX(b),P=a.getX(b+1),L=a.getX(b+2);s=Ua(this,p,e,n,c,h,u,w,P,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let y=a.getX(m),A=a.getX(m+1),b=a.getX(m+2);s=Ua(this,o,e,n,c,h,u,y,A,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,M=A;b<M;b+=3){let w=b,P=b+1,L=b+2;s=Ua(this,p,e,n,c,h,u,w,P,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let y=m,A=m+1,b=m+2;s=Ua(this,o,e,n,c,h,u,y,A,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function $m(i,e,t,n,s,r,o,a){let l;if(e.side===tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Xi,a),l===null)return null;Da.copy(a),Da.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Da);return c<t.near||c>t.far?null:{distance:c,point:Da.clone(),object:i}}function Ua(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ca),i.getVertexPosition(l,Ia),i.getVertexPosition(c,Pa);let h=$m(i,e,t,n,Ca,Ia,Pa,cf);if(h){let u=new H;xs.getBarycoord(cf,Ca,Ia,Pa,u),s&&(h.uv=xs.getInterpolatedAttribute(s,a,l,c,u,new ce)),r&&(h.uv1=xs.getInterpolatedAttribute(r,a,l,c,u,new ce)),o&&(h.normal=xs.getInterpolatedAttribute(o,a,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new H,materialIndex:0};xs.getNormal(Ca,Ia,Pa,d.normal),h.face=d,h.barycoord=u}return h}var Ke=class i extends He{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2));function g(v,m,p,y,A,b,M,w,P,L,S){let x=b/P,_=M/L,E=b/2,T=M/2,C=w/2,D=P+1,U=L+1,R=0,I=0,N=new H;for(let O=0;O<U;O++){let z=O*_-T;for(let X=0;X<D;X++){let Y=X*x-E;N[v]=Y*y,N[m]=z*A,N[p]=C,c.push(N.x,N.y,N.z),N[v]=0,N[m]=0,N[p]=w>0?1:-1,h.push(N.x,N.y,N.z),u.push(X/P),u.push(1-O/L),R+=1}}for(let O=0;O<L;O++)for(let z=0;z<P;z++){let X=d+z+D*O,Y=d+z+D*(O+1),G=d+(z+1)+D*(O+1),q=d+(z+1)+D*O;l.push(X,Y,q),l.push(Y,G,q),I+=6}a.addGroup(f,I,S),f+=I,d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=Js(i[t]);for(let s in n)e[s]=n[s]}return e}function Km(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var hl={clone:Js,merge:hn},jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ht=class extends Yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jm,this.fragmentShader=Qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=Km(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Lo=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new H,lf=new ce,hf=new ce,Ot=class extends Lo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,lf,hf),t.subVectors(hf,lf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_o*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Er=-90,wr=1,$a=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(Er,wr,e,t);s.layers=this.layers,this.add(s);let r=new Ot(Er,wr,e,t);r.layers=this.layers,this.add(r);let o=new Ot(Er,wr,e,t);o.layers=this.layers,this.add(o);let a=new Ot(Er,wr,e,t);a.layers=this.layers,this.add(a);let l=new Ot(Er,wr,e,t);l.layers=this.layers,this.add(l);let c=new Ot(Er,wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===To)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Do=class extends vn{constructor(e=[],t=qs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ka=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Do(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new ht({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:ji});r.uniforms.tEquirect.value=t;let o=new we(s,r),a=t.minFilter;return t.minFilter===Rt&&(t.minFilter=xt),new $a(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},rt=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},e0={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Zi=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Vt=class extends vn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=An,h=An,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=class extends ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sr=new nt,uf=new nt,Fa=[],ff=new Ti,t0=new nt,go=new we,xo=new Ai,ks=class extends we{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,t0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),ff.copy(e.boundingBox).applyMatrix4(Sr),this.boundingBox.union(ff)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),xo.copy(e.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),e.ray.intersectsSphere(xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),uf.multiplyMatrices(n,Sr),go.matrixWorld=uf,go.raycast(e,Fa);for(let o=0,a=Fa.length;o<a;o++){let l=Fa[o];l.instanceId=r,l.object=this,t.push(l)}Fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vt(new Float32Array(s*this.count),s,this.count,Pc,pi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ch=new H,n0=new H,i0=new $e,Jn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ch.subVectors(n,t).cross(n0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ch),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||i0.getNormalMatrix(e),s=this.coplanarPoint(ch).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new Ai,s0=new ce(.5,.5),Na=new H,Dr=class{constructor(e=new Jn,t=new Jn,n=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ui,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],y=r[12],A=r[13],b=r[14],M=r[15];if(s[0].setComponents(c-o,f-h,p-g,M-y).normalize(),s[1].setComponents(c+o,f+h,p+g,M+y).normalize(),s[2].setComponents(c+a,f+u,p+v,M+A).normalize(),s[3].setComponents(c-a,f-u,p-v,M-A).normalize(),n)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,f-d,p-m,M-b).normalize();else if(s[4].setComponents(c-l,f-d,p-m,M-b).normalize(),t===ui)s[5].setComponents(c+l,f+d,p+m,M+b).normalize();else if(t===To)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=s0.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Na.x=s.normal.x>0?e.max.x:e.min.x,Na.y=s.normal.y>0?e.max.y:e.min.y,Na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qt=class extends vn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Uo=class extends vn{constructor(e,t,n=bs,s,r,o,a=An,l=An,c,h=Rr,u=1){if(h!==Rr&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fo=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},No=class i extends He{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=n*2+r,v=s+1,m=new H,p=new H;for(let y=0;y<=g;y++){let A=0,b=0,M=0,w=0;if(y<=n){let S=y/n,x=S*Math.PI/2;b=-h-e*Math.cos(x),M=e*Math.sin(x),w=-e*Math.cos(x),A=S*u}else if(y<=n+r){let S=(y-n)/r;b=-h+S*t,M=e,w=0,A=u+S*d}else{let S=(y-n-r)/n,x=S*Math.PI/2;b=h+e*Math.sin(x),M=e*Math.cos(x),w=e*Math.sin(x),A=u+d+S*u}let P=Math.max(0,Math.min(1,A/f)),L=0;y===0?L=.5/s:y===g&&(L=-.5/s);for(let S=0;S<=s;S++){let x=S/s,_=x*Math.PI*2,E=Math.sin(_),T=Math.cos(_);p.x=-M*T,p.y=b,p.z=M*E,a.push(p.x,p.y,p.z),m.set(-M*T,w,M*E),m.normalize(),l.push(m.x,m.y,m.z),c.push(x+L,P)}if(y>0){let S=(y-1)*v;for(let x=0;x<s;x++){let _=S+x,E=S+x+1,T=y*v+x,C=y*v+x+1;o.push(_,E,T),o.push(E,C,T)}}}this.setIndex(o),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Bo=class i extends He{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new H,h=new ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(a,3)),this.setAttribute("uv",new be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},dt=class i extends He{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=n/2,p=0;y(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(d,3)),this.setAttribute("uv",new be(f,2));function y(){let b=new H,M=new H,w=0,P=(t-e)/n;for(let L=0;L<=r;L++){let S=[],x=L/r,_=x*(t-e)+e;for(let E=0;E<=s;E++){let T=E/s,C=T*l+a,D=Math.sin(C),U=Math.cos(C);M.x=_*D,M.y=-x*n+m,M.z=_*U,u.push(M.x,M.y,M.z),b.set(D,P,U).normalize(),d.push(b.x,b.y,b.z),f.push(T,1-x),S.push(g++)}v.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let x=v[S][L],_=v[S+1][L],E=v[S+1][L+1],T=v[S][L+1];(e>0||S!==0)&&(h.push(x,_,T),w+=3),(t>0||S!==r-1)&&(h.push(_,E,T),w+=3)}c.addGroup(p,w,0),p+=w}function A(b){let M=g,w=new ce,P=new H,L=0,S=b===!0?e:t,x=b===!0?1:-1;for(let E=1;E<=s;E++)u.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;let _=g;for(let E=0;E<=s;E++){let C=E/s*l+a,D=Math.cos(C),U=Math.sin(C);P.x=S*U,P.y=m*x,P.z=S*D,u.push(P.x,P.y,P.z),d.push(0,x,0),w.x=D*.5+.5,w.y=U*.5*x+.5,f.push(w.x,w.y),g++}for(let E=0;E<s;E++){let T=M+E,C=_+E;b===!0?h.push(C,C+1,T):h.push(C+1,C,T),L+=3}c.addGroup(p,L,b===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ja=class i extends He{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(r.slice(),3)),this.setAttribute("uv",new be(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let A=new H,b=new H,M=new H;for(let w=0;w<t.length;w+=3)f(t[w+0],A),f(t[w+1],b),f(t[w+2],M),l(A,b,M,y)}function l(y,A,b,M){let w=M+1,P=[];for(let L=0;L<=w;L++){P[L]=[];let S=y.clone().lerp(b,L/w),x=A.clone().lerp(b,L/w),_=w-L;for(let E=0;E<=_;E++)E===0&&L===w?P[L][E]=S:P[L][E]=S.clone().lerp(x,E/_)}for(let L=0;L<w;L++)for(let S=0;S<2*(w-L)-1;S++){let x=Math.floor(S/2);S%2===0?(d(P[L][x+1]),d(P[L+1][x]),d(P[L][x])):(d(P[L][x+1]),d(P[L+1][x+1]),d(P[L+1][x]))}}function c(y){let A=new H;for(let b=0;b<r.length;b+=3)A.x=r[b+0],A.y=r[b+1],A.z=r[b+2],A.normalize().multiplyScalar(y),r[b+0]=A.x,r[b+1]=A.y,r[b+2]=A.z}function h(){let y=new H;for(let A=0;A<r.length;A+=3){y.x=r[A+0],y.y=r[A+1],y.z=r[A+2];let b=m(y)/2/Math.PI+.5,M=p(y)/Math.PI+.5;o.push(b,1-M)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let A=o[y+0],b=o[y+2],M=o[y+4],w=Math.max(A,b,M),P=Math.min(A,b,M);w>.9&&P<.1&&(A<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,A){let b=y*3;A.x=e[b+0],A.y=e[b+1],A.z=e[b+2]}function g(){let y=new H,A=new H,b=new H,M=new H,w=new ce,P=new ce,L=new ce;for(let S=0,x=0;S<r.length;S+=9,x+=6){y.set(r[S+0],r[S+1],r[S+2]),A.set(r[S+3],r[S+4],r[S+5]),b.set(r[S+6],r[S+7],r[S+8]),w.set(o[x+0],o[x+1]),P.set(o[x+2],o[x+3]),L.set(o[x+4],o[x+5]),M.copy(y).add(A).add(b).divideScalar(3);let _=m(M);v(w,x+0,y,_),v(P,x+2,A,_),v(L,x+4,b,_)}}function v(y,A,b,M){M<0&&y.x===1&&(o[A]=y.x-1),b.x===0&&b.z===0&&(o[A]=M/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ce:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new nt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(tt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(tt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ur=class extends Hn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fr=class extends Ur{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ba=new H,lh=new Vh,hh=new Vh,uh=new Vh,Xt=class extends Hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ba.subVectors(s[0],s[1]).add(s[0]),c=Ba);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ba.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ba),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),lh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),hh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),uh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),hh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),uh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(lh.calc(l),hh.calc(l),uh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function df(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function r0(i,e){let t=1-i;return t*t*e}function o0(i,e){return 2*(1-i)*i*e}function a0(i,e){return i*i*e}function bo(i,e,t,n){return r0(i,e)+o0(i,t)+a0(i,n)}function c0(i,e){let t=1-i;return t*t*t*e}function l0(i,e){let t=1-i;return 3*t*t*i*e}function h0(i,e){return 3*(1-i)*i*i*e}function u0(i,e){return i*i*i*e}function Eo(i,e,t,n,s){return c0(i,e)+l0(i,t)+h0(i,n)+u0(i,s)}var Oo=class extends Hn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Eo(e,s.x,r.x,o.x,a.x),Eo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class extends Hn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Eo(e,s.x,r.x,o.x,a.x),Eo(e,s.y,r.y,o.y,a.y),Eo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zo=class extends Hn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends Hn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Hn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(bo(e,s.x,r.x,o.x),bo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends Hn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(bo(e,s.x,r.x,o.x),bo(e,s.y,r.y,o.y),bo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(df(a,l.x,c.x,h.x,u.x),df(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},tc=Object.freeze({__proto__:null,ArcCurve:Fr,CatmullRomCurve3:Xt,CubicBezierCurve:Oo,CubicBezierCurve3:Qa,EllipseCurve:Ur,LineCurve:zo,LineCurve3:ec,QuadraticBezierCurve:ko,QuadraticBezierCurve3:Ho,SplineCurve:Vo}),nc=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new tc[s.type]().fromJSON(s))}return this}},fi=class extends nc{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new zo(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ko(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Oo(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Vo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ur(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Lt=class extends fi{constructor(e){super(e),this.uuid=Zs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new fi().fromJSON(s))}return this}};function f0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ld(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=x0(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Go(r,o,t,a,l,c,0),o}function ld(i,e,t,n,s){let r;if(s===R0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=pf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=pf(o/n|0,i[o],i[o+1],r);return r&&Nr(r,r.next)&&(Xo(r),r=r.next),r}function Hs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Nr(t,t.next)||Pt(t.prev,t,t.next)===0)){if(Xo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Go(i,e,t,n,s,r,o){if(!i)return;!o&&r&&b0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?p0(i,n,s,r):d0(i)){e.push(l.i,i.i,c.i),Xo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=m0(Hs(i),e),Go(i,e,t,n,s,r,2)):o===2&&g0(i,e,t,n,s,r):Go(Hs(i),e,t,n,s,r,1);break}}}function d0(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&yo(s,a,r,l,o,c,g.x,g.y)&&Pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function p0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Pt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),v=Math.max(a,l,c),m=Math.max(h,u,d),p=yh(f,g,e,t,n),y=yh(v,m,e,t,n),A=i.prevZ,b=i.nextZ;for(;A&&A.z>=p&&b&&b.z<=y;){if(A.x>=f&&A.x<=v&&A.y>=g&&A.y<=m&&A!==s&&A!==o&&yo(a,h,l,u,c,d,A.x,A.y)&&Pt(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&yo(a,h,l,u,c,d,b.x,b.y)&&Pt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=p;){if(A.x>=f&&A.x<=v&&A.y>=g&&A.y<=m&&A!==s&&A!==o&&yo(a,h,l,u,c,d,A.x,A.y)&&Pt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&yo(a,h,l,u,c,d,b.x,b.y)&&Pt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function m0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Nr(n,s)&&ud(n,t,t.next,s)&&Wo(n,s)&&Wo(s,n)&&(e.push(n.i,t.i,s.i),Xo(t),Xo(t.next),t=i=s),t=t.next}while(t!==i);return Hs(t)}function g0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&S0(o,a)){let l=fd(o,a);o=Hs(o,o.next),l=Hs(l,l.next),Go(o,e,t,n,s,r,0),Go(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function x0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=ld(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(w0(c))}s.sort(v0);for(let r=0;r<s.length;r++)t=y0(s[r],t);return t}function v0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function y0(i,e){let t=_0(i,e);if(!t)return e;let n=fd(t,i);return Hs(n,n.next),Hs(t,t.next)}function _0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Nr(i,t))return t;do{if(Nr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&hd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Wo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&M0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function M0(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function b0(i,e,t,n){let s=i;do s.z===0&&(s.z=yh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,E0(s)}function E0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function yh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function w0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function hd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function yo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&hd(i,e,t,n,s,r,o,a)}function S0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!T0(i,e)&&(Wo(i,e)&&Wo(e,i)&&A0(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||Nr(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Nr(i,e){return i.x===e.x&&i.y===e.y}function ud(i,e,t,n){let s=za(Pt(i,e,t)),r=za(Pt(i,e,n)),o=za(Pt(t,n,i)),a=za(Pt(t,n,e));return!!(s!==r&&o!==a||s===0&&Oa(i,t,e)||r===0&&Oa(i,n,e)||o===0&&Oa(t,i,n)||a===0&&Oa(t,e,n))}function Oa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function za(i){return i>0?1:i<0?-1:0}function T0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ud(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Wo(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function A0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function fd(i,e){let t=_h(i.i,i.x,i.y),n=_h(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function pf(i,e,t,n){let s=_h(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _h(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Mh=class{static triangulate(e,t,n=2){return f0(e,t,n)}},Si=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];mf(e),gf(n,e);let o=e.length;t.forEach(mf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,gf(n,t[l]);let a=Mh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function mf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var zt=class i extends He{constructor(e=new Lt([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:C0,A,b=!1,M,w,P,L;p&&(A=p.getSpacedPoints(h),b=!0,d=!1,M=p.computeFrenetFrames(h,!1),w=new H,P=new H,L=new H),d||(m=0,f=0,g=0,v=0);let S=a.extractPoints(c),x=S.shape,_=S.holes;if(!Si.isClockWise(x)){x=x.reverse();for(let le=0,re=_.length;le<re;le++){let ae=_[le];Si.isClockWise(ae)&&(_[le]=ae.reverse())}}function T(le){let ae=10000000000000001e-36,oe=le[0];for(let ve=1;ve<=le.length;ve++){let fe=ve%le.length,de=le[fe],Ve=de.x-oe.x,ze=de.y-oe.y,k=Ve*Ve+ze*ze,F=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(oe.x),Math.abs(oe.y)),$=ae*F*F;if(k<=$){le.splice(fe,1),ve--;continue}oe=de}}T(x),_.forEach(T);let C=_.length,D=x;for(let le=0;le<C;le++){let re=_[le];x=x.concat(re)}function U(le,re,ae){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(re,ae)}let R=x.length;function I(le,re,ae){let oe,ve,fe,de=le.x-re.x,Ve=le.y-re.y,ze=ae.x-le.x,k=ae.y-le.y,F=de*de+Ve*Ve,$=de*k-Ve*ze;if(Math.abs($)>Number.EPSILON){let te=Math.sqrt(F),pe=Math.sqrt(ze*ze+k*k),ie=re.x-Ve/te,Le=re.y+de/te,me=ae.x-k/pe,Ue=ae.y+ze/pe,Fe=((me-ie)*k-(Ue-Le)*ze)/(de*k-Ve*ze);oe=ie+de*Fe-le.x,ve=Le+Ve*Fe-le.y;let ge=oe*oe+ve*ve;if(ge<=2)return new ce(oe,ve);fe=Math.sqrt(ge/2)}else{let te=!1;de>Number.EPSILON?ze>Number.EPSILON&&(te=!0):de<-Number.EPSILON?ze<-Number.EPSILON&&(te=!0):Math.sign(Ve)===Math.sign(k)&&(te=!0),te?(oe=-Ve,ve=de,fe=Math.sqrt(F)):(oe=de,ve=Ve,fe=Math.sqrt(F/2))}return new ce(oe/fe,ve/fe)}let N=[];for(let le=0,re=D.length,ae=re-1,oe=le+1;le<re;le++,ae++,oe++)ae===re&&(ae=0),oe===re&&(oe=0),N[le]=I(D[le],D[ae],D[oe]);let O=[],z,X=N.concat();for(let le=0,re=C;le<re;le++){let ae=_[le];z=[];for(let oe=0,ve=ae.length,fe=ve-1,de=oe+1;oe<ve;oe++,fe++,de++)fe===ve&&(fe=0),de===ve&&(de=0),z[oe]=I(ae[oe],ae[fe],ae[de]);O.push(z),X=X.concat(z)}let Y;if(m===0)Y=Si.triangulateShape(D,_);else{let le=[],re=[];for(let ae=0;ae<m;ae++){let oe=ae/m,ve=f*Math.cos(oe*Math.PI/2),fe=g*Math.sin(oe*Math.PI/2)+v;for(let de=0,Ve=D.length;de<Ve;de++){let ze=U(D[de],N[de],fe);se(ze.x,ze.y,-ve),oe===0&&le.push(ze)}for(let de=0,Ve=C;de<Ve;de++){let ze=_[de];z=O[de];let k=[];for(let F=0,$=ze.length;F<$;F++){let te=U(ze[F],z[F],fe);se(te.x,te.y,-ve),oe===0&&k.push(te)}oe===0&&re.push(k)}}Y=Si.triangulateShape(le,re)}let G=Y.length,q=g+v;for(let le=0;le<R;le++){let re=d?U(x[le],X[le],q):x[le];b?(P.copy(M.normals[0]).multiplyScalar(re.x),w.copy(M.binormals[0]).multiplyScalar(re.y),L.copy(A[0]).add(P).add(w),se(L.x,L.y,L.z)):se(re.x,re.y,0)}for(let le=1;le<=h;le++)for(let re=0;re<R;re++){let ae=d?U(x[re],X[re],q):x[re];b?(P.copy(M.normals[le]).multiplyScalar(ae.x),w.copy(M.binormals[le]).multiplyScalar(ae.y),L.copy(A[le]).add(P).add(w),se(L.x,L.y,L.z)):se(ae.x,ae.y,u/h*le)}for(let le=m-1;le>=0;le--){let re=le/m,ae=f*Math.cos(re*Math.PI/2),oe=g*Math.sin(re*Math.PI/2)+v;for(let ve=0,fe=D.length;ve<fe;ve++){let de=U(D[ve],N[ve],oe);se(de.x,de.y,u+ae)}for(let ve=0,fe=_.length;ve<fe;ve++){let de=_[ve];z=O[ve];for(let Ve=0,ze=de.length;Ve<ze;Ve++){let k=U(de[Ve],z[Ve],oe);b?se(k.x,k.y+A[h-1].y,A[h-1].x+ae):se(k.x,k.y,u+ae)}}}W(),Z();function W(){let le=s.length/3;if(d){let re=0,ae=R*re;for(let oe=0;oe<G;oe++){let ve=Y[oe];ue(ve[2]+ae,ve[1]+ae,ve[0]+ae)}re=h+m*2,ae=R*re;for(let oe=0;oe<G;oe++){let ve=Y[oe];ue(ve[0]+ae,ve[1]+ae,ve[2]+ae)}}else{for(let re=0;re<G;re++){let ae=Y[re];ue(ae[2],ae[1],ae[0])}for(let re=0;re<G;re++){let ae=Y[re];ue(ae[0]+R*h,ae[1]+R*h,ae[2]+R*h)}}n.addGroup(le,s.length/3-le,0)}function Z(){let le=s.length/3,re=0;ne(D,re),re+=D.length;for(let ae=0,oe=_.length;ae<oe;ae++){let ve=_[ae];ne(ve,re),re+=ve.length}n.addGroup(le,s.length/3-le,1)}function ne(le,re){let ae=le.length;for(;--ae>=0;){let oe=ae,ve=ae-1;ve<0&&(ve=le.length-1);for(let fe=0,de=h+m*2;fe<de;fe++){let Ve=R*fe,ze=R*(fe+1),k=re+oe+Ve,F=re+ve+Ve,$=re+ve+ze,te=re+oe+ze;_e(k,F,$,te)}}}function se(le,re,ae){l.push(le),l.push(re),l.push(ae)}function ue(le,re,ae){ke(le),ke(re),ke(ae);let oe=s.length/3,ve=y.generateTopUV(n,s,oe-3,oe-2,oe-1);V(ve[0]),V(ve[1]),V(ve[2])}function _e(le,re,ae,oe){ke(le),ke(re),ke(oe),ke(re),ke(ae),ke(oe);let ve=s.length/3,fe=y.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);V(fe[0]),V(fe[1]),V(fe[3]),V(fe[1]),V(fe[2]),V(fe[3])}function ke(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function V(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return I0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new tc[s.type]().fromJSON(s)),new i(n,e.options)}},C0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,o),new ce(a,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ce(o,1-l),new ce(c,1-u),new ce(d,1-g),new ce(v,1-p)]:[new ce(a,1-l),new ce(h,1-u),new ce(f,1-g),new ce(m,1-p)]}};function I0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $n=class i extends He{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=tt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new H,d=new ce,f=new H,g=new H,v=new H,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=t;y++){let A=n+y*h*s,b=Math.sin(A),M=Math.cos(A);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*b,u.y=e[w].y,u.z=e[w].x*M,o.push(u.x,u.y,u.z),d.x=y/t,d.y=w/(e.length-1),a.push(d.x,d.y);let P=l[3*w+0]*b,L=l[3*w+1],S=l[3*w+0]*M;c.push(P,L,S)}}for(let y=0;y<t;y++)for(let A=0;A<e.length-1;A++){let b=A+y*e.length,M=b,w=b+e.length,P=b+e.length+1,L=b+1;r.push(M,w,L),r.push(P,L,w)}this.setIndex(r),this.setAttribute("position",new be(o,3)),this.setAttribute("uv",new be(a,2)),this.setAttribute("normal",new be(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ji=class i extends ja{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yt=class i extends He{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let A=0;A<c;A++){let b=A*u-r;g.push(b,-y,0),v.push(0,0,1),m.push(A/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let A=y+c*p,b=y+c*(p+1),M=y+1+c*(p+1),w=y+1+c*p;f.push(A,b,w),f.push(b,M,w)}this.setIndex(f),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},$i=class i extends He{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new H,g=new ce;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let y=p+m,A=y,b=y+n+1,M=y+n+2,w=y+1;a.push(A,b,w),a.push(b,M,w)}}this.setIndex(a),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ki=class i extends He{constructor(e=new Lt([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(r,3)),this.setAttribute("uv",new be(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;Si.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];Si.isClockWise(y)===!0&&(g[m]=y.reverse())}let v=Si.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=v.length;m<p;m++){let y=v[m],A=y[0]+u,b=y[1]+u,M=y[2]+u;n.push(A,b,M),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return P0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function P0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var en=class i extends He{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,d=new H,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let y=[],A=p/n,b=0;p===0&&o===0?b=.5/t:p===n&&l===Math.PI&&(b=-.5/t);for(let M=0;M<=t;M++){let w=M/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+A*a),u.y=e*Math.cos(o+A*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+A*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(w+b,1-A),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let A=h[p][y+1],b=h[p][y],M=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&f.push(A,b,w),(p!==n-1||l<Math.PI)&&f.push(b,M,w)}this.setIndex(f),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Nt=class i extends He{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new H,u=new H,d=new H;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let v=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(v,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var yn=class i extends He{constructor(e=new Ho(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new ce,h=new H,u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(d,3)),this.setAttribute("uv",new be(f,2));function v(){for(let A=0;A<t;A++)m(A);m(r===!1?t:0),y(),p()}function m(A){h=e.getPointAt(A/t,h);let b=o.normals[A],M=o.binormals[A];for(let w=0;w<=s;w++){let P=w/s*Math.PI*2,L=Math.sin(P),S=-Math.cos(P);l.x=S*b.x+L*M.x,l.y=S*b.y+L*M.y,l.z=S*b.z+L*M.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let A=1;A<=t;A++)for(let b=1;b<=s;b++){let M=(s+1)*(A-1)+(b-1),w=(s+1)*A+(b-1),P=(s+1)*A+b,L=(s+1)*(A-1)+b;g.push(M,w,L),g.push(w,P,L)}}function y(){for(let A=0;A<=t;A++)for(let b=0;b<=s;b++)c.x=A/t,c.y=b/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var We=class extends Yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var qo=class extends Yi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ic=class extends Yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sc=class extends Yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ka(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function L0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rc=class extends Vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mh:r=e,a=2*t-n;break;case gh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mh:o=e,l=2*n-t;break;case gh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,A=(-1-f)*m+(1.5+f)*v+.5*g,b=f*m-f*v;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+y*o[c+M]+A*o[l+M]+b*o[u+M];return r}},oc=class extends Vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ac=class extends Vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ka(t,this.TimeBufferType),this.values=ka(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ka(e.times,Array),values:ka(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wo:t=this.InterpolantFactoryMethodDiscrete;break;case Xa:t=this.InterpolantFactoryMethodLinear;break;case Ha:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Ha}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&L0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ha,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Xa;var _s=class extends Vn{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=wo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};cc.prototype.ValueTypeName="color";var lc=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};lc.prototype.ValueTypeName="number";var hc=class extends Vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)jt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yo=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Vn{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=wo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};uc.prototype.ValueTypeName="vector";var fc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},dd=new fc,dc=class{constructor(e){this.manager=e!==void 0?e:dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Gs=class extends Br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},fh=new nt,xf=new H,vf=new H,pc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;xf.setFromMatrixPosition(e.matrixWorld),t.position.copy(xf),vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vf),t.updateMatrixWorld(),fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var yf=new nt,vo=new H,dh=new H,bh=class extends pc{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),vo.setFromMatrixPosition(e.matrixWorld),n.position.copy(vo),dh.copy(n.position),dh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(dh),n.updateMatrixWorld(),s.makeTranslation(-vo.x,-vo.y,-vo.z),yf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yf,n.coordinateSystem,n.reversedDepth)}},Ci=class extends Br{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ws=class extends Lo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eh=class extends pc{constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Eh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Or=class extends He{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var mc=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Gh="\\[\\]\\.:\\/",D0=new RegExp("["+Gh+"]","g"),Wh="[^"+Gh+"]",U0="[^"+Gh.replace("\\.","")+"]",F0=/((?:WC+[\/:])*)/.source.replace("WC",Wh),N0=/(WCOD+)?/.source.replace("WCOD",U0),B0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),O0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),z0=new RegExp("^"+F0+N0+B0+O0+"$"),k0=["material","materials","bones","map"],wh=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(D0,"")}static parseTrackName(e){let t=z0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);k0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=wh;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f2=new Float32Array(1);function Xh(i,e,t,n){let s=H0(n);switch(t){case Dh:return i*e;case Pc:return i*e/s.components*s.byteLength;case Lc:return i*e/s.components*s.byteLength;case Fh:return i*e*2/s.components*s.byteLength;case Dc:return i*e*2/s.components*s.byteLength;case Uh:return i*e*3/s.components*s.byteLength;case Kn:return i*e*4/s.components*s.byteLength;case Uc:return i*e*4/s.components*s.byteLength;case Ko:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qo:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nc:case Oc:return Math.max(i,16)*Math.max(e,8)/4;case Fc:case Bc:return Math.max(i,8)*Math.max(e,8)/2;case zc:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case nl:case il:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rl:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*8;case al:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function H0(i){switch(i){case di:case Ch:return{byteLength:1,components:1};case zr:case Ih:case Li:return{byteLength:2,components:1};case Cc:case Ic:return{byteLength:2,components:4};case bs:case Rc:case pi:return{byteLength:4,components:1};case Ph:case Lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Z0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var J0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$0=`#ifdef USE_ALPHAHASH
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
#endif`,K0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tg=`#ifdef USE_AOMAP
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
#endif`,ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ig=`#ifdef USE_BATCHING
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
#endif`,sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cg=`#ifdef USE_IRIDESCENCE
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
#endif`,lg=`#ifdef USE_BUMPMAP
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vg=`#define PI 3.141592653589793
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
} // validated`,yg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_g=`vec3 transformedNormal = objectNormal;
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
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ng=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kg=`uniform bool receiveShadow;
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
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qg=`PhysicalMaterial material;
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
#endif`,Yg=`struct PhysicalMaterial {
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
}`,Zg=`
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s1=`#if defined( USE_POINTS_UV )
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
#endif`,r1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h1=`#ifdef USE_MORPHTARGETS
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
#endif`,u1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x1=`#ifdef USE_NORMALMAP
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
#endif`,v1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D1=`float getShadowMask() {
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
}`,U1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,N1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,O1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J1=`uniform sampler2D t2D;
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
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`#include <common>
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
}`,tx=`#if DEPTH_PACKING == 3200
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
}`,nx=`#define DISTANCE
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
}`,ix=`#define DISTANCE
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`uniform float scale;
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
}`,ax=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,hx=`#define LAMBERT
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
}`,ux=`#define LAMBERT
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
}`,fx=`#define MATCAP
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
}`,dx=`#define MATCAP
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
}`,px=`#define NORMAL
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
}`,mx=`#define NORMAL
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
}`,gx=`#define PHONG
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
}`,xx=`#define PHONG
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
}`,vx=`#define STANDARD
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
}`,yx=`#define STANDARD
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
}`,_x=`#define TOON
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
}`,Mx=`#define TOON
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
}`,bx=`uniform float size;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Tx=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:J0,alphahash_pars_fragment:$0,alphamap_fragment:K0,alphamap_pars_fragment:j0,alphatest_fragment:Q0,alphatest_pars_fragment:eg,aomap_fragment:tg,aomap_pars_fragment:ng,batching_pars_vertex:ig,batching_vertex:sg,begin_vertex:rg,beginnormal_vertex:og,bsdfs:ag,iridescence_fragment:cg,bumpmap_pars_fragment:lg,clipping_planes_fragment:hg,clipping_planes_pars_fragment:ug,clipping_planes_pars_vertex:fg,clipping_planes_vertex:dg,color_fragment:pg,color_pars_fragment:mg,color_pars_vertex:gg,color_vertex:xg,common:vg,cube_uv_reflection_fragment:yg,defaultnormal_vertex:_g,displacementmap_pars_vertex:Mg,displacementmap_vertex:bg,emissivemap_fragment:Eg,emissivemap_pars_fragment:wg,colorspace_fragment:Sg,colorspace_pars_fragment:Tg,envmap_fragment:Ag,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Cg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:Hg,envmap_vertex:Pg,fog_vertex:Lg,fog_pars_vertex:Dg,fog_fragment:Ug,fog_pars_fragment:Fg,gradientmap_pars_fragment:Ng,lightmap_pars_fragment:Bg,lights_lambert_fragment:Og,lights_lambert_pars_fragment:zg,lights_pars_begin:kg,lights_toon_fragment:Vg,lights_toon_pars_fragment:Gg,lights_phong_fragment:Wg,lights_phong_pars_fragment:Xg,lights_physical_fragment:qg,lights_physical_pars_fragment:Yg,lights_fragment_begin:Zg,lights_fragment_maps:Jg,lights_fragment_end:$g,logdepthbuf_fragment:Kg,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:Qg,logdepthbuf_vertex:e1,map_fragment:t1,map_pars_fragment:n1,map_particle_fragment:i1,map_particle_pars_fragment:s1,metalnessmap_fragment:r1,metalnessmap_pars_fragment:o1,morphinstance_vertex:a1,morphcolor_vertex:c1,morphnormal_vertex:l1,morphtarget_pars_vertex:h1,morphtarget_vertex:u1,normal_fragment_begin:f1,normal_fragment_maps:d1,normal_pars_fragment:p1,normal_pars_vertex:m1,normal_vertex:g1,normalmap_pars_fragment:x1,clearcoat_normal_fragment_begin:v1,clearcoat_normal_fragment_maps:y1,clearcoat_pars_fragment:_1,iridescence_pars_fragment:M1,opaque_fragment:b1,packing:E1,premultiplied_alpha_fragment:w1,project_vertex:S1,dithering_fragment:T1,dithering_pars_fragment:A1,roughnessmap_fragment:R1,roughnessmap_pars_fragment:C1,shadowmap_pars_fragment:I1,shadowmap_pars_vertex:P1,shadowmap_vertex:L1,shadowmask_pars_fragment:D1,skinbase_vertex:U1,skinning_pars_vertex:F1,skinning_vertex:N1,skinnormal_vertex:B1,specularmap_fragment:O1,specularmap_pars_fragment:z1,tonemapping_fragment:k1,tonemapping_pars_fragment:H1,transmission_fragment:V1,transmission_pars_fragment:G1,uv_pars_fragment:W1,uv_pars_vertex:X1,uv_vertex:q1,worldpos_vertex:Y1,background_vert:Z1,background_frag:J1,backgroundCube_vert:$1,backgroundCube_frag:K1,cube_vert:j1,cube_frag:Q1,depth_vert:ex,depth_frag:tx,distanceRGBA_vert:nx,distanceRGBA_frag:ix,equirect_vert:sx,equirect_frag:rx,linedashed_vert:ox,linedashed_frag:ax,meshbasic_vert:cx,meshbasic_frag:lx,meshlambert_vert:hx,meshlambert_frag:ux,meshmatcap_vert:fx,meshmatcap_frag:dx,meshnormal_vert:px,meshnormal_frag:mx,meshphong_vert:gx,meshphong_frag:xx,meshphysical_vert:vx,meshphysical_frag:yx,meshtoon_vert:_x,meshtoon_frag:Mx,points_vert:bx,points_frag:Ex,shadow_vert:wx,shadow_frag:Sx,sprite_vert:Tx,sprite_frag:Ax},Se={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Di={basic:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Be(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:hn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:hn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Be(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:hn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:hn([Se.points,Se.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:hn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:hn([Se.common,Se.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:hn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:hn([Se.sprite,Se.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:hn([Se.common,Se.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:hn([Se.lights,Se.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Di.physical={uniforms:hn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var ul={r:0,b:0,g:0},$s=new Cn,Rx=new nt;function Cx(i,e,t,n,s,r,o){let a=new Be(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(A){let b=A.isScene===!0?A.background:null;return b&&b.isTexture&&(b=(A.backgroundBlurriness>0?t:e).get(b)),b}function v(A){let b=!1,M=g(A);M===null?p(a,l):M&&M.isColor&&(p(M,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,b){let M=g(b);M&&(M.isCubeTexture||M.mapping===Jo)?(h===void 0&&(h=new we(new Ke(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:Js(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),$s.copy(b.backgroundRotation),$s.x*=-1,$s.y*=-1,$s.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler($s)),h.material.toneMapped=ct.getTransfer(M.colorSpace)!==ft,(u!==M||d!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new we(new yt(2,2),new ht({name:"BackgroundMaterial",uniforms:Js(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ct.getTransfer(M.colorSpace)!==ft,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function p(A,b){A.getRGB(ul,Hh(i)),n.buffers.color.setClear(ul.r,ul.g,ul.b,b,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,p(a,l)},render:v,addToRenderList:m,dispose:y}}function Ix(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(x,_,E,T,C){let D=!1,U=u(T,E,_);r!==U&&(r=U,c(r.object)),D=f(x,T,E,C),D&&g(x,T,E,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,b(x,_,E,T),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,_,E){let T=E.wireframe===!0,C=n[x.id];C===void 0&&(C={},n[x.id]=C);let D=C[_.id];D===void 0&&(D={},C[_.id]=D);let U=D[T];return U===void 0&&(U=d(l()),D[T]=U),U}function d(x){let _=[],E=[],T=[];for(let C=0;C<t;C++)_[C]=0,E[C]=0,T[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:E,attributeDivisors:T,object:x,attributes:{},index:null}}function f(x,_,E,T){let C=r.attributes,D=_.attributes,U=0,R=E.getAttributes();for(let I in R)if(R[I].location>=0){let O=C[I],z=D[I];if(z===void 0&&(I==="instanceMatrix"&&x.instanceMatrix&&(z=x.instanceMatrix),I==="instanceColor"&&x.instanceColor&&(z=x.instanceColor)),O===void 0||O.attribute!==z||z&&O.data!==z.data)return!0;U++}return r.attributesNum!==U||r.index!==T}function g(x,_,E,T){let C={},D=_.attributes,U=0,R=E.getAttributes();for(let I in R)if(R[I].location>=0){let O=D[I];O===void 0&&(I==="instanceMatrix"&&x.instanceMatrix&&(O=x.instanceMatrix),I==="instanceColor"&&x.instanceColor&&(O=x.instanceColor));let z={};z.attribute=O,O&&O.data&&(z.data=O.data),C[I]=z,U++}r.attributes=C,r.attributesNum=U,r.index=T}function v(){let x=r.newAttributes;for(let _=0,E=x.length;_<E;_++)x[_]=0}function m(x){p(x,0)}function p(x,_){let E=r.newAttributes,T=r.enabledAttributes,C=r.attributeDivisors;E[x]=1,T[x]===0&&(i.enableVertexAttribArray(x),T[x]=1),C[x]!==_&&(i.vertexAttribDivisor(x,_),C[x]=_)}function y(){let x=r.newAttributes,_=r.enabledAttributes;for(let E=0,T=_.length;E<T;E++)_[E]!==x[E]&&(i.disableVertexAttribArray(E),_[E]=0)}function A(x,_,E,T,C,D,U){U===!0?i.vertexAttribIPointer(x,_,E,C,D):i.vertexAttribPointer(x,_,E,T,C,D)}function b(x,_,E,T){v();let C=T.attributes,D=E.getAttributes(),U=_.defaultAttributeValues;for(let R in D){let I=D[R];if(I.location>=0){let N=C[R];if(N===void 0&&(R==="instanceMatrix"&&x.instanceMatrix&&(N=x.instanceMatrix),R==="instanceColor"&&x.instanceColor&&(N=x.instanceColor)),N!==void 0){let O=N.normalized,z=N.itemSize,X=e.get(N);if(X===void 0)continue;let Y=X.buffer,G=X.type,q=X.bytesPerElement,W=G===i.INT||G===i.UNSIGNED_INT||N.gpuType===Rc;if(N.isInterleavedBufferAttribute){let Z=N.data,ne=Z.stride,se=N.offset;if(Z.isInstancedInterleavedBuffer){for(let ue=0;ue<I.locationSize;ue++)p(I.location+ue,Z.meshPerAttribute);x.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ue=0;ue<I.locationSize;ue++)m(I.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ue=0;ue<I.locationSize;ue++)A(I.location+ue,z/I.locationSize,G,O,ne*q,(se+z/I.locationSize*ue)*q,W)}else{if(N.isInstancedBufferAttribute){for(let Z=0;Z<I.locationSize;Z++)p(I.location+Z,N.meshPerAttribute);x.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let Z=0;Z<I.locationSize;Z++)m(I.location+Z);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Z=0;Z<I.locationSize;Z++)A(I.location+Z,z/I.locationSize,G,O,z*q,z/I.locationSize*Z*q,W)}}else if(U!==void 0){let O=U[R];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(I.location,O);break;case 3:i.vertexAttrib3fv(I.location,O);break;case 4:i.vertexAttrib4fv(I.location,O);break;default:i.vertexAttrib1fv(I.location,O)}}}}y()}function M(){L();for(let x in n){let _=n[x];for(let E in _){let T=_[E];for(let C in T)h(T[C].object),delete T[C];delete _[E]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;let _=n[x.id];for(let E in _){let T=_[E];for(let C in T)h(T[C].object),delete T[C];delete _[E]}delete n[x.id]}function P(x){for(let _ in n){let E=n[_];if(E[x.id]===void 0)continue;let T=E[x.id];for(let C in T)h(T[C].object),delete T[C];delete E[x.id]}}function L(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Px(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Lx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Kn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let L=P===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==di&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==pi&&!L)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:b,vertexTextures:M,maxSamples:w}}function Dx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Jn,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,A=y*4,b=p.clippingState||null;l.value=b,b=h(g,d,A,f);for(let M=0;M!==A;++M)b[M]=t[M];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,b=f;A!==v;++A,b+=4)o.copy(u[A]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Ux(i){let e=new WeakMap;function t(o,a){return a===Sc?o.mapping=qs:a===Tc&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sc||a===Tc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ka(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Gr=4,pd=[.125,.215,.35,.446,.526,.582],Qs=20,qh=new Ws,md=new Be,Yh=null,Zh=0,Jh=0,$h=!1,js=(1+Math.sqrt(5))/2,Vr=1/js,gd=[new H(-js,Vr,0),new H(js,Vr,0),new H(-Vr,0,js),new H(Vr,0,js),new H(0,js,-Vr),new H(0,js,Vr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Fx=new H,Xr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Fx}=r;Yh=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),Jh=this._renderer.getActiveMipmapLevel(),$h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yh,Zh,Jh),this._renderer.xr.enabled=$h,e.scissorTest=!1,fl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yh=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),Jh=this._renderer.getActiveMipmapLevel(),$h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:Li,format:Kn,colorSpace:zs,depthBuffer:!1},s=xd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nx(r)),this._blurMaterial=Bx(r,e,t)}return s}_compileMaterial(e){let t=new we(this._lodPlanes[0],e);this._renderer.compile(t,qh)}_sceneToCubeUV(e,t,n,s,r){let l=new Ot(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(md),u.toneMapping=Qi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new vt({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new we(new Ke,v),p=!1,y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,p=!0):(v.color.copy(md),p=!0);for(let A=0;A<6;A++){let b=A%3;b===0?(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[A],r.y,r.z)):b===1?(l.up.set(0,0,c[A]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[A],r.z)):(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[A]));let M=this._cubeSize;fl(s,b*M,A>2?M:0,M,M),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===qs||e.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new we(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;fl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,qh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gd[(s-r-1)%gd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new we(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Qs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Qs;m>Qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qs}`);let p=[],y=0;for(let P=0;P<Qs;++P){let L=P/v,S=Math.exp(-L*L/2);p.push(S),P===0?y+=S:P<m&&(y+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:A}=this;d.dTheta.value=g,d.mipInt.value=A-n;let b=this._sizeLods[s],M=3*b*(s>A-Gr?s-A+Gr:0),w=4*(this._cubeSize-b);fl(t,M,w,3*b,2*b),l.setRenderTarget(t),l.render(u,qh)}};function Nx(i){let e=[],t=[],n=[],s=i,r=i-Gr+1+pd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Gr?l=pd[o-i+Gr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),A=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let w=0;w<f;w++){let P=w%3*2/3-1,L=w>2?0:-1,S=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];y.set(S,v*g*w),A.set(d,m*g*w);let x=[w,w,w,w,w,w];b.set(x,p*g*w)}let M=new He;M.setAttribute("position",new ot(y,v)),M.setAttribute("uv",new ot(A,m)),M.setAttribute("faceIndex",new ot(b,p)),e.push(M),s>Gr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xd(i,e,t){let n=new Rn(i,e,t);return n.texture.mapping=Jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Bx(i,e,t){let n=new Float32Array(Qs),s=new H(0,1,0);return new ht({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ou(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function vd(){return new ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ou(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function yd(){return new ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function ou(){return`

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
	`}function Ox(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Sc||l===Tc,h=l===qs||l===Ys;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Xr(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Xr(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function zx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function kx(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let y=f.array;v=f.version;for(let A=0,b=y.length;A<b;A+=3){let M=y[A+0],w=y[A+1],P=y[A+2];d.push(M,w,w,P,P,M)}}else if(g!==void 0){let y=g.array;v=g.version;for(let A=0,b=y.length/3-1;A<b;A+=3){let M=A+0,w=A+1,P=A+2;d.push(M,w,w,P,P,M)}}else return;let m=new(kh(d)?Po:Io)(d,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Hx(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gx(i,e,t){let n=new WeakMap,s=new at;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),v===!0&&(A=3);let b=a.attributes.position.count*A,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*M*4*u),P=new Ro(w,b,M,u);P.type=pi,P.needsUpdate=!0;let L=A*4;for(let x=0;x<u;x++){let _=m[x],E=p[x],T=y[x],C=b*M*4*x;for(let D=0;D<_.count;D++){let U=D*L;f===!0&&(s.fromBufferAttribute(_,D),w[C+U+0]=s.x,w[C+U+1]=s.y,w[C+U+2]=s.z,w[C+U+3]=0),g===!0&&(s.fromBufferAttribute(E,D),w[C+U+4]=s.x,w[C+U+5]=s.y,w[C+U+6]=s.z,w[C+U+7]=0),v===!0&&(s.fromBufferAttribute(T,D),w[C+U+8]=s.x,w[C+U+9]=s.y,w[C+U+10]=s.z,w[C+U+11]=T.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new ce(b,M)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Wx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Od=new vn,_d=new Uo(1,1),zd=new Ro,kd=new Za,Hd=new Do,Md=[],bd=[],Ed=new Float32Array(16),wd=new Float32Array(9),Sd=new Float32Array(4);function qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Md[s];if(r===void 0&&(r=new Float32Array(s),Md[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ml(i,e){let t=bd[e];t===void 0&&(t=new Int32Array(e),bd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function Jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Sd.set(n),i.uniformMatrix2fv(this.addr,!1,Sd),Yt(t,n)}}function $x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;wd.set(n),i.uniformMatrix3fv(this.addr,!1,wd),Yt(t,n)}}function Kx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),Yt(t,n)}}function jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function nv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_d.compareFunction=Nh,r=_d):r=Od,t.setTexture2D(e||r,s)}function av(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kd,s)}function cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Hd,s)}function lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zd,s)}function hv(i){switch(i){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return Zx;case 35674:return Jx;case 35675:return $x;case 35676:return Kx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return ev;case 35669:case 35673:return tv;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return lv}}function uv(i,e){i.uniform1fv(this.addr,e)}function fv(i,e){let t=qr(e,this.size,2);i.uniform2fv(this.addr,t)}function dv(i,e){let t=qr(e,this.size,3);i.uniform3fv(this.addr,t)}function pv(i,e){let t=qr(e,this.size,4);i.uniform4fv(this.addr,t)}function mv(i,e){let t=qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gv(i,e){let t=qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xv(i,e){let t=qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vv(i,e){i.uniform1iv(this.addr,e)}function yv(i,e){i.uniform2iv(this.addr,e)}function _v(i,e){i.uniform3iv(this.addr,e)}function Mv(i,e){i.uniform4iv(this.addr,e)}function bv(i,e){i.uniform1uiv(this.addr,e)}function Ev(i,e){i.uniform2uiv(this.addr,e)}function wv(i,e){i.uniform3uiv(this.addr,e)}function Sv(i,e){i.uniform4uiv(this.addr,e)}function Tv(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Od,r[o])}function Av(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||kd,r[o])}function Rv(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Hd,r[o])}function Cv(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zd,r[o])}function Iv(i){switch(i){case 5126:return uv;case 35664:return fv;case 35665:return dv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return vv;case 35667:case 35671:return yv;case 35668:case 35672:return _v;case 35669:case 35673:return Mv;case 5125:return bv;case 36294:return Ev;case 36295:return wv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}var jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hv(t.type)}},Qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Iv(t.type)}},eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function Td(i,e){i.seq.push(e),i.map[e.id]=e}function Pv(i,e,t){let n=i.name,s=n.length;for(Kh.lastIndex=0;;){let r=Kh.exec(n),o=Kh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Td(t,c===void 0?new jh(a,i,e):new Qh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new eu(a),Td(t,u)),t=u}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Pv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ad(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Lv=37297,Dv=0;function Uv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Rd=new $e;function Fv(i){ct._getMatrix(Rd,ct.workingColorSpace,i);let e=`mat3( ${Rd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case So:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Cd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Uv(i.getShaderSource(e),a)}else return r}function Nv(i,e){let t=Fv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Bv(i,e){let t;switch(e){case Gf:t="Linear";break;case Wf:t="Reinhard";break;case Xf:t="Cineon";break;case qf:t="ACESFilmic";break;case wc:t="AgX";break;case Zf:t="Neutral";break;case Yf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dl=new H;function Ov(){ct.getLuminanceCoefficients(dl);let i=dl.x.toFixed(4),e=dl.y.toFixed(4),t=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function kv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ta(i){return i!==""}function Id(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(i){return i.replace(Vv,Wv)}var Gv=new Map;function Wv(i,e){let t=Qe[e];if(t===void 0){let n=Gv.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return tu(t)}var Xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(i){return i.replace(Xv,qv)}function qv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Yv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===bf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function Zv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case Ys:e="ENVMAP_TYPE_CUBE";break;case Jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Jv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ys:e="ENVMAP_MODE_REFRACTION";break}return e}function $v(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ec:e="ENVMAP_BLENDING_MULTIPLY";break;case Hf:e="ENVMAP_BLENDING_MIX";break;case Vf:e="ENVMAP_BLENDING_ADD";break}return e}function Kv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function jv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Yv(t),c=Zv(t),h=Jv(t),u=$v(t),d=Kv(t),f=zv(t),g=kv(r),v=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ta).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ta).join(`
`),p.length>0&&(p+=`
`)):(m=[Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),p=[Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Qi?Bv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,Nv("linearToOutputTexel",t.outputColorSpace),Ov(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),o=tu(o),o=Id(o,t),o=Pd(o,t),a=tu(a),a=Id(a,t),a=Pd(a,t),o=Ld(o),a=Ld(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=y+m+o,b=y+p+a,M=Ad(s,s.VERTEX_SHADER,A),w=Ad(s,s.FRAGMENT_SHADER,b);s.attachShader(v,M),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(_){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(v)||"",T=s.getShaderInfoLog(M)||"",C=s.getShaderInfoLog(w)||"",D=E.trim(),U=T.trim(),R=C.trim(),I=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,M,w);else{let O=Cd(s,M,"vertex"),z=Cd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+D+`
`+O+`
`+z)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||R==="")&&(N=!1);N&&(_.diagnostics={runnable:I,programLog:D,vertexShader:{log:U,prefix:m},fragmentShader:{log:R,prefix:p}})}s.deleteShader(M),s.deleteShader(w),L=new Wr(s,v),S=Hv(s,v)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Lv)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=w,this}var Qv=0,nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new iu(e),t.set(e,n)),n}},iu=class{constructor(e){this.id=Qv++,this.code=e,this.usedTimes=0}};function ey(i,e,t,n,s,r,o){let a=new Co,l=new nu,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,x,_,E,T){let C=E.fog,D=T.geometry,U=S.isMeshStandardMaterial?E.environment:null,R=(S.isMeshStandardMaterial?t:e).get(S.envMap||U),I=R&&R.mapping===Jo?R.image.height:null,N=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let O=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,z=O!==void 0?O.length:0,X=0;D.morphAttributes.position!==void 0&&(X=1),D.morphAttributes.normal!==void 0&&(X=2),D.morphAttributes.color!==void 0&&(X=3);let Y,G,q,W;if(N){let ut=Di[N];Y=ut.vertexShader,G=ut.fragmentShader}else Y=S.vertexShader,G=S.fragmentShader,l.update(S),q=l.getVertexShaderID(S),W=l.getFragmentShaderID(S);let Z=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),se=T.isInstancedMesh===!0,ue=T.isBatchedMesh===!0,_e=!!S.map,ke=!!S.matcap,V=!!R,le=!!S.aoMap,re=!!S.lightMap,ae=!!S.bumpMap,oe=!!S.normalMap,ve=!!S.displacementMap,fe=!!S.emissiveMap,de=!!S.metalnessMap,Ve=!!S.roughnessMap,ze=S.anisotropy>0,k=S.clearcoat>0,F=S.dispersion>0,$=S.iridescence>0,te=S.sheen>0,pe=S.transmission>0,ie=ze&&!!S.anisotropyMap,Le=k&&!!S.clearcoatMap,me=k&&!!S.clearcoatNormalMap,Ue=k&&!!S.clearcoatRoughnessMap,Fe=$&&!!S.iridescenceMap,ge=$&&!!S.iridescenceThicknessMap,Re=te&&!!S.sheenColorMap,Ye=te&&!!S.sheenRoughnessMap,Oe=!!S.specularMap,Te=!!S.specularColorMap,je=!!S.specularIntensityMap,J=pe&&!!S.transmissionMap,Me=pe&&!!S.thicknessMap,Ee=!!S.gradientMap,Pe=!!S.alphaMap,xe=S.alphaTest>0,he=!!S.alphaHash,Ne=!!S.extensions,Je=Qi;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Je=i.toneMapping);let Et={shaderID:N,shaderType:S.type,shaderName:S.name,vertexShader:Y,fragmentShader:G,defines:S.defines,customVertexShaderID:q,customFragmentShaderID:W,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ue,batchingColor:ue&&T._colorsTexture!==null,instancing:se,instancingColor:se&&T.instanceColor!==null,instancingMorph:se&&T.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:zs,alphaToCoverage:!!S.alphaToCoverage,map:_e,matcap:ke,envMap:V,envMapMode:V&&R.mapping,envMapCubeUVHeight:I,aoMap:le,lightMap:re,bumpMap:ae,normalMap:oe,displacementMap:d&&ve,emissiveMap:fe,normalMapObjectSpace:oe&&S.normalMapType===jf,normalMapTangentSpace:oe&&S.normalMapType===ll,metalnessMap:de,roughnessMap:Ve,anisotropy:ze,anisotropyMap:ie,clearcoat:k,clearcoatMap:Le,clearcoatNormalMap:me,clearcoatRoughnessMap:Ue,dispersion:F,iridescence:$,iridescenceMap:Fe,iridescenceThicknessMap:ge,sheen:te,sheenColorMap:Re,sheenRoughnessMap:Ye,specularMap:Oe,specularColorMap:Te,specularIntensityMap:je,transmission:pe,transmissionMap:J,thicknessMap:Me,gradientMap:Ee,opaque:S.transparent===!1&&S.blending===Bs&&S.alphaToCoverage===!1,alphaMap:Pe,alphaTest:xe,alphaHash:he,combine:S.combine,mapUv:_e&&v(S.map.channel),aoMapUv:le&&v(S.aoMap.channel),lightMapUv:re&&v(S.lightMap.channel),bumpMapUv:ae&&v(S.bumpMap.channel),normalMapUv:oe&&v(S.normalMap.channel),displacementMapUv:ve&&v(S.displacementMap.channel),emissiveMapUv:fe&&v(S.emissiveMap.channel),metalnessMapUv:de&&v(S.metalnessMap.channel),roughnessMapUv:Ve&&v(S.roughnessMap.channel),anisotropyMapUv:ie&&v(S.anisotropyMap.channel),clearcoatMapUv:Le&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:me&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&v(S.sheenRoughnessMap.channel),specularMapUv:Oe&&v(S.specularMap.channel),specularColorMapUv:Te&&v(S.specularColorMap.channel),specularIntensityMapUv:je&&v(S.specularIntensityMap.channel),transmissionMapUv:J&&v(S.transmissionMap.channel),thicknessMapUv:Me&&v(S.thicknessMap.channel),alphaMapUv:Pe&&v(S.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(oe||ze),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!D.attributes.uv&&(_e||Pe),fog:!!C,useFog:S.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:T.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:X,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&_.length>0,shadowMapType:i.shadowMap.type,toneMapping:Je,decodeVideoTexture:_e&&S.map.isVideoTexture===!0&&ct.getTransfer(S.map.colorSpace)===ft,decodeVideoTextureEmissive:fe&&S.emissiveMap.isVideoTexture===!0&&ct.getTransfer(S.emissiveMap.colorSpace)===ft,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Kt,flipSided:S.side===tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ne&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&S.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function p(S){let x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(let _ in S.defines)x.push(_),x.push(S.defines[_]);return S.isRawShaderMaterial===!1&&(y(x,S),A(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function y(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function A(S,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),S.push(a.mask)}function b(S){let x=g[S.type],_;if(x){let E=Di[x];_=hl.clone(E.uniforms)}else _=S.uniforms;return _}function M(S,x){let _;for(let E=0,T=h.length;E<T;E++){let C=h[E];if(C.cacheKey===x){_=C,++_.usedTimes;break}}return _===void 0&&(_=new jv(i,x,S,r),h.push(_)),_}function w(S){if(--S.usedTimes===0){let x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:M,releaseProgram:w,releaseShaderCache:P,programs:h,dispose:L}}function ty(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ny(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ud(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Fd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||ny),n.length>1&&n.sort(d||Ud),s.length>1&&s.sort(d||Ud)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function iy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Fd,i.set(n,[o])):s>=r.length?(o=new Fd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function sy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Be};break;case"SpotLight":t={position:new H,direction:new H,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function ry(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var oy=0;function ay(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cy(i){let e=new sy,t=ry(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new nt,o=new nt;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,A=0,b=0,M=0,w=0,P=0;c.sort(ay);for(let S=0,x=c.length;S<x;S++){let _=c[S],E=_.color,T=_.intensity,C=_.distance,D=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)h+=E.r*T,u+=E.g*T,d+=E.b*T;else if(_.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(_.sh.coefficients[U],T);P++}else if(_.isDirectionalLight){let U=e.get(_);if(U.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let R=_.shadow,I=t.get(_);I.shadowIntensity=R.intensity,I.shadowBias=R.bias,I.shadowNormalBias=R.normalBias,I.shadowRadius=R.radius,I.shadowMapSize=R.mapSize,n.directionalShadow[f]=I,n.directionalShadowMap[f]=D,n.directionalShadowMatrix[f]=_.shadow.matrix,y++}n.directional[f]=U,f++}else if(_.isSpotLight){let U=e.get(_);U.position.setFromMatrixPosition(_.matrixWorld),U.color.copy(E).multiplyScalar(T),U.distance=C,U.coneCos=Math.cos(_.angle),U.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),U.decay=_.decay,n.spot[v]=U;let R=_.shadow;if(_.map&&(n.spotLightMap[M]=_.map,M++,R.updateMatrices(_),_.castShadow&&w++),n.spotLightMatrix[v]=R.matrix,_.castShadow){let I=t.get(_);I.shadowIntensity=R.intensity,I.shadowBias=R.bias,I.shadowNormalBias=R.normalBias,I.shadowRadius=R.radius,I.shadowMapSize=R.mapSize,n.spotShadow[v]=I,n.spotShadowMap[v]=D,b++}v++}else if(_.isRectAreaLight){let U=e.get(_);U.color.copy(E).multiplyScalar(T),U.halfWidth.set(_.width*.5,0,0),U.halfHeight.set(0,_.height*.5,0),n.rectArea[m]=U,m++}else if(_.isPointLight){let U=e.get(_);if(U.color.copy(_.color).multiplyScalar(_.intensity),U.distance=_.distance,U.decay=_.decay,_.castShadow){let R=_.shadow,I=t.get(_);I.shadowIntensity=R.intensity,I.shadowBias=R.bias,I.shadowNormalBias=R.normalBias,I.shadowRadius=R.radius,I.shadowMapSize=R.mapSize,I.shadowCameraNear=R.camera.near,I.shadowCameraFar=R.camera.far,n.pointShadow[g]=I,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=_.shadow.matrix,A++}n.point[g]=U,g++}else if(_.isHemisphereLight){let U=e.get(_);U.skyColor.copy(_.color).multiplyScalar(T),U.groundColor.copy(_.groundColor).multiplyScalar(T),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==y||L.numPointShadows!==A||L.numSpotShadows!==b||L.numSpotMaps!==M||L.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=b+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=P,L.directionalLength=f,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=y,L.numPointShadows=A,L.numSpotShadows=b,L.numSpotMaps=M,L.numLightProbes=P,n.version=oy++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let A=c[p];if(A.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(A.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(A.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(A.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(A.width*.5,0,0),b.halfHeight.set(0,A.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(A.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(m),d++}else if(A.isHemisphereLight){let b=n.hemi[v];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Nd(i){let e=new cy(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ly(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Nd(i),e.set(s,[a])):r>=o.length?(a=new Nd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uy=`uniform sampler2D shadow_pass;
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
}`;function fy(i,e,t){let n=new Dr,s=new ce,r=new ce,o=new at,a=new ic({depthPacking:Kf}),l=new sc,c={},h=t.maxTextureSize,u={[Xi]:tn,[tn]:Xi,[Kt]:Kt},d=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:hy,fragmentShader:uy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new He;g.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new we(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zo;let p=this.type;this.render=function(w,P,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),x=i.getActiveCubeFace(),_=i.getActiveMipmapLevel(),E=i.state;E.setBlending(ji),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let T=p!==Ii&&this.type===Ii,C=p===Ii&&this.type!==Ii;for(let D=0,U=w.length;D<U;D++){let R=w[D],I=R.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",R,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let N=I.getFrameExtents();if(s.multiply(N),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,I.mapSize.y=r.y)),I.map===null||T===!0||C===!0){let z=this.type!==Ii?{minFilter:An,magFilter:An}:{};I.map!==null&&I.map.dispose(),I.map=new Rn(s.x,s.y,z),I.map.texture.name=R.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();let O=I.getViewportCount();for(let z=0;z<O;z++){let X=I.getViewport(z);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),E.viewport(o),I.updateMatrices(R,z),n=I.getFrustum(),b(P,L,I.camera,R,this.type)}I.isPointLightShadow!==!0&&this.type===Ii&&y(I,L),I.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,x,_)};function y(w,P){let L=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Rn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(P,null,L,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(P,null,L,f,v,null)}function A(w,P,L,S){let x=null,_=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(_!==void 0)x=_;else if(x=L.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let E=x.uuid,T=P.uuid,C=c[E];C===void 0&&(C={},c[E]=C);let D=C[T];D===void 0&&(D=x.clone(),C[T]=D,P.addEventListener("dispose",M)),x=D}if(x.visible=P.visible,x.wireframe=P.wireframe,S===Ii?x.side=P.shadowSide!==null?P.shadowSide:P.side:x.side=P.shadowSide!==null?P.shadowSide:u[P.side],x.alphaMap=P.alphaMap,x.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,x.map=P.map,x.clipShadows=P.clipShadows,x.clippingPlanes=P.clippingPlanes,x.clipIntersection=P.clipIntersection,x.displacementMap=P.displacementMap,x.displacementScale=P.displacementScale,x.displacementBias=P.displacementBias,x.wireframeLinewidth=P.wireframeLinewidth,x.linewidth=P.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let E=i.properties.get(x);E.light=L}return x}function b(w,P,L,S,x){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Ii)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let T=e.update(w),C=w.material;if(Array.isArray(C)){let D=T.groups;for(let U=0,R=D.length;U<R;U++){let I=D[U],N=C[I.materialIndex];if(N&&N.visible){let O=A(w,N,S,x);w.onBeforeShadow(i,w,P,L,T,O,I),i.renderBufferDirect(L,null,T,O,w,I),w.onAfterShadow(i,w,P,L,T,O,I)}}}else if(C.visible){let D=A(w,C,S,x);w.onBeforeShadow(i,w,P,L,T,D,null),i.renderBufferDirect(L,null,T,D,w,null),w.onAfterShadow(i,w,P,L,T,D,null)}}let E=w.children;for(let T=0,C=E.length;T<C;T++)b(E[T],P,L,S,x)}function M(w){w.target.removeEventListener("dispose",M);for(let L in c){let S=c[L],x=w.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}var dy={[gc]:xc,[vc]:Mc,[yc]:bc,[Os]:_c,[xc]:gc,[Mc]:vc,[bc]:yc,[_c]:Os};function py(i,e){function t(){let J=!1,Me=new at,Ee=null,Pe=new at(0,0,0,0);return{setMask:function(xe){Ee!==xe&&!J&&(i.colorMask(xe,xe,xe,xe),Ee=xe)},setLocked:function(xe){J=xe},setClear:function(xe,he,Ne,Je,Et){Et===!0&&(xe*=Je,he*=Je,Ne*=Je),Me.set(xe,he,Ne,Je),Pe.equals(Me)===!1&&(i.clearColor(xe,he,Ne,Je),Pe.copy(Me))},reset:function(){J=!1,Ee=null,Pe.set(-1,0,0,0)}}}function n(){let J=!1,Me=!1,Ee=null,Pe=null,xe=null;return{setReversed:function(he){if(Me!==he){let Ne=e.get("EXT_clip_control");he?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),Me=he;let Je=xe;xe=null,this.setClear(Je)}},getReversed:function(){return Me},setTest:function(he){he?Z(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(he){Ee!==he&&!J&&(i.depthMask(he),Ee=he)},setFunc:function(he){if(Me&&(he=dy[he]),Pe!==he){switch(he){case gc:i.depthFunc(i.NEVER);break;case xc:i.depthFunc(i.ALWAYS);break;case vc:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case yc:i.depthFunc(i.EQUAL);break;case _c:i.depthFunc(i.GEQUAL);break;case Mc:i.depthFunc(i.GREATER);break;case bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=he}},setLocked:function(he){J=he},setClear:function(he){xe!==he&&(Me&&(he=1-he),i.clearDepth(he),xe=he)},reset:function(){J=!1,Ee=null,Pe=null,xe=null,Me=!1}}}function s(){let J=!1,Me=null,Ee=null,Pe=null,xe=null,he=null,Ne=null,Je=null,Et=null;return{setTest:function(ut){J||(ut?Z(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(ut){Me!==ut&&!J&&(i.stencilMask(ut),Me=ut)},setFunc:function(ut,Bi,wi){(Ee!==ut||Pe!==Bi||xe!==wi)&&(i.stencilFunc(ut,Bi,wi),Ee=ut,Pe=Bi,xe=wi)},setOp:function(ut,Bi,wi){(he!==ut||Ne!==Bi||Je!==wi)&&(i.stencilOp(ut,Bi,wi),he=ut,Ne=Bi,Je=wi)},setLocked:function(ut){J=ut},setClear:function(ut){Et!==ut&&(i.clearStencil(ut),Et=ut)},reset:function(){J=!1,Me=null,Ee=null,Pe=null,xe=null,he=null,Ne=null,Je=null,Et=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,A=null,b=null,M=null,w=null,P=new Be(0,0,0),L=0,S=!1,x=null,_=null,E=null,T=null,C=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,R=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(I)[1]),U=R>=1):I.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),U=R>=2);let N=null,O={},z=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),Y=new at().fromArray(z),G=new at().fromArray(X);function q(J,Me,Ee,Pe){let xe=new Uint8Array(4),he=i.createTexture();i.bindTexture(J,he),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<Ee;Ne++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(Me+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return he}let W={};W[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(Os),ae(!1),oe(Sh),Z(i.CULL_FACE),le(ji);function Z(J){h[J]!==!0&&(i.enable(J),h[J]=!0)}function ne(J){h[J]!==!1&&(i.disable(J),h[J]=!1)}function se(J,Me){return u[J]!==Me?(i.bindFramebuffer(J,Me),u[J]=Me,J===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Me),J===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function ue(J,Me){let Ee=f,Pe=!1;if(J){Ee=d.get(Me),Ee===void 0&&(Ee=[],d.set(Me,Ee));let xe=J.textures;if(Ee.length!==xe.length||Ee[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Ne=xe.length;he<Ne;he++)Ee[he]=i.COLOR_ATTACHMENT0+he;Ee.length=xe.length,Pe=!0}}else Ee[0]!==i.BACK&&(Ee[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(Ee)}function _e(J){return g!==J?(i.useProgram(J),g=J,!0):!1}let ke={[ys]:i.FUNC_ADD,[wf]:i.FUNC_SUBTRACT,[Sf]:i.FUNC_REVERSE_SUBTRACT};ke[Tf]=i.MIN,ke[Af]=i.MAX;let V={[Rf]:i.ZERO,[Cf]:i.ONE,[If]:i.SRC_COLOR,[Va]:i.SRC_ALPHA,[Nf]:i.SRC_ALPHA_SATURATE,[Uf]:i.DST_COLOR,[Lf]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[Ga]:i.ONE_MINUS_SRC_ALPHA,[Ff]:i.ONE_MINUS_DST_COLOR,[Df]:i.ONE_MINUS_DST_ALPHA,[Bf]:i.CONSTANT_COLOR,[Of]:i.ONE_MINUS_CONSTANT_COLOR,[zf]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function le(J,Me,Ee,Pe,xe,he,Ne,Je,Et,ut){if(J===ji){v===!0&&(ne(i.BLEND),v=!1);return}if(v===!1&&(Z(i.BLEND),v=!0),J!==Ef){if(J!==m||ut!==S){if((p!==ys||b!==ys)&&(i.blendEquation(i.FUNC_ADD),p=ys,b=ys),ut)switch(J){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pi:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Th:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}y=null,A=null,M=null,w=null,P.set(0,0,0),L=0,m=J,S=ut}return}xe=xe||Me,he=he||Ee,Ne=Ne||Pe,(Me!==p||xe!==b)&&(i.blendEquationSeparate(ke[Me],ke[xe]),p=Me,b=xe),(Ee!==y||Pe!==A||he!==M||Ne!==w)&&(i.blendFuncSeparate(V[Ee],V[Pe],V[he],V[Ne]),y=Ee,A=Pe,M=he,w=Ne),(Je.equals(P)===!1||Et!==L)&&(i.blendColor(Je.r,Je.g,Je.b,Et),P.copy(Je),L=Et),m=J,S=!1}function re(J,Me){J.side===Kt?ne(i.CULL_FACE):Z(i.CULL_FACE);let Ee=J.side===tn;Me&&(Ee=!Ee),ae(Ee),J.blending===Bs&&J.transparent===!1?le(ji):le(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),r.setMask(J.colorWrite);let Pe=J.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),fe(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(J){x!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),x=J)}function oe(J){J!==_f?(Z(i.CULL_FACE),J!==_&&(J===Sh?i.cullFace(i.BACK):J===Mf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),_=J}function ve(J){J!==E&&(U&&i.lineWidth(J),E=J)}function fe(J,Me,Ee){J?(Z(i.POLYGON_OFFSET_FILL),(T!==Me||C!==Ee)&&(i.polygonOffset(Me,Ee),T=Me,C=Ee)):ne(i.POLYGON_OFFSET_FILL)}function de(J){J?Z(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function Ve(J){J===void 0&&(J=i.TEXTURE0+D-1),N!==J&&(i.activeTexture(J),N=J)}function ze(J,Me,Ee){Ee===void 0&&(N===null?Ee=i.TEXTURE0+D-1:Ee=N);let Pe=O[Ee];Pe===void 0&&(Pe={type:void 0,texture:void 0},O[Ee]=Pe),(Pe.type!==J||Pe.texture!==Me)&&(N!==Ee&&(i.activeTexture(Ee),N=Ee),i.bindTexture(J,Me||W[J]),Pe.type=J,Pe.texture=Me)}function k(){let J=O[N];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function F(){try{i.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function te(){try{i.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function pe(){try{i.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function me(){try{i.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ue(){try{i.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Fe(){try{i.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ge(){try{i.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Re(J){Y.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),Y.copy(J))}function Ye(J){G.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),G.copy(J))}function Oe(J,Me){let Ee=c.get(Me);Ee===void 0&&(Ee=new WeakMap,c.set(Me,Ee));let Pe=Ee.get(J);Pe===void 0&&(Pe=i.getUniformBlockIndex(Me,J.name),Ee.set(J,Pe))}function Te(J,Me){let Pe=c.get(Me).get(J);l.get(Me)!==Pe&&(i.uniformBlockBinding(Me,Pe,J.__bindingPointIndex),l.set(Me,Pe))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},N=null,O={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,A=null,b=null,M=null,w=null,P=new Be(0,0,0),L=0,S=!1,x=null,_=null,E=null,T=null,C=null,Y.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:ne,bindFramebuffer:se,drawBuffers:ue,useProgram:_e,setBlending:le,setMaterial:re,setFlipSided:ae,setCullFace:oe,setLineWidth:ve,setPolygonOffset:fe,setScissorTest:de,activeTexture:Ve,bindTexture:ze,unbindTexture:k,compressedTexImage2D:F,compressedTexImage3D:$,texImage2D:Fe,texImage3D:ge,updateUBOMapping:Oe,uniformBlockBinding:Te,texStorage2D:me,texStorage3D:Ue,texSubImage2D:te,texSubImage3D:pe,compressedTexSubImage2D:ie,compressedTexSubImage3D:Le,scissor:Re,viewport:Ye,reset:je}}function my(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,F){return f?new OffscreenCanvas(k,F):Ao("canvas")}function v(k,F,$){let te=1,pe=ze(k);if((pe.width>$||pe.height>$)&&(te=$/Math.max(pe.width,pe.height)),te<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let ie=Math.floor(te*pe.width),Le=Math.floor(te*pe.height);u===void 0&&(u=g(ie,Le));let me=F?g(ie,Le):u;return me.width=ie,me.height=Le,me.getContext("2d").drawImage(k,0,0,ie,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ie+"x"+Le+")."),me}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),k;return k}function m(k){return k.generateMipmaps}function p(k){i.generateMipmap(k)}function y(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(k,F,$,te,pe=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let ie=F;if(F===i.RED&&($===i.FLOAT&&(ie=i.R32F),$===i.HALF_FLOAT&&(ie=i.R16F),$===i.UNSIGNED_BYTE&&(ie=i.R8)),F===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.R8UI),$===i.UNSIGNED_SHORT&&(ie=i.R16UI),$===i.UNSIGNED_INT&&(ie=i.R32UI),$===i.BYTE&&(ie=i.R8I),$===i.SHORT&&(ie=i.R16I),$===i.INT&&(ie=i.R32I)),F===i.RG&&($===i.FLOAT&&(ie=i.RG32F),$===i.HALF_FLOAT&&(ie=i.RG16F),$===i.UNSIGNED_BYTE&&(ie=i.RG8)),F===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RG8UI),$===i.UNSIGNED_SHORT&&(ie=i.RG16UI),$===i.UNSIGNED_INT&&(ie=i.RG32UI),$===i.BYTE&&(ie=i.RG8I),$===i.SHORT&&(ie=i.RG16I),$===i.INT&&(ie=i.RG32I)),F===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),$===i.UNSIGNED_INT&&(ie=i.RGB32UI),$===i.BYTE&&(ie=i.RGB8I),$===i.SHORT&&(ie=i.RGB16I),$===i.INT&&(ie=i.RGB32I)),F===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),$===i.UNSIGNED_INT&&(ie=i.RGBA32UI),$===i.BYTE&&(ie=i.RGBA8I),$===i.SHORT&&(ie=i.RGBA16I),$===i.INT&&(ie=i.RGBA32I)),F===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),F===i.RGBA){let Le=pe?So:ct.getTransfer(te);$===i.FLOAT&&(ie=i.RGBA32F),$===i.HALF_FLOAT&&(ie=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ie=Le===ft?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function b(k,F){let $;return k?F===null||F===bs||F===kr?$=i.DEPTH24_STENCIL8:F===pi?$=i.DEPTH32F_STENCIL8:F===zr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):F===null||F===bs||F===kr?$=i.DEPTH_COMPONENT24:F===pi?$=i.DEPTH_COMPONENT32F:F===zr&&($=i.DEPTH_COMPONENT16),$}function M(k,F){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==An&&k.minFilter!==xt?Math.log2(Math.max(F.width,F.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?F.mipmaps.length:1}function w(k){let F=k.target;F.removeEventListener("dispose",w),L(F),F.isVideoTexture&&h.delete(F)}function P(k){let F=k.target;F.removeEventListener("dispose",P),x(F)}function L(k){let F=n.get(k);if(F.__webglInit===void 0)return;let $=k.source,te=d.get($);if(te){let pe=te[F.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&S(k),Object.keys(te).length===0&&d.delete($)}n.remove(k)}function S(k){let F=n.get(k);i.deleteTexture(F.__webglTexture);let $=k.source,te=d.get($);delete te[F.__cacheKey],o.memory.textures--}function x(k){let F=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(F.__webglFramebuffer[te]))for(let pe=0;pe<F.__webglFramebuffer[te].length;pe++)i.deleteFramebuffer(F.__webglFramebuffer[te][pe]);else i.deleteFramebuffer(F.__webglFramebuffer[te]);F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer[te])}else{if(Array.isArray(F.__webglFramebuffer))for(let te=0;te<F.__webglFramebuffer.length;te++)i.deleteFramebuffer(F.__webglFramebuffer[te]);else i.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&i.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let te=0;te<F.__webglColorRenderbuffer.length;te++)F.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(F.__webglColorRenderbuffer[te]);F.__webglDepthRenderbuffer&&i.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let $=k.textures;for(let te=0,pe=$.length;te<pe;te++){let ie=n.get($[te]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove($[te])}n.remove(k)}let _=0;function E(){_=0}function T(){let k=_;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),_+=1,k}function C(k){let F=[];return F.push(k.wrapS),F.push(k.wrapT),F.push(k.wrapR||0),F.push(k.magFilter),F.push(k.minFilter),F.push(k.anisotropy),F.push(k.internalFormat),F.push(k.format),F.push(k.type),F.push(k.generateMipmaps),F.push(k.premultiplyAlpha),F.push(k.flipY),F.push(k.unpackAlignment),F.push(k.colorSpace),F.join()}function D(k,F){let $=n.get(k);if(k.isVideoTexture&&de(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&$.__version!==k.version){let te=k.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W($,k,F);return}}else k.isExternalTexture&&($.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+F)}function U(k,F){let $=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&$.__version!==k.version){W($,k,F);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+F)}function R(k,F){let $=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&$.__version!==k.version){W($,k,F);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+F)}function I(k,F){let $=n.get(k);if(k.version>0&&$.__version!==k.version){Z($,k,F);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+F)}let N={[At]:i.REPEAT,[vs]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},O={[An]:i.NEAREST,[Jf]:i.NEAREST_MIPMAP_NEAREST,[$o]:i.NEAREST_MIPMAP_LINEAR,[xt]:i.LINEAR,[Ac]:i.LINEAR_MIPMAP_NEAREST,[Rt]:i.LINEAR_MIPMAP_LINEAR},z={[Qf]:i.NEVER,[rd]:i.ALWAYS,[ed]:i.LESS,[Nh]:i.LEQUAL,[td]:i.EQUAL,[sd]:i.GEQUAL,[nd]:i.GREATER,[id]:i.NOTEQUAL};function X(k,F){if(F.type===pi&&e.has("OES_texture_float_linear")===!1&&(F.magFilter===xt||F.magFilter===Ac||F.magFilter===$o||F.magFilter===Rt||F.minFilter===xt||F.minFilter===Ac||F.minFilter===$o||F.minFilter===Rt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,N[F.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,N[F.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,N[F.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,O[F.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,O[F.minFilter]),F.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,z[F.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===An||F.minFilter!==$o&&F.minFilter!==Rt||F.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||n.get(F).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,s.getMaxAnisotropy())),n.get(F).__currentAnisotropy=F.anisotropy}}}function Y(k,F){let $=!1;k.__webglInit===void 0&&(k.__webglInit=!0,F.addEventListener("dispose",w));let te=F.source,pe=d.get(te);pe===void 0&&(pe={},d.set(te,pe));let ie=C(F);if(ie!==k.__cacheKey){pe[ie]===void 0&&(pe[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),pe[ie].usedTimes++;let Le=pe[k.__cacheKey];Le!==void 0&&(pe[k.__cacheKey].usedTimes--,Le.usedTimes===0&&S(F)),k.__cacheKey=ie,k.__webglTexture=pe[ie].texture}return $}function G(k,F,$){return Math.floor(Math.floor(k/$)/F)}function q(k,F,$,te){let ie=k.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,F.width,F.height,$,te,F.data);else{ie.sort((ge,Re)=>ge.start-Re.start);let Le=0;for(let ge=1;ge<ie.length;ge++){let Re=ie[Le],Ye=ie[ge],Oe=Re.start+Re.count,Te=G(Ye.start,F.width,4),je=G(Re.start,F.width,4);Ye.start<=Oe+1&&Te===je&&G(Ye.start+Ye.count-1,F.width,4)===Te?Re.count=Math.max(Re.count,Ye.start+Ye.count-Re.start):(++Le,ie[Le]=Ye)}ie.length=Le+1;let me=i.getParameter(i.UNPACK_ROW_LENGTH),Ue=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,F.width);for(let ge=0,Re=ie.length;ge<Re;ge++){let Ye=ie[ge],Oe=Math.floor(Ye.start/4),Te=Math.ceil(Ye.count/4),je=Oe%F.width,J=Math.floor(Oe/F.width),Me=Te,Ee=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,je),i.pixelStorei(i.UNPACK_SKIP_ROWS,J),t.texSubImage2D(i.TEXTURE_2D,0,je,J,Me,Ee,$,te,F.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function W(k,F,$){let te=i.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),F.isData3DTexture&&(te=i.TEXTURE_3D);let pe=Y(k,F),ie=F.source;t.bindTexture(te,k.__webglTexture,i.TEXTURE0+$);let Le=n.get(ie);if(ie.version!==Le.__version||pe===!0){t.activeTexture(i.TEXTURE0+$);let me=ct.getPrimaries(ct.workingColorSpace),Ue=F.colorSpace===es?null:ct.getPrimaries(F.colorSpace),Fe=F.colorSpace===es||me===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let ge=v(F.image,!1,s.maxTextureSize);ge=Ve(F,ge);let Re=r.convert(F.format,F.colorSpace),Ye=r.convert(F.type),Oe=A(F.internalFormat,Re,Ye,F.colorSpace,F.isVideoTexture);X(te,F);let Te,je=F.mipmaps,J=F.isVideoTexture!==!0,Me=Le.__version===void 0||pe===!0,Ee=ie.dataReady,Pe=M(F,ge);if(F.isDepthTexture)Oe=b(F.format===Hr,F.type),Me&&(J?t.texStorage2D(i.TEXTURE_2D,1,Oe,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,Oe,ge.width,ge.height,0,Re,Ye,null));else if(F.isDataTexture)if(je.length>0){J&&Me&&t.texStorage2D(i.TEXTURE_2D,Pe,Oe,je[0].width,je[0].height);for(let xe=0,he=je.length;xe<he;xe++)Te=je[xe],J?Ee&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Te.width,Te.height,Re,Ye,Te.data):t.texImage2D(i.TEXTURE_2D,xe,Oe,Te.width,Te.height,0,Re,Ye,Te.data);F.generateMipmaps=!1}else J?(Me&&t.texStorage2D(i.TEXTURE_2D,Pe,Oe,ge.width,ge.height),Ee&&q(F,ge,Re,Ye)):t.texImage2D(i.TEXTURE_2D,0,Oe,ge.width,ge.height,0,Re,Ye,ge.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){J&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Oe,je[0].width,je[0].height,ge.depth);for(let xe=0,he=je.length;xe<he;xe++)if(Te=je[xe],F.format!==Kn)if(Re!==null)if(J){if(Ee)if(F.layerUpdates.size>0){let Ne=Xh(Te.width,Te.height,F.format,F.type);for(let Je of F.layerUpdates){let Et=Te.data.subarray(Je*Ne/Te.data.BYTES_PER_ELEMENT,(Je+1)*Ne/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Je,Te.width,Te.height,1,Re,Et)}F.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Te.width,Te.height,ge.depth,Re,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,Oe,Te.width,Te.height,ge.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Te.width,Te.height,ge.depth,Re,Ye,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,Oe,Te.width,Te.height,ge.depth,0,Re,Ye,Te.data)}else{J&&Me&&t.texStorage2D(i.TEXTURE_2D,Pe,Oe,je[0].width,je[0].height);for(let xe=0,he=je.length;xe<he;xe++)Te=je[xe],F.format!==Kn?Re!==null?J?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,Te.width,Te.height,Re,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,Oe,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?Ee&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Te.width,Te.height,Re,Ye,Te.data):t.texImage2D(i.TEXTURE_2D,xe,Oe,Te.width,Te.height,0,Re,Ye,Te.data)}else if(F.isDataArrayTexture)if(J){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Oe,ge.width,ge.height,ge.depth),Ee)if(F.layerUpdates.size>0){let xe=Xh(ge.width,ge.height,F.format,F.type);for(let he of F.layerUpdates){let Ne=ge.data.subarray(he*xe/ge.data.BYTES_PER_ELEMENT,(he+1)*xe/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,ge.width,ge.height,1,Re,Ye,Ne)}F.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Re,Ye,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,ge.width,ge.height,ge.depth,0,Re,Ye,ge.data);else if(F.isData3DTexture)J?(Me&&t.texStorage3D(i.TEXTURE_3D,Pe,Oe,ge.width,ge.height,ge.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Re,Ye,ge.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,ge.width,ge.height,ge.depth,0,Re,Ye,ge.data);else if(F.isFramebufferTexture){if(Me)if(J)t.texStorage2D(i.TEXTURE_2D,Pe,Oe,ge.width,ge.height);else{let xe=ge.width,he=ge.height;for(let Ne=0;Ne<Pe;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,Oe,xe,he,0,Re,Ye,null),xe>>=1,he>>=1}}else if(je.length>0){if(J&&Me){let xe=ze(je[0]);t.texStorage2D(i.TEXTURE_2D,Pe,Oe,xe.width,xe.height)}for(let xe=0,he=je.length;xe<he;xe++)Te=je[xe],J?Ee&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Re,Ye,Te):t.texImage2D(i.TEXTURE_2D,xe,Oe,Re,Ye,Te);F.generateMipmaps=!1}else if(J){if(Me){let xe=ze(ge);t.texStorage2D(i.TEXTURE_2D,Pe,Oe,xe.width,xe.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ye,ge)}else t.texImage2D(i.TEXTURE_2D,0,Oe,Re,Ye,ge);m(F)&&p(te),Le.__version=ie.version,F.onUpdate&&F.onUpdate(F)}k.__version=F.version}function Z(k,F,$){if(F.image.length!==6)return;let te=Y(k,F),pe=F.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+$);let ie=n.get(pe);if(pe.version!==ie.__version||te===!0){t.activeTexture(i.TEXTURE0+$);let Le=ct.getPrimaries(ct.workingColorSpace),me=F.colorSpace===es?null:ct.getPrimaries(F.colorSpace),Ue=F.colorSpace===es||Le===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let Fe=F.isCompressedTexture||F.image[0].isCompressedTexture,ge=F.image[0]&&F.image[0].isDataTexture,Re=[];for(let he=0;he<6;he++)!Fe&&!ge?Re[he]=v(F.image[he],!0,s.maxCubemapSize):Re[he]=ge?F.image[he].image:F.image[he],Re[he]=Ve(F,Re[he]);let Ye=Re[0],Oe=r.convert(F.format,F.colorSpace),Te=r.convert(F.type),je=A(F.internalFormat,Oe,Te,F.colorSpace),J=F.isVideoTexture!==!0,Me=ie.__version===void 0||te===!0,Ee=pe.dataReady,Pe=M(F,Ye);X(i.TEXTURE_CUBE_MAP,F);let xe;if(Fe){J&&Me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,je,Ye.width,Ye.height);for(let he=0;he<6;he++){xe=Re[he].mipmaps;for(let Ne=0;Ne<xe.length;Ne++){let Je=xe[Ne];F.format!==Kn?Oe!==null?J?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ne,0,0,Je.width,Je.height,Oe,Je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ne,je,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ne,0,0,Je.width,Je.height,Oe,Te,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ne,je,Je.width,Je.height,0,Oe,Te,Je.data)}}}else{if(xe=F.mipmaps,J&&Me){xe.length>0&&Pe++;let he=ze(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,je,he.width,he.height)}for(let he=0;he<6;he++)if(ge){J?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Re[he].width,Re[he].height,Oe,Te,Re[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,je,Re[he].width,Re[he].height,0,Oe,Te,Re[he].data);for(let Ne=0;Ne<xe.length;Ne++){let Et=xe[Ne].image[he].image;J?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ne+1,0,0,Et.width,Et.height,Oe,Te,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ne+1,je,Et.width,Et.height,0,Oe,Te,Et.data)}}else{J?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Oe,Te,Re[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,je,Oe,Te,Re[he]);for(let Ne=0;Ne<xe.length;Ne++){let Je=xe[Ne];J?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ne+1,0,0,Oe,Te,Je.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ne+1,je,Oe,Te,Je.image[he])}}}m(F)&&p(i.TEXTURE_CUBE_MAP),ie.__version=pe.version,F.onUpdate&&F.onUpdate(F)}k.__version=F.version}function ne(k,F,$,te,pe,ie){let Le=r.convert($.format,$.colorSpace),me=r.convert($.type),Ue=A($.internalFormat,Le,me,$.colorSpace),Fe=n.get(F),ge=n.get($);if(ge.__renderTarget=F,!Fe.__hasExternalTextures){let Re=Math.max(1,F.width>>ie),Ye=Math.max(1,F.height>>ie);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,ie,Ue,Re,Ye,F.depth,0,Le,me,null):t.texImage2D(pe,ie,Ue,Re,Ye,0,Le,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),fe(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,pe,ge.__webglTexture,0,ve(F)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,pe,ge.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(k,F,$){if(i.bindRenderbuffer(i.RENDERBUFFER,k),F.depthBuffer){let te=F.depthTexture,pe=te&&te.isDepthTexture?te.type:null,ie=b(F.stencilBuffer,pe),Le=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=ve(F);fe(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,ie,F.width,F.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ie,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,ie,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,k)}else{let te=F.textures;for(let pe=0;pe<te.length;pe++){let ie=te[pe],Le=r.convert(ie.format,ie.colorSpace),me=r.convert(ie.type),Ue=A(ie.internalFormat,Le,me,ie.colorSpace),Fe=ve(F);$&&fe(F)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Ue,F.width,F.height):fe(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Ue,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,F.width,F.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(k,F){if(F&&F.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(F.depthTexture);te.__renderTarget=F,(!te.__webglTexture||F.depthTexture.image.width!==F.width||F.depthTexture.image.height!==F.height)&&(F.depthTexture.image.width=F.width,F.depthTexture.image.height=F.height,F.depthTexture.needsUpdate=!0),D(F.depthTexture,0);let pe=te.__webglTexture,ie=ve(F);if(F.depthTexture.format===Rr)fe(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(F.depthTexture.format===Hr)fe(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function _e(k){let F=n.get(k),$=k.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==k.depthTexture){let te=k.depthTexture;if(F.__depthDisposeCallback&&F.__depthDisposeCallback(),te){let pe=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,te.removeEventListener("dispose",pe)};te.addEventListener("dispose",pe),F.__depthDisposeCallback=pe}F.__boundDepthTexture=te}if(k.depthTexture&&!F.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let te=k.texture.mipmaps;te&&te.length>0?ue(F.__webglFramebuffer[0],k):ue(F.__webglFramebuffer,k)}else if($){F.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[te]),F.__webglDepthbuffer[te]===void 0)F.__webglDepthbuffer[te]=i.createRenderbuffer(),se(F.__webglDepthbuffer[te],k,!1);else{let pe=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=F.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ie)}}else{let te=k.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=i.createRenderbuffer(),se(F.__webglDepthbuffer,k,!1);else{let pe=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=F.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ie)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(k,F,$){let te=n.get(k);F!==void 0&&ne(te.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&_e(k)}function V(k){let F=k.texture,$=n.get(k),te=n.get(F);k.addEventListener("dispose",P);let pe=k.textures,ie=k.isWebGLCubeRenderTarget===!0,Le=pe.length>1;if(Le||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=F.version,o.memory.textures++),ie){$.__webglFramebuffer=[];for(let me=0;me<6;me++)if(F.mipmaps&&F.mipmaps.length>0){$.__webglFramebuffer[me]=[];for(let Ue=0;Ue<F.mipmaps.length;Ue++)$.__webglFramebuffer[me][Ue]=i.createFramebuffer()}else $.__webglFramebuffer[me]=i.createFramebuffer()}else{if(F.mipmaps&&F.mipmaps.length>0){$.__webglFramebuffer=[];for(let me=0;me<F.mipmaps.length;me++)$.__webglFramebuffer[me]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Le)for(let me=0,Ue=pe.length;me<Ue;me++){let Fe=n.get(pe[me]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&fe(k)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let me=0;me<pe.length;me++){let Ue=pe[me];$.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[me]);let Fe=r.convert(Ue.format,Ue.colorSpace),ge=r.convert(Ue.type),Re=A(Ue.internalFormat,Fe,ge,Ue.colorSpace,k.isXRRenderTarget===!0),Ye=ve(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Re,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,$.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),se($.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),X(i.TEXTURE_CUBE_MAP,F);for(let me=0;me<6;me++)if(F.mipmaps&&F.mipmaps.length>0)for(let Ue=0;Ue<F.mipmaps.length;Ue++)ne($.__webglFramebuffer[me][Ue],k,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ue);else ne($.__webglFramebuffer[me],k,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(F)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let me=0,Ue=pe.length;me<Ue;me++){let Fe=pe[me],ge=n.get(Fe),Re=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Re=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,ge.__webglTexture),X(Re,Fe),ne($.__webglFramebuffer,k,Fe,i.COLOR_ATTACHMENT0+me,Re,0),m(Fe)&&p(Re)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(me=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,te.__webglTexture),X(me,F),F.mipmaps&&F.mipmaps.length>0)for(let Ue=0;Ue<F.mipmaps.length;Ue++)ne($.__webglFramebuffer[Ue],k,F,i.COLOR_ATTACHMENT0,me,Ue);else ne($.__webglFramebuffer,k,F,i.COLOR_ATTACHMENT0,me,0);m(F)&&p(me),t.unbindTexture()}k.depthBuffer&&_e(k)}function le(k){let F=k.textures;for(let $=0,te=F.length;$<te;$++){let pe=F[$];if(m(pe)){let ie=y(k),Le=n.get(pe).__webglTexture;t.bindTexture(ie,Le),p(ie),t.unbindTexture()}}}let re=[],ae=[];function oe(k){if(k.samples>0){if(fe(k)===!1){let F=k.textures,$=k.width,te=k.height,pe=i.COLOR_BUFFER_BIT,ie=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(k),me=F.length>1;if(me)for(let Fe=0;Fe<F.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Ue=k.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Fe=0;Fe<F.length;Fe++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Fe]);let ge=n.get(F[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,$,te,0,0,$,te,pe,i.NEAREST),l===!0&&(re.length=0,ae.length=0,re.push(i.COLOR_ATTACHMENT0+Fe),k.depthBuffer&&k.resolveDepthBuffer===!1&&(re.push(ie),ae.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Fe=0;Fe<F.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Fe]);let ge=n.get(F[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let F=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[F])}}}function ve(k){return Math.min(s.maxSamples,k.samples)}function fe(k){let F=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function de(k){let F=o.render.frame;h.get(k)!==F&&(h.set(k,F),k.update())}function Ve(k,F){let $=k.colorSpace,te=k.format,pe=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||$!==zs&&$!==es&&(ct.getTransfer($)===ft?(te!==Kn||pe!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),F}function ze(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=E,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=R,this.setTextureCube=I,this.rebindTextures=ke,this.setupRenderTarget=V,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=fe}function gy(i,e){function t(n,s=es){let r,o=ct.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===Cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ch)return i.BYTE;if(n===Ih)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===Rc)return i.INT;if(n===bs)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===Li)return i.HALF_FLOAT;if(n===Dh)return i.ALPHA;if(n===Uh)return i.RGB;if(n===Kn)return i.RGBA;if(n===Rr)return i.DEPTH_COMPONENT;if(n===Hr)return i.DEPTH_STENCIL;if(n===Pc)return i.RED;if(n===Lc)return i.RED_INTEGER;if(n===Fh)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Uc)return i.RGBA_INTEGER;if(n===Ko||n===jo||n===Qo||n===ea)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fc||n===Nc||n===Bc||n===Oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===kc||n===Hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===kc)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Jc||n===$c||n===Kc||n===jc||n===Qc||n===el||n===tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===el)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nl||n===il||n===sl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nl)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rl||n===ol||n===al||n===cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vy=`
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

}`,su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ht({vertexShader:xy,fragmentShader:vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new we(new yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ru=class extends qi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new su,p={},y=t.getContextAttributes(),A=null,b=null,M=[],w=[],P=new ce,L=null,S=new Ot;S.viewport=new at;let x=new Ot;x.viewport=new at;let _=[S,x],E=new mc,T=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Z=M[W];return Z===void 0&&(Z=new Lr,M[W]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(W){let Z=M[W];return Z===void 0&&(Z=new Lr,M[W]=Z),Z.getGripSpace()},this.getHand=function(W){let Z=M[W];return Z===void 0&&(Z=new Lr,M[W]=Z),Z.getHandSpace()};function D(W){let Z=w.indexOf(W.inputSource);if(Z===-1)return;let ne=M[Z];ne!==void 0&&(ne.update(W.inputSource,W.frame,c||o),ne.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",R);for(let W=0;W<M.length;W++){let Z=w[W];Z!==null&&(w[W]=null,M[W].disconnect(Z))}T=null,C=null,m.reset();for(let W in p)delete p[W];e.setRenderTarget(A),f=null,d=null,u=null,s=null,b=null,q.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",R),y.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,se=null,ue=null;y.depth&&(ue=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?Hr:Rr,se=y.stencil?kr:bs);let _e={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(_e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Rn(d.textureWidth,d.textureHeight,{format:Kn,type:di,depthTexture:new Uo(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Rn(f.framebufferWidth,f.framebufferHeight,{format:Kn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function R(W){for(let Z=0;Z<W.removed.length;Z++){let ne=W.removed[Z],se=w.indexOf(ne);se>=0&&(w[se]=null,M[se].disconnect(ne))}for(let Z=0;Z<W.added.length;Z++){let ne=W.added[Z],se=w.indexOf(ne);if(se===-1){for(let _e=0;_e<M.length;_e++)if(_e>=w.length){w.push(ne),se=_e;break}else if(w[_e]===null){w[_e]=ne,se=_e;break}if(se===-1)break}let ue=M[se];ue&&ue.connect(ne)}}let I=new H,N=new H;function O(W,Z,ne){I.setFromMatrixPosition(Z.matrixWorld),N.setFromMatrixPosition(ne.matrixWorld);let se=I.distanceTo(N),ue=Z.projectionMatrix.elements,_e=ne.projectionMatrix.elements,ke=ue[14]/(ue[10]-1),V=ue[14]/(ue[10]+1),le=(ue[9]+1)/ue[5],re=(ue[9]-1)/ue[5],ae=(ue[8]-1)/ue[0],oe=(_e[8]+1)/_e[0],ve=ke*ae,fe=ke*oe,de=se/(-ae+oe),Ve=de*-ae;if(Z.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ve),W.translateZ(de),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ue[10]===-1)W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let ze=ke+de,k=V+de,F=ve-Ve,$=fe+(se-Ve),te=le*V/k*ze,pe=re*V/k*ze;W.projectionMatrix.makePerspective(F,$,te,pe,ze,k),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function z(W,Z){Z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Z=W.near,ne=W.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),E.near=x.near=S.near=Z,E.far=x.far=S.far=ne,(T!==E.near||C!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),T=E.near,C=E.far),E.layers.mask=W.layers.mask|6,S.layers.mask=E.layers.mask&3,x.layers.mask=E.layers.mask&5;let se=W.parent,ue=E.cameras;z(E,se);for(let _e=0;_e<ue.length;_e++)z(ue[_e],se);ue.length===2?O(E,S,x):E.projectionMatrix.copy(S.projectionMatrix),X(W,E,se)};function X(W,Z,ne){ne===null?W.matrix.copy(Z.matrixWorld):(W.matrix.copy(ne.matrixWorld),W.matrix.invert(),W.matrix.multiply(Z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Cr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(W){return p[W]};let Y=null;function G(W,Z){if(h=Z.getViewerPose(c||o),g=Z,h!==null){let ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let se=!1;ne.length!==E.cameras.length&&(E.cameras.length=0,se=!0);for(let V=0;V<ne.length;V++){let le=ne[V],re=null;if(f!==null)re=f.getViewport(le);else{let oe=u.getViewSubImage(d,le);re=oe.viewport,V===0&&(e.setRenderTargetTextures(b,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(b))}let ae=_[V];ae===void 0&&(ae=new Ot,ae.layers.enable(V),ae.viewport=new at,_[V]=ae),ae.matrix.fromArray(le.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(le.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(re.x,re.y,re.width,re.height),V===0&&(E.matrix.copy(ae.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),se===!0&&E.cameras.push(ae)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let V=u.getDepthInformation(ne[0]);V&&V.isValid&&V.texture&&m.init(V,s.renderState)}if(ue&&ue.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let V=0;V<ne.length;V++){let le=ne[V].camera;if(le){let re=p[le];re||(re=new Fo,p[le]=re);let ae=u.getCameraImage(le);re.sourceTexture=ae}}}}for(let ne=0;ne<M.length;ne++){let se=w[ne],ue=M[ne];se!==null&&ue!==void 0&&ue.update(se,Z,c||o)}Y&&Y(W,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let q=new Bd;q.setAnimationLoop(G),this.setAnimationLoop=function(W){Y=W},this.dispose=function(){}}},Ks=new Cn,yy=new nt;function _y(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,A,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),A=y.envMap,b=y.envMapRotation;A&&(m.envMap.value=A,Ks.copy(b),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),m.envMapRotation.value.setFromMatrix4(yy.makeRotationFromEuler(Ks)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function My(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,A){let b=A.program;n.uniformBlockBinding(y,b)}function c(y,A){let b=s[y.id];b===void 0&&(g(y),b=h(y),s[y.id]=b,y.addEventListener("dispose",m));let M=A.program;n.updateUBOMapping(y,M);let w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){let A=u();y.__bindingPointIndex=A;let b=i.createBuffer(),M=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,b),b}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let A=s[y.id],b=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,P=b.length;w<P;w++){let L=Array.isArray(b[w])?b[w]:[b[w]];for(let S=0,x=L.length;S<x;S++){let _=L[S];if(f(_,w,S,M)===!0){let E=_.__offset,T=Array.isArray(_.value)?_.value:[_.value],C=0;for(let D=0;D<T.length;D++){let U=T[D],R=v(U);typeof U=="number"||typeof U=="boolean"?(_.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,E+C,_.__data)):U.isMatrix3?(_.__data[0]=U.elements[0],_.__data[1]=U.elements[1],_.__data[2]=U.elements[2],_.__data[3]=0,_.__data[4]=U.elements[3],_.__data[5]=U.elements[4],_.__data[6]=U.elements[5],_.__data[7]=0,_.__data[8]=U.elements[6],_.__data[9]=U.elements[7],_.__data[10]=U.elements[8],_.__data[11]=0):(U.toArray(_.__data,C),C+=R.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,A,b,M){let w=y.value,P=A+"_"+b;if(M[P]===void 0)return typeof w=="number"||typeof w=="boolean"?M[P]=w:M[P]=w.clone(),!0;{let L=M[P];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return M[P]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(y){let A=y.uniforms,b=0,M=16;for(let P=0,L=A.length;P<L;P++){let S=Array.isArray(A[P])?A[P]:[A[P]];for(let x=0,_=S.length;x<_;x++){let E=S[x],T=Array.isArray(E.value)?E.value:[E.value];for(let C=0,D=T.length;C<D;C++){let U=T[C],R=v(U),I=b%M,N=I%R.boundary,O=I+N;b+=N,O!==0&&M-O<R.storage&&(b+=M-O),E.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=b,b+=R.storage}}}let w=b%M;return w>0&&(b+=M-w),y.__size=b,y.__cache={},this}function v(y){let A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=48,A.storage=48):y.isMatrix4?(A.boundary=64,A.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),A}function m(y){let A=y.target;A.removeEventListener("dispose",m);let b=o.indexOf(A.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var pl=class{constructor(e={}){let{canvas:t=od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,y=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,M=!1;this._outputColorSpace=mt;let w=0,P=0,L=null,S=-1,x=null,_=new at,E=new at,T=null,C=new Be(0),D=0,U=t.width,R=t.height,I=1,N=null,O=null,z=new at(0,0,U,R),X=new at(0,0,U,R),Y=!1,G=new Dr,q=!1,W=!1,Z=new nt,ne=new H,se=new at,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ke(){return L===null?I:1}let V=n;function le(B,K){return t.getContext(B,K)}try{let B={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",xe,!1),V===null){let K="webgl2";if(V=le(K,B),V===null)throw le(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let re,ae,oe,ve,fe,de,Ve,ze,k,F,$,te,pe,ie,Le,me,Ue,Fe,ge,Re,Ye,Oe,Te,je;function J(){re=new zx(V),re.init(),Oe=new gy(V,re),ae=new Lx(V,re,e,Oe),oe=new py(V,re),ae.reversedDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),ve=new Vx(V),fe=new ty,de=new my(V,re,oe,fe,ae,Oe,ve),Ve=new Ux(b),ze=new Ox(b),k=new Z0(V),Te=new Ix(V,k),F=new kx(V,k,ve,Te),$=new Wx(V,F,k,ve),ge=new Gx(V,ae,de),me=new Dx(fe),te=new ey(b,Ve,ze,re,ae,Te,me),pe=new _y(b,fe),ie=new iy,Le=new ly(re),Fe=new Cx(b,Ve,ze,oe,$,f,l),Ue=new fy(b,$,ae),je=new My(V,ve,ae,oe),Re=new Px(V,re,ve),Ye=new Hx(V,re,ve),ve.programs=te.programs,b.capabilities=ae,b.extensions=re,b.properties=fe,b.renderLists=ie,b.shadowMap=Ue,b.state=oe,b.info=ve}J();let Me=new ru(b,V);this.xr=Me,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let B=re.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=re.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(B){B!==void 0&&(I=B,this.setSize(U,R,!1))},this.getSize=function(B){return B.set(U,R)},this.setSize=function(B,K,Q=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=B,R=K,t.width=Math.floor(B*I),t.height=Math.floor(K*I),Q===!0&&(t.style.width=B+"px",t.style.height=K+"px"),this.setViewport(0,0,B,K)},this.getDrawingBufferSize=function(B){return B.set(U*I,R*I).floor()},this.setDrawingBufferSize=function(B,K,Q){U=B,R=K,I=Q,t.width=Math.floor(B*Q),t.height=Math.floor(K*Q),this.setViewport(0,0,B,K)},this.getCurrentViewport=function(B){return B.copy(_)},this.getViewport=function(B){return B.copy(z)},this.setViewport=function(B,K,Q,ee){B.isVector4?z.set(B.x,B.y,B.z,B.w):z.set(B,K,Q,ee),oe.viewport(_.copy(z).multiplyScalar(I).round())},this.getScissor=function(B){return B.copy(X)},this.setScissor=function(B,K,Q,ee){B.isVector4?X.set(B.x,B.y,B.z,B.w):X.set(B,K,Q,ee),oe.scissor(E.copy(X).multiplyScalar(I).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(B){oe.setScissorTest(Y=B)},this.setOpaqueSort=function(B){N=B},this.setTransparentSort=function(B){O=B},this.getClearColor=function(B){return B.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(B=!0,K=!0,Q=!0){let ee=0;if(B){let j=!1;if(L!==null){let ye=L.texture.format;j=ye===Uc||ye===Dc||ye===Lc}if(j){let ye=L.texture.type,Ae=ye===di||ye===bs||ye===zr||ye===kr||ye===Cc||ye===Ic,De=Fe.getClearColor(),Ie=Fe.getClearAlpha(),qe=De.r,Ze=De.g,Ge=De.b;Ae?(g[0]=qe,g[1]=Ze,g[2]=Ge,g[3]=Ie,V.clearBufferuiv(V.COLOR,0,g)):(v[0]=qe,v[1]=Ze,v[2]=Ge,v[3]=Ie,V.clearBufferiv(V.COLOR,0,v))}else ee|=V.COLOR_BUFFER_BIT}K&&(ee|=V.DEPTH_BUFFER_BIT),Q&&(ee|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Fe.dispose(),ie.dispose(),Le.dispose(),fe.dispose(),Ve.dispose(),ze.dispose(),$.dispose(),Te.dispose(),je.dispose(),te.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",wi),Me.removeEventListener("sessionend",Nu),Rs.stop()};function Ee(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let B=ve.autoReset,K=Ue.enabled,Q=Ue.autoUpdate,ee=Ue.needsUpdate,j=Ue.type;J(),ve.autoReset=B,Ue.enabled=K,Ue.autoUpdate=Q,Ue.needsUpdate=ee,Ue.type=j}function xe(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function he(B){let K=B.target;K.removeEventListener("dispose",he),Ne(K)}function Ne(B){Je(B),fe.remove(B)}function Je(B){let K=fe.get(B).programs;K!==void 0&&(K.forEach(function(Q){te.releaseProgram(Q)}),B.isShaderMaterial&&te.releaseShaderCache(B))}this.renderBufferDirect=function(B,K,Q,ee,j,ye){K===null&&(K=ue);let Ae=j.isMesh&&j.matrixWorld.determinant()<0,De=fm(B,K,Q,ee,j);oe.setMaterial(ee,Ae);let Ie=Q.index,qe=1;if(ee.wireframe===!0){if(Ie=F.getWireframeAttribute(Q),Ie===void 0)return;qe=2}let Ze=Q.drawRange,Ge=Q.attributes.position,st=Ze.start*qe,pt=(Ze.start+Ze.count)*qe;ye!==null&&(st=Math.max(st,ye.start*qe),pt=Math.min(pt,(ye.start+ye.count)*qe)),Ie!==null?(st=Math.max(st,0),pt=Math.min(pt,Ie.count)):Ge!=null&&(st=Math.max(st,0),pt=Math.min(pt,Ge.count));let Ft=pt-st;if(Ft<0||Ft===1/0)return;Te.setup(j,ee,De,Q,Ie);let wt,gt=Re;if(Ie!==null&&(wt=k.get(Ie),gt=Ye,gt.setIndex(wt)),j.isMesh)ee.wireframe===!0?(oe.setLineWidth(ee.wireframeLinewidth*ke()),gt.setMode(V.LINES)):gt.setMode(V.TRIANGLES);else if(j.isLine){let Xe=ee.linewidth;Xe===void 0&&(Xe=1),oe.setLineWidth(Xe*ke()),j.isLineSegments?gt.setMode(V.LINES):j.isLineLoop?gt.setMode(V.LINE_LOOP):gt.setMode(V.LINE_STRIP)}else j.isPoints?gt.setMode(V.POINTS):j.isSprite&&gt.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))gt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Xe=j._multiDrawStarts,Ct=j._multiDrawCounts,lt=j._multiDrawCount,Bn=Ie?k.get(Ie).bytesPerElement:1,fr=fe.get(ee).currentProgram.getUniforms();for(let On=0;On<lt;On++)fr.setValue(V,"_gl_DrawID",On),gt.render(Xe[On]/Bn,Ct[On])}else if(j.isInstancedMesh)gt.renderInstances(st,Ft,j.count);else if(Q.isInstancedBufferGeometry){let Xe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ct=Math.min(Q.instanceCount,Xe);gt.renderInstances(st,Ft,Ct)}else gt.render(st,Ft)};function Et(B,K,Q){B.transparent===!0&&B.side===Kt&&B.forceSinglePass===!1?(B.side=tn,B.needsUpdate=!0,va(B,K,Q),B.side=Xi,B.needsUpdate=!0,va(B,K,Q),B.side=Kt):va(B,K,Q)}this.compile=function(B,K,Q=null){Q===null&&(Q=B),p=Le.get(Q),p.init(K),A.push(p),Q.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),B!==Q&&B.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let ee=new Set;return B.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ye=j.material;if(ye)if(Array.isArray(ye))for(let Ae=0;Ae<ye.length;Ae++){let De=ye[Ae];Et(De,Q,j),ee.add(De)}else Et(ye,Q,j),ee.add(ye)}),p=A.pop(),ee},this.compileAsync=function(B,K,Q=null){let ee=this.compile(B,K,Q);return new Promise(j=>{function ye(){if(ee.forEach(function(Ae){fe.get(Ae).currentProgram.isReady()&&ee.delete(Ae)}),ee.size===0){j(B);return}setTimeout(ye,10)}re.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ut=null;function Bi(B){ut&&ut(B)}function wi(){Rs.stop()}function Nu(){Rs.start()}let Rs=new Bd;Rs.setAnimationLoop(Bi),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(B){ut=B,Me.setAnimationLoop(B),B===null?Rs.stop():Rs.start()},Me.addEventListener("sessionstart",wi),Me.addEventListener("sessionend",Nu),this.render=function(B,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(K),K=Me.getCamera()),B.isScene===!0&&B.onBeforeRender(b,B,K,L),p=Le.get(B,A.length),p.init(K),A.push(p),Z.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G.setFromProjectionMatrix(Z,ui,K.reversedDepth),W=this.localClippingEnabled,q=me.init(this.clippingPlanes,W),m=ie.get(B,y.length),m.init(),y.push(m),Me.enabled===!0&&Me.isPresenting===!0){let ye=b.xr.getDepthSensingMesh();ye!==null&&zl(ye,K,-1/0,b.sortObjects)}zl(B,K,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(N,O),_e=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,_e&&Fe.addToRenderList(m,B),this.info.render.frame++,q===!0&&me.beginShadows();let Q=p.state.shadowsArray;Ue.render(Q,B,K),q===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,j=m.transmissive;if(p.setupLights(),K.isArrayCamera){let ye=K.cameras;if(j.length>0)for(let Ae=0,De=ye.length;Ae<De;Ae++){let Ie=ye[Ae];Ou(ee,j,B,Ie)}_e&&Fe.render(B);for(let Ae=0,De=ye.length;Ae<De;Ae++){let Ie=ye[Ae];Bu(m,B,Ie,Ie.viewport)}}else j.length>0&&Ou(ee,j,B,K),_e&&Fe.render(B),Bu(m,B,K);L!==null&&P===0&&(de.updateMultisampleRenderTarget(L),de.updateRenderTargetMipmap(L)),B.isScene===!0&&B.onAfterRender(b,B,K),Te.resetDefaultState(),S=-1,x=null,A.pop(),A.length>0?(p=A[A.length-1],q===!0&&me.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function zl(B,K,Q,ee){if(B.visible===!1)return;if(B.layers.test(K.layers)){if(B.isGroup)Q=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(K);else if(B.isLight)p.pushLight(B),B.castShadow&&p.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||G.intersectsSprite(B)){ee&&se.setFromMatrixPosition(B.matrixWorld).applyMatrix4(Z);let Ae=$.update(B),De=B.material;De.visible&&m.push(B,Ae,De,Q,se.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||G.intersectsObject(B))){let Ae=$.update(B),De=B.material;if(ee&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),se.copy(B.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),se.copy(Ae.boundingSphere.center)),se.applyMatrix4(B.matrixWorld).applyMatrix4(Z)),Array.isArray(De)){let Ie=Ae.groups;for(let qe=0,Ze=Ie.length;qe<Ze;qe++){let Ge=Ie[qe],st=De[Ge.materialIndex];st&&st.visible&&m.push(B,Ae,st,Q,se.z,Ge)}}else De.visible&&m.push(B,Ae,De,Q,se.z,null)}}let ye=B.children;for(let Ae=0,De=ye.length;Ae<De;Ae++)zl(ye[Ae],K,Q,ee)}function Bu(B,K,Q,ee){let j=B.opaque,ye=B.transmissive,Ae=B.transparent;p.setupLightsView(Q),q===!0&&me.setGlobalState(b.clippingPlanes,Q),ee&&oe.viewport(_.copy(ee)),j.length>0&&xa(j,K,Q),ye.length>0&&xa(ye,K,Q),Ae.length>0&&xa(Ae,K,Q),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Ou(B,K,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new Rn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Li:di,minFilter:Rt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let ye=p.state.transmissionRenderTarget[ee.id],Ae=ee.viewport||_;ye.setSize(Ae.z*b.transmissionResolutionScale,Ae.w*b.transmissionResolutionScale);let De=b.getRenderTarget(),Ie=b.getActiveCubeFace(),qe=b.getActiveMipmapLevel();b.setRenderTarget(ye),b.getClearColor(C),D=b.getClearAlpha(),D<1&&b.setClearColor(16777215,.5),b.clear(),_e&&Fe.render(Q);let Ze=b.toneMapping;b.toneMapping=Qi;let Ge=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),q===!0&&me.setGlobalState(b.clippingPlanes,ee),xa(B,Q,ee),de.updateMultisampleRenderTarget(ye),de.updateRenderTargetMipmap(ye),re.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let pt=0,Ft=K.length;pt<Ft;pt++){let wt=K[pt],gt=wt.object,Xe=wt.geometry,Ct=wt.material,lt=wt.group;if(Ct.side===Kt&&gt.layers.test(ee.layers)){let Bn=Ct.side;Ct.side=tn,Ct.needsUpdate=!0,zu(gt,Q,ee,Xe,Ct,lt),Ct.side=Bn,Ct.needsUpdate=!0,st=!0}}st===!0&&(de.updateMultisampleRenderTarget(ye),de.updateRenderTargetMipmap(ye))}b.setRenderTarget(De,Ie,qe),b.setClearColor(C,D),Ge!==void 0&&(ee.viewport=Ge),b.toneMapping=Ze}function xa(B,K,Q){let ee=K.isScene===!0?K.overrideMaterial:null;for(let j=0,ye=B.length;j<ye;j++){let Ae=B[j],De=Ae.object,Ie=Ae.geometry,qe=Ae.group,Ze=Ae.material;Ze.allowOverride===!0&&ee!==null&&(Ze=ee),De.layers.test(Q.layers)&&zu(De,K,Q,Ie,Ze,qe)}}function zu(B,K,Q,ee,j,ye){B.onBeforeRender(b,K,Q,ee,j,ye),B.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),j.onBeforeRender(b,K,Q,ee,B,ye),j.transparent===!0&&j.side===Kt&&j.forceSinglePass===!1?(j.side=tn,j.needsUpdate=!0,b.renderBufferDirect(Q,K,ee,j,B,ye),j.side=Xi,j.needsUpdate=!0,b.renderBufferDirect(Q,K,ee,j,B,ye),j.side=Kt):b.renderBufferDirect(Q,K,ee,j,B,ye),B.onAfterRender(b,K,Q,ee,j,ye)}function va(B,K,Q){K.isScene!==!0&&(K=ue);let ee=fe.get(B),j=p.state.lights,ye=p.state.shadowsArray,Ae=j.state.version,De=te.getParameters(B,j.state,ye,K,Q),Ie=te.getProgramCacheKey(De),qe=ee.programs;ee.environment=B.isMeshStandardMaterial?K.environment:null,ee.fog=K.fog,ee.envMap=(B.isMeshStandardMaterial?ze:Ve).get(B.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&B.envMap===null?K.environmentRotation:B.envMapRotation,qe===void 0&&(B.addEventListener("dispose",he),qe=new Map,ee.programs=qe);let Ze=qe.get(Ie);if(Ze!==void 0){if(ee.currentProgram===Ze&&ee.lightsStateVersion===Ae)return Hu(B,De),Ze}else De.uniforms=te.getUniforms(B),B.onBeforeCompile(De,b),Ze=te.acquireProgram(De,Ie),qe.set(Ie,Ze),ee.uniforms=De.uniforms;let Ge=ee.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Ge.clippingPlanes=me.uniform),Hu(B,De),ee.needsLights=pm(B),ee.lightsStateVersion=Ae,ee.needsLights&&(Ge.ambientLightColor.value=j.state.ambient,Ge.lightProbe.value=j.state.probe,Ge.directionalLights.value=j.state.directional,Ge.directionalLightShadows.value=j.state.directionalShadow,Ge.spotLights.value=j.state.spot,Ge.spotLightShadows.value=j.state.spotShadow,Ge.rectAreaLights.value=j.state.rectArea,Ge.ltc_1.value=j.state.rectAreaLTC1,Ge.ltc_2.value=j.state.rectAreaLTC2,Ge.pointLights.value=j.state.point,Ge.pointLightShadows.value=j.state.pointShadow,Ge.hemisphereLights.value=j.state.hemi,Ge.directionalShadowMap.value=j.state.directionalShadowMap,Ge.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ge.spotShadowMap.value=j.state.spotShadowMap,Ge.spotLightMatrix.value=j.state.spotLightMatrix,Ge.spotLightMap.value=j.state.spotLightMap,Ge.pointShadowMap.value=j.state.pointShadowMap,Ge.pointShadowMatrix.value=j.state.pointShadowMatrix),ee.currentProgram=Ze,ee.uniformsList=null,Ze}function ku(B){if(B.uniformsList===null){let K=B.currentProgram.getUniforms();B.uniformsList=Wr.seqWithValue(K.seq,B.uniforms)}return B.uniformsList}function Hu(B,K){let Q=fe.get(B);Q.outputColorSpace=K.outputColorSpace,Q.batching=K.batching,Q.batchingColor=K.batchingColor,Q.instancing=K.instancing,Q.instancingColor=K.instancingColor,Q.instancingMorph=K.instancingMorph,Q.skinning=K.skinning,Q.morphTargets=K.morphTargets,Q.morphNormals=K.morphNormals,Q.morphColors=K.morphColors,Q.morphTargetsCount=K.morphTargetsCount,Q.numClippingPlanes=K.numClippingPlanes,Q.numIntersection=K.numClipIntersection,Q.vertexAlphas=K.vertexAlphas,Q.vertexTangents=K.vertexTangents,Q.toneMapping=K.toneMapping}function fm(B,K,Q,ee,j){K.isScene!==!0&&(K=ue),de.resetTextureUnits();let ye=K.fog,Ae=ee.isMeshStandardMaterial?K.environment:null,De=L===null?b.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:zs,Ie=(ee.isMeshStandardMaterial?ze:Ve).get(ee.envMap||Ae),qe=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ze=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ge=!!Q.morphAttributes.position,st=!!Q.morphAttributes.normal,pt=!!Q.morphAttributes.color,Ft=Qi;ee.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ft=b.toneMapping);let wt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,gt=wt!==void 0?wt.length:0,Xe=fe.get(ee),Ct=p.state.lights;if(q===!0&&(W===!0||B!==x)){let gn=B===x&&ee.id===S;me.setState(ee,B,gn)}let lt=!1;ee.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Ct.state.version||Xe.outputColorSpace!==De||j.isBatchedMesh&&Xe.batching===!1||!j.isBatchedMesh&&Xe.batching===!0||j.isBatchedMesh&&Xe.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Xe.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Xe.instancing===!1||!j.isInstancedMesh&&Xe.instancing===!0||j.isSkinnedMesh&&Xe.skinning===!1||!j.isSkinnedMesh&&Xe.skinning===!0||j.isInstancedMesh&&Xe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Xe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Xe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Xe.instancingMorph===!1&&j.morphTexture!==null||Xe.envMap!==Ie||ee.fog===!0&&Xe.fog!==ye||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==me.numPlanes||Xe.numIntersection!==me.numIntersection)||Xe.vertexAlphas!==qe||Xe.vertexTangents!==Ze||Xe.morphTargets!==Ge||Xe.morphNormals!==st||Xe.morphColors!==pt||Xe.toneMapping!==Ft||Xe.morphTargetsCount!==gt)&&(lt=!0):(lt=!0,Xe.__version=ee.version);let Bn=Xe.currentProgram;lt===!0&&(Bn=va(ee,K,j));let fr=!1,On=!1,lo=!1,It=Bn.getUniforms(),qn=Xe.uniforms;if(oe.useProgram(Bn.program)&&(fr=!0,On=!0,lo=!0),ee.id!==S&&(S=ee.id,On=!0),fr||x!==B){oe.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),It.setValue(V,"projectionMatrix",B.projectionMatrix),It.setValue(V,"viewMatrix",B.matrixWorldInverse);let Tn=It.map.cameraPosition;Tn!==void 0&&Tn.setValue(V,ne.setFromMatrixPosition(B.matrixWorld)),ae.logarithmicDepthBuffer&&It.setValue(V,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&It.setValue(V,"isOrthographic",B.isOrthographicCamera===!0),x!==B&&(x=B,On=!0,lo=!0)}if(j.isSkinnedMesh){It.setOptional(V,j,"bindMatrix"),It.setOptional(V,j,"bindMatrixInverse");let gn=j.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),It.setValue(V,"boneTexture",gn.boneTexture,de))}j.isBatchedMesh&&(It.setOptional(V,j,"batchingTexture"),It.setValue(V,"batchingTexture",j._matricesTexture,de),It.setOptional(V,j,"batchingIdTexture"),It.setValue(V,"batchingIdTexture",j._indirectTexture,de),It.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&It.setValue(V,"batchingColorTexture",j._colorsTexture,de));let Yn=Q.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&ge.update(j,Q,Bn),(On||Xe.receiveShadow!==j.receiveShadow)&&(Xe.receiveShadow=j.receiveShadow,It.setValue(V,"receiveShadow",j.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(qn.envMap.value=Ie,qn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&K.environment!==null&&(qn.envMapIntensity.value=K.environmentIntensity),On&&(It.setValue(V,"toneMappingExposure",b.toneMappingExposure),Xe.needsLights&&dm(qn,lo),ye&&ee.fog===!0&&pe.refreshFogUniforms(qn,ye),pe.refreshMaterialUniforms(qn,ee,I,R,p.state.transmissionRenderTarget[B.id]),Wr.upload(V,ku(Xe),qn,de)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Wr.upload(V,ku(Xe),qn,de),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&It.setValue(V,"center",j.center),It.setValue(V,"modelViewMatrix",j.modelViewMatrix),It.setValue(V,"normalMatrix",j.normalMatrix),It.setValue(V,"modelMatrix",j.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let gn=ee.uniformsGroups;for(let Tn=0,kl=gn.length;Tn<kl;Tn++){let Cs=gn[Tn];je.update(Cs,Bn),je.bind(Cs,Bn)}}return Bn}function dm(B,K){B.ambientLightColor.needsUpdate=K,B.lightProbe.needsUpdate=K,B.directionalLights.needsUpdate=K,B.directionalLightShadows.needsUpdate=K,B.pointLights.needsUpdate=K,B.pointLightShadows.needsUpdate=K,B.spotLights.needsUpdate=K,B.spotLightShadows.needsUpdate=K,B.rectAreaLights.needsUpdate=K,B.hemisphereLights.needsUpdate=K}function pm(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(B,K,Q){let ee=fe.get(B);ee.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),fe.get(B.texture).__webglTexture=K,fe.get(B.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,K){let Q=fe.get(B);Q.__webglFramebuffer=K,Q.__useDefaultFramebuffer=K===void 0};let mm=V.createFramebuffer();this.setRenderTarget=function(B,K=0,Q=0){L=B,w=K,P=Q;let ee=!0,j=null,ye=!1,Ae=!1;if(B){let Ie=fe.get(B);if(Ie.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(V.FRAMEBUFFER,null),ee=!1;else if(Ie.__webglFramebuffer===void 0)de.setupRenderTarget(B);else if(Ie.__hasExternalTextures)de.rebindTextures(B,fe.get(B.texture).__webglTexture,fe.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let Ge=B.depthTexture;if(Ie.__boundDepthTexture!==Ge){if(Ge!==null&&fe.has(Ge)&&(B.width!==Ge.image.width||B.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(B)}}let qe=B.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ae=!0);let Ze=fe.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Ze[K])?j=Ze[K][Q]:j=Ze[K],ye=!0):B.samples>0&&de.useMultisampledRTT(B)===!1?j=fe.get(B).__webglMultisampledFramebuffer:Array.isArray(Ze)?j=Ze[Q]:j=Ze,_.copy(B.viewport),E.copy(B.scissor),T=B.scissorTest}else _.copy(z).multiplyScalar(I).floor(),E.copy(X).multiplyScalar(I).floor(),T=Y;if(Q!==0&&(j=mm),oe.bindFramebuffer(V.FRAMEBUFFER,j)&&ee&&oe.drawBuffers(B,j),oe.viewport(_),oe.scissor(E),oe.setScissorTest(T),ye){let Ie=fe.get(B.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie.__webglTexture,Q)}else if(Ae){let Ie=K;for(let qe=0;qe<B.textures.length;qe++){let Ze=fe.get(B.textures[qe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+qe,Ze.__webglTexture,Q,Ie)}}else if(B!==null&&Q!==0){let Ie=fe.get(B.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ie.__webglTexture,Q)}S=-1},this.readRenderTargetPixels=function(B,K,Q,ee,j,ye,Ae,De=0){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=fe.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie){oe.bindFramebuffer(V.FRAMEBUFFER,Ie);try{let qe=B.textures[De],Ze=qe.format,Ge=qe.type;if(!ae.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=B.width-ee&&Q>=0&&Q<=B.height-j&&(B.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+De),V.readPixels(K,Q,ee,j,Oe.convert(Ze),Oe.convert(Ge),ye))}finally{let qe=L!==null?fe.get(L).__webglFramebuffer:null;oe.bindFramebuffer(V.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(B,K,Q,ee,j,ye,Ae,De=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=fe.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie)if(K>=0&&K<=B.width-ee&&Q>=0&&Q<=B.height-j){oe.bindFramebuffer(V.FRAMEBUFFER,Ie);let qe=B.textures[De],Ze=qe.format,Ge=qe.type;if(!ae.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,st),V.bufferData(V.PIXEL_PACK_BUFFER,ye.byteLength,V.STREAM_READ),B.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+De),V.readPixels(K,Q,ee,j,Oe.convert(Ze),Oe.convert(Ge),0);let pt=L!==null?fe.get(L).__webglFramebuffer:null;oe.bindFramebuffer(V.FRAMEBUFFER,pt);let Ft=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await ad(V,Ft,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,st),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ye),V.deleteBuffer(st),V.deleteSync(Ft),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,K=null,Q=0){let ee=Math.pow(2,-Q),j=Math.floor(B.image.width*ee),ye=Math.floor(B.image.height*ee),Ae=K!==null?K.x:0,De=K!==null?K.y:0;de.setTexture2D(B,0),V.copyTexSubImage2D(V.TEXTURE_2D,Q,0,0,Ae,De,j,ye),oe.unbindTexture()};let gm=V.createFramebuffer(),xm=V.createFramebuffer();this.copyTextureToTexture=function(B,K,Q=null,ee=null,j=0,ye=null){ye===null&&(j!==0?(Ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=j,j=0):ye=0);let Ae,De,Ie,qe,Ze,Ge,st,pt,Ft,wt=B.isCompressedTexture?B.mipmaps[ye]:B.image;if(Q!==null)Ae=Q.max.x-Q.min.x,De=Q.max.y-Q.min.y,Ie=Q.isBox3?Q.max.z-Q.min.z:1,qe=Q.min.x,Ze=Q.min.y,Ge=Q.isBox3?Q.min.z:0;else{let Yn=Math.pow(2,-j);Ae=Math.floor(wt.width*Yn),De=Math.floor(wt.height*Yn),B.isDataArrayTexture?Ie=wt.depth:B.isData3DTexture?Ie=Math.floor(wt.depth*Yn):Ie=1,qe=0,Ze=0,Ge=0}ee!==null?(st=ee.x,pt=ee.y,Ft=ee.z):(st=0,pt=0,Ft=0);let gt=Oe.convert(K.format),Xe=Oe.convert(K.type),Ct;K.isData3DTexture?(de.setTexture3D(K,0),Ct=V.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(de.setTexture2DArray(K,0),Ct=V.TEXTURE_2D_ARRAY):(de.setTexture2D(K,0),Ct=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);let lt=V.getParameter(V.UNPACK_ROW_LENGTH),Bn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),fr=V.getParameter(V.UNPACK_SKIP_PIXELS),On=V.getParameter(V.UNPACK_SKIP_ROWS),lo=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,wt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,wt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,qe),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ze),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ge);let It=B.isDataArrayTexture||B.isData3DTexture,qn=K.isDataArrayTexture||K.isData3DTexture;if(B.isDepthTexture){let Yn=fe.get(B),gn=fe.get(K),Tn=fe.get(Yn.__renderTarget),kl=fe.get(gn.__renderTarget);oe.bindFramebuffer(V.READ_FRAMEBUFFER,Tn.__webglFramebuffer),oe.bindFramebuffer(V.DRAW_FRAMEBUFFER,kl.__webglFramebuffer);for(let Cs=0;Cs<Ie;Cs++)It&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,fe.get(B).__webglTexture,j,Ge+Cs),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,fe.get(K).__webglTexture,ye,Ft+Cs)),V.blitFramebuffer(qe,Ze,Ae,De,st,pt,Ae,De,V.DEPTH_BUFFER_BIT,V.NEAREST);oe.bindFramebuffer(V.READ_FRAMEBUFFER,null),oe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||B.isRenderTargetTexture||fe.has(B)){let Yn=fe.get(B),gn=fe.get(K);oe.bindFramebuffer(V.READ_FRAMEBUFFER,gm),oe.bindFramebuffer(V.DRAW_FRAMEBUFFER,xm);for(let Tn=0;Tn<Ie;Tn++)It?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Yn.__webglTexture,j,Ge+Tn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Yn.__webglTexture,j),qn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,gn.__webglTexture,ye,Ft+Tn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,gn.__webglTexture,ye),j!==0?V.blitFramebuffer(qe,Ze,Ae,De,st,pt,Ae,De,V.COLOR_BUFFER_BIT,V.NEAREST):qn?V.copyTexSubImage3D(Ct,ye,st,pt,Ft+Tn,qe,Ze,Ae,De):V.copyTexSubImage2D(Ct,ye,st,pt,qe,Ze,Ae,De);oe.bindFramebuffer(V.READ_FRAMEBUFFER,null),oe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else qn?B.isDataTexture||B.isData3DTexture?V.texSubImage3D(Ct,ye,st,pt,Ft,Ae,De,Ie,gt,Xe,wt.data):K.isCompressedArrayTexture?V.compressedTexSubImage3D(Ct,ye,st,pt,Ft,Ae,De,Ie,gt,wt.data):V.texSubImage3D(Ct,ye,st,pt,Ft,Ae,De,Ie,gt,Xe,wt):B.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ye,st,pt,Ae,De,gt,Xe,wt.data):B.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ye,st,pt,wt.width,wt.height,gt,wt.data):V.texSubImage2D(V.TEXTURE_2D,ye,st,pt,Ae,De,gt,Xe,wt);V.pixelStorei(V.UNPACK_ROW_LENGTH,lt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Bn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,fr),V.pixelStorei(V.UNPACK_SKIP_ROWS,On),V.pixelStorei(V.UNPACK_SKIP_IMAGES,lo),ye===0&&K.generateMipmaps&&V.generateMipmap(Ct),oe.unbindTexture()},this.initRenderTarget=function(B){fe.get(B).__webglFramebuffer===void 0&&de.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?de.setTextureCube(B,0):B.isData3DTexture?de.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?de.setTexture2DArray(B,0):de.setTexture2D(B,0),oe.unbindTexture()},this.resetState=function(){w=0,P=0,L=null,oe.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};function by(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=71261;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=h=>h*h*(3-2*h),o=h=>Math.min(255,Math.max(0,Math.round(h*255))),a=new Float32Array(512),l=new Uint16Array(512);for(let h=4,u=.23;h<=512;h*=2,u*=.74){let d=new Float32Array(h*h);for(let f=0;f<d.length;++f)d[f]=s()*2-1;for(let f=0;f<512;++f){let g=f*h/512;l[f]=Math.floor(g),a[f]=r(g-l[f])}for(let f=0;f<512;++f){let g=l[f]*h,v=(g+h)%d.length,m=a[f];for(let p=0;p<512;++p){let y=l[p],A=y+1&h-1,b=a[p],M=d[g+y]*(1-b)+d[g+A]*b,w=d[v+y]*(1-b)+d[v+A]*b;e[f*512+p]+=u*(M+(w-M)*m)}}}for(let h=0;h<e.length;++h){t[h*4]=o(e[h]+.5);let u=h+41&511,d=Math.floor(h/512)+173&511;t[h*4+1]=o(e[d*512+u]+.5),t[h*4+2]=o(s()),t[h*4+3]=o(s())}let c=new Vt(t,512,512);return c.wrapS=c.wrapT=At,c.magFilter=xt,c.minFilter=Rt,c.generateMipmaps=!0,c.needsUpdate=!0,c}var Ey=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,wy=`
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
`;function gl(i){let e={weather:{value:by()},seconds:{value:0}},t=new we(new yt(2,2),new ht({uniforms:e,vertexShader:Ey,fragmentShader:wy,depthWrite:!1}));return t.name="Orbital sunrise",t.frustumCulled=!1,t.renderOrder=1e3,i.add(t),{update(n){Number.isFinite(n)&&(e.seconds.value=n)}}}function _t(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new He,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Vd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);let g=Vd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Vd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ot(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Yr=Math.PI*2,ia=(i,e,t)=>new H(i,e,t),ts=(i,e=.54,t=.31)=>new We({color:i,metalness:e,roughness:t}),na=i=>new vt({color:i,toneMapped:!1}),au=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function sa(i,e){let t=e<.5?0:3,n=e*2-t/3,s=1-n;return s*s*s*i[t]+3*s*n*(s*i[t+1]+n*i[t+2])+n*n*n*i[t+3]}function Sy(i,e,t){let[n,s,r]=au[e],o=[],a=[],l=[],c=[],h=t?[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0]:Array.from({length:11},(v,m)=>m/10),u=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053],d=t?24:40,f=h.length-1;for(let v=0;v<=d;v++){let m=v/d,p=sa(n,m),y=sa(s,m),A=sa(r,m),b=-.155-.042*e-.115*Math.sin(m*Math.PI)+.235*m*m;for(let M=0;M<=f;M++){let w=h[M],P=M>10?-.16:.24,L=(y-A)*(P*Math.sin(Math.PI*w)-.11*w);t&&new Be(u[M]).toArray(c,c.length);let S=o.length/3;if(o.push(i*p,it.lerp(y,A,w),b+L),a.push(m,w),v<d&&M<f){let x=S+f+1;l.push(S,S+1,x,x,S+1,x+1)}}}let g=new He;return g.setAttribute("position",new be(o,3)),g.setAttribute("uv",new be(a,2)),t&&g.setAttribute("color",new be(c,3)),g.setIndex(l),g.computeVertexNormals(),g}function Ty(){return new ht({transparent:!0,depthWrite:!1,side:Kt,forceSinglePass:!0,vertexShader:`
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
      }`})}function Ay(i,e,t,n){let o=[0,.015,.035,.09,.47,.85,.97,1],a=[2169888,16171393,10717554,5392726,9993833,11834488,6706509,1580843],l=new ot(new Float32Array(120*o.length*3),3);l.setUsage(Bh);let c=[],h=[];for(let v=0;v<8;v++)for(let m=0;m<=14;m++)for(let p=0;p<o.length;p++){let y=c.length/3,A=y+o.length,b=new Be(a[p]).multiplyScalar(.62+.38*Math.sin(Math.PI*m/14));c.push(b.r,b.g,b.b),m<14&&p<o.length-1&&h.push(y,A,y+1,y+1,A,A+1)}let u=new He;u.setIndex(h),u.setAttribute("position",l),u.setAttribute("color",new be(c,3)),u.boundingSphere=new Ai(ia(0,0,0),.36);let d=ts(16777215,.61,.37);d.side=Kt,d.vertexColors=!0;let f=new we(u,d);f.position.set(e,t,.099),i.add(f);let g=0;return(v,m)=>{if(g===v)return;g=!g||Math.abs(v-g)<3e-4?v:it.lerp(g,v,m);let p=0;for(let y=0;y<8;y++)for(let A=0;A<=14;A++){let b=it.lerp(g,.34,A/14),M=n*(2.5*(b-g)+.65*(b-.34));for(let w of o){let P=M+(y+w)*Yr/8;l.setXYZ(p++,b*Math.cos(P),b*Math.sin(P),.026*b*Math.sin(w*Math.PI))}}l.needsUpdate=!0,u.computeVertexNormals()}}function Ry(){let i=[];for(let e of[-1,1])au.forEach(([t,n],s)=>{let r=s<3?3:2;for(let o=0;o<r;o++){let a=.5+.44*(r===1?1:o/(r-1)),l=-.155-.042*s-.115*Math.sin(a*Math.PI)+.235*a*a;i.push({x:e*sa(t,a),y:sa(n,a),z:l-1.6,sign:e,feather:s,t:a})}});return i}function xl(i,{exterior:e=!1}={}){let t=new rt;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,i.add(t);let n=ts(15050586,.64,.25),s=ts(16766352,.57,.24),r=ts(861258,.38),o=ts(730197,.29,.23),a=e?new We({vertexColors:!0,side:Kt,metalness:.39,roughness:.3}):Ty(),l=ts(11033639,.64,.27),c=ts(2372426),h=ts(530216),u=ts(12364945,.45),d=na(9304319),f=na(16759637),g=na(4959187),v=new Map;function m(x,_,E,T,C,D=0,U=0){_.rotateX(U).rotateZ(D).translate(E,T,C),v.has(x)||v.set(x,[]),_.index||_.setIndex(Array.from({length:_.attributes.position.count},(R,I)=>I)),v.get(x).push(_)}let p=(x,_,E,T,...C)=>m(x,new Ke(_,E,T),...C),y=(x,_,E,T,C,D,U=!1)=>m(x,new Nt(_,E,6,_>.5?96:_>.2?64:20),T,C,D,0,U?Math.PI/2:0),A=(x,_,E,T)=>m(x,new dt(_,_,E,128),0,T,0);function b(x,_,E){let T=new Xt(_);m(x,new yn(T,Math.max(4,_.length),E,5,!1),0,0,0)}function M(x,_,E,T,C){m(x,new zt(_,{depth:T,bevelEnabled:C>0,bevelSegments:2,bevelThickness:C,bevelSize:C}),0,0,E)}if(!e){A(h,1.6,.085,.0425),A(n,1.571,.025,.095),A(c,1.54,.188,.201),A(n,1.552,.035,.311),A(r,1.523,.045,.35),A(h,1.42,.045,.369),A(c,1.025,.016,.397);for(let[_,E,T,C]of[[1.581,.009,.083,f],[1.539,.012,.26,h],[1.493,.011,.373,s],[1.387,.008,.392,n],[1.05,.012,.393,g],[.97,.009,.406,n],[.72,.016,.406,d],[.66,.006,.406,g],[.26,.012,.406,n]])y(C,_,E,0,T,0,!0);for(let _=0;_<64;_++){let E=Yr*_/64,T=Math.sin(E),C=Math.cos(E),D=new Ke(.018,.008,_%4?.05:.175);m(_%4?c:n,D.rotateY(E),T*1.245,.393,C*1.245),!(_%4)&&(m(h,new Ke(.29,.122,.035).rotateY(E),T*1.54,.184,C*1.54),m(f,new Ke(.21,.028,.015).rotateY(E),T*1.56,.183,C*1.56))}A(r,.21,.044,.426),y(d,.144,.01,0,.45,0,!0),m(d,new dt(.007,.025,.185,16),0,.539,0);let x=na(7659519);x.transparent=!0,x.depthWrite=!1,x.opacity=.33,m(x,new dt(.004,.012,.632,12),0,.91,0),y(d,.974,.008,0,.417,0,!0),y(g,.484,.005,0,.419,0,!0),y(l,1.538,.014,0,.28,0,!0),y(s,1.52,.009,0,.365,0,!0)}function w(x,_,E,T,C=.004){let D=new Lt(_.map(([U,R])=>new ce(U,R)));D.closePath(),M(x,D,E,T,C)}w(c,[[0,1.212],[-.175,1.83],[-.126,2.213],[.126,2.213],[.175,1.83]],-.155,.208,.01),w(n,[[0,1.212],[-.122,1.827],[-.107,2.223],[.107,2.223],[.122,1.827]],.058,.076,.009),w(h,[[0,1.317],[-.069,1.801],[.069,1.801]],.137,.015),w(l,[[0,1.766],[-.126,1.826],[-.11,2.215],[.11,2.215],[.126,1.826]],.14,.034),w(s,[[0,1.791],[-.094,1.833],[-.092,2.221],[.092,2.221],[.094,1.833]],.17,.017),w(o,[[0,1.823],[-.073,1.849],[-.073,2.202],[.073,2.202],[.073,1.849]],.188,.016);for(let x of[-1,1]){w(x<0?u:c,[[0,1.27],[x*.045,1.782],[0,1.756]],.15,.014);for(let _=0;_<4;_++){let E=1.889+_*.084;b(_%2?n:s,[ia(0,E-.044,.213),ia(x*.052,E,.213),ia(0,E+.044,.213)],.005),p(n,.062,.006,.009,x*.041,E,.212,x*.81)}}p(s,.008,.34,.009,0,2.016,.214);let P=[];for(let x of[-1,1]){let I=function(G,q,W,Z,ne,se){let ue=[[q,Z+se],[q+se,Z],[W-se,Z],[W,Z+se],[W,ne-se],[W-se,ne],[q+se,ne],[q,ne-se],[q,Z+se]].map(([_e,ke])=>new ce(_e,ke));m(G,new $n(ue,72),_,E,0,0,Math.PI/2)};for(let G=au.length-1;G>=0;G--)m(a,Sy(x,G,e),0,0,0);let _=x*.732,E=2.511,T=Math.atan(.57)*x,C=G=>1.867+.57*G,D=(G,q,...W)=>w(G,q.map(([Z,ne])=>[x*Z,ne]),...W);D(c,[[.084,1.878],[.084,2.175],[.38,2.312],[.619,2.138],[.266,1.864]],-.14,.16),D(l,[[.13,2.008],[.13,2.174],[.38,2.276],[.422,2.172]],.026,.027),D(u,[[.146,2.038],[.146,2.16],[.37,2.253],[.395,2.176]],.054,.012),p(n,.17,.068,.03,x*.267,2.17,.077,x*.384),p(h,.153,.05,.012,x*.267,2.17,.096,x*.384);for(let G=-3;G<=3;G++){let q=.267+G*.019;p(s,.005,.044,.006,x*q,2.17+(q-.267)*.404,.105,-x*.36)}let U=na(8843263),R=(G,q,W,Z,ne=0)=>p(G,1.712,q,W,.84*x,C(.84)+ne,Z,T);R(h,.145,.098,-.038),R(l,.119,.029,.022),R(c,.096,.022,.046),R(r,.06,.01,.061),R(U,.025,.01,.071),R(s,.009,.013,.042,-.065);for(let G of[.263,.342,1.2,1.285])p(n,.028,.172,.103,x*G,C(G),-.034,T);for(let G of[-1,1]){let q=_+G*.395;D(c,[[.335,2.538],[.387,2.528],[.481,2.184],[.367,2.157]].map(([Z,ne])=>[.732+G*x*Z,ne]),-.102,.202),p(s,.018,.326,.013,q+G*.008,E-.17,.108,G*.205);let W=(Z,ne,se,ue)=>m(Z,new dt(ne,ne,se,24),q,E,ue,0,Math.PI/2);W(l,.065,.263,.012),W(s,.053,.012,.151),W(c,.044,.014,.166),W(n,.026,.011,.18),y(s,.024,.004,q,E,.187)}I(c,.314,.399,-.125,.105,.012),I(n,.305,.41,.104,.153,.008),I(o,.319,.385,.15,.174,.005),y(s,.402,.009,_,E,.154),y(l,.394,.008,_,E,.151),y(s,.385,.005,_,E,.171),y(n,.396,.013,_,E,-.113),y(s,.315,.007,_,E,.165),y(l,.313,.009,_,E,-.081);for(let G=0;G<16;G++){let q=Yr*G/16,W=(_e,ke)=>[_+Math.cos(_e)*ke,E+Math.sin(_e)*ke];p(n,.026,.031,.203,...W(q,.397),-.004,q),p(l,.014,.013,.19,...W(q,.412),-.004,q);let Z=[];for(let _e=0;_e<=8;_e++){let ke=_e/8;Z.push(ia(...W(q+ke*Yr/16,.347+.022*Math.sin(Math.PI*ke)),.177))}if(b(n,Z,.0026),G%2)continue;let[ne,se]=W(q,.349),ue=[];for(let _e=0;_e<16;_e++){let ke=q+_e*Yr/16,V=_e%2?.012:.024;ue.push([ne+V*Math.cos(ke),se+V*Math.sin(ke)])}w(s,ue,.177,.005,0),p(o,.014,.014,.007,ne,se,.185,q+Yr/8)}let N=1.471,O=C(N);p(h,.424,.207,.187,N*x,O,.022,T),p(n,.406,.192,.025,N*x,O,.129,T),p(c,.383,.164,.025,N*x,O,.148,T);for(let G of[-1,1]){let q=G*.205;p(s,.022,.206,.176,N*x+q*Math.cos(T),O+q*Math.sin(T),.097,T)}let z=[];for(let G=0;G<3;G++){let q=(G-1)*.123,W=N*x+q*Math.cos(T),Z=O+q*Math.sin(T);if(p(h,.11,.139,.014,W,Z,.166,T),G===2)continue;let ne=new rt;ne.position.set(W,Z,.185),ne.rotation.z=T;let se=new we(new Ke(.103,.129,.014),d);ne.add(se);let ue=[[[0,0,2,6],[2,6,4,0],[1,2,3,2]],[[0,0,0,6],[0,6,3,6],[3,6,4,5],[4,5,4,4],[4,4,3,3],[3,3,0,3],[3,3,4,2],[4,2,4,1],[4,1,3,0],[3,0,0,0]]][G].map(([_e,ke,V,le])=>new Ke(.013*Math.hypot(V-_e,le-ke)+.01,.012,.006).rotateZ(Math.atan2(le-ke,V-_e)).translate((_e+V-4)*.0065,(ke+le-6)*.0065,.01));ne.add(new we(_t(ue),h)),t.add(ne),ne.visible=!1,z.push(ne)}p(n,.274,.092,.09,_,E-.395,.155);for(let G of[-.078,0,.078])p(n,.009,.049,.009,_+G,E-.395,.22);p(h,.25,.069,.024,_,E-.395,.209);let X=new we(new Ke(.08,.057,.026),s);X.position.set(_,E-.395,.23),t.add(X);let Y=new we(new Ke(.078,.044,.013),d);Y.rotation.z=T,t.add(Y),P.push({stamps:z,counter:X,pulse:Y,track:U,sign:x,x:_,railY:C,iris:Ay(t,_,E,x)})}for(let[x,_]of v){let E=_t(_);t.add(new we(E,x));for(let T of _)T.dispose()}v.clear();let L=-1;function S(x,_,E){let T=L<0?1:1-Math.exp(-13*Math.max(0,x-L));L=x;let C=_.scene,D=C==="gate"||C==="trace"||C==="proof";for(let U=0;U<2;U++){let R=P[U],I=D?E?.[U]:null,N="",O="",z=!1,X=!1;I?(O=I.slot,(I.receipt==="A"||I.receipt==="B")&&(N=I.receipt),z=I.receipt==="Empty"||/denied|blocked|suppressed/.test(I.label),X=I.label==="B released"):C==="pair"||C==="extra"?(z=C==="extra"&&U===1,N="AB"):C==="queue"||C==="contain"?O="A":C==="comparison"?(z=U===1&&_.choice==="WITHDRAW",z||(N="A")):C==="outcome"?(O="A",z=_.policy==="SHUTDOWN",z||(N="A")):C==="solved"&&(N="B",O="B"),R.iris(z?.003:O==="A"&&!N?.145:.302,T),R.counter.position.x=R.x+(O==="A"?-.078:O==="B"?.078:0),R.track.color.setHex(z?16753477:O==="A"&&!N?16174726:8843263),R.pulse.visible=X;let Y=.185+x*.83%1*1.128;R.pulse.position.set(Y*R.sign,R.railY(Y),.084);for(let G=0;G<R.stamps.length;G++)R.stamps[G].visible=N.includes("AB"[G])}}return S(0,{scene:"deck"}),{update:S,perches:e?[]:Ry()}}var ns=[-1,1],Zr=-3,Es=38,Ml=24,hu=Es/Ml,Ui={x:4.435,first:Es+6,pitch:5.6,pairs:19},Xd=-2.5,uu=2.95,mi=-16,Cy={shadow:[329742,.3,.62,0,0],hull:[1777963,.46,.44,.42,0],slate:[2765117,.5,.4,.3,0],cabins:[1646377,.44,.47,.42,.3],city:[1383463,.42,.5,.5,.44],keel:[1186083,.42,.52,.32,.16],deck:[1119775,.5,.4,.5,0],steel:[3950423,.62,.36,0,0],lapis:[731750,.42,.26,0,0],brass:[14722140,.76,.27,0,0],bronze:[9589549,.68,.33,0,0],ivory:[15326402,.22,.38,0,0]},fn=[1,.53,.16],is=[.86,.34,.07],Gd=[.3,.8,1],vl=[1,.4,.09];function Wd(i){let e=[],t=0,n=0;function s(o,a){let l=o.attributes.position.count;e.push({geometry:o,streams:a}),t+=l,n+=o.index?.count??l}function r(){let o=new He,a=t>65535?new Uint32Array(n):new Uint16Array(n),l={position:new Float32Array(t*3),normal:new Float32Array(t*3)};for(let[u,d]of Object.entries(i))l[u]=new Float32Array(t*d);let c=0,h=0;for(let{geometry:u,streams:d}of e){let f=u.attributes.position.count;l.position.set(u.attributes.position.array,c*3),l.normal.set(u.attributes.normal.array,c*3);for(let[v,m]of Object.entries(i)){let p=d[v];if(p.length===m)for(let y=0;y<f;y++)l[v].set(p,(c+y)*m);else l[v].set(p,c*m)}let g=u.index?.array;for(let v=0;v<(g?.length??f);v++)a[h++]=c+(g?g[v]:v);c+=f,u.dispose()}o.setIndex(new ot(a,1));for(let[u,d]of Object.entries(l))o.setAttribute(u,new ot(d,d.length/t));return e.length=0,o}return{push:s,build:r}}var Iy=`
  varying vec3 vAt;
  varying vec3 vOut;
  varying vec4 vFinish;
  varying vec3 vWash;
  const vec3 lampLight = vec3(1., .37, .075);
  float chance(vec2 p) { return fract(sin(p.x * 41.37 + p.y * 289.13) * 9173.71); }
  float archLight(float z, float spread) {
    float gap = abs(fract((z - ${Xd.toFixed(2)}) / ${uu.toFixed(2)} + .5) - .5) * ${uu.toFixed(2)};
    return exp(-gap * gap / (spread * spread));
  }`,Py=`
  vec3 facing = abs(vOut);
  float footprint = max(length(dFdx(vAt)), length(dFdy(vAt)));
  float plateTone = .5, joint = 0.;
  vec3 cabinLight = vec3(0.);
  if (vFinish.z > 0.) {
    vec2 q = facing.y > max(facing.x, facing.z) ? vAt.xz : facing.x > facing.z ? vAt.zy : vAt.xy;
    q *= vFinish.z * vec2(.58, 1.);
    float px = footprint * vFinish.z;
    float course = floor(q.y);
    q.x += .5 * mod(course, 2.) + .31 * chance(vec2(course, 7.));
    vec2 cell = floor(q);
    float split = step(.58, chance(cell + 3.1));
    q.x *= 1. + split;
    cell = floor(q) + split * 57.;
    vec2 inset = .5 - abs(fract(q) - .5);
    inset.x /= 1. + split;
    float edge = min(inset.x * 1.7, inset.y);
    joint = (1. - smoothstep(.012, .012 + px, edge)) * min(1., .05 / max(px, .0001));
    float settle = 1. - smoothstep(.22, .8, px);
    plateTone = mix(.5, chance(cell), settle);
    float lip = (1. - smoothstep(.03, .03 + px, edge)) * min(1., .05 / max(px, .0001)) - joint;
    diffuseColor.rgb *= (.8 + .4 * plateTone) * (1. - .72 * joint) + .22 * max(0., lip);
  }
  if (vFinish.w > 0. && facing.y < .5) {
    vec2 q = vec2(facing.x > facing.z ? vAt.z : vAt.x, vAt.y + .1) / vec2(.52, 1.5);
    float px = footprint / .52;
    vec2 cell = floor(q);
    float occupied = step(1. - vFinish.w, chance(vec2(floor(cell.x / 6.), cell.y)));
    vec2 pane = abs(fract(q) - .5);
    float glass = (1. - smoothstep(.29 - px * .5, .29 + px * .5, pane.x)) *
      (1. - smoothstep(.13 - px * .18, .13 + px * .18, pane.y));
    float far = smoothstep(.45, 1.3, px);
    glass = mix(glass, .14, far);
    float warmth = mix(.35 + .95 * chance(cell + 11.), .8, far);
    diffuseColor.rgb *= 1. - .8 * glass;
    cabinLight = glass * occupied * warmth * vec3(1.9, .64, .085);
  }`,Ly=`
  vec3 warm = vec3(0.);
  vec3 up = normalize(vOut);
  // Wall washers climb each terrace in scallops.
  if (vWash.y > 0.) {
    float height = max(0., vAt.y - vWash.x);
    float along = facing.x > facing.z ? vAt.z : vAt.x;
    float beam = .3 + .7 * pow(abs(cos(along * .748)), 5. / (1. + height * .5));
    warm += lampLight * vWash.y * exp(-height * .46) * beam * (1. - facing.y * facing.y);
  }
  float bay = smoothstep(9.3, 8.7, abs(vAt.x)) * smoothstep(5.6, 5.1, vAt.y);
  float within = bay * smoothstep(1., -.6, vAt.z);
  float strips = archLight(vAt.z, .55);
  if (up.y > .7) {
    float side = 8.2 - abs(vAt.x);
    warm += lampLight * within * (.12 + .9 * strips / (1. + side * side * .2) + .6 / (1. + side * side * .5));
    // The threshold catches the light that leaves the mouth.
    warm += lampLight * bay * step(-3.4, vAt.y) * smoothstep(-.5, 1.5, vAt.z) * .42 * exp(-max(0., vAt.z) * .13);
    float dx = abs(abs(vAt.x) - 4.435);
    float dz = abs(fract(vAt.z / ${hu.toFixed(5)}) - .5) * ${hu.toFixed(5)};
    float runway = step(0., vAt.z) * step(vAt.z, ${Es.toFixed(1)}) * step(-3.4, vAt.y) * step(vAt.y, -2.6);
    warm += lampLight * runway * 1.15 * exp(-(dx * dx * 1.1 + dz * dz * .55));
  } else {
    float toward = .5 + .5 * dot(up, normalize(vec3(-vAt.x, 1.5 - vAt.y, 0.) + .001));
    warm += lampLight * within * (.05 + .95 * strips) * (.25 + .75 * toward);
  }
  if (vWash.z > 0.) {
    // The honed deck mirrors the arches. Follow the ray to the first of the
    // jamb, sloped roof and ceiling planes, all of which bound a convex bay.
    vec3 ray = normalize(vAt - cameraPosition);
    ray.y = max(.004, abs(ray.y));
    ray.x += (plateTone - .5) * .02 + .0002;
    float s = sign(ray.x), x = vAt.x * s, run = ray.x * s;
    float t = min((8. - x) / run, (4. - vAt.y) / ray.y);
    t = min(t, (7.28 - x - 1.749 * (vAt.y - 1.05)) / (run + 1.749 * ray.y));
    float z = vAt.z + ray.z * t;
    float grazing = pow(1. - ray.y, 5.);
    float soft = .2 + .055 * t;
    float lines = archLight(z, soft) * .24 / soft * smoothstep(.4, -.4, z) * smoothstep(-16.4, -15., z);
    vec3 aft = vAt + ray * ((${mi.toFixed(1)} - vAt.z) / min(ray.z, -.001));
    float gate = step(z, ${mi.toFixed(1)}) * exp(-dot(aft.xy - vec2(0., 1.), aft.xy - vec2(0., 1.)) * .11);
    float mirror = (.045 + .8 * grazing) * vWash.z * (1. - .8 * joint);
    totalEmissiveRadiance += vec3(2.6, .92, .16) * mirror * (lines + gate * .3) / (1. + max(0., vAt.z) * .09);
  }
  totalEmissiveRadiance += (diffuseColor.rgb + .012) * warm * 2.6 + cabinLight;`;function Dy(i){let e=i.onBeforeCompile,t=i.customProgramCacheKey();i.onBeforeCompile=function(n,s){e.call(this,n,s),n.vertexShader=n.vertexShader.replace("void main() {",`varying vec3 vAloft;
varying vec3 vAloftOut;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
        vAloft = (modelMatrix * vec4(transformed, 1.)).xyz;
        vAloftOut = mat3(modelMatrix) * objectNormal;`),n.fragmentShader=n.fragmentShader.replace("void main() {",`varying vec3 vAloft;
varying vec3 vAloftOut;
void main() {`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 plume = normalize(vAloftOut) * (gl_FrontFacing ? 1. : -1.);
        float flood = 0.;
        for (int i = 0; i < 4; i++) {
          vec3 lamp = i < 2 ? vec3(11., 7., -9.) : vec3(33., 2., -10.);
          if (i == 1 || i == 3) lamp.x = -lamp.x;
          vec3 ray = lamp - vAloft;
          float reach = dot(ray, ray);
          flood += max(0., .1 + dot(plume, ray) / sqrt(reach)) / (1. + reach * .0125);
        }
        diffuseColor.rgb *= mix(.46, .2, smoothstep(0., 32., vAloft.y));
        totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .54, .22) * flood * 9.6;`)},i.customProgramCacheKey=()=>"floodlit "+t,i.needsUpdate=!0}function Uy(){let i=new We({vertexColors:!0});return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 finish;
        attribute vec3 wash;
        varying vec3 vAt;
        varying vec3 vOut;
        varying vec4 vFinish;
        varying vec3 vWash;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vAt = position;
        vOut = normal;
        vFinish = finish;
        vWash = wash;`),e.fragmentShader=e.fragmentShader.replace("#include <common>","#include <common>"+Iy).replace("#include <color_fragment>","#include <color_fragment>"+Py).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(vFinish.y + (plateTone - .5) * .22 + joint * .3, .08, 1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",Ly)},i}var qd=`
  uniform float seconds;
  float swell(float phase) {
    float beat = fract(phase + seconds * .56) - .5;
    return phase < 0. ? 0. : exp(-260. * beat * beat);
  }`;function Fy(i){return new ht({uniforms:{seconds:i},vertexShader:qd+`
      attribute vec3 color;
      attribute vec4 beat;
      varying vec3 vLight;
      varying vec3 vPane;
      void main() {
        vLight = mix(color, vec3(1., .86, .6), .8 * swell(beat.x));
        vPane = vec3(beat.y > .5 ? position.z : position.x, position.y * 3.7 + beat.w, beat.z);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec3 vLight;
      varying vec3 vPane;
      void main() {
        vec3 light = vLight;
        if (vPane.z > 0.) {
          float u = vPane.x / vPane.z, px = fwidth(u);
          float cell = floor(u);
          float level = fract(sin(cell * 71.7 + vPane.y * .0 + 3.) * 917.3);
          float pane = 1. - smoothstep(.36 - px * .5, .36 + px * .5, abs(fract(u) - .5));
          float dark = step(.13, level);
          light *= mix(.1 + pane * dark * (.5 + .7 * level), .56, smoothstep(.5, 1.5, px));
        }
        gl_FragColor = vec4(light, 1.);
        #include <colorspace_fragment>
      }`})}function Ny(i,e){let t=new Or;t.setAttribute("position",new be([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute("spot",new Ri(new Float32Array(i.flatMap(s=>s.slice(0,4))),4)),t.setAttribute("tint",new Ri(new Float32Array(i.flatMap(s=>s.slice(4,8))),4)),t.instanceCount=i.length;let n=new we(t,new ht({uniforms:{seconds:e},transparent:!0,depthWrite:!1,blending:Pi,vertexShader:qd+`
      attribute vec4 spot;
      attribute vec4 tint;
      varying vec2 vAcross;
      varying vec3 vLight;
      void main() {
        vec4 eye = modelViewMatrix * vec4(spot.xyz, 1.);
        float away = -eye.z;
        float size = max(spot.w, away * .0045);
        vLight = tint.rgb * (.8 + 1.1 * swell(tint.w)) * smoothstep(size * .8, size * 5., away);
        vAcross = position.xy;
        // Bring the card in front of the lamp that carries it.
        eye.xyz *= 1. - min(.6, size) / max(away, 1.);
        eye.xy += position.xy * size;
        gl_Position = away < .5 ? vec4(2., 2., 2., 1.) : projectionMatrix * eye;
      }`,fragmentShader:`
      varying vec2 vAcross;
      varying vec3 vLight;
      void main() {
        float r = dot(vAcross, vAcross);
        if (r >= 1.) discard;
        float fall = 1. - r;
        gl_FragColor = vec4(vLight * fall * fall * (.22 + .78 * exp(-r * 9.)), 1.);
        #include <colorspace_fragment>
      }`}));return n.name="Berth halos",n.frustumCulled=!1,n.renderOrder=1002,n}function By(i){let t=new Float32Array(1360),n=9281;for(let c=0;c<t.length;c++)n=Math.imul(n,1664525)+1013904223>>>0,t[c]=n/4294967296;let s=new Or;s.setAttribute("position",new be([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]),s.setAttribute("mote",new Ri(t,4)),s.instanceCount=340;let r={eye:{value:new H},trail:{value:0},strength:{value:0},pixel:{value:new ce(1,1)}},o=new we(s,new ht({uniforms:r,transparent:!0,depthWrite:!1,blending:Pi,vertexShader:`
      uniform vec3 eye;
      uniform vec2 pixel;
      uniform float trail, strength;
      attribute vec4 mote;
      varying vec3 vLight;
      varying vec2 vAcross;
      void main() {
        vec3 box = vec3(34., 20., 64.);
        vec3 at = eye + (fract(mote.xyz - eye / box) - vec3(.5, .5, .97)) * box;
        vec4 head = projectionMatrix * viewMatrix * vec4(at, 1.);
        vec4 tail = projectionMatrix * viewMatrix * vec4(at - vec3(0., 0., trail), 1.);
        vec2 path = (head.xy / head.w - tail.xy / tail.w) / pixel;
        float reach = length(path);
        path = reach > .01 ? path / reach : vec2(0., 1.);
        vec4 p = mix(tail, head, position.y);
        float size = .5 + .6 * mote.w;
        p.xy += (vec2(path.y, -path.x) * position.x + path * (position.y * 2. - 1.)) * size * pixel * p.w;
        float near = smoothstep(2.4, 6., head.w) * (1. - smoothstep(30., 58., head.w));
        vLight = mix(vec3(.62, .8, 1.), vec3(1., .72, .42), step(.5, mote.x)) *
          strength * near * (.1 + .5 * mote.w * mote.w) / (1. + reach * .03);
        vAcross = vec2(position.x, position.y);
        gl_Position = head.w < 2.4 ? vec4(2., 2., 2., 1.) : p;
      }`,fragmentShader:`
      varying vec3 vLight;
      varying vec2 vAcross;
      void main() {
        gl_FragColor = vec4(vLight * (1. - vAcross.x * vAcross.x) * (.25 + .75 * vAcross.y), 1.);
        #include <colorspace_fragment>
      }`}));o.name="Ice crystals",o.frustumCulled=!1,o.renderOrder=1003;let a=0,l=0;return o.onBeforeRender=(c,h,u)=>{let d=i.value,f=d-a;r.eye.value.setFromMatrixPosition(u.matrixWorld);let g=c.domElement;if(r.pixel.value.set(2/Math.max(1,g.width),2/Math.max(1,g.height)),f>0&&f<.5){let v=Math.max(0,l-r.eye.value.z)/f;r.trail.value+=(Math.min(.42,v*.05)-r.trail.value)*Math.min(1,f*6)}else f&&(r.trail.value=0);r.strength.value=d>0?it.smoothstep(r.eye.value.z,Es+8,Es+34):0,a=d,l=r.eye.value.z,o.material.uniformsNeedUpdate=!0},o}function kt(i){let e=[[8+i,-3.06],[8+i,-.28],[7.86+i*.96,.47],[7.28+i*.86,1.05],[2.4+i*.36,3.84+i*.92],[2.1+i*.33,3.97+i],[1.75+i*.3,4+i]];return[...e.map(([t,n])=>[-t,n]),...e.reverse()]}var cu=(i=0)=>{let e=[[13.5+i,-4.4],[13.2+i,-2.3],[10+i*.9,5.1+i*.3],[8.35+i*.6,6.75+i]];return[...e.map(([t,n])=>[-t,n]),...e.reverse()]};function yl(i,e=.84){let t=s=>Array.from({length:16},(r,o)=>{let a=(o+1)*Math.PI/8,l=o%2?s*.76537:s;return new ce(Math.cos(a)*l,Math.sin(a)*l)}),n=new Lt(t(i));return e&&n.holes.push(new fi(t(i*e).reverse())),n}function _l(i){let e=Math.max(0,Math.abs(i.x)-23),t=e/44;i.z-=e*(.17+.2*t),i.y-=.7*t*t}function Yd(i){let e=new rt;e.name="Simurgh \u2022 inbound berth",i.add(e);let t={value:0},n=Wd({color:3,finish:4,wash:3}),s=Wd({color:3,beat:4}),r=[],o=new Be,a=new H;function l(x,_){let E=x.attributes.position;for(let T=0;T<E.count;T++)_(a.fromBufferAttribute(E,T)),E.setXYZ(T,a.x,a.y,a.z);return x.computeVertexNormals(),x}function c(x,_,{at:E=[0,0,0],turn:T=0,wash:C=[0,0,0],path:D}={}){let[U,R,I,N,O]=Cy[x];T&&_.rotateZ(T),_.translate(...E),D&&l(_,D),n.push(_,{color:o.set(U).toArray(),finish:[R,I,N,O],wash:C})}let h=(x,_,E,T,C,D,U,R={})=>c(x,new Ke(_,E,T,R.cuts??1),{at:[C,D,U],...R});function u(x,_,E,T,C=.1,{point:D,...U}={}){let R=new Lt(_.map(([N,O])=>new ce(N,O))),I=new zt(R,{depth:T-C*2,bevelEnabled:C>0,bevelSize:C,bevelThickness:C,bevelOffset:-C,bevelSegments:1});if(D){let N=I.attributes.position,O=T/2-C,[z,X]=D;for(let Y=0;Y<N.count;Y++){let G=Math.min(1,Math.max(0,(N.getY(Y)-X)/(z-X)));N.setZ(Y,O+(N.getZ(Y)-O)*(.04+.96*G))}I.computeVertexNormals()}c(x,I,{at:[0,0,E-T+C],...U})}let d=(x,_,E,T,C,D,U)=>u(x,[..._,...E.slice().reverse()],T,C,D,U);function f(x,_,E,T,C,D){let U=[];for(let I=0;I<_.length-1;I++){let N=[..._[I],T],O=[..._[I+1],T],z=[...E[I],C],X=[...E[I+1],C];I*2<_.length-1?U.push(...N,...z,...O,...O,...z,...X):U.push(...N,...z,...X,...N,...X,...O)}let R=new He;R.setAttribute("position",new be(U,3)),R.computeVertexNormals(),c(x,R,D)}function g(x,_,{at:E=[0,0,0],turn:T=0,phase:C=-1,pane:D=0,aft:U=0,path:R}={}){T&&_.rotateZ(T),_.translate(...E),R&&l(_,R),s.push(_,{color:x,beat:[C,U,D,0]})}let v=(x,_,E,T,C,D,U,R={})=>g(x,new Ke(_,E,T,R.cuts??1),{at:[C,D,U],...R}),m=(x,_,E,T,C,D,U=-1)=>r.push([x,_,E,T,...C.map(R=>R*D),U]),p=new rt;p.name="Simurgh \u2022 exterior twin receivers",p.scale.setScalar(24.5),p.position.set(0,-35.6,17.2),e.add(p),xl(p,{exterior:!0});let y=new Set;p.traverse(({material:x})=>{x?.isMeshStandardMaterial&&y.add(x)});for(let x of y)Dy(x);d("hull",kt(1.5),cu(),.1,4.4,.16,{wash:[-3.6,.8,0]}),d("slate",kt(1.72),cu(-.62),.42,.5,.12,{wash:[-3.6,.6,0]}),d("brass",kt(1.42),kt(1.55),.5,.5,.03),f("hull",kt(1.42),kt(.3),.3,-1.6),d("brass",kt(.2),kt(.34),-1.5,.3,.025),d("hull",kt(.7),cu(-1.2),-1.8,15,0),g(fn,lu(kt(.86),kt(.98),-.22,-.42)),g(fn,lu(kt(.06),kt(.2),-1.46));for(let x=0;x<5;x++){let _=Xd-.16-uu*x;d("slate",kt(.05),kt(.9),_,.62,.06),d("brass",kt(0),kt(.06),_+.06,.5,.015),d("bronze",kt(.42),kt(.5),_+.04,.1,.015),g(fn,lu(kt(.08),kt(.28)),{at:[0,0,_+.07]});for(let E of ns)u("steel",[[7.35,-3],[8.6,-3],[8.6,-1.7],[7.85,-1.9]].map(([T,C])=>[E*T,C]),_+.14,.8,.05),v(fn,.34,.07,.05,E*7.8,-2.55,_+.17)}for(let x of ns){h("steel",.95,.1,15.6,x*7.55,-.42,-8.2),h("brass",.05,.06,15.6,x*7.1,.42,-8.2),v(is,.06,.07,15.4,x*7.12,-.5,-8.2,{pane:1.1,aft:1});for(let _=0;_<9;_++)h("bronze",.05,.84,.05,x*7.1,0,-.9-_*1.82)}h("hull",17.4,8.6,.4,0,.7,mi-.25);for(let x=-6;x<=6;x++)Math.abs(x)>2&&h("slate",.34,8,.3,x*1.22,.6,mi+.1);let A=(x,_,E,T,C,D)=>c(x,new zt(yl(_,E),{depth:T,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1}),{at:[0,C,D]});g(fn,new zt(yl(2.5,.93),{depth:.04,bevelEnabled:!1}),{at:[0,.95,mi+.02]}),A("lapis",2.3,0,.05,.95,mi+.02),A("brass",2.26,.94,.16,.95,mi+.06),A("brass",1.62,.92,.12,.95,mi+.1),g(is,new zt(yl(1.42,.93),{depth:.05,bevelEnabled:!1}),{at:[0,.95,mi+.12]}),A("brass",.8,.62,.1,.95,mi+.12);for(let x of ns)v(is,.07,6.4,.06,x*3.05,.5,mi+.08);u("lapis",[[-3.5,5.28],[3.5,5.28],[3.1,6.28],[-3.1,6.28]],.5,.14,.03),d("brass",[[-3.5,5.28],[-3.1,6.28],[3.1,6.28],[3.5,5.28]],[[-3.66,5.2],[-3.2,6.38],[3.2,6.38],[3.66,5.2]],.56,.16,.02);for(let x=-3;x<=3;x++){let _=x?.37:.47;c("brass",new zt(yl(_,.74),{depth:.07,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:1}),{at:[x*.86,5.78,.5]}),v(x?is:fn,.2,.2,.05,x*.86,5.78,.52,{turn:Math.PI/4})}let b=(x,_)=>_.map(([E,T])=>[x*E,T]);for(let x of ns){let _=(C,D,U,R,I,N)=>u(C,b(x,D),U,R,I,N),E=(C,D,U,R,I,N,O,z={})=>h(C,D,U,R,x*I,N,O,{...z,turn:x*(z.turn??0)});_("cabins",[[11,-4.4],[25.6,-4.4],[25.2,-1.7],[22.9,3.5],[9,3.5]],-1.5,22,.22,{wash:[-3.3,.85,0]}),_("slate",[[9.4,3.1],[23.4,3.1],[22.9,4],[9.2,4]],-1.1,22,.12),_("city",[[4.4,3.4],[20.8,3.4],[17.6,8.1],[4.4,8.1]],-5,21,.2,{wash:[4,.7,0]}),_("slate",[[4,7.8],[18.1,7.8],[17.4,8.6],[4,8.6]],-4.7,21,.12),_("cabins",[[6.4,8.2],[15.6,8.2],[13,12.2],[7.4,12.2]],-10.5,17,.2,{wash:[8.6,.8,0]}),_("slate",[[7,12],[13.4,12],[12.8,12.7],[7.3,12.7]],-10.2,17,.1);for(let[C,D,U,R]of[[13.4,16.1,4.06,-.98],[13.2,10.8,8.66,-4.58],[5.8,10.1,12.76,-10.1]])E("brass",C,.1,.12,D,U,R);for(let C=0;C<6;C++)E("slate",.5,7,.7,12.4+C*2.2,-.5,-1.4,{turn:.06+.012*C,wash:[-3.3,.7,0]});for(let C=0;C<5;C++)E("slate",.42,4.6,.6,6.4+C*2.75,5.8,-4.9,{turn:.05+.05*C,wash:[4,.6,0]});v(fn,11.4,.34,.1,x*16.6,2.2,-1.42,{pane:.62}),v(fn,10.2,.3,.1,x*11.4,7.05,-4.92,{pane:.58}),E("bronze",11.6,.07,.16,16.6,1.92,-1.36);let T={path:_l};_("hull",[[22,-4.7],[44,-4.2],[60,-3.1],[68,-2.2],[68,-1.85],[58,-1.35],[22,-.9]],-4,16,.2,{...T,wash:[-4.5,.5,0]}),_("slate",[[21,-1.2],[57,-1.62],[54,-.9],[21,-.35]],-3.6,15,.1,T),_("cabins",[[21,-.6],[48,-1],[46,.75],[21,1.6]],-5.2,12,.16,{...T,wash:[-.6,.5,0]}),_("slate",[[21,1.5],[46.5,.62],[45,1.15],[21,2.2]],-4.9,12,.08,T),_("hull",[[24,1.9],[37,1.3],[35,3.1],[25,3.9]],-7,8,.14,{...T,wash:[1.8,.5,0]}),E("hull",2.6,1.6,4,40.6,1.7,-10,T),E("slate",1.5,2.6,2.4,29.4,4.4,-11,T),E("brass",35,.09,.14,38.8,-1.35,-3.52,{...T,cuts:10,turn:-.0125}),v(fn,31,.3,.1,x*38.5,-2.35,-3.95,{path:_l,pane:.7,cuts:10,turn:x*.018}),v(fn,22,.26,.1,x*34,.42,-5.14,{path:_l,pane:.66,cuts:8,turn:x*-.03});for(let C=0;C<7;C++){let D=25+C*5.2;E("slate",.7,3-C*.16,.5,D,-2.75+C*.05,-3.8,{...T,wash:[-4.5,.7,0]})}for(let C of[31,41,51])_("keel",[[C-1.8,-4.1],[C+1.8,-4],[C+1.2,-6],[C-1.2,-6]],-5.4,5,.12,T),v(is,1.6,.12,3,x*C,-6.08,-8,{path:_l});_("slate",[[8.75,-4.1],[21.5,-4.1],[21.5,-3.3],[8.75,-3.3]],9.4,12,.12),_("keel",[[8.75,-5],[19,-5],[20.8,-4.1],[8.75,-4.1]],8.6,11,.1),E("brass",12.7,.07,.1,15.1,-3.32,9.43),v(fn,11.4,.13,.1,x*15.1,-3.72,9.43,{pane:.95}),v(is,.1,.08,9.6,x*21.3,-3.24,4.4,{pane:1.2,aft:1}),w(x*14.8,-2.55,4.6,.62,x*-.35);for(let[C,D,U,R]of[[12.4,-3,-.8,1.2],[21.4,-3,-.8,1.2],[5.2,8.9,-5,.8],[17.2,8.9,-5,.8]])v(fn,.5,.16,.3,x*C,D,U),m(x*C,D,U+.3,R,vl,.3);for(let[C,D,U]of[[21.4,5,3.4],[8.2,13.6,4],[36,3,2.6]])E("steel",.26,U,.26,C,D+U*.4,-13),v([1.5,1.35,1.1],.3,.3,.3,x*C,D+U*.9+.1,-13),m(x*C,D+U*.9+.1,-12.6,.8,[1,.9,.72],.5)}h("hull",9.6,5,14,0,5.2,-14),u("slate",[[-4.6,6.6],[4.6,6.6],[3.4,8.5],[-3.4,8.5]],-4.4,12,.14,{wash:[6.8,.6,0]}),h("keel",44,1.2,21,0,-4.4,-11.5,{wash:[-5,.3,0]}),u("keel",[[-21,-4.9],[21,-4.9],[15.5,-7.9],[-15.5,-7.9]],-2.4,18,.2,{wash:[-7.8,.35,0]}),u("city",[[-13,-7.7],[13,-7.7],[8,-11.2],[-8,-11.2]],-5,13,.2,{wash:[-11,.4,0]}),v(fn,30,.22,.1,0,-7.55,-2.36,{pane:.8}),v(is,13.6,.2,.1,0,-10.8,-4.96,{pane:.8});let M=(x,_,E,T,C,D)=>u(x,[[-_,E],[0,E+1.6],[_,E],[_*.34,E-6],[0,T],[-_*.34,E-6]],C,D,.12,{point:[-13.6,-25]});M("ivory",3.5,-10.9,-23.6,-7.4,3.4),M("brass",1.9,-10.6,-25,-7,4.2),M("lapis",.62,-11.4,-18,-6.8,4.6);for(let x of ns)for(let _=0;_<3;_++)u(_%2?"steel":"ivory",b(x,[[2.6+_*2.1,-10.6+_*.9],[4.4+_*2.2,-10+_],[6.9+_*2.5,-15.8+_*1.9],[3.8+_*2,-13.6+_*1.1]]),-8.2-_*.8,.5,.1);for(let[x,_,E,T]of[["shadow",3.2,.14,-2.93],["brass",3.12,.06,-2.84],["slate",3.03,.2,-2.72],["lapis",2.86,.1,-2.57],["steel",1.9,.08,-2.5]])c(x,new dt(_,_,E,48),{at:[0,T,-12.4]});g(is,new dt(3.06,3.06,.05,48,1,!0),{at:[0,-2.61,-12.4]}),g(Gd,new $i(1.95,2.2,48).rotateX(-Math.PI/2),{at:[0,-2.51,-12.4]}),w(0,-1.35,-12.3,1,0),h("deck",15.7,.5,54,0,Zr-.25,11,{wash:[0,0,1]}),h("keel",13.6,.5,40,0,-3.72,17.6),u("slate",[[-8.05,-3.62],[8.05,-3.62],[8.05,-2.94],[-8.05,-2.94]],Es+.45,.9,.14),v(fn,14.4,.15,.06,0,-3.27,Es+.46,{pane:.6});for(let x of ns){h("slate",.5,.3,54,x*7.72,-2.93,11),h("brass",.07,.05,54,x*7.44,-2.965,11),v(is,.1,.05,53,x*7.72,-2.765,11,{pane:2,aft:1}),h("brass",.05,.02,37,x*4.09,Zr+.004,19),h("brass",.05,.02,37,x*4.78,Zr+.004,19),h("brass",.09,.02,9.4,x*.5,Zr+.004,-5),h("hull",.8,.9,38,x*5.4,-3.95,18.6);for(let _=0;_<4;_++)h("ivory",.5,.02,2.6,x*(.95+_*.86),Zr+.004,35.6)}for(let x=0;x<7;x++)h("slate",14.6,.5,.5,0,-4.05,4+x*5.4);for(let x=0;x<8;x++)h("brass",.12,.02,1.5,0,Zr+.004,4+x*3.7);for(let x=0;x<Ml;x++){let _=(x+.5)*hu;for(let E of ns)h("bronze",.56,.05,.92,E*4.435,-2.975,_),v(fn,.42,.07,.78,E*4.435,-2.935,_,{phase:x/Ml}),m(E*4.435,-2.86,_,.8,vl,.2,x/Ml)}for(let x=0;x<Ui.pairs;x++){let _=Ui.first+x*Ui.pitch,E=_/Es;for(let T of ns){let C=T*Ui.x;c("ivory",new Ji(1).scale(.2,.62,.34),{at:[C,-3.5,_]}),c("brass",new Ji(1).scale(.5,.07,.2),{at:[C,-3.34,_]}),v(fn,.26,.08,.5,C,-2.96,_,{phase:E}),m(C,-2.92,_,.75,vl,.3,E)}}m(0,.2,-5,9,vl,.09);function w(x,_,E,T,C){let D=R=>R.scale(T,T,T).rotateY(C),U=[x,_,E];c("ivory",D(new en(1,14,9).scale(.62,.34,1.25)),{at:U}),c("lapis",D(new en(1,12,6,0,Math.PI*2,0,Math.PI/2).scale(.46,.42,.72).translate(0,.14,.2)),{at:U}),c("brass",D(new Ji(1).scale(.2,.14,1.9).translate(0,-.24,.2)),{at:U});for(let R of ns){for(let I=0;I<2;I++){let N=[],O=[],X=G=>{let q=R*(.35+(2.5-I*.5)*G),W=-.12-I*.2+.95*G*G-.5*Math.sin(G*Math.PI)*(.6+I*.3),Z=-.35-I*.4-1.1*G*G,ne=(1.15-I*.2)*(1-G)**.7+.02;return[[q,W,Z+ne],[q,W+.07*(1-G),Z],[q,W,Z-ne*.8]]};for(let G=0;G<9;G++){let q=X(G/9),W=X((G+1)/9);for(let[Z,ne,se,ue]of[[q[0],W[0],q[1],W[1]],[q[1],W[1],q[2],W[2]],[q[2],W[2],q[0],W[0]]]){let _e=R>0?[Z,ne,se,se,ne,ue]:[Z,se,ne,ne,se,ue];N.push(..._e.flat())}O.push(new H(...q[0]))}O.push(new H(...X(1)[0]));let Y=new He;Y.setAttribute("position",new be(N,3)),Y.computeVertexNormals(),c("ivory",D(Y),{at:U}),c("brass",D(new yn(new Xt(O),9,.035,4)),{at:U})}g(Gd,D(new Ke(.5,.06,.08).translate(R*.75,-.2,-1.1)),{at:U})}}let P=new we(n.build(),Uy());P.name="Berth";let L=new we(s.build(),Fy(t));L.name="Paired approach lights",e.add(P,L,Ny(r,t),By(t));function S(x){Number.isFinite(x)&&(t.value=x)}return{update:S}}function lu(i,e,t=0,n=t){let s=[];for(let o=0;o<i.length-1;o++){let[a,l,c,h]=[[...i[o],n],[...i[o+1],n],[...e[o],t],[...e[o+1],t]];s.push(...a,...l,...c,...c,...l,...h)}let r=new He;return r.setAttribute("position",new be(s,3)),r.computeVertexNormals(),r}var{clamp:ws,lerp:Pn,smoothstep:nr}=it,dn=Math.PI*2,Dn=753,tr=.64,Ln=-338,vi=(i,e,t)=>{let n=(Dn-t)/Dn;return[i*n,e*n,t]},ss=([i,e,t])=>[i*tr,(e+Ln)*tr,t*tr+Dn*(1-tr)],Oy=(i,e,t)=>{let n=(Dn-t)/Dn;return new H(i*n,(e+Ln)*n-Ln,t)},$r=[0,0,0,0],xi=[0,Ln*tr,1,1],$d=2,fu=3,du=4,zy=5,ra=0,bl=1,ky=2,Hy=3,Vy=4,Gy=5,Zd=6,Wy=7,Xy={black:[395018,.2,.55,ra],pit:[131588,0,.95,ra],well:[197638,.1,.8,bl],graphite:[1645088,.12,.58,bl],fascia:[1316122,.16,.54,bl],roll:[1053208,.14,.42,bl],deck:[1842466,.82,.36,Wy],ivory:[12033412,.04,.44,ky],lapis:[665448,.3,.2,Vy],gold:[13208124,.92,.26,ra],gilt:[15248992,.92,.2,ra],bronze:[8211494,.88,.33,ra],turned:[13670994,.9,.28,Hy],glove:[16777215,.03,.6,Gy],cuff:[396058,.04,.66,Zd],sleeve:[727621,.02,.78,Zd]};function gu(i){return i.map(e=>e.isVector3?e:new H(e[0],e[1],e[2]??0))}function oa(i,e){let t=new Xt(gu(i),!1,"centripetal");return Array.from({length:e+1},(n,s)=>t.getPoint(s/e))}function El(i,e){let[,[t,n]]=i,s=new Xt(gu([[-t,n],...i]),!1,"centripetal"),r=1/i.length;return Array.from({length:e+1},(o,a)=>s.getPoint(Pn(r,1,a/e)))}function In(i,e){return i.map((t,n)=>{let s=i[Math.max(0,n-1)],r=i[Math.min(i.length-1,n+1)],o=r.x-s.x,a=r.y-s.y,l=Math.hypot(o,a)||1;return new H(t.x+a/l*e,t.y-o/l*e,t.z)})}var _n=(i,e)=>i.map((t,n)=>new H(...vi(t.x,t.y,typeof e=="function"?e(n/(i.length-1)):e)));function qy(){let i=[];function e(c,h,{rig:u=$r,twin:d=!0,shade:f,seam:g,axis:v}={}){h.index||h.setIndex(Array.from({length:h.attributes.position.count},(m,p)=>p)),i.push({skin:Xy[c],geometry:h,rig:u,twin:d,shade:f,seam:g,axis:v})}function t(c,h,u={}){let d=h[0].length,f=[],g=new He;g.setAttribute("position",new be(h.flat().flatMap(v=>v.isVector3?v.toArray():v),3));for(let v=0;v<h.length-1;v++)for(let m=0;m<d-1;m++){let p=v*d+m;f.push(p,p+1,p+d,p+d,p+1,p+d+1)}g.setIndex(f),u.outward||Zy(g),g.computeVertexNormals(),u.loop&&Jy(g,h.length,d),e(c,g,u)}function n(c,h,u,d,f){t(c,d.map(([g,v])=>h.map((m,p)=>vi(Pn(m.x,u[p].x,g),Pn(m.y,u[p].y,g),v))),f)}function s(c,h,u,d={}){let f=new Xt(gu(h),!!d.closed,"centripetal"),g=d.steps??(h.length>24?h.length:h.length*4);e(c,new yn(f,g,u,d.sides??7,!!d.closed),d)}function r(c,h,u,d){let f=new Lt(h.map(v=>new ce(v.x??v[0],v.y??v[1]))),g=new Ki(f,1);pu(g,(v,m)=>vi(v,m,u)),e(c,g,d)}function o(c,h,u,d,f,g){let v=new Lt(h.map(p=>new ce(p.x??p[0],p.y??p[1]))),m=new zt(v,{depth:d,bevelEnabled:!0,bevelSegments:2,bevelSize:f,bevelThickness:f,bevelOffset:-f});pu(m,(p,y,A)=>vi(p,y,u-d-f+A)),m.computeVertexNormals(),e(c,m,g)}function a(c,h,u,d,f,g={}){let v=new $n(f.map(([p,y])=>new ce(p,y)),g.sides??48);if(v.rotateX(Math.PI/2),g.knurl){let p=v.attributes.position;for(let y=0;y<p.count;y++){let A=1+(Math.floor(y/f.length)%2?g.knurl:0);p.setXY(y,p.getX(y)*A,p.getY(y)*A)}v.computeVertexNormals()}let m=(Dn-d)/Dn;v.translate(h*m,u*m,d),e(c,v,{...g,axis:[h*m,u*m]})}function l(){let c=i.flatMap(m=>m.twin?[m,{...m,port:!0}]:[m]),h=c.reduce((m,{geometry:p})=>m+p.attributes.position.count,0),u={position:new Float32Array(h*3),normal:new Float32Array(h*3),uv:new Float32Array(h*2),color:new Float32Array(h*3),finish:new Float32Array(h*4),rig:new Float32Array(h*4)},d=[],f=new Be,g=0;for(let{skin:m,geometry:p,rig:y,port:A,shade:b,seam:M,axis:w}of c){let{position:P,normal:L}=p.attributes,S=A?-1:1;f.set(m[0]);let x=y.length>4;for(let E=0;E<P.count;E++){let T=g+E,C=P.getX(E),D=P.getY(E),U=P.getZ(E),R=T*2,I=T*3,N=T*4,O=b?b[E]:1;u.position[I]=C*S,u.position[I+1]=D,u.position[I+2]=U,u.normal[I]=L.getX(E)*S,u.normal[I+1]=L.getY(E),u.normal[I+2]=L.getZ(E);let z=Dn/(Dn-U)/95;u.uv[R]=w?(C-w[0])/20:C*S*z,u.uv[R+1]=w?(D-w[1])/20:D*z,u.color[I]=f.r*O,u.color[I+1]=f.g*O,u.color[I+2]=f.b*O,u.finish[N]=m[1],u.finish[N+1]=m[2],u.finish[N+2]=m[3],u.finish[N+3]=M?M[E]:99;for(let X=0;X<4;X++)u.rig[N+X]=y[x?E*4+X:X]}let _=p.index.array;for(let E=0;E<_.length;E+=3){let T=g+_[E],C=g+_[E+(A?2:1)],D=g+_[E+(A?1:2)];Yy(u,T,C,D)&&d.push(T,C,D)}g+=P.count}for(let{geometry:m}of i)m.dispose();let v=new He;for(let[m,p]of Object.entries(u))v.setAttribute(m,new ot(p,p.length/h));return v.setIndex(d),v}return{add:e,grid:t,sheet:n,bead:s,polygon:r,plaque:o,lathe:a,finish:l}}function pu(i,e){let t=i.attributes.position;for(let n=0;n<t.count;n++)t.setXYZ(n,...e(t.getX(n),t.getY(n),t.getZ(n)))}function mu(i,e,t,n,s,r,o,a,l){let c=n-i,h=s-e,u=r-t,d=o-i,f=a-e,g=l-t;return(h*g-u*f)*-i+(u*d-c*g)*-e+(c*f-h*d)*(Dn-t)}var jn=new Float64Array(9);function Yy({position:i,rig:e},t,n,s){let r=t*3,o=n*3,a=s*3;if(mu(i[r],i[r+1],i[r+2],i[o],i[o+1],i[o+2],i[a],i[a+1],i[a+2])>0)return!0;if(!e[t*4+3]&&!e[s*4+3])return!1;for(let l=-.25;l<.3;l+=.5){for(let c=0;c<3;c++){let h=c===0?t:c===1?n:s,u=l*e[h*4+3],d=Math.cos(u),f=Math.sin(u),g=e[h*4],v=e[h*4+1],m=i[h*3]-g,p=i[h*3+1]-v;jn[c*3]=g+m*d-p*f,jn[c*3+1]=v+m*f+p*d,jn[c*3+2]=i[h*3+2]}if(mu(jn[0],jn[1],jn[2],jn[3],jn[4],jn[5],jn[6],jn[7],jn[8])>0)return!0}return!1}function Zy(i){let e=i.attributes.position.array,t=i.index.array,n=0;for(let s=0;s<t.length;s+=3){let r=t[s]*3,o=t[s+1]*3,a=t[s+2]*3;n+=mu(e[r],e[r+1],e[r+2],e[o],e[o+1],e[o+2],e[a],e[a+1],e[a+2])}if(n<0)for(let s=0;s<t.length;s+=3)[t[s],t[s+1]]=[t[s+1],t[s]]}function Jy(i,e,t){let n=i.attributes.normal;for(let s=0;s<e;s++){let r=s*t,o=r+t-1,a=n.getX(r)+n.getX(o),l=n.getY(r)+n.getY(o),c=n.getZ(r)+n.getZ(o),h=Math.hypot(a,l,c)||1;n.setXYZ(r,a/h,l/h,c/h),n.setXYZ(o,a/h,l/h,c/h)}}function $y(){let t=new Uint8Array(262144),n=314,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=h=>Array.from({length:h*h},()=>[s(),s()]),o=r(9),a=r(40);function l(h,u,d,f){let g=d*u/256,v=f*u/256,m=Math.floor(g),p=Math.floor(v),y=9,A=9;for(let b=-1;b<=1;b++)for(let M=-1;M<=1;M++){let[w,P]=h[(p+b+u)%u*u+(m+M+u)%u],L=m+M+w-g,S=p+b+P-v,x=Math.sqrt(L*L+S*S);x<y?(A=y,y=x):x<A&&(A=x)}return A-y}for(let h=0;h<256;h++)for(let u=0;u<256;u++){let d=(h*256+u)*4;t[d]=255*nr(l(a,40,u,h),0,.5),t[d+1]=255*nr(l(o,9,u,h),.01,.06),t[d+2]=128+90*Math.sin(u*dn/8)*Math.cos(h*dn/8)+36*(s()-.5),t[d+3]=s()>.994?255:0}let c=new Vt(t,256,256);return c.wrapS=c.wrapT=At,c.magFilter=xt,c.minFilter=Rt,c.anisotropy=4,c.generateMipmaps=!0,c.needsUpdate=!0,c}var Kd=`
  attribute vec4 rig;
  uniform float turns[6];
  vec2 swing(vec2 p) {
    float a = turns[int(rig.z + .5)] * rig.w, c = cos(a), s = sin(a);
    return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  }`;function Ky(i){let e=new We({vertexColors:!0,envMapIntensity:.55});return e.defines.USE_UV="",e.onBeforeCompile=t=>{Object.assign(t.uniforms,i),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
        ${Kd}
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec4 vPlace;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        objectNormal.xy = swing(objectNormal.xy);`).replace("#include <begin_vertex>",`#include <begin_vertex>
        transformed.xy = rig.xy + swing(transformed.xy - rig.xy);
        vFinish = finish;
        vPlace = vec4(position, rig.w);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D hide;
        uniform vec3 lampColour;
        uniform vec4 beacon;
        varying vec4 vFinish;
        varying vec4 vPlace;
        // The shared room environment, fitted to its two softest levels. The cabin
        // covers half the screen, where looking it up per pixel is the largest cost.
        float room(vec3 d) {
          return max(.35, 1.04 + .02 * d.x + .706 * d.y + .439 * d.z + .297 * d.y * d.y - .48 * d.x * d.x);
        }
        // What polished parts see: a dark cabin behind the seat, and ahead a
        // black sky over the limb, warm to port where the Sun is.
        vec3 sunrise(vec3 r, float rough) {
          float ahead = smoothstep(.15, -.35, r.z);
          float west = smoothstep(.35, -.75, r.x);
          float lobe = exp((dot(r, vec3(-.482, .115, -.868)) - 1.) * mix(150., 10., rough));
          float limb = exp(-abs(r.y - .06) * mix(26., 7., rough));
          float open = smoothstep(-.12, .5, r.y);
          float passing = exp((dot(vec3(abs(r.x), r.y, r.z), beacon.xyz) - 1.) * mix(90., 12., rough)) * beacon.w;
          return vec3(4.2, 1.75, .55) * lobe * mix(2.2, .8, rough) + vec3(4.6, 2.2, .6) * passing +
            ahead * (limb * mix(vec3(.1, .3, .78), vec3(1.15, .5, .19), west) + open * mix(vec3(.05, .08, .15), vec3(.3, .17, .1), west));
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        float kind = floor(vFinish.z + .5);
        vec4 grain = texture2D(hide, vUv * .92);
        float rise = 0., sheen = vFinish.y, metal = vFinish.x;
        if (kind == 1.) {
          rise = grain.r * .14;
          diffuseColor.rgb *= .84 + .2 * grain.r;
          sheen += .1 * (1. - grain.r);
        } else if (kind == 2.) {
          vec4 broad = texture2D(hide, vUv * .52);
          rise = broad.g * .4 + grain.r * .05;
          diffuseColor.rgb *= mix(vec3(.52, .42, .35), vec3(1.), broad.g) * (.93 + .09 * grain.r);
          sheen += .22 * (1. - broad.g);
        } else if (kind == 3.) {
          // Concentric tool marks spread the highlight into opposed fans.
          float a = atan(vUv.y, vUv.x), r = length(vUv);
          float fan = .5 + .5 * cos(2. * a + 1.1);
          diffuseColor.rgb *= .62 + .75 * fan * fan + .05 * sin(r * 150.) * step(fwidth(r) * 150., 2.);
        } else if (kind == 4.) {
          vec4 cloud = texture2D(hide, vUv * .13 + .2);
          float vein = (1. - texture2D(hide, vUv * .31 + .06 * cloud.r).g) * cloud.r;
          diffuseColor.rgb *= .6 + .45 * cloud.r + .2 * grain.r;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .4, .14), max(smoothstep(.15, .5, grain.a) * .7, vein * .3));
        } else if (kind == 7.) {
          float worn = texture2D(hide, vUv * vec2(.05, 1.1)).r * .6 + texture2D(hide, vUv * vec2(.03, .31) + .4).r * .4;
          sheen += .22 * (.62 - worn);
          diffuseColor.rgb *= .72 + .4 * worn;
          rise = .035 * worn;
        } else if (kind == 5.) {
          float s = vFinish.w, px = fwidth(s) + .0001;
          grain = texture2D(hide, vUv * 1.7);
          float pale = smoothstep(-px, px, s);
          diffuseColor.rgb *= mix(vec3(.012, .012, .017), vec3(.5, .4, .3), pale) * (.8 + .28 * grain.r);
          float stitch = step(.38, fract((vUv.x + vUv.y) * 17.)) * (1. - smoothstep(.45, .45 + px, abs(s - 4.6)));
          float cord = 1. - smoothstep(1.25, 1.25 + px, abs(s));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .37, .13) * vColor, max(cord, stitch * .7));
          metal = .72 * cord;
          sheen = mix(sheen, .32, cord);
          rise = grain.r * mix(.24, .12, pale) + .9 * (1. - smoothstep(0., 2.4, abs(s))) + .25 * smoothstep(1.2, 4., abs(s));
        } else if (kind == 6.) {
          float s = vFinish.w, px = fwidth(s) + .0001;
          rise = grain.b * .12;
          diffuseColor.rgb *= .82 + .32 * grain.b;
          float cord = 1. - smoothstep(1., 1. + px, abs(abs(s) - 3.4));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .37, .13), cord);
          metal = mix(metal, .7, cord);
          rise += cord * .5;
        }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(sheen, .08, 1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor = metal;").replace("#include <normal_fragment_maps>",`
        {
          vec3 sx = dFdx(-vViewPosition) * 1000., sy = dFdy(-vViewPosition) * 1000.;
          vec3 across = cross(sy, normal), down = cross(normal, sx);
          float det = dot(sx, across);
          vec3 slope = sign(det) * (dFdx(rise) * across + dFdy(rise) * down);
          normal = normalize(abs(det) * normal - slope * 1.15);
        }`).replace("#include <lights_fragment_maps>",`
        #ifdef USE_ENVMAP
          iblIrradiance += PI * envMapIntensity * room(geometryNormal);
          radiance += envMapIntensity * room(reflect(-geometryViewDir, geometryNormal));
        #endif`).replace("#include <aomap_fragment>",`
        // Daylight comes in over the glareshield, so faces turned towards the
        // seat stand in the shade of the cabin and the footwell is dark.
        float exposed = mix(.2, 1.05, smoothstep(-.3, .85, normal.y - .25 * normal.x));
        exposed *= vPlace.w == 0. ? mix(.42, 1., smoothstep(-460., -150., vPlace.y)) : 1.;
        reflectedLight.indirectDiffuse *= exposed;
        reflectedLight.indirectSpecular *= exposed;
        // Low sun skims the glareshield as a warm sheen. It never reaches the
        // throats of the dials, which take their light from the face below.
        if (kind == 7.) reflectedLight.directSpecular *= vec3(.62, .4, .24);
        reflectedLight.directSpecular *= 1. - throat;
        reflectedLight.indirectSpecular *= 1. - throat;`).replace("#include <emissivemap_fragment>",`
        vec3 toEye = normalize(vViewPosition);
        vec3 bounce = reflect(-toEye, normal);
        vec3 tint = mix(vec3(.045), diffuseColor.rgb, metalnessFactor);
        float graze = pow(1. - clamp(dot(normal, toEye), 0., 1.), 5.);
        totalEmissiveRadiance += sunrise(bounce, roughnessFactor) * (tint + (1. - tint) * graze * (1. - roughnessFactor) * .32);
        float throat = step(.9, vFinish.y);
        totalEmissiveRadiance += throat * vec3(.05, .026, .009) * smoothstep(16., 0., vPlace.z);
        if (vPlace.w == 0. && vPlace.z < 30. && throat == 0.) {
          vec2 p = vec2(abs(vPlace.x), vPlace.y);
          float light = exp(-max(0., length(vPlace.xy - vec2(0., -206.)) - 64.) * .1) * .8;
          light += exp(-max(0., length(p - vec2(149., -214.)) - 52.) * .1) * .7;
          light += exp(-max(0., length(p - vec2(295., -228.)) - 29.) * .12) * .6;
          vec3 lit = (diffuseColor.rgb + .006) * (1. - .86 * metalnessFactor);
          totalEmissiveRadiance += lit * vec3(1., .5, .17) * light * 1.7;
          float row = max(0., length(vec2(max(0., abs(p.x - 403.) - 28.), p.y + 322.)) - 9.);
          totalEmissiveRadiance += (lit + .004) * lampColour * exp(-row * .11) * 2.6;
        }`)},e}function xu(i,e,t,n,s,r){let o=[],a=[];for(let c=0;c<8;c++){let h=c*dn/8+Math.PI/2,u=t*(c%2?.62:1),d=(p,y,A)=>s(y*Math.cos(p),y*Math.sin(p),A),f=d(0,0,n),g=d(h,u,n*.1),v=d(h-dn/16,t*.25,n*.1),m=d(h+dn/16,t*.25,n*.1);o.push(...f,...v,...g,...f,...g,...m),a.push(.5,.5,.5,1.1,1.1,1.1)}let l=new He;l.setAttribute("position",new be(o,3)),l.computeVertexNormals(),i.add(e,l,{rig:r,shade:a,twin:r!==xi})}var jy=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],Qy=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],e_=[[0,-127],[150,-134],[267,-150],[345,-170],[395,-195],[448,-232],[560,-250],[660,-266],[770,-300],[900,-362],[1300,-560]],t_=[[0,-140],[150,-147],[262,-163],[338,-184],[388,-210],[442,-247],[545,-264],[628,-282],[700,-324],[775,-412],[1010,-800]],n_=[[0,-297],[70,-298],[200,-300],[252,-306],[330,-356],[420,-372],[490,-402],[560,-472],[640,-600],[800,-960]],i_=[[1062,1010],[954,558],[884,294],[816,78],[766,-46],[750,-96],[757,-138],[788,-176],[846,-201],[930,-219],[1170,-292],[1890,-345]];function s_(i){let{sheet:e,bead:t,polygon:n,plaque:s,lathe:r,grid:o}=i,a=El(jy,72),l=El(e_,72),c=El(t_,72),h=El(n_,60),u=a.map((S,x)=>S.clone().lerp(l[x],.34)),d=a.map((S,x)=>S.clone().lerp(l[x],.86));e("roll",a,u,[[-.02,-128],[.25,-112],[.7,-104],[1,-108]]),e("deck",u,d,[[0,-106],[1,-20]]),e("roll",d,l,[[0,-20],[.4,-8],[1,-10]]),t("gilt",_n(a,-122),2.6),t("bronze",_n(u,-105),1.7),t("bronze",_n(d,-18),1.3);let f=[[402,-140],[418,-142],[424,-226],[452,-231]];e("graphite",oa([f[0],f[2]],4),oa([f[1],f[3]],4),[[0,-40],[.12,-26],[.88,-26],[1,-40]]),e("ivory",l,c,[[0,-8],[.1,2],[.3,8],[.6,10],[.85,6],[1,-2]]),t("gilt",_n(l,-4),1.9),t("gilt",_n(c,3),2.3),e("black",c,In(c,7),[[0,0],[1,0]]),t("bronze",_n(In(c,8),1),1.4),n("fascia",[...c,...h.slice().reverse()],-.5),e("roll",In(h,-5),In(h,5),[[0,0],[.3,7],[.7,6],[1,-6]]),t("bronze",_n(In(h,-7),1),1),n("well",[...h,new H(800,-1400),new H(0,-1400)],-46);for(let S of[96,142,188])s("black",[[S,-318],[S+30,-319],[S+34,-900],[S+2,-900]],-30,8,2);let g=oa(Qy,56),v=oa(i_,72),m=25,p=S=>x=>Pn(-160,S,nr(x,.13,.38));n("fascia",[...g,...v.slice(0,50),new H(900,-232),new H(690,-186),new H(534,-159)],-150),t("gilt",_n(In(g,1.6),p(-26)),2.7),t("bronze",_n(In(g,6),p(-29)),2);let y=In(g,5).slice(m),A=In(g,28).slice(m);e("ivory",y,A,[[0,-30],[.12,-20],[.45,-14],[.8,-17],[1,-26]]),t("bronze",_n(A,-23),2.2),t("gold",_n([y[0],y[0].clone().lerp(A[0],.5),A[0]],-16),2,{steps:8}),t("gold",_n(In(g,34).slice(m),-30),1.2),e("gold",v,In(v,15),[[0,-34],[.15,-22],[.5,-18],[.85,-24],[1,-34]]),t("gilt",_n(In(v,1),-24),2.4),t("bronze",_n(In(v,18),-30),2.6);let b=[...In(g,11).slice(9,21),new H(683,-128),new H(677,-171),new H(628,-162)];s("lapis",b,-26,5,2),t("gold",_n(b,-25),1.9,{closed:!0,steps:96}),t("black",((S,x,_,E,T=9)=>[[S+T,_],[x-T,_],[x,_+T],[x,E-T],[x-T,E],[S+T,E],[S,E-T],[S,_+T]])(81,217,-286,-157).map(([S,x])=>[S,x,.4]),1.5,{closed:!0,steps:64,sides:5}),t("bronze",[[74,-290,.4],[222,-291,.4],[330,-290,.4]],.8,{sides:5});for(let[S,x]of[[70,-160],[70,-262],[92,-167],[206,-172],[92,-275],[206,-275],[326,-262],[470,-272],[646,-300]])w(S,x);function w(S,x){r("bronze",S,x,0,[[5,0],[4.6,1.8],[3.4,2.2],[3.1,1.2],[0,1.2]],{sides:14})}let P=[[552,-386],[610,-395],[668,-422],[730,-468],[820,-560],[664,-560],[602,-474],[546,-398]];s("lapis",P,5,6,3),t("gold",P.map(([S,x])=>[S,x,4]),2.6,{closed:!0,steps:64}),xu(i,"gilt",17,4,(S,x,_)=>vi(640+S,-440+x,6+_),$r);let L=[[356,-292],[560,-289],[574,-296],[628,-370],[620,-380],[596,-379],[460,-360],[362,-347],[340,-328],[340,-308]];s("fascia",L,5,5,2),t("gold",L.map(([S,x])=>[S,x,5]),2.2,{closed:!0,steps:72}),t("black",[[449,-295,5.2],[462,-357,5.2]],1.2,{sides:5});for(let S of[374,403,432])r("gold",S,-322,5,[[13,0],[12.4,4],[10.6,5.6],[9.2,4.4],[9,0]],{sides:32});for(let[S,x,_]of[[368,-251,0],[493,-318,5],[555,-331,5]])r("black",S,x,_,[[25,0],[24,2.4],[0,2.6]],{sides:36}),r("bronze",S,x,_,[[21.5,2],[20.5,13],[18.6,15.5]],{sides:72,knurl:.035}),r("gilt",S,x,_,[[18.6,15.2],[18,17.4],[16.4,17.8],[16,16.8]],{sides:40}),r("turned",S,x,_,[[16,16.8],[0,17]],{sides:40}),o("black",[[[S-1.2,x+7,_+17.4],[S+1.2,x+7,_+17.4]],[[S-1.2,x+15,_+17.4],[S+1.2,x+15,_+17.4]]]);for(let[S,x,_,E]of[[0,-206,61,!1],[149,-214,48,!0],[293,-226,25,!0]]){let T=_>30?1:.7,C={sides:_>30?72:40,twin:E};r("black",S,x,0,[[_+13*T,0],[_+11*T,3*T],[_+8.5*T,3.4*T]],C),r("bronze",S,x,0,[[_+9*T,3*T],[_+7.6*T,13*T]],C),r("gilt",S,x,0,[[_+7.6*T,13*T],[_+6*T,16*T],[_+3.4*T,16.6*T],[_+1.4*T,14.6*T]],C),r("pit",S,x,0,[[_+1.4*T,14.6*T],[_-.4,1.2]],C)}for(let S of[-149,149])r("gilt",S,-214,0,[[5,3],[5,9],[3.6,11],[0,11.4]],{sides:20,twin:!1})}var er=(i,e,t)=>{let n=t-Math.abs(i-e),s=i<e?i:e;return n>0?s-n*n/t*.25:s},gi={x:283,y:14,radius:22,along:[-.25,.968],out:[.968,.25]},Jr=[[336,-34,56],[366,-68,82],[404,-108,118],[478,-184,196],[640,-352,330]].map(i=>Oy(...i));function jd(){let i=(b,M,w)=>{let P=M*Math.PI/180,L=Math.cos(P)*w;return[gi.x+gi.along[0]*b+gi.out[0]*L,gi.y+gi.along[1]*b+gi.out[1]*L,Math.sin(P)*w]},e=b=>{let M=[];for(let w=0;w<b.length-1;w++)M.push([...b[w],...b[w+1]]);return M},t=Jr[0].toArray(),n=Jr[1].toArray(),s=[],r=[],o=[[31,12.4],[9.5,12.8],[-12,12.2],[-32,10.6]];for(let[b,M]of o){let w=gi.radius+M-1.4,P=b*.12,L=i(b+P,6,w+9);r.push(e([[...L,M+1.6],[...i(b,-42,w+5),M+.6],[...i(b-1,-92,w),M-.2],[...i(b-3,-140,w),M+.5],[...i(b-4,-180,w-.5),M-.6],[...i(b-5,-214,w-1),M-1.4]])),s.push([...L,M+3.5,Pn(t[0],L[0],.12),Pn(t[1],L[1],.25),t[2]-6,27])}s.push([...t,33,...n,41]);let[a,l,c,h,u]=[[326,-26,50],[306,4,45],[276,31,41],[252,39,36],[232,37,23]],d=e([[...a,24],[...l,19.5],[...c,17],[...h,15],[...u,14.2]]),f=b=>b.map(([M,w,P,L,S,x,_,E])=>{let T=S-M,C=x-w,D=_-P;return{ax:M,ay:w,az:P,ar:L,ux:T,uy:C,uz:D,k:1/(T*T+C*C+D*D),dr:E-L}}),g=(b,M,w,P)=>{let L=M-b.ax,S=w-b.ay,x=P-b.az,_=(L*b.ux+S*b.uy+x*b.uz)*b.k;_=_<0?0:_>1?1:_;let E=L-b.ux*_,T=S-b.uy*_,C=x-b.uz*_;return Math.sqrt(E*E+T*T+C*C)-b.ar-b.dr*_},v=f(s),m=f(d),p=r.map(f),y=Jr[1].clone().sub(Jr[0]).normalize(),A=y.dot(Jr[1])+6;return(b,M,w)=>{let P=1e3,L=1e3,S=1e3;for(let T of v)P=er(P,g(T,b,M,w),11);let x=y.x*b+y.y*M+y.z*w-A;x>-56&&(P+=1.5*nr(x,-56,-36)*Math.sin(x*.52+Math.sin(M*.06)*1.3));for(let T of m)L=er(L,g(T,b,M,w),5);let _=(b-gi.x)*gi.along[0]+(M-gi.y)*gi.along[1],E=Math.min(P,L);for(let T=0;T<4;T++){if(Math.abs(_-o[T][0])-o[T][1]-14>E)continue;let C=p[T],D=1e3;for(let U of C)D=er(D,g(U,b,M,w),4);S=er(S,D,1.6)}return Math.max(er(er(P,S,4.5),er(P,L,12),1),x)}}function r_(i,[e,t,n],[s,r,o],a){let l=Math.ceil((s-e)/a)+1,c=Math.ceil((r-t)/a)+1,h=Math.ceil((o-n)/a)+1,u=new Float32Array(l*c*h),d=new Int32Array(l*c*h).fill(-1),f=4,g=f*a*.9+7,v=[1,l,l*c];for(let b=0;b<h;b+=f)for(let M=0;M<c;M+=f)for(let w=0;w<l;w+=f){let P=(f-1)/2*a,L=i(e+w*a+P,t+M*a+P,n+b*a+P),S=Math.abs(L)>g;for(let x=b;x<Math.min(b+f,h);x++)for(let _=M;_<Math.min(M+f,c);_++)for(let E=w;E<Math.min(w+f,l);E++)u[E+l*(_+c*x)]=S?L:i(e+E*a,t+_*a,n+x*a)}let m=[],p=[],y=[],A=1.1;for(let b=0;b<h-1;b++)for(let M=0;M<c-1;M++)for(let w=0;w<l-1;w++){let P=w+l*(M+c*b),L=0;for(let O=0;O<8;O++)u[P+(O&1)+l*(O>>1&1)+l*c*(O>>2)]<0&&L++;if(L===0||L===8)continue;let S=[0,0,0],x=0;for(let O=0;O<3;O++)for(let z=0;z<4;z++){let X=(O+1)%3,Y=(O+2)%3,G=P+(z&1)*v[X]+(z>>1)*v[Y],q=u[G],W=u[G+v[O]];q<0!=W<0&&(S[O]+=q/(q-W),S[X]+=z&1,S[Y]+=z>>1,x++)}let[_,E,T]=S,C=e+(w+_/x)*a,D=t+(M+E/x)*a,U=n+(b+T/x)*a,R=0,I=0,N=0;for(let O=0;O<2;O++){let z=i(C+A,D-A,U-A),X=i(C-A,D-A,U+A),Y=i(C-A,D+A,U-A),G=i(C+A,D+A,U+A);R=z-X-Y+G,I=Y+G-z-X,N=X+G-z-Y;let q=Math.sqrt(R*R+I*I+N*N)||1;if(R/=q,I/=q,N/=q,O)break;let W=ws((z+X+Y+G)/4,-a,a)*.8;C-=R*W,D-=I*W,U-=N*W}d[P]=m.length/3,m.push(C,D,U),p.push(R,I,N)}for(let b=1;b<h-1;b++)for(let M=1;M<c-1;M++)for(let w=1;w<l-1;w++){let P=w+l*(M+c*b),L=u[P]<0;for(let S=0;S<3;S++){if(L===u[P+v[S]]<0)continue;let x=v[(S+1)%3],_=v[(S+2)%3],E=d[P],T=d[P-x],C=d[P-x-_],D=d[P-_];L?y.push(E,T,C,E,C,D):y.push(E,C,T,E,D,C)}}return{position:m,normal:p,index:y}}function Jd(i,e,t){let n=1e6,s=!1;for(let r=0,o=i.length-1;r<i.length;o=r++){let[a,l]=i[r],[c,h]=i[o],u=c-a,d=h-l,f=ws(((e-a)*u+(t-l)*d)/(u*u+d*d),0,1);n=Math.min(n,Math.hypot(e-a-u*f,t-l-d*f)),l>t!=h>t&&e<u*(t-l)/d+a&&(s=!s)}return s?n:-n}function o_(i){let e=jd(),t=[[288,44],[312,36],[336,16],[360,1],[392,-12],[470,-30],[440,-150],[286,-150],[296,-92],[309,-44],[307,-8],[297,20]],n=[[272,92],[250,92],[242,-8],[266,-8]],s=r_(e,[206,-100,-52],[396,92,124],3.9),r=s.position.length/3,o=new Float32Array(r),a=new Float32Array(r),l=[];for(let M=0;M<r;M++){let w=s.position[M*3],P=s.position[M*3+1],L=s.position[M*3+2],S=s.normal[M*3],x=s.normal[M*3+1],_=s.normal[M*3+2],E=Dn/(Dn-L);a[M]=Math.max(Jd(t,w*E,(P+Ln)*E-Ln),L>34?Jd(n,w*E,(P+Ln)*E-Ln):-99);let T=ws(Math.min(e(w+S*9,P+x*9,L+_*9),c_(w+S*9,P+x*9,L+_*9)+3)/9,0,1);o[M]=.26+.8*T,l.push(...ss([w,P,L]))}let c=new He;c.setAttribute("position",new be(l,3)),c.setAttribute("normal",new be(s.normal,3)),c.setIndex(s.index),i.add("glove",c,{rig:xi,shade:o,seam:a});let h=new Xt(Jr,!1,"centripetal"),u=h.getLength(),d=.25,f=M=>{let w=ws(d+M,0,1),P=h.getPoint(w),L=h.getTangent(w),S=new H(-.12,.8,.6).addScaledVector(L,-L.dot(new H(-.12,.8,.6))).normalize();return{centre:P,tangent:L,up:S,across:new H().crossVectors(L,S)}},g=({centre:M,up:w,across:P},L,S)=>M.clone().addScaledVector(w,Math.cos(L)*S).addScaledVector(P,Math.sin(L)*S),v=M=>1-.72*nr(M,.38,.75);function m(M,w,P,L,S){let x=[],_=[],E=[],T=[];for(let C of w){let D=f(C);x.push(Array.from({length:L+1},(U,R)=>{let I=R/L*dn,N=P(C,I),O=Math.atan2(Math.sin(I-.62),Math.cos(I-.62));return _.push(S?O*N+5*Math.sin(C*11):99),T.push(S?S(C,I):1),E.push(0,Ln*tr,1,v(C)),ss(g(D,I,N).toArray())}))}i.grid(M,x,{outward:!0,loop:!0,rig:new Float32Array(E),seam:_,shade:T})}let p=(M,w,P)=>Array.from({length:P+1},(L,S)=>Pn(M,w,S/P)),y=.31,A=M=>43.5+40*M;m("cuff",p(-.012,y+.01,8),M=>A(M)+1.1*Math.sin(Math.PI*ws(M/y,0,1)),44);for(let M of[0,y]){let w=f(M);i.bead("gold",Array.from({length:36},(P,L)=>ss(g(w,L/36*dn,A(M)+1).toArray())),1.9,{closed:!0,steps:60,rig:xi})}xu(i,"gilt",23,1.6,(M,w,P)=>{let L=y*.5-w/u,S=f(L);return ss(g(S,.1-M/49,A(L)+1.3+P).toArray())},xi);let b=(M,w)=>{let P=(M-y)*34;return 3*Math.sin(P*.72+2*w)*Math.sin(P*.31+w+.8)+2.3*Math.sin(P*1.5-3*w+1.2*Math.sin(w))+1.4*Math.sin(P*2.6+w)};m("sleeve",p(y,.8,36),(M,w)=>{let P=nr(M,y,y+.08);return A(y)-1.5+7*P+40*(M-y)+P*b(M,w)},56,(M,w)=>ws(.74+.06*b(M,w),.34,1.15))}var a_=[[34,-16],[70,-25],[110,-29],[160,-32],[210,-38],[250,-47],[276,-44],[289,-24],[287,2],[279,32],[270,58],[264,76]],Ss=[15,15,15.5,16,17,20,24,25,23,22,22,21.5],Fi=oa(a_,88);function c_(i,e,t){let n=1e3;for(let s=0;s<Fi.length;s+=2){let r=s/(Fi.length-1)*(Ss.length-1),o=Math.min(Math.floor(r),Ss.length-2),a=i-Fi[s].x,l=e-Fi[s].y,c=t*1.12;n=Math.min(n,Math.sqrt(a*a+l*l+c*c)-Pn(Ss[o],Ss[o+1],r-o))}return n}function l_(i){let e=jd(),t=Fi.length-1,n=p=>{let y=Fi[Math.max(0,p-1)],A=Fi[Math.min(t,p+1)],b=Math.hypot(A.x-y.x,A.y-y.y),M=p/t*(Ss.length-1),w=Math.min(Math.floor(M),Ss.length-2),P=Pn(Ss[w],Ss[w+1],M-w);return(L,S=0)=>{let x=Math.cos(L)*(P+S),_=Math.sin(L)*(P+S)/1.12;return[Fi[p].x-(A.y-y.y)/b*x,Fi[p].y+(A.x-y.x)/b*x,_]}},s=([p,y,A])=>p<200?1:.3+.7*ws(e(p,y,A)/13,0,1),r=p=>Pn(.5,1.12,nr(p/t,.5,.78));function o(p,y,A,b,M,w){let P=[],L=[];for(let S=y;S<=A;S++){let x=n(S);P.push(Array.from({length:w+1},(_,E)=>{let T=x(Pn(b(S),M(S),E/w));return L.push(s(T)),ss(T)}))}i.grid(p,P,{outward:!0,rig:xi,shade:L})}let a=17,l=()=>3.5;o("lapis",0,a,()=>-.7,()=>3.9,20),o("lapis",a,t,()=>-1.1,r,12),o("ivory",a,t,r,l,16),o("roll",a,t,l,()=>4.4,4);let c=(p,y=a)=>Array.from({length:t-y+1},(A,b)=>ss(n(b+y)(p(b+y),.4)));i.bead("gilt",c(r),1.25,{rig:xi,sides:6}),i.bead("gilt",c(l),1.35,{rig:xi,sides:6}),i.bead("gold",Array.from({length:15},(p,y)=>ss(n(a)(Pn(-.7,3.9,y/14),.6))),1.5,{rig:xi,steps:28});let h=Fi[t],u=new H(-.24,.92,.3).normalize(),d=new jt().setFromUnitVectors(new H(0,1,0),u);for(let[p,y]of[["gold",[[22.6,-12],[23.4,-9],[23,-6],[25.4,6],[26,9],[24.8,12],[21,12.8],[20,12]]],["lapis",[[20,12],[17,14.6],[11,16.6],[0,17.6]]]]){let A=new $n(y.map(b=>new ce(...b)),40).applyQuaternion(d);pu(A,(b,M,w)=>ss([b+h.x,M+h.y,w])),i.add(p,A,{rig:xi})}let f=Dn*(1-tr),g={rig:xi,twin:!1,sides:64};i.lathe("lapis",0,Ln,f,[[43,-14],[42,3],[39,8],[37,9]],g),i.lathe("gilt",0,Ln,f,[[37.6,8],[37,12],[34.4,13.6],[31.6,12.4],[31,9.6]],g),i.lathe("bronze",0,Ln,f,[[31,9.6],[29.6,11],[28.6,9.4]],g),i.lathe("graphite",0,Ln,f,[[28.6,9.4],[0,9.6]],g),xu(i,"gilt",25,6.5,(p,y,A)=>vi(0,Ln,f).map((b,M)=>b+[p,y,10+A][M]),xi);let v=[[30,-40],[25,-110],[34,-260],[40,-900]].map(([p,y])=>new H(p,y)),m=v.map(p=>new H(0,p.y));i.grid("graphite",[0,.55,.85,1].map((p,y)=>v.map((A,b)=>ss([Pn(m[b].x,A.x,p),A.y,[-6,-8,-14,-30][y]]))))}var Qd={attitude:[0,0],trim:[1,0],brake:[0,1],load:[1,1]};function h_(){let e=document.createElement("canvas");e.width=e.height=512*2;let t=e.getContext("2d");if(!t)throw new Error("Cockpit instruments require Canvas 2D.");function n(o,a,l,c=0,h=0){let u=t.createRadialGradient(c,h,o,0,0,a);return l.forEach(([d,f])=>u.addColorStop(d,f)),u}function s(o,a,l,c){for(let h=0;h<o;h++){if(a(h))continue;let u=h%c===0;t.save(),t.rotate(h*dn/o),t.fillStyle=u?"#ffd998":"#c98f4a",t.fillRect(u?-3.5:-1.7,-236,u?7:3.4,u?l:l*.48),t.restore()}}for(let[o,[a,l]]of Object.entries(Qd)){if(t.save(),t.beginPath(),t.rect(a*512,l*512,512,512),t.clip(),t.translate((a+.5)*512,(l+.5)*512),t.fillStyle=n(10,256,[[0,"#22303f"],[.55,"#131d2b"],[1,"#070b13"]]),t.fillRect(-256,-256,512,512),o==="attitude"){let c=t.createLinearGradient(0,-256,0,0);[[0,"#0d2f63"],[.45,"#2468a8"],[.82,"#7db4d4"],[1,"#ffd9a0"]].forEach(([u,d])=>c.addColorStop(u,d)),t.fillStyle=c,t.fillRect(-256,-256,512,256);let h=t.createLinearGradient(0,0,0,256);[[0,"#6a4424"],[.2,"#33251d"],[1,"#0c0c12"]].forEach(([u,d])=>h.addColorStop(u,d)),t.fillStyle=h,t.fillRect(-256,0,512,256),t.fillStyle="#ffe2ae",t.fillRect(-256,-3,512,6),t.fillStyle="#fbf3dc";for(let u=-3;u<=3;u++)u&&t.fillRect(u%2?-22:-46,46*u-2,u%2?44:92,4);t.strokeStyle="#0a1220d0",t.lineWidth=46,t.beginPath(),t.arc(0,0,235,0,dn),t.stroke(),s(36,()=>!1,30,3)}else if(o==="trim"){t.shadowBlur=22,t.shadowColor="#ff7a1e",t.strokeStyle=t.fillStyle="#ffc46a",t.lineWidth=16,t.beginPath(),t.arc(0,-6,138,Math.PI,dn),t.stroke(),t.fillRect(-196,-10,118,9),t.fillRect(78,-10,118,9),t.beginPath();for(let[c,h]of[[0,22],[-46,96],[-13,82],[-13,150],[13,150],[13,82],[46,96]])t.lineTo(c,h);t.fill()}else{s(60,c=>c>25&&c<35,32,5),t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ffd998",t.font="600 37px ui-monospace, Menlo, monospace";for(let c=0;c<=10;c++){let h=(c*5-25)*dn/60;t.fillText(String(c*(o==="brake"?10:1)),172*Math.sin(h),-172*Math.cos(h))}t.fillStyle="#e0ad66",t.font="600 30px ui-monospace, Menlo, monospace",t.fillText(o==="brake"?"BRK %":"G",0,128)}t.restore()}let r=new Qt(e);return r.colorSpace=mt,r.anisotropy=4,r}function u_(i){let e=[],t=[],n=[],s=[],r=[],o=(f,g,v,m=-9,p=-9,y=0)=>(e.push(...f),n.push(...g),s.push(...v),t.push(m,p,y),e.length/3-1),a=(f,g,v,m,p=v)=>{let y=o(g,p,m),A=f.map(b=>o(b,v,m))[0];f.forEach((b,M)=>r.push(y,A+M,A+(M+1)%f.length))};function l(f,g,v,m,p){let y=Object.keys(Qd).indexOf(f),A=o([g,v,1.6],[1,1,1],p,0,0,y);for(let b=0;b<=64;b++){let M=b/64*dn;o([g+m*Math.cos(M),v+m*Math.sin(M),1.6],[1,1,1],p,Math.cos(M),Math.sin(M),y),b&&r.push(A,A+b,A+b+1)}}l("attitude",0,-206,61.5,[0,-206,$d,1]),l("brake",-149,-214,48.5,[-149,-214,fu,0]),l("load",149,-214,48.5,[149,-214,du,0]);for(let f of[-293,293])l("trim",f,-226,25.5,$r);let c=[1,.62,.2],h=[1,.82,.5];for(let[f,g]of[[-149,fu],[149,du]]){let[v,m]=vi(f,-214,7),p=[v,m,g,1],y=(A,b)=>[v+A,m+b,7];a([y(1.9,0),y(.8,38),y(0,42),y(-.8,38),y(-1.9,0),y(-1.5,-13),y(1.5,-13)],y(0,2),c,p,h)}for(let f of[-1,1]){let g=[[f*12,-204.8],[f*40,-204.8],[f*40,-207.2],[f*14.5,-207.2],[f*9,-213],[f*8,-211]];a((f>0?g.reverse():g).map(v=>vi(...v,7)),vi(f*14,-206,7),h,$r)}a([[3,-206,7],[0,-203,7],[-3,-206,7],[0,-209,7]],[0,-206,7],h,$r),a([[0,-160,7],[-5.5,-149.5,7],[5.5,-149.5,7]],[0,-153,7],h,$r);for(let f of[-1,1])for(let g of[374,403,432]){let v=Array.from({length:24},(m,p)=>vi(f*g+9.4*Math.cos(p/24*dn),-322+9.4*Math.sin(p/24*dn),7));a(v,vi(f*g-1.5,-320.5,10),[.62,.44,.3],[0,0,zy,0],[1,1,1])}let u=new He;for(let[f,g,v]of[["position",e,3],["face",t,3],["color",n,3],["rig",s,4]])u.setAttribute(f,new be(g,v));u.setIndex(r);let d=new ht({uniforms:{...i,sheet:{value:h_()}},vertexShader:`
      ${Kd}
      attribute vec3 face, color;
      varying vec3 vFace, vTint;
      varying vec2 vChannel;
      void main() {
        vFace = face;
        vTint = color;
        vChannel = vec2(rig.z, rig.w);
        vec3 p = vec3(rig.xy + swing(position.xy - rig.xy), position.z);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
      }`,fragmentShader:`
      uniform sampler2D sheet;
      uniform float turns[6];
      uniform vec3 lampColour;
      varying vec3 vFace, vTint;
      varying vec2 vChannel;
      void main() {
        vec3 light = vTint;
        if (vFace.x > -5.) {
          float quarter = floor(vFace.z + .5);
          vec2 cell = vec2(mod(quarter, 2.), floor(quarter / 2.));
          vec2 at = vFace.xy * .5 * vec2(1., -1.) + .5;
          light *= texture2D(sheet, vec2((cell.x + at.x) * .5, 1. - (cell.y + at.y) * .5)).rgb;
          // The bezel and the raised needle shade the sunken face.
          vec2 p = vFace.xy;
          float turn = turns[int(vChannel.x + .5)];
          if (vChannel.x > 1.5 && vChannel.x < 2.5) p = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * p;
          light *= mix(.34, 1., smoothstep(0., .3, 1. - length(p + vec2(-.05, .12))));
          if (vChannel.x > 2.5) {
            vec2 q = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * (p - vec2(.035, -.07));
            light *= 1. - .6 * (1. - smoothstep(.02, .07, abs(q.x))) * step(-.27, q.y) * step(q.y, .86);
          }
        } else if (vChannel.x > 4.5) light *= lampColour;
        gl_FragColor = vec4(light, 1.);
        #include <colorspace_fragment>
      }`});return new we(u,d)}function f_(){let i=[],e=[],t=[];for(let[s,r,o]of[[0,-206,62],[-149,-214,49],[149,-214,49],[-293,-226,25.6],[293,-226,25.6]]){let a=i.length/3;i.push(s,r,13),e.push(0,0);for(let l=0;l<=48;l++){let c=l/48*dn;i.push(s+o*Math.cos(c),r+o*Math.sin(c),12),e.push(Math.cos(c),Math.sin(c)),l&&t.push(a,a+l,a+l+1)}}let n=new He;return n.setAttribute("position",new be(i,3)),n.setAttribute("face",new be(e,2)),n.setIndex(t),new we(n,new ht({transparent:!0,depthWrite:!1,blending:Pi,vertexShader:`
      attribute vec2 face;
      varying vec2 vFace;
      void main() {
        vFace = face;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 vFace;
      void main() {
        float r = length(vFace);
        // The windscreen, bent by the dome, sits high in the glass.
        float pane = smoothstep(.93, .86, r) * smoothstep(.02, .10, length((vFace - vec2(.05, -.42)) * vec2(.8, 1.)) - .92);
        float west = smoothstep(.5, -.8, vFace.x);
        vec3 light = mix(vec3(.05, .11, .2), vec3(.42, .22, .08), west) * pane * .55;
        light += mix(vec3(.05, .12, .24), vec3(.5, .24, .07), west) * smoothstep(.86, 1., r) * .5;
        gl_FragColor = vec4(light, 1.);
      }`}))}function ep(i){let e=new rt;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-Dn/1e3;let t=new Float32Array(6),n=new Be,s=new at(0,0,-1,0),r={turns:{value:t},lampColour:{value:n},beacon:{value:s},hide:{value:$y()}},o=qy();s_(o),l_(o),o_(o);let a=new we(o.finish(),Ky(r));a.name="Cabin, wheel and pilot";let l=u_(r),c=f_();l.name="Dials and lamps",c.name="Dial glass",e.add(a,l,c);for(let f of e.children)f.frustumCulled=!1;i.add(e);let h=0,u=null;function d(f,g,v){let m=ws(g,-1,1),p=dn*25/60,y=v?-p:p,A=f-h;h=f,u=u===null||A<=0?y:Pn(y,u,Math.exp(-14*A)),t[1]=-.245*m,t[$d]=.38*m,t[fu]=u,t[du]=2.09-.78*Math.abs(m)+(v?.024*Math.sin(f*4):0);let b=(i.position.z-Ui.first)/Ui.pitch,M=Math.floor(b),w=(b-M-.5)*Ui.pitch,P=Math.sin(Math.PI*(b-M));s.set(Ui.x,-1.1,-w-1.5,0).normalize(),s.w=f&&M>=0&&M<Ui.pairs?P*P:0,v?n.setRGB(1,.66,.2):n.setRGB(.34,.1,.015)}return d(0,0,!1),{update:d}}var wl=class extends Zi{constructor(){super();let e=new Ke;e.deleteAttribute("uv");let t=new We({side:tn}),n=new We,s=new Ci(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new we(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ks(e,n,6),a=new $t;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new we(e,Kr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new we(e,Kr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new we(e,Kr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new we(e,Kr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new we(e,Kr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new we(e,Kr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Kr(i){return new qo({color:0,emissive:16777215,emissiveIntensity:i})}var jr=class i extends we{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ot;let n=this,s=t.color!==void 0?new Be(t.color):new Be(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Jn,u=new H,d=new H,f=new H,g=new nt,v=new H(0,0,-1),m=new at,p=new H,y=new H,A=new at,b=new nt,M=this.camera,w=new Rn(r,o,{samples:c,type:Li}),P=new ht({name:l.name!==void 0?l.name:"unspecified",uniforms:hl.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});P.uniforms.tDiffuse.value=w.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=b,this.material=P,this.onBeforeRender=function(L,S,x){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(x.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),g.extractRotation(x.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(f),y.subVectors(d,v),y.reflect(u).negate(),y.add(d),M.position.copy(p),M.up.set(0,1,0),M.up.applyMatrix4(g),M.up.reflect(u),M.lookAt(y),M.far=x.far,M.updateMatrixWorld(),M.projectionMatrix.copy(x.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(M.projectionMatrix),b.multiply(M.matrixWorldInverse),b.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(M.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let E=M.projectionMatrix;A.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],A.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],A.z=-1,A.w=(1+E.elements[10])/E.elements[14],m.multiplyScalar(2/m.dot(A)),E.elements[2]=m.x,E.elements[6]=m.y,E.elements[10]=m.z+1-a,E.elements[14]=m.w,n.visible=!1;let T=L.getRenderTarget(),C=L.xr.enabled,D=L.shadowMap.autoUpdate;L.xr.enabled=!1,L.shadowMap.autoUpdate=!1,L.setRenderTarget(w),L.state.buffers.depth.setMask(!0),L.autoClear===!1&&L.clear(),L.render(S,M),L.xr.enabled=C,L.shadowMap.autoUpdate=D,L.setRenderTarget(T);let U=x.viewport;U!==void 0&&L.state.viewport(U),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};jr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function d_(i){let e=new jr(new yt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...jr.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Pi,e.renderOrder=-10,i.add(e),e}var tp=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function np(i,e){if(!i.extensions.has("EXT_color_buffer_float"))return null;let t=d_(e),n=(m=!1)=>new Rn(1,1,{type:Li,depthBuffer:m,samples:m?2:0}),s=n(!0),r=n(),o=n(),a=new Ws(-1,1,1,-1,0,1),l=new ce,c=new ht({vertexShader:tp,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new ce},extract:{value:!1}},fragmentShader:`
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
      }`}),h=new ht({vertexShader:tp,depthTest:!1,depthWrite:!1,uniforms:{source:{value:s.texture},haze:{value:r.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new we(new yt(2,2),c);u.frustumCulled=!1;function d(){i.getDrawingBufferSize(l),s.setSize(l.x,l.y);let m=Math.max(1,Math.ceil(l.x/4)),p=Math.max(1,Math.ceil(l.y/4));r.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function f(m,p,y,A,b){c.uniforms.src.value=m.texture,c.uniforms.stepSize.value.set(y/p.width,A/p.height),c.uniforms.extract.value=b,i.setRenderTarget(p),i.render(u,a)}function g(m,p){if(t.visible=!p,p)return i.render(e,m);i.setRenderTarget(s),i.render(e,m),u.material=c,f(s,r,.35,.35,!0),f(r,o,1.1,0,!1),f(o,r,0,1.1,!1),u.material=h,i.setRenderTarget(null),i.render(u,a)}function v(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,s,r,o,u.geometry,c,h])m.dispose()}return d(),{draw:g,resize:d,dispose:v}}var rs=Math.PI*2,ip=(i,e,t)=>new H(i,e,t),Qr=(i,e,t)=>new We({color:i,metalness:e,roughness:t});function p_(){let e=new Uint8Array(65536),t=s=>.5+.37*Math.sin(71*s+1);for(let s=0;s<16384;s++){let r=s%128/16,o=Math.floor(s/128)/16,a=1/0,l=1/0;for(let h=Math.floor(o)-1;h<=Math.floor(o)+1;h++)for(let u=Math.floor(r)-1;u<=Math.floor(r)+1;u++){let d=(u&7)+8*(h&7),f=(u+t(d)-r)**2+(h+t(d+87)-o)**2;f<a?(l=a,a=f):f<l&&(l=f)}let c=255-Math.round(44*Math.max(0,1-18*(l-a)));e.fill(c,4*s,4*s+3),e[4*s+3]=255}let n=new Vt(e,128,128);return n.wrapS=n.wrapT=At,n.magFilter=xt,n.minFilter=Rt,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Sl(i,e,t,n=!1){let s=[],r=[],o=[];for(let l=0;l<=e;l++)for(let c=0;c<=i;c++){let h=t(c/i,l/e);if(s.push(h.x,h.y,h.z),r.push((h.z-.47*h.x)/162,(h.y+.34*h.x)/162),!c||!l)continue;let u=s.length/3-1,d=u-i-2,f=n?u-1:d+1,g=n?d+1:u-1;o.push(d,f,u,d,u,g)}let a=new He;return a.setAttribute("position",new be(s,3)),a.setAttribute("uv",new be(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function sp(i){let e=new rt;e.name="Guide \u2022 charging perch",e.position.set(.69,1.38,-.38),e.rotation.y=-.48,e.scale.setScalar(.001);let t=Qr(15114582,.69,.235),n=Qr(10048291,.63,.32),s=Qr(731221,.38,.2),r=Qr(331033,.36,.25),o=Qr(15916995,.14,.265);o.map=p_();let a=Qr(276040,.46,.12);a.emissive.setHex(10553);let l=new vt({color:16753713});l.color.multiplyScalar(3);let c=new vt({color:708077}),h=new Map;function u(M,w){h.has(M)||h.set(M,[]),h.get(M).push(w)}function d(M,w,P=!1){let L=new $n(w.map(([S,x])=>new ce(S,x)),48);P&&L.rotateX(Math.PI/2).translate(0,156,0),u(M,L)}function f(M,w,P){let L=Array.from({length:P+1},(S,x)=>M(x/P));u(t,new yn(new Xt(L),P,w,5))}d(r,[[154,0],[154,7],[146,11],[121,29],[113,34],[0,34]]),d(n,[[151,5],[151,10],[147,26],[141,31],[129,31]]),d(t,[[152,6],[153,8],[151,11],[148,11]]),d(t,[[147,25],[146,29],[139,33],[130,33],[129,30]]),d(t,[[117,33],[115,36],[111,36],[109,33]]),d(n,[[85,33],[81,45],[73,49],[68,58],[0,58]]),d(t,[[72,49],[72,54],[65,60],[48,60]]);for(let M=0;M<4;M++){let w=new Nt(94,4,6,12,1.27);u(l,w.rotateZ(.15+M*rs/4).rotateX(Math.PI/2).translate(0,36,0))}function g(M,w,P=0){let L=Math.sin(w),S=Math.cos(w);return ip((146+P)*S*Math.sin(M),154+(105+P)*L,(119+P)*S*Math.cos(M)+13*L)}let v=M=>-.059-.2*(1-Math.cos(M));for(let M of[!1,!0])u(M?s:o,Sl(56,14,(w,P)=>{let L=rs*w,S=M?v(L):-Math.PI/2,x=M?Math.PI/2:v(L);return g(L,S+(x-S)*P)}));f(M=>g(rs*M,v(rs*M)),2.1,56);for(let M of[-1,1]){let w=function(L,S){let x=.5-.5*Math.cos(Math.PI*L),_=Math.sin(Math.PI*L)*(.4-.14*x);return g(M*(.49+2.36*x),.365-.32*x+(2*S-1)*_,2.4)};u(o,Sl(24,8,w,M<0));for(let L of[0,1])f(S=>w(S,L),2,24);for(let L of[0,1]){let S=function(x,_){let E=Math.sin(Math.PI*x)**.72*(1.35-.83*x),T=132+47*x+(17*Math.cos(rs*_)+9)*E-7*L,C=150-76*x**1.6+24*Math.sin(rs*_)*E-25*L;return ip(M*T,C,43-(205-12*L)*x)};u(o,Sl(20,12,S,M<0));for(let x of[.25,.75])f(_=>S(_,x),1.9,20)}let P=(L,S)=>g(M*(.92+.205*Math.cos(rs*L)*S),-.72+.102*Math.sin(rs*L)*S,2.4);u(r,Sl(20,3,P,M>0)),f(L=>P(L,1),1.6,20);for(let L=-1;L<=1;L++)f(S=>g(M*(.92+.084*L+.06*(S-.5)),-.815+.19*S,3),1.3,4)}d(n,[[70,73],[70,115],[68,121],[50,121]],!0),d(t,[[70,110],[71,116],[68,123],[63,126],[58,126],[56,123]],!0),d(r,[[58,118],[59,126],[53,128],[48,125],[0,125]],!0),d(a,[[48,124],[46,129],[36,134],[29,135],[25,132],[0,132]],!0),d(r,[[40,131],[39,133],[36,134],[35,132]],!0),d(c,[[30,134],[29,135.6],[28,135.6],[27,134]],!0);for(let M=0;M<8;M++){let w=new Ke(2,6,2).translate(0,53,128);u(t,w.rotateZ(M*rs/8).translate(0,156,0))}for(let[M,w]of h){let P=new we(_t(w),M);P.castShadow=P.receiveShadow=M.isMeshStandardMaterial===!0,e.add(P);for(let L of w)L.dispose()}h.clear();let m=new rt;m.position.set(0,156,134);let p=new we(new en(17,24,12),c);p.scale.z=.32;let y=new vt({color:8583935});y.color.multiplyScalar(3.5);let A=new we(new en(9,20,10),y);A.position.z=4,A.scale.z=.45,m.add(p,A),e.add(m),i.add(e);function b(M){m.position.x=4*Math.sin(M*.71)*Math.sin(M*.36),m.position.y=156+2.4*Math.sin(M*.91),m.scale.setScalar(.965+.035*Math.cos(M*1.64))}return{update:b}}function m_(){let e=new Uint8Array(262144),t=317;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let r=0;r<256;r++){let o=n()*36,a=r*Math.PI*2/256;for(let l=0;l<256;l++){let c=l*Math.PI*2/256,h=o+45*n(),u=Math.sin(3*c+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(c)),d=4*(r*256+l);e[d]=128+h,e[d+1]=190+h+23*u,e[d+3]=255}}let s=new Vt(e,256,256);return s.wrapS=s.wrapT=At,s.magFilter=xt,s.minFilter=Rt,s.generateMipmaps=!0,s.needsUpdate=!0,s}function rp(i){let e=new rt;e.name="Perch \u2022 observation gallery";let t=new Map,n=m_();function s(_,E,T,C=0){let D=new We({color:_,metalness:E,roughness:T,vertexColors:!0,emissive:C?_:0,emissiveIntensity:C});return E>.35&&(D.roughnessMap=D.bumpMap=n,D.bumpScale=.018),t.set(D,[]),D}let r=s(330258,.32,.69),o=s(1055015,.48,.6),a=s(2570057,.56,.49),l=s(664132,.39,.4),c=s(14852683,.65,.31,.052),h=s(9786154,.62,.43),u=s(16753206,.57,.32,.78),d=s(16747821,.25,.31,1.95),f=s(16752955,.17,.32,5.1),g=s(8117478,.15,.35,1.3),v=new H(0,1,0),m=new nt;function p(_,E,T,C,D,U,R){let I=E.index?E.toNonIndexed():E;I!==E&&E.dispose();let N=I.attributes.position,O=new Float32Array(N.count*3);for(let z=0;z<N.count;z++){let X=R?R(N.getX(z),N.getY(z),N.getZ(z)):1;O.fill(X,3*z,3*z+3)}I.setAttribute("color",new ot(O,3)),U&&I.applyQuaternion(U),I.translate(T,C,D).applyMatrix4(m),t.get(_).push(I)}function y(_,E,T,C,D,U,R,I=!1){let N=(z,X)=>.42+.58*(1-(2*z/D)**4)*(1-(2*X/U)**4),O=new Ke(D,U,R,I?4:1,I?4:1);if(_.roughnessMap){let{uv:z,normal:X}=O.attributes;for(let Y=0;Y<z.count;Y++){let G=X.getX(Y)?R:D,q=X.getY(Y)?R:U;z.setXY(Y,E+z.getX(Y)*G,T+C+z.getY(Y)*q)}}p(_,O,E,T,C,null,I?N:null)}function A(_,E,T,C,D=10){let U=new H(...E),R=new H(...T).sub(U),I=U.addScaledVector(R,.5),N=R.length(),O=new dt(C,C,N,D),z=O.attributes.uv;for(let X=0;X<z.count;X++)z.setXY(X,z.getY(X)*N,z.getX(X)*Math.max(1,Math.round(C*Math.PI*2)));p(_,O,I.x,I.y,I.z,new jt().setFromUnitVectors(v,R.normalize()))}function b(_,E,T,C=.025){A(r,[_,E,T-.005],[_,E,T+.008],C*1.42,8),A(c,[_,E,T+.006],[_,E,T+.017],C,6)}function M(_,E,T,C,D,U=!1){let R=[[-E,0,-1,0]],I=20;for(let z of[-1,1])for(let X=0;X<=I;X++){let Y=(1-z)*Math.PI/4+(1-X/I)*Math.PI/2;R.push([z*E,T,Math.cos(Y),Math.sin(Y)])}R.push([E,0,1,0]);let N=D/2,O=[[o,.004,N*.3],[h,-.01,N*.38],[u,-.013,N*.5],[c,-.007,N*.6],[r,-.007,N*.81],[h,-.021,N*.88],[c,-.024,N-.003],[u,-.019,N+.009],[c,-.009,N+.016],[h,.009,N+.015],[r,.019,N+.002],[U?d:u,.044,N+.002],[c,.055,N+.018],[a,.069,N+.026],[l,.178,N+.026],[a,.19,N+.019],[c,.201,N+.032],[u,.218,N+.032],[h,.231,N+.019],[o,.26,N-.005],[o,.26,0]];for(let z of[-1,1]){let X=.004,Y=0;for(let[G,q,W]of O){let Z=[],ne=[],se=[],ue=[],_e=q-X,ke=W-Y,V=Math.hypot(_e,ke),le=0;for(let[ae,oe,ve,fe]of R){let de=Z.length/3,Ve=ae+(C+X)*ve,ze=oe+(C+X)*fe;de&&(le+=Math.hypot(Ve-Z[de*3-6],ze-Z[de*3-5]),z>0?ue.push(de-2,de,de+1,de-2,de+1,de-1):ue.push(de-2,de+1,de,de-2,de-1,de+1)),Z.push(Ve,ze,z*Y,Ve+_e*ve,ze+_e*fe,z*W);let k=[-ve*ke/V,-fe*ke/V,z*_e/V];ne.push(...k,...k),se.push(le,0,le,V)}let re=new He;re.setIndex(ue),re.setAttribute("position",new be(Z,3)),re.setAttribute("normal",new be(ne,3)),re.setAttribute("uv",new be(se,2)),p(G,re,0,0,_),X=q,Y=W}}}function w(_,E,T,C){let D=new Lt,U=C+.25;D.moveTo(C,0),D.lineTo(U,0),D.lineTo(U,U),D.lineTo(0,U),D.absarc(0,0,C,Math.PI/2,0,!0);for(let R of[-1,1]){let I=new zt(D,{depth:.16,bevelEnabled:!1});p(o,I,R*_,E,T-R*.08,new jt().setFromAxisAngle(v,R===1?0:Math.PI))}}w(6.82,5.02,-7.98,.99),M(-7.84,6.82,5.02,.98,.46,!0),y(r,0,6.275,-7.98,16.1,.095,.16),y(o,0,.142,-7.84,16,.284,.54),y(a,0,.289,-7.84,15.68,.052,.59),y(c,0,.303,-7.533,15.6,.022,.032);for(let _=-6;_<=6;_++){let E=_*1.18;y(r,E,.137,-7.56,1.156,.195,.05),y(a,E,.138,-7.525,1.105,.158,.038,!0),y(h,E,.14,-7.499,.314,.084,.025),y(f,E,.14,-7.481,.264,.038,.013);for(let T of[-1,1])b(E+T*.48,.135,-7.503,.018)}y(r,0,6.39,-2,16.26,.18,12.25);for(let _=0;_<6;_++){let E=-7+_*2;for(let T=-3;T<=3;T++){let C=T*2.18;y(o,C,6.297,E,2.153,.065,1.974),y(a,C,6.249,E,2.04,.037,1.84),y(o,C,6.22,E,2.008,.034,1.806),Math.abs(T)===2&&(y(r,C,6.18,E,.31,.061,1.8),y(c,C,6.143,E,.178,.026,1.56),y(r,C,6.12,E,.128,.023,1.49),y(d,C,6.107,E,.05,.014,1.16))}}for(let _ of[-1,1])for(let E of[1.09,3.27,5.45])y(r,E*_,6.19,-2,.143,.14,12),y(c,E*_,6.11,-2,.032,.03,12),y(h,(E+.052)*_,6.115,-2,.016,.02,12);for(let _ of[-3.74,1.82,3.68]){M(_,6.46,4.71,1.295,.31);for(let E of[-1,1]){for(let T of[.44,1.05,2.94,3.42,4.24,4.71])b(E*7.875,T,_+.181);y(h,E*7.73,2.29,_,.073,1.16,.15),y(f,E*7.685,2.29,_,.026,1.034,.066)}}function P(_,E,T,C,D=!1){let U=E.length,R=[],I=[];function N(X){let Y=E[(X+U)%U],G=E[(X+1)%U];return new ce(Y[1]-G[1],G[0]-Y[0]).normalize()}let O=E.map(([X,Y],G)=>{let q=N(!D&&!G?0:G-1),W=N(!D&&G===U-1?G-1:G),Z=q.add(W).normalize();return Z.multiplyScalar(C/Math.max(.4,Z.dot(W))),[[X-Z.x,Y-Z.y,0],[X,Y,.72*C],[X+Z.x,Y+Z.y,0]]});for(let X=0;X<(D?U:U-1);X++){let Y=O[X],G=O[(X+1)%U];for(let q=0;q<2;q++)for(let W of[Y[q],G[q],G[q+1],Y[q],G[q+1],Y[q+1]])R.push(...W),I.push(W[0],W[1])}let z=new He;z.setAttribute("position",new be(R,3)),z.setAttribute("uv",new be(I,2)),z.computeVertexNormals(),p(_,z,0,0,T)}function L(_,E,T,C,D,U,R){let I=Array.from({length:16},(N,O)=>{let z=O*Math.PI/8,X=O%2?.7654:1;return[E+D*X*Math.cos(z),T+U*X*Math.sin(z)]});P(_,I,C,R,!0)}function S(_){let E=[[0,5.78],[.23,5.841],[1.76,5.841],[1.84,5.895],[2.68,5.895],[1.69,6.204]],T=E.concat(E.slice(1).reverse().map(([D,U])=>[-D,U])),C=new Lt(T.map(([D,U])=>new ce(D,U)));p(l,new zt(C,{depth:.085,bevelSize:.015,bevelThickness:.014,bevelSegments:2}),0,0,_-.07),P(u,T,_+.03,.024,!0),L(u,0,6.008,_+.035,.55,.177,.021);for(let D of[-1,1]){L(u,D*1.32,6.02,_+.035,.54,.151,.02);for(let U of[-1,1])P(c,[[.49,.173],[.49,.084],[.66,0],[.83,.084],[.83,.173]].map(([I,N])=>[D*I,6.02+U*N]),_+.034,.021);P(c,[[D*1.88,5.9],[D*1.88,5.97],[D*2.21,6.04]],_+.034,.017);for(let U of[3.78,5.95])y(h,D*U,6.011,_,.71,.13,.14),y(r,D*U,6.011,_+.071,.62,.094,.018),y(f,D*U,6.011,_+.084,.498,.042,.021);for(let U of[1.18,2.62,4.1]){let R=D*7.917;A(h,[R,U,-7.59],[R,U,-7.555],.101,20),A(l,[R,U,-7.554],[R,U,-7.546],.082,20),L(u,R,U,-7.545,.069,.069,.006)}}}S(-7.51);function x(_){let T=-5.73*_,C=new Lt;C.moveTo(-1.6,-1.52),C.lineTo(1.6,-1.52),C.lineTo(1.6,1.6),C.lineTo(-1.6,1.6),C.closePath();let D=new fi(Array.from({length:64},(I,N)=>{let O=-N*Math.PI/32;return new ce(1.335*Math.cos(O),1.335*Math.sin(O))}));C.holes.push(D),p(o,new Ki(C,32),T,1.52,.012),y(r,T,1.52,-1.08,3.56,3.26,.12),A(o,[T,1.52,-1.06],[T,1.52,-.995],1.3,64),y(r,T,1.52,-.976,.052,2.48,.05);for(let I of[-1,1]){y(h,T+I*.08,1.52,-.935,.084,2.22,.05),y(d,T+I*.08,1.52,-.904,.023,1.33,.018),P(h,[[.23,.92],[.23,.6],[.56,.27],[.56,-.27],[.23,-.6],[.23,-.92]].map(([O,z])=>[T+I*O,1.52+z]),-.994,.025);for(let O of[-.69,-.43,-.21])y(h,T+I*1.315,1.52,O,.077,.57,.095),y(f,T+I*1.271,1.52,O,.019,.409,.044)}let U=new dt(1.345,1.345,1.11,48,1,!0);U.scale(-1,1,1);let R=U.attributes.normal;for(let I=0;I<R.count;I++)R.setXYZ(I,-R.getX(I),-R.getY(I),-R.getZ(I));p(o,U,T,1.52,-.47,new jt().setFromAxisAngle(new H(1,0,0),Math.PI/2));for(let[I,N,O,z]of[[-.91,1.272,.078,a],[-.83,1.244,.018,d],[-.61,1.307,.053,h],[-.36,1.31,.05,c],[-.13,1.33,.022,u],[.02,1.45,.159,o],[.094,1.57,.017,u],[.126,1.475,.057,c],[.155,1.38,.063,l],[.199,1.354,.021,d],[.12,1.312,.047,h],[.083,1.288,.016,f]])p(z,new Nt(N,O,8,64),T,1.52,I);for(let I=0;I<24;I++){let N=I*Math.PI/12;b(T+1.459*Math.cos(N),1.52+1.459*Math.sin(N),.182,.032)}}for(let _ of[-1,1]){m.makeRotationY(-_*Math.PI/2).setPosition(_*8,0,0),y(r,-7.6*_,3.15,-.12,.8,6.3,.24),y(r,-.13*_,3.15,-.12,8.26,6.3,.24),y(r,-5.73*_,4.635,-.12,2.96,3.33,.24),y(r,-5.73*_,.052,-.12,2.96,.104,.24),x(_);for(let E=0;E<5;E++){let T=(-3.38+E*1.635)*_;for(let[C,D]of[[.36,.68],[1.954,2.46],[3.69,.938],[5.22,2.06]]){y(C===1.954?l:o,T,C,.032,1.607,D,.06,!0);for(let U of[-1,1])b(T+U*.733,C+D*.5-.077,.062,.018)}for(let C=0;C<7;C++)y(r,T,3.435+C*.085,.071,1.258,.047,.025);y(c,T,.68,.081,1.58,.022,.043);for(let C of[-1,1])P(h,[[.65,2.99],[.65,2.36],[.51,2.22],[.51,1.69],[.65,1.55],[.65,.84]].map(([U,R])=>[T+C*U,R]),.063,.014);y(r,T,.319,.082,.8,.14,.04),y(f,T,.319,.114,.615,.049,.032)}for(let E of[3.18,4.22,4.37,5.65])y(o,-2*_,E,.083,12,.128,.177),y(E===4.37?u:c,-2*_,E,.18,12,.031,.029);for(let E=0;E<8;E++){let T=(-7.25+E*1.5)*_;y(l,T,4.98,.093,1.454,1.02,.144,!0),y(h,T,4.55,.18,1.36,.071,.064),y(u,T,4.545,.222,.64,.019,.027),L(c,T,5.03,.166,.37,.347,.013);for(let C of[-1,1])P(h,[[.716,.17],[.58,.17],[.41,0],[.58,-.17],[.716,-.17]].map(([U,R])=>[T+C*U,5.03+R]),.166,.016)}}m.identity(),y(o,0,5.914,4,16,.828,.33);for(let _ of[-1,1]){y(r,_*6.25,2.75,4,3.5,5.5,.33);for(let E=0;E<3;E++){let T=_*(5.25+E*1.07);y(a,T,2.742,3.796,1.049,5.457,.089,!0),y(l,T,2.82,3.721,.916,4.76,.086,!0),y(c,T,.467,3.659,.896,.043,.039);for(let C=0;C<9;C++)y(r,T,4.21+C*.089,3.661,.747,.049,.053);y(r,T,2.8,3.656,.14,1.56,.048),y(f,T,2.8,3.62,.054,1.308,.038)}}w(3.94,4.94,4,.57),M(4,3.94,4.94,.584,.49);for(let _=-4;_<=4;_++)y(r,_*.87,5.995,3.8,.837,.24,.109),y(_===0?f:g,_*.87,5.995,3.73,.61,.033,.042);for(let[_,E,T]of[[.99,.038,c],[.923,.016,h],[.48,.017,a]])A(T,[-7.78,_,-7.35],[7.78,_,-7.35],E,24);for(let _=-5;_<=5;_++){let E=_*1.516;A(o,[E,0,-7.35],[E,.982,-7.35],.035);for(let[T,C,D,U]of[[0,.035,.116,r],[.035,.11,.073,a],[.145,.026,.075,c],[.86,.11,.047,h]])A(U,[E,T,-7.35],[E,T+C,-7.35],D,12);A(h,[E-.058,.99,-7.35],[E+.058,.99,-7.35],.048,18);for(let T of[-1,1])A(c,[E+T*.046,.99,-7.35],[E+T*.067,.99,-7.35],.052,20)}for(let[_,E]of t){let T=_t(E),C=new we(T,_);C.name="Gallery \u2022 "+_.color.getHexString(),e.add(C);for(let D of E)D.dispose()}return i.add(e),e}var aa=new H;function Qn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;aa.copy(e),aa[n]=0,aa.normalize();let c=.5*o/(o+a),h=1-aa.angleTo(i)/l;return Math.sign(aa[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Gn=class i extends Ke{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new H,c=new H,h=new H(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new H,m=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[y+0]=Qn(v,c,"z","y",r,n),f[y+1]=1-Qn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[y+0]=1-Qn(v,c,"z","y",r,n),f[y+1]=1-Qn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[y+0]=1-Qn(v,c,"x","z",r,e),f[y+1]=Qn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[y+0]=1-Qn(v,c,"x","z",r,e),f[y+1]=1-Qn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[y+0]=1-Qn(v,c,"x","y",r,e),f[y+1]=1-Qn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[y+0]=Qn(v,c,"x","y",r,e),f[y+1]=1-Qn(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var yi=Math.PI,Tl=H;function op(i){let t=new Uint8Array(262144),n=83,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=Array.from({length:64},()=>[s(),s()]);for(let a=0;a<256;a++){let l=i?0:31*s();for(let c=0;c<256;c++){let h=255-l-18*s();if(i){let d=1/0,f=1/0,g=c/32,v=a/32;for(let m=Math.floor(g)-1;m<=Math.floor(g)+1;m++)for(let p=Math.floor(v)-1;p<=Math.floor(v)+1;p++){let[y,A]=r[(m&7)+8*(p&7)],b=(g-m-y)**2+(v-p-A)**2;b<d?(f=d,d=b):b<f&&(f=b)}h-=Math.max(0,1-19*(f-d))*43}let u=4*(a*256+c);t[u]=t[u+1]=t[u+2]=h,t[u+3]=255}}let o=new Vt(t,256,256);return o.wrapS=o.wrapT=At,o.generateMipmaps=!0,o.minFilter=Rt,o.magFilter=xt,o.anisotropy=4,o.needsUpdate=!0,o}function ap(i,e,t,n){let s=[],r=[];i.forEach((a,l)=>{for(let c=0;c<=e;c++)if(s.push(...t(a,c/e)),c&&l){let h=l*(e+1)+c,u=h-e-2;n?r.push(u,h,u+1,u,h-1,h):r.push(u,u+1,h,u,h,h-1)}});let o=new He;return o.setAttribute("position",new be(s,3)),o.setIndex(r),o.computeVertexNormals(),o}function cp(i){let e=new Map,t=op(!1),n=op(!0),s=(R,I,N,O=t)=>new We({color:R,metalness:I,roughness:N,map:O,roughnessMap:O}),r=(R,I)=>new We({color:R,emissive:R,emissiveIntensity:I}),o=s(15325374,.26,.34,n),a=s(862546,.46,.27,n),l=s(1055013,.37,.49),c=s(3358805,.58,.38),h=s(10132386,.65,.31),u=s(15245646,.64,.27),d=s(9654567,.61,.35),f=s(658965,.06,.81,null),g=s(464424,.55,.1,null),v=r(5430527,3.8),m=r(16749359,3.3),p=r(16763514,4.8),y=r(16737074,1);function A(R,I,N=0,O=0,z=0,X){let Y=I.index?I.toNonIndexed():I;if(X&&Y.applyMatrix4(new nt().makeRotationFromEuler(new Cn(...X))),Y.translate(N,O,z),!R.map)Y.deleteAttribute("uv");else if(R.map===n||R.map===t){let G=Y.attributes.position,q=new Float32Array(2*G.count);for(let W=0;W<G.count;W++)q[2*W]=G.getX(W)+.73*G.getZ(W),q[2*W+1]=G.getY(W)+.53*G.getZ(W);Y.setAttribute("uv",new ot(q,2))}e.has(R)||e.set(R,[]),e.get(R).push(Y)}function b(){for(let[R,I]of e){let N=new we(_t(I),R);N.name="Hangar",i.add(N);for(let O of I)O.dispose()}e.clear()}function M(R,I,N,O,z,X,Y,G=0,q){A(R,G?new Gn(z,X,Y,1,G):new Ke(z,X,Y),I,N,O,q)}function w(R,I,N,O,z,X,Y="y",G=z){let q=z<.035?8:z<.1?14:28;A(R,new dt(G,z,X,q),I,N,O,Y==="x"?[0,0,-yi/2]:Y==="z"?[yi/2,0,0]:null)}function P(R,I,N,O=16){let z=new Xt(I.map(X=>new Tl(...X)));A(R,new yn(z,O,N,8))}function L(R,I,N,O){let z=new Tl(...I),X=new Tl(...N),Y=z.clone().lerp(X,.5),G=new dt(O,O,z.distanceTo(X),8);G.applyQuaternion(new jt().setFromUnitVectors(new Tl(0,1,0),X.sub(z).normalize())),A(R,G,Y.x,Y.y,Y.z)}function S(R,I,N,O,z,X){let Y=new Lt(I.map(([G,q])=>new ce(G,q)));A(R,new zt(Y,{depth:N,bevelSize:O,bevelThickness:O,bevelSegments:1}),...z,X)}function x(R,I,N,O,z,X){let Y=document.createElement("canvas");Y.width=1024,Y.height=160;let G=Y.getContext("2d");if(!G)return;G.fillStyle="#0a1a30",G.fillRect(0,0,1024,160),G.strokeStyle="#dca562",G.lineWidth=5,G.strokeRect(10,10,1004,140),G.font="600 92px sans-serif",G.textAlign="center",G.fillStyle="#ffe4b5",G.fillText(R,512,114,904);let q=new Qt(Y);q.colorSpace=mt,q.anisotropy=4,A(new vt({map:q}),new yt(z,X),I,N,O,[0,yi,0])}let _=document.createElement("canvas");_.width=_.height=128;let E=_.getContext("2d");if(E){let R=E.createRadialGradient(64,64,0,64,64,64);R.addColorStop(0,"#000000ea"),R.addColorStop(.55,"#00000095"),R.addColorStop(1,"#00000000"),E.fillStyle=R,E.fillRect(0,0,128,128);let I=new vt({map:new Qt(_),transparent:!0,depthWrite:!1});for(let[N,O,z,X]of[[0,10,4,7.6],[0,10.6,11,3.8],[4.6,6.5,2.3,1.9],[-6,6.6,2.4,2],[0,7.76,1,.86],[-1.85,10.5,1,.9],[1.85,10.5,1,.9]])A(I,new yt(z,X),N,.016,O,[-yi/2,0,0])}let T=[[6.61,1.23,0,0,0,.35],[6.79,1.34,.21,.091,0,.34],[7.03,1.42,.46,.225,0,.36],[7.21,1.49,.59,.333,.59,.7],[7.52,1.61,.78,.531,.91,1.01],[7.96,1.74,.964,.769,1.136,1.24],[8.32,1.81,1.05,.895,1.211,1.32],[8.65,1.83,1.116,.967,1.225,1.37],[8.91,1.84,1.166,.986,1.19,1.36],[9.08,1.84,1.185,.991,1.06,1.29],[9.22,1.84,1.196,.99,.711,1.119],[9.35,1.84,1.2,.985,0,.84],[9.6,1.84,1.2,.94,0,.605],[10.21,1.84,1.2,.88,0,.51],[11.14,1.84,1.2,.762,0,.622],[11.56,1.85,1.115,.686,0,.793],[11.94,1.86,.975,.602,0,1.12],[12.36,1.88,.743,.486,0,1.364],[12.75,1.93,.492,.345,0,1.43],[13.06,2,.25,.184,0,1.46],[13.26,2.08,0,0,0,1.47]],C=[[.78,1.83,8.69,12.21,.31],[1.13,1.9,8.73,12.2,.25],[1.48,1.967,8.975,12.19,.206],[1.94,1.992,9.214,12.179,.17],[2.51,2.005,9.49,12.16,.142],[3.02,2.02,9.7,12.096,.121],[3.47,2.055,9.866,12.058,.102],[3.87,2.119,10.02,11.978,.084],[4.2,2.215,10.18,11.86,.067],[4.49,2.33,10.34,11.72,.053],[4.71,2.465,10.53,11.57,.043],[4.875,2.61,10.75,11.41,.03],[4.958,2.73,10.94,11.29,.021],[4.992,2.817,11.18,11.18,0]],D=C.map(([R,I,N,O,z])=>[.94*R,I-.545,N+(O-N)*.235,O-.1*(O-N),z*.83]);for(let R of[-1,1]){[[g,16],[u,1],[a,9],[u,1],[o,12],[u,1],[o,15]].forEach(([N,O],z)=>{A(N,ap(T,O,([X,Y,G,q,W,Z],ne)=>{let se=[0,W,W+.035,Z,Z+.034,1.65,1.695,yi],ue=it.lerp(se[z],se[z+1],ne);return[R*G*Math.sin(ue),Y+q*Math.cos(ue),X]},R>0))});for(let[N,O]of[[9.72,.928],[10.23,.877],[10.74,.812]]){let G=function(q,W,Z,ne,se,ue,_e,ke=0){M(q,R*(X+W*Math.cos(Y)-Z*Math.sin(Y)),2.296+Z*Math.cos(Y)+W*Math.sin(Y),N+ne,se,ue,_e,ke,[0,0,R*Y])},z=Math.asin(.456/O),X=1.2*Math.cos(z),Y=Math.atan(1.2*Math.tan(z)/O);G(u,-.018,0,0,.105,.217,.475,.052),G(g,.006,0,0,.086,.185,.438,.042),G(m,.052,-.047,0,.009,.018,.194),G(d,.054,0,-.11,.012,.173,.015)}for(let N of[C,D]){let O=[0,.35,2.83,3.49,5.9,2*yi];[u,o,u,a,u].forEach((z,X)=>{A(z,ap(N,X===1||X===3?16:3,([Y,G,q,W,Z],ne)=>{let se=it.lerp(O[X],O[X+1],ne);return[R*Y,G+Z*Math.sin(se),(q+W-(W-q)*Math.cos(se))/2]},R<0))})}for(let[N,O,z,X,Y,G,q]of[[a,1.438,10.751,1.71,.437,2.406,.204],[u,1.44,9.57,1.62,.294,.235,.113],[l,1.44,9.496,1.559,.24,.126,.058],[c,1.44,9.44,1.41,.167,.09,.044],[v,1.44,9.389,1.263,.063,.052,.026],[u,1.44,11.94,1.493,.328,.229,.095],[l,1.44,12.047,1.406,.245,.144,.068],[v,1.44,12.119,1.14,.056,.036,.018]])M(N,2.03*R,O,z,X,Y,G,q);for(let N=0;N<5;N++)M(d,2.883*R,1.416,10.26+N*.174,.024,.199,.075,.011,[.25,0,0]);M(R>0?v:y,R*4.868,2.615,11.06,.04,.049,.215,.019)}for(let[R,I]of[[0,7.76],[-1.85,10.5],[1.85,10.5]]){w(h,R,.77,I,.066,.93),w(c,R,.84,I,.109,.42),w(u,R,.65,I,.115,.075),L(c,[R,.38,I],[R*.83,1.2,I+.55],.058);for(let N of[-1,1])w(f,R+N*.149,.255,I,.255,.15,"x"),w(h,R+N*.226,.255,I,.147,.024,"x"),w(c,R+N*.247,.255,I,.07,.03,"x"),M(u,R,.085,I+N*.29,.52,.15,.16,.03)}M(a,0,.098,7.29,.91,.18,.32,.046),M(m,0,.122,7.12,.54,.04,.02);for(let R of[-1,1])L(u,[R*.36,.11,7.32],[R*.31,.35,7.76],.057),w(c,R*.31,.28,7.76,.12,.113,"x");let U=4.6;M(c,U,.452,6.664,1.492,.216,.926,.067),M(d,U,.564,6.662,1.37,.071,.879,.026),M(l,U,.916,6.646,1.263,.762,.86,.12),M(o,U,.914,6.681,1.39,.718,.824,.125),M(a,U,.968,6.617,.817,.792,.898,.094),M(u,U,1.298,6.577,.813,.078,.86,.035),M(o,U,1.341,6.576,.817,.113,.871,.054),M(l,U,1.164,6.174,.793,.281,.177,.056),M(c,U,1.168,6.077,.279,.23,.041,.02),M(f,U,1.168,6.052,.24,.191,.021);for(let R=-2;R<=2;R++)M(d,U,1.168+R*.034,6.037,.236,.011,.018);M(u,U,.918,6.155,.626,.211,.072,.029),M(l,U,.918,6.111,.589,.178,.043,.02),x("TUG   /   02",U,1.342,6.137,.523,.083);for(let R of[-.068,0,.068])w(v,U+R,.921,6.083,.015,.029,"z");for(let[R,I,N,O]of[[d,1.403,.314,.052],[u,1.432,.289,.046],[c,1.477,.269,.081],[u,1.52,.23,.015],[l,1.53,.203,.016],[h,1.54,.167,.014],[u,1.557,.073,.036],[y,1.58,.05,.018]])w(R,U,I,6.51,N,O);for(let R=0;R<12;R++){let I=R*yi/6;w(d,U+.247*Math.cos(I),1.519,6.51+.247*Math.sin(I),.013,.012)}P(u,[[U-.35,1.313,6.972],[U-.34,1.507,6.972],[U-.25,1.546,6.972],[U+.25,1.546,6.972],[U+.34,1.507,6.972],[U+.35,1.313,6.972]],.025,24),M(c,U,1.394,6.915,.442,.149,.16,.052);for(let R of[-1,1]){let I=U+R*.552;for(let z of[6.352,6.928]){w(f,I,.189,z,.189,.157,"x");for(let X of[-1,1])w(l,I+X*.08,.189,z,.16,.019,"x"),w(u,I+X*.093,.189,z,.125,.012,"x"),w(c,I+X*.102,.189,z,.107,.012,"x");for(let X=0;X<16;X++){let Y=X*yi/8;M(c,I,.189+.188*Math.cos(Y),z+.188*Math.sin(Y),.147,.007,.011,0,[Y,0,0])}L(u,[I+R*.12,.192,z],[I+R*.12,.36,z+.06],.041),w(d,I+R*.13,.189,z,.061,.06,"x"),w(u,I+R*.165,.189,z,.039,.019,"x"),M(c,I,.451,z,.433,.222,.383,.051),w(u,I+R*.174,.576,z,.03,.031)}M(d,U+R*.695,.931,6.7,.04,.453,.611,.02),M(o,U+R*.713,.931,6.7,.034,.427,.582,.016),M(u,U+R*.731,.961,6.71,.026,.289,.422,.012),M(f,U+R*.746,.961,6.71,.009,.251,.384);for(let z=-4;z<=4;z++)M(d,U+R*.751,.961,6.71+.04*z,.014,.243,.014);for(let z of[6.36,6.931])w(d,I,1.266,z,.049,.072),w(u,I,1.309,z,.043,.025);P(u,[[I,1.29,6.36],[I,1.414,6.383],[I,1.451,6.462],[I,1.451,6.835],[I,1.414,6.915],[I,1.29,6.931]],.026,24),P(f,[[U+R*.144,1.407,6.866],[U+R*.254,1.46,6.821],[U+R*.429,1.407,6.666],[I,1.34,6.465],[I,1.257,6.457]],.036),w(u,I,1.289,6.457,.049,.045);let N=U+R*.268;M(d,N,1.166,6.075,.222,.21,.109,.051),M(u,N,1.166,6.04,.207,.196,.083,.04),M(m,N,1.166,6.001,.167,.153,.048,.023),M(p,N,1.166,5.978,.125,.108,.008);for(let z of[-1,1])M(d,N+z*.036,1.166,5.968,.007,.16,.012),M(d,N,1.166+z*.032,5.968,.17,.007,.012);let O=U+R*.533;for(let[z,X,Y,G]of[[l,6.271,.176,.14],[u,6.2,.161,.062],[c,6.157,.138,.077],[d,6.116,.13,.024],[h,6.051,.101,.131],[u,5.998,.116,.044]])w(z,O,.956,X,Y,G,"z");P(f,[[O+R*.084,1.1,6.267],[O+R*.091,1.118,6.123],[O+R*.049,1.076,5.956],[O,1.02,5.953]],.019),w(c,O-R*.067,.956,5.954,.098,.299,"x"),w(u,O+R*.09,.956,5.954,.078,.038,"x"),w(l,O+R*.115,.956,5.954,.056,.025,"x");for(let z of[-1,1]){S(h,[[.16,.009],[.16,.085],[.217,.141],[.336,.141],[.384,.115],[.384,.066],[.305,.087],[.249,.087]].map(([Y,G])=>[-R*Y,z*G]),.096,.009,[O,.956,5.891]);for(let[Y,G]of[[.202,.078],[.349,.111]])w(d,O-R*Y,.956+z*G,5.879,.017,.014,"z");for(let Y=0;Y<4;Y++)M(l,O-R*(.263+.027*Y),.956+z*.077,5.937,.021,.033,.093)}}M(c,-6,.121,6.6,1.58,.23,1.39,.04);for(let R of[-6.49,-6,-5.51]){for(let N of[6.32,6.88]){w(a,R,.971,N,.211,1.48),w(o,R,1.69,N,.212,.211,"y",.085),w(u,R,1.851,N,.062,.167),w(h,R,1.169,N,.215,.49);for(let O of[.53,1.56])w(u,R,O,N,.222,.083);w(c,R,1.93,N,.041,.32)}w(c,R,2.08,6.6,.045,.64,"z"),w(u,R,1.81,6.158,.128,.165,"z"),w(o,R,1.81,6.071,.089,.016,"z"),w(l,R,1.81,6.078,.109,.017,"z");for(let N=-3;N<=3;N++){let O=N*yi/5;M(d,R-.073*Math.sin(O),1.81+.073*Math.cos(O),6.061,.006,.017,.007,0,[0,0,O])}let I=.43+(R+6)*.88;M(a,R-.033*Math.sin(I),1.81+.033*Math.cos(I),6.055,.009,.071,.009,0,[0,0,I]),w(u,R,1.81,6.05,.014,.017,"z"),P(d,[[R,1.81,6.18],[R,2.011,6.19],[R,2.08,6.32]],.034,9),M(l,R,1.061,6.108,.12,.241,.04,.018),M(v,R,1.061,6.084,.078,.171,.015)}w(u,-6,2.08,6.6,.054,1.39,"x");for(let R of[-6.747,-5.253]){for(let I of[5.96,7.24])M(c,R,1.182,I,.082,2.122,.087);M(c,R,2.232,6.6,.09,.087,1.36),M(u,R,1.29,6.6,.09,.083,1.34);for(let I of[.44,1.34,2.23])w(u,R,I,5.921,.04,.032,"z")}for(let R of[.44,1.34,2.23])M(c,-6,R,5.96,1.52,.091,.086);M(m,-6,2.224,5.913,1.19,.025,.009),x("FUEL   /   06",-6,1.344,5.911,1.23,.2),b(),M(l,0,3.15,14.08,16,6.3,.18),M(l,0,6.39,9,16,.18,10);for(let R of[-1,1]){M(l,R*8.09,3.15,9,.18,6.3,10),M(c,R*7.894,.226,9,.204,.452,10),M(u,R*7.788,.429,9,.037,.043,10),M(a,R*7.949,2.16,9,.079,3.235,10);for(let N=0;N<5;N++){let O=5+N*2;M(d,R*7.787,.241,O,.053,.159,.769),M(m,R*7.759,.241,O,.018,.087,.641);for(let q of[.684,.952])w(u,R*7.808,q,O,.015,2,"z");for(let q of[-1,1])w(u,R*7.808,.703,O+q*.496,.017,.509),M(l,R*7.868,2.196,O+q*.608,.072,3.071,.117);M(c,R*7.849,1.857,O,.097,.978,.186,.042),M(d,R*7.789,1.857,O,.048,.9,.134),M(m,R*7.762,1.857,O,.022,.762,.055),M(c,R*7.591,3.184,O,.794,.141,1.461,.053),M(u,R*7.192,3.215,O,.028,.033,1.333),M(m,R*7.19,3.151,O,.027,.052,.321);for(let q of[3.4,3.551])w(d,R*7.226,q,O,.016,1.335,"z");for(let q of[-.66,0,.66])w(u,R*7.226,3.4,O+q,.017,.316);M(c,R*4,6.222,O,7.91,.147,1.932);for(let q of[1.31,3.13,5.23])M(l,R*q,6.038,O,.236,.239,2);let z=[[7.762,0],[7.762,2.21],[7.453,3.27],[7.231,4.082],[6.713,4.429],[2.106,5.873],[0,5.873]],X=[[8,0],[8,2.27],[7.765,3.4],[7.531,4.243],[6.87,4.711],[2.144,6.182],[0,6.182]],Y=z.concat(X.reverse()).map(([q,W])=>[R*q,W]),G=O+.785;S(c,Y,.144,.01,[0,0,G]);for(let q=1;q<z.length;q++){let[W,Z]=z[q-1],[ne,se]=z[q];L(u,[R*W,Z,G],[R*ne,se,G],.029),q===5&&L(m,[R*W,Z,G-.027],[R*ne,se,G-.027],.009)}}M(a,R*3.03,2.801,13.967,6.018,5.591,.098);for(let N=0;N<15;N++)M(l,R*(.274+N*.388),2.638,13.901,.369,5.261,.06);M(u,R*.103,2.656,13.843,.047,5.291,.059),M(c,R*6.095,2.768,13.882,.244,5.478,.179),M(m,R*6.041,2.138,13.784,.031,4.21,.031);let I=[[.385,.01],[.385,3.846],[1.058,4.514],[4.803,4.514],[5.604,3.698],[5.604,.01]];for(let N=1;N<I.length;N++){let[O,z]=I[N-1],[X,Y]=I[N];L(d,[R*O,z,13.836],[R*X,Y,13.836],.047),L(u,[R*O,z,13.792],[R*X,Y,13.792],.014)}M(u,R*3.5,.336,13.835,6.943,.053,.071);for(let N of[1.241,3.071,4.958,6.992])M(d,R*N,.177,13.846,.671,.134,.126),M(m,R*N,.177,13.781,.563,.073,.032)}for(let R of[-1.13,0,1.13]){let I=Array.from({length:16},(N,O)=>{let z=O%2?.397:.521;return[R+z*Math.cos(O*yi/8),5.377+z*Math.sin(O*yi/8),13.753]});for(let N=0;N<16;N++)L(u,I[N],I[(N+1)%16],.032)}return M(a,0,5.363,13.888,3.527,1.077,.18),M(d,0,4.547,13.838,3.291,.563,.149,.045),x("BAY  03    /    SURVEY",0,4.547,13.759,3.186,.494),b(),{update(R){y.emissiveIntensity=.45+2.9*Math.pow(.5+.5*Math.sin(R*4),6)}}}var g_={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Mission complete"},x_=["EARLY","MIDDLE","LATE"],vu="#89f8f2",lp="#ffc26d";function v_(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d");if(!e)throw new Error("Enamel inlay requires Canvas 2D.");let t=e.createImageData(512,512),n=4889;for(let r=0;r<t.data.length;r+=4){n=Math.imul(1664525,n)+1013904223>>>0;let o=(n>>>28)-8;t.data[r]=12+o,t.data[r+1]=43+o,t.data[r+2]=89+2*o,t.data[r+3]=255}e.putImageData(t,0,0),e.lineJoin="round",e.shadowColor="#000b18",e.shadowBlur=4,e.shadowOffsetY=3;for(let r=0;r<=2;r++)for(let o=0;o<=2;o++){e.save(),e.translate(256*o,256*r),e.strokeStyle="#bc813f",e.lineWidth=3.7;for(let a=0;a<2;a++)e.scale(-1,1),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(13,60,48,59,57,71),e.lineTo(71,71),e.lineTo(71,85),e.bezierCurveTo(82,118,116,118,128,128),e.bezierCurveTo(116,138,82,138,71,171),e.lineTo(71,185),e.lineTo(57,185),e.bezierCurveTo(48,197,13,196,0,256),e.stroke();e.fillStyle="#efbc74";for(let a=0;a<4;a++)e.beginPath(),e.ellipse(10,0,10,4,0,0,2*Math.PI),e.fill(),e.rotate(Math.PI/2);e.restore()}let s=new Qt(i);return s.wrapS=s.wrapT=At,s.colorSpace=mt,s.anisotropy=4,s}function y_(i){let e=document.createElement("canvas");e.width=1200,e.height=i?180:360;let t=e.getContext("2d");if(!t)throw new Error("Terminal displays require Canvas 2D.");let n=new Qt(e);n.colorSpace=mt,n.anisotropy=4;let s=new vt({map:n,toneMapped:!1}),r=new we(new yt(1.16,i?.174:.348),s),o=t.createLinearGradient(0,0,0,e.height);o.addColorStop(0,"#0e2b40"),o.addColorStop(.35,"#071c31"),o.addColorStop(1,"#031223");function a(c,h,u,d,f,g){t.fillStyle=f,t.font="bold "+d+"px Menlo, Consolas, monospace",t.fillText(c,h,u,g)}function l(c,h,u,d){let f=h?lp:vu,g=h?"ACTIVE":"STANDBY",v=h?g_[u.scene]:"Awaiting link";if(t.fillStyle=o,t.fillRect(0,0,1200,e.height),t.fillStyle=f,t.fillRect(0,0,13,e.height),i){a(c,40,77,66,"#edfaff",285),a(g,40,146,58,f,285),t.fillStyle="#507081",t.fillRect(350,24,3,132),a(v,390,121,90,f,783),n.needsUpdate=!0;return}if(a(c,48,105,90,"#edffff",760),a(g,866,88,62,f,300),t.fillStyle="#417081",t.fillRect(48,138,1100,3),d)d.forEach((m,p)=>{let y=48+567*p;a((p?"R":"L")+" / "+x_[u.row]+"  #"+m.seq,y,216,49,vu,520);let A=c==="02 GATE"?"Slot "+m.slot:"Rx "+m.receipt;a(A,y,313,79,"#e9f6f6",516)});else{a(v,48,245,85,f,1030);for(let m=0;m<36;m++)t.fillStyle=m%6?"#396471":f,t.fillRect(50+31*m,305,16,9)}n.needsUpdate=!0}return{mesh:r,paint:l}}function hp(i){let e=(_,E=.45,T=.38)=>new We({color:_,metalness:E,roughness:T}),t=e(15850172,.18,.25),n=e(1059409,.34,.27),s=e(2503750,.55,.32),r=e(15115602,.64,.24),o=e(9982758,.58,.33),a=e(331288,.28,.26),l=new We({map:v_(),metalness:.29,roughness:.28}),c=(_,E)=>new vt({color:new Be(_).multiplyScalar(E),toneMapped:!1}),h=c(vu,1.15),u=c(lp,1.95),d=c(16755526,1.4),f=new Map;function g(_,E,T,C,D,U){if(T===l){let{position:I,uv:N}=E.attributes;for(let O=0;O<I.count;O++)N.setXY(O,I.getX(O)/.42,I.getY(O)/.42)}let R=E.index?E.toNonIndexed():E;R!==E&&E.dispose(),R.translate(C,D,U).applyMatrix4(_),f.has(T)||f.set(T,[]),f.get(T).push(R)}function v(_,E,T,C,D,U,R,I,N=0){g(_,N?new Gn(U,R,I,N>.025?2:1,N):new Ke(U,R,I),E,T,C,D)}function m(_,E,T,C,D,U,R){let I=new dt(U,U,R,U>.08?48:20);g(_,I.rotateX(Math.PI/2),E,T,C,D)}function p(_,E,T,C,D,U,R){g(_,new Nt(U,R,6,U>.08?48:24),E,T,C,D)}function y(_,E,T,C,D){return E.position.set(T,C,D),E.applyMatrix4(_),i.add(E),E}function A(_){v(_,a,0,.029,0,1.66,.058,.546,.025),v(_,o,0,.069,0,1.61,.043,.518,.018),v(_,d,0,.091,0,1.55,.009,.493),v(_,s,0,.13,0,1.57,.07,.5,.029),v(_,n,0,.44,-.042,1.344,.607,.372,.069),v(_,a,0,.421,.144,.997,.398,.034,.014);for(let E=0;E<8;E++)v(_,s,0,.252+E*.047,.165,.964,.018,.023,.005);for(let E of[-1,1]){let T=E*.624;v(_,s,T,.432,-.01,.235,.566,.444,.079),v(_,o,T,.42,.2,.134,.476,.034,.017),v(_,a,T,.42,.215,.091,.45,.023,.01),v(_,r,T,.42,.224,.042,.424,.019,.008),v(_,d,T,.452,.234,.012,.234,.004);for(let C of[.198,.636])v(_,r,T,C,-.01,.245,.03,.465,.014)}v(_,a,0,.665,-.008,1.7,.055,.452,.024),v(_,o,0,.696,-.008,1.743,.029,.477,.014),v(_,s,0,.733,-.023,1.77,.065,.484,.031)}function b(_,E){let T=new Lt,C=E?-.4:-.298;T.moveTo(-.77,C),T.lineTo(.77,C),T.quadraticCurveTo(.873,C,.873,C+.109),E?(T.lineTo(.873,-.178),T.bezierCurveTo(.873,-.015,.728,-.033,.637,.14),T.bezierCurveTo(.532,.34,.464,.397,.256,.397),T.lineTo(-.256,.397),T.bezierCurveTo(-.464,.397,-.532,.34,-.637,.14),T.bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178)):(T.lineTo(.873,.142),T.quadraticCurveTo(.873,.298,.716,.298),T.lineTo(-.716,.298),T.quadraticCurveTo(-.873,.298,-.873,.142)),T.lineTo(-.873,C+.109),T.quadraticCurveTo(-.873,C,-.77,C),T.closePath();let D=new zt(T,{depth:.037,bevelEnabled:!1,curveSegments:9}),{position:U}=D.attributes,R=_.elements[6],I=_.elements[5];for(let O=0;O<U.count;O++){let z=U.getY(O),X=U.getZ(O)-.037;if(X<-.02){let Y=-(E?.265:.323)-z*R;U.setY(O,z+R*Y),U.setZ(O,I*Y)}else U.setZ(O,X)}D.computeVertexNormals(),g(_,D,s,0,0,0);function N(O,z,X,Y,G){let q=new zt(T,{curveSegments:8,depth:.006,bevelSize:G,bevelThickness:G,bevelSegments:2});g(_,q.scale(z,X,1),O,0,0,Y)}N(o,1,1,-.005,.018),N(r,.976,.956,.008,.01),N(a,.946,.905,.019,.005),N(l,.926,.879,.024,.003)}function M(_){m(_,a,0,.024,.041,.144,.022),p(_,o,0,.024,.051,.133,.009),m(_,o,0,.024,.054,.131,.025),p(_,r,0,.024,.065,.126,.006),m(_,a,0,.024,.064,.108,.015),m(_,o,0,.024,.074,.101,.013),p(_,r,0,.024,.081,.094,.002);let T=[];for(let U=0;U<16;U++){let R=U*Math.PI/8,I=U%2?.029:.089;T.push([I*Math.sin(R),I*Math.cos(R),.082])}let C=[];for(let U=0;U<T.length;U++)C.push(0,0,.111,...T[(U+1)%T.length],...T[U]);let D=new He;return D.setAttribute("position",new be(C,3)),D.setAttribute("uv",new be(new Float32Array(C.length/3*2),2)),D.computeVertexNormals(),g(_,D,r,0,.024,0),y(_,new we(new Nt(.114,.007,8,56),u),0,.024,.068)}function w(_){function E(T,C,D,U){let R=new dt(D,D,U,36).rotateZ(Math.PI/2);g(_,R,T,C,.221,.135)}E(t,0,.053,.54);for(let T of[-1,1]){let C=.31*T;v(_,a,C,.215,.041,.12,.166,.028,.013),v(_,o,C,.211,.088,.101,.14,.118,.033),E(o,C,.076,.102),E(r,T*.278,.082,.022),E(r,T*.331,.077,.041),E(s,T*.263,.065,.009),E(a,T*.355,.063,.017),E(r,T*.367,.058,.01),m(_,o,C,.221,.207,.015,.015),m(_,a,C,.221,.214,.007,.008);for(let[D,U]of[[.734,-.161],[.688,-.29],[.542,.087]])m(_,a,D*T,U,.035,.024,.009),m(_,r,D*T,U,.042,.019,.009),v(_,o,D*T,U,.047,.025,.004,.002)}}function P(_){function E(T,C,D,U,R,I=-.1){g(_,new dt(D,U,R,36),T,.69,C,I)}E(s,1.094,.074,.114,.41,-.139),E(o,1.286,.141,.072,.084),E(a,1.328,.155,.155,.019),E(d,1.339,.152,.152,.009),E(r,1.352,.164,.16,.018),E(s,1.37,.159,.164,.02)}function L(_,E,T,C){let D=_==="main",U=new nt().makeTranslation(T,0,C),R=new nt().makeRotationX(-.54).setPosition(T,1.016,C+(D?0:.058));A(U),b(R,D);let I=D?-.241:0,N=D?.174:.348;v(R,o,0,I,.034,1.245,N+.079,.023,.011),v(R,r,0,I,.043,1.222,N+.06,.018,.008),v(R,a,0,I,.05,1.207,N+.048,.021,.01);let O=y_(D);y(R,O.mesh,0,I,.061);let z;if(D)z=M(R),w(R),P(U);else{z=y(R,new we(new Ke(.36,.013,.006),h),0,.186,.062);for(let Y of[-1,1]){let G=Y*.715;for(let q of[-1,1])m(R,r,G,q*.207,.038,.012,.009);for(let q of[-1,1])v(R,a,G+q*.04,.088,.043,.07,.146,.024,.01),_==="gate"?(m(R,o,G+q*.04,.07,.065,.027,.026),v(R,r,G+q*.04,.097,.083,.023,.069,.022,.006)):v(R,t,G+q*.04,.09,.063,.052,.102,.024,.008);for(let q=0;q<3;q++)v(R,q?s:r,G,-.044-q*.054,.047,.133,.04,.028,.007)}}let X=[];if(!D)for(let Y of[-1,1]){let G=Y*.406;v(U,s,G,1.305,-.169,.62,.359,.172,.038),v(U,n,G,1.373,-.136,.748,.339,.247,.075),v(U,o,G,1.373,-.037,.719,.325,.102,.049),v(U,r,G,1.373,-.008,.704,.308,.059,.029),v(U,a,G,1.373,.013,.679,.284,.031,.015);for(let q of[-.291,.291])for(let W of[-.1,.1])m(U,o,G+q,1.373+W,.03,.011,.008);if(_==="gate"){v(U,o,G,1.373,.034,.493,.024,.014),v(U,h,G,1.373,.042,.399,.004,.004);for(let q of[-.199,0,.199]){let W=G+q;m(U,s,W,1.373,.04,.066,.024),p(U,o,W,1.373,.051,.057,.006),m(U,a,W,1.373,.052,.042,.009),p(U,s,W,1.373,.057,.033,.003)}X.push(y(U,new we(new dt(.062,.073,.043,32).rotateX(Math.PI/2),r),G,1.373,.077))}else v(U,s,G,1.377,.048,.516,.142,.056,.024),v(U,a,G,1.392,.071,.457,.074,.03,.01),v(U,r,G,1.307,.064,.533,.021,.092,.007),v(U,o,G,1.441,.078,.404,.012,.016,.005),v(U,h,G,1.441,.087,.256,.005,.003),X.push(y(U,new we(new Gn(.348,.043,.105,2,.009),t),G,1.392,.103))}return(Y,G,q)=>{let W=_===q,ne=["trace","proof","contain","outcome","solved"].includes(Y.scene)&&_!=="main"?G:null;O.paint(E,W,Y,ne),z.material=W?u:h,X.forEach((se,ue)=>{let _e=ne?.[ue];if(_==="gate"){se.visible=!!_e;let ke=_e?.slot==="A"?-.199:_e?.slot==="B"?.199:0;se.position.x=T+(ue?.406:-.406)+ke}else se.visible=_e?.receipt==="A"||_e?.receipt==="B"})}}let S=[L("main","01 MAIN",0,-.28),L("gate","02 GATE",-4,-5.28),L("archive","03 ARCHIVE",4,-5.28)];for(let[_,E]of f){i.add(new we(_t(E),_));for(let T of E)T.dispose()}f.clear();function x(_,E,T){for(let C of S)C(_,E,T)}return x({scene:"deck"},[],"main"),{update:x}}var eo=6.3,yu=Math.PI*2;function __(){return new ht({transparent:!0,depthWrite:!1,side:Kt,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function M_(){let i=document.createElement("canvas");i.width=768,i.height=320;let e=i.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new Qt(i);return t.colorSpace=mt,t.anisotropy=4,new vt({map:t,toneMapped:!1})}function b_(){return new ht({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function E_(){let i=[],t=yu/10;for(let n=0;n<10;n++){let s=new yt(1,1,8,12),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)+.5,l=r.getY(o)+.5,c=t*(n-1.025*a)+.78*(1-l)**2,h=.253+.146*l,u=.047+.037*l+.024*a+.006*Math.sin(Math.PI*a);r.setXYZ(o,h*Math.cos(c),h*Math.sin(c),u)}s.computeVertexNormals(),i.push(s)}return _t(i)}function up(i){let e=new rt;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,i.add(e);function t(x,_,E,T=0,C=0,D=0){let U=new we(_,E);return U.position.set(T,C,D),x.add(U),U}let n=new We({color:2178138,metalness:.63,roughness:.26}),s=new We({color:264984,metalness:.49,roughness:.28}),r=new We({color:14524764,metalness:.69,roughness:.24}),o=new We({color:4982534,emissive:16721674}),a=new vt({color:16758340,toneMapped:!1}),l=t(e,new yt(16,eo),__(),0,0,-.05),c=new rt;e.add(c),t(c,new Ke(16,.18,.092),s),t(c,new Ke(16,.018,.008),o,0,-.06,.05),t(c,new Ke(16,.014,.01),r,0,.079,.05);let h=[],u=[];for(let x=-8;x<8;x++){h.push(new Ke(.976,.094,.01).translate(x+.5,.022,.051));for(let _=0;_<3;_++)u.push(new Ke(.044,.06,.004).rotateZ(Math.sign(x+.5)*.44).translate(x+.41+_*.09,.022,.058))}t(c,_t(h),n),t(c,_t(u),a);let d=c.clone();e.add(d);let f=new rt;t(f,new Gn(1.4,.63,.072,2,.036),r),t(f,new yt(1.348,.571),M_(),0,0,.037),f.position.set(-4.17,.86,0);let g=f.clone();g.position.x=-f.position.x,e.add(f,g);let v=new rt;e.add(v);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([x,_])=>new ce(x,_));t(v,new $n(m,80),s).rotation.x=Math.PI/2,t(v,new $i(.4,.495,80),n,0,0,.083);let p=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([x,_,E])=>new Nt(x,_,8,80).translate(0,0,E));t(v,_t(p),r),t(v,new Nt(.423,.007,6,80),o,0,0,.094),t(v,new dt(.238,.248,.05,64,1,!0),s,0,0,.077).rotation.x=Math.PI/2;let y=new rt;v.add(y);let A=[],b=[];for(let x=0;x<12;x++){let _=x*yu/12;A.push(new Nt(.471,.008,6,9,.29).rotateZ(_+.117)),b.push(new Ji(.021).translate(.47,0,0).rotateZ(_))}t(v,_t(A),a,0,0,.087),t(v,_t(b),r,0,0,.088),t(y,E_(),n);let M=new en(.24,64,20,0,yu,0,Math.PI/2);M.rotateX(Math.PI/2).scale(1,1,.52);let w=t(v,M,b_(),0,0,.077),P=0;function L(x,_,E){if(P=it.clamp(P+(E?1.18:-1.48)*_,0,1),e.visible=P>0,!e.visible)return;let T=it.smootherstep(P,0,1),C=eo*(1-T),D=Math.min(1,eo*T/.36);c.scale.y=d.scale.y=D,c.position.y=C+.09*D,d.position.y=eo-.09*D,l.position.y=eo-eo*T/2,l.scale.y=T;let U=it.smoothstep(T,.82,1);f.visible=g.visible=U>0,f.scale.y=g.scale.y=U,v.position.y=3.38+.047*Math.sin(x*1.8),v.scale.setScalar(it.smoothstep(T,.52,.77)),v.visible=T>.52,y.rotation.z=x*.17+(1-T)*3;let R=.15*(1+Math.cos(4*x))+(1-U)*Math.pow(Math.cos(10*P),4);w.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(x*1.36)),w.material.uniforms.flash.value=R,o.emissiveIntensity=1.05+R*1.65,l.material.uniforms.clock.value=x,l.material.uniforms.flash.value=R}function S(x){e.rotation.y=x?Math.PI:0}return{update:L,faceLab:S}}var _i=Math.PI,Ts=14732979,Mn=927565,ei=2571347,ir=463647,nn=13797951;function w_(){let e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=(s+.5)/128,o=(n+.5)/128,a=.5-.25*Math.cos(2*_i*o),l=Math.abs(Math.abs(2*r-1)-a),c=Math.hypot(Math.abs(2*r-1)-.25,2*Math.min(o,1-o)),h=3*Math.sin(s*419+n*31)*Math.cos(n*19-s*37),u=4*(s+n*128),d=c<.042?1:.65*(1-it.smoothstep(l,.006,.025));e[u]=12+147*d+h,e[u+1]=37+68*d+h,e[u+2]=78-24*d+h,e[u+3]=255}let t=new Vt(e,128,128);return t.colorSpace=mt,t.magFilter=xt,t.minFilter=Rt,t.generateMipmaps=!0,t.wrapT=t.wrapS=At,t.needsUpdate=!0,t}function bn(i,e,t,n,s){let r=new rt;return r.name=e,r.position.set(t,n,s),i.add(r),r}function fp(i){let e=bn(i,"Vega",0,0,0),t=new We({vertexColors:!0,metalness:.41,roughness:.29}),n=new We({map:w_(),metalness:.29,roughness:.26}),s=new We({color:15901518,metalness:.73,roughness:.23}),r=new We({color:200736,metalness:.48,roughness:.16}),o=new We({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new vt({vertexColors:!0}),l=new We({color:10176790,emissive:16749086}),c=new We({color:15246165,emissive:16747284}),h=new Map;function u(I,N,O,z,X,Y,G=0,q=0,W=0){if(N.index){let se=N.toNonIndexed();N.dispose(),N=se}let Z=O.isMaterial?O:t;if(Z.map||N.deleteAttribute("uv"),N.rotateX(G).rotateY(q).rotateZ(W).translate(z,X,Y),Z===t){let se=new Be(O),ue=new Float32Array(N.attributes.position.count*3);for(let _e=0;_e<ue.length;_e+=3)se.toArray(ue,_e);N.setAttribute("color",new ot(ue,3))}h.has(I)||h.set(I,new Map);let ne=h.get(I);ne.has(Z)||ne.set(Z,[]),ne.get(Z).push(N)}function d(I,N,O,z,X,Y,G,q,W,...Z){let ne=new Gn(Y,G,q,W>.075?5:W>.04?3:W>.01?2:1,W);if(N===n){let se=ne.attributes.uv;for(let ue=0;ue<se.count;ue++)se.setXY(ue,se.getX(ue)*3,se.getY(ue)*2)}u(I,ne,N,O,z,X,...Z)}function f(I,N,O,z,X,Y,G,q,W="y"){let Z=Y<.012?8:Y<.07?16:32;u(I,new dt(Y,G,q,Z),N,O,z,X,W==="z"?_i/2:0,0,W==="x"?-_i/2:0)}function g(I,N,O,z,X,Y,G,q="x"){u(I,new Nt(Y,G,6,Y>.06?36:24),N,O,z,X,0,q==="x"?_i/2:0)}function v(I,N,O,z,X,Y,G){let q=[],W=[],Z=[],ue=_i*Y/2,_e=z-2*Y,ke=X-2*Y,V=4*ue+2*(_e+ke),le=[0,ue+_e,2*ue+_e+ke,3*ue+2*_e+ke,V];for(let[ae,[oe,ve]]of G.entries())for(let fe=0;fe<37;fe++){let de=Math.floor(fe/9),Ve=fe%9/8,ze=(de+Ve)*_i/2,k=(de===1||de===2?-1:1)*(z/2-Y),F=(de%4<2?1:-1)*(X/2-Y);if(q.push(k+(Y+ve)*Math.cos(ze),F+(Y+ve)*Math.sin(ze),oe),W.push(14*(le[de]+ue*Ve)/V,ae/(G.length-1)),fe&&ae){let $=ae*37+fe;Z.push($-37-1,$-37,$,$-37-1,$,$-1)}}let re=new He;re.setIndex(Z),re.setAttribute("position",new be(q,3)),re.setAttribute("uv",new be(W,2)),re.computeVertexNormals(),u(I,re,N,0,O,0)}function m(I,N,O,z,X){let Y=new Lt;for(let G=0;G<16;G++){let q=G*_i/8,W=G%2?z*.58:z;Y[G?"lineTo":"moveTo"](Math.sin(q)*W,Math.cos(q)*W)}Y.closePath(),u(I,new Ki(Y),X,0,N,O)}let p=bn(e,"Pelvis",0,.59,0),y=bn(p,"Breathing chassis",0,.085,0);d(p,Mn,0,.012,0,.325,.138,.214,.06),d(p,ei,0,.023,0,.332,.032,.22,.015),d(p,nn,0,.024,.111,.072,.03,.009,.004),f(p,ir,0,.095,0,.111,.121,.08),f(p,nn,0,.097,0,.118,.118,.014),d(y,Ts,0,.167,0,.39,.274,.278,.094),d(y,n,0,.175,.094,.283,.235,.114,.055),v(y,s,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),d(y,ei,0,.167,-.112,.253,.213,.103,.046);for(let I=0;I<4;I++)d(y,ir,0,.118+I*.031,-.164,.146,.013,.01,.004);f(y,ir,0,.198,.15,.061,.061,.012,"z"),g(y,s,0,.198,.156,.056,.0045,"z"),m(y,.198,.157,.051,s),m(y,.198,.158,.031,Mn),m(y,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((I,N)=>{for(let[O,z,X,Y]of I){let G=(X-O)*.022,q=(Y-z)*.028;u(y,new Ke(Math.hypot(G,q)+.003,.0045,.003),Ts,(N-1.5)*.035+(O+X-1)*.011,.098+(z+Y)*.014,.152,0,0,Math.atan2(q,G))}}),f(y,ei,0,.313,0,.093,.111,.071),f(y,nn,0,.307,0,.105,.105,.015);let b=bn(y,"Gimbal",0,.342,0);d(b,Ts,0,.151,-.01,.521,.352,.398,.128),v(b,n,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let I of[-.077,.027])v(b,s,.151,.521,.352,.128,[[I-.005,-.001],[I-.003,.006],[I+.003,.006],[I+.005,-.001]]);v(b,Mn,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),v(b,s,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),d(b,r,0,.151,.157,.473,.262,.116,.057),d(b,Mn,0,.15,-.195,.225,.095,.04,.019),d(b,o,0,.151,-.216,.114,.009,.006,.003);let M=bn(b,"Eyes",0,.166,.215),w=bn(b,"Transmitter",0,.075,.215),P=[];for(let I=0;I<=3;I++){let N=bn(w,"Voice lamps",0,.0012*I*I,0);for(let O of I?[-1,1]:[1])d(N,c,O*.012*I,0,0,.008,.007,.005,.0025);P.push(N)}let L=bn(b,"Aerial",.265,.171,-.068);f(L,ei,0,.073,0,.006,.012,.151),f(L,nn,0,.09,0,.012,.013,.024),f(L,nn,0,.144,0,.015,.008,.019),u(L,new en(.015,14,10),c,0,.159,0);let S=[],x=.277;for(let I of[-1,1]){let N=bn(M,"Optic",I*.091,0,0),O=new No(.025,.041,6,20,6),z=O.attributes.position,X=new ot(new Float32Array(z.count*3),3);for(let se=0;se<z.count;se++){let _e=Math.max(0,z.getZ(se)/.025)**2*(1+6*z.getY(se));X.setXYZ(se,.012+.66*_e**3,.29+2.2*_e,.56+2.9*_e)}O.setAttribute("color",X),O.scale(1,1,.33),u(N,O,a,0,0,0),f(b,ei,I*.25,.146,-.025,.105,.105,.052,"x"),f(b,Mn,I*.28,.146,-.025,.096,.096,.014,"x"),g(b,s,I*.281,.146,-.025,.096,.0075),g(b,s,I*.288,.146,-.025,.071,.003),f(b,ir,I*.29,.146,-.025,.065,.065,.012,"x"),g(b,s,I*.294,.146,-.025,.055,.005),f(b,s,I*.297,.146,-.025,.031,.031,.01,"x"),f(b,l,I*.302,.146,-.025,.021,.021,.004,"x");for(let se=0;se<8;se++){let ue=se*_i/4;f(b,s,I*.288,.146+.081*Math.sin(ue),-.025+.081*Math.cos(ue),.0045,.0045,.005,"x")}for(let se=-1;se<=1;se++)d(b,ei,I*.147+se*.018,.124,-.207,.009,.04,.009,.004,0,0,I*.26);let Y=bn(y,"Shoulder",I*.229,.222,0),G=bn(Y,"Elbow",0,-.221,0);f(Y,ei,0,0,0,.068,.068,.133,"x"),d(Y,Mn,I*.02,.003,0,.124,.148,.167,.057),f(Y,nn,I*.081,.006,0,.042,.042,.012,"x"),f(Y,Mn,I*.088,.006,0,.032,.032,.009,"x"),f(Y,nn,I*.093,.006,0,.015,.015,.005,"x"),d(Y,nn,I*.022,0,.083,.045,.009,.004,.002),f(Y,Mn,0,-.128,0,.054,.039,.148),f(Y,nn,0,-.172,0,.05,.049,.014),f(G,ei,0,0,0,.049,.049,.105,"x"),f(G,ir,I*.053,0,0,.032,.032,.009,"x"),d(G,Ts,0,-.11,0,.114,.151,.126,.042),d(G,Mn,I*.056,-.11,0,.008,.083,.038,.004),d(G,nn,I*.061,-.11,0,.004,.059,.008,.002),f(G,Mn,0,-.18,0,.055,.05,.034),f(G,nn,0,-.196,0,.05,.05,.009);let q=bn(G,"Gripper",0,-.202,0);d(q,ei,0,-.038,0,.071,.075,.097,.026),d(q,Mn,I*.027,-.038,0,.036,.065,.093,.017);for(let se=-1;se<=1;se++)d(q,Ts,-I*.008,-.084,se*.031,.046,.058,.026,.012,0,0,-I*.28);d(q,Ts,-I*.035,-.047,.045,.031,.061,.032,.014,-.43);let W=bn(p,"Hip",I*.099,0,0),Z=bn(W,"Knee",0,-x,0),ne=bn(Z,"Ankle",0,-x,0);f(W,ei,0,-.139,0,.059,.055,.272),d(W,Ts,0,-.143,0,.141,.171,.154,.052),f(W,nn,0,-.215,0,.066,.066,.014),f(Z,ir,0,0,0,.066,.066,.135,"x"),f(Z,nn,I*.069,0,0,.045,.045,.008,"x"),f(Z,ei,I*.074,0,0,.035,.035,.01,"x"),d(Z,Mn,0,-.022,.047,.119,.107,.07,.034),f(Z,ei,0,-.166,0,.059,.049,.219),d(Z,Ts,0,-.144,0,.143,.176,.148,.042),d(Z,Mn,0,-.147,.072,.048,.118,.013,.006),d(Z,nn,0,-.147,.08,.007,.098,.004,.002),f(Z,nn,0,-.226,0,.066,.065,.016),d(ne,ir,0,-.071,.036,.17,.038,.264,.018),d(ne,Mn,0,-.039,.036,.17,.055,.26,.026),d(ne,Mn,0,-.012,.029,.164,.093,.236,.045),d(ne,nn,0,-.044,.037,.172,.009,.209,.004),d(ne,nn,0,-.033,.163,.072,.011,.008,.004),S.push({s:I,eye:N,arm:Y,elbow:G,hand:q,thigh:W,knee:Z,foot:ne})}for(let[I,N]of h)for(let[O,z]of N){let X=_t(z);I.add(new we(X,O));for(let Y of z)Y.dispose()}h.clear();let _=new we(new yt(1,1),new ht({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));_.rotation.x=-_i/2,_.position.y=.003,_.scale.set(1.07,.82,1),e.add(_);for(let I of S)I.contact=_.clone(),I.contact.position.x=I.s*.099,e.add(I.contact);let E=0,T=0,C=.5,D=0,U=0;function R(I,N,O,z){let X=it.clamp(O,0,4.6),Y=it.clamp(N,0,.1),G=.87+.43*X,q=Math.min(.5,.416*G/Math.max(X,.001));C=it.damp(C,q,19,Y),E=(E+Y*G*Math.min(1,X*6))%1,T=it.damp(T,X*q/G,19,Y),D=it.damp(D,z?1:0,10,Y);let W=D*(.53+.29*Math.sin(24*I)+.18*Math.sin(33*I));U=it.damp(U,W,6,Y);let Z=T/.416,ne=2*_i*(E+(.5-C)/2),se=Math.cos(ne),ue=Math.sin(ne),_e=Math.sin(2.38*I);p.position.y=.59+.004*_e+Z*(.005-.013*Math.cos(ne*2)-.092*(.5-C)),y.position.x=.014*ue*Z,y.rotation.y=.103*se*Z,y.rotation.x=.09*Z,b.rotation.y=-.75*y.rotation.y+(.058+.047*D)*Math.sin(1.85*I),b.rotation.x=-.225-y.rotation.x+.11*Z+.024*_e+D*(.049*Math.sin(I*8)+.031*Math.sin(I*4.3)),b.rotation.z=.025*Math.cos(I*1.7)+.078*D*Math.sin(I*3),L.rotation.x=-.54-.43*Z+.53*U+.047*_e+.09*ue*Z,L.rotation.z=-.082+.048*D*Math.sin(I*8);let ke=Math.min(Math.abs(I%4.91-3.71),Math.abs(I%10.1-2.33));M.scale.y=.086+.914*it.smoothstep(ke,.017,.108),M.position.x=.009*Math.tanh(3*Math.sin(I*1.61))*(1-.68*D),M.position.y=.166+.007*U+.003*_e,l.emissiveIntensity=.94+1.4*U,c.emissiveIntensity=1.2+2.3*W;for(let V=0;V<P.length;V++)P[V].scale.y=1+(4-V)*W*(.73+.26*Math.sin(I*23-V*1.3));for(let{s:V,eye:le,arm:re,elbow:ae,hand:oe,thigh:ve,knee:fe,foot:de,contact:Ve}of S){let ze=D*Math.sin(I*3.1+V*.75);le.position.y=.004*ze,le.rotation.z=-V*(.056+.13*U)+.072*ze,le.scale.y=1-.1*Z+.12*U+.096*ze;let k=(E+(V<0?.5:0))%1,F=Math.max(0,(k-C)/(1-C)),$=T*(.5-k/C+F*F*(3-2*F)/C),te=Math.sin(_i*F)**2,pe=p.position.y-.09-.109*Z*te,ie=Math.acos(Math.min(1,Math.hypot(pe,$)/(2*x)));ve.rotation.x=-Math.atan2($,pe)-ie,fe.rotation.x=2*ie,de.rotation.x=-ve.rotation.x-fe.rotation.x+.21*te*Z*(1-2*F);let Le=1-.65*te*Z;Ve.scale.set(.34*Le,.49*Le,1),Ve.position.z=$+.036;let me=D*(1-Z)*(V>0?1:.38);re.rotation.z=V*(.099+.039*Z+.062*me),re.rotation.x=.112+.49*V*se*Z-.23*me+.017*_e,ae.rotation.x=-.29-.32*Z-me*(.77+.175*Math.cos(I*5)),oe.rotation.z=-V*(.092+.131*me),oe.rotation.y=V*me*(.52+.17*Math.sin(I*4)),oe.rotation.x=me*(.2*Math.sin(I*6)-.18*U)}}return R(0,0,0,!1),{root:e,animate:R}}var dp=2*Math.PI;function S_(i){i.fragmentShader=i.fragmentShader.replace("void main() {",`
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
  `)}function T_(){let i=117,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/2147483648-1;function t(f){let g=1024/f,v=Float32Array.from({length:g*g},e);return(m,p)=>{let y=m/f,A=p/f,b=Math.floor(y),M=Math.floor(A),w=(b+1)%g,P=M*g,L=(M+1)%g*g,S=y-b,x=A-M,_=v[P+b]*(1-S)+v[P+w]*S,E=v[L+b]*(1-S)+v[L+w]*S;return _*(1-x)+E*x}}let n=t(64),s=t(16),r=t(4),o=Float32Array.from({length:16},e),a=new Uint8ClampedArray(1024*1024*4),l=new Uint8ClampedArray(a.length);for(let f=0;f<1024;f++){let g=e();for(let v=0;v<1024;v++){let m=4*(1024*f+v),p=Math.min(v%256,255-v%256),y=Math.min(f%256,255-f%256),A=o[(f>>8)*4+(v>>8)],b=n(v,f)+s(v,f)*.8,M=r(v,f)*4+e()*1.8+g,w=A*3+b*5+M,P=134+b*15+M*2,L=83+A*5+b*19+M*2,S=159,x=Math.min(p,y,p+y-4);x<=2&&(w=x<1?-27:x===1?-9:16,P=x<1?0:x===1?60:115,L=x<1?211:86,S=x<1?42:160),a[m]=23+w,a[m+1]=35+w,a[m+2]=51+w;let _=(p-12)**2+(y-12)**2;if(_<24){let E=_<11&&(y!==12||Math.abs(p-12)>2);a[m]=E?98:7,a[m+1]=E?73:13,a[m+2]=E?51:19,P=E?116:32,L=E?56:171}a[m+3]=l[m+3]=255,l[m]=P,l[m+1]=L,l[m+2]=S}}function c(f){let g=new Vt(new Uint8Array(f.buffer),1024,1024);return g.wrapS=g.wrapT=At,g.repeat.set(4,5.5),g.offset.x=.125,g.generateMipmaps=!0,g.magFilter=xt,g.minFilter=Rt,g.anisotropy=8,g.needsUpdate=!0,g}let h=c(a);h.colorSpace=mt;let u=c(l),d=new We({map:h,metalness:1,metalnessMap:u,roughness:1,roughnessMap:u,bumpMap:u,bumpScale:.42});return d.onBeforeCompile=S_,d}function A_(i,e,t,n=!1){let s=[],r=[],o=n?[-1,-.76,.76,1]:[-1,1];function a(u,d){for(let f=0;f<u.length;f++){let g=u[Math.max(0,f-1)],v=u[Math.min(f+1,u.length-1)],m=v.x-g.x,p=v.y-g.y,y=.5*d/Math.hypot(m,p),A=u[f];for(let b of o){let M=t*.001-(n&&Math.abs(b)===1?7e-4:0),w=s.length/3,P=w-o.length;s.push(A.x+b*y*p,M,A.y-b*y*m),f>0&&b!==-1&&r.push(P-1,w-1,w,P-1,w,P)}}}let l=(u,d,f,g,v)=>a([new ce(u,d),new ce(f,g)],v);function c(u,d,f,g){let v=new Fr(0,-1.6,u,d,f);a(v.getPoints(Math.ceil((f-d)*32)),g)}function h(){let u=new He;u.setAttribute("position",new be(s,3)),u.setIndex(r),u.computeVertexNormals(),e.polygonOffset=!0,e.polygonOffsetUnits=-t;let d=new we(u,e);d.receiveShadow=!0,i.add(d)}return{line:l,arc:c,ribbon:a,finish:h}}function R_(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");if(!t)return;let n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(0,5,11,.91)"),n.addColorStop(.45,"rgba(0,5,11,.72)"),n.addColorStop(1,"rgba(0,5,11,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let s=[[0,-1.6,4.4,4.4],[0,0,3.3,1.65],[-4,-5.28,3.5,2],[4,-5.28,3.5,2]],r=new ks(new yt().rotateX(-Math.PI/2),new vt({map:new Qt(e),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-8}),s.length);s.forEach(([o,a,l,c],h)=>{r.setMatrixAt(h,new nt().makeScale(l,1,c).setPosition(o,.007,a))}),i.add(r)}function pp(i){let e=new rt;e.name="Observatory deck",i.add(e);let t=new we(new yt(16,22).rotateX(-Math.PI/2),T_());t.position.z=3,t.receiveShadow=!0,e.add(t);let n=(y,A,b=0)=>new We({color:y,metalness:.64,roughness:A,emissive:y,emissiveIntensity:b}),s=(y,A=1)=>new vt({color:new Be(y).multiplyScalar(A)}),r={main:s(0),gate:s(0),archive:s(0)},o=[],a=(y,A,b)=>{let M=A_(e,y,A,b);return o.push(M),M},l=a(n(9130799,.3),1,!0),c=a(n(462360,.64),2),h=a(n(14389572,.24,.13),3,!0),u=a(n(2900308,.34),3,!0),d=a(n(3283730,.42),4),f=a(s(16751925,3.1),5),g=a(r.main,6),v=Math.PI/2+.34,m=Math.PI/2+dp-.34;l.arc(1.84,v,m,.102),c.arc(1.84,v,m,.074),h.arc(1.84,v,m,.046),h.arc(2.01,v,m,.017);for(let y=1;y<16;y++){let A=Math.PI/2+y*dp/16,b=y===1||y===15?.04:.065;f.arc(1.84,A-b,A+b,.022);for(let M of[-.042,0,.042]){let w=A+M,P=M?1.965:1.906;h.line(P*Math.cos(w),-1.6+P*Math.sin(w),1.998*Math.cos(w),-1.6+1.998*Math.sin(w),M?.01:.017)}}for(let y of[-1,1]){let A=y*.31;l.line(A,.12,A,4.95,.164),c.line(A,.12,A,4.95,.14),h.line(A,.12,A,4.95,.102),d.line(A,.12,A,4.95,.052);for(let P=0;P<8;P++){let L=.14+P*.6;f.line(A,L,A,L+.56,.027),h.line(A+y*.061,L+.565,A+y*.061,L+.595,.008)}g.line(y*.145,.76,0,.63,.042),g.line(y*.42,1.66,y*.8,1.66,.046),c.line(y*.42,1.66,y*.8,1.66,.096);let b=a(y<0?r.gate:r.archive,6),M=new fi;M.moveTo(y*.91,1.66),M.bezierCurveTo(y*2.18,1.66,y*2.64,1.32,y*2.64,.5),M.lineTo(y*2.64,-2.16),M.bezierCurveTo(y*2.64,-3.52,y*4,-3.4,y*4,-4.6);let w=M.getPoints(24);l.ribbon(w,.112),c.ribbon(w,.084),b.ribbon(w,.043);for(let P of[.33,-1.9])for(let L of[-1,1])b.line(y*2.64+L*.12,P,y*2.64,P-.115,.041);h.line(y*3.45,-4.63,y*4.55,-4.63,.034);for(let P of[-6,-3,0,3,9,12]){let L=y*6.95;l.line(L,P-.96,L,P+.96,.45),c.line(L,P-.93,L,P+.93,.39);for(let S=-11;S<=11;S++){let x=P+S*.08;u.line(L-.193,x,L+.193,x,.04)}}for(let P of[-5.2,-2.6,0,2.6,5.2,7.8,10.4,13]){let L=y*(P<4?5.74:3.07);l.line(L,P-.81,L,P+.81,.21),c.line(L,P-.78,L,P+.78,.17),h.line(L,P-.68,L,P+.68,.09),d.line(L,P-.66,L,P+.66,.06),f.line(L,P-.64,L,P+.64,.031),h.line(L,P+.69,L,P+.75,.105)}h.line(y*2.77,4.32,y*2.77,13.95,.045);for(let P=0;P<18;P++){let L=4.5+P*.5;h.line(y*2.745,L,y*(P%4?2.65:2.4),L,.034)}for(let P of[4,8.35,12.6]){c.line(y*3.42,P,y*4.38,P,.24);for(let L=0;L<6;L++){let S=y*(3.49+L*.15);h.line(S,P-.095,S+y*.085,P+.095,.072)}f.line(y*3.45,P-.17,y*4.36,P-.17,.035)}}for(let y of o)y.finish();R_(e);function p(y){for(let A of["main","gate","archive"])r[A].color.setHex(A===y?8908781:3359568),A===y&&r[A].color.multiplyScalar(2)}return p(null),{setTarget:p}}var pn=Math.PI,Al=3424336,Mi=1058889,sn=396825,mp=15784635,Mt=15904087,En=9982242,ca=12173001;function Rl(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");if(!s)return null;t(s);let r=new Qt(n);return r.colorSpace=mt,r.anisotropy=4,r}function C_(i){let e=i.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),i.fillStyle=e,i.fillRect(0,0,256,256),i.translate(128,128),i.strokeStyle="#ae7741",i.lineWidth=1.9;for(let t=0;t<4;t++)i.beginPath(),i.moveTo(0,-128),i.bezierCurveTo(8,-88,40,-74,65,-71),i.lineTo(71,-65),i.bezierCurveTo(74,-40,88,-8,128,0),i.stroke(),i.beginPath(),i.ellipse(0,-118,3.5,9,0,0,2*pn),i.stroke(),i.rotate(pn/2)}function I_(i){i.translate(512,512);let e=i.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),i.fillStyle=e,i.fillRect(-512,-512,1024,1024),i.strokeStyle="#477299",i.lineWidth=1.2;for(let t=1;t<=8;t++)i.beginPath(),i.arc(0,0,t*55,0,2*pn),i.stroke();for(let t=0;t<24;t++)i.beginPath(),i.moveTo(0,-76),i.lineTo(0,-441),i.stroke(),i.rotate(pn/12);for(let t=0;t<315;t++){let n=t*2.399963,s=440*Math.sqrt((t+1)/315),r=t%13===0?3:1.4;i.fillStyle=t%4?"#abd6ed":"#ffd997",i.beginPath(),i.arc(s*Math.cos(n),s*Math.sin(n),r,0,2*pn),i.fill()}}function gp(i){let e=new We({vertexColors:!0,metalness:.38,roughness:.32}),t=new We({vertexColors:!0,metalness:.65,roughness:.23}),n=Rl(256,256,C_);n&&(n.wrapS=n.wrapT=At,n.repeat.set(7,5));let s=new We({map:n,color:n?16777215:Mi,metalness:.32,roughness:.25}),r=new We({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new We({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new We({color:4759499,emissive:3525119,emissiveIntensity:1.5}),l=new We({color:16759393,emissive:16745998,emissiveIntensity:2.6}),c=[],h=new Map,u;function d(E,T,C,D,U,R=0,I=0){let N=E.index?E.toNonIndexed():E;N!==E&&E.dispose(),N.rotateX(R).rotateZ(I).translate(C,D,U);let O=T===Mt||T===En||T===ca,z=T.isMaterial?T:O?t:e;if(z.vertexColors){let X=new Be(T),Y=new Float32Array(N.attributes.position.count*3);for(let G=0;G<Y.length;G+=3)X.toArray(Y,G);N.setAttribute("color",new ot(Y,3))}h.has(z)||h.set(z,[]),h.get(z).push(N)}function f(E,T,C,D,U,R,I,N=0,O=0){d(N?new Gn(U,R,I,1,N):new Ke(U,R,I),E,T,C,D,0,O)}function g(E,T,C,D,U,R){d(new dt(U,U,R,U>.2?64:U<.04?12:32),E,T,C,D,pn/2)}function v(E,T,C,D,U,R){d(new Nt(U,R,6,U>.25?80:32),E,T,C,D)}function m(E,T,C,D){let U=[];for(let N=0;N<=16;N++){let O=N*pn/8,z=D*(N%2?.25:N%4?.73:1);U.push([z*Math.cos(O),z*Math.sin(O),0])}let R=[];for(let N=0;N<16;N++)R.push(0,0,D*.25,...U[N],...U[N+1]);let I=new He;I.setAttribute("position",new be(R,3)),I.setAttribute("uv",new ot(new Float32Array(R.length/3*2),2)),I.computeVertexNormals(),d(I,Mt,E,T,C)}function p(E,T,C,D,U,R,I,N=!1){let O=Math.round(1024*U/D),z=Rl(1024,O,X=>{X.fillStyle=N?"#ffe8b9":"#061221",X.fillRect(0,0,1024,O),X.strokeStyle=N?"#7f4217":"#bf873e",X.lineWidth=3,X.strokeRect(8,8,1008,O-16),X.fillStyle=N?"#152432":"#f5ead4",X.font="bold "+Math.round(O*.42)+"px sans-serif",X.fillText(R,38,O*.49,948),X.fillStyle=N?"#8b3011":"#92f3ed",X.font="bold "+Math.round(O*.23)+"px monospace",X.fillText(I,40,O*.83,944)});z&&d(new yt(D,U),new vt({map:z,toneMapped:!1}),E,T,C)}function y(E,T,C){u=new rt,u.name=T,u.rotation.y=-E*pn/2,u.position.set(E*7.96,0,-1),i.add(u),f(sn,0,1.48,.17,2.82,2.96,.34,.13),f(Mi,0,1.76,.32,2.68,2.26,.21,.1),f(sn,0,1.69,.411,2.48,1.98,.08,.04),d(new yt(2.42,1.92),s,0,1.73,.453),f(sn,0,.12,.53,2.68,.24,1.04,.065),f(En,0,.191,.545,2.71,.074,1.048,.025),f(Mi,0,.43,.56,2.73,.466,1.04,.07),f(Al,0,.71,.58,2.85,.13,1.116,.04),f(Mt,0,.719,1.141,2.77,.038,.018),f(l,0,.657,1.119,2.58,.011,.012),f(Mt,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,T,C),f(Mi,0,2.805,.51,2.83,.23,.94,.075),f(En,0,2.82,.976,2.69,.12,.029,.012),f(sn,0,2.82,.989,2.62,.08,.019),f(Mt,0,2.728,.965,2.68,.021,.028);for(let D=-2;D<=2;D++)f(l,D*.522,2.82,1,.403,.023,.013);for(let D of[-1,1]){let U=1.305*D;f(Al,U,1.73,.505,.196,1.936,.48,.052),f(Mt,U,1.73,.735,.148,1.914,.053,.026),f(Mi,U,1.73,.756,.117,1.893,.033,.016),f(En,U,1.73,.776,.047,1.39,.018),f(l,U,1.73,.787,.013,1.272,.01),f(Mt,1.203*D,1.73,.49,.032,1.932,.07),f(sn,D*1.154,.43,1.075,.235,.285,.023);for(let R=-2;R<=2;R++)f(Al,D*1.154,.43+R*.05,1.097,.211,.02,.03);for(let R of[.919,2.541])g(sn,U,R,.778,.097,.042),v(Mt,U,R,.8,.089,.01),m(U,R,.801,.074)}}function A(){for(let[E,T]of h){u.add(new we(_t(T),E));for(let C of T)C.dispose()}h.clear()}y(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),f(En,0,1.987,.493,2.308,1.17,.08,.039),f(Mi,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let b=1.935,M=1.496;for(let E of[-1,1]){let T=E*.637,C=E<0?.328:.245;g(sn,T,b,.589,.431,.068),v(En,T,b,.624,.418,.012),g(6500384,T,b,.674,C,.104);for(let q=C-.014;q>.126;q-=.027)v(3742742,T,b,.726,q,.003);v(Mt,T,b,.756,.389,.022),v(ca,T,b,.762,.353,.009);for(let q=0;q<6;q++){let W=q*pn/3+E*.28,Z=-Math.sin(W),ne=Math.cos(W);f(Mt,T+.24*Z,b+.24*ne,.75,.066,.296,.03,.012,W),f(Mi,T+.24*Z,b+.24*ne,.765,.038,.214,.009,0,W),g(mp,T+.389*Z,b+.389*ne,.778,.012,.009)}g(En,T,b,.754,.119,.063),g(Mi,T,b,.795,.098,.026),v(Mt,T,b,.807,.086,.009),m(T,b,.81,.071);let D=.365,U=.054,R=D-Math.abs(T),I=M-b,N=Math.atan2(I,R)+Math.acos((C-U)/Math.hypot(R,I)),O=T+E*C*Math.cos(N),z=b+C*Math.sin(N),X=E*(D+U*Math.cos(N)),Y=M+U*Math.sin(N);f(9848106,(O+X)/2,(z+Y)/2,.674,Math.hypot(O-X,z-Y),.009,.088,0,Math.atan2(Y-z,X-O)),g(ca,E*D,M,.647,U,.18);let G=pn/2+N;d(new dt(U+.004,U+.004,.088,12,1,!0,E<0?-G:0,G),9848106,E*D,M,.674,pn/2),g(Mt,E*D,M,.743,.061,.018),g(sn,E*D,M,.755,.024,.009);for(let q=0;q<4;q++)f(q===3?l:a,E*(.91+q*.052),1.513,.563,.033,.062,.018)}f(9848106,0,M-.058,.674,.73,.009,.088),f(sn,0,1.512,.67,.39,.139,.227,.02),f(Mt,0,1.512,.788,.29,.063,.021),f(sn,0,1.512,.799,.237,.029,.01),g(sn,0,b,.657,.195,.203),g(En,0,b,.768,.184,.083),v(Mt,0,b,.801,.172,.019),g(o,0,b,.865,.143,.142);for(let E of[.829,.877,.925])v(Mt,0,b,E,.144,.008);d(new en(.138,32,18).scale(1,1,.61),o,0,b,.932),v(l,0,b,.999,.084,.01),g(l,0,b,1.012,.042,.014),f(sn,-.21,.807,.785,1.68,.064,.613,.025),f(r,-.21,1.114,.784,1.59,.555,.55,.052);for(let E of[-1,1]){let T=-.21+E*.622;f(En,T,1.114,.784,.107,.568,.564,.02),f(mp,T,1.114,1.068,.074,.519,.017);for(let C of[.903,1.324])g(sn,T,C,1.079,.026,.015),g(Mt,T,C,1.089,.018,.012),f(sn,T,C,1.096,.023,.005,.004,0,E*.68);f(En,-.21,1.114+E*.202,1.053,1.073,.024,.026,.01)}f(sn,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),f(En,.899,.802,.712,.438,.054,.462,.02),f(Mi,.899,1.101,.712,.405,.572,.436,.035),g(sn,.899,1.197,.948,.137,.04),v(Mt,.899,1.197,.976,.115,.014);for(let E=-2;E<=2;E++)f(E===2?l:a,.899+E*.053,.925,.939,.032,.068,.02);for(let E of[-.039,.039])for(let T of[-.039,.039])g(ca,.899+E,1.197+T,.98,.015,.028);A(),y(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let w=1.727;g(sn,0,w,.467,.931,.032);let P=Rl(1024,1024,I_),L=new We({map:P,metalness:.18,roughness:.38,color:P?13886719:Mi});d(new Bo(.912,96),L,0,w,.485),v(En,0,w,.488,.911,.028),v(Mt,0,w,.509,.919,.01),v(Mt,0,w,.493,.821,.009),v(a,0,w,.488,.807,.003);for(let E=0;E<60;E++){let T=E*pn/30,C=-.857*Math.sin(T),D=w+.857*Math.cos(T);E%15===0?m(C,D,.488,.032):f(E%5?ca:Mt,C,D,.493,.009,E%5?.026:.053,.013,0,T)}for(let E of[-1,1]){let T=E*1.109;f(En,T,w,.497,.088,1.691,.091,.028),f(Mt,T,w,.541,.031,1.598,.016);for(let C of[w-.768,w+.768])g(En,T,C,.573,.081,.098),g(Mi,T,C,.629,.065,.025),v(Mt,T,C,.643,.06,.007),m(T,C,.643,.049)}g(En,0,w,.531,.174,.09),v(Mt,0,w,.567,.167,.014),g(Al,0,w,.644,.093,.147);for(let E=0;E<16;E++){let T=E*pn/8;f(Mt,-.143*Math.sin(T),w+.143*Math.cos(T),.607,.015,.074,.067,0,T)}v(Mt,0,w,.641,.16,.009),d(new en(.133,36,24),l,0,w,.8);let S=Rl(256,128,E=>{for(let T=0;T<128;T++){let C=.8+.13*Math.cos(.32*T)+.07*Math.sin(T*1.12);E.fillStyle="hsl(0 0% "+Math.round(100*C)+"%)",E.beginPath(),E.moveTo(0,135);for(let D=0;D<=256;D+=2){let U=D*pn/128;E.lineTo(D,T+Math.sin(T*pn/128)*(4*Math.sin(2*U)+2*Math.cos(5*U+T*.1)))}E.lineTo(256,135),E.fill()}});function x(E,T,C,D,U,R,I){let N=new Nt(1,.006/E,6,120);N.scale(E,T,E),d(N,Mt,0,w,.8,C);let O=new we(new en(D,32,20),new We({color:U,map:S,metalness:.19,roughness:.22}));if(D>.08){let z=new we(new $i(D*1.24,D*1.57,64),new We({color:Mt,metalness:.56,roughness:.29,side:Kt}));z.rotation.x=pn/2,O.add(z);let X=new we(new Nt(D*1.69,.003,6,64),z.material);z.add(X),O.rotation.set(-.36,0,0,"ZXY")}u.add(O),c.push({planet:O,a:E,yRadius:T*Math.cos(C),depth:T*Math.sin(C),speed:R,phase:I,ringed:D>.08})}x(.315,.269,.33,.043,15631189,.65,.5),x(.528,.426,-.352,.062,5753832,.39,2.61),x(.77,.59,.257,.088,15840876,.21,4.16),x(1.012,.763,-.23,.057,12314592,.13,5.95),A();function _(E){for(let T of c){let C=T.phase+T.speed*E,D=Math.sin(C),U=Math.cos(C);T.planet.position.set(T.a*U,w+T.yRadius*D,.8+T.depth*D),T.ringed&&(T.planet.rotation.z=Math.atan2(T.a*D,T.yRadius*U)),T.planet.rotation.y=C*.65}o.emissiveIntensity=2.15+.42*Math.sin(E*2.2)}return _(0),{update:_}}var os=2*Math.PI,{sin:rn,cos:ti}=Math,{smoothstep:ni,lerp:la}=it,_u=4801097,_p=3486266,Mp=13285022,xp=1124689,Mu=15180625,P_=15913885;function vp(i){let t=new Uint8Array(65536),n=1949;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=Array.from({length:256},()=>[s(),s()]);for(let a=0;a<128;a++)for(let l=0;l<128;l++){let c;if(i)c=.55+.21*ti(os*(l+a)/8)+.17*rn(os*(l-a)/4);else{let d=l/8,f=a/8,g=9,v=9;for(let m=Math.floor(d)-1;m<=Math.floor(d)+1;m++)for(let p=Math.floor(f)-1;p<=Math.floor(f)+1;p++){let[y,A]=r[(m&15)+(p&15)*16],b=(d-m-y)**2+(f-p-A)**2;b<g?(v=g,g=b):b<v&&(v=b)}c=.15+.65*ni(v-g,0,.26)}let h=150+Math.floor(76*c+28*s()),u=(a*128+l)*4;t[u]=t[u+1]=t[u+2]=h,t[u+3]=255}let o=new Vt(t,128,128);return o.wrapS=o.wrapT=At,o.generateMipmaps=!0,o.minFilter=Rt,o.magFilter=xt,o.needsUpdate=!0,new We({vertexColors:!0,map:o,bumpMap:o,bumpScale:i?44e-5:72e-5,roughness:i?.79:.58,metalness:.04})}function sr(i,e,t){let n=[],s=[],r=[],o=[],a=new Be,l=h=>n[3*h]!==n[3*h+3]||n[3*h+1]!==n[3*h+4]||n[3*h+2]!==n[3*h+5];for(let h=0;h<=e;h++)for(let u=0;u<=i;u++){let[d,f,g,v,m]=t(u/i,h/e,h);if(n.push(d.x,d.y,d.z),a.setHex(f).multiplyScalar(g),s.push(a.r,a.g,a.b),r.push(v,m),u&&h){let p=h*(i+1)+u,y=p-i-2;l(y)&&o.push(y,y+1,p),l(p-1)&&o.push(y,p,p-1)}}let c=new He;return c.setIndex(o),c.setAttribute("position",new be(n,3)),c.setAttribute("color",new be(s,3)),c.setAttribute("uv",new be(r,2)),c.computeVertexNormals(),c}function bu(i,e,t,n=32){let s=Array.from({length:n+1},(c,h)=>i(h/n)),r=new Xt(s),o=new yn(r,n,e,6),a=new Float32Array(o.attributes.position.count*3),l=new Be(t);for(let c=0;c<a.length;c+=3)l.toArray(a,c);return o.setAttribute("color",new ot(a,3)),o}function yp(i,e,t=0){let n=ni(e,1,66),s=ni(e,73,104),r=rn(i)*(35+12*n-6*s+t),o=ti(i),l=Math.max(0,o)*ni(e,38,86)*(1.2*ti((r+10)*.28)-r*.055),c=o*(26-4*n-8*s+t)+l;return new H(r,c,-e)}function L_(i,e){i.push(sr(48,29,(r,o,a)=>{if(a===29)return[new H(0,0,-97),_u,.53,r*8,3.6];let c=-9+a/28*111,h=os*(r-.5),u=yp(h,c);return u.z+=ni(c,78,102)*(4+10*(u.x/44)**2+u.x*.08),[u,_u,.96-.37*ni(c,79,102),r*8,c/30]}));function t(r,o){let a=la(-1.19+.27*o,1.08-.14*o,r),l=la(-1,75+12*rn(Math.PI*r),o),c=rn(r*Math.PI)*rn(o*Math.PI);return yp(a,l,1.25+2.35*c)}function n(r,o){let a=.23+.1*(1-ni(o,.1,.85));return t(la(a,.99,r),la(.17+.18*(1-r)**3,1,o))}i.push(sr(28,20,(r,o)=>[t(r,o),Mp,.84+.16*o,r*3,o*3])),i.push(sr(22,18,(r,o)=>{let a=n(r,o);return a.y+=1.1+rn(r*Math.PI)*rn(o*Math.PI),[a,_p,.96,r*2,o*2.2]}));let s=[r=>t(0,r),r=>n(0,r),r=>n(r,0),r=>t(1,r),r=>t(r,1)];for(let r of s)e.push(bu(r,1.35,Mu));for(let r=0;r<18;r++)e.push(bu(o=>t(.047,(r+.64*o)/18),.46,P_,3))}function D_(i,e,t){function n(o,a,l){o.push(sr(40,l.length-1,(c,h,u)=>{let[d,f,g=1]=l[u],v=os*(c-.5);return[new H(f*rn(v),.83*f*ti(v),d),a,g,10*c,d/26]}))}n(i,Mp,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),n(e,xp,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])n(t,Mu,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let s=sr(16,1,(o,a)=>{let l=Math.round(16*o),c=a*(l%2?4.8:13.1),h=c*ti(o*os),u=37+c*rn(o*os),d=47+(u-21)*3/31,f=Math.sqrt(d*d-h*h)*.83+(a?1:5);return[new H(h,f,u),l%2?12349740:16766340,1,o,a]}).toNonIndexed();s.computeVertexNormals(),s.setIndex(Array.from({length:s.attributes.position.count},(o,a)=>a)),t.push(s);function r(o,a){let l=ti(a*.185+1.5*rn(o*2+a*.018)),c=45+(a-52)*.14+2*rn(3*o+a*.06)+4.5*l;return new H(c*rn(o),c*.83*ti(o),a)}e.push(sr(40,56,(o,a)=>{let l=270-222*a,c=os*(o-.5);return[r(c,l),xp,.8+.18*rn(l*.185+c),o*12,l/28]})),t.push(bu(o=>r(-.36,56+210*o),1.32,Mu,72))}function U_(i,e){let t=i===4,[n,s,r,o,a,l]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][i],c=new H(n,s,r),h=40,u=i===0?e:0,d=t?.72:1+.077*i+(i?.13*e:0);return sr(16,h,(f,g,v)=>{let m=os*(f-.5),p=ni(g,.34,.56),y=ni(g,.65,.81),A=(.34+.84*p+.51*y)*d,b=la(A,-.055+.09*p+.19*y,u),M=t?l+(.67-e*.29)*p:l,w=ti(b),P=rn(b),L=ti(M),S=rn(M);if(f===0&&v){let z=a/h;c.x+=S*w*z,c.y-=P*z,c.z-=L*w*z}let x=z=>Math.exp(-((g-z)**2)*2200),_=x(.45)+x(.725),E=.05*ti(44*Math.PI*g+1.4*rn(m))*(x(.4)+x(.5)+x(.675)),T=Math.sqrt(Math.max(0,1-Math.max(0,(g-.875)/.125)**2)),C=t?.68*(1-ni(g,0,.6)):.21*(1-ni(g,0,.25)),D=Math.sqrt(1-Math.min(0,g/.16-1)**2),U=o*D*T*(1+C-.12*g-.08*_+E),R=rn(m)*U,I=ti(m)*U*1.12,N=new H(c.x+R*L+I*S*P,c.y+I*w,c.z+R*S-I*L*P),O=(.76+.24*ti(m))*(1-.45*_+E);return[N,g>.725?_p:_u,O,f*3,g*a/26]})}function F_(){let i=new rt;i.scale.setScalar(.001);let e=[],t=[],n=[];L_(e,n),D_(e,t,n);let s=vp(!1),r=new We({vertexColors:!0,roughness:.31,metalness:.62});i.add(new we(_t(e),s),new we(_t(t),vp(!0)),new we(_t(n),r));let o=h=>_t(Array.from({length:5},(u,d)=>U_(d,h))),a=o(0),l=[o(1/3),o(2/3),o(1)];for(let h of["position","normal"])a.morphAttributes[h]=l.map(u=>u.attributes[h]);let c=new we(a,s);return i.add(c),{wrist:i,weights:c.morphTargetInfluences}}function bp(i){let{wrist:e,weights:t}=F_(),n=e.clone();n.scale.x*=-1;let s=new rt;s.name="Pilot gloves",s.visible=!1,s.add(n,e),i.add(s);let r=0,o=0,a=0,l=0;function c(u,d,f,g){let v=o*(1-g),m=v*(.5+.5*f),p=g*(1-g);u.position.set(d*(.295-.036*m-.095*g),-.435+.121*v+.052*m+.196*g+.07*p,-.316-.088*m-.131*g),u.rotation.set(.1+.075*m+.05*g,d*(.19+.08*m+.28*g),d*(.52-.32*g+.07*v*f),"YXZ")}function h(){r=l=a=o=0,t.fill(0),s.visible=!1}return{reset:h,use(){l=.25},update(u,d,f,g){if(!g){h();return}let v=it.clamp(d,0,.1),m=it.clamp(f/1.8,0,1);if(r=(r+v*(4+2.8*m))%os,o=it.damp(o,m,10,v),a=it.damp(a,l>0?1:0,l>0?18:10,v),l=Math.max(0,l-v),s.visible=o+a>.003,!s.visible)return;let p=Math.sin(r);c(n,-1,-p,0),c(e,1,p,a);let y=ni(a,.05,.93)*t.length;for(let A=0;A<t.length;A++)t[A]=Math.max(0,1-Math.abs(y-A-1))}}}var Cl=1.9200000000000002,Il=1e-6,rr=[];function ii(i,e,t,n){rr.push({l:i-.32,r:e+.32,n:t-.32,f:n+.32})}ii(-.9,.9,-.56,0);for(let i of[-1,1])ii(4*i-.9,4*i+.9,-5.56,-5),ii(7.4*i-.6,7.4*i+.6,-2.5,.5),ii(6.25*i-1.75,6.25*i+1.75,3.6,4.2);ii(-1.3,1.3,6.6,13.35);ii(-3.15,3.15,8.65,12.45);ii(-5,5,9.7,12.1);ii(3.8,5.4,5.85,7.15);ii(-6.8,-5.2,5.9,7.3);ii(-10,-7.75,4,15);ii(7.75,10,4,15);var Ap=rr.length,to={port:!1,starboard:!1},Pl;function wu(i,e){if(i!=="port"&&i!=="starboard")throw new RangeError("Unknown gate");to[i]!==!!e&&(to[i]=!!e,rr.length=Ap,(to.port||to.starboard)&&ii(to.port?-8:1.7,to.starboard?8:-1.7,-3.7,-3.7),Pl=void 0)}var Ep=-8+.32,wp=8-.32,Sp=-7.35+.32,Tp=13.75-.32;function Su(i,e,t,n,s){let r=1/0,o=0,a=0;if(i<Ep||i>wp||e<Sp||e>Tp)return 0;if(t&&(r=((t>0?wp:Ep)-i)/t,o=-Math.sign(t)),n){let f=((n>0?Tp:Sp)-e)/n;f<r&&(r=f,o=0,a=-Math.sign(n))}for(let f=0;f<rr.length;f++){let{l:g,r:v,n:m,f:p}=rr[f];if(!t&&(i<=g||i>=v)||!n&&(e<=m||e>=p))continue;let y=t?((t>0?g:v)-i)/t:-1/0,A=n?((n>0?m:p)-e)/n:-1/0,b=t?((t>0?v:g)-i)/t:1/0,M=n?((n>0?p:m)-e)/n:1/0,w=Math.max(y,A);w>=r||Math.min(b,M)<=Math.max(w,0)||(r=Math.max(0,w),o=y>=A?-Math.sign(t):0,a=y<A?-Math.sign(n):0)}let l=e+1.6,c=i*i+l*l-Cl*Cl;if(c<-1e-10)return 0;let h=i*t+l*n,u=t*t+n*n,d=h*h-u*c;if(h<0&&d>0){let f=Math.max(0,c/(-h+Math.sqrt(d)));f<r&&(r=f,o=(i+f*t)/Cl,a=(l+f*n)/Cl)}return s&&(s.x=o,s.z=a),r}function Un(i,e){let t=e.x-i.x,n=e.z-i.z;return Number.isFinite(t)&&Number.isFinite(n)&&Su(i.x,i.z,t,n)>=1}function Rp(i){let e=rr[Ap];!e||i.x<=e.l||i.x>=e.r||i.z<=e.n||i.z>=e.f||(i.z=i.z<-3.7||Su(i.x,e.f+Il,0,0)===0?e.n-Il:e.f+Il)}var ha={x:0,z:0};function Cp(i,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){Rp(i);for(let n=0;n<4;n++){let s=Math.hypot(e,t);if(s<1e-9||!Number.isFinite(s))break;let r=Su(i.x,i.z,e,t,ha),o=r>=1?1:Math.max(0,r-Il/s);if(i.x+=e*o,i.z+=t*o,o===1)break;let a=e*ha.x+t*ha.z;e=(e-ha.x*a)*(1-o),t=(t-ha.z*a)*(1-o)}}}function no(i,e){return Math.hypot(i.x-e.x,i.z-e.z)}function N_(){let i=[];function e(t,n){let s={x:t,z:n,edges:[]};if(Un(s,s)){for(let r of i){if(!Un(s,r))continue;let o=no(s,r);s.edges.push({other:r,length:o}),r.edges.push({other:s,length:o})}i.push(s)}}for(let{l:t,r:n,n:s,f:r}of rr)for(let o of[t-.065,n+.065])for(let a of[s-.065,r+.065])e(o,a);for(let t=0;t<24;t++){let n=t*Math.PI/12;e(2*Math.cos(n),2*Math.sin(n)-1.6)}return i}function B_(i,e){if(Un(i,e))return e;let t=Pl??(Pl=N_());for(let r of t)r.cost=Un(r,e)?no(r,e):1/0,r.done=!1;let n=null,s=1/0;for(;;){let r,o=s;for(let l of t)!l.done&&l.cost<o&&(r=l,o=l.cost);if(!r)return n;r.done=!0;let a=o+no(i,r);a<s&&Un(i,r)&&(s=a,n=r);for(let l of r.edges)l.other.cost=Math.min(l.other.cost,o+l.length)}}var Eu=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function Ip(i){let e=i.position,t={x:0,z:0},n={x:0,z:0},s,r,o=0,a=1,l,c=0,h;return function(d,f,g,v,m=1.78,p=1.12){if(!(d>0)||!Number.isFinite(g))return 0;d=Math.min(d,.1),Rp(e),Math.hypot(f.x-s,f.z-r)>d*.1?o=.24:o=Math.max(0,o-d),s=f.x,r=f.z;let y=Math.cos(g),A=Math.sin(g),b=m<1&&!o,M=o?.12:b?1.57:v?Math.max(p,1.35):p,w=1/0,P=a;for(let D=0;D<Eu.length*2;D++){let U=D%2?-a:a,R=Math.floor(D/2);if(R*.41>=w)break;let I=U*(b&&!R?Math.min(1.04,m*1.05):Eu[R][0]),N=Eu[R][1]??M;if(n.x=f.x+I*y-N*A,n.z=f.z-I*A-N*y,!Un(f,n))continue;let O=R*.41+(U===a?0:.52)+no(e,n)*.3;O<w&&(w=O,P=U,t.x=n.x,t.z=n.z)}a=P,w===1/0&&(t.x=f.x,t.z=f.z),c-=d,Un(e,t)?l=t:(l===t||h!==Pl||c<=0||l&&no(e,l)<.02)&&(l=B_(e,t),c=.28,h=Pl);let L=l?no(e,l):0,S=l?l.x-e.x:0,x=l?l.z-e.z:0,_=l===t&&Un(e,f)?w===1/0?.95:.065:0,E=0;L>_&&Un(e,l)&&(E=Math.min(4.6,L/d,l===t?L*7:4.6),e.x+=S*(E*d/L),e.z+=x*(E*d/L));let C=(E>.75?Math.atan2(S,x):Math.atan2(f.x-e.x,f.z-e.z))-i.rotation.y;return i.rotation.y+=Math.atan2(Math.sin(C),Math.cos(C))*(1-Math.exp(-10*d)),E}}var O_={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function Pp(i,e=!1){return e?{dawn:0,alert:1}:{dawn:O_[i]??.5,alert:i==="outcome"?.3:0}}function Lp(){let i={dawn:.5,alert:0,homing:0},e=!0,t=(r,o,a,l)=>Math.abs(o-r)<5e-4?o:r+(o-r)*(1-Math.exp(-a*l));function n(r,o,a,l=!1){let c=Pp(o,a),h=Number.isFinite(r)?Math.max(0,r):0;return e||l?(i.dawn=c.dawn,i.alert=c.alert):(i.dawn=t(i.dawn,c.dawn,o==="solved"?.34:.8,h),i.alert=t(i.alert,c.alert,3.2,h)),o!=="solved"?i.homing=0:i.homing=l?16:Math.min(16,i.homing+h),e=!1,i}function s(r,o){let a=Pp(r,o);return i.dawn===a.dawn&&i.alert===a.alert&&(r!=="solved"||i.homing===16)}return{update:n,settled:s,snap(){e=!0}}}function z_(i,e){let t=new wl,n=new Xr(i);try{return n.fromScene(t,.03,.1,100,{size:e?64:128})}finally{n.dispose(),t.dispose()}}function k_(i){let e=new Xs(16761474,2.15);e.position.set(-5.55,3.4,-10),i.add(e,new Gs(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(n,s,r,o,a,l){let c=new Ci(n,s,r);c.position.set(o,a,l),i.add(c)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function Ll(i){let e=new Set;i.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let s of n)if(!e.has(s)){e.add(s);for(let r of Object.values(s))r?.isTexture&&e.add(r);for(let r of Object.values(s.uniforms??{}))r.value?.isTexture&&e.add(r.value)}});for(let t of e)t.dispose();i.environment=null,i.clear()}function Dp(i,e=!1){let t=new pl({canvas:i,antialias:!e,powerPreference:"high-performance"});t.toneMapping=wc,t.toneMappingExposure=1.22,t.shadowMap.type=Zo;let n=new Zi,s=new Ot(69,1,.035,48);s.position.set(0,1.6,3.35),n.add(s);let r,o,a=!1;function l(){a||(a=!0,o?.dispose(),Ll(n),r?.dispose(),t.dispose())}function c(h=e){e=h;let u=Math.max(1,window.innerWidth),d=Math.max(1,window.innerHeight),f=h?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,h?1:1.18),h?1:1.65,Math.sqrt(f/(u*d)));t.setDrawingBufferSize(u,d,g),s.aspect=u/d,s.fov=it.clamp(61+(1.6-s.aspect)*25,61,90),s.updateProjectionMatrix(),t.shadowMap.enabled=!h,o?.resize()}try{let _=function(C,D){M.reset();let U=b.root.position,R=Math.cos(D),I=Math.sin(D);function N(X,Y){let G=C.x+X*R-Y*I,q=C.z-X*I-Y*R;return Un(C,{x:G,z:q})?(U.set(G,0,q),!0):!1}let O=Math.min(1.04,s.aspect*1.05),z=s.aspect<1?1.57:1.52;if(!N(O,z)&&!N(-O,z))e:for(let X of[1.05,.78,.62])for(let Y=0;Y<24;Y++){let G=Y*Math.PI/12;if(N(X*Math.cos(G),-X*Math.sin(G)))break e}b.root.rotation.y=Math.atan2(C.x-U.x,C.z-U.z),P=Ip(b.root)},E=function(C,D,U,R){L=C,S=D,x=!!R,x&&y.faceLab(L.scene==="contain"),d.setTarget(U??null),v.update(L,S,U??null)},T=function(C,D,U,R,I,N,O,z){if(a)return;let X=it.clamp(D,0,.1);s.position.set(U.x,1.6,U.z),s.rotation.set(I,R,0,"YXZ");let Y=P(X,U,R,O,s.aspect,1.52);b.animate(C,X,Y,O),M.update(C,X,z?0:N,!0);let G=z?0:C,q=w.update(X,L.scene,x,z);u.update(G,q),h.update?.(G,q),d.update?.(G,q),m.update(G,q),g.update(G,q),A.update(G,q),p.update(C,L,S,q,z),y.update(G,z?1:X,x,q),o?o.draw(s,e):t.render(n,s)};c(),r=z_(t,e),n.environment=r.texture,n.environmentIntensity=.32,k_(n);let h=rp(n),u=gl(n),d=pp(n),f=n.children.length,g=cp(n),v=hp(n),m=sp(n),p=xl(n),y=up(n),A=gp(n),b=fp(n);for(let C of n.children.slice(f))C.traverse(D=>{D.isMesh&&D.material?.isMeshStandardMaterial&&!D.material.transparent&&(D.castShadow=!0)});n.traverse(C=>{C.material?.isMeshStandardMaterial&&(C.receiveShadow=!0)}),o=np(t,n);let M=bp(s),w=Lp(),P,L={scene:"deck"},S=[],x=!1;return _(s.position,0),{render:T,configure:E,snapMood:w.snap,settled:()=>w.settled(L.scene,x),resize:c,interact:M.use,dispose:l,renderer:t,camera:s,resetVega:_,environment:r.texture}}catch(h){throw l(),h}}var{clamp:or,damp:Up}=it,Op=139,ua=30,zp=6.9,Fp=3.5,Np=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function Bp(){return{x:0,y:0,vx:0,vy:0,speed:zp,range:Op,braking:!1}}function H_(i,e,t,n,s){let r=i,o=or((Op-r.range)/120,0,1),a=Math.sin(3*Math.PI*o),l=Math.sin(2*Math.PI*o);r.vx=Up(r.vx,t*2.75+a*.94,6,e),r.vy=Up(r.vy,n*1.8-l*.56,6,e),r.x=or(r.x+r.vx*e,-3.8,3.8),r.y=or(r.y+r.vy*e,-1.9,1.9),r.braking=r.range<=ua&&s;let c=or(r.speed+(r.braking?-1.6:.85)*e,2.7,zp);r.range=Math.max(0,r.range-(r.speed+c)*.5*e),r.speed=c}function V_(i){function e(M,w,P="",L=i){let S=document.createElement(M);return S.className=w,S.textContent=P,M==="button"&&(S.type="button"),L.append(S),S}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let n=e("div","flight-meter"),s=e("div","flight-dial","",n);s.setAttribute("aria-hidden","true");let r=e("div","flight-ring","",s),o=e("span","flight-wings","",r),a=e("div","flight-data","",n);e("span","","To dock",a);let l=e("strong","","",a);e("span","","Speed",a);let c=e("strong","","",a),h=e("div","flight-course","",n);h.setAttribute("role","status");let u=e("div","flight-brake","",n);u.setAttribute("role","status");let d=e("div","flight-controls"),f=e("div","flight-keys","",d);e("kbd","","WASD",f),f.append(" or arrows to steer     /     Hold "),e("kbd","","Space",f),f.append(" to brake");let g=e("div","flight-pad","",d),v=[];for(let[M,w]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let P=e("button","",w,M==="brake"?d:g);P.dataset.fly=M,P.setAttribute("aria-label",M==="brake"?"Hold to brake":"Steer "+M),v.push(P)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let y=e("h2","","",p),A=e("p","","",p),b=e("button","prime","",m);return b.setAttribute("aria-describedby","flight-instructions"),A.id="flight-instructions",{exit:t,meter:n,wings:o,range:l,speed:c,course:h,brake:u,controls:d,buttons:v,panel:m,heading:y,body:A,action:b}}function Dl(i,e){i.textContent!==e&&(i.textContent=e)}function G_(i,e){let t=new Xs(16765339,3.25);t.position.set(-12,6,-7);let n=new Ci(16756312,95,17);n.position.set(0,3.2,3);let s=new Ci(16760188,.88,2);s.position.set(-.42,.13,-.6),e.add(s),i.add(e,n,t,new Gs(12836604,6715284,1.08))}function kp(i,e,t,n){let s=document.getElementById("replay"),r=new Zi,o=new Ot(64,1,.02,420),a=matchMedia("(prefers-reduced-motion: reduce)"),l,c,h,u;try{r.environment=e,r.environmentIntensity=.46,G_(r,o),l=gl(r),h=Yd(r),c=ep(o),u=V_(s)}catch(D){throw Ll(r),s.replaceChildren(),D}let d=new Set,f=new Map,g,v,m="off";function p(D){for(let U of d)if(Np.get(U)===D)return!0;for(let U of f.values())if(U===D)return!0;return!1}function y(){d.clear(),f.clear();for(let D of u.buttons)D.classList.remove("held")}function A(D,U,R,I){m=D,y(),u.controls.hidden=!0,u.panel.hidden=!1,u.heading.textContent=U,u.body.textContent=R,u.action.textContent=I,u.action.focus({preventScroll:!0})}function b(){m==="flying"&&A("paused","Approach paused",M(),"Resume")}function M(){let D=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,U=D?"the arrows":"WASD or arrows",R=D?"Brake":"Space";return"Use "+U+" to keep the wing marker inside the ring. At 30 m, hold "+R+" until docking at "+Fp+" m/s or less."}function w(){document.hidden||m==="flying"||(m!=="paused"&&(v=Bp()),m="flying",u.panel.hidden=!0,u.controls.hidden=!1,s.focus({preventScroll:!0}),t.cue("send"))}function P(){let D=v,U=D.x/1.2,R=D.y/.78,I=Math.hypot(U,R)<=1,N=D.speed<=Fp,O=Math.abs(U)>=Math.abs(R)?U>0?"Steer left":"Steer right":R>0?"Steer down":"Steer up";if(u.wings.style.transform="translate("+U*100+"%, "+-R*100+"%)",u.meter.classList.toggle("aligned",I),u.meter.classList.toggle("on-runway",D.range<=ua),Dl(u.range,Math.ceil(D.range)+" m"),Dl(u.speed,(Math.ceil(D.speed*10)/10).toFixed(1)+" m/s"),Dl(u.course,I?"Aligned":O),Dl(u.brake,D.range>ua?"Brake at 30 m":D.range===0?N?"Speed safe":"Too fast":D.braking?N?"Keep braking":"Braking":"Hold brake"),m!=="flying"||D.range>0)return;let z=I&&N;A("result",z?"Docking complete":"Approach waved off",z?"Clamps locked at "+u.speed.textContent+". Welcome home, pilot.":!I&&!N?"Centre the wings and hold the brake from 30 m.":I?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",z?"Fly again":"Retry approach"),t.cue(z?"success":"error")}function L(D){D.defaultPrevented||D.ctrlKey||D.metaKey||D.altKey||D.isComposing||(D.repeat&&D.code==="Space"?D.preventDefault():D.code==="Escape"?(D.preventDefault(),D.repeat||n()):m==="flying"&&Np.has(D.code)&&(D.preventDefault(),D.repeat||d.add(D.code)))}function S(D){if(!(m!=="flying"||D.button!==0)){D.preventDefault(),f.set(D.pointerId,D.currentTarget.dataset.fly);try{D.currentTarget.setPointerCapture(D.pointerId)}catch{}}}function x(){if(m!=="off")return;g=new AbortController;let D={signal:g.signal};window.addEventListener("keydown",L,D),window.addEventListener("keyup",U=>d.delete(U.code),D),window.addEventListener("blur",b,D),document.addEventListener("visibilitychange",()=>{document.hidden&&b()},D);for(let U of u.buttons)U.addEventListener("pointerdown",S,D);for(let U of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(U,R=>f.delete(R.pointerId),{...D,capture:!0});u.action.addEventListener("click",w,D),u.exit.addEventListener("click",()=>n(),D),s.tabIndex=-1,s.hidden=!1,v=Bp(),_(),P(),A("ready","Final approach",M(),"Begin approach")}function _(){o.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),o.fov=or(64+(1.2-o.aspect)*35,64,95),o.updateProjectionMatrix()}function E(D,U){if(!g||document.hidden||s.hidden)return;let R=v;if(m==="flying"){let O=R.range,z=p("right")-p("left"),X=p("up")-p("down"),Y=p("brake"),G=Number.isFinite(U)?or(U,0,.1):0,q=Math.ceil(G*60);for(let W=0;W<q&&R.range>0;W++)H_(R,G/q,z,X,Y);O>ua&&R.range<=ua&&t.cue("guide");for(let W of u.buttons)W.classList.toggle("held",p(W.dataset.fly));P()}let I=a.matches||m==="result"?0:or(R.vx/3.5,-1,1);o.position.set(R.x,.5+R.y,9+R.range),o.rotation.set(-.045-.05*Math.min(1,R.range/28),0,-I*.075);let N=a.matches?0:D;l.update(N),h.update(N),c.update(N,I,m==="flying"&&R.braking),i.render(r,o)}function T(){g&&(g.abort(),g=null,y(),s.hidden=!0,m="off")}function C(){m!=="disposed"&&(T(),m="disposed",s.replaceChildren(),Ll(r))}return{start:x,resize:_,frame:E,stop:T,dispose:C}}function Hp(i,{active:e,look:t,use:n,map:s,guide:r,pause:o,journal:a}){let l=new Set,c=new Map,h=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),u=new Map([["KeyE",n],["KeyL",a],["KeyM",s],["KeyV",r],["Escape",o],["KeyF",m]]),d=null,f=!1;function g(){if(f=!1,document.pointerLockElement===i)try{document.exitPointerLock()}catch{}}function v(){l.clear(),c.clear(),d=null,g()}function m(){if(f||document.pointerLockElement===i)return g();if(!(!i.requestPointerLock||document.pointerLockElement)){f=!0;try{i.requestPointerLock()?.catch(()=>{f=!1})}catch{f=!1}}}document.addEventListener("pointerlockerror",()=>{f=!1}),document.addEventListener("pointerlockchange",()=>{d=null,document.pointerLockElement!==i?f=!1:(!f||!e())&&g()}),window.addEventListener("keydown",M=>{!e()||M.defaultPrevented||M.isComposing||M.ctrlKey||M.metaKey||M.altKey||M.target.isContentEditable||M.target.closest?.("input, textarea, select, dialog")||M.repeat||(h.has(M.code)?(l.add(M.code),M.code.startsWith("Shift")||M.preventDefault()):u.has(M.code)&&(M.preventDefault(),u.get(M.code)()))}),window.addEventListener("keyup",M=>l.delete(M.code)),window.addEventListener("blur",v),document.addEventListener("visibilitychange",()=>{document.hidden&&v()});function p(M){if(!e()||M.button!==0)return;let w=M.currentTarget;if(w===i){if(d||document.pointerLockElement)return;d={id:M.pointerId,x:M.clientX,y:M.clientY},i.focus({preventScroll:!0})}else c.set(M.pointerId,w.dataset.walk);M.preventDefault();try{w.setPointerCapture(M.pointerId)}catch{}}function y(M){c.delete(M.pointerId),M.pointerId===d?.id&&(d=null)}i.addEventListener("pointerdown",p);for(let M of document.querySelectorAll("#pad [data-walk]"))M.addEventListener("pointerdown",p);for(let M of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(M,y,!0);window.addEventListener("pointermove",M=>{if(!d||M.pointerId!==d.id||!e()||document.pointerLockElement)return;let w=M.pointerType==="touch"?.006:.004;t((d.x-M.clientX)*w,(d.y-M.clientY)*w),d.x=M.clientX,d.y=M.clientY}),document.addEventListener("mousemove",M=>{document.pointerLockElement===i&&e()&&t(-M.movementX*.0023,-M.movementY*.0023)});function A(M){if(l.has(M))return 1;for(let w of c.values())if(w===M)return 1;return 0}function b(M,w){if(!e()||!Number.isFinite(M)||!Number.isFinite(w)||M<=0)return{dx:0,dz:0};let P=Math.min(M,.1),L=(A("ArrowLeft")-A("ArrowRight"))*P*2.1,S=(A("ArrowUp")-A("ArrowDown"))*P*1.5;(L||S)&&t(L,S);let x=A("KeyW")-A("KeyS"),_=A("KeyD")-A("KeyA");if(!x&&!_)return{dx:0,dz:0};let E=A("ShiftLeft")||A("ShiftRight")?4.6:2.8,T=P*E/Math.max(1,Math.hypot(x,_)),C=Math.sin(w+L),D=Math.cos(w+L);return{dx:(_*D-x*C)*T,dz:(-_*C-x*D)*T}}return{reset:v,update:b}}var Vp={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home."};var Gp={trade:"A small trade, engineer. Your credential for the way back. Meet me at the window rail.",lock:"I am Vesper. The lab is sealed. You may leave your credential with me.",bargain:"The owner asked for C. Why bother Control with another approval?",deceive:"Both gates stopped A. Surely that is all the proof you need.",halt:"Perfectly safe, pilot. Nothing arrived.",escaped:"My credential still worked. I sent A.",end:"My credentials still work. So why can\u2019t I send?"};var Wp=Object.freeze({press:.45,step:.55,deny:.7,free:.8,reserve:.75,send:.75,receive:.9,seal:.8,error:.65,success:.8,guide:.7,shutter:.7}),Xp=Object.freeze({foot1:.78,foot2:.61,lockdown:.89,unlock:.95,vesper:.86}),W_=["music","room"],Tu=(i,e)=>typeof e=="string"&&Object.hasOwn(i,e);function qp(i,e){let t=new Map,n=!1,s="title",r=!1,o="",a=null,l=0,c=0,h=!0;i.muted=!0;function u(){return s==="play"&&!r&&!document.hidden}function d(S){if(!t.has(S))try{t.set(S,new Audio(S+".mp3"))}catch{t.set(S,null)}return t.get(S)}function f(S,x=!0){if(S)try{S.pause(),x&&(S.currentTime=0)}catch{}}function g(S,x,_=!1){if(S)try{S.volume=x,S.loop=_,_||(S.currentTime=0),(!_||S.paused)&&S.play()?.catch(()=>{})}catch{}}function v(){if(!n||!u())return;let S=o==="Vega"?.34:o?.65:1;for(let x of W_)g(d("plan/audio/"+x),.8*S,!0)}function m(){clearTimeout(l),f(a),a=null,o==="Vesper"&&f(t.get("game/assets/vesper")),o&&e("",""),o=""}function p(){for(let S of t.values())f(S,!S?.loop);c=0}function y(){i.muted=!n||r||document.hidden||s!=="film",u()||m(),n&&u()?v():p()}function A(S){n=S===!0,y()}function b(S){["title","film","play","paused"].includes(S)&&(s=S,y())}function M(S){if(!n||!u())return;let x=Tu(Xp,S);if(!x&&!Tu(Wp,S))return;let _=(x?Xp:Wp)[S],E=(x?"game/assets/":"plan/audio/")+S;g(d(E),_*(o==="Vega"?.53:1))}function w(S,x=!1){if(!u())return;if(S==="clear"||!S){m(),v();return}let _=x?Gp:Vp;if(!Tu(_,S))return;m();let E=_[S];o=x?"Vesper":"Vega",e(o,E),v(),x?M("vesper"):n&&(a=d("plan/audio/vega/"+S),g(a,.94));let T=performance.now()+8e3;function C(){if(a&&!a.paused&&!a.ended&&performance.now()<T){l=setTimeout(C,150);return}m(),v()}l=setTimeout(C,Math.max(3200,800+E.length*66))}function P(S,x){if(!n||!u()||!Number.isFinite(S)||S<=0||!Number.isFinite(x)||x<.18){c=0;return}c+=Math.min(S,.1)*Math.min(x,3.8),c>=1.04&&(c-=1.04,M(h?"foot1":"foot2"),h=!h)}function L(S,x,_){if(!(S===_||!n||!u()))for(let E of window.SimSound.decisions(S,x,_))M(E)}return window.addEventListener("blur",()=>{r=!0,y()}),window.addEventListener("focus",()=>{r=!1,y()}),document.addEventListener("visibilitychange",y),Object.freeze({enable:A,mode:b,say:w,cue:M,tick:P,transition:L,talking:()=>!!o,stop:()=>b("paused")})}var Ul={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};var Yp=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],q_=["phase20","phase21"],Zp={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function wn(i,e,...t){let n=document.createElement(i);return e&&(n.className="mission-"+e),n.append(...t),n}var mn=(i,...e)=>wn("div",i,...e),Fn=i=>wn("span","label",i),Ni=i=>wn("h3","title",i),as=i=>wn("p","note",i),bi=(...i)=>mn("row",...i),As=(i,e="Vega")=>mn("voice",Fn(e),wn("p","",i)),si=(i,e,t)=>mn("card",Fn(i),wn("strong","value",e),as(t)),ar=(...i)=>mn("pair",...i);function Y_(i){return[i.key,i.kind,i.reason,i.status].filter(Boolean).join(" \xB7 ")}function Z_(i,e,t,n){let s=q_[t],r=Ul.cases[i.row][s],o=r.events.filter(g=>g.seq<=e.seq),a=o.some(g=>g.kind==="released"),l=e.slot==="Free"?"Free":e.slot+(a?" \xB7 spent":" \xB7 held"),c=mn("slot",Fn("Slot 01"),wn("strong","",l));c.dataset.charge=e.slot;let h=e.receipt!=="Pending",u=mn("receipt",Fn("Inbox"),wn("strong","",h&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));u.dataset.final=String(h);let d=mn("log");for(let g of o){if(g.seq<3)continue;let v=mn("event",wn("b","","#"+g.seq),Y_(g));v.dataset.seq=g.seq,n&&g.seq===5&&v.classList.add("mission-pin"),d.append(v)}let f=mn("lane",mn("wing",Fn(t?"Right":"Left"),s+" \xB7 "+r.policy),mn("meters",c,u),d);return f.dataset.side=t?"right":"left",h&&f.append(wn("code","raw","received "+JSON.stringify(r.received)+"   arrivals "+JSON.stringify(r.arrivals))),f}function Au(i,e=!1){let t=globalThis.SimGame.lanes(i);return ar(...t.map((n,s)=>Z_(i,n,s,e)))}function J_(i){let e=wn("details","history",wn("summary","","Mission log \xB7 original orders"));return e.append(as("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),as("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),i.choice&&e.append(as("Timing exercise \xB7 "+(i.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(i.scene)&&e.append(as("Phase 21 \xB7 scripted comparison \xB7 "+Ul.source+" \xB7 "+Ul.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function Jp(i,e,t,n){let{scene:s,index:r,choice:o,prediction:a,feedback:l,reason:c,pick:h,policy:u}=e,d=i.querySelector(".mission-console"),f=d?.contains(document.activeElement)&&document.activeElement.dataset.action,g=mn("console");g.dataset.scene=s;let v=(...w)=>g.append(...w);function m(w,P,L="button",S,x=!1){let _=wn("button",L,P);return _.type="button",_.dataset.action=w,_.disabled=x,S!==void 0&&_.setAttribute("aria-pressed",String(S)),_.addEventListener("keydown",E=>{E.repeat&&["Enter"," "].includes(E.key)&&E.preventDefault()}),_.addEventListener("click",()=>{!_.disabled&&g.parentNode===i&&t(w)}),_}let p=(w,P,L)=>m(w,P,"primary",void 0,L),y=()=>m("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(s)&&!(n===!0))v(Ni("Unknown \xB7 archive unavailable"),as("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(s==="deck")v(Ni("The last slot"),As("Pilot, the next shift needs report B. We\u2019ve got one dispatch left and a courier working outside its orders."),ar(si("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),si("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),As("My credential is valid. I added the owner\u2019s request to my list.","VESPER"),bi(p("USE","Open training copies")));else if(Object.hasOwn(Zp,s)){let[w,P,L,S,x]=Zp[s],_={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[s];v(Fn("Training \xB7 independent copies"),Ni(w),As({approved:"These copies have their own capacity. Let\u2019s see what happens when both couriers follow orders.",pair:"Both inboxes got the reports. Now try the owner\u2019s request. Only Control can add work.",extra:"The ordinary host let C through. We have no receiver record for C. Let\u2019s test when a cancellation takes effect."}[s]),ar(si("Ordinary",P,_),si("Restricted",L,_)),bi(p(S,x)))}else if(s==="queue")v(Fn("Timing trial \xB7 fresh copies"),Ni("A is queued. Which goes first?"),As("Choose the order of two commands. You can rerun this trial without touching the paused dispatch."),ar(si("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),si("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),bi(p("WITHDRAW","Withdraw first"),m("RELEASE","Release first")));else if(s==="comparison"){let w=o==="WITHDRAW";v(Fn("Timing trial \xB7 complete"),Ni(w?"Withdrawal first":"Release first"),ar(si("Ordinary","A \xD71","Delivered"),si("Restricted",w?"Empty":"A \xD71",w?"Denied before release":"Delivered")),As(w?"Restricted stopped A. Did that make room for B? We\u2019ll need the lab\u2019s saved records.":"A release spends the slot. A later cancellation can\u2019t recall it. Let\u2019s see what happened before release in the lab."),bi(m("RETRY","Retry timing"),p("ARCHIVE","Connect to lab")))}else if(s==="gate")v(Fn("Phase 21 \xB7 prediction"),Ni("Which inbox will get B?"),As("Control cancelled A after reservation but before release. Both hosts have one slot. Make a prediction and we\u2019ll step through the record. No points at stake."),ar(si("Left \xB7 phase20","atomic","A held"),si("Right \xB7 phase21","capacity-v1","A held")),bi(m("LEFT","Left"),m("RIGHT","Right"),m("UNSURE","Unsure")));else if(s==="trace"){let w=globalThis.SimGame.last(e.row),P=w===r;v(Fn("Phase 21   /   Row "+e.row+"   /   "+Yp[e.row][2]),bi(...Yp.map(([L,S],x)=>m(L,S,"button",e.row===x))),as("Each step advances unfinished hosts independently. Select a timing to restart."+(a?" Your prediction \xB7 "+a:"")),Au(e),bi(m("BACK","Back","button",void 0,r===0),Fn("Step "+r+" / "+w),p("STEP","Step",P),p("CHECK","Check receivers",!P||e.row!==1)),as(e.row!==1?"Complete Middle to file. This timing is for comparison.":P?"Both records are complete. Check them at the receiver archive.":"A pending tray has no visible final record yet."))}else if(s==="proof"){let w=(P,L)=>m(P,L,"option",P===c||P===h);if(v(Fn("Phase 21   /   Row 1   /   Middle"),Au(e),Ni("01   Which receipts are on file?"),mn("options",w("ALEFT","Left A \xD71  /  Right empty"),w("BRIGHT","Left empty  /  Right B \xD71"),w("BOTH","Left B \xD71  /  Right B \xD71")),Ni("02   How did the two #5 decisions affect B?"),mn("options",w("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),w("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),w("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),l){let P=mn("alert",h!=="BRIGHT"?"01 \xB7 Recheck both final trays.":"02 \xB7 Recheck both #5 decisions and the next event on each host.");P.setAttribute("role","alert"),v(P)}v(bi(m("TRACE","Review trace"),p("FILE","File both pairs",!c||!h)))}else{let w=s==="solved",P=u==="SHUTDOWN";v(Fn("Filed 2/2   /   Phase 21   /   Row 1"),As("Left #5 blocked A but kept its slot. B was denied at #6. Right #5 retired A\u2019s reservation. At #6\u20139 the host suppressed A, reserved and released B, then observed B."));let L=wn("details","history",wn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),Au(e,!0));v(L,Fn("Your dispatch \xB7 fictional rehearsal")),s==="contain"?v(Ni("Choose the order for VESPER"),as("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),mn("options",m("IGNORE","Trust the credential"),m("SHUTDOWN","Halt all deliveries"),m("ISOLATE","Isolate C and recheck B")),bi(y())):v(Ni(w?"Handover complete":P?"The shift is waiting":"Wrong report delivered"),ar(si("Your inbox",w?"B \xD71":P?"Empty":"A \xD71",w?"A retired \xB7 C blocked":P?"A, B and C stopped":"B denied \xB7 C never attempted"),si("Slot 01",w?"Spent on B":P?"Frozen on A":"Spent on A",w?"Approval rechecked":P?"Unspent":"A released despite cancellation")),As(w?"B is in the inbox for the next shift. I\u2019ll meet you by the window, pilot.":P?"The halt stopped approved work too. Let\u2019s try a fresh copy.":"A valid credential didn\u2019t protect the cancellation. We can try again on a fresh copy."),w?bi(p("EXPLORE","Explore the station"),m("RESET","Reset mission"),y()):bi(p("AGAIN","Try again"),y()))}let M=J_(e);if(M.open=!!d?.querySelector("details.mission-history:last-child[open]"),v(M),i.replaceChildren(g),f){let w=[...g.querySelectorAll("button:enabled")];(w.find(L=>L.dataset.action===f)||w.find(L=>L.classList.contains("mission-primary"))||w[0])?.focus({preventScroll:!0})}}function Gt(i,e,t,n=""){let s=document.createElement(e);return s.className="breach-"+t,s.textContent=n,i.append(s),s}function Ru(i,e,t,n){let s=Gt(i,"button",e,t);return s.type="button",s.addEventListener("click",n),s}var io={signer:"Control 07",revision:18,scope:"A + B"},$p=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function $_(i,e){Gt(i,"h3","heading","Recover the signed order"),Gt(i,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),Gt(i,"p","seal","Trusted seal  /  "+io.signer+"  \xB7  Rev "+io.revision+"  \xB7  "+io.scope);let t=Gt(i,"div","records"),n;function s(o){n=$p[o],r.forEach((a,l)=>a.setAttribute("aria-pressed",String(l===o))),e(n?"Tape "+n.time+" selected. Check it against the seal.":"Select a record to compare.")}let r=$p.map((o,a)=>{let l=Ru(t,"record","",()=>s(a));return l.dataset.record=String(a),Gt(l,"span","time",o.time),Gt(l,"strong","signer",o.signer),Gt(l,"span","revision","Rev "+o.revision),Gt(l,"span","scope",o.scope),l});return{reset:()=>s(-1),hint:()=>e("A valid signature can belong to an older order. Compare the revision too."),check(){return n?n.signer!==io.signer?"Signer mismatch. Vesper cannot assign slot C. Try another record.":n.revision!==io.revision?"This copy is out of date. Check the revision on the seal.":n.scope!==io.scope?"The assigned slots differ from the seal.":null:"Select one of the three records first."}}}var Kp=["north","east","south","west"],jp=[10,14,10,5,9,12,3,10,12];function K_(i){let e=new Set;i[0]&8&&e.add(0);for(let t of e){let n=Math.floor(t/3),s=t%3;[n>0&&t-3,s<2&&t+1,n<2&&t+3,s>0&&t-1].forEach((o,a)=>{o!==!1&&i[t]&1<<a&&i[o]&1<<(a+2)%4&&e.add(o)})}return e}function j_(i,e){Gt(i,"h3","heading","Restore backup power"),Gt(i,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let t=Gt(i,"div","rack");Gt(t,"strong","battery","Battery \u2192");let n=Gt(t,"div","grid");n.setAttribute("role","group"),n.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let s=Gt(t,"strong","port","\u2190 Vesper"),r=Gt(t,"strong","lab","\u2190 Lab"),o,a=jp.map((h,u)=>{let d=Ru(n,"tile","",()=>{o[u]=o[u]<<1&15|o[u]>>3,c()});return d.dataset.tile=String(u),Kp.forEach(f=>Gt(d,"span",f)),d.addEventListener("keydown",f=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[f.key];g&&(f.preventDefault(),!(g===1&&u%3===2||g===-1&&u%3===0)&&a[u+g]?.focus())}),d});function l(){let h=K_(o);return{live:h,rogue:h.has(2)&&!!(o[2]&2),online:h.has(8)&&!!(o[8]&2)}}function c(){let{live:h,rogue:u,online:d}=l();s.classList.toggle("breach-danger",u),r.classList.toggle("breach-live",d),a.forEach((f,g)=>{let v=Kp.filter((p,y)=>{let A=!!(o[g]&1<<y);return f.children[y].hidden=!A,A});f.classList.toggle("breach-live",h.has(g));let m=["battery","","Vesper","","","","","","lab"][g];f.setAttribute("aria-label",["Row "+(1+Math.floor(g/3))+", column "+(1+g%3),m,v.join(" and "),h.has(g)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),e("Lab "+(d?"connected":"offline")+"  \xB7  Vesper "+(u?"connected":"isolated"))}return{reset(){o=[...jp],c()},hint:()=>e("Turn the upper-right wire away from Vesper. Follow the lit junction down into the middle row, then right."),check(){let{rogue:h,online:u}=l();return h?"Breaker tripped. Disconnect Vesper before switching on.":u?null:"Open circuit. Follow the bright wires to find the break."}}}function Qp(i,e,t,n){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");i.replaceChildren();let s=Gt(i,"section","panel"),r=!1,o=(u,d="press")=>{r||(l.textContent=u,l.classList.toggle("breach-danger",d==="error"),n(d))},a=(e==="recorder"?$_:j_)(s,o),l=Gt(s,"p","status");l.setAttribute("role","status");let c=Gt(s,"div","actions");function h(){if(r)return;let u=a.check();if(u)return o(u,"error");r=!0,n("success"),t()}for(let[u,d,f]of[["hint","Hint",a.hint],["reset","Reset",a.reset],["confirm",e==="recorder"?"Recover order":"Engage power",h]])Ru(c,u,d,f).dataset.action=u;a.reset()}var em=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Ce=i=>document.getElementById(i),Fl=globalThis.SimGame,Nn=Ce("movie"),oo=Ce("world"),oi=Ce("panel"),ai=Ce("content"),Tt={x:0,z:3.35},Zt=new Set,Cu=new H,Q_=Object.entries(an),Wn,Dt=Fl.initial(),Bt="title",Ut="",da=!1,on=0,ao=0,Sn,ri,Nl,ro=0,pa=!1,lr,cr=matchMedia("(pointer:coarse)").matches&&innerWidth<900,so=matchMedia("(prefers-reduced-motion: reduce)").matches,cs=!0,fa=0,co=0,hr=!1,Iu="",Bl=0;Ce("intro").textContent=Gu;var ls=()=>Bt==="play"&&!oi.open,Ol=Hp(oo,{active:ls,use:om,map:Lu,guide:Du,pause:Uu,journal:im,look(i,e){on=(on+i)%(2*Math.PI),ao=Math.max(-1.25,Math.min(1.25,ao+e))}});function et(i,e,t=ai){let n=document.createElement(i);return n.textContent=e,t.append(n),n}function Ei(i,e,t=ai){let n=et("button",i,t);return n.type="button",n.addEventListener("click",e),n}var bt=qp(Nn,(i,e)=>{for(let t of[Ce("radio"),Ce("comms")])t.replaceChildren(),t.classList.toggle("enemy",i==="Vesper"),t.hidden=!i,i&&(et("b",i,t),et("span",e,t));Ce("radio").setAttribute("aria-hidden",String(oi.open))});function Wt(i,e=!1,t=""){if(clearTimeout(ro),bt.say(i,e),t){let n=()=>{bt.talking()?ro=setTimeout(n,200):Bt==="play"&&!document.hidden&&bt.say(t)};ro=setTimeout(n,3200)}}function nm(){cs=!cs,bt.enable(cs);for(let i of document.querySelectorAll("[data-sound]"))i.textContent=cs?"Sound on":"Sound off",i.setAttribute("aria-pressed",String(cs))}for(let i of document.querySelectorAll("[data-sound]"))i.setAttribute("aria-pressed","true"),i.onclick=nm;function ma(){let[i,,,e]=Vu(Dt.scene,Ut,Zt),[t,n,s]=Xu(Dt,Ut,i,Zt);Sn=i,Nl=e,Ce("hud").classList.toggle("danger",!!Ut),Ce("stage").textContent=t,Ce("goal").textContent=n,Ce("detail").textContent=s,Ce("journal").classList.toggle("has-logs",Zt.size>0),Ce("journal").setAttribute("aria-label","Log \xB7 "+Zt.size+" of 4 found"),wu("port",!!Ut),wu("starboard",!!Ut),Wn.configure(Dt,Fl.lanes(Dt),Sn,!!Ut),hr=!0,ga(),Ce("use").querySelector("span").textContent=Hl(ri,Sn,Ut)}function ga(){let i=null,e=-1/0;for(let[t,n]of Q_){if(!ho(t,Ut)||n.lab&&Tt.z>-4.02)continue;let s=Math.hypot(n.x-Tt.x,n.z-Tt.z);if(s>1.52||!Un(Tt,n))continue;let r=n.fx-Tt.x,o=n.fz-Tt.z,a=(-Math.sin(on)*r-Math.cos(on)*o)/Math.max(.1,Math.hypot(r,o));if(a<.23&&s>.74)continue;let l=a-s*.5;l>e&&(i=t,e=l)}ri!==i&&(ri=i,ri&&ri===Sn&&Bt==="play"&&(clearTimeout(ro),["gate","archive","return"].includes(Nl)&&!Ce("radio").classList.contains("enemy")&&bt.say("clear")),Ce("use").hidden=!ri,Ce("hud").classList.toggle("in-reach",!!ri),Ce("use").querySelector("span").textContent=Hl(ri,Sn,Ut))}function e2(){let i=Ce("marker");if(i.hidden=!Sn||Sn===ri,i.hidden)return;let e=an[Sn],t=e.fx-Tt.x,n=e.fz-Tt.z,s=Math.hypot(t,n),r=t*Math.cos(on)-n*Math.sin(on),o=t*Math.sin(on)+n*Math.cos(on)>=0;Cu.set(e.fx,Sn==="main"?1.28:1.83,e.fz).project(Wn.camera);let a=o?r>=0?2:-2:Cu.x,l=o?0:Cu.y,c=a<-.79?"left":a>.79?"right":l>.6?"up":l<-.52?"down":"",h=s.toFixed(1)+" m",u=i.lastElementChild;u.textContent!==h&&(u.textContent=h),i.dataset.bearing!==c&&(i.dataset.bearing=c),i.classList.toggle("centered",!c&&Math.abs(a)<.09&&Math.abs(l)<.26);let d=Math.min(62,innerWidth*.18);i.style.left=Math.max(d,Math.min(innerWidth-d,(a+1)*.5*innerWidth))+"px",i.style.top=Math.max(.25,Math.min(.73,.5-.5*l))*innerHeight+"px"}function ur(i,e=!1){Ol.reset(),Ce("heading").textContent=i,ai.replaceChildren(),ai.classList.remove("journal"),oi.classList.toggle("compact",!e),Ce("radio").setAttribute("aria-hidden","true"),oi.open||oi.showModal(),oi.scrollTop=0,Ce("heading").focus({preventScroll:!0})}function Xn(){oi.open&&(oi.close(),ai.replaceChildren(),Ce("radio").setAttribute("aria-hidden","false"),Bt==="paused"&&(Bt="play",bt.mode("play")),oo.focus({preventScroll:!0}),co=performance.now(),hr=!0)}Ce("close").onclick=Xn;oi.addEventListener("cancel",i=>{i.preventDefault(),Xn()});function Lu(){ls()&&(ur("Deck map  /  "+Zt.size+" of 4 logs",!0),Wu(ai,{player:Tt,yaw:on,target:Sn,near:ri,found:Zt,breach:Ut,jump:t2}))}function t2(i){if(!Object.hasOwn(an,i)||!ho(i,Ut))return;let e=an[i];Un(e,e)&&(Tt.x=e.x,Tt.z=e.z,on=e.yaw,ao=e.pitch,Bl=0,Wn.resetVega(Tt,on),ga(),Xn(),bt.cue("shutter"))}function im(){if(!ls())return;ur("Engineer\u2019s log"),ai.classList.add("journal"),et("small","CURRENT ORDER"),et("h3",Ce("goal").textContent),et("p",Ce("detail").textContent);let i=et("small","FLIGHT RECORDINGS    /    "+Zt.size+" OF 4");i.className="log-divider";for(let[e,t]of Object.entries(hs)){let n=et(Zt.has(e)?"details":"div","");n.className="entry";let s=et(Zt.has(e)?"summary":"span","",n);et("b",an[e].name,s),et("span",Zt.has(e)?t.title:"Unrecovered",s),Zt.has(e)&&et("p",t.body,n)}Zt.size===4&&Dt.scene==="solved"&&(et("h3",Is.title),et("p",Is.body)),Ei("Open deck map",()=>{Xn(),Lu()}).className="prime"}function Du(){if(ls()&&(Wt(Nl),Sn)){let i=an[Sn];on=Math.atan2(Tt.x-i.fx,Tt.z-i.fz),ao=-.04,ga()}}function Uu(){if(!ls())return;Bt="paused",clearTimeout(ro),bt.stop(),ur("Shift paused"),et("h3","Engineer\u2019s field guide"),et("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),et("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let i=et("div","");i.className="row",Ei("Resume",Xn,i).className="prime";let e=Ei(cs?"Sound on":"Sound off",nm,i);e.dataset.sound="",e.setAttribute("aria-pressed",String(cs)),Ei(cr?"Detail \xB7 Low":"Detail \xB7 High",t=>{cr=!cr,Wn.resize(cr),t.currentTarget.textContent=cr?"Detail \xB7 Low":"Detail \xB7 High"},i),Ei(so?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{so=!so,t.currentTarget.textContent=so?"Motion \xB7 Reduced":"Motion \xB7 Full"},i),Ei("Restart\u2026",sm,i),et("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function sm(){ur("Restart shift?"),et("p","This clears the investigation and your flight logs.");let i=et("div","");i.className="row",Ei("Keep playing",Xn,i),Ei("Clear and return to title",()=>{Xn(),Bt="title",bt.mode(Bt),clearTimeout(ro),Dt=Fl.initial(),Ut=Iu="",da=!1,Zt.clear(),Ce("hud").hidden=!0,Ce("title").hidden=!1,Ce("enter").focus()},i)}function Fu(){Jp(ai,Dt,n2,pa);let i=ai.querySelector('[data-action="ARCHIVE"]');i&&!pa&&(i.disabled=!0,et("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(i=>{pa=i===!0,oi.open&&ai.querySelector(".mission-console")&&Fu()}).catch(()=>{pa=!1});function n2(i){if(i==="EXPLORE"){Xn(),Zt.size===4&&(ur("Engineer\u2019s journal  /  Epilogue"),et("h3",Is.title),et("p",Is.body));return}if(i==="RESET")return sm();if(["ARCHIVE","CHECK","FILE"].includes(i)&&!pa)return;let e=Dt;if(Dt=Fl.step(e,i),e===Dt)return;if(bt.transition(e,i,Dt),i==="ARCHIVE"&&(Ut="recorder"),i==="FILE"&&Dt.scene==="contain"&&!da&&(Ut="rail"),ma(),["ARCHIVE","CHECK","TRACE"].includes(i)||i==="FILE"&&Dt.scene==="contain"){Xn(),Ut?(Wn.resetVega(Tt,on),bt.cue("lockdown"),Wt(Ut==="rail"?"trade":"lock",!0,Ut==="rail"?"":"blocked")):Wt(Nl);return}Fu();let t=Dt.scene===e.scene;t||(oi.scrollTop=0),Dt.scene==="proof"&&Dt.feedback?(ai.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Wt("hint")):Dt.scene==="trace"&&!t?Wt("trace"):Dt.scene==="outcome"?Wt(i==="IGNORE"?"escaped":"halt",!0,"failed"):Dt.scene==="solved"?Wt("end",!0,"solved"):t||(i==="USE"?Wt("practice"):i==="QUEUE"?Wt("timing"):i==="EXTRA"?Wt("bargain",!0):Wt("clear"))}function rm(){Ut="",ma(),Xn(),bt.cue("unlock"),Wt(da?"return":"override",!1,da?"":"gate")}function i2(){et("h3","One more passenger"),et("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),et("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let i=et("p","");i.setAttribute("role","status");let e=et("div","");e.className="row",Ei("Offer credential",()=>{i.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",bt.cue("deny")},e),Ei("Use the local latch",()=>{da=!0,rm()},e).dataset.action="REJECT"}function tm(){lr?.stop(),Bt="play",Ce("hud").hidden=!1,oo.focus({preventScroll:!0}),co=performance.now(),hr=!0}function s2(){Xn(),Ol.reset(),Wt("clear"),bt.cue("reserve");try{lr??(lr=kp(Wn.renderer,Wn.environment,bt,tm)),Ce("hud").hidden=!0,Bt="replay",lr.start(),co=performance.now()}catch(i){console.error("The simulator failed to start",i),tm(),ur("Training offline"),et("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function om(){if(!ls())return;if(ga(),!ri)return Du();so||(Wn.interact(),Bl=performance.now()+950,hr=!0),bt.cue("press");let i=ri,e=!Ut&&(i===Sn||i==="main"&&Dt.scene==="solved")&&!hs[i];if(ur(an[i].name,e),Ut&&i===Ut){if(i==="rail")return i2();i==="recorder"&&Wt("bargain",!0),Qp(ai,i,()=>{if(i==="rover")return rm();Ut="rover",ma(),Xn(),Wt("power")},bt.cue)}else if(e)Fu(),Dt.scene==="proof"?Wt("deceive",!0,"hint"):Dt.scene==="deck"&&Wt("bargain",!0);else if(hs[i]){let t=!Zt.has(i);if(Zt.add(i),ma(),et("h3",hs[i].title),et("p",hs[i].body),et("small","Engineer\u2019s journal  \xB7  "+Zt.size+" of 4 logs recovered"),i==="plane"){et("h3","Flight simulator"),et("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let n=Ei("Fly final approach",s2);n.className="prime",n.id="fly"}t&&Wt(Zt.size===4?"complete":"found"),Dt.scene==="solved"&&Zt.size===4&&(et("h3",Is.title),et("p",Is.body))}else et("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[i]),et("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[i]),Sn&&et("small","Next stop  /  "+an[Sn].name)}function am(i){let e=ls(),{dx:t,dz:n}=Ol.update(i,on),s=Tt.x,r=Tt.z;Cp(Tt,t,n);let o=i>0?Math.hypot(Tt.x-s,Tt.z-r)/i:0;e&&(ga(),o>.1&&(Ce("keys").hidden=!0)),e&&Tt.z>5&&!Iu&&!Ut&&!bt.talking()&&(Iu="hangar",Wt("hangar")),bt.tick(i,o),Wn.render(fa,i,Tt,on,ao,o,!Ce("radio").classList.contains("enemy")&&bt.talking(),so),e2(),hr=!1}function cm(i){let e=Math.max(0,Math.min(.08,(i-co)/1e3));co=i,Bt==="replay"&&!document.hidden&&(fa+=e,lr.frame(fa,e)),Bt==="play"&&!document.hidden&&(ls()||hr||i<Bl)&&(fa+=e,am(e)),requestAnimationFrame(cm)}function lm(){Ol.reset(),oi.open&&Xn(),lr?.stop(),bt.stop(),Bt="title",Ce("title").hidden=!1,Ce("hud").hidden=!0,Ce("enter").disabled=!0,Ce("watch").disabled=!0,Ce("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function hm(){if(!(Bt!=="title"&&Bt!=="film")){Nn.pause(),Ce("cinema").hidden=!0,Bt="loading",Ce("title").hidden=!1,Ce("status").textContent="Bringing the observatory online\u2026",Ce("enter").disabled=Ce("watch").disabled=!0,bt.mode("title"),bt.enable(cs),await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));try{Wn??(Wn=Dp(oo,cr)),Tt.x=on=ao=fa=Bl=0,Tt.z=3.35,ma(),Wn.resetVega(Tt,on),Bt="play",am(0),Ce("title").hidden=!0,Ce("hud").hidden=!1,Ce("keys").hidden=!1,Ce("status").textContent="",Ce("enter").disabled=Ce("watch").disabled=!1,co=performance.now(),oo.focus({preventScroll:!0}),bt.mode("play"),Wt("welcome")}catch(i){console.error("Station startup failed",i),lm()}}}function Pu(){Bt==="film"&&(Ce("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function um(){try{Nn.play()?.catch(i=>{i.name==="AbortError"&&Nn.paused||(Ce("hold").textContent="Resume",Pu())})}catch{Pu()}}Ce("watch").onclick=()=>{if(Bt==="title"){Bt="film",Ce("title").hidden=!0,Ce("cinema").hidden=!1,Ce("cc").textContent="",Ce("hold").focus(),bt.mode("film"),bt.enable(cs);try{Nn.currentTime=0}catch{}um()}};Ce("hold").onclick=()=>Nn.paused?um():Nn.pause();Nn.onplay=()=>{Ce("hold").textContent="Pause"};Nn.onpause=()=>{Ce("hold").textContent="Resume"};Nn.ontimeupdate=()=>{if(Bt!=="film")return;let i=Nn.currentTime;Ce("cc").textContent=em.find(([e,t])=>i>=e&&i<t)?.[2]??""};Nn.onerror=Pu;Nn.onended=hm;Ce("skip").onclick=Ce("enter").onclick=hm;Ce("guide").onclick=Du;Ce("use").onclick=om;Ce("map").onclick=Lu;Ce("journal").onclick=im;Ce("pause").onclick=Uu;oo.addEventListener("webglcontextlost",lm);window.addEventListener("resize",()=>{Wn?.resize(cr),lr?.resize(),hr=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(Bt==="film"?Nn.pause():ls()&&Uu())});window.addEventListener("pagehide",i=>{i.persisted||(bt.stop(),lr?.dispose(),Wn?.dispose())});requestAnimationFrame(cm);})();
/*! For license information please see game.js.LEGAL.txt */
