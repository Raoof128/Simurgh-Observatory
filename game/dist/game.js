(()=>{var Fi=(i,e,t,n=0,s=-.17,r=1)=>({name:i,x:e,z:t,yaw:n,pitch:s,lab:t<-3.7,fx:e-Math.sin(n),fz:t-Math.cos(n)*r}),un={gate:Fi("Gate overlook",-4,-4.22),rail:Fi("Window rail",0,-6.1,0,.06),archive:Fi("Receiver archive",4,-4.22),recorder:Fi("Flight recorder",-5.75,-1,Math.PI/2),main:Fi("Main console",0,1.45,0,-.09,1.5),orrery:Fi("Orrery",5.75,-1,-Math.PI/2),fuel:Fi("Fuel pumps",-6,5,Math.PI),plane:Fi("Aircraft",0,5.4,Math.PI,.08),rover:Fi("Service rover",4.6,4.85,Math.PI)};function Vu(i,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","glass"];switch(i){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let n=["rail","orrery","plane","fuel"].find(s=>!t.has(s));return[n||null,"Shift complete",n?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",n==="rail"?"glass":n?"hangar":"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function ao(i,e){return!e||un[i].lab===(e==="rail")}var Gu="You\u2019re the engineer on call. A rogue courier has taken the last dispatch slot. Find Vega and get the next shift\u2019s report home.",os={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a little bell. I offered to fix it once."},fuel:{title:"Open mic",body:"I pulled the old pump recordings for my sister. On the day Mum died, the pumps were quiet for eleven minutes. You can hear a little bell moving across the deck, stopping every few steps."},orrery:{title:"First orbit",body:"There\u2019s a groove around the model where Vega dragged one foot while I was teaching her to walk. I got called away halfway through her first lap. When I came back she\u2019d done six."},rail:{title:"The owner\u2019s request",body:"My sister wants eleven minutes of pump audio sent home for Mum\u2019s memorial. She filed it as C. Vesper said yes before I could tell her who clears a flight."}},ws={title:"At her own pace",body:"With B safely home, we play C here by the window. Between each little chime I can hear a foot scrape, then lift clean off the deck. \u201CShe said if I ever lost sight of her, I could follow the bell,\u201D Vega says. \u201CMay I record that for your sister?\u201D"};var x0=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],v0=`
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
  </svg>`;function Ts(i,e,t){let n=document.createElementNS(i.namespaceURI,e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return i.append(n),n}function y0(i,e,t,n,s){return e?"Sealed":i===t?i===n?"Objective \xB7 Here":"Objective":i===n?"You are here":s.has(i)?i==="plane"?"Fly \xB7 Log read":"Log read":i==="plane"?"Fly + log":os[i]?"Flight log":un[i].lab?"Lab":i==="rover"?"Hangar":"Gallery"}function Wu(i,{player:e,yaw:t,target:n,near:s,found:r,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=v0;let u=l.querySelector("svg");o&&Ts(u,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let h=document.createElement("div");h.className="chart-index",x0.forEach(([x,m,p],y)=>{let{name:E,fx:S,fz:M}=un[x],b=document.createElement("button");b.type="button",b.dataset.jump=x,b.disabled=!ao(x,o);let L=b.disabled?"sealed":x===n?"target":x===s?"here":"";b.className=(m<0?"port ":"starboard ")+L,b.style.top=(p+9)/24*100+"%";let F=document.createElement("span");F.textContent=String(y+1).padStart(2,"0"),F.setAttribute("aria-hidden","true");let C=document.createElement("small");C.textContent=y0(x,b.disabled,n,s,r),b.append(F,E,C),b.addEventListener("click",()=>a(x)),h.append(b);let w=Ts(u,"g",{class:"chart-pin "+L}),_=m*Math.max(2,8.85-Math.abs(p-M));Ts(w,"path",{class:"chart-leader",d:`M${S} ${M}H${_}L${m*8.85} ${p}H${m*10.4}`}),Ts(w,"circle",{cx:S,cy:M,r:.65}),Ts(w,"text",{x:S,y:M+.24,"text-anchor":"middle"}).textContent=y+1,b.disabled||(Ts(w,"circle",{cx:S,cy:M,r:1.18,fill:"transparent",stroke:"none"}),w.addEventListener("click",()=>b.click()),b.onfocus=b.onpointerenter=()=>w.classList.add("lit"),b.onblur=b.onpointerleave=()=>w.classList.remove("lit"))}),Ts(u,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let d=document.createElement("div");d.className="chart-key";let f=document.createElement("span");f.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),d.append(f,g),c.append(l,h,d),i.replaceChildren(c)}function Xu(i,e,t,n){let s=(r,o,a)=>[r+"   /   "+un[t].name,o,a];if(e==="recorder")return s("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return s("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return s("06","Open the return crossing","Answer Vesper at the window intercom.");switch(i.scene){case"gate":return s("04","Predict the delivery","Which gate will make room for report B?");case"trace":return s("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return s("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return s("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?s("Log "+(n.size+1).toString().padStart(2,"0"),"Read the flight logs",n.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return s("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return s("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return s("01","Check the timing","Try cancelling A before and after release.")}}function Jl(i,e,t){return i?i==="main"&&i===e?"Use console":i==="rail"&&t==="rail"?"Answer intercom":i==="rover"&&t===i?"Wire the rover":i==="recorder"&&t===i?"Check recorder":un[i].name:""}var Tf=0,Nh=1,Af=2;var Yo=1,Rf=2,Ci=3,Vi=0,rn=1,tn=2,Zi=0,Ls=1,Zo=2,Bh=3,Oh=4,Cf=5,ms=100,If=101,Pf=102,Lf=103,Df=104,Uf=200,Ff=201,Nf=202,Bf=203,Za=204,Ja=205,Of=206,kf=207,zf=208,Hf=209,Vf=210,Gf=211,Wf=212,Xf=213,qf=214,_c=0,Mc=1,bc=2,Ds=3,Ec=4,Sc=5,wc=6,Tc=7,Ac=0,Yf=1,Zf=2,Ji=0,Jf=1,$f=2,Kf=3,jf=4,Qf=5,Rc=6,ed=7,Sh="attached",td="detached",kh=300,Vs=301,Gs=302,Cc=303,Ic=304,Jo=306,_t=1e3,ps=1001,$a=1002,Cn=1003,nd=1004;var $o=1005;var mt=1006,Pc=1007;var At=1008;var yi=1009,zh=1010,Hh=1011,Dr=1012,Lc=1013,vs=1014,si=1015,Ii=1016,Dc=1017,Uc=1018,Ur=1020,Vh=35902,Gh=35899,Wh=1021,Xh=1022,Xn=1023,_r=1026,Fr=1027,Fc=1028,Nc=1029,qh=1030,Bc=1031;var Oc=1033,Ko=33776,jo=33777,Qo=33778,ea=33779,kc=35840,zc=35841,Hc=35842,Vc=35843,Gc=36196,Wc=37492,Xc=37496,qc=37808,Yc=37809,Zc=37810,Jc=37811,$c=37812,Kc=37813,jc=37814,Qc=37815,el=37816,tl=37817,nl=37818,il=37819,sl=37820,rl=37821,ol=36492,al=36494,cl=36495,ll=36283,hl=36284,ul=36285,fl=36286;var Mo=2300,Ka=2301,Ya=2302,wh=2400,Th=2401,Ah=2402;var id=3200,sd=3201;var dl=0,rd=1,$i="",yt="srgb",Us="srgb-linear",bo="linear",ft="srgb";var Ps=7680;var Rh=519,od=512,ad=513,cd=514,Yh=515,ld=516,hd=517,ud=518,fd=519,Ch=35044,ta=35048;var Zh="300 es",gi=2e3,Eo=2001;var Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=1234567,xo=Math.PI/180,Mr=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Jh(i,e){return(i%e+e)%e}function _0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function M0(i,e,t){return i!==e?(t-i)/(e-i):0}function vo(i,e,t){return(1-t)*i+t*e}function b0(i,e,t,n){return vo(i,e,1-Math.exp(-t*n))}function E0(i,e=1){return e-Math.abs(Jh(i,e*2)-e)}function S0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function w0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function T0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function A0(i,e){return i+Math.random()*(e-i)}function R0(i){return i*(.5-Math.random())}function C0(i){i!==void 0&&(qu=i);let e=qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function I0(i){return i*xo}function P0(i){return i*Mr}function L0(i){return(i&i-1)===0&&i!==0}function D0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function U0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function F0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var wt={DEG2RAD:xo,RAD2DEG:Mr,generateUUID:ys,clamp:nt,euclideanModulo:Jh,mapLinear:_0,inverseLerp:M0,lerp:vo,damp:b0,pingpong:E0,smoothstep:S0,smootherstep:w0,randInt:T0,randFloat:A0,randFloatSpread:R0,seededRandom:C0,degToRad:I0,radToDeg:P0,isPowerOfTwo:L0,ceilPowerOfTwo:D0,floorPowerOfTwo:U0,setQuaternionFromProperEuler:F0,normalize:bn,denormalize:vr},me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==d||l!==f||u!==g){let m=1-a,p=c*d+l*f+u*g+h*x,y=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let M=Math.sqrt(E),b=Math.atan2(M,p*y);m=Math.sin(m*b)/M,a=Math.sin(a*b)/M}let S=a*y;if(c=c*m+d*S,l=l*m+f*S,u=u*m+g*S,h=h*m+x*S,m===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $l.copy(this).projectOnVector(e),this.sub($l)}reflect(e){return this.sub($l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new V,Yu=new Vt,Ke=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],E=s[4],S=s[7],M=s[2],b=s[5],L=s[8];return r[0]=o*x+a*y+c*M,r[3]=o*m+a*E+c*b,r[6]=o*p+a*S+c*L,r[1]=l*x+u*y+h*M,r[4]=l*m+u*E+h*b,r[7]=l*p+u*S+h*L,r[2]=d*x+f*y+g*M,r[5]=d*m+f*E+g*b,r[8]=d*p+f*S+g*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Kl.makeScale(e,t)),this}rotate(e){return this.premultiply(Kl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new Ke;function $h(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function So(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dd(){let i=So("canvas");return i.style.display="block",i}var Zu={};function br(i){i in Zu||(Zu[i]=!0,console.warn(i))}function pd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ju=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N0(){let i={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Us]:{primaries:e,whitePoint:n,transfer:bo,toXYZ:Ju,fromXYZ:$u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:Ju,fromXYZ:$u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}var at=N0();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=So("canvas")),rr.width=e.width,rr.height=e.height;let s=rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=So("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hi(t[n]/255)*255):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},B0=0,Er=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jl(s[o].image)):r.push(jl(s[o]))}else r=jl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var O0=0,Ql=new V,En=class i extends Gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ps,s=ps,r=mt,o=At,a=Xn,c=yi,l=i.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=ys(),this.name="",this.source=new Er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _t:e.x=e.x-Math.floor(e.x);break;case ps:e.x=e.x<0?0:1;break;case $a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _t:e.y=e.y-Math.floor(e.y);break;case ps:e.y=e.y<0?0:1;break;case $a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=kh;En.DEFAULT_ANISOTROPY=1;var Qe=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,S=(f+1)/2,M=(p+1)/2,b=(u+d)/4,L=(h+x)/4,F=(g+m)/4;return E>S&&E>M?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=L/n):S>M?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=F/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=L/r,s=F/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new En(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Er(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wo=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),wa.subVectors(this.max,co),or.subVectors(e.a,co),ar.subVectors(e.b,co),cr.subVectors(e.c,co),as.subVectors(ar,or),cs.subVectors(cr,ar),As.subVectors(or,cr);let t=[0,-as.z,as.y,0,-cs.z,cs.y,0,-As.z,As.y,as.z,0,-as.x,cs.z,0,-cs.x,As.z,0,-As.x,-as.y,as.x,0,-cs.y,cs.x,0,-As.y,As.x,0];return!eh(t,or,ar,cr,wa)||(t=[1,0,0,0,1,0,0,0,1],!eh(t,or,ar,cr,wa))?!1:(Ta.crossVectors(as,cs),t=[Ta.x,Ta.y,Ta.z],eh(t,or,ar,cr,wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new V,new V,new V,new V,new V,new V,new V,new V],di=new V,Sa=new xi,or=new V,ar=new V,cr=new V,as=new V,cs=new V,As=new V,co=new V,wa=new V,Ta=new V,Rs=new V;function eh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Rs.fromArray(i,r);let a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),c=e.dot(Rs),l=t.dot(Rs),u=n.dot(Rs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var k0=new xi,lo=new V,th=new V,pn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):k0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(th)),this.expandByPoint(lo.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bi=new V,nh=new V,Aa=new V,ls=new V,ih=new V,Ra=new V,sh=new V,To=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nh.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(nh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Aa),a=ls.dot(this.direction),c=-ls.dot(Aa),l=ls.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(nh).addScaledVector(Aa,d),f}intersectSphere(e,t){Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,s,r){ih.subVectors(t,e),Ra.subVectors(n,e),sh.crossVectors(ih,Ra);let o=this.direction.dot(sh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ls.subVectors(this.origin,e);let c=a*this.direction.dot(Ra.crossVectors(ls,Ra));if(c<0)return null;let l=a*this.direction.dot(ih.cross(ls));if(l<0||c+l>o)return null;let u=-a*ls.dot(sh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,m)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/lr.setFromMatrixColumn(e,0).length(),r=1/lr.setFromMatrixColumn(e,1).length(),o=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(z0,e,H0)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),hs.crossVectors(n,zn),hs.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),hs.crossVectors(n,zn)),hs.normalize(),Ca.crossVectors(zn,hs),s[0]=hs.x,s[4]=Ca.x,s[8]=zn.x,s[1]=hs.y,s[5]=Ca.y,s[9]=zn.y,s[2]=hs.z,s[6]=Ca.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],E=n[7],S=n[11],M=n[15],b=s[0],L=s[4],F=s[8],C=s[12],w=s[1],_=s[5],v=s[9],T=s[13],R=s[2],P=s[6],I=s[10],A=s[14],U=s[3],B=s[7],k=s[11],z=s[15];return r[0]=o*b+a*w+c*R+l*U,r[4]=o*L+a*_+c*P+l*B,r[8]=o*F+a*v+c*I+l*k,r[12]=o*C+a*T+c*A+l*z,r[1]=u*b+h*w+d*R+f*U,r[5]=u*L+h*_+d*P+f*B,r[9]=u*F+h*v+d*I+f*k,r[13]=u*C+h*T+d*A+f*z,r[2]=g*b+x*w+m*R+p*U,r[6]=g*L+x*_+m*P+p*B,r[10]=g*F+x*v+m*I+p*k,r[14]=g*C+x*T+m*A+p*z,r[3]=y*b+E*w+S*R+M*U,r[7]=y*L+E*_+S*P+M*B,r[11]=y*F+E*v+S*I+M*k,r[15]=y*C+E*T+S*A+M*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*u-r*c*u)+m*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*d+s*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=h*m*l-x*d*l+x*c*f-a*m*f-h*c*p+a*d*p,E=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,S=u*x*l-g*h*l+g*a*f-o*x*f-u*a*p+o*h*p,M=g*h*c-u*x*c-g*a*d+o*x*d+u*a*m-o*h*m,b=t*y+n*E+s*S+r*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/b;return e[0]=y*L,e[1]=(x*d*r-h*m*r-x*s*f+n*m*f+h*s*p-n*d*p)*L,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*L,e[3]=(h*c*r-a*d*r-h*s*l+n*d*l+a*s*f-n*c*f)*L,e[4]=E*L,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*L,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*L,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*f+t*c*f)*L,e[8]=S*L,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*p-t*h*p)*L,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*L,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*L,e[12]=M*L,e[13]=(u*x*s-g*h*s+g*n*d-t*x*d-u*n*m+t*h*m)*L,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*L,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*d+t*a*d)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,x=o*u,m=o*h,p=a*h,y=c*l,E=c*u,S=c*h,M=n.x,b=n.y,L=n.z;return s[0]=(1-(x+p))*M,s[1]=(f+S)*M,s[2]=(g-E)*M,s[3]=0,s[4]=(f-S)*b,s[5]=(1-(d+p))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(g+E)*L,s[9]=(m-y)*L,s[10]=(1-(d+x))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),o=lr.set(s[4],s[5],s[6]).length(),a=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],pi.copy(this);let l=1/r,u=1/o,h=1/a;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,t.setFromRotationMatrix(pi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=gi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===gi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Eo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=gi,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===gi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Eo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new V,pi=new We,z0=new V(0,0,0),H0=new V(1,1,1),hs=new V,Ca=new V,zn=new V,Ku=new We,ju=new Vt,nn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ku,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ju.setFromEuler(this),this.setFromQuaternion(ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},V0=0,Qu=new V,hr=new Vt,Oi=new We,Ia=new V,ho=new V,G0=new V,W0=new Vt,ef=new V(1,0,0),tf=new V(0,1,0),nf=new V(0,0,1),sf={type:"added"},X0={type:"removed"},ur={type:"childadded",child:null},rh={type:"childremoved",child:null},qt=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new nn,n=new Vt,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new Ke}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(ef,e)}rotateY(e){return this.rotateOnAxis(tf,e)}rotateZ(e){return this.rotateOnAxis(nf,e)}translateOnAxis(e,t){return Qu.copy(e).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ef,e)}translateY(e){return this.translateOnAxis(tf,e)}translateZ(e){return this.translateOnAxis(nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ia.copy(e):Ia.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(ho,Ia,this.up):Oi.lookAt(Ia,ho,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Oi),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sf),ur.child=e,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(X0),rh.child=e,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sf),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,e,G0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,W0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};qt.DEFAULT_UP=new V(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new V,ki=new V,oh=new V,zi=new V,fr=new V,dr=new V,rf=new V,ah=new V,ch=new V,lh=new V,hh=new Qe,uh=new Qe,fh=new Qe,ds=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),ki.subVectors(n,t),oh.subVectors(e,t);let o=mi.dot(mi),a=mi.dot(ki),c=mi.dot(oh),l=ki.dot(ki),u=ki.dot(oh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zi.x),c.addScaledVector(o,zi.y),c.addScaledVector(a,zi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return hh.setScalar(0),uh.setScalar(0),fh.setScalar(0),hh.fromBufferAttribute(e,t),uh.fromBufferAttribute(e,n),fh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(hh,r.x),o.addScaledVector(uh,r.y),o.addScaledVector(fh,r.z),o}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),ki.subVectors(e,t),mi.cross(ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),mi.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;fr.subVectors(s,n),dr.subVectors(r,n),ah.subVectors(e,n);let c=fr.dot(ah),l=dr.dot(ah);if(c<=0&&l<=0)return t.copy(n);ch.subVectors(e,s);let u=fr.dot(ch),h=dr.dot(ch);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(fr,o);lh.subVectors(e,r);let f=fr.dot(lh),g=dr.dot(lh);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(dr,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return rf.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(rf,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(fr,o).addScaledVector(dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function dh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Jh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=dh(o,r,e+1/3),this.g=dh(o,r,e),this.b=dh(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=md[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return at.workingToColorSpace(dn.copy(this),e),Math.round(nt(dn.r*255,0,255))*65536+Math.round(nt(dn.g*255,0,255))*256+Math.round(nt(dn.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=yt){at.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(Pa);let n=vo(us.h,Pa.h,t),s=vo(us.s,Pa.s,t),r=vo(us.l,Pa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Be;Be.NAMES=md;var q0=0,Wi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=Ls,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=Ja,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ja&&(n.blendDst=this.blendDst),this.blendEquation!==ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ut=class extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ht=new V,La=new me,Y0=0,st=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Y0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ch,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)La.fromBufferAttribute(this,t),La.applyMatrix3(e),this.setXY(t,La.x,La.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vr(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vr(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vr(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),s=bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),s=bn(s,this.array),r=bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ch&&(e.usage=this.usage),e}};var Sr=class extends st{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var Ro=class extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Co=class extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Te=class extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}},Z0=0,ni=new We,ph=new qt,pr=new V,Hn=new xi,uo=new xi,Kt=new V,Ye=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($h(e)?Co:Ro)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return ph.lookAt(e),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Te(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Hn.min,uo.min),Hn.expandByPoint(Kt),Kt.addVectors(Hn.max,uo.max),Hn.expandByPoint(Kt)):(Hn.expandByPoint(uo.min),Hn.expandByPoint(uo.max))}Hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Kt.fromBufferAttribute(a,l),c&&(pr.fromBufferAttribute(e,l),Kt.add(pr)),s=Math.max(s,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<n.count;F++)a[F]=new V,c[F]=new V;let l=new V,u=new V,h=new V,d=new me,f=new me,g=new me,x=new V,m=new V;function p(F,C,w){l.fromBufferAttribute(n,F),u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),d.fromBufferAttribute(r,F),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,w),u.sub(l),h.sub(l),f.sub(d),g.sub(d);let _=1/(f.x*g.y-g.x*f.y);isFinite(_)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(_),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(_),a[F].add(x),a[C].add(x),a[w].add(x),c[F].add(m),c[C].add(m),c[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let F=0,C=y.length;F<C;++F){let w=y[F],_=w.start,v=w.count;for(let T=_,R=_+v;T<R;T+=3)p(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let E=new V,S=new V,M=new V,b=new V;function L(F){M.fromBufferAttribute(s,F),b.copy(M);let C=a[F];E.copy(C),E.sub(M.multiplyScalar(M.dot(C))).normalize(),S.crossVectors(b,C);let _=S.dot(c[F])<0?-1:1;o.setXYZW(F,E.x,E.y,E.z,_)}for(let F=0,C=y.length;F<C;++F){let w=y[F],_=w.start,v=w.count;for(let T=_,R=_+v;T<R;T+=3)L(e.getX(T+0)),L(e.getX(T+1)),L(e.getX(T+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,u=new V,h=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new st(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},of=new We,Cs=new To,Da=new pn,af=new V,Ua=new V,Fa=new V,Na=new V,mh=new V,Ba=new V,cf=new V,Oa=new V,Ce=class extends qt{constructor(e=new Ye,t=new ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ba.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(mh.fromBufferAttribute(h,e),o?Ba.addScaledVector(mh,u):Ba.addScaledVector(mh.sub(t),u))}t.add(Ba)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(Da.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Da,af)===null||Cs.origin.distanceToSquared(af)>(e.far-e.near)**2))&&(of.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(of),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,M=E;S<M;S+=3){let b=a.getX(S),L=a.getX(S+1),F=a.getX(S+2);s=ka(this,p,e,n,l,u,h,b,L,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),E=a.getX(m+1),S=a.getX(m+2);s=ka(this,o,e,n,l,u,h,y,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,M=E;S<M;S+=3){let b=S,L=S+1,F=S+2;s=ka(this,p,e,n,l,u,h,b,L,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,E=m+1,S=m+2;s=ka(this,o,e,n,l,u,h,y,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function J0(i,e,t,n,s,r,o,a){let c;if(e.side===rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Vi,a),c===null)return null;Oa.copy(a),Oa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Oa);return l<t.near||l>t.far?null:{distance:l,point:Oa.clone(),object:i}}function ka(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ua),i.getVertexPosition(c,Fa),i.getVertexPosition(l,Na);let u=J0(i,e,t,n,Ua,Fa,Na,cf);if(u){let h=new V;ds.getBarycoord(cf,Ua,Fa,Na,h),s&&(u.uv=ds.getInterpolatedAttribute(s,a,c,l,h,new me)),r&&(u.uv1=ds.getInterpolatedAttribute(r,a,c,l,h,new me)),o&&(u.normal=ds.getInterpolatedAttribute(o,a,c,l,h,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new V,materialIndex:0};ds.getNormal(Ua,Fa,Na,d.normal),u.face=d,u.barycoord=h}return u}var rt=class i extends Ye{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(h,2));function g(x,m,p,y,E,S,M,b,L,F,C){let w=S/L,_=M/F,v=S/2,T=M/2,R=b/2,P=L+1,I=F+1,A=0,U=0,B=new V;for(let k=0;k<I;k++){let z=k*_-T;for(let G=0;G<P;G++){let J=G*w-v;B[x]=J*y,B[m]=z*E,B[p]=R,l.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[p]=b>0?1:-1,u.push(B.x,B.y,B.z),h.push(G/L),h.push(1-k/F),A+=1}}for(let k=0;k<F;k++)for(let z=0;z<L;z++){let G=d+z+P*k,J=d+z+P*(k+1),W=d+(z+1)+P*(k+1),Y=d+(z+1)+P*k;c.push(G,J,Y),c.push(J,W,Y),U+=6}a.addGroup(f,U,C),f+=U,d+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ws(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=Ws(i[t]);for(let s in n)e[s]=n[s]}return e}function $0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var pl={clone:Ws,merge:mn},K0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K0,this.fragmentShader=j0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=$0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Io=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fs=new V,lf=new me,hf=new me,kt=class extends Io{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,lf,hf),t.subVectors(hf,lf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,gr=1,tc=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new kt(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new kt(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new kt(mr,gr,e,t);a.layers=this.layers,this.add(a);let c=new kt(mr,gr,e,t);c.layers=this.layers,this.add(c);let l=new kt(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Po=class extends En{constructor(e=[],t=Vs,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nc=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Po(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rt(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Zi});r.uniforms.tEquirect.value=t;let o=new Ce(s,r),a=t.minFilter;return t.minFilter===At&&(t.minFilter=mt),new tc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ct=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q0={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Q0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Xi=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var uf=new V,ff=new Qe,df=new Qe,em=new V,pf=new We,za=new V,gh=new pn,mf=new We,xh=new To,Lo=class extends Ce{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sh,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,za),this.boundingBox.expandByPoint(za)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,za),this.boundingSphere.expandByPoint(za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gh.copy(this.boundingSphere),gh.applyMatrix4(s),e.ray.intersectsSphere(gh)!==!1&&(mf.copy(s).invert(),xh.copy(e.ray).applyMatrix4(mf),!(this.boundingBox!==null&&xh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Qe,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Sh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===td?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ff.fromBufferAttribute(s.attributes.skinIndex,e),df.fromBufferAttribute(s.attributes.skinWeight,e),uf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=df.getComponent(r);if(o!==0){let a=ff.getComponent(r);pf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(em.copy(uf).applyMatrix4(pf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Tr=class extends qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},zt=class extends En{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Cn,u=Cn,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gf=new We,tm=new We,Do=class i{constructor(e=[],t=[]){this.uuid=ys(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:tm;gf.multiplyMatrices(a,t[r]),gf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new zt(t,e,e,Xn,si);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Tr),this.bones.push(o),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ar=class extends st{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new We,xf=new We,Ha=[],vf=new xi,nm=new We,fo=new Ce,po=new pn,qi=class extends Ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,nm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),vf.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(vf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),po.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(n),e.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),xf.multiplyMatrices(n,xr),fo.matrixWorld=xf,fo.raycast(e,Ha);for(let o=0,a=Ha.length;o<a;o++){let c=Ha[o];c.instanceId=r,c.object=this,t.push(c)}Ha.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zt(new Float32Array(s*this.count),s,this.count,Fc,si));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vh=new V,im=new V,sm=new Ke,ii=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vh.subVectors(n,t).cross(im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sm.getNormalMatrix(e),s=this.coplanarPoint(vh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Is=new pn,rm=new me(.5,.5),Va=new V,Rr=class{constructor(e=new ii,t=new ii,n=new ii,s=new ii,r=new ii,o=new ii){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],E=r[13],S=r[14],M=r[15];if(s[0].setComponents(l-o,f-u,p-g,M-y).normalize(),s[1].setComponents(l+o,f+u,p+g,M+y).normalize(),s[2].setComponents(l+a,f+h,p+x,M+E).normalize(),s[3].setComponents(l-a,f-h,p-x,M-E).normalize(),n)s[4].setComponents(c,d,m,S).normalize(),s[5].setComponents(l-c,f-d,p-m,M-S).normalize();else if(s[4].setComponents(l-c,f-d,p-m,M-S).normalize(),t===gi)s[5].setComponents(l+c,f+d,p+m,M+S).normalize();else if(t===Eo)s[5].setComponents(c,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){Is.center.set(0,0,0);let t=rm.distanceTo(e.center);return Is.radius=.7071067811865476+t,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Va.x=s.normal.x>0?e.max.x:e.min.x,Va.y=s.normal.y>0?e.max.y:e.min.y,Va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sn=class extends En{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Uo=class extends En{constructor(e,t,n=vs,s,r,o,a=Cn,c=Cn,l,u=_r,h=1){if(u!==_r&&u!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fo=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Fs=class i extends Ye{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new V,u=new me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(a,3)),this.setAttribute("uv",new Te(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},gt=class i extends Ye{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(f,2));function y(){let S=new V,M=new V,b=0,L=(t-e)/n;for(let F=0;F<=r;F++){let C=[],w=F/r,_=w*(t-e)+e;for(let v=0;v<=s;v++){let T=v/s,R=T*c+a,P=Math.sin(R),I=Math.cos(R);M.x=_*P,M.y=-w*n+m,M.z=_*I,h.push(M.x,M.y,M.z),S.set(P,L,I).normalize(),d.push(S.x,S.y,S.z),f.push(T,1-w),C.push(g++)}x.push(C)}for(let F=0;F<s;F++)for(let C=0;C<r;C++){let w=x[C][F],_=x[C+1][F],v=x[C+1][F+1],T=x[C][F+1];(e>0||C!==0)&&(u.push(w,_,T),b+=3),(t>0||C!==r-1)&&(u.push(_,v,T),b+=3)}l.addGroup(p,b,0),p+=b}function E(S){let M=g,b=new me,L=new V,F=0,C=S===!0?e:t,w=S===!0?1:-1;for(let v=1;v<=s;v++)h.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;let _=g;for(let v=0;v<=s;v++){let R=v/s*c+a,P=Math.cos(R),I=Math.sin(R);L.x=C*I,L.y=m*w,L.z=C*P,h.push(L.x,L.y,L.z),d.push(0,w,0),b.x=P*.5+.5,b.y=I*.5*w+.5,f.push(b.x,b.y),g++}for(let v=0;v<s;v++){let T=M+v,R=_+v;S===!0?u.push(R,R+1,T):u.push(R+1,R,T),F+=3}l.addGroup(p,F,S===!0?1:2),p+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new me:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,c=new We;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(nt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cr=class extends Vn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ir=class extends Cr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ga=new V,yh=new jh,_h=new jh,Mh=new jh,Pn=class extends Vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ga.subVectors(s[0],s[1]).add(s[0]),l=Ga);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ga.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ga),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),yh.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,x,m),_h.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,x,m),Mh.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),_h.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Mh.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(yh.calc(c),_h.calc(c),Mh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function om(i,e){let t=1-i;return t*t*e}function am(i,e){return 2*(1-i)*i*e}function cm(i,e){return i*i*e}function yo(i,e,t,n){return om(i,e)+am(i,t)+cm(i,n)}function lm(i,e){let t=1-i;return t*t*t*e}function hm(i,e){let t=1-i;return 3*t*t*i*e}function um(i,e){return 3*(1-i)*i*i*e}function fm(i,e){return i*i*i*e}function _o(i,e,t,n,s){return lm(i,e)+hm(i,t)+um(i,n)+fm(i,s)}var No=class extends Vn{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_o(e,s.x,r.x,o.x,a.x),_o(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends Vn{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_o(e,s.x,r.x,o.x,a.x),_o(e,s.y,r.y,o.y,a.y),_o(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends Vn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Vn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends Vn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(yo(e,s.x,r.x,o.x),yo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Vn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(yo(e,s.x,r.x,o.x),yo(e,s.y,r.y,o.y),yo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ns=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(yf(a,c.x,l.x,u.x,h.x),yf(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},rc=Object.freeze({__proto__:null,ArcCurve:Ir,CatmullRomCurve3:Pn,CubicBezierCurve:No,CubicBezierCurve3:ic,EllipseCurve:Cr,LineCurve:Bo,LineCurve3:sc,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:ko,SplineCurve:Ns}),oc=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new rc[s.type]().fromJSON(s))}return this}},vi=class extends oc{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bo(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Oo(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new No(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ns(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Cr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ft=class extends vi{constructor(e){super(e),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new vi().fromJSON(s))}return this}};function dm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=gd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=vm(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return zo(r,o,t,a,c,l,0),o}function gd(i,e,t,n,s){let r;if(s===Cm(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=_f(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=_f(o/n|0,i[o],i[o+1],r);return r&&Pr(r,r.next)&&(Vo(r),r=r.next),r}function Bs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Pr(t,t.next)||Pt(t.prev,t,t.next)===0)){if(Vo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function zo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Em(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?mm(i,n,s,r):pm(i)){e.push(c.i,i.i,l.i),Vo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=gm(Bs(i),e),zo(i,e,t,n,s,r,2)):o===2&&xm(i,e,t,n,s,r):zo(Bs(i),e,t,n,s,r,1);break}}}function pm(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&go(s,a,r,c,o,l,g.x,g.y)&&Pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Pt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(u,h,d),x=Math.max(a,c,l),m=Math.max(u,h,d),p=Ih(f,g,e,t,n),y=Ih(x,m,e,t,n),E=i.prevZ,S=i.nextZ;for(;E&&E.z>=p&&S&&S.z<=y;){if(E.x>=f&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&go(a,u,c,h,l,d,E.x,E.y)&&Pt(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&go(a,u,c,h,l,d,S.x,S.y)&&Pt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&go(a,u,c,h,l,d,E.x,E.y)&&Pt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=y;){if(S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&go(a,u,c,h,l,d,S.x,S.y)&&Pt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function gm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Pr(n,s)&&vd(n,t,t.next,s)&&Ho(n,s)&&Ho(s,n)&&(e.push(n.i,t.i,s.i),Vo(t),Vo(t.next),t=i=s),t=t.next}while(t!==i);return Bs(t)}function xm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Tm(o,a)){let c=yd(o,a);o=Bs(o,o.next),c=Bs(c,c.next),zo(o,e,t,n,s,r,0),zo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function vm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=gd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(wm(l))}s.sort(ym);for(let r=0;r<s.length;r++)t=_m(s[r],t);return t}function ym(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function _m(i,e){let t=Mm(i,e);if(!t)return e;let n=yd(t,i);return Bs(n,n.next),Bs(t,t.next)}function Mm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Pr(i,t))return t;do{if(Pr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&xd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Ho(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&bm(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function bm(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function Em(i,e,t,n){let s=i;do s.z===0&&(s.z=Ih(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sm(s)}function Sm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ih(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function wm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function xd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function go(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&xd(i,e,t,n,s,r,o,a)}function Tm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Am(i,e)&&(Ho(i,e)&&Ho(e,i)&&Rm(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||Pr(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Pr(i,e){return i.x===e.x&&i.y===e.y}function vd(i,e,t,n){let s=Xa(Pt(i,e,t)),r=Xa(Pt(i,e,n)),o=Xa(Pt(t,n,i)),a=Xa(Pt(t,n,e));return!!(s!==r&&o!==a||s===0&&Wa(i,t,e)||r===0&&Wa(i,n,e)||o===0&&Wa(t,i,n)||a===0&&Wa(t,e,n))}function Wa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Xa(i){return i>0?1:i<0?-1:0}function Am(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&vd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ho(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function Rm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function yd(i,e){let t=Ph(i.i,i.x,i.y),n=Ph(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _f(i,e,t,n){let s=Ph(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ph(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cm(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Lh=class{static triangulate(e,t,n=2){return dm(e,t,n)}},Ai=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Mf(e),bf(n,e);let o=e.length;t.forEach(Mf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,bf(n,t[c]);let a=Lh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Mf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function bf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var jt=class i extends Ye{constructor(e=new Ft([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Te(s,3)),this.setAttribute("uv",new Te(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Im,E,S=!1,M,b,L,F;p&&(E=p.getSpacedPoints(u),S=!0,d=!1,M=p.computeFrenetFrames(u,!1),b=new V,L=new V,F=new V),d||(m=0,f=0,g=0,x=0);let C=a.extractPoints(l),w=C.shape,_=C.holes;if(!Ai.isClockWise(w)){w=w.reverse();for(let fe=0,ae=_.length;fe<ae;fe++){let oe=_[fe];Ai.isClockWise(oe)&&(_[fe]=oe.reverse())}}function T(fe){let oe=10000000000000001e-36,ne=fe[0];for(let ge=1;ge<=fe.length;ge++){let ce=ge%fe.length,de=fe[ce],Fe=de.x-ne.x,Ve=de.y-ne.y,N=Fe*Fe+Ve*Ve,D=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(ne.x),Math.abs(ne.y)),q=oe*D*D;if(N<=q){fe.splice(ce,1),ge--;continue}ne=de}}T(w),_.forEach(T);let R=_.length,P=w;for(let fe=0;fe<R;fe++){let ae=_[fe];w=w.concat(ae)}function I(fe,ae,oe){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),fe.clone().addScaledVector(ae,oe)}let A=w.length;function U(fe,ae,oe){let ne,ge,ce,de=fe.x-ae.x,Fe=fe.y-ae.y,Ve=oe.x-fe.x,N=oe.y-fe.y,D=de*de+Fe*Fe,q=de*N-Fe*Ve;if(Math.abs(q)>Number.EPSILON){let Q=Math.sqrt(D),se=Math.sqrt(Ve*Ve+N*N),ee=ae.x-Fe/Q,Ee=ae.y+de/Q,le=oe.x-N/se,we=oe.y+Ve/se,Ae=((le-ee)*N-(we-Ee)*Ve)/(de*N-Fe*Ve);ne=ee+de*Ae-fe.x,ge=Ee+Fe*Ae-fe.y;let ue=ne*ne+ge*ge;if(ue<=2)return new me(ne,ge);ce=Math.sqrt(ue/2)}else{let Q=!1;de>Number.EPSILON?Ve>Number.EPSILON&&(Q=!0):de<-Number.EPSILON?Ve<-Number.EPSILON&&(Q=!0):Math.sign(Fe)===Math.sign(N)&&(Q=!0),Q?(ne=-Fe,ge=de,ce=Math.sqrt(D)):(ne=de,ge=Fe,ce=Math.sqrt(D/2))}return new me(ne/ce,ge/ce)}let B=[];for(let fe=0,ae=P.length,oe=ae-1,ne=fe+1;fe<ae;fe++,oe++,ne++)oe===ae&&(oe=0),ne===ae&&(ne=0),B[fe]=U(P[fe],P[oe],P[ne]);let k=[],z,G=B.concat();for(let fe=0,ae=R;fe<ae;fe++){let oe=_[fe];z=[];for(let ne=0,ge=oe.length,ce=ge-1,de=ne+1;ne<ge;ne++,ce++,de++)ce===ge&&(ce=0),de===ge&&(de=0),z[ne]=U(oe[ne],oe[ce],oe[de]);k.push(z),G=G.concat(z)}let J;if(m===0)J=Ai.triangulateShape(P,_);else{let fe=[],ae=[];for(let oe=0;oe<m;oe++){let ne=oe/m,ge=f*Math.cos(ne*Math.PI/2),ce=g*Math.sin(ne*Math.PI/2)+x;for(let de=0,Fe=P.length;de<Fe;de++){let Ve=I(P[de],B[de],ce);he(Ve.x,Ve.y,-ge),ne===0&&fe.push(Ve)}for(let de=0,Fe=R;de<Fe;de++){let Ve=_[de];z=k[de];let N=[];for(let D=0,q=Ve.length;D<q;D++){let Q=I(Ve[D],z[D],ce);he(Q.x,Q.y,-ge),ne===0&&N.push(Q)}ne===0&&ae.push(N)}}J=Ai.triangulateShape(fe,ae)}let W=J.length,Y=g+x;for(let fe=0;fe<A;fe++){let ae=d?I(w[fe],G[fe],Y):w[fe];S?(L.copy(M.normals[0]).multiplyScalar(ae.x),b.copy(M.binormals[0]).multiplyScalar(ae.y),F.copy(E[0]).add(L).add(b),he(F.x,F.y,F.z)):he(ae.x,ae.y,0)}for(let fe=1;fe<=u;fe++)for(let ae=0;ae<A;ae++){let oe=d?I(w[ae],G[ae],Y):w[ae];S?(L.copy(M.normals[fe]).multiplyScalar(oe.x),b.copy(M.binormals[fe]).multiplyScalar(oe.y),F.copy(E[fe]).add(L).add(b),he(F.x,F.y,F.z)):he(oe.x,oe.y,h/u*fe)}for(let fe=m-1;fe>=0;fe--){let ae=fe/m,oe=f*Math.cos(ae*Math.PI/2),ne=g*Math.sin(ae*Math.PI/2)+x;for(let ge=0,ce=P.length;ge<ce;ge++){let de=I(P[ge],B[ge],ne);he(de.x,de.y,h+oe)}for(let ge=0,ce=_.length;ge<ce;ge++){let de=_[ge];z=k[ge];for(let Fe=0,Ve=de.length;Fe<Ve;Fe++){let N=I(de[Fe],z[Fe],ne);S?he(N.x,N.y+E[u-1].y,E[u-1].x+oe):he(N.x,N.y,h+oe)}}}X(),$();function X(){let fe=s.length/3;if(d){let ae=0,oe=A*ae;for(let ne=0;ne<W;ne++){let ge=J[ne];xe(ge[2]+oe,ge[1]+oe,ge[0]+oe)}ae=u+m*2,oe=A*ae;for(let ne=0;ne<W;ne++){let ge=J[ne];xe(ge[0]+oe,ge[1]+oe,ge[2]+oe)}}else{for(let ae=0;ae<W;ae++){let oe=J[ae];xe(oe[2],oe[1],oe[0])}for(let ae=0;ae<W;ae++){let oe=J[ae];xe(oe[0]+A*u,oe[1]+A*u,oe[2]+A*u)}}n.addGroup(fe,s.length/3-fe,0)}function $(){let fe=s.length/3,ae=0;te(P,ae),ae+=P.length;for(let oe=0,ne=_.length;oe<ne;oe++){let ge=_[oe];te(ge,ae),ae+=ge.length}n.addGroup(fe,s.length/3-fe,1)}function te(fe,ae){let oe=fe.length;for(;--oe>=0;){let ne=oe,ge=oe-1;ge<0&&(ge=fe.length-1);for(let ce=0,de=u+m*2;ce<de;ce++){let Fe=A*ce,Ve=A*(ce+1),N=ae+ne+Fe,D=ae+ge+Fe,q=ae+ge+Ve,Q=ae+ne+Ve;ve(N,D,q,Q)}}}function he(fe,ae,oe){c.push(fe),c.push(ae),c.push(oe)}function xe(fe,ae,oe){Pe(fe),Pe(ae),Pe(oe);let ne=s.length/3,ge=y.generateTopUV(n,s,ne-3,ne-2,ne-1);H(ge[0]),H(ge[1]),H(ge[2])}function ve(fe,ae,oe,ne){Pe(fe),Pe(ae),Pe(ne),Pe(ae),Pe(oe),Pe(ne);let ge=s.length/3,ce=y.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);H(ce[0]),H(ce[1]),H(ce[3]),H(ce[1]),H(ce[2]),H(ce[3])}function Pe(fe){s.push(c[fe*3+0]),s.push(c[fe*3+1]),s.push(c[fe*3+2])}function H(fe){r.push(fe.x),r.push(fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Pm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new rc[s.type]().fromJSON(s)),new i(n,e.options)}},Im={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new me(r,o),new me(a,c),new me(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new me(o,1-c),new me(l,1-h),new me(d,1-g),new me(x,1-p)]:[new me(a,1-c),new me(u,1-h),new me(f,1-g),new me(m,1-p)]}};function Pm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Yi=class i extends Ye{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new V,d=new me,f=new V,g=new V,x=new V,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=t;y++){let E=n+y*u*s,S=Math.sin(E),M=Math.cos(E);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*S,h.y=e[b].y,h.z=e[b].x*M,o.push(h.x,h.y,h.z),d.x=y/t,d.y=b/(e.length-1),a.push(d.x,d.y);let L=c[3*b+0]*S,F=c[3*b+1],C=c[3*b+0]*M;l.push(L,F,C)}}for(let y=0;y<t;y++)for(let E=0;E<e.length-1;E++){let S=E+y*e.length,M=S,b=S+e.length,L=S+e.length+1,F=S+1;r.push(M,b,F),r.push(L,F,b)}this.setIndex(r),this.setAttribute("position",new Te(o,3)),this.setAttribute("uv",new Te(a,2)),this.setAttribute("normal",new Te(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var St=class i extends Ye{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let y=p*d-o;for(let E=0;E<l;E++){let S=E*h-r;g.push(S,-y,0),x.push(0,0,1),m.push(E/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let E=y+l*p,S=y+l*(p+1),M=y+1+l*(p+1),b=y+1+l*p;f.push(E,S,b),f.push(S,M,b)}this.setIndex(f),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(x,3)),this.setAttribute("uv",new Te(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Go=class i extends Ye{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,d=(t-e)/s,f=new V,g=new me;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let y=p+m,E=y,S=y+n+1,M=y+n+2,b=y+1;a.push(E,S,b),a.push(S,M,b)}}this.setIndex(a),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Wo=class i extends Ye{constructor(e=new Ft([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(r,3)),this.setAttribute("uv",new Te(o,2));function l(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,g=d.holes;Ai.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];Ai.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=Ai.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){let y=x[m],E=y[0]+h,S=y[1]+h,M=y[2]+h;n.push(E,S,M),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Lm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Lm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Qt=class i extends Ye{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new V,d=new V,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],E=p/n,S=0;p===0&&o===0?S=.5/t:p===n&&c===Math.PI&&(S=-.5/t);for(let M=0;M<=t;M++){let b=M/t;h.x=-e*Math.cos(s+b*r)*Math.sin(o+E*a),h.y=e*Math.cos(o+E*a),h.z=e*Math.sin(s+b*r)*Math.sin(o+E*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(b+S,1-E),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let E=u[p][y+1],S=u[p][y],M=u[p+1][y],b=u[p+1][y+1];(p!==0||o>0)&&f.push(E,S,b),(p!==n-1||c<Math.PI)&&f.push(S,M,b)}this.setIndex(f),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(x,3)),this.setAttribute("uv",new Te(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var en=class i extends Ye{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new V,h=new V,d=new V;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Gn=class i extends Ye{constructor(e=new ko(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,c=new V,l=new me,u=new V,h=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(f,2));function x(){for(let E=0;E<t;E++)m(E);m(r===!1?t:0),y(),p()}function m(E){u=e.getPointAt(E/t,u);let S=o.normals[E],M=o.binormals[E];for(let b=0;b<=s;b++){let L=b/s*Math.PI*2,F=Math.sin(L),C=-Math.cos(L);c.x=C*S.x+F*M.x,c.y=C*S.y+F*M.y,c.z=C*S.z+F*M.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let E=1;E<=t;E++)for(let S=1;S<=s;S++){let M=(s+1)*(E-1)+(S-1),b=(s+1)*E+(S-1),L=(s+1)*E+S,F=(s+1)*(E-1)+S;g.push(M,b,F),g.push(b,L,F)}}function y(){for(let E=0;E<=t;E++)for(let S=0;S<=s;S++)l.x=E/t,l.y=S/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new rc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var je=class extends Wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Xo=class extends Wi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ac=class extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cc=class extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Dm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lc=class extends Os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Th:r=e,a=2*t-n;break;case Ah:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Th:o=e,c=2*n-t;break;case Ah:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,E=(-1-f)*m+(1.5+f)*x+.5*g,S=f*m-f*x;for(let M=0;M!==a;++M)r[M]=p*o[u+M]+y*o[l+M]+E*o[c+M]+S*o[h+M];return r}},hc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},uc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qa(t,this.TimeBufferType),this.values=qa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qa(e.times,Array),values:qa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Mo:t=this.InterpolantFactoryMethodDiscrete;break;case Ka:t=this.InterpolantFactoryMethodLinear;break;case Ya:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return Ya}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Dm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ya,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Ka;var gs=class extends Wn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Mo;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};fc.prototype.ValueTypeName="color";var dc=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};dc.prototype.ValueTypeName="number";var pc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Vt.slerpFlat(r,0,o,l-a,o,l,c);return r}},qo=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Wn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Mo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};mc.prototype.ValueTypeName="vector";var gc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},_d=new gc,xc=class{constructor(e){this.manager=e!==void 0?e:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ks=class extends Lr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},bh=new We,Ef=new V,Sf=new V,vc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ef),Sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sf),t.updateMatrixWorld(),bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var wf=new We,mo=new V,Eh=new V,Dh=class extends vc{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),mo.setFromMatrixPosition(e.matrixWorld),n.position.copy(mo),Eh.copy(n.position),Eh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Eh),n.updateMatrixWorld(),s.makeTranslation(-mo.x,-mo.y,-mo.z),wf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wf,n.coordinateSystem,n.reversedDepth)}},Ri=class extends Lr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zs=class extends Io{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uh=class extends vc{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new Uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var yc=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Qh="\\[\\]\\.:\\/",Um=new RegExp("["+Qh+"]","g"),eu="[^"+Qh+"]",Fm="[^"+Qh.replace("\\.","")+"]",Nm=/((?:WC+[\/:])*)/.source.replace("WC",eu),Bm=/(WCOD+)?/.source.replace("WCOD",Fm),Om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),zm=new RegExp("^"+Nm+Bm+Om+km+"$"),Hm=["material","materials","bones","map"],Fh=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Um,"")}static parseTrackName(e){let t=zm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Fh;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $_=new Float32Array(1);function tu(i,e,t,n){let s=Vm(n);switch(t){case Wh:return i*e;case Fc:return i*e/s.components*s.byteLength;case Nc:return i*e/s.components*s.byteLength;case qh:return i*e*2/s.components*s.byteLength;case Bc:return i*e*2/s.components*s.byteLength;case Xh:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case Oc:return i*e*4/s.components*s.byteLength;case Ko:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qo:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zc:case Vc:return Math.max(i,16)*Math.max(e,8)/4;case kc:case Hc:return Math.max(i,8)*Math.max(e,8)/2;case Gc:case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ol:case al:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ll:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ul:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vm(i){switch(i){case yi:case zh:return{byteLength:1,components:1};case Dr:case Hh:case Ii:return{byteLength:2,components:1};case Dc:case Uc:return{byteLength:2,components:4};case vs:case Lc:case si:return{byteLength:4,components:1};case Vh:case Gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Wd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Jm(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var $m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Km=`#ifdef USE_ALPHAHASH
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
#endif`,jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n1=`#ifdef USE_AOMAP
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
#endif`,i1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s1=`#ifdef USE_BATCHING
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
#endif`,r1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l1=`#ifdef USE_IRIDESCENCE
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
#endif`,h1=`#ifdef USE_BUMPMAP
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
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y1=`#define PI 3.141592653589793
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
} // validated`,_1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,M1=`vec3 transformedNormal = objectNormal;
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
#endif`,b1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T1="gl_FragColor = linearToOutputTexel( gl_FragColor );",A1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B1=`#ifdef USE_GRADIENTMAP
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
}`,O1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H1=`uniform bool receiveShadow;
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
#endif`,V1=`#ifdef USE_ENVMAP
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
#endif`,G1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y1=`PhysicalMaterial material;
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
#endif`,Z1=`struct PhysicalMaterial {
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
}`,J1=`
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
#endif`,$1=`#if defined( RE_IndirectDiffuse )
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
#endif`,K1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rg=`#if defined( USE_POINTS_UV )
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
#endif`,og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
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
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vg=`#ifdef USE_NORMALMAP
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
#endif`,yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ug=`float getShadowMask() {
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
}`,Fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$g=`uniform sampler2D t2D;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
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
}`,nx=`#if DEPTH_PACKING == 3200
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
}`,ix=`#define DISTANCE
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
}`,sx=`#define DISTANCE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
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
}`,cx=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#define LAMBERT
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
}`,fx=`#define LAMBERT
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
}`,dx=`#define MATCAP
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
}`,px=`#define MATCAP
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
}`,mx=`#define NORMAL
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
}`,gx=`#define NORMAL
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
}`,xx=`#define PHONG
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
}`,vx=`#define PHONG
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
}`,yx=`#define STANDARD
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
}`,_x=`#define STANDARD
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
}`,Mx=`#define TOON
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
}`,bx=`#define TOON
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
}`,Ex=`uniform float size;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,Tx=`uniform vec3 color;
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
}`,Ax=`uniform float rotation;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:$m,alphahash_pars_fragment:Km,alphamap_fragment:jm,alphamap_pars_fragment:Qm,alphatest_fragment:e1,alphatest_pars_fragment:t1,aomap_fragment:n1,aomap_pars_fragment:i1,batching_pars_vertex:s1,batching_vertex:r1,begin_vertex:o1,beginnormal_vertex:a1,bsdfs:c1,iridescence_fragment:l1,bumpmap_pars_fragment:h1,clipping_planes_fragment:u1,clipping_planes_pars_fragment:f1,clipping_planes_pars_vertex:d1,clipping_planes_vertex:p1,color_fragment:m1,color_pars_fragment:g1,color_pars_vertex:x1,color_vertex:v1,common:y1,cube_uv_reflection_fragment:_1,defaultnormal_vertex:M1,displacementmap_pars_vertex:b1,displacementmap_vertex:E1,emissivemap_fragment:S1,emissivemap_pars_fragment:w1,colorspace_fragment:T1,colorspace_pars_fragment:A1,envmap_fragment:R1,envmap_common_pars_fragment:C1,envmap_pars_fragment:I1,envmap_pars_vertex:P1,envmap_physical_pars_fragment:V1,envmap_vertex:L1,fog_vertex:D1,fog_pars_vertex:U1,fog_fragment:F1,fog_pars_fragment:N1,gradientmap_pars_fragment:B1,lightmap_pars_fragment:O1,lights_lambert_fragment:k1,lights_lambert_pars_fragment:z1,lights_pars_begin:H1,lights_toon_fragment:G1,lights_toon_pars_fragment:W1,lights_phong_fragment:X1,lights_phong_pars_fragment:q1,lights_physical_fragment:Y1,lights_physical_pars_fragment:Z1,lights_fragment_begin:J1,lights_fragment_maps:$1,lights_fragment_end:K1,logdepthbuf_fragment:j1,logdepthbuf_pars_fragment:Q1,logdepthbuf_pars_vertex:eg,logdepthbuf_vertex:tg,map_fragment:ng,map_pars_fragment:ig,map_particle_fragment:sg,map_particle_pars_fragment:rg,metalnessmap_fragment:og,metalnessmap_pars_fragment:ag,morphinstance_vertex:cg,morphcolor_vertex:lg,morphnormal_vertex:hg,morphtarget_pars_vertex:ug,morphtarget_vertex:fg,normal_fragment_begin:dg,normal_fragment_maps:pg,normal_pars_fragment:mg,normal_pars_vertex:gg,normal_vertex:xg,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:yg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:bg,opaque_fragment:Eg,packing:Sg,premultiplied_alpha_fragment:wg,project_vertex:Tg,dithering_fragment:Ag,dithering_pars_fragment:Rg,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Ig,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Lg,shadowmap_vertex:Dg,shadowmask_pars_fragment:Ug,skinbase_vertex:Fg,skinning_pars_vertex:Ng,skinning_vertex:Bg,skinnormal_vertex:Og,specularmap_fragment:kg,specularmap_pars_fragment:zg,tonemapping_fragment:Hg,tonemapping_pars_fragment:Vg,transmission_fragment:Gg,transmission_pars_fragment:Wg,uv_pars_fragment:Xg,uv_pars_vertex:qg,uv_vertex:Yg,worldpos_vertex:Zg,background_vert:Jg,background_frag:$g,backgroundCube_vert:Kg,backgroundCube_frag:jg,cube_vert:Qg,cube_frag:ex,depth_vert:tx,depth_frag:nx,distanceRGBA_vert:ix,distanceRGBA_frag:sx,equirect_vert:rx,equirect_frag:ox,linedashed_vert:ax,linedashed_frag:cx,meshbasic_vert:lx,meshbasic_frag:hx,meshlambert_vert:ux,meshlambert_frag:fx,meshmatcap_vert:dx,meshmatcap_frag:px,meshnormal_vert:mx,meshnormal_frag:gx,meshphong_vert:xx,meshphong_frag:vx,meshphysical_vert:yx,meshphysical_frag:_x,meshtoon_vert:Mx,meshtoon_frag:bx,points_vert:Ex,points_frag:Sx,shadow_vert:wx,shadow_frag:Tx,sprite_vert:Ax,sprite_frag:Rx},Ie={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Pi={basic:{uniforms:mn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:mn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:mn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:mn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:mn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:mn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:mn([Ie.points,Ie.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:mn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:mn([Ie.common,Ie.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:mn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:mn([Ie.sprite,Ie.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:mn([Ie.common,Ie.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:mn([Ie.lights,Ie.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Pi.physical={uniforms:mn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var ml={r:0,b:0,g:0},Xs=new nn,Cx=new We;function Ix(i,e,t,n,s,r,o){let a=new Be(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function x(E){let S=!1,M=g(E);M===null?p(a,c):M&&M.isColor&&(p(M,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,S){let M=g(S);M&&(M.isCubeTexture||M.mapping===Jo)?(u===void 0&&(u=new Ce(new rt(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Ws(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,L,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Xs.copy(S.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(Xs)),u.material.toneMapped=at.getTransfer(M.colorSpace)!==ft,(h!==M||d!==M.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=M,d=M.version,f=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ce(new St(2,2),new Mt({name:"BackgroundMaterial",uniforms:Ws(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=at.getTransfer(M.colorSpace)!==ft,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,S){E.getRGB(ml,Kh(i)),n.buffers.color.setClear(ml.r,ml.g,ml.b,S,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:x,addToRenderList:m,dispose:y}}function Px(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(w,_,v,T,R){let P=!1,I=h(T,v,_);r!==I&&(r=I,l(r.object)),P=f(w,T,v,R),P&&g(w,T,v,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,S(w,_,v,T),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,_,v){let T=v.wireframe===!0,R=n[w.id];R===void 0&&(R={},n[w.id]=R);let P=R[_.id];P===void 0&&(P={},R[_.id]=P);let I=P[T];return I===void 0&&(I=d(c()),P[T]=I),I}function d(w){let _=[],v=[],T=[];for(let R=0;R<t;R++)_[R]=0,v[R]=0,T[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:v,attributeDivisors:T,object:w,attributes:{},index:null}}function f(w,_,v,T){let R=r.attributes,P=_.attributes,I=0,A=v.getAttributes();for(let U in A)if(A[U].location>=0){let k=R[U],z=P[U];if(z===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(z=w.instanceColor)),k===void 0||k.attribute!==z||z&&k.data!==z.data)return!0;I++}return r.attributesNum!==I||r.index!==T}function g(w,_,v,T){let R={},P=_.attributes,I=0,A=v.getAttributes();for(let U in A)if(A[U].location>=0){let k=P[U];k===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(k=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(k=w.instanceColor));let z={};z.attribute=k,k&&k.data&&(z.data=k.data),R[U]=z,I++}r.attributes=R,r.attributesNum=I,r.index=T}function x(){let w=r.newAttributes;for(let _=0,v=w.length;_<v;_++)w[_]=0}function m(w){p(w,0)}function p(w,_){let v=r.newAttributes,T=r.enabledAttributes,R=r.attributeDivisors;v[w]=1,T[w]===0&&(i.enableVertexAttribArray(w),T[w]=1),R[w]!==_&&(i.vertexAttribDivisor(w,_),R[w]=_)}function y(){let w=r.newAttributes,_=r.enabledAttributes;for(let v=0,T=_.length;v<T;v++)_[v]!==w[v]&&(i.disableVertexAttribArray(v),_[v]=0)}function E(w,_,v,T,R,P,I){I===!0?i.vertexAttribIPointer(w,_,v,R,P):i.vertexAttribPointer(w,_,v,T,R,P)}function S(w,_,v,T){x();let R=T.attributes,P=v.getAttributes(),I=_.defaultAttributeValues;for(let A in P){let U=P[A];if(U.location>=0){let B=R[A];if(B===void 0&&(A==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),A==="instanceColor"&&w.instanceColor&&(B=w.instanceColor)),B!==void 0){let k=B.normalized,z=B.itemSize,G=e.get(B);if(G===void 0)continue;let J=G.buffer,W=G.type,Y=G.bytesPerElement,X=W===i.INT||W===i.UNSIGNED_INT||B.gpuType===Lc;if(B.isInterleavedBufferAttribute){let $=B.data,te=$.stride,he=B.offset;if($.isInstancedInterleavedBuffer){for(let xe=0;xe<U.locationSize;xe++)p(U.location+xe,$.meshPerAttribute);w.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let xe=0;xe<U.locationSize;xe++)m(U.location+xe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let xe=0;xe<U.locationSize;xe++)E(U.location+xe,z/U.locationSize,W,k,te*Y,(he+z/U.locationSize*xe)*Y,X)}else{if(B.isInstancedBufferAttribute){for(let $=0;$<U.locationSize;$++)p(U.location+$,B.meshPerAttribute);w.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let $=0;$<U.locationSize;$++)m(U.location+$);i.bindBuffer(i.ARRAY_BUFFER,J);for(let $=0;$<U.locationSize;$++)E(U.location+$,z/U.locationSize,W,k,z*Y,z/U.locationSize*$*Y,X)}}else if(I!==void 0){let k=I[A];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(U.location,k);break;case 3:i.vertexAttrib3fv(U.location,k);break;case 4:i.vertexAttrib4fv(U.location,k);break;default:i.vertexAttrib1fv(U.location,k)}}}}y()}function M(){F();for(let w in n){let _=n[w];for(let v in _){let T=_[v];for(let R in T)u(T[R].object),delete T[R];delete _[v]}delete n[w]}}function b(w){if(n[w.id]===void 0)return;let _=n[w.id];for(let v in _){let T=_[v];for(let R in T)u(T[R].object),delete T[R];delete _[v]}delete n[w.id]}function L(w){for(let _ in n){let v=n[_];if(v[w.id]===void 0)continue;let T=v[w.id];for(let R in T)u(T[R].object),delete T[R];delete v[w.id]}}function F(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Lx(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Dx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==Xn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let F=L===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==yi&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==si&&!F)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:M,maxSamples:b}}function Ux(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ii,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let y=r?0:n,E=y*4,S=p.clippingState||null;c.value=S,S=u(g,d,E,f);for(let M=0;M!==E;++M)S[M]=t[M];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,S=f;E!==x;++E,S+=4)o.copy(h[E]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Fx(i){let e=new WeakMap;function t(o,a){return a===Cc?o.mapping=Vs:a===Ic&&(o.mapping=Gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Cc||a===Ic)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new nc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Br=4,Md=[.125,.215,.35,.446,.526,.582],Zs=20,nu=new zs,bd=new Be,iu=null,su=0,ru=0,ou=!1,Ys=(1+Math.sqrt(5))/2,Nr=1/Ys,Ed=[new V(-Ys,Nr,0),new V(Ys,Nr,0),new V(-Nr,0,Ys),new V(Nr,0,Ys),new V(0,Ys,-Nr),new V(0,Ys,Nr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Nx=new V,kr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Nx}=r;iu=this._renderer.getRenderTarget(),su=this._renderer.getActiveCubeFace(),ru=this._renderer.getActiveMipmapLevel(),ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(iu,su,ru),this._renderer.xr.enabled=ou,e.scissorTest=!1,gl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),iu=this._renderer.getRenderTarget(),su=this._renderer.getActiveCubeFace(),ru=this._renderer.getActiveMipmapLevel(),ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mt,minFilter:mt,generateMipmaps:!1,type:Ii,format:Xn,colorSpace:Us,depthBuffer:!1},s=Sd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bx(r)),this._blurMaterial=Ox(r,e,t)}return s}_compileMaterial(e){let t=new Ce(this._lodPlanes[0],e);this._renderer.compile(t,nu)}_sceneToCubeUV(e,t,n,s,r){let c=new kt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(bd),h.toneMapping=Ji,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new ut({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new Ce(new rt,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(bd),p=!0);for(let E=0;E<6;E++){let S=E%3;S===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[E],r.y,r.z)):S===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[E]));let M=this._cubeSize;gl(s,S*M,E>2?M:0,M,M),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Vs||e.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;gl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,nu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ed[(s-r-1)%Ed.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ce(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Zs-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Zs;m>Zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zs}`);let p=[],y=0;for(let L=0;L<Zs;++L){let F=L/x,C=Math.exp(-F*F/2);p.push(C),L===0?y+=C:L<m&&(y+=2*C)}for(let L=0;L<p.length;L++)p[L]=p[L]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-n;let S=this._sizeLods[s],M=3*S*(s>E-Br?s-E+Br:0),b=4*(this._cubeSize-S);gl(t,M,b,3*S,2*S),c.setRenderTarget(t),c.render(h,nu)}};function Bx(i){let e=[],t=[],n=[],s=i,r=i-Br+1+Md.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Br?c=Md[o-i+Br-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),E=new Float32Array(m*g*f),S=new Float32Array(p*g*f);for(let b=0;b<f;b++){let L=b%3*2/3-1,F=b>2?0:-1,C=[L,F,0,L+2/3,F,0,L+2/3,F+1,0,L,F,0,L+2/3,F+1,0,L,F+1,0];y.set(C,x*g*b),E.set(d,m*g*b);let w=[b,b,b,b,b,b];S.set(w,p*g*b)}let M=new Ye;M.setAttribute("position",new st(y,x)),M.setAttribute("uv",new st(E,m)),M.setAttribute("faceIndex",new st(S,p)),e.push(M),s>Br&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sd(i,e,t){let n=new In(i,e,t);return n.texture.mapping=Jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ox(i,e,t){let n=new Float32Array(Zs),s=new V(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gu(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function wd(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gu(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Td(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function gu(){return`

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
	`}function kx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Cc||c===Ic,u=c===Vs||c===Gs;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new kr(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new kr(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function zx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Hx(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let E=0,S=y.length;E<S;E+=3){let M=y[E+0],b=y[E+1],L=y[E+2];d.push(M,b,b,L,L,M)}}else if(g!==void 0){let y=g.array;x=g.version;for(let E=0,S=y.length/3-1;E<S;E+=3){let M=E+0,b=E+1,L=E+2;d.push(M,b,b,L,L,M)}}else return;let m=new($h(d)?Co:Ro)(d,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Vx(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Gx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Wx(i,e,t){let n=new WeakMap,s=new Qe;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let C=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let S=a.attributes.position.count*E,M=1;S>e.maxTextureSize&&(M=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*M*4*h),L=new wo(b,S,M,h);L.type=si,L.needsUpdate=!0;let F=E*4;for(let w=0;w<h;w++){let _=m[w],v=p[w],T=y[w],R=S*M*4*w;for(let P=0;P<_.count;P++){let I=P*F;f===!0&&(s.fromBufferAttribute(_,P),b[R+I+0]=s.x,b[R+I+1]=s.y,b[R+I+2]=s.z,b[R+I+3]=0),g===!0&&(s.fromBufferAttribute(v,P),b[R+I+4]=s.x,b[R+I+5]=s.y,b[R+I+6]=s.z,b[R+I+7]=0),x===!0&&(s.fromBufferAttribute(T,P),b[R+I+8]=s.x,b[R+I+9]=s.y,b[R+I+10]=s.z,b[R+I+11]=T.itemSize===4?s.w:1)}}d={count:h,texture:L,size:new me(S,M)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Xx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Xd=new En,Ad=new Uo(1,1),qd=new wo,Yd=new ec,Zd=new Po,Rd=[],Cd=[],Id=new Float32Array(16),Pd=new Float32Array(9),Ld=new Float32Array(4);function zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rd[s];if(r===void 0&&(r=new Float32Array(s),Rd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yl(i,e){let t=Cd[e];t===void 0&&(t=new Int32Array(e),Cd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function $x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Ld.set(n),i.uniformMatrix2fv(this.addr,!1,Ld),Zt(t,n)}}function Kx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Pd.set(n),i.uniformMatrix3fv(this.addr,!1,Pd),Zt(t,n)}}function jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Id.set(n),i.uniformMatrix4fv(this.addr,!1,Id),Zt(t,n)}}function Qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function iv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function av(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ad.compareFunction=Yh,r=Ad):r=Xd,t.setTexture2D(e||r,s)}function cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yd,s)}function lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Zd,s)}function hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qd,s)}function uv(i){switch(i){case 5126:return qx;case 35664:return Yx;case 35665:return Zx;case 35666:return Jx;case 35674:return $x;case 35675:return Kx;case 35676:return jx;case 5124:case 35670:return Qx;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return hv}}function fv(i,e){i.uniform1fv(this.addr,e)}function dv(i,e){let t=zr(e,this.size,2);i.uniform2fv(this.addr,t)}function pv(i,e){let t=zr(e,this.size,3);i.uniform3fv(this.addr,t)}function mv(i,e){let t=zr(e,this.size,4);i.uniform4fv(this.addr,t)}function gv(i,e){let t=zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xv(i,e){let t=zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vv(i,e){let t=zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yv(i,e){i.uniform1iv(this.addr,e)}function _v(i,e){i.uniform2iv(this.addr,e)}function Mv(i,e){i.uniform3iv(this.addr,e)}function bv(i,e){i.uniform4iv(this.addr,e)}function Ev(i,e){i.uniform1uiv(this.addr,e)}function Sv(i,e){i.uniform2uiv(this.addr,e)}function wv(i,e){i.uniform3uiv(this.addr,e)}function Tv(i,e){i.uniform4uiv(this.addr,e)}function Av(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Xd,r[o])}function Rv(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Yd,r[o])}function Cv(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Zd,r[o])}function Iv(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||qd,r[o])}function Pv(i){switch(i){case 5126:return fv;case 35664:return dv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return xv;case 35676:return vv;case 5124:case 35670:return yv;case 35667:case 35671:return _v;case 35668:case 35672:return Mv;case 35669:case 35673:return bv;case 5125:return Ev;case 36294:return Sv;case 36295:return wv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Iv}}var cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=uv(t.type)}},lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pv(t.type)}},hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},au=/(\w+)(\])?(\[|\.)?/g;function Dd(i,e){i.seq.push(e),i.map[e.id]=e}function Lv(i,e,t){let n=i.name,s=n.length;for(au.lastIndex=0;;){let r=au.exec(n),o=au.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Dd(t,l===void 0?new cu(a,i,e):new lu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new hu(a),Dd(t,h)),t=h}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Lv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ud(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Dv=37297,Uv=0;function Fv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Fd=new Ke;function Nv(i){at._getMatrix(Fd,at.workingColorSpace,i);let e=`mat3( ${Fd.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case bo:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Nd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Fv(i.getShaderSource(e),a)}else return r}function Bv(i,e){let t=Nv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ov(i,e){let t;switch(e){case Jf:t="Linear";break;case $f:t="Reinhard";break;case Kf:t="Cineon";break;case jf:t="ACESFilmic";break;case Rc:t="AgX";break;case ed:t="Neutral";break;case Qf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xl=new V;function kv(){at.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),e=xl.y.toFixed(4),t=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function Hv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function na(i){return i!==""}function Bd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function uu(i){return i.replace(Gv,Xv)}var Wv=new Map;function Xv(i,e){let t=et[e];if(t===void 0){let n=Wv.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return uu(t)}var qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(i){return i.replace(qv,Yv)}function Yv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Zv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function Jv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vs:case Gs:e="ENVMAP_TYPE_CUBE";break;case Jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $v(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Gs:e="ENVMAP_MODE_REFRACTION";break}return e}function Kv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ac:e="ENVMAP_BLENDING_MULTIPLY";break;case Yf:e="ENVMAP_BLENDING_MIX";break;case Zf:e="ENVMAP_BLENDING_ADD";break}return e}function jv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Qv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Zv(t),l=Jv(t),u=$v(t),h=Kv(t),d=jv(t),f=zv(t),g=Hv(r),x=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(na).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(na).join(`
`),p.length>0&&(p+=`
`)):(m=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),p=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?et.tonemapping_pars_fragment:"",t.toneMapping!==Ji?Ov("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Bv("linearToOutputTexel",t.outputColorSpace),kv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),o=uu(o),o=Bd(o,t),o=Od(o,t),a=uu(a),a=Bd(a,t),a=Od(a,t),o=kd(o),a=kd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=y+m+o,S=y+p+a,M=Ud(s,s.VERTEX_SHADER,E),b=Ud(s,s.FRAGMENT_SHADER,S);s.attachShader(x,M),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(_){if(i.debug.checkShaderErrors){let v=s.getProgramInfoLog(x)||"",T=s.getShaderInfoLog(M)||"",R=s.getShaderInfoLog(b)||"",P=v.trim(),I=T.trim(),A=R.trim(),U=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,b);else{let k=Nd(s,M,"vertex"),z=Nd(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+P+`
`+k+`
`+z)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(I===""||A==="")&&(B=!1);B&&(_.diagnostics={runnable:U,programLog:P,vertexShader:{log:I,prefix:m},fragmentShader:{log:A,prefix:p}})}s.deleteShader(M),s.deleteShader(b),F=new Or(s,x),C=Vv(s,x)}let F;this.getUniforms=function(){return F===void 0&&L(this),F};let C;this.getAttributes=function(){return C===void 0&&L(this),C};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,Dv)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Uv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=b,this}var ey=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new du(e),t.set(e,n)),n}},du=class{constructor(e){this.id=ey++,this.code=e,this.usedTimes=0}};function ty(i,e,t,n,s,r,o){let a=new Ao,c=new fu,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(C){return l.add(C),C===0?"uv":`uv${C}`}function m(C,w,_,v,T){let R=v.fog,P=T.geometry,I=C.isMeshStandardMaterial?v.environment:null,A=(C.isMeshStandardMaterial?t:e).get(C.envMap||I),U=A&&A.mapping===Jo?A.image.height:null,B=g[C.type];C.precision!==null&&(f=s.getMaxPrecision(C.precision),f!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",f,"instead."));let k=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,z=k!==void 0?k.length:0,G=0;P.morphAttributes.position!==void 0&&(G=1),P.morphAttributes.normal!==void 0&&(G=2),P.morphAttributes.color!==void 0&&(G=3);let J,W,Y,X;if(B){let ot=Pi[B];J=ot.vertexShader,W=ot.fragmentShader}else J=C.vertexShader,W=C.fragmentShader,c.update(C),Y=c.getVertexShaderID(C),X=c.getFragmentShaderID(C);let $=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),he=T.isInstancedMesh===!0,xe=T.isBatchedMesh===!0,ve=!!C.map,Pe=!!C.matcap,H=!!A,fe=!!C.aoMap,ae=!!C.lightMap,oe=!!C.bumpMap,ne=!!C.normalMap,ge=!!C.displacementMap,ce=!!C.emissiveMap,de=!!C.metalnessMap,Fe=!!C.roughnessMap,Ve=C.anisotropy>0,N=C.clearcoat>0,D=C.dispersion>0,q=C.iridescence>0,Q=C.sheen>0,se=C.transmission>0,ee=Ve&&!!C.anisotropyMap,Ee=N&&!!C.clearcoatMap,le=N&&!!C.clearcoatNormalMap,we=N&&!!C.clearcoatRoughnessMap,Ae=q&&!!C.iridescenceMap,ue=q&&!!C.iridescenceThicknessMap,be=Q&&!!C.sheenColorMap,He=Q&&!!C.sheenRoughnessMap,ke=!!C.specularMap,Re=!!C.specularColorMap,Je=!!C.specularIntensityMap,Z=se&&!!C.transmissionMap,_e=se&&!!C.thicknessMap,Se=!!C.gradientMap,Ue=!!C.alphaMap,ye=C.alphaTest>0,pe=!!C.alphaHash,Oe=!!C.extensions,$e=Ji;C.toneMapped&&($===null||$.isXRRenderTarget===!0)&&($e=i.toneMapping);let lt={shaderID:B,shaderType:C.type,shaderName:C.name,vertexShader:J,fragmentShader:W,defines:C.defines,customVertexShaderID:Y,customFragmentShaderID:X,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:f,batching:xe,batchingColor:xe&&T._colorsTexture!==null,instancing:he,instancingColor:he&&T.instanceColor!==null,instancingMorph:he&&T.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Us,alphaToCoverage:!!C.alphaToCoverage,map:ve,matcap:Pe,envMap:H,envMapMode:H&&A.mapping,envMapCubeUVHeight:U,aoMap:fe,lightMap:ae,bumpMap:oe,normalMap:ne,displacementMap:d&&ge,emissiveMap:ce,normalMapObjectSpace:ne&&C.normalMapType===rd,normalMapTangentSpace:ne&&C.normalMapType===dl,metalnessMap:de,roughnessMap:Fe,anisotropy:Ve,anisotropyMap:ee,clearcoat:N,clearcoatMap:Ee,clearcoatNormalMap:le,clearcoatRoughnessMap:we,dispersion:D,iridescence:q,iridescenceMap:Ae,iridescenceThicknessMap:ue,sheen:Q,sheenColorMap:be,sheenRoughnessMap:He,specularMap:ke,specularColorMap:Re,specularIntensityMap:Je,transmission:se,transmissionMap:Z,thicknessMap:_e,gradientMap:Se,opaque:C.transparent===!1&&C.blending===Ls&&C.alphaToCoverage===!1,alphaMap:Ue,alphaTest:ye,alphaHash:pe,combine:C.combine,mapUv:ve&&x(C.map.channel),aoMapUv:fe&&x(C.aoMap.channel),lightMapUv:ae&&x(C.lightMap.channel),bumpMapUv:oe&&x(C.bumpMap.channel),normalMapUv:ne&&x(C.normalMap.channel),displacementMapUv:ge&&x(C.displacementMap.channel),emissiveMapUv:ce&&x(C.emissiveMap.channel),metalnessMapUv:de&&x(C.metalnessMap.channel),roughnessMapUv:Fe&&x(C.roughnessMap.channel),anisotropyMapUv:ee&&x(C.anisotropyMap.channel),clearcoatMapUv:Ee&&x(C.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&x(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(C.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&x(C.iridescenceThicknessMap.channel),sheenColorMapUv:be&&x(C.sheenColorMap.channel),sheenRoughnessMapUv:He&&x(C.sheenRoughnessMap.channel),specularMapUv:ke&&x(C.specularMap.channel),specularColorMapUv:Re&&x(C.specularColorMap.channel),specularIntensityMapUv:Je&&x(C.specularIntensityMap.channel),transmissionMapUv:Z&&x(C.transmissionMap.channel),thicknessMapUv:_e&&x(C.thicknessMap.channel),alphaMapUv:Ue&&x(C.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ne||Ve),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!P.attributes.uv&&(ve||Ue),fog:!!R,useFog:C.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:te,skinning:T.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:G,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&_.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:ve&&C.map.isVideoTexture===!0&&at.getTransfer(C.map.colorSpace)===ft,decodeVideoTextureEmissive:ce&&C.emissiveMap.isVideoTexture===!0&&at.getTransfer(C.emissiveMap.colorSpace)===ft,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===tn,flipSided:C.side===rn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Oe&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&C.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function p(C){let w=[];if(C.shaderID?w.push(C.shaderID):(w.push(C.customVertexShaderID),w.push(C.customFragmentShaderID)),C.defines!==void 0)for(let _ in C.defines)w.push(_),w.push(C.defines[_]);return C.isRawShaderMaterial===!1&&(y(w,C),E(w,C),w.push(i.outputColorSpace)),w.push(C.customProgramCacheKey),w.join()}function y(C,w){C.push(w.precision),C.push(w.outputColorSpace),C.push(w.envMapMode),C.push(w.envMapCubeUVHeight),C.push(w.mapUv),C.push(w.alphaMapUv),C.push(w.lightMapUv),C.push(w.aoMapUv),C.push(w.bumpMapUv),C.push(w.normalMapUv),C.push(w.displacementMapUv),C.push(w.emissiveMapUv),C.push(w.metalnessMapUv),C.push(w.roughnessMapUv),C.push(w.anisotropyMapUv),C.push(w.clearcoatMapUv),C.push(w.clearcoatNormalMapUv),C.push(w.clearcoatRoughnessMapUv),C.push(w.iridescenceMapUv),C.push(w.iridescenceThicknessMapUv),C.push(w.sheenColorMapUv),C.push(w.sheenRoughnessMapUv),C.push(w.specularMapUv),C.push(w.specularColorMapUv),C.push(w.specularIntensityMapUv),C.push(w.transmissionMapUv),C.push(w.thicknessMapUv),C.push(w.combine),C.push(w.fogExp2),C.push(w.sizeAttenuation),C.push(w.morphTargetsCount),C.push(w.morphAttributeCount),C.push(w.numDirLights),C.push(w.numPointLights),C.push(w.numSpotLights),C.push(w.numSpotLightMaps),C.push(w.numHemiLights),C.push(w.numRectAreaLights),C.push(w.numDirLightShadows),C.push(w.numPointLightShadows),C.push(w.numSpotLightShadows),C.push(w.numSpotLightShadowsWithMaps),C.push(w.numLightProbes),C.push(w.shadowMapType),C.push(w.toneMapping),C.push(w.numClippingPlanes),C.push(w.numClipIntersection),C.push(w.depthPacking)}function E(C,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),C.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),C.push(a.mask)}function S(C){let w=g[C.type],_;if(w){let v=Pi[w];_=pl.clone(v.uniforms)}else _=C.uniforms;return _}function M(C,w){let _;for(let v=0,T=u.length;v<T;v++){let R=u[v];if(R.cacheKey===w){_=R,++_.usedTimes;break}}return _===void 0&&(_=new Qv(i,w,C,r),u.push(_)),_}function b(C){if(--C.usedTimes===0){let w=u.indexOf(C);u[w]=u[u.length-1],u.pop(),C.destroy()}}function L(C){c.remove(C)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:M,releaseProgram:b,releaseShaderCache:L,programs:u,dispose:F}}function ny(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function iy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||iy),n.length>1&&n.sort(d||Hd),s.length>1&&s.sort(d||Hd)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function sy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Vd,i.set(n,[o])):s>=r.length?(o=new Vd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ry(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Be};break;case"SpotLight":t={position:new V,direction:new V,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function oy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ay=0;function cy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ly(i){let e=new ry,t=oy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new We,o=new We;function a(l){let u=0,h=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,E=0,S=0,M=0,b=0,L=0;l.sort(cy);for(let C=0,w=l.length;C<w;C++){let _=l[C],v=_.color,T=_.intensity,R=_.distance,P=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)u+=v.r*T,h+=v.g*T,d+=v.b*T;else if(_.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(_.sh.coefficients[I],T);L++}else if(_.isDirectionalLight){let I=e.get(_);if(I.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let A=_.shadow,U=t.get(_);U.shadowIntensity=A.intensity,U.shadowBias=A.bias,U.shadowNormalBias=A.normalBias,U.shadowRadius=A.radius,U.shadowMapSize=A.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=_.shadow.matrix,y++}n.directional[f]=I,f++}else if(_.isSpotLight){let I=e.get(_);I.position.setFromMatrixPosition(_.matrixWorld),I.color.copy(v).multiplyScalar(T),I.distance=R,I.coneCos=Math.cos(_.angle),I.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),I.decay=_.decay,n.spot[x]=I;let A=_.shadow;if(_.map&&(n.spotLightMap[M]=_.map,M++,A.updateMatrices(_),_.castShadow&&b++),n.spotLightMatrix[x]=A.matrix,_.castShadow){let U=t.get(_);U.shadowIntensity=A.intensity,U.shadowBias=A.bias,U.shadowNormalBias=A.normalBias,U.shadowRadius=A.radius,U.shadowMapSize=A.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=P,S++}x++}else if(_.isRectAreaLight){let I=e.get(_);I.color.copy(v).multiplyScalar(T),I.halfWidth.set(_.width*.5,0,0),I.halfHeight.set(0,_.height*.5,0),n.rectArea[m]=I,m++}else if(_.isPointLight){let I=e.get(_);if(I.color.copy(_.color).multiplyScalar(_.intensity),I.distance=_.distance,I.decay=_.decay,_.castShadow){let A=_.shadow,U=t.get(_);U.shadowIntensity=A.intensity,U.shadowBias=A.bias,U.shadowNormalBias=A.normalBias,U.shadowRadius=A.radius,U.shadowMapSize=A.mapSize,U.shadowCameraNear=A.camera.near,U.shadowCameraFar=A.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=_.shadow.matrix,E++}n.point[g]=I,g++}else if(_.isHemisphereLight){let I=e.get(_);I.skyColor.copy(_.color).multiplyScalar(T),I.groundColor.copy(_.groundColor).multiplyScalar(T),n.hemi[p]=I,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let F=n.hash;(F.directionalLength!==f||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==m||F.hemiLength!==p||F.numDirectionalShadows!==y||F.numPointShadows!==E||F.numSpotShadows!==S||F.numSpotMaps!==M||F.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=S+M-b,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=L,F.directionalLength=f,F.pointLength=g,F.spotLength=x,F.rectAreaLength=m,F.hemiLength=p,F.numDirectionalShadows=y,F.numPointShadows=E,F.numSpotShadows=S,F.numSpotMaps=M,F.numLightProbes=L,n.version=ay++)}function c(l,u){let h=0,d=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let E=l[p];if(E.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),h++}else if(E.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(E.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Gd(i){let e=new ly(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function hy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Gd(i),e.set(s,[a])):r>=o.length?(a=new Gd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fy=`uniform sampler2D shadow_pass;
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
}`;function dy(i,e,t){let n=new Rr,s=new me,r=new me,o=new Qe,a=new ac({depthPacking:sd}),c=new cc,l={},u=t.maxTextureSize,h={[Vi]:rn,[rn]:Vi,[tn]:tn},d=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:uy,fragmentShader:fy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ye;g.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ce(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yo;let p=this.type;this.render=function(b,L,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let C=i.getRenderTarget(),w=i.getActiveCubeFace(),_=i.getActiveMipmapLevel(),v=i.state;v.setBlending(Zi),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let T=p!==Ci&&this.type===Ci,R=p===Ci&&this.type!==Ci;for(let P=0,I=b.length;P<I;P++){let A=b[P],U=A.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",A,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let B=U.getFrameExtents();if(s.multiply(B),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,U.mapSize.y=r.y)),U.map===null||T===!0||R===!0){let z=this.type!==Ci?{minFilter:Cn,magFilter:Cn}:{};U.map!==null&&U.map.dispose(),U.map=new In(s.x,s.y,z),U.map.texture.name=A.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let k=U.getViewportCount();for(let z=0;z<k;z++){let G=U.getViewport(z);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),v.viewport(o),U.updateMatrices(A,z),n=U.getFrustum(),S(L,F,U.camera,A,this.type)}U.isPointLightShadow!==!0&&this.type===Ci&&y(U,F),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(C,w,_)};function y(b,L){let F=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new In(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(L,null,F,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(L,null,F,f,x,null)}function E(b,L,F,C){let w=null,_=F.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(_!==void 0)w=_;else if(w=F.isPointLight===!0?c:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let v=w.uuid,T=L.uuid,R=l[v];R===void 0&&(R={},l[v]=R);let P=R[T];P===void 0&&(P=w.clone(),R[T]=P,L.addEventListener("dispose",M)),w=P}if(w.visible=L.visible,w.wireframe=L.wireframe,C===Ci?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:h[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,F.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let v=i.properties.get(w);v.light=F}return w}function S(b,L,F,C,w){if(b.visible===!1)return;if(b.layers.test(L.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===Ci)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,b.matrixWorld);let T=e.update(b),R=b.material;if(Array.isArray(R)){let P=T.groups;for(let I=0,A=P.length;I<A;I++){let U=P[I],B=R[U.materialIndex];if(B&&B.visible){let k=E(b,B,C,w);b.onBeforeShadow(i,b,L,F,T,k,U),i.renderBufferDirect(F,null,T,k,b,U),b.onAfterShadow(i,b,L,F,T,k,U)}}}else if(R.visible){let P=E(b,R,C,w);b.onBeforeShadow(i,b,L,F,T,P,null),i.renderBufferDirect(F,null,T,P,b,null),b.onAfterShadow(i,b,L,F,T,P,null)}}let v=b.children;for(let T=0,R=v.length;T<R;T++)S(v[T],L,F,C,w)}function M(b){b.target.removeEventListener("dispose",M);for(let F in l){let C=l[F],w=b.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}var py={[_c]:Mc,[bc]:wc,[Ec]:Tc,[Ds]:Sc,[Mc]:_c,[wc]:bc,[Tc]:Ec,[Sc]:Ds};function my(i,e){function t(){let Z=!1,_e=new Qe,Se=null,Ue=new Qe(0,0,0,0);return{setMask:function(ye){Se!==ye&&!Z&&(i.colorMask(ye,ye,ye,ye),Se=ye)},setLocked:function(ye){Z=ye},setClear:function(ye,pe,Oe,$e,lt){lt===!0&&(ye*=$e,pe*=$e,Oe*=$e),_e.set(ye,pe,Oe,$e),Ue.equals(_e)===!1&&(i.clearColor(ye,pe,Oe,$e),Ue.copy(_e))},reset:function(){Z=!1,Se=null,Ue.set(-1,0,0,0)}}}function n(){let Z=!1,_e=!1,Se=null,Ue=null,ye=null;return{setReversed:function(pe){if(_e!==pe){let Oe=e.get("EXT_clip_control");pe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),_e=pe;let $e=ye;ye=null,this.setClear($e)}},getReversed:function(){return _e},setTest:function(pe){pe?$(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(pe){Se!==pe&&!Z&&(i.depthMask(pe),Se=pe)},setFunc:function(pe){if(_e&&(pe=py[pe]),Ue!==pe){switch(pe){case _c:i.depthFunc(i.NEVER);break;case Mc:i.depthFunc(i.ALWAYS);break;case bc:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case Ec:i.depthFunc(i.EQUAL);break;case Sc:i.depthFunc(i.GEQUAL);break;case wc:i.depthFunc(i.GREATER);break;case Tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=pe}},setLocked:function(pe){Z=pe},setClear:function(pe){ye!==pe&&(_e&&(pe=1-pe),i.clearDepth(pe),ye=pe)},reset:function(){Z=!1,Se=null,Ue=null,ye=null,_e=!1}}}function s(){let Z=!1,_e=null,Se=null,Ue=null,ye=null,pe=null,Oe=null,$e=null,lt=null;return{setTest:function(ot){Z||(ot?$(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(ot){_e!==ot&&!Z&&(i.stencilMask(ot),_e=ot)},setFunc:function(ot,Zn,Jn){(Se!==ot||Ue!==Zn||ye!==Jn)&&(i.stencilFunc(ot,Zn,Jn),Se=ot,Ue=Zn,ye=Jn)},setOp:function(ot,Zn,Jn){(pe!==ot||Oe!==Zn||$e!==Jn)&&(i.stencilOp(ot,Zn,Jn),pe=ot,Oe=Zn,$e=Jn)},setLocked:function(ot){Z=ot},setClear:function(ot){lt!==ot&&(i.clearStencil(ot),lt=ot)},reset:function(){Z=!1,_e=null,Se=null,Ue=null,ye=null,pe=null,Oe=null,$e=null,lt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,E=null,S=null,M=null,b=null,L=new Be(0,0,0),F=0,C=!1,w=null,_=null,v=null,T=null,R=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,A=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(A=parseFloat(/^WebGL (\d)/.exec(U)[1]),I=A>=1):U.indexOf("OpenGL ES")!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),I=A>=2);let B=null,k={},z=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),J=new Qe().fromArray(z),W=new Qe().fromArray(G);function Y(Z,_e,Se,Ue){let ye=new Uint8Array(4),pe=i.createTexture();i.bindTexture(Z,pe),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<Se;Oe++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(_e+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return pe}let X={};X[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Ds),oe(!1),ne(Nh),$(i.CULL_FACE),fe(Zi);function $(Z){u[Z]!==!0&&(i.enable(Z),u[Z]=!0)}function te(Z){u[Z]!==!1&&(i.disable(Z),u[Z]=!1)}function he(Z,_e){return h[Z]!==_e?(i.bindFramebuffer(Z,_e),h[Z]=_e,Z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=_e),Z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function xe(Z,_e){let Se=f,Ue=!1;if(Z){Se=d.get(_e),Se===void 0&&(Se=[],d.set(_e,Se));let ye=Z.textures;if(Se.length!==ye.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Oe=ye.length;pe<Oe;pe++)Se[pe]=i.COLOR_ATTACHMENT0+pe;Se.length=ye.length,Ue=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Se)}function ve(Z){return g!==Z?(i.useProgram(Z),g=Z,!0):!1}let Pe={[ms]:i.FUNC_ADD,[If]:i.FUNC_SUBTRACT,[Pf]:i.FUNC_REVERSE_SUBTRACT};Pe[Lf]=i.MIN,Pe[Df]=i.MAX;let H={[Uf]:i.ZERO,[Ff]:i.ONE,[Nf]:i.SRC_COLOR,[Za]:i.SRC_ALPHA,[Vf]:i.SRC_ALPHA_SATURATE,[zf]:i.DST_COLOR,[Of]:i.DST_ALPHA,[Bf]:i.ONE_MINUS_SRC_COLOR,[Ja]:i.ONE_MINUS_SRC_ALPHA,[Hf]:i.ONE_MINUS_DST_COLOR,[kf]:i.ONE_MINUS_DST_ALPHA,[Gf]:i.CONSTANT_COLOR,[Wf]:i.ONE_MINUS_CONSTANT_COLOR,[Xf]:i.CONSTANT_ALPHA,[qf]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(Z,_e,Se,Ue,ye,pe,Oe,$e,lt,ot){if(Z===Zi){x===!0&&(te(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),Z!==Cf){if(Z!==m||ot!==C){if((p!==ms||S!==ms)&&(i.blendEquation(i.FUNC_ADD),p=ms,S=ms),ot)switch(Z){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zo:i.blendFunc(i.ONE,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}y=null,E=null,M=null,b=null,L.set(0,0,0),F=0,m=Z,C=ot}return}ye=ye||_e,pe=pe||Se,Oe=Oe||Ue,(_e!==p||ye!==S)&&(i.blendEquationSeparate(Pe[_e],Pe[ye]),p=_e,S=ye),(Se!==y||Ue!==E||pe!==M||Oe!==b)&&(i.blendFuncSeparate(H[Se],H[Ue],H[pe],H[Oe]),y=Se,E=Ue,M=pe,b=Oe),($e.equals(L)===!1||lt!==F)&&(i.blendColor($e.r,$e.g,$e.b,lt),L.copy($e),F=lt),m=Z,C=!1}function ae(Z,_e){Z.side===tn?te(i.CULL_FACE):$(i.CULL_FACE);let Se=Z.side===rn;_e&&(Se=!Se),oe(Se),Z.blending===Ls&&Z.transparent===!1?fe(Zi):fe(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let Ue=Z.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),ce(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(Z){w!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),w=Z)}function ne(Z){Z!==Tf?($(i.CULL_FACE),Z!==_&&(Z===Nh?i.cullFace(i.BACK):Z===Af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),_=Z}function ge(Z){Z!==v&&(I&&i.lineWidth(Z),v=Z)}function ce(Z,_e,Se){Z?($(i.POLYGON_OFFSET_FILL),(T!==_e||R!==Se)&&(i.polygonOffset(_e,Se),T=_e,R=Se)):te(i.POLYGON_OFFSET_FILL)}function de(Z){Z?$(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function Fe(Z){Z===void 0&&(Z=i.TEXTURE0+P-1),B!==Z&&(i.activeTexture(Z),B=Z)}function Ve(Z,_e,Se){Se===void 0&&(B===null?Se=i.TEXTURE0+P-1:Se=B);let Ue=k[Se];Ue===void 0&&(Ue={type:void 0,texture:void 0},k[Se]=Ue),(Ue.type!==Z||Ue.texture!==_e)&&(B!==Se&&(i.activeTexture(Se),B=Se),i.bindTexture(Z,_e||X[Z]),Ue.type=Z,Ue.texture=_e)}function N(){let Z=k[B];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function D(){try{i.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Q(){try{i.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function se(){try{i.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function le(){try{i.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function we(){try{i.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ae(){try{i.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ue(){try{i.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function be(Z){J.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),J.copy(Z))}function He(Z){W.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),W.copy(Z))}function ke(Z,_e){let Se=l.get(_e);Se===void 0&&(Se=new WeakMap,l.set(_e,Se));let Ue=Se.get(Z);Ue===void 0&&(Ue=i.getUniformBlockIndex(_e,Z.name),Se.set(Z,Ue))}function Re(Z,_e){let Ue=l.get(_e).get(Z);c.get(_e)!==Ue&&(i.uniformBlockBinding(_e,Ue,Z.__bindingPointIndex),c.set(_e,Ue))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},B=null,k={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,E=null,S=null,M=null,b=null,L=new Be(0,0,0),F=0,C=!1,w=null,_=null,v=null,T=null,R=null,J.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:te,bindFramebuffer:he,drawBuffers:xe,useProgram:ve,setBlending:fe,setMaterial:ae,setFlipSided:oe,setCullFace:ne,setLineWidth:ge,setPolygonOffset:ce,setScissorTest:de,activeTexture:Fe,bindTexture:Ve,unbindTexture:N,compressedTexImage2D:D,compressedTexImage3D:q,texImage2D:Ae,texImage3D:ue,updateUBOMapping:ke,uniformBlockBinding:Re,texStorage2D:le,texStorage3D:we,texSubImage2D:Q,texSubImage3D:se,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ee,scissor:be,viewport:He,reset:Je}}function gy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new me,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,D){return f?new OffscreenCanvas(N,D):So("canvas")}function x(N,D,q){let Q=1,se=Ve(N);if((se.width>q||se.height>q)&&(Q=q/Math.max(se.width,se.height)),Q<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ee=Math.floor(Q*se.width),Ee=Math.floor(Q*se.height);h===void 0&&(h=g(ee,Ee));let le=D?g(ee,Ee):h;return le.width=ee,le.height=Ee,le.getContext("2d").drawImage(N,0,0,ee,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ee+"x"+Ee+")."),le}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),N;return N}function m(N){return N.generateMipmaps}function p(N){i.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(N,D,q,Q,se=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ee=D;if(D===i.RED&&(q===i.FLOAT&&(ee=i.R32F),q===i.HALF_FLOAT&&(ee=i.R16F),q===i.UNSIGNED_BYTE&&(ee=i.R8)),D===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.R8UI),q===i.UNSIGNED_SHORT&&(ee=i.R16UI),q===i.UNSIGNED_INT&&(ee=i.R32UI),q===i.BYTE&&(ee=i.R8I),q===i.SHORT&&(ee=i.R16I),q===i.INT&&(ee=i.R32I)),D===i.RG&&(q===i.FLOAT&&(ee=i.RG32F),q===i.HALF_FLOAT&&(ee=i.RG16F),q===i.UNSIGNED_BYTE&&(ee=i.RG8)),D===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RG8UI),q===i.UNSIGNED_SHORT&&(ee=i.RG16UI),q===i.UNSIGNED_INT&&(ee=i.RG32UI),q===i.BYTE&&(ee=i.RG8I),q===i.SHORT&&(ee=i.RG16I),q===i.INT&&(ee=i.RG32I)),D===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),q===i.UNSIGNED_INT&&(ee=i.RGB32UI),q===i.BYTE&&(ee=i.RGB8I),q===i.SHORT&&(ee=i.RGB16I),q===i.INT&&(ee=i.RGB32I)),D===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),q===i.UNSIGNED_INT&&(ee=i.RGBA32UI),q===i.BYTE&&(ee=i.RGBA8I),q===i.SHORT&&(ee=i.RGBA16I),q===i.INT&&(ee=i.RGBA32I)),D===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),D===i.RGBA){let Ee=se?bo:at.getTransfer(Q);q===i.FLOAT&&(ee=i.RGBA32F),q===i.HALF_FLOAT&&(ee=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ee=Ee===ft?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function S(N,D){let q;return N?D===null||D===vs||D===Ur?q=i.DEPTH24_STENCIL8:D===si?q=i.DEPTH32F_STENCIL8:D===Dr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===vs||D===Ur?q=i.DEPTH_COMPONENT24:D===si?q=i.DEPTH_COMPONENT32F:D===Dr&&(q=i.DEPTH_COMPONENT16),q}function M(N,D){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Cn&&N.minFilter!==mt?Math.log2(Math.max(D.width,D.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?D.mipmaps.length:1}function b(N){let D=N.target;D.removeEventListener("dispose",b),F(D),D.isVideoTexture&&u.delete(D)}function L(N){let D=N.target;D.removeEventListener("dispose",L),w(D)}function F(N){let D=n.get(N);if(D.__webglInit===void 0)return;let q=N.source,Q=d.get(q);if(Q){let se=Q[D.__cacheKey];se.usedTimes--,se.usedTimes===0&&C(N),Object.keys(Q).length===0&&d.delete(q)}n.remove(N)}function C(N){let D=n.get(N);i.deleteTexture(D.__webglTexture);let q=N.source,Q=d.get(q);delete Q[D.__cacheKey],o.memory.textures--}function w(N){let D=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(D.__webglFramebuffer[Q]))for(let se=0;se<D.__webglFramebuffer[Q].length;se++)i.deleteFramebuffer(D.__webglFramebuffer[Q][se]);else i.deleteFramebuffer(D.__webglFramebuffer[Q]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[Q])}else{if(Array.isArray(D.__webglFramebuffer))for(let Q=0;Q<D.__webglFramebuffer.length;Q++)i.deleteFramebuffer(D.__webglFramebuffer[Q]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let Q=0;Q<D.__webglColorRenderbuffer.length;Q++)D.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[Q]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let q=N.textures;for(let Q=0,se=q.length;Q<se;Q++){let ee=n.get(q[Q]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(q[Q])}n.remove(N)}let _=0;function v(){_=0}function T(){let N=_;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),_+=1,N}function R(N){let D=[];return D.push(N.wrapS),D.push(N.wrapT),D.push(N.wrapR||0),D.push(N.magFilter),D.push(N.minFilter),D.push(N.anisotropy),D.push(N.internalFormat),D.push(N.format),D.push(N.type),D.push(N.generateMipmaps),D.push(N.premultiplyAlpha),D.push(N.flipY),D.push(N.unpackAlignment),D.push(N.colorSpace),D.join()}function P(N,D){let q=n.get(N);if(N.isVideoTexture&&de(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){let Q=N.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(q,N,D);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+D)}function I(N,D){let q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){X(q,N,D);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+D)}function A(N,D){let q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){X(q,N,D);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+D)}function U(N,D){let q=n.get(N);if(N.version>0&&q.__version!==N.version){$(q,N,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+D)}let B={[_t]:i.REPEAT,[ps]:i.CLAMP_TO_EDGE,[$a]:i.MIRRORED_REPEAT},k={[Cn]:i.NEAREST,[nd]:i.NEAREST_MIPMAP_NEAREST,[$o]:i.NEAREST_MIPMAP_LINEAR,[mt]:i.LINEAR,[Pc]:i.LINEAR_MIPMAP_NEAREST,[At]:i.LINEAR_MIPMAP_LINEAR},z={[od]:i.NEVER,[fd]:i.ALWAYS,[ad]:i.LESS,[Yh]:i.LEQUAL,[cd]:i.EQUAL,[ud]:i.GEQUAL,[ld]:i.GREATER,[hd]:i.NOTEQUAL};function G(N,D){if(D.type===si&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===mt||D.magFilter===Pc||D.magFilter===$o||D.magFilter===At||D.minFilter===mt||D.minFilter===Pc||D.minFilter===$o||D.minFilter===At)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,B[D.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,B[D.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,B[D.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,k[D.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,k[D.minFilter]),D.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,z[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Cn||D.minFilter!==$o&&D.minFilter!==At||D.type===si&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function J(N,D){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,D.addEventListener("dispose",b));let Q=D.source,se=d.get(Q);se===void 0&&(se={},d.set(Q,se));let ee=R(D);if(ee!==N.__cacheKey){se[ee]===void 0&&(se[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),se[ee].usedTimes++;let Ee=se[N.__cacheKey];Ee!==void 0&&(se[N.__cacheKey].usedTimes--,Ee.usedTimes===0&&C(D)),N.__cacheKey=ee,N.__webglTexture=se[ee].texture}return q}function W(N,D,q){return Math.floor(Math.floor(N/q)/D)}function Y(N,D,q,Q){let ee=N.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,q,Q,D.data);else{ee.sort((ue,be)=>ue.start-be.start);let Ee=0;for(let ue=1;ue<ee.length;ue++){let be=ee[Ee],He=ee[ue],ke=be.start+be.count,Re=W(He.start,D.width,4),Je=W(be.start,D.width,4);He.start<=ke+1&&Re===Je&&W(He.start+He.count-1,D.width,4)===Re?be.count=Math.max(be.count,He.start+He.count-be.start):(++Ee,ee[Ee]=He)}ee.length=Ee+1;let le=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let ue=0,be=ee.length;ue<be;ue++){let He=ee[ue],ke=Math.floor(He.start/4),Re=Math.ceil(He.count/4),Je=ke%D.width,Z=Math.floor(ke/D.width),_e=Re,Se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Je),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(i.TEXTURE_2D,0,Je,Z,_e,Se,q,Q,D.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,le),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function X(N,D,q){let Q=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(Q=i.TEXTURE_3D);let se=J(N,D),ee=D.source;t.bindTexture(Q,N.__webglTexture,i.TEXTURE0+q);let Ee=n.get(ee);if(ee.version!==Ee.__version||se===!0){t.activeTexture(i.TEXTURE0+q);let le=at.getPrimaries(at.workingColorSpace),we=D.colorSpace===$i?null:at.getPrimaries(D.colorSpace),Ae=D.colorSpace===$i||le===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ue=x(D.image,!1,s.maxTextureSize);ue=Fe(D,ue);let be=r.convert(D.format,D.colorSpace),He=r.convert(D.type),ke=E(D.internalFormat,be,He,D.colorSpace,D.isVideoTexture);G(Q,D);let Re,Je=D.mipmaps,Z=D.isVideoTexture!==!0,_e=Ee.__version===void 0||se===!0,Se=ee.dataReady,Ue=M(D,ue);if(D.isDepthTexture)ke=S(D.format===Fr,D.type),_e&&(Z?t.texStorage2D(i.TEXTURE_2D,1,ke,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,ke,ue.width,ue.height,0,be,He,null));else if(D.isDataTexture)if(Je.length>0){Z&&_e&&t.texStorage2D(i.TEXTURE_2D,Ue,ke,Je[0].width,Je[0].height);for(let ye=0,pe=Je.length;ye<pe;ye++)Re=Je[ye],Z?Se&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Re.width,Re.height,be,He,Re.data):t.texImage2D(i.TEXTURE_2D,ye,ke,Re.width,Re.height,0,be,He,Re.data);D.generateMipmaps=!1}else Z?(_e&&t.texStorage2D(i.TEXTURE_2D,Ue,ke,ue.width,ue.height),Se&&Y(D,ue,be,He)):t.texImage2D(i.TEXTURE_2D,0,ke,ue.width,ue.height,0,be,He,ue.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Z&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ke,Je[0].width,Je[0].height,ue.depth);for(let ye=0,pe=Je.length;ye<pe;ye++)if(Re=Je[ye],D.format!==Xn)if(be!==null)if(Z){if(Se)if(D.layerUpdates.size>0){let Oe=tu(Re.width,Re.height,D.format,D.type);for(let $e of D.layerUpdates){let lt=Re.data.subarray($e*Oe/Re.data.BYTES_PER_ELEMENT,($e+1)*Oe/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,$e,Re.width,Re.height,1,be,lt)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Re.width,Re.height,ue.depth,be,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,ke,Re.width,Re.height,ue.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Re.width,Re.height,ue.depth,be,He,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,ke,Re.width,Re.height,ue.depth,0,be,He,Re.data)}else{Z&&_e&&t.texStorage2D(i.TEXTURE_2D,Ue,ke,Je[0].width,Je[0].height);for(let ye=0,pe=Je.length;ye<pe;ye++)Re=Je[ye],D.format!==Xn?be!==null?Z?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,Re.width,Re.height,be,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,ke,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?Se&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Re.width,Re.height,be,He,Re.data):t.texImage2D(i.TEXTURE_2D,ye,ke,Re.width,Re.height,0,be,He,Re.data)}else if(D.isDataArrayTexture)if(Z){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ke,ue.width,ue.height,ue.depth),Se)if(D.layerUpdates.size>0){let ye=tu(ue.width,ue.height,D.format,D.type);for(let pe of D.layerUpdates){let Oe=ue.data.subarray(pe*ye/ue.data.BYTES_PER_ELEMENT,(pe+1)*ye/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,ue.width,ue.height,1,be,He,Oe)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,be,He,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,ue.width,ue.height,ue.depth,0,be,He,ue.data);else if(D.isData3DTexture)Z?(_e&&t.texStorage3D(i.TEXTURE_3D,Ue,ke,ue.width,ue.height,ue.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,be,He,ue.data)):t.texImage3D(i.TEXTURE_3D,0,ke,ue.width,ue.height,ue.depth,0,be,He,ue.data);else if(D.isFramebufferTexture){if(_e)if(Z)t.texStorage2D(i.TEXTURE_2D,Ue,ke,ue.width,ue.height);else{let ye=ue.width,pe=ue.height;for(let Oe=0;Oe<Ue;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,ke,ye,pe,0,be,He,null),ye>>=1,pe>>=1}}else if(Je.length>0){if(Z&&_e){let ye=Ve(Je[0]);t.texStorage2D(i.TEXTURE_2D,Ue,ke,ye.width,ye.height)}for(let ye=0,pe=Je.length;ye<pe;ye++)Re=Je[ye],Z?Se&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,be,He,Re):t.texImage2D(i.TEXTURE_2D,ye,ke,be,He,Re);D.generateMipmaps=!1}else if(Z){if(_e){let ye=Ve(ue);t.texStorage2D(i.TEXTURE_2D,Ue,ke,ye.width,ye.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,He,ue)}else t.texImage2D(i.TEXTURE_2D,0,ke,be,He,ue);m(D)&&p(Q),Ee.__version=ee.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version}function $(N,D,q){if(D.image.length!==6)return;let Q=J(N,D),se=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+q);let ee=n.get(se);if(se.version!==ee.__version||Q===!0){t.activeTexture(i.TEXTURE0+q);let Ee=at.getPrimaries(at.workingColorSpace),le=D.colorSpace===$i?null:at.getPrimaries(D.colorSpace),we=D.colorSpace===$i||Ee===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ae=D.isCompressedTexture||D.image[0].isCompressedTexture,ue=D.image[0]&&D.image[0].isDataTexture,be=[];for(let pe=0;pe<6;pe++)!Ae&&!ue?be[pe]=x(D.image[pe],!0,s.maxCubemapSize):be[pe]=ue?D.image[pe].image:D.image[pe],be[pe]=Fe(D,be[pe]);let He=be[0],ke=r.convert(D.format,D.colorSpace),Re=r.convert(D.type),Je=E(D.internalFormat,ke,Re,D.colorSpace),Z=D.isVideoTexture!==!0,_e=ee.__version===void 0||Q===!0,Se=se.dataReady,Ue=M(D,He);G(i.TEXTURE_CUBE_MAP,D);let ye;if(Ae){Z&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Je,He.width,He.height);for(let pe=0;pe<6;pe++){ye=be[pe].mipmaps;for(let Oe=0;Oe<ye.length;Oe++){let $e=ye[Oe];D.format!==Xn?ke!==null?Z?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,0,0,$e.width,$e.height,ke,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,Je,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,0,0,$e.width,$e.height,ke,Re,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,Je,$e.width,$e.height,0,ke,Re,$e.data)}}}else{if(ye=D.mipmaps,Z&&_e){ye.length>0&&Ue++;let pe=Ve(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Je,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(ue){Z?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,be[pe].width,be[pe].height,ke,Re,be[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Je,be[pe].width,be[pe].height,0,ke,Re,be[pe].data);for(let Oe=0;Oe<ye.length;Oe++){let lt=ye[Oe].image[pe].image;Z?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,0,0,lt.width,lt.height,ke,Re,lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,Je,lt.width,lt.height,0,ke,Re,lt.data)}}else{Z?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ke,Re,be[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Je,ke,Re,be[pe]);for(let Oe=0;Oe<ye.length;Oe++){let $e=ye[Oe];Z?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,0,0,ke,Re,$e.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,Je,ke,Re,$e.image[pe])}}}m(D)&&p(i.TEXTURE_CUBE_MAP),ee.__version=se.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version}function te(N,D,q,Q,se,ee){let Ee=r.convert(q.format,q.colorSpace),le=r.convert(q.type),we=E(q.internalFormat,Ee,le,q.colorSpace),Ae=n.get(D),ue=n.get(q);if(ue.__renderTarget=D,!Ae.__hasExternalTextures){let be=Math.max(1,D.width>>ee),He=Math.max(1,D.height>>ee);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ee,we,be,He,D.depth,0,Ee,le,null):t.texImage2D(se,ee,we,be,He,0,Ee,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ce(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,se,ue.__webglTexture,0,ge(D)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,se,ue.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(N,D,q){if(i.bindRenderbuffer(i.RENDERBUFFER,N),D.depthBuffer){let Q=D.depthTexture,se=Q&&Q.isDepthTexture?Q.type:null,ee=S(D.stencilBuffer,se),Ee=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=ge(D);ce(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,ee,D.width,D.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,ee,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,ee,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,N)}else{let Q=D.textures;for(let se=0;se<Q.length;se++){let ee=Q[se],Ee=r.convert(ee.format,ee.colorSpace),le=r.convert(ee.type),we=E(ee.internalFormat,Ee,le,ee.colorSpace),Ae=ge(D);q&&ce(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,we,D.width,D.height):ce(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,we,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,we,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(N,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(D.depthTexture);Q.__renderTarget=D,(!Q.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),P(D.depthTexture,0);let se=Q.__webglTexture,ee=ge(D);if(D.depthTexture.format===_r)ce(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(D.depthTexture.format===Fr)ce(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ve(N){let D=n.get(N),q=N.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==N.depthTexture){let Q=N.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),Q){let se=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,Q.removeEventListener("dispose",se)};Q.addEventListener("dispose",se),D.__depthDisposeCallback=se}D.__boundDepthTexture=Q}if(N.depthTexture&&!D.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let Q=N.texture.mipmaps;Q&&Q.length>0?xe(D.__webglFramebuffer[0],N):xe(D.__webglFramebuffer,N)}else if(q){D.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[Q]),D.__webglDepthbuffer[Q]===void 0)D.__webglDepthbuffer[Q]=i.createRenderbuffer(),he(D.__webglDepthbuffer[Q],N,!1);else{let se=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=D.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ee)}}else{let Q=N.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),he(D.__webglDepthbuffer,N,!1);else{let se=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(N,D,q){let Q=n.get(N);D!==void 0&&te(Q.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ve(N)}function H(N){let D=N.texture,q=n.get(N),Q=n.get(D);N.addEventListener("dispose",L);let se=N.textures,ee=N.isWebGLCubeRenderTarget===!0,Ee=se.length>1;if(Ee||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=D.version,o.memory.textures++),ee){q.__webglFramebuffer=[];for(let le=0;le<6;le++)if(D.mipmaps&&D.mipmaps.length>0){q.__webglFramebuffer[le]=[];for(let we=0;we<D.mipmaps.length;we++)q.__webglFramebuffer[le][we]=i.createFramebuffer()}else q.__webglFramebuffer[le]=i.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){q.__webglFramebuffer=[];for(let le=0;le<D.mipmaps.length;le++)q.__webglFramebuffer[le]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let le=0,we=se.length;le<we;le++){let Ae=n.get(se[le]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&ce(N)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let le=0;le<se.length;le++){let we=se[le];q.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[le]);let Ae=r.convert(we.format,we.colorSpace),ue=r.convert(we.type),be=E(we.internalFormat,Ae,ue,we.colorSpace,N.isXRRenderTarget===!0),He=ge(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,be,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,q.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),he(q.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),G(i.TEXTURE_CUBE_MAP,D);for(let le=0;le<6;le++)if(D.mipmaps&&D.mipmaps.length>0)for(let we=0;we<D.mipmaps.length;we++)te(q.__webglFramebuffer[le][we],N,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,we);else te(q.__webglFramebuffer[le],N,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(D)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let le=0,we=se.length;le<we;le++){let Ae=se[le],ue=n.get(Ae),be=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(be=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ue.__webglTexture),G(be,Ae),te(q.__webglFramebuffer,N,Ae,i.COLOR_ATTACHMENT0+le,be,0),m(Ae)&&p(be)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(le=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Q.__webglTexture),G(le,D),D.mipmaps&&D.mipmaps.length>0)for(let we=0;we<D.mipmaps.length;we++)te(q.__webglFramebuffer[we],N,D,i.COLOR_ATTACHMENT0,le,we);else te(q.__webglFramebuffer,N,D,i.COLOR_ATTACHMENT0,le,0);m(D)&&p(le),t.unbindTexture()}N.depthBuffer&&ve(N)}function fe(N){let D=N.textures;for(let q=0,Q=D.length;q<Q;q++){let se=D[q];if(m(se)){let ee=y(N),Ee=n.get(se).__webglTexture;t.bindTexture(ee,Ee),p(ee),t.unbindTexture()}}}let ae=[],oe=[];function ne(N){if(N.samples>0){if(ce(N)===!1){let D=N.textures,q=N.width,Q=N.height,se=i.COLOR_BUFFER_BIT,ee=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(N),le=D.length>1;if(le)for(let Ae=0;Ae<D.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let we=N.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ae=0;Ae<D.length;Ae++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ae]);let ue=n.get(D[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,q,Q,0,0,q,Q,se,i.NEAREST),c===!0&&(ae.length=0,oe.length=0,ae.push(i.COLOR_ATTACHMENT0+Ae),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ae.push(ee),oe.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,oe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Ae=0;Ae<D.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ae]);let ue=n.get(D[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let D=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function ge(N){return Math.min(s.maxSamples,N.samples)}function ce(N){let D=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function de(N){let D=o.render.frame;u.get(N)!==D&&(u.set(N,D),N.update())}function Fe(N,D){let q=N.colorSpace,Q=N.format,se=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==Us&&q!==$i&&(at.getTransfer(q)===ft?(Q!==Xn||se!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),D}function Ve(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=v,this.setTexture2D=P,this.setTexture2DArray=I,this.setTexture3D=A,this.setTextureCube=U,this.rebindTextures=Pe,this.setupRenderTarget=H,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ce}function xy(i,e){function t(n,s=$i){let r,o=at.getTransfer(s);if(n===yi)return i.UNSIGNED_BYTE;if(n===Dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zh)return i.BYTE;if(n===Hh)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===Lc)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===Ii)return i.HALF_FLOAT;if(n===Wh)return i.ALPHA;if(n===Xh)return i.RGB;if(n===Xn)return i.RGBA;if(n===_r)return i.DEPTH_COMPONENT;if(n===Fr)return i.DEPTH_STENCIL;if(n===Fc)return i.RED;if(n===Nc)return i.RED_INTEGER;if(n===qh)return i.RG;if(n===Bc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===Ko||n===jo||n===Qo||n===ea)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kc||n===zc||n===Hc||n===Vc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gc||n===Wc||n===Xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gc||n===Wc)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qc||n===Yc||n===Zc||n===Jc||n===$c||n===Kc||n===jc||n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$c)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===al||n===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ll||n===hl||n===ul||n===fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yy=`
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

}`,pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:vy,fragmentShader:yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ce(new St(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mu=class extends Gi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new pu,p={},y=t.getContextAttributes(),E=null,S=null,M=[],b=[],L=new me,F=null,C=new kt;C.viewport=new Qe;let w=new kt;w.viewport=new Qe;let _=[C,w],v=new yc,T=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let $=M[X];return $===void 0&&($=new wr,M[X]=$),$.getTargetRaySpace()},this.getControllerGrip=function(X){let $=M[X];return $===void 0&&($=new wr,M[X]=$),$.getGripSpace()},this.getHand=function(X){let $=M[X];return $===void 0&&($=new wr,M[X]=$),$.getHandSpace()};function P(X){let $=b.indexOf(X.inputSource);if($===-1)return;let te=M[$];te!==void 0&&(te.update(X.inputSource,X.frame,l||o),te.dispatchEvent({type:X.type,data:X.inputSource}))}function I(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",A);for(let X=0;X<M.length;X++){let $=b[X];$!==null&&(b[X]=null,M[X].disconnect($))}T=null,R=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(E),f=null,d=null,h=null,s=null,S=null,Y.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",I),s.addEventListener("inputsourceschange",A),y.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,he=null,xe=null;y.depth&&(xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=y.stencil?Fr:_r,he=y.stencil?Ur:vs);let ve={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new In(d.textureWidth,d.textureHeight,{format:Xn,type:yi,depthTexture:new Uo(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let te={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new In(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function A(X){for(let $=0;$<X.removed.length;$++){let te=X.removed[$],he=b.indexOf(te);he>=0&&(b[he]=null,M[he].disconnect(te))}for(let $=0;$<X.added.length;$++){let te=X.added[$],he=b.indexOf(te);if(he===-1){for(let ve=0;ve<M.length;ve++)if(ve>=b.length){b.push(te),he=ve;break}else if(b[ve]===null){b[ve]=te,he=ve;break}if(he===-1)break}let xe=M[he];xe&&xe.connect(te)}}let U=new V,B=new V;function k(X,$,te){U.setFromMatrixPosition($.matrixWorld),B.setFromMatrixPosition(te.matrixWorld);let he=U.distanceTo(B),xe=$.projectionMatrix.elements,ve=te.projectionMatrix.elements,Pe=xe[14]/(xe[10]-1),H=xe[14]/(xe[10]+1),fe=(xe[9]+1)/xe[5],ae=(xe[9]-1)/xe[5],oe=(xe[8]-1)/xe[0],ne=(ve[8]+1)/ve[0],ge=Pe*oe,ce=Pe*ne,de=he/(-oe+ne),Fe=de*-oe;if($.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Fe),X.translateZ(de),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),xe[10]===-1)X.projectionMatrix.copy($.projectionMatrix),X.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Ve=Pe+de,N=H+de,D=ge-Fe,q=ce+(he-Fe),Q=fe*H/N*Ve,se=ae*H/N*Ve;X.projectionMatrix.makePerspective(D,q,Q,se,Ve,N),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function z(X,$){$===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices($.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let $=X.near,te=X.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(te=m.depthFar)),v.near=w.near=C.near=$,v.far=w.far=C.far=te,(T!==v.near||R!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,R=v.far),v.layers.mask=X.layers.mask|6,C.layers.mask=v.layers.mask&3,w.layers.mask=v.layers.mask&5;let he=X.parent,xe=v.cameras;z(v,he);for(let ve=0;ve<xe.length;ve++)z(xe[ve],he);xe.length===2?k(v,C,w):v.projectionMatrix.copy(C.projectionMatrix),G(X,v,he)};function G(X,$,te){te===null?X.matrix.copy($.matrixWorld):(X.matrix.copy(te.matrixWorld),X.matrix.invert(),X.matrix.multiply($.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy($.projectionMatrix),X.projectionMatrixInverse.copy($.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Mr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(v)},this.getCameraTexture=function(X){return p[X]};let J=null;function W(X,$){if(u=$.getViewerPose(l||o),g=$,u!==null){let te=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let he=!1;te.length!==v.cameras.length&&(v.cameras.length=0,he=!0);for(let H=0;H<te.length;H++){let fe=te[H],ae=null;if(f!==null)ae=f.getViewport(fe);else{let ne=h.getViewSubImage(d,fe);ae=ne.viewport,H===0&&(e.setRenderTargetTextures(S,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(S))}let oe=_[H];oe===void 0&&(oe=new kt,oe.layers.enable(H),oe.viewport=new Qe,_[H]=oe),oe.matrix.fromArray(fe.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(fe.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ae.x,ae.y,ae.width,ae.height),H===0&&(v.matrix.copy(oe.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),he===!0&&v.cameras.push(oe)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let H=h.getDepthInformation(te[0]);H&&H.isValid&&H.texture&&m.init(H,s.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let H=0;H<te.length;H++){let fe=te[H].camera;if(fe){let ae=p[fe];ae||(ae=new Fo,p[fe]=ae);let oe=h.getCameraImage(fe);ae.sourceTexture=oe}}}}for(let te=0;te<M.length;te++){let he=b[te],xe=M[te];he!==null&&xe!==void 0&&xe.update(he,$,l||o)}J&&J(X,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let Y=new Wd;Y.setAnimationLoop(W),this.setAnimationLoop=function(X){J=X},this.dispose=function(){}}},qs=new nn,_y=new We;function My(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Kh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,E,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),E=y.envMap,S=y.envMapRotation;E&&(m.envMap.value=E,qs.copy(S),qs.x*=-1,qs.y*=-1,qs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),m.envMapRotation.value.setFromMatrix4(_y.makeRotationFromEuler(qs)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function by(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,E){let S=E.program;n.uniformBlockBinding(y,S)}function l(y,E){let S=s[y.id];S===void 0&&(g(y),S=u(y),s[y.id]=S,y.addEventListener("dispose",m));let M=E.program;n.updateUBOMapping(y,M);let b=e.render.frame;r[y.id]!==b&&(d(y),r[y.id]=b)}function u(y){let E=h();y.__bindingPointIndex=E;let S=i.createBuffer(),M=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let E=s[y.id],S=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,L=S.length;b<L;b++){let F=Array.isArray(S[b])?S[b]:[S[b]];for(let C=0,w=F.length;C<w;C++){let _=F[C];if(f(_,b,C,M)===!0){let v=_.__offset,T=Array.isArray(_.value)?_.value:[_.value],R=0;for(let P=0;P<T.length;P++){let I=T[P],A=x(I);typeof I=="number"||typeof I=="boolean"?(_.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,v+R,_.__data)):I.isMatrix3?(_.__data[0]=I.elements[0],_.__data[1]=I.elements[1],_.__data[2]=I.elements[2],_.__data[3]=0,_.__data[4]=I.elements[3],_.__data[5]=I.elements[4],_.__data[6]=I.elements[5],_.__data[7]=0,_.__data[8]=I.elements[6],_.__data[9]=I.elements[7],_.__data[10]=I.elements[8],_.__data[11]=0):(I.toArray(_.__data,R),R+=A.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,v,_.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,E,S,M){let b=y.value,L=E+"_"+S;if(M[L]===void 0)return typeof b=="number"||typeof b=="boolean"?M[L]=b:M[L]=b.clone(),!0;{let F=M[L];if(typeof b=="number"||typeof b=="boolean"){if(F!==b)return M[L]=b,!0}else if(F.equals(b)===!1)return F.copy(b),!0}return!1}function g(y){let E=y.uniforms,S=0,M=16;for(let L=0,F=E.length;L<F;L++){let C=Array.isArray(E[L])?E[L]:[E[L]];for(let w=0,_=C.length;w<_;w++){let v=C[w],T=Array.isArray(v.value)?v.value:[v.value];for(let R=0,P=T.length;R<P;R++){let I=T[R],A=x(I),U=S%M,B=U%A.boundary,k=U+B;S+=B,k!==0&&M-k<A.storage&&(S+=M-k),v.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),v.__offset=S,S+=A.storage}}}let b=S%M;return b>0&&(S+=M-b),y.__size=S,y.__cache={},this}function x(y){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),E}function m(y){let E=y.target;E.removeEventListener("dispose",m);let S=o.indexOf(E.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var vl=class{constructor(e={}){let{canvas:t=dd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,M=!1;this._outputColorSpace=yt;let b=0,L=0,F=null,C=-1,w=null,_=new Qe,v=new Qe,T=null,R=new Be(0),P=0,I=t.width,A=t.height,U=1,B=null,k=null,z=new Qe(0,0,I,A),G=new Qe(0,0,I,A),J=!1,W=new Rr,Y=!1,X=!1,$=new We,te=new V,he=new Qe,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Pe(){return F===null?U:1}let H=n;function fe(O,K){return t.getContext(O,K)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ye,!1),H===null){let K="webgl2";if(H=fe(K,O),H===null)throw fe(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let ae,oe,ne,ge,ce,de,Fe,Ve,N,D,q,Q,se,ee,Ee,le,we,Ae,ue,be,He,ke,Re,Je;function Z(){ae=new zx(H),ae.init(),ke=new xy(H,ae),oe=new Dx(H,ae,e,ke),ne=new my(H,ae),oe.reversedDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),ge=new Gx(H),ce=new ny,de=new gy(H,ae,ne,ce,oe,ke,ge),Fe=new Fx(S),Ve=new kx(S),N=new Jm(H),Re=new Px(H,N),D=new Hx(H,N,ge,Re),q=new Xx(H,D,N,ge),ue=new Wx(H,oe,de),le=new Ux(ce),Q=new ty(S,Fe,Ve,ae,oe,Re,le),se=new My(S,ce),ee=new sy,Ee=new hy(ae),Ae=new Ix(S,Fe,Ve,ne,q,f,c),we=new dy(S,q,oe),Je=new by(H,ge,oe,ne),be=new Lx(H,ae,ge),He=new Vx(H,ae,ge),ge.programs=Q.programs,S.capabilities=oe,S.extensions=ae,S.properties=ce,S.renderLists=ee,S.shadowMap=we,S.state=ne,S.info=ge}Z();let _e=new mu(S,H);this.xr=_e,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let O=ae.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=ae.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(O){O!==void 0&&(U=O,this.setSize(I,A,!1))},this.getSize=function(O){return O.set(I,A)},this.setSize=function(O,K,ie=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=O,A=K,t.width=Math.floor(O*U),t.height=Math.floor(K*U),ie===!0&&(t.style.width=O+"px",t.style.height=K+"px"),this.setViewport(0,0,O,K)},this.getDrawingBufferSize=function(O){return O.set(I*U,A*U).floor()},this.setDrawingBufferSize=function(O,K,ie){I=O,A=K,U=ie,t.width=Math.floor(O*ie),t.height=Math.floor(K*ie),this.setViewport(0,0,O,K)},this.getCurrentViewport=function(O){return O.copy(_)},this.getViewport=function(O){return O.copy(z)},this.setViewport=function(O,K,ie,re){O.isVector4?z.set(O.x,O.y,O.z,O.w):z.set(O,K,ie,re),ne.viewport(_.copy(z).multiplyScalar(U).round())},this.getScissor=function(O){return O.copy(G)},this.setScissor=function(O,K,ie,re){O.isVector4?G.set(O.x,O.y,O.z,O.w):G.set(O,K,ie,re),ne.scissor(v.copy(G).multiplyScalar(U).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(O){ne.setScissorTest(J=O)},this.setOpaqueSort=function(O){B=O},this.setTransparentSort=function(O){k=O},this.getClearColor=function(O){return O.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(O=!0,K=!0,ie=!0){let re=0;if(O){let j=!1;if(F!==null){let Me=F.texture.format;j=Me===Oc||Me===Bc||Me===Nc}if(j){let Me=F.texture.type,Le=Me===yi||Me===vs||Me===Dr||Me===Ur||Me===Dc||Me===Uc,ze=Ae.getClearColor(),Ne=Ae.getClearAlpha(),qe=ze.r,Ze=ze.g,Ge=ze.b;Le?(g[0]=qe,g[1]=Ze,g[2]=Ge,g[3]=Ne,H.clearBufferuiv(H.COLOR,0,g)):(x[0]=qe,x[1]=Ze,x[2]=Ge,x[3]=Ne,H.clearBufferiv(H.COLOR,0,x))}else re|=H.COLOR_BUFFER_BIT}K&&(re|=H.DEPTH_BUFFER_BIT),ie&&(re|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ae.dispose(),ee.dispose(),Ee.dispose(),ce.dispose(),Fe.dispose(),Ve.dispose(),q.dispose(),Re.dispose(),Je.dispose(),Q.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Jn),_e.removeEventListener("sessionend",so),$n.stop()};function Se(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let O=ge.autoReset,K=we.enabled,ie=we.autoUpdate,re=we.needsUpdate,j=we.type;Z(),ge.autoReset=O,we.enabled=K,we.autoUpdate=ie,we.needsUpdate=re,we.type=j}function ye(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function pe(O){let K=O.target;K.removeEventListener("dispose",pe),Oe(K)}function Oe(O){$e(O),ce.remove(O)}function $e(O){let K=ce.get(O).programs;K!==void 0&&(K.forEach(function(ie){Q.releaseProgram(ie)}),O.isShaderMaterial&&Q.releaseShaderCache(O))}this.renderBufferDirect=function(O,K,ie,re,j,Me){K===null&&(K=xe);let Le=j.isMesh&&j.matrixWorld.determinant()<0,ze=Qn(O,K,ie,re,j);ne.setMaterial(re,Le);let Ne=ie.index,qe=1;if(re.wireframe===!0){if(Ne=D.getWireframeAttribute(ie),Ne===void 0)return;qe=2}let Ze=ie.drawRange,Ge=ie.attributes.position,it=Ze.start*qe,dt=(Ze.start+Ze.count)*qe;Me!==null&&(it=Math.max(it,Me.start*qe),dt=Math.min(dt,(Me.start+Me.count)*qe)),Ne!==null?(it=Math.max(it,0),dt=Math.min(dt,Ne.count)):Ge!=null&&(it=Math.max(it,0),dt=Math.min(dt,Ge.count));let Ut=dt-it;if(Ut<0||Ut===1/0)return;Re.setup(j,re,ze,ie,Ne);let bt,pt=be;if(Ne!==null&&(bt=N.get(Ne),pt=He,pt.setIndex(bt)),j.isMesh)re.wireframe===!0?(ne.setLineWidth(re.wireframeLinewidth*Pe()),pt.setMode(H.LINES)):pt.setMode(H.TRIANGLES);else if(j.isLine){let Xe=re.linewidth;Xe===void 0&&(Xe=1),ne.setLineWidth(Xe*Pe()),j.isLineSegments?pt.setMode(H.LINES):j.isLineLoop?pt.setMode(H.LINE_LOOP):pt.setMode(H.LINE_STRIP)}else j.isPoints?pt.setMode(H.POINTS):j.isSprite&&pt.setMode(H.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))pt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Xe=j._multiDrawStarts,Ct=j._multiDrawCounts,ht=j._multiDrawCount,On=Ne?N.get(Ne).bytesPerElement:1,sr=ce.get(re).currentProgram.getUniforms();for(let kn=0;kn<ht;kn++)sr.setValue(H,"_gl_DrawID",kn),pt.render(Xe[kn]/On,Ct[kn])}else if(j.isInstancedMesh)pt.renderInstances(it,Ut,j.count);else if(ie.isInstancedBufferGeometry){let Xe=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ct=Math.min(ie.instanceCount,Xe);pt.renderInstances(it,Ut,Ct)}else pt.render(it,Ut)};function lt(O,K,ie){O.transparent===!0&&O.side===tn&&O.forceSinglePass===!1?(O.side=rn,O.needsUpdate=!0,Nn(O,K,ie),O.side=Vi,O.needsUpdate=!0,Nn(O,K,ie),O.side=tn):Nn(O,K,ie)}this.compile=function(O,K,ie=null){ie===null&&(ie=O),p=Ee.get(ie),p.init(K),E.push(p),ie.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),O!==ie&&O.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let re=new Set;return O.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Me=j.material;if(Me)if(Array.isArray(Me))for(let Le=0;Le<Me.length;Le++){let ze=Me[Le];lt(ze,ie,j),re.add(ze)}else lt(Me,ie,j),re.add(Me)}),p=E.pop(),re},this.compileAsync=function(O,K,ie=null){let re=this.compile(O,K,ie);return new Promise(j=>{function Me(){if(re.forEach(function(Le){ce.get(Le).currentProgram.isReady()&&re.delete(Le)}),re.size===0){j(O);return}setTimeout(Me,10)}ae.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let ot=null;function Zn(O){ot&&ot(O)}function Jn(){$n.stop()}function so(){$n.start()}let $n=new Wd;$n.setAnimationLoop(Zn),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(O){ot=O,_e.setAnimationLoop(O),O===null?$n.stop():$n.start()},_e.addEventListener("sessionstart",Jn),_e.addEventListener("sessionend",so),this.render=function(O,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(K),K=_e.getCamera()),O.isScene===!0&&O.onBeforeRender(S,O,K,F),p=Ee.get(O,E.length),p.init(K),E.push(p),$.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),W.setFromProjectionMatrix($,gi,K.reversedDepth),X=this.localClippingEnabled,Y=le.init(this.clippingPlanes,X),m=ee.get(O,y.length),m.init(),y.push(m),_e.enabled===!0&&_e.isPresenting===!0){let Me=S.xr.getDepthSensingMesh();Me!==null&&Bt(Me,K,-1/0,S.sortObjects)}Bt(O,K,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(B,k),ve=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,ve&&Ae.addToRenderList(m,O),this.info.render.frame++,Y===!0&&le.beginShadows();let ie=p.state.shadowsArray;we.render(ie,O,K),Y===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=m.opaque,j=m.transmissive;if(p.setupLights(),K.isArrayCamera){let Me=K.cameras;if(j.length>0)for(let Le=0,ze=Me.length;Le<ze;Le++){let Ne=Me[Le];Fn(re,j,O,Ne)}ve&&Ae.render(O);for(let Le=0,ze=Me.length;Le<ze;Le++){let Ne=Me[Le];Ot(m,O,Ne,Ne.viewport)}}else j.length>0&&Fn(re,j,O,K),ve&&Ae.render(O),Ot(m,O,K);F!==null&&L===0&&(de.updateMultisampleRenderTarget(F),de.updateRenderTargetMipmap(F)),O.isScene===!0&&O.onAfterRender(S,O,K),Re.resetDefaultState(),C=-1,w=null,E.pop(),E.length>0?(p=E[E.length-1],Y===!0&&le.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Bt(O,K,ie,re){if(O.visible===!1)return;if(O.layers.test(K.layers)){if(O.isGroup)ie=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(K);else if(O.isLight)p.pushLight(O),O.castShadow&&p.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||W.intersectsSprite(O)){re&&he.setFromMatrixPosition(O.matrixWorld).applyMatrix4($);let Le=q.update(O),ze=O.material;ze.visible&&m.push(O,Le,ze,ie,he.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||W.intersectsObject(O))){let Le=q.update(O),ze=O.material;if(re&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),he.copy(O.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),he.copy(Le.boundingSphere.center)),he.applyMatrix4(O.matrixWorld).applyMatrix4($)),Array.isArray(ze)){let Ne=Le.groups;for(let qe=0,Ze=Ne.length;qe<Ze;qe++){let Ge=Ne[qe],it=ze[Ge.materialIndex];it&&it.visible&&m.push(O,Le,it,ie,he.z,Ge)}}else ze.visible&&m.push(O,Le,ze,ie,he.z,null)}}let Me=O.children;for(let Le=0,ze=Me.length;Le<ze;Le++)Bt(Me[Le],K,ie,re)}function Ot(O,K,ie,re){let j=O.opaque,Me=O.transmissive,Le=O.transparent;p.setupLightsView(ie),Y===!0&&le.setGlobalState(S.clippingPlanes,ie),re&&ne.viewport(_.copy(re)),j.length>0&&Kn(j,K,ie),Me.length>0&&Kn(Me,K,ie),Le.length>0&&Kn(Le,K,ie),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Fn(O,K,ie,re){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[re.id]===void 0&&(p.state.transmissionRenderTarget[re.id]=new In(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Ii:yi,minFilter:At,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let Me=p.state.transmissionRenderTarget[re.id],Le=re.viewport||_;Me.setSize(Le.z*S.transmissionResolutionScale,Le.w*S.transmissionResolutionScale);let ze=S.getRenderTarget(),Ne=S.getActiveCubeFace(),qe=S.getActiveMipmapLevel();S.setRenderTarget(Me),S.getClearColor(R),P=S.getClearAlpha(),P<1&&S.setClearColor(16777215,.5),S.clear(),ve&&Ae.render(ie);let Ze=S.toneMapping;S.toneMapping=Ji;let Ge=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),p.setupLightsView(re),Y===!0&&le.setGlobalState(S.clippingPlanes,re),Kn(O,ie,re),de.updateMultisampleRenderTarget(Me),de.updateRenderTargetMipmap(Me),ae.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let dt=0,Ut=K.length;dt<Ut;dt++){let bt=K[dt],pt=bt.object,Xe=bt.geometry,Ct=bt.material,ht=bt.group;if(Ct.side===tn&&pt.layers.test(re.layers)){let On=Ct.side;Ct.side=rn,Ct.needsUpdate=!0,jn(pt,ie,re,Xe,Ct,ht),Ct.side=On,Ct.needsUpdate=!0,it=!0}}it===!0&&(de.updateMultisampleRenderTarget(Me),de.updateRenderTargetMipmap(Me))}S.setRenderTarget(ze,Ne,qe),S.setClearColor(R,P),Ge!==void 0&&(re.viewport=Ge),S.toneMapping=Ze}function Kn(O,K,ie){let re=K.isScene===!0?K.overrideMaterial:null;for(let j=0,Me=O.length;j<Me;j++){let Le=O[j],ze=Le.object,Ne=Le.geometry,qe=Le.group,Ze=Le.material;Ze.allowOverride===!0&&re!==null&&(Ze=re),ze.layers.test(ie.layers)&&jn(ze,K,ie,Ne,Ze,qe)}}function jn(O,K,ie,re,j,Me){O.onBeforeRender(S,K,ie,re,j,Me),O.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),j.onBeforeRender(S,K,ie,re,O,Me),j.transparent===!0&&j.side===tn&&j.forceSinglePass===!1?(j.side=rn,j.needsUpdate=!0,S.renderBufferDirect(ie,K,re,j,O,Me),j.side=Vi,j.needsUpdate=!0,S.renderBufferDirect(ie,K,re,j,O,Me),j.side=tn):S.renderBufferDirect(ie,K,re,j,O,Me),O.onAfterRender(S,K,ie,re,j,Me)}function Nn(O,K,ie){K.isScene!==!0&&(K=xe);let re=ce.get(O),j=p.state.lights,Me=p.state.shadowsArray,Le=j.state.version,ze=Q.getParameters(O,j.state,Me,K,ie),Ne=Q.getProgramCacheKey(ze),qe=re.programs;re.environment=O.isMeshStandardMaterial?K.environment:null,re.fog=K.fog,re.envMap=(O.isMeshStandardMaterial?Ve:Fe).get(O.envMap||re.environment),re.envMapRotation=re.environment!==null&&O.envMap===null?K.environmentRotation:O.envMapRotation,qe===void 0&&(O.addEventListener("dispose",pe),qe=new Map,re.programs=qe);let Ze=qe.get(Ne);if(Ze!==void 0){if(re.currentProgram===Ze&&re.lightsStateVersion===Le)return Ui(O,ze),Ze}else ze.uniforms=Q.getUniforms(O),O.onBeforeCompile(ze,S),Ze=Q.acquireProgram(ze,Ne),qe.set(Ne,Ze),re.uniforms=ze.uniforms;let Ge=re.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Ge.clippingPlanes=le.uniform),Ui(O,ze),re.needsLights=ro(O),re.lightsStateVersion=Le,re.needsLights&&(Ge.ambientLightColor.value=j.state.ambient,Ge.lightProbe.value=j.state.probe,Ge.directionalLights.value=j.state.directional,Ge.directionalLightShadows.value=j.state.directionalShadow,Ge.spotLights.value=j.state.spot,Ge.spotLightShadows.value=j.state.spotShadow,Ge.rectAreaLights.value=j.state.rectArea,Ge.ltc_1.value=j.state.rectAreaLTC1,Ge.ltc_2.value=j.state.rectAreaLTC2,Ge.pointLights.value=j.state.point,Ge.pointLightShadows.value=j.state.pointShadow,Ge.hemisphereLights.value=j.state.hemi,Ge.directionalShadowMap.value=j.state.directionalShadowMap,Ge.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ge.spotShadowMap.value=j.state.spotShadowMap,Ge.spotLightMatrix.value=j.state.spotLightMatrix,Ge.spotLightMap.value=j.state.spotLightMap,Ge.pointShadowMap.value=j.state.pointShadowMap,Ge.pointShadowMatrix.value=j.state.pointShadowMatrix),re.currentProgram=Ze,re.uniformsList=null,Ze}function Ti(O){if(O.uniformsList===null){let K=O.currentProgram.getUniforms();O.uniformsList=Or.seqWithValue(K.seq,O.uniforms)}return O.uniformsList}function Ui(O,K){let ie=ce.get(O);ie.outputColorSpace=K.outputColorSpace,ie.batching=K.batching,ie.batchingColor=K.batchingColor,ie.instancing=K.instancing,ie.instancingColor=K.instancingColor,ie.instancingMorph=K.instancingMorph,ie.skinning=K.skinning,ie.morphTargets=K.morphTargets,ie.morphNormals=K.morphNormals,ie.morphColors=K.morphColors,ie.morphTargetsCount=K.morphTargetsCount,ie.numClippingPlanes=K.numClippingPlanes,ie.numIntersection=K.numClipIntersection,ie.vertexAlphas=K.vertexAlphas,ie.vertexTangents=K.vertexTangents,ie.toneMapping=K.toneMapping}function Qn(O,K,ie,re,j){K.isScene!==!0&&(K=xe),de.resetTextureUnits();let Me=K.fog,Le=re.isMeshStandardMaterial?K.environment:null,ze=F===null?S.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Us,Ne=(re.isMeshStandardMaterial?Ve:Fe).get(re.envMap||Le),qe=re.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Ze=!!ie.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ge=!!ie.morphAttributes.position,it=!!ie.morphAttributes.normal,dt=!!ie.morphAttributes.color,Ut=Ji;re.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ut=S.toneMapping);let bt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,pt=bt!==void 0?bt.length:0,Xe=ce.get(re),Ct=p.state.lights;if(Y===!0&&(X===!0||O!==w)){let Mn=O===w&&re.id===C;le.setState(re,O,Mn)}let ht=!1;re.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Ct.state.version||Xe.outputColorSpace!==ze||j.isBatchedMesh&&Xe.batching===!1||!j.isBatchedMesh&&Xe.batching===!0||j.isBatchedMesh&&Xe.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Xe.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Xe.instancing===!1||!j.isInstancedMesh&&Xe.instancing===!0||j.isSkinnedMesh&&Xe.skinning===!1||!j.isSkinnedMesh&&Xe.skinning===!0||j.isInstancedMesh&&Xe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Xe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Xe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Xe.instancingMorph===!1&&j.morphTexture!==null||Xe.envMap!==Ne||re.fog===!0&&Xe.fog!==Me||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==le.numPlanes||Xe.numIntersection!==le.numIntersection)||Xe.vertexAlphas!==qe||Xe.vertexTangents!==Ze||Xe.morphTargets!==Ge||Xe.morphNormals!==it||Xe.morphColors!==dt||Xe.toneMapping!==Ut||Xe.morphTargetsCount!==pt)&&(ht=!0):(ht=!0,Xe.__version=re.version);let On=Xe.currentProgram;ht===!0&&(On=Nn(re,K,j));let sr=!1,kn=!1,oo=!1,It=On.getUniforms(),ei=Xe.uniforms;if(ne.useProgram(On.program)&&(sr=!0,kn=!0,oo=!0),re.id!==C&&(C=re.id,kn=!0),sr||w!==O){ne.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),It.setValue(H,"projectionMatrix",O.projectionMatrix),It.setValue(H,"viewMatrix",O.matrixWorldInverse);let Rn=It.map.cameraPosition;Rn!==void 0&&Rn.setValue(H,te.setFromMatrixPosition(O.matrixWorld)),oe.logarithmicDepthBuffer&&It.setValue(H,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&It.setValue(H,"isOrthographic",O.isOrthographicCamera===!0),w!==O&&(w=O,kn=!0,oo=!0)}if(j.isSkinnedMesh){It.setOptional(H,j,"bindMatrix"),It.setOptional(H,j,"bindMatrixInverse");let Mn=j.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),It.setValue(H,"boneTexture",Mn.boneTexture,de))}j.isBatchedMesh&&(It.setOptional(H,j,"batchingTexture"),It.setValue(H,"batchingTexture",j._matricesTexture,de),It.setOptional(H,j,"batchingIdTexture"),It.setValue(H,"batchingIdTexture",j._indirectTexture,de),It.setOptional(H,j,"batchingColorTexture"),j._colorsTexture!==null&&It.setValue(H,"batchingColorTexture",j._colorsTexture,de));let ti=ie.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&ue.update(j,ie,On),(kn||Xe.receiveShadow!==j.receiveShadow)&&(Xe.receiveShadow=j.receiveShadow,It.setValue(H,"receiveShadow",j.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(ei.envMap.value=Ne,ei.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&K.environment!==null&&(ei.envMapIntensity.value=K.environmentIntensity),kn&&(It.setValue(H,"toneMappingExposure",S.toneMappingExposure),Xe.needsLights&&Bn(ei,oo),Me&&re.fog===!0&&se.refreshFogUniforms(ei,Me),se.refreshMaterialUniforms(ei,re,U,A,p.state.transmissionRenderTarget[O.id]),Or.upload(H,Ti(Xe),ei,de)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Or.upload(H,Ti(Xe),ei,de),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&It.setValue(H,"center",j.center),It.setValue(H,"modelViewMatrix",j.modelViewMatrix),It.setValue(H,"normalMatrix",j.normalMatrix),It.setValue(H,"modelMatrix",j.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let Mn=re.uniformsGroups;for(let Rn=0,Zl=Mn.length;Rn<Zl;Rn++){let Ss=Mn[Rn];Je.update(Ss,On),Je.bind(Ss,On)}}return On}function Bn(O,K){O.ambientLightColor.needsUpdate=K,O.lightProbe.needsUpdate=K,O.directionalLights.needsUpdate=K,O.directionalLightShadows.needsUpdate=K,O.pointLights.needsUpdate=K,O.pointLightShadows.needsUpdate=K,O.spotLights.needsUpdate=K,O.spotLightShadows.needsUpdate=K,O.rectAreaLights.needsUpdate=K,O.hemisphereLights.needsUpdate=K}function ro(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(O,K,ie){let re=ce.get(O);re.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),ce.get(O.texture).__webglTexture=K,ce.get(O.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ie,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,K){let ie=ce.get(O);ie.__webglFramebuffer=K,ie.__useDefaultFramebuffer=K===void 0};let ba=H.createFramebuffer();this.setRenderTarget=function(O,K=0,ie=0){F=O,b=K,L=ie;let re=!0,j=null,Me=!1,Le=!1;if(O){let Ne=ce.get(O);if(Ne.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(H.FRAMEBUFFER,null),re=!1;else if(Ne.__webglFramebuffer===void 0)de.setupRenderTarget(O);else if(Ne.__hasExternalTextures)de.rebindTextures(O,ce.get(O.texture).__webglTexture,ce.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Ge=O.depthTexture;if(Ne.__boundDepthTexture!==Ge){if(Ge!==null&&ce.has(Ge)&&(O.width!==Ge.image.width||O.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(O)}}let qe=O.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Le=!0);let Ze=ce.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Ze[K])?j=Ze[K][ie]:j=Ze[K],Me=!0):O.samples>0&&de.useMultisampledRTT(O)===!1?j=ce.get(O).__webglMultisampledFramebuffer:Array.isArray(Ze)?j=Ze[ie]:j=Ze,_.copy(O.viewport),v.copy(O.scissor),T=O.scissorTest}else _.copy(z).multiplyScalar(U).floor(),v.copy(G).multiplyScalar(U).floor(),T=J;if(ie!==0&&(j=ba),ne.bindFramebuffer(H.FRAMEBUFFER,j)&&re&&ne.drawBuffers(O,j),ne.viewport(_),ne.scissor(v),ne.setScissorTest(T),Me){let Ne=ce.get(O.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ne.__webglTexture,ie)}else if(Le){let Ne=K;for(let qe=0;qe<O.textures.length;qe++){let Ze=ce.get(O.textures[qe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+qe,Ze.__webglTexture,ie,Ne)}}else if(O!==null&&ie!==0){let Ne=ce.get(O.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ne.__webglTexture,ie)}C=-1},this.readRenderTargetPixels=function(O,K,ie,re,j,Me,Le,ze=0){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=ce.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne){ne.bindFramebuffer(H.FRAMEBUFFER,Ne);try{let qe=O.textures[ze],Ze=qe.format,Ge=qe.type;if(!oe.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=O.width-re&&ie>=0&&ie<=O.height-j&&(O.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ze),H.readPixels(K,ie,re,j,ke.convert(Ze),ke.convert(Ge),Me))}finally{let qe=F!==null?ce.get(F).__webglFramebuffer:null;ne.bindFramebuffer(H.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(O,K,ie,re,j,Me,Le,ze=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=ce.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne)if(K>=0&&K<=O.width-re&&ie>=0&&ie<=O.height-j){ne.bindFramebuffer(H.FRAMEBUFFER,Ne);let qe=O.textures[ze],Ze=qe.format,Ge=qe.type;if(!oe.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,it),H.bufferData(H.PIXEL_PACK_BUFFER,Me.byteLength,H.STREAM_READ),O.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ze),H.readPixels(K,ie,re,j,ke.convert(Ze),ke.convert(Ge),0);let dt=F!==null?ce.get(F).__webglFramebuffer:null;ne.bindFramebuffer(H.FRAMEBUFFER,dt);let Ut=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await pd(H,Ut,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,it),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Me),H.deleteBuffer(it),H.deleteSync(Ut),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,K=null,ie=0){let re=Math.pow(2,-ie),j=Math.floor(O.image.width*re),Me=Math.floor(O.image.height*re),Le=K!==null?K.x:0,ze=K!==null?K.y:0;de.setTexture2D(O,0),H.copyTexSubImage2D(H.TEXTURE_2D,ie,0,0,Le,ze,j,Me),ne.unbindTexture()};let Ea=H.createFramebuffer(),g0=H.createFramebuffer();this.copyTextureToTexture=function(O,K,ie=null,re=null,j=0,Me=null){Me===null&&(j!==0?(br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=j,j=0):Me=0);let Le,ze,Ne,qe,Ze,Ge,it,dt,Ut,bt=O.isCompressedTexture?O.mipmaps[Me]:O.image;if(ie!==null)Le=ie.max.x-ie.min.x,ze=ie.max.y-ie.min.y,Ne=ie.isBox3?ie.max.z-ie.min.z:1,qe=ie.min.x,Ze=ie.min.y,Ge=ie.isBox3?ie.min.z:0;else{let ti=Math.pow(2,-j);Le=Math.floor(bt.width*ti),ze=Math.floor(bt.height*ti),O.isDataArrayTexture?Ne=bt.depth:O.isData3DTexture?Ne=Math.floor(bt.depth*ti):Ne=1,qe=0,Ze=0,Ge=0}re!==null?(it=re.x,dt=re.y,Ut=re.z):(it=0,dt=0,Ut=0);let pt=ke.convert(K.format),Xe=ke.convert(K.type),Ct;K.isData3DTexture?(de.setTexture3D(K,0),Ct=H.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(de.setTexture2DArray(K,0),Ct=H.TEXTURE_2D_ARRAY):(de.setTexture2D(K,0),Ct=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,K.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,K.unpackAlignment);let ht=H.getParameter(H.UNPACK_ROW_LENGTH),On=H.getParameter(H.UNPACK_IMAGE_HEIGHT),sr=H.getParameter(H.UNPACK_SKIP_PIXELS),kn=H.getParameter(H.UNPACK_SKIP_ROWS),oo=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,bt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,bt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,qe),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ze),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ge);let It=O.isDataArrayTexture||O.isData3DTexture,ei=K.isDataArrayTexture||K.isData3DTexture;if(O.isDepthTexture){let ti=ce.get(O),Mn=ce.get(K),Rn=ce.get(ti.__renderTarget),Zl=ce.get(Mn.__renderTarget);ne.bindFramebuffer(H.READ_FRAMEBUFFER,Rn.__webglFramebuffer),ne.bindFramebuffer(H.DRAW_FRAMEBUFFER,Zl.__webglFramebuffer);for(let Ss=0;Ss<Ne;Ss++)It&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ce.get(O).__webglTexture,j,Ge+Ss),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ce.get(K).__webglTexture,Me,Ut+Ss)),H.blitFramebuffer(qe,Ze,Le,ze,it,dt,Le,ze,H.DEPTH_BUFFER_BIT,H.NEAREST);ne.bindFramebuffer(H.READ_FRAMEBUFFER,null),ne.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(j!==0||O.isRenderTargetTexture||ce.has(O)){let ti=ce.get(O),Mn=ce.get(K);ne.bindFramebuffer(H.READ_FRAMEBUFFER,Ea),ne.bindFramebuffer(H.DRAW_FRAMEBUFFER,g0);for(let Rn=0;Rn<Ne;Rn++)It?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ti.__webglTexture,j,Ge+Rn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ti.__webglTexture,j),ei?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mn.__webglTexture,Me,Ut+Rn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Mn.__webglTexture,Me),j!==0?H.blitFramebuffer(qe,Ze,Le,ze,it,dt,Le,ze,H.COLOR_BUFFER_BIT,H.NEAREST):ei?H.copyTexSubImage3D(Ct,Me,it,dt,Ut+Rn,qe,Ze,Le,ze):H.copyTexSubImage2D(Ct,Me,it,dt,qe,Ze,Le,ze);ne.bindFramebuffer(H.READ_FRAMEBUFFER,null),ne.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ei?O.isDataTexture||O.isData3DTexture?H.texSubImage3D(Ct,Me,it,dt,Ut,Le,ze,Ne,pt,Xe,bt.data):K.isCompressedArrayTexture?H.compressedTexSubImage3D(Ct,Me,it,dt,Ut,Le,ze,Ne,pt,bt.data):H.texSubImage3D(Ct,Me,it,dt,Ut,Le,ze,Ne,pt,Xe,bt):O.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Me,it,dt,Le,ze,pt,Xe,bt.data):O.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Me,it,dt,bt.width,bt.height,pt,bt.data):H.texSubImage2D(H.TEXTURE_2D,Me,it,dt,Le,ze,pt,Xe,bt);H.pixelStorei(H.UNPACK_ROW_LENGTH,ht),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,On),H.pixelStorei(H.UNPACK_SKIP_PIXELS,sr),H.pixelStorei(H.UNPACK_SKIP_ROWS,kn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,oo),Me===0&&K.generateMipmaps&&H.generateMipmap(Ct),ne.unbindTexture()},this.initRenderTarget=function(O){ce.get(O).__webglFramebuffer===void 0&&de.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?de.setTextureCube(O,0):O.isData3DTexture?de.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?de.setTexture2DArray(O,0):de.setTexture2D(O,0),ne.unbindTexture()},this.resetState=function(){b=0,L=0,F=null,ne.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};function Ey(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=71261;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=u=>u*u*(3-2*u),o=u=>Math.min(255,Math.max(0,Math.round(u*255))),a=new Float32Array(512),c=new Uint16Array(512);for(let u=4,h=.23;u<=512;u*=2,h*=.74){let d=new Float32Array(u*u);for(let f=0;f<d.length;++f)d[f]=s()*2-1;for(let f=0;f<512;++f){let g=f*u/512;c[f]=Math.floor(g),a[f]=r(g-c[f])}for(let f=0;f<512;++f){let g=c[f]*u,x=(g+u)%d.length,m=a[f];for(let p=0;p<512;++p){let y=c[p],E=y+1&u-1,S=a[p],M=d[g+y]*(1-S)+d[g+E]*S,b=d[x+y]*(1-S)+d[x+E]*S;e[f*512+p]+=h*(M+(b-M)*m)}}}for(let u=0;u<e.length;++u){t[u*4]=o(e[u]+.5);let h=u+41&511,d=Math.floor(u/512)+173&511;t[u*4+1]=o(e[d*512+h]+.5),t[u*4+2]=o(s()),t[u*4+3]=o(s())}let l=new zt(t,512,512);return l.wrapS=l.wrapT=_t,l.magFilter=mt,l.minFilter=At,l.generateMipmaps=!0,l.needsUpdate=!0,l}var Sy=`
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
`;function _l(i){let e={weather:{value:Ey()},seconds:{value:0}},t=new Ce(new St(2,2),new Mt({uniforms:e,vertexShader:Sy,fragmentShader:wy,depthWrite:!1}));return t.name="Orbital sunrise",t.frustumCulled=!1,t.renderOrder=1e3,i.add(t),{update(n){Number.isFinite(n)&&(e.seconds.value=n)}}}function Gt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ye,l=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Jd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let g=Jd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Jd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new st(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){let x=u.getComponent(d,g);a.setComponent(d+h,g,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var Ki=Math.PI*2,Hr=461329,sa=1579814,xu=662328,Ml=1127786,xn=15115087,Mi=16764291,_i=9391138,ia=4275002,bl=2301730,ra=15125937;function Js(i){let e=new Map;function t(c,l,u,h=0,d=0,f=0){let g=u.index?u.toNonIndexed():u;g.translate(h,d,f);let x=g.attributes.position,m=new Be(l),p=new Float32Array(x.count*3),y=new Float32Array(x.count*2);for(let E=0;E<x.count;E++)m.toArray(p,3*E),y[E*2]=(x.getX(E)+x.getZ(E)*.38)/95,y[E*2+1]=(x.getY(E)+x.getZ(E)*.19)/95;g.setAttribute("color",new st(p,3)),g.setAttribute("uv",new st(y,2)),e.has(c)||e.set(c,[]),e.get(c).push(g)}function n(c,l,u,h,d,f){let g=new Ft(u.map(([x,m])=>new me(x,m)));t(c,l,new jt(g,{depth:d,bevelEnabled:f>0,bevelSegments:3,bevelThickness:f,bevelSize:f}),0,0,h-d-f)}function s(c,l,u,h,d=8){let f=new Pn(u.map(g=>new V(...g)));t(c,l,new Gn(f,(u.length-1)*5,h,d))}function r(c,l,u,h,d,f,g,x=f,m=40){let p=new gt(f,x,g,m).rotateX(Math.PI/2);t(c,l,p,u,h,d-g/2)}function o(c,l,u,h,d,f,g){t(c,l,new en(f,g,8,f>25?56:28),u,h,d)}function a(c=!1){for(let[l,u]of e){let h=Gt(u),d=new Ce(h,l);if(i.add(d),c){let f=d.clone();f.scale.x=-1,i.add(f)}}e.clear()}return{cast:t,plate:n,wire:s,disc:r,rim:o,finish:a}}function Kd(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d");if(!n)throw new Error("Cockpit instruments require Canvas 2D.");e(n);let s=new sn(t);return s.colorSpace=yt,s.anisotropy=4,s}function Ty(){let i=Kd(256,t=>{let n=t.createImageData(256,256),s=314;for(let r=0;r<n.data.length;r+=4){s=Math.imul(s,1664525)+1013904223>>>0;let o=209+(s>>>27)+((r/4+(r>>10))%5<2?15:0);n.data[r]=n.data[r+1]=n.data[r+2]=o,n.data[r+3]=255}t.putImageData(n,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let r=0;r<=256;r+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*Ki/16,l=a%2?22:32;t.lineTo(r+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});i.wrapS=i.wrapT=_t;let e=(t,n,s)=>new je({vertexColors:!0,metalness:t,roughness:n,...s});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:i}),glove:e(.05,.71,{map:i,bumpMap:i,bumpScale:.0011}),edge:new ut({vertexColors:!0,color:new Be(1.6,1.6,1.6)}),lamp:new ut({vertexColors:!0})}}function jd(i,e,t,n,s,r,o){for(let a=0;a<2;a++){let c=[];for(let u=0;u<8;u++){let h=u*Ki/8,d=h+(a?1:-1)*Ki/16,f=r*(u%2?.74:1),g=[f*Math.cos(h),f*Math.sin(h),0],x=[r*.29*Math.cos(d),r*.29*Math.sin(d),.4];c.push(0,0,r*.26,...a?g:x,...a?x:g)}let l=new Ye;l.setAttribute("position",new Te(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),i.cast(e,a?Mi:xn,l,t,n,s)}}function Ay(i,{metal:e,shell:t,edge:n}){let s=Js(i),r=x=>[...x.slice(1).reverse().map(([m,p])=>[-m,p]),...x],o=x=>new Ns(r(x).map(([m,p])=>new me(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[x,m,p,y]of[[a,-27,xu,7],[c,-15,ra,7]]){let E=o(x);s.plate(t,p,[...E,[-E[0][0],-1500],[E[0][0],-1500]],m,16,y)}let u=o(c).map(([x,m])=>[x*.944,m-12]);s.plate(t,sa,[...u,[980,-1300],[-980,-1300]],0,21,5);let h=o(l).map(([x,m])=>[x*.94,m-3]);s.plate(t,395535,[...h,[840,-1250],[-840,-1250]],6,10,3);for(let[x,m,p,y,E,S]of[[a,0,-22,10,Hr,t],[a,4,-14,2.7,Mi,e],[a,6,-12,.95,9951231,n],[a,-5,-13,2.3,_i,e],[c,3,-9,3.4,xn,e],[c,5,-7,1.25,Mi,e],[l,4,6,4,sa,e],[l,0,9,1.1,_i,e]])s.wire(S,E,r(x).map(([M,b])=>[M,b+m,p]),y);s.wire(e,xn,r(c).map(([x,m])=>[.944*x,m-12,2]),2.4),s.finish();let d=Js(i),f=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];d.plate(t,xu,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[x,m,p,y,E]of[[24,-29,25,sa,t],[15,-14,13,_i,e],[10,-8,8,ra,t],[1,-5,3,Mi,e],[0,-2,1,10344186,n],[20,-4,2,xn,e],[39,-9,4,_i,e]])d.wire(E,y,f.map(([S,M],b)=>[S+x*Math.min(1,b/3),M,m-(b===0?32:0)]),p);d.wire(e,_i,g.map(([x,m])=>[x+18,m,-17]),12),d.wire(e,Mi,g.map(([x,m])=>[x+16,m,-6]),3),d.wire(e,xn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),d.disc(e,xn,702,-71,0,4,8,5,12),d.finish(!0)}function $d(i){let e=i==="attitude",t=i==="trim",n=Kd(512,s=>{s.translate(256,256);let r=s.createRadialGradient(0,0,3,0,0,256);if(r.addColorStop(0,e?"#ffc36a":"#20334a"),r.addColorStop(.24,e?"#6ab6e0":"#182c44"),r.addColorStop(.7,e?"#17497d":"#101929"),r.addColorStop(1,"#03050a"),s.fillStyle=r,s.fillRect(-256,-256,512,512),e){let c=s.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),s.fillStyle=c,s.fillRect(-256,0,512,256),s.fillStyle="#ffc466",s.fillRect(-256,-4,512,8),s.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let u=l%2?34:74;s.fillRect(-u/2,52*l,u,3)}}if(t){s.strokeStyle="#ffab40",s.lineWidth=17,s.shadowBlur=20,s.shadowColor="#fa661c",s.beginPath(),s.arc(0,6,148,Math.PI,Ki),s.stroke(),s.fillStyle="#ffcc74",s.fillRect(-208,5,416,9),s.beginPath(),s.moveTo(0,24),s.lineTo(-48,122),s.lineTo(0,99),s.lineTo(48,122),s.fill();return}let o=e?36:60;s.textAlign="center",s.textBaseline="middle",s.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*Ki/o,u=c%(e?3:5)===0;!e&&c>25&&c<35||(s.fillStyle=u?"#ffd486":"#d99b50",s.save(),s.rotate(l),s.fillRect(u?-3:-1.5,-238,u?6:3,u?31:13),s.restore(),!e&&u&&s.fillText(String((c+25)%60/5*(i==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(s.font="bold 26px monospace",s.fillStyle="#e0ad66",s.fillText(i==="brake"?"BRK %":"G",0,126));let a=s.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),s.fillStyle=a,s.fillRect(-256,-256,512,512)});return new ut({map:n,color:new Be(1.65,1.65,1.65)})}function Ry(i,{metal:e,shell:t,edge:n,lamp:s}){let r=Js(i),o=$d("trim");function a(p,y,E,S){r.disc(t,Hr,y,E,7,S+7,9,S+10),r.disc(e,_i,y,E,12,S+4,6,S+7),r.rim(e,Mi,y,E,12,S+3,2.3),r.rim(e,Hr,y,E,13,S,1.55);let M=new Ce(new Fs(S,64),p==="trim"?o:$d(p));return M.position.set(y,E,12.5),i.add(M),M}let c=a("attitude",0,-206,61);r.wire(n,16297536,[[-55,-206,14],[55,-206,14]],1.45),r.plate(n,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),r.plate(e,xn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),u=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let y of[76,217])for(let E of[y===76?-155:-172,-265])r.disc(e,_i,p*y,E,5,4.3,5,5,12),r.disc(e,Hr,p*y,E,5.4,2,1,2,6)}r.finish();let h=new ct,d=Js(h);d.plate(n,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),d.disc(e,Mi,0,0,4,4,3,5,16),d.finish();let f=h.clone();h.position.copy(l.position),f.position.copy(u.position),i.add(h,f);let g=Js(i),x=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,_i,x,12,18,5),g.plate(e,Mi,x,14,5,3),g.plate(t,sa,x,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,xn,m,12,16,5),g.plate(t,Ml,m,14,4,2);for(let p=0;p<3;p++){let y=364+28*p;g.disc(e,Hr,y,-313,19,12,4,13,24),g.rim(e,xn,y,-313,19,9.5,1.8),g.cast(s,16777215,new Qt(8,16,10).scale(1,1,.49),y,-313,19)}for(let[p,y,E]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,Hr,p,y,E+2,20,3,21),g.disc(e,_i,p,y,E+12,16,10,18);for(let S=0;S<20;S++){let M=Ki*S/20;g.cast(e,xn,new rt(1.6,1.6,9).rotateZ(M),p+16.6*Math.cos(M),y+16.6*Math.sin(M),E+7)}g.rim(e,Mi,p,y,E+12,15.5,1.4),g.disc(e,xn,p,y,E+12.5,14.3,2),g.wire(e,_i,[[p-5,y+12,E+13],[p-2,y+5,E+13]],1)}return g.finish(!0),{needle:h,second:f,horizon:c}}function Cy(i,{glove:e,metal:t}){let n=new V(278,42,10),s=new V(.61,-.51,.67).normalize(),r=new V(-.46,.65,.86).projectOnPlane(s).normalize(),o=new V().crossVectors(s,r),a=new We().makeBasis(o,s,r).setPosition(n),c=(m,p,y=0)=>new V(Math.sin(y)*p,m,Math.cos(y)*p).applyMatrix4(a);function l(m,p,y,E=0,S=Ki){let M=y.map(([L,F])=>new me(F,L)),b=new Yi(M,Math.ceil(32*S/Ki),E,S);i.cast(m,p,b.applyMatrix4(a))}let u=(m,p,y)=>i.wire(t,xn,m.map(([E,S])=>c(E,S,p).toArray()),y,6);l(e,ia,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let d=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,ra,d,-.44,.97);for(let m of[-.44,.53])u(d,m,1.25);l(e,ra,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,xu,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])l(t,xn,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let f=c(103,50.5);jd(i,t,f.x,f.y,f.z,14,new Vt().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,g);for(let m of[-.4,-.32])u(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,y=213+m*4,E=[12.8,13,12.2,10.5][m],S=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[y+5,p-1,-22],[y,p-4,-7],[y+4,p-8,7]];i.wire(e,bl,S,E,12),i.cast(e,ia,new Qt(E,12,8).scale(1,.98,1.2),...S[5]),i.wire(e,ia,S.slice(1,5),E+.7,10)}let x=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];i.wire(e,bl,x,16,14),i.wire(e,ia,x.slice(1,4),17.2,14),i.cast(e,ia,new Qt(15.9,16,12),...x[4]),i.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function Iy(i,e){let{shell:t,glove:n,metal:s}=e,r=Js(i);r.plate(t,sa,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),r.disc(s,_i,0,0,7,59,41,56),r.disc(t,Ml,0,0,21,51,15,60),r.rim(s,xn,0,0,21,48.5,4.4),r.disc(n,bl,0,0,22,44,6),r.rim(s,Mi,0,0,22,43,1.3),jd(r,s,0,0,23,32),r.finish();let o=Js(i),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(n,bl,a,2,20,9),o.plate(s,xn,a,8,5,5),o.plate(t,Ml,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(s,xn,c,13,3,3),o.plate(n,7558212,c,15,3,1),o.wire(n,ra,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(s,Mi,new Qt(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,Ml,new Qt(20,24,12).scale(1,.42,.76),234,98,-2),Cy(o,e),o.finish(!0)}function Qd(i){let e=new ct;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new ct;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let n=Ty();Ay(e,n);let s=Ry(e,n);Iy(t,n),i.add(e);function r(o,a,c){let l=wt.clamp(a,-1,1);t.rotation.z=-.245*l,s.horizon.rotation.z=.38*l,s.needle.rotation.z=(c?-1:1)*Ki*25/60,s.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?n.lamp.color.setRGB(5.6,2.25,.32):n.lamp.color.setRGB(.95,.23,.012)}return r(0,0,!1),{update:r}}var Vr=Math.PI*2,aa=(i,e,t)=>new V(i,e,t),ji=(i,e=.54,t=.31)=>new je({color:i,metalness:e,roughness:t}),oa=i=>new ut({color:i,toneMapped:!1}),vu=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function ca(i,e){let t=e<.5?0:3,n=e*2-t/3,s=1-n;return s*s*s*i[t]+3*s*n*(s*i[t+1]+n*i[t+2])+n*n*n*i[t+3]}function Py(i,e,t){let[n,s,r]=vu[e],o=[],a=[],c=[],l=[],u=t?[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0]:Array.from({length:11},(x,m)=>m/10),h=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053],d=t?24:40,f=u.length-1;for(let x=0;x<=d;x++){let m=x/d,p=ca(n,m),y=ca(s,m),E=ca(r,m),S=-.155-.042*e-.115*Math.sin(m*Math.PI)+.235*m*m;for(let M=0;M<=f;M++){let b=u[M],L=M>10?-.16:.24,F=(y-E)*(L*Math.sin(Math.PI*b)-.11*b);t&&new Be(h[M]).toArray(l,l.length);let C=o.length/3;if(o.push(i*p,wt.lerp(y,E,b),S+F),a.push(m,b),x<d&&M<f){let w=C+f+1;c.push(C,C+1,w,w,C+1,w+1)}}}let g=new Ye;return g.setAttribute("position",new Te(o,3)),g.setAttribute("uv",new Te(a,2)),t&&g.setAttribute("color",new Te(l,3)),g.setIndex(c),g.computeVertexNormals(),g}function Ly(){return new Mt({transparent:!0,depthWrite:!1,side:tn,forceSinglePass:!0,vertexShader:`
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
      }`})}function Dy(i,e,t,n){let o=[0,.015,.035,.09,.47,.85,.97,1],a=[2169888,16171393,10717554,5392726,9993833,11834488,6706509,1580843],c=new st(new Float32Array(120*o.length*3),3);c.setUsage(ta);let l=[],u=[];for(let x=0;x<8;x++)for(let m=0;m<=14;m++)for(let p=0;p<o.length;p++){let y=l.length/3,E=y+o.length,S=new Be(a[p]).multiplyScalar(.62+.38*Math.sin(Math.PI*m/14));l.push(S.r,S.g,S.b),m<14&&p<o.length-1&&u.push(y,E,y+1,y+1,E,E+1)}let h=new Ye;h.setIndex(u),h.setAttribute("position",c),h.setAttribute("color",new Te(l,3)),h.boundingSphere=new pn(aa(0,0,0),.36);let d=ji(16777215,.61,.37);d.side=tn,d.vertexColors=!0;let f=new Ce(h,d);f.position.set(e,t,.099),i.add(f);let g=0;return(x,m)=>{if(g===x)return;g=!g||Math.abs(x-g)<3e-4?x:wt.lerp(g,x,m);let p=0;for(let y=0;y<8;y++)for(let E=0;E<=14;E++){let S=wt.lerp(g,.34,E/14),M=n*(2.5*(S-g)+.65*(S-.34));for(let b of o){let L=M+(y+b)*Vr/8;c.setXYZ(p++,S*Math.cos(L),S*Math.sin(L),.026*S*Math.sin(b*Math.PI))}}c.needsUpdate=!0,h.computeVertexNormals()}}function Uy(){let i=[];for(let e of[-1,1])vu.forEach(([t,n],s)=>{let r=s<3?3:2;for(let o=0;o<r;o++){let a=.5+.44*(r===1?1:o/(r-1)),c=-.155-.042*s-.115*Math.sin(a*Math.PI)+.235*a*a;i.push({x:e*ca(t,a),y:ca(n,a),z:c-1.6,sign:e,feather:s,t:a})}});return i}function El(i,{exterior:e=!1}={}){let t=new ct;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,i.add(t);let n=ji(15050586,.64,.25),s=ji(16766352,.57,.24),r=ji(861258,.38),o=ji(730197,.29,.23),a=e?new je({vertexColors:!0,side:tn,metalness:.39,roughness:.3}):Ly(),c=ji(11033639,.64,.27),l=ji(2372426),u=ji(530216),h=ji(12364945,.45),d=oa(9304319),f=oa(16759637),g=oa(4959187),x=new Map;function m(w,_,v,T,R,P=0,I=0){_.rotateX(I).rotateZ(P).translate(v,T,R),x.has(w)||x.set(w,[]),_.index||_.setIndex(Array.from({length:_.attributes.position.count},(A,U)=>U)),x.get(w).push(_)}let p=(w,_,v,T,...R)=>m(w,new rt(_,v,T),...R),y=(w,_,v,T,R,P,I=!1)=>m(w,new en(_,v,6,_>.5?96:_>.2?64:20),T,R,P,0,I?Math.PI/2:0),E=(w,_,v,T)=>m(w,new gt(_,_,v,128),0,T,0);function S(w,_,v){let T=new Pn(_);m(w,new Gn(T,Math.max(4,_.length),v,5,!1),0,0,0)}function M(w,_,v,T,R){m(w,new jt(_,{depth:T,bevelEnabled:R>0,bevelSegments:2,bevelThickness:R,bevelSize:R}),0,0,v)}if(!e){E(u,1.6,.085,.0425),E(n,1.571,.025,.095),E(l,1.54,.188,.201),E(n,1.552,.035,.311),E(r,1.523,.045,.35),E(u,1.42,.045,.369),E(l,1.025,.016,.397);for(let[_,v,T,R]of[[1.581,.009,.083,f],[1.539,.012,.26,u],[1.493,.011,.373,s],[1.387,.008,.392,n],[1.05,.012,.393,g],[.97,.009,.406,n],[.72,.016,.406,d],[.66,.006,.406,g],[.26,.012,.406,n]])y(R,_,v,0,T,0,!0);for(let _=0;_<64;_++){let v=Vr*_/64,T=Math.sin(v),R=Math.cos(v),P=new rt(.018,.008,_%4?.05:.175);m(_%4?l:n,P.rotateY(v),T*1.245,.393,R*1.245),!(_%4)&&(m(u,new rt(.29,.122,.035).rotateY(v),T*1.54,.184,R*1.54),m(f,new rt(.21,.028,.015).rotateY(v),T*1.56,.183,R*1.56))}E(r,.21,.044,.426),y(d,.144,.01,0,.45,0,!0),m(d,new gt(.007,.025,.185,16),0,.539,0);let w=oa(7659519);w.transparent=!0,w.depthWrite=!1,w.opacity=.33,m(w,new gt(.004,.012,.632,12),0,.91,0),y(d,.974,.008,0,.417,0,!0),y(g,.484,.005,0,.419,0,!0),y(c,1.538,.014,0,.28,0,!0),y(s,1.52,.009,0,.365,0,!0)}function b(w,_,v,T,R=.004){let P=new Ft(_.map(([I,A])=>new me(I,A)));P.closePath(),M(w,P,v,T,R)}b(l,[[0,1.212],[-.175,1.83],[-.126,2.213],[.126,2.213],[.175,1.83]],-.155,.208,.01),b(n,[[0,1.212],[-.122,1.827],[-.107,2.223],[.107,2.223],[.122,1.827]],.058,.076,.009),b(u,[[0,1.317],[-.069,1.801],[.069,1.801]],.137,.015),b(c,[[0,1.766],[-.126,1.826],[-.11,2.215],[.11,2.215],[.126,1.826]],.14,.034),b(s,[[0,1.791],[-.094,1.833],[-.092,2.221],[.092,2.221],[.094,1.833]],.17,.017),b(o,[[0,1.823],[-.073,1.849],[-.073,2.202],[.073,2.202],[.073,1.849]],.188,.016);for(let w of[-1,1]){b(w<0?h:l,[[0,1.27],[w*.045,1.782],[0,1.756]],.15,.014);for(let _=0;_<4;_++){let v=1.889+_*.084;S(_%2?n:s,[aa(0,v-.044,.213),aa(w*.052,v,.213),aa(0,v+.044,.213)],.005),p(n,.062,.006,.009,w*.041,v,.212,w*.81)}}p(s,.008,.34,.009,0,2.016,.214);let L=[];for(let w of[-1,1]){let U=function(W,Y,X,$,te,he){let xe=[[Y,$+he],[Y+he,$],[X-he,$],[X,$+he],[X,te-he],[X-he,te],[Y+he,te],[Y,te-he],[Y,$+he]].map(([ve,Pe])=>new me(ve,Pe));m(W,new Yi(xe,72),_,v,0,0,Math.PI/2)};for(let W=vu.length-1;W>=0;W--)m(a,Py(w,W,e),0,0,0);let _=w*.732,v=2.511,T=Math.atan(.57)*w,R=W=>1.867+.57*W,P=(W,Y,...X)=>b(W,Y.map(([$,te])=>[w*$,te]),...X);P(l,[[.084,1.878],[.084,2.175],[.38,2.312],[.619,2.138],[.266,1.864]],-.14,.16),P(c,[[.13,2.008],[.13,2.174],[.38,2.276],[.422,2.172]],.026,.027),P(h,[[.146,2.038],[.146,2.16],[.37,2.253],[.395,2.176]],.054,.012),p(n,.17,.068,.03,w*.267,2.17,.077,w*.384),p(u,.153,.05,.012,w*.267,2.17,.096,w*.384);for(let W=-3;W<=3;W++){let Y=.267+W*.019;p(s,.005,.044,.006,w*Y,2.17+(Y-.267)*.404,.105,-w*.36)}let I=oa(8843263),A=(W,Y,X,$,te=0)=>p(W,1.712,Y,X,.84*w,R(.84)+te,$,T);A(u,.145,.098,-.038),A(c,.119,.029,.022),A(l,.096,.022,.046),A(r,.06,.01,.061),A(I,.025,.01,.071),A(s,.009,.013,.042,-.065);for(let W of[.263,.342,1.2,1.285])p(n,.028,.172,.103,w*W,R(W),-.034,T);for(let W of[-1,1]){let Y=_+W*.395;P(l,[[.335,2.538],[.387,2.528],[.481,2.184],[.367,2.157]].map(([$,te])=>[.732+W*w*$,te]),-.102,.202),p(s,.018,.326,.013,Y+W*.008,v-.17,.108,W*.205);let X=($,te,he,xe)=>m($,new gt(te,te,he,24),Y,v,xe,0,Math.PI/2);X(c,.065,.263,.012),X(s,.053,.012,.151),X(l,.044,.014,.166),X(n,.026,.011,.18),y(s,.024,.004,Y,v,.187)}U(l,.314,.399,-.125,.105,.012),U(n,.305,.41,.104,.153,.008),U(o,.319,.385,.15,.174,.005),y(s,.402,.009,_,v,.154),y(c,.394,.008,_,v,.151),y(s,.385,.005,_,v,.171),y(n,.396,.013,_,v,-.113),y(s,.315,.007,_,v,.165),y(c,.313,.009,_,v,-.081);for(let W=0;W<16;W++){let Y=Vr*W/16,X=(ve,Pe)=>[_+Math.cos(ve)*Pe,v+Math.sin(ve)*Pe];p(n,.026,.031,.203,...X(Y,.397),-.004,Y),p(c,.014,.013,.19,...X(Y,.412),-.004,Y);let $=[];for(let ve=0;ve<=8;ve++){let Pe=ve/8;$.push(aa(...X(Y+Pe*Vr/16,.347+.022*Math.sin(Math.PI*Pe)),.177))}if(S(n,$,.0026),W%2)continue;let[te,he]=X(Y,.349),xe=[];for(let ve=0;ve<16;ve++){let Pe=Y+ve*Vr/16,H=ve%2?.012:.024;xe.push([te+H*Math.cos(Pe),he+H*Math.sin(Pe)])}b(s,xe,.177,.005,0),p(o,.014,.014,.007,te,he,.185,Y+Vr/8)}let B=1.471,k=R(B);p(u,.424,.207,.187,B*w,k,.022,T),p(n,.406,.192,.025,B*w,k,.129,T),p(l,.383,.164,.025,B*w,k,.148,T);for(let W of[-1,1]){let Y=W*.205;p(s,.022,.206,.176,B*w+Y*Math.cos(T),k+Y*Math.sin(T),.097,T)}let z=[];for(let W=0;W<3;W++){let Y=(W-1)*.123,X=B*w+Y*Math.cos(T),$=k+Y*Math.sin(T);if(p(u,.11,.139,.014,X,$,.166,T),W===2)continue;let te=new ct;te.position.set(X,$,.185),te.rotation.z=T;let he=new Ce(new rt(.103,.129,.014),d);te.add(he);let xe=[[[0,0,2,6],[2,6,4,0],[1,2,3,2]],[[0,0,0,6],[0,6,3,6],[3,6,4,5],[4,5,4,4],[4,4,3,3],[3,3,0,3],[3,3,4,2],[4,2,4,1],[4,1,3,0],[3,0,0,0]]][W].map(([ve,Pe,H,fe])=>new rt(.013*Math.hypot(H-ve,fe-Pe)+.01,.012,.006).rotateZ(Math.atan2(fe-Pe,H-ve)).translate((ve+H-4)*.0065,(Pe+fe-6)*.0065,.01));te.add(new Ce(Gt(xe),u)),t.add(te),te.visible=!1,z.push(te)}p(n,.274,.092,.09,_,v-.395,.155);for(let W of[-.078,0,.078])p(n,.009,.049,.009,_+W,v-.395,.22);p(u,.25,.069,.024,_,v-.395,.209);let G=new Ce(new rt(.08,.057,.026),s);G.position.set(_,v-.395,.23),t.add(G);let J=new Ce(new rt(.078,.044,.013),d);J.rotation.z=T,t.add(J),L.push({stamps:z,counter:G,pulse:J,track:I,sign:w,x:_,railY:R,iris:Dy(t,_,v,w)})}for(let[w,_]of x){let v=Gt(_);t.add(new Ce(v,w));for(let T of _)T.dispose()}x.clear();let F=-1;function C(w,_,v){let T=F<0?1:1-Math.exp(-13*Math.max(0,w-F));F=w;let R=_.scene,P=R==="gate"||R==="trace"||R==="proof";for(let I=0;I<2;I++){let A=L[I],U=P?v?.[I]:null,B="",k="",z=!1,G=!1;U?(k=U.slot,(U.receipt==="A"||U.receipt==="B")&&(B=U.receipt),z=U.receipt==="Empty"||/denied|blocked|suppressed/.test(U.label),G=U.label==="B released"):R==="pair"||R==="extra"?(z=R==="extra"&&I===1,B="AB"):R==="queue"||R==="contain"?k="A":R==="comparison"?(z=I===1&&_.choice==="WITHDRAW",z||(B="A")):R==="outcome"?(k="A",z=_.policy==="SHUTDOWN",z||(B="A")):R==="solved"&&(B="B",k="B"),A.iris(z?.003:k==="A"&&!B?.145:.302,T),A.counter.position.x=A.x+(k==="A"?-.078:k==="B"?.078:0),A.track.color.setHex(z?16753477:k==="A"&&!B?16174726:8843263),A.pulse.visible=G;let J=.185+w*.83%1*1.128;A.pulse.position.set(J*A.sign,A.railY(J),.084);for(let W=0;W<A.stamps.length;W++)A.stamps[W].visible=B.includes("AB"[W])}}return C(0,{scene:"deck"}),{update:C,perches:e?[]:Uy()}}var Gr=[-1,1],_s=(i,e=.54,t=.33)=>new je({color:i,metalness:e,roughness:t}),yu=(i,e)=>new ut({color:new Be(i).multiplyScalar(e)});function Fy(i){let e=new Map;function t(o,a,c=0,l=0,u=0,h=0){h&&a.rotateZ(h),a.translate(c,l,u),e.has(o)||e.set(o,[]),e.get(o).push(a)}function n(){for(let[o,a]of e){let c=new Ye,l=a.reduce((p,y)=>p+y.attributes.position.count,0),u=a.reduce((p,y)=>p+(y.index?.count??y.attributes.position.count),0),h=l>65535?new Uint32Array(u):new Uint16Array(u),d=new Float32Array(l*3),f=new Float32Array(l*3),g=new Float32Array(l*2),x=0,m=0;for(let p of a){d.set(p.attributes.position.array,3*x),f.set(p.attributes.normal.array,3*x),g.set(p.attributes.uv.array,2*x);let y=p.index?.count??p.attributes.position.count;for(let E=0;E<y;E++)h[m++]=x+(p.index?p.index.array[E]:E);x+=p.attributes.position.count,p.dispose()}c.setIndex(new st(h,1)),c.setAttribute("position",new st(d,3)),c.setAttribute("normal",new st(f,3)),c.setAttribute("uv",new st(g,2)),i.add(new Ce(c,o))}e.clear()}function s(o,a,c,l,...u){t(o,new rt(a,c,l),...u)}function r(o,a,c,l,u){t(o,new jt(a,{depth:l,bevelEnabled:u>0,bevelSize:u,bevelThickness:u,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:s,relief:r,finish:n}}function Ny(){let e=new Uint8Array(65536),t=673;function n(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*n();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*n()+a,e[l+1]=182+a+37*n()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let s=new zt(e,128,128);s.magFilter=mt,s.minFilter=At,s.wrapS=s.wrapT=_t,s.generateMipmaps=!0,s.needsUpdate=!0;let r=_s(3424597,.48,.5);return r.bumpMap=r.roughnessMap=s,r.bumpScale=.018,r}function Sl(i,e){let t=new Ft;function n([s,r,o,a,c,l],u){let h=u?1:-1;u?t.lineTo(h*s,-3.06):t.moveTo(h*s,-3.06),t.lineTo(h*r,-.28),t.quadraticCurveTo(h*o,.59,h*a,1.05),t.lineTo(h*c,l-.16),t.quadraticCurveTo(h*(c-.28),l,h*(c-.65),l),t.lineTo(-h*(c-.65),l),t.quadraticCurveTo(-h*(c-.28),l,-h*c,l-.16),t.lineTo(-h*a,1.05),t.quadraticCurveTo(-h*o,.59,-h*r,-.28),t.lineTo(-h*s,-3.06)}return n(i,!1),n(e,!0),t.closePath(),t}function By(i){let e=new Ft,t=s=>Array.from({length:16},(r,o)=>{let a=(o+1)*Math.PI/8,c=o%2?s*.76537:s;return new me(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(i)),e.closePath();let n=new vi(t(i*.84).reverse());return n.closePath(),e.holes.push(n),e}function ep(i){let e=new ct;e.name="Simurgh \u2022 inbound berth",i.add(e);let{add:t,box:n,relief:s,finish:r}=Fy(e),o=_s(330774,.28,.64),a=_s(1516340),c=_s(2372426,.49,.39),l=Ny(),u=_s(730712,.42,.25),h=_s(14722140,.68,.25),d=_s(9589549,.61),f=_s(15128506,.28),g=yu(16756048,4.7),x=yu(16750142,1.55),m=yu(7333631,1.65),p=_=>new Ft(_.map(([v,T])=>new me(v,T))),y=_=>[8+_,8+_,8+_,7.28+_,2.4+_*.32,4+_],E=_=>[10.94+_,10.16+_,9.93+_,9.45+_,6.6+_,5.11+_],S=(_,v,T,R,P,I,A)=>s(_,Sl(v(T),v(R)),P,I,A),M=new ct;M.name="Simurgh \u2022 exterior twin receivers",M.scale.set(15.8,12.9,15.8),M.position.set(0,-19.35,3.28),e.add(M),El(M,{exterior:!0}),s(a,Sl(y(.75),E(.2)),-.85,21.3,.07),s(l,Sl(y(.21),E(.04)),.05,.98,.055),s(a,Sl(y(.37),E(-.28)),.13,.12,.034),S(d,E,-.17,-.052,.147,.095,.017),S(h,y,.2,.32,.157,.2,.019),S(o,y,.01,.18,.11,1.05,.01),S(x,y,.055,.094,.133,.055,.007);for(let _=0;_<5;_++){let v=-1.46-3.34*_;S(c,y,.03,.85,v,.48,.044),S(d,y,.01,.27,v+.056,.5,.018),S(g,y,.068,.151,v+.082,.19,.01),S(h,y,.6,.66,v+.049,.08,.009);for(let T of Gr)n(a,.98,.52,.89,T*8.31,-2.74,v-.28),n(l,.67,.18,.91,T*8.23,-2.42,v-.28),n(g,.28,.064,.08,T*8.23,-2.7,v+.19)}for(let _ of[.21,-4.62,-11.3]){n(u,4.13,.85,.21,0,4.49,_);for(let v of[4.076,4.897])n(h,4.2,.053,.09,0,v,_+.12);for(let v=-2;v<=2;v++){let T=v===0?.67:.46,R=new jt(By(T),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(h,R,v*.799,4.49,_+.13),n(v?l:x,.185,.185,.056,v*.799,4.49,_+.12,Math.PI/4)}}n(o,31,1.65,26.8,0,-3.98,-11.9),n(c,24.7,.51,27.8,0,-3.34,-11.7),n(h,24.76,.074,.12,0,-3.32,2.24),n(c,22.8,1.38,15.25,0,5.64,-14.7);for(let _ of Gr){let v=(R,P,I,A,U)=>s(R,p(P.map(([B,k])=>[_*B,k])),I,A,U),T=(R,P,I,A,U,B,k,z=0)=>n(R,P,I,A,U*_,B,k,z*_);v(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),v(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),v(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),v(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),v(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),T(c,9.7,.53,23.1,14.05,-3.18,-10.67),T(h,9.85,.072,.11,14.05,-3.04,.95),T(d,20.2,.089,.17,27.01,-1.25,-3.58,-.043),T(l,7.9,.43,.49,12.81,2.33,-.79),T(o,6.7,.61,.23,13.25,1.31,-.86),T(h,6.73,.042,.09,13.25,1.04,-.72);for(let R=0;R<18;R++){let P=10.35+.34*R;T(R%4===0?x:g,.262,.173,.09,P,1.31,-.73),R%3===0&&T(l,.113,3.82,.22,P,-1.07,-.83),R%5!==0&&T(R%3?x:g,.166,.2,.08,P+.17,-2.45,-.76)}for(let R=0;R<40;R++){let P=18.4+.46*R,I=.41-.093*(P-18.4);R%9!==0&&T(R%5?x:g,.35,.108,.09,P,I,-3.62,-.093)}for(let R=0;R<8;R++){T(l,.37,2.36-.155*R,.54,19.25+R*2.11,-2.02,-4,-.21),T(a,.24,3.15,.36,7.43+R*.84,4.04,-3.04,.22);for(let P=0;P<2;P++)T((R+P)%3?g:x,.246,.168,.13,7.73+R*.84-P*.16,3.15+P*.78,-2.96)}v(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),T(d,2.45,.08,.31,10.11,-2.33,.57);for(let R of[9.62,10.15,10.68])T(g,.197,.126,.048,R,-2.66,.68);for(let R=0;R<5;R++){let P=9.99-.226*R,I=-1.95+.617*R;t(h,new gt(.078,.084,.09,8).rotateX(Math.PI/2),_*P,I,.191),T(o,.088,.019,.027,P,I,.245,.57)}}n(o,19.6,8,.41,0,.5,-16.205);for(let _=-15;_<=15;_++){let v=.53*_;n(a,.45,7.1,.091,v,.52,-15.91),_%4===0&&n(d,.043,7.1,.057,v,.52,-15.83)}for(let[_,v,T,R]of[[o,3.21,.14,-2.93],[h,3.12,.058,-2.838],[c,3.03,.21,-2.72],[x,2.95,.038,-2.61],[u,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(_,new gt(v,v,T,64),0,R,-12.4);for(let _ of Gr){n(l,.255,.81,.6,_*.92,-2.11,-12.39,_*.21);for(let v=0;v<2;v++){let T=-1.025-v*.32,R=_*(2.83-v*.17),P=new Ft;P.moveTo(0,-1.98),P.bezierCurveTo(.24*_,T+.26,1.87*_,T-.98,R,T),P.bezierCurveTo(2.07*_,T-.99,.45*_,-1.47,0,-1.98),P.closePath(),s(h,P,-11.96-v*.26,.94,.051),s(f,P,-11.9-v*.26,.075,.015)}n(m,.69,.046,.12,_*.97,-1.805,-11.96)}t(u,new Qt(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),s(h,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),s(u,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),n(o,16,.56,54,0,-3.36,11);for(let _=0;_<27;_++){let v=-15+_*2;for(let T=0;T<8;T++)n(l,1.983,.085,1.981,T*2-7,-3.0425,v);for(let T of Gr){let R=T*7.69;n(a,.61,.181,1.983,R,-2.936,v),n(h,.09,.033,1.974,T*7.45,-2.842,v),n(x,.113,.071,.344,R,-2.829,v),v<0&&(n(c,.85,.47,1.99,R,-2.71,v),n(g,.132,.084,.436,T*7.259,-2.68,v))}}for(let _ of Gr){for(let v of[4.08,4.79,6.86])n(d,.046,.02,38,_*v,-2.992,19);n(o,.62,.022,38,_*4.435,-2.991,19),n(h,.129,.045,9.45,_*.56,-2.993,-4.725),n(x,.052,.021,9.45,_*.56,-2.963,-4.725);for(let v=0;v<6;v++)n(c,.57,.26,6.31,_*6.64,-3.58,3.16+6.33*v),n(l,15.9,.17,.21,0,-3.46,2.95+6.32*v+_*.54)}let b=24,L=new qi(new rt(.424,.074,.781),g,b*2);L.name="Paired approach lights";let F=new We;for(let _=0;_<b;_++){let v=(_+.5)*38/b;for(let T of Gr){let R=T*4.435;n(d,.546,.052,.912,R,-2.963,v),L.setMatrixAt(_*2+(T>0?1:0),F.makeTranslation(R,-2.929,v))}}r(),e.add(L);let C=new Be;function w(_){for(let v=0;v<b;v++){let T=(v/b+_*.56)%1,R=.76+1.65*Math.exp(-260*(T-.5)**2);C.setScalar(R),L.setColorAt(v*2,C),L.setColorAt(v*2+1,C)}L.instanceColor.needsUpdate=!0}return w(0),L.instanceColor.setUsage(ta),{update:w}}var wl=class extends Xi{constructor(){super();let e=new rt;e.deleteAttribute("uv");let t=new je({side:rn}),n=new je,s=new Ri(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ce(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new qi(e,n,6),a=new qt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Ce(e,Wr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Ce(e,Wr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new Ce(e,Wr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Ce(e,Wr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Ce(e,Wr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Ce(e,Wr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Wr(i){return new Xo({color:0,emissive:16777215,emissiveIntensity:i})}var Xr=class i extends Ce{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new kt;let n=this,s=t.color!==void 0?new Be(t.color):new Be(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new ii,h=new V,d=new V,f=new V,g=new We,x=new V(0,0,-1),m=new Qe,p=new V,y=new V,E=new Qe,S=new We,M=this.camera,b=new In(r,o,{samples:l,type:Ii}),L=new Mt({name:c.name!==void 0?c.name:"unspecified",uniforms:pl.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});L.uniforms.tDiffuse.value=b.texture,L.uniforms.color.value=s,L.uniforms.textureMatrix.value=S,this.material=L,this.onBeforeRender=function(F,C,w){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(w.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(d,f),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),g.extractRotation(w.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),y.subVectors(d,x),y.reflect(h).negate(),y.add(d),M.position.copy(p),M.up.set(0,1,0),M.up.applyMatrix4(g),M.up.reflect(h),M.lookAt(y),M.far=w.far,M.updateMatrixWorld(),M.projectionMatrix.copy(w.projectionMatrix),S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(M.projectionMatrix),S.multiply(M.matrixWorldInverse),S.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(M.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let v=M.projectionMatrix;E.x=(Math.sign(m.x)+v.elements[8])/v.elements[0],E.y=(Math.sign(m.y)+v.elements[9])/v.elements[5],E.z=-1,E.w=(1+v.elements[10])/v.elements[14],m.multiplyScalar(2/m.dot(E)),v.elements[2]=m.x,v.elements[6]=m.y,v.elements[10]=m.z+1-a,v.elements[14]=m.w,n.visible=!1;let T=F.getRenderTarget(),R=F.xr.enabled,P=F.shadowMap.autoUpdate;F.xr.enabled=!1,F.shadowMap.autoUpdate=!1,F.setRenderTarget(b),F.state.buffers.depth.setMask(!0),F.autoClear===!1&&F.clear(),F.render(C,M),F.xr.enabled=R,F.shadowMap.autoUpdate=P,F.setRenderTarget(T);let I=w.viewport;I!==void 0&&F.state.viewport(I),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}};Xr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Oy(i){let e=new Xr(new St(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...Xr.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Zo,e.renderOrder=-10,i.add(e),e}var tp=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function np(i,e){if(!i.extensions.has("EXT_color_buffer_float"))return null;let t=Oy(e),n=(m=!1)=>new In(1,1,{type:Ii,depthBuffer:m,samples:m?2:0}),s=n(!0),r=n(),o=n(),a=new zs(-1,1,1,-1,0,1),c=new me,l=new Mt({vertexShader:tp,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new me},extract:{value:!1}},fragmentShader:`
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
      }`}),u=new Mt({vertexShader:tp,depthTest:!1,depthWrite:!1,uniforms:{source:{value:s.texture},haze:{value:r.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),h=new Ce(new St(2,2),l);h.frustumCulled=!1;function d(){i.getDrawingBufferSize(c),s.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),p=Math.max(1,Math.ceil(c.y/4));r.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function f(m,p,y,E,S){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(y/p.width,E/p.height),l.uniforms.extract.value=S,i.setRenderTarget(p),i.render(h,a)}function g(m,p){if(t.visible=!p,p)return i.render(e,m);i.setRenderTarget(s),i.render(e,m),h.material=l,f(s,r,.35,.35,!0),f(r,o,1.1,0,!1),f(o,r,0,1.1,!1),h.material=u,i.setRenderTarget(null),i.render(h,a)}function x(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,s,r,o,h.geometry,l,u])m.dispose()}return d(),{draw:g,resize:d,dispose:x}}var Qi=Math.PI*2,ip=(i,e,t)=>new V(i,e,t),qr=(i,e,t)=>new je({color:i,metalness:e,roughness:t});function ky(){let e=new Uint8Array(65536),t=s=>.5+.37*Math.sin(71*s+1);for(let s=0;s<16384;s++){let r=s%128/16,o=Math.floor(s/128)/16,a=1/0,c=1/0;for(let u=Math.floor(o)-1;u<=Math.floor(o)+1;u++)for(let h=Math.floor(r)-1;h<=Math.floor(r)+1;h++){let d=(h&7)+8*(u&7),f=(h+t(d)-r)**2+(u+t(d+87)-o)**2;f<a?(c=a,a=f):f<c&&(c=f)}let l=255-Math.round(44*Math.max(0,1-18*(c-a)));e.fill(l,4*s,4*s+3),e[4*s+3]=255}let n=new zt(e,128,128);return n.wrapS=n.wrapT=_t,n.magFilter=mt,n.minFilter=At,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Tl(i,e,t,n=!1){let s=[],r=[],o=[];for(let c=0;c<=e;c++)for(let l=0;l<=i;l++){let u=t(l/i,c/e);if(s.push(u.x,u.y,u.z),r.push((u.z-.47*u.x)/162,(u.y+.34*u.x)/162),!l||!c)continue;let h=s.length/3-1,d=h-i-2,f=n?h-1:d+1,g=n?d+1:h-1;o.push(d,f,h,d,h,g)}let a=new Ye;return a.setAttribute("position",new Te(s,3)),a.setAttribute("uv",new Te(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function sp(i){let e=new ct;e.name="Guide \u2022 charging perch",e.position.set(.69,1.38,-.38),e.rotation.y=-.48,e.scale.setScalar(.001);let t=qr(15114582,.69,.235),n=qr(10048291,.63,.32),s=qr(731221,.38,.2),r=qr(331033,.36,.25),o=qr(15916995,.14,.265);o.map=ky();let a=qr(276040,.46,.12);a.emissive.setHex(10553);let c=new ut({color:16753713});c.color.multiplyScalar(3);let l=new ut({color:708077}),u=new Map;function h(M,b){u.has(M)||u.set(M,[]),u.get(M).push(b)}function d(M,b,L=!1){let F=new Yi(b.map(([C,w])=>new me(C,w)),48);L&&F.rotateX(Math.PI/2).translate(0,156,0),h(M,F)}function f(M,b,L){let F=Array.from({length:L+1},(C,w)=>M(w/L));h(t,new Gn(new Pn(F),L,b,5))}d(r,[[154,0],[154,7],[146,11],[121,29],[113,34],[0,34]]),d(n,[[151,5],[151,10],[147,26],[141,31],[129,31]]),d(t,[[152,6],[153,8],[151,11],[148,11]]),d(t,[[147,25],[146,29],[139,33],[130,33],[129,30]]),d(t,[[117,33],[115,36],[111,36],[109,33]]),d(n,[[85,33],[81,45],[73,49],[68,58],[0,58]]),d(t,[[72,49],[72,54],[65,60],[48,60]]);for(let M=0;M<4;M++){let b=new en(94,4,6,12,1.27);h(c,b.rotateZ(.15+M*Qi/4).rotateX(Math.PI/2).translate(0,36,0))}function g(M,b,L=0){let F=Math.sin(b),C=Math.cos(b);return ip((146+L)*C*Math.sin(M),154+(105+L)*F,(119+L)*C*Math.cos(M)+13*F)}let x=M=>-.059-.2*(1-Math.cos(M));for(let M of[!1,!0])h(M?s:o,Tl(56,14,(b,L)=>{let F=Qi*b,C=M?x(F):-Math.PI/2,w=M?Math.PI/2:x(F);return g(F,C+(w-C)*L)}));f(M=>g(Qi*M,x(Qi*M)),2.1,56);for(let M of[-1,1]){let b=function(F,C){let w=.5-.5*Math.cos(Math.PI*F),_=Math.sin(Math.PI*F)*(.4-.14*w);return g(M*(.49+2.36*w),.365-.32*w+(2*C-1)*_,2.4)};h(o,Tl(24,8,b,M<0));for(let F of[0,1])f(C=>b(C,F),2,24);for(let F of[0,1]){let C=function(w,_){let v=Math.sin(Math.PI*w)**.72*(1.35-.83*w),T=132+47*w+(17*Math.cos(Qi*_)+9)*v-7*F,R=150-76*w**1.6+24*Math.sin(Qi*_)*v-25*F;return ip(M*T,R,43-(205-12*F)*w)};h(o,Tl(20,12,C,M<0));for(let w of[.25,.75])f(_=>C(_,w),1.9,20)}let L=(F,C)=>g(M*(.92+.205*Math.cos(Qi*F)*C),-.72+.102*Math.sin(Qi*F)*C,2.4);h(r,Tl(20,3,L,M>0)),f(F=>L(F,1),1.6,20);for(let F=-1;F<=1;F++)f(C=>g(M*(.92+.084*F+.06*(C-.5)),-.815+.19*C,3),1.3,4)}d(n,[[70,73],[70,115],[68,121],[50,121]],!0),d(t,[[70,110],[71,116],[68,123],[63,126],[58,126],[56,123]],!0),d(r,[[58,118],[59,126],[53,128],[48,125],[0,125]],!0),d(a,[[48,124],[46,129],[36,134],[29,135],[25,132],[0,132]],!0),d(r,[[40,131],[39,133],[36,134],[35,132]],!0),d(l,[[30,134],[29,135.6],[28,135.6],[27,134]],!0);for(let M=0;M<8;M++){let b=new rt(2,6,2).translate(0,53,128);h(t,b.rotateZ(M*Qi/8).translate(0,156,0))}for(let[M,b]of u){let L=new Ce(Gt(b),M);L.castShadow=L.receiveShadow=M.isMeshStandardMaterial===!0,e.add(L);for(let F of b)F.dispose()}u.clear();let m=new ct;m.position.set(0,156,134);let p=new Ce(new Qt(17,24,12),l);p.scale.z=.32;let y=new ut({color:8583935});y.color.multiplyScalar(3.5);let E=new Ce(new Qt(9,20,10),y);E.position.z=4,E.scale.z=.45,m.add(p,E),e.add(m),i.add(e);function S(M){m.position.x=4*Math.sin(M*.71)*Math.sin(M*.36),m.position.y=156+2.4*Math.sin(M*.91),m.scale.setScalar(.965+.035*Math.cos(M*1.64))}return{update:S}}function zy(){let e=new Uint8Array(262144),t=317;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let r=0;r<256;r++){let o=n()*36,a=r*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,u=o+45*n(),h=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),d=4*(r*256+c);e[d]=128+u,e[d+1]=190+u+23*h,e[d+3]=255}}let s=new zt(e,256,256);return s.wrapS=s.wrapT=_t,s.magFilter=mt,s.minFilter=At,s.generateMipmaps=!0,s.needsUpdate=!0,s}function rp(i){let e=new ct;e.name="Perch \u2022 observation gallery";let t=new Map,n=zy();function s(_,v,T,R=0){let P=new je({color:_,metalness:v,roughness:T,vertexColors:!0,emissive:R?_:0,emissiveIntensity:R});return v>.35&&(P.roughnessMap=P.bumpMap=n,P.bumpScale=.018),t.set(P,[]),P}let r=s(330258,.32,.69),o=s(1055015,.48,.6),a=s(2570057,.56,.49),c=s(664132,.39,.4),l=s(14852683,.65,.31,.052),u=s(9786154,.62,.43),h=s(16753206,.57,.32,.78),d=s(16747821,.25,.31,1.95),f=s(16752955,.17,.32,5.1),g=s(8117478,.15,.35,1.3),x=new V(0,1,0),m=new We;function p(_,v,T,R,P,I,A){let U=v.index?v.toNonIndexed():v;U!==v&&v.dispose();let B=U.attributes.position,k=new Float32Array(B.count*3);for(let z=0;z<B.count;z++){let G=A?A(B.getX(z),B.getY(z),B.getZ(z)):1;k.fill(G,3*z,3*z+3)}U.setAttribute("color",new st(k,3)),I&&U.applyQuaternion(I),U.translate(T,R,P).applyMatrix4(m),t.get(_).push(U)}function y(_,v,T,R,P,I,A,U=!1){let B=(z,G)=>.42+.58*(1-(2*z/P)**4)*(1-(2*G/I)**4),k=new rt(P,I,A,U?4:1,U?4:1);if(_.roughnessMap){let{uv:z,normal:G}=k.attributes;for(let J=0;J<z.count;J++){let W=G.getX(J)?A:P,Y=G.getY(J)?A:I;z.setXY(J,v+z.getX(J)*W,T+R+z.getY(J)*Y)}}p(_,k,v,T,R,null,U?B:null)}function E(_,v,T,R,P=10){let I=new V(...v),A=new V(...T).sub(I),U=I.addScaledVector(A,.5),B=A.length(),k=new gt(R,R,B,P),z=k.attributes.uv;for(let G=0;G<z.count;G++)z.setXY(G,z.getY(G)*B,z.getX(G)*Math.max(1,Math.round(R*Math.PI*2)));p(_,k,U.x,U.y,U.z,new Vt().setFromUnitVectors(x,A.normalize()))}function S(_,v,T,R=.025){E(r,[_,v,T-.005],[_,v,T+.008],R*1.42,8),E(l,[_,v,T+.006],[_,v,T+.017],R,6)}function M(_,v,T,R,P,I=!1){let A=[[-v,0,-1,0]],U=20;for(let z of[-1,1])for(let G=0;G<=U;G++){let J=(1-z)*Math.PI/4+(1-G/U)*Math.PI/2;A.push([z*v,T,Math.cos(J),Math.sin(J)])}A.push([v,0,1,0]);let B=P/2,k=[[o,.004,B*.3],[u,-.01,B*.38],[h,-.013,B*.5],[l,-.007,B*.6],[r,-.007,B*.81],[u,-.021,B*.88],[l,-.024,B-.003],[h,-.019,B+.009],[l,-.009,B+.016],[u,.009,B+.015],[r,.019,B+.002],[I?d:h,.044,B+.002],[l,.055,B+.018],[a,.069,B+.026],[c,.178,B+.026],[a,.19,B+.019],[l,.201,B+.032],[h,.218,B+.032],[u,.231,B+.019],[o,.26,B-.005],[o,.26,0]];for(let z of[-1,1]){let G=.004,J=0;for(let[W,Y,X]of k){let $=[],te=[],he=[],xe=[],ve=Y-G,Pe=X-J,H=Math.hypot(ve,Pe),fe=0;for(let[oe,ne,ge,ce]of A){let de=$.length/3,Fe=oe+(R+G)*ge,Ve=ne+(R+G)*ce;de&&(fe+=Math.hypot(Fe-$[de*3-6],Ve-$[de*3-5]),z>0?xe.push(de-2,de,de+1,de-2,de+1,de-1):xe.push(de-2,de+1,de,de-2,de-1,de+1)),$.push(Fe,Ve,z*J,Fe+ve*ge,Ve+ve*ce,z*X);let N=[-ge*Pe/H,-ce*Pe/H,z*ve/H];te.push(...N,...N),he.push(fe,0,fe,H)}let ae=new Ye;ae.setIndex(xe),ae.setAttribute("position",new Te($,3)),ae.setAttribute("normal",new Te(te,3)),ae.setAttribute("uv",new Te(he,2)),p(W,ae,0,0,_),G=Y,J=X}}}function b(_,v,T,R){let P=new Ft,I=R+.25;P.moveTo(R,0),P.lineTo(I,0),P.lineTo(I,I),P.lineTo(0,I),P.absarc(0,0,R,Math.PI/2,0,!0);for(let A of[-1,1]){let U=new jt(P,{depth:.16,bevelEnabled:!1});p(o,U,A*_,v,T-A*.08,new Vt().setFromAxisAngle(x,A===1?0:Math.PI))}}b(6.82,5.02,-7.98,.99),M(-7.84,6.82,5.02,.98,.46,!0),y(r,0,6.275,-7.98,16.1,.095,.16),y(o,0,.142,-7.84,16,.284,.54),y(a,0,.289,-7.84,15.68,.052,.59),y(l,0,.303,-7.533,15.6,.022,.032);for(let _=-6;_<=6;_++){let v=_*1.18;y(r,v,.137,-7.56,1.156,.195,.05),y(a,v,.138,-7.525,1.105,.158,.038,!0),y(u,v,.14,-7.499,.314,.084,.025),y(f,v,.14,-7.481,.264,.038,.013);for(let T of[-1,1])S(v+T*.48,.135,-7.503,.018)}y(r,0,6.39,-2,16.26,.18,12.25);for(let _=0;_<6;_++){let v=-7+_*2;for(let T=-3;T<=3;T++){let R=T*2.18;y(o,R,6.297,v,2.153,.065,1.974),y(a,R,6.249,v,2.04,.037,1.84),y(o,R,6.22,v,2.008,.034,1.806),Math.abs(T)===2&&(y(r,R,6.18,v,.31,.061,1.8),y(l,R,6.143,v,.178,.026,1.56),y(r,R,6.12,v,.128,.023,1.49),y(d,R,6.107,v,.05,.014,1.16))}}for(let _ of[-1,1])for(let v of[1.09,3.27,5.45])y(r,v*_,6.19,-2,.143,.14,12),y(l,v*_,6.11,-2,.032,.03,12),y(u,(v+.052)*_,6.115,-2,.016,.02,12);for(let _ of[-3.74,1.82,3.68]){M(_,6.46,4.71,1.295,.31);for(let v of[-1,1]){for(let T of[.44,1.05,2.94,3.42,4.24,4.71])S(v*7.875,T,_+.181);y(u,v*7.73,2.29,_,.073,1.16,.15),y(f,v*7.685,2.29,_,.026,1.034,.066)}}function L(_,v,T,R,P=!1){let I=v.length,A=[],U=[];function B(G){let J=v[(G+I)%I],W=v[(G+1)%I];return new me(J[1]-W[1],W[0]-J[0]).normalize()}let k=v.map(([G,J],W)=>{let Y=B(!P&&!W?0:W-1),X=B(!P&&W===I-1?W-1:W),$=Y.add(X).normalize();return $.multiplyScalar(R/Math.max(.4,$.dot(X))),[[G-$.x,J-$.y,0],[G,J,.72*R],[G+$.x,J+$.y,0]]});for(let G=0;G<(P?I:I-1);G++){let J=k[G],W=k[(G+1)%I];for(let Y=0;Y<2;Y++)for(let X of[J[Y],W[Y],W[Y+1],J[Y],W[Y+1],J[Y+1]])A.push(...X),U.push(X[0],X[1])}let z=new Ye;z.setAttribute("position",new Te(A,3)),z.setAttribute("uv",new Te(U,2)),z.computeVertexNormals(),p(_,z,0,0,T)}function F(_,v,T,R,P,I,A){let U=Array.from({length:16},(B,k)=>{let z=k*Math.PI/8,G=k%2?.7654:1;return[v+P*G*Math.cos(z),T+I*G*Math.sin(z)]});L(_,U,R,A,!0)}function C(_){let v=[[0,5.78],[.23,5.841],[1.76,5.841],[1.84,5.895],[2.68,5.895],[1.69,6.204]],T=v.concat(v.slice(1).reverse().map(([P,I])=>[-P,I])),R=new Ft(T.map(([P,I])=>new me(P,I)));p(c,new jt(R,{depth:.085,bevelSize:.015,bevelThickness:.014,bevelSegments:2}),0,0,_-.07),L(h,T,_+.03,.024,!0),F(h,0,6.008,_+.035,.55,.177,.021);for(let P of[-1,1]){F(h,P*1.32,6.02,_+.035,.54,.151,.02);for(let I of[-1,1])L(l,[[.49,.173],[.49,.084],[.66,0],[.83,.084],[.83,.173]].map(([U,B])=>[P*U,6.02+I*B]),_+.034,.021);L(l,[[P*1.88,5.9],[P*1.88,5.97],[P*2.21,6.04]],_+.034,.017);for(let I of[3.78,5.95])y(u,P*I,6.011,_,.71,.13,.14),y(r,P*I,6.011,_+.071,.62,.094,.018),y(f,P*I,6.011,_+.084,.498,.042,.021);for(let I of[1.18,2.62,4.1]){let A=P*7.917;E(u,[A,I,-7.59],[A,I,-7.555],.101,20),E(c,[A,I,-7.554],[A,I,-7.546],.082,20),F(h,A,I,-7.545,.069,.069,.006)}}}C(-7.51);function w(_){let T=-5.73*_,R=new Ft;R.moveTo(-1.6,-1.52),R.lineTo(1.6,-1.52),R.lineTo(1.6,1.6),R.lineTo(-1.6,1.6),R.closePath();let P=new vi(Array.from({length:64},(U,B)=>{let k=-B*Math.PI/32;return new me(1.335*Math.cos(k),1.335*Math.sin(k))}));R.holes.push(P),p(o,new Wo(R,32),T,1.52,.012),y(r,T,1.52,-1.08,3.56,3.26,.12),E(o,[T,1.52,-1.06],[T,1.52,-.995],1.3,64),y(r,T,1.52,-.976,.052,2.48,.05);for(let U of[-1,1]){y(u,T+U*.08,1.52,-.935,.084,2.22,.05),y(d,T+U*.08,1.52,-.904,.023,1.33,.018),L(u,[[.23,.92],[.23,.6],[.56,.27],[.56,-.27],[.23,-.6],[.23,-.92]].map(([k,z])=>[T+U*k,1.52+z]),-.994,.025);for(let k of[-.69,-.43,-.21])y(u,T+U*1.315,1.52,k,.077,.57,.095),y(f,T+U*1.271,1.52,k,.019,.409,.044)}let I=new gt(1.345,1.345,1.11,48,1,!0);I.scale(-1,1,1);let A=I.attributes.normal;for(let U=0;U<A.count;U++)A.setXYZ(U,-A.getX(U),-A.getY(U),-A.getZ(U));p(o,I,T,1.52,-.47,new Vt().setFromAxisAngle(new V(1,0,0),Math.PI/2));for(let[U,B,k,z]of[[-.91,1.272,.078,a],[-.83,1.244,.018,d],[-.61,1.307,.053,u],[-.36,1.31,.05,l],[-.13,1.33,.022,h],[.02,1.45,.159,o],[.094,1.57,.017,h],[.126,1.475,.057,l],[.155,1.38,.063,c],[.199,1.354,.021,d],[.12,1.312,.047,u],[.083,1.288,.016,f]])p(z,new en(B,k,8,64),T,1.52,U);for(let U=0;U<24;U++){let B=U*Math.PI/12;S(T+1.459*Math.cos(B),1.52+1.459*Math.sin(B),.182,.032)}}for(let _ of[-1,1]){m.makeRotationY(-_*Math.PI/2).setPosition(_*8,0,0),y(r,-7.6*_,3.15,-.12,.8,6.3,.24),y(r,-.13*_,3.15,-.12,8.26,6.3,.24),y(r,-5.73*_,4.635,-.12,2.96,3.33,.24),y(r,-5.73*_,.052,-.12,2.96,.104,.24),w(_);for(let v=0;v<5;v++){let T=(-3.38+v*1.635)*_;for(let[R,P]of[[.36,.68],[1.954,2.46],[3.69,.938],[5.22,2.06]]){y(R===1.954?c:o,T,R,.032,1.607,P,.06,!0);for(let I of[-1,1])S(T+I*.733,R+P*.5-.077,.062,.018)}for(let R=0;R<7;R++)y(r,T,3.435+R*.085,.071,1.258,.047,.025);y(l,T,.68,.081,1.58,.022,.043);for(let R of[-1,1])L(u,[[.65,2.99],[.65,2.36],[.51,2.22],[.51,1.69],[.65,1.55],[.65,.84]].map(([I,A])=>[T+R*I,A]),.063,.014);y(r,T,.319,.082,.8,.14,.04),y(f,T,.319,.114,.615,.049,.032)}for(let v of[3.18,4.22,4.37,5.65])y(o,-2*_,v,.083,12,.128,.177),y(v===4.37?h:l,-2*_,v,.18,12,.031,.029);for(let v=0;v<8;v++){let T=(-7.25+v*1.5)*_;y(c,T,4.98,.093,1.454,1.02,.144,!0),y(u,T,4.55,.18,1.36,.071,.064),y(h,T,4.545,.222,.64,.019,.027),F(l,T,5.03,.166,.37,.347,.013);for(let R of[-1,1])L(u,[[.716,.17],[.58,.17],[.41,0],[.58,-.17],[.716,-.17]].map(([I,A])=>[T+R*I,5.03+A]),.166,.016)}}m.identity(),y(o,0,5.914,4,16,.828,.33);for(let _ of[-1,1]){y(r,_*6.25,2.75,4,3.5,5.5,.33);for(let v=0;v<3;v++){let T=_*(5.25+v*1.07);y(a,T,2.742,3.796,1.049,5.457,.089,!0),y(c,T,2.82,3.721,.916,4.76,.086,!0),y(l,T,.467,3.659,.896,.043,.039);for(let R=0;R<9;R++)y(r,T,4.21+R*.089,3.661,.747,.049,.053);y(r,T,2.8,3.656,.14,1.56,.048),y(f,T,2.8,3.62,.054,1.308,.038)}}b(3.94,4.94,4,.57),M(4,3.94,4.94,.584,.49);for(let _=-4;_<=4;_++)y(r,_*.87,5.995,3.8,.837,.24,.109),y(_===0?f:g,_*.87,5.995,3.73,.61,.033,.042);for(let[_,v,T]of[[.99,.038,l],[.923,.016,u],[.48,.017,a]])E(T,[-7.78,_,-7.35],[7.78,_,-7.35],v,24);for(let _=-5;_<=5;_++){let v=_*1.516;E(o,[v,0,-7.35],[v,.982,-7.35],.035);for(let[T,R,P,I]of[[0,.035,.116,r],[.035,.11,.073,a],[.145,.026,.075,l],[.86,.11,.047,u]])E(I,[v,T,-7.35],[v,T+R,-7.35],P,12);E(u,[v-.058,.99,-7.35],[v+.058,.99,-7.35],.048,18);for(let T of[-1,1])E(l,[v+T*.046,.99,-7.35],[v+T*.067,.99,-7.35],.052,20)}for(let[_,v]of t){let T=Gt(v),R=new Ce(T,_);R.name="Gallery \u2022 "+_.color.getHexString(),e.add(R);for(let P of v)P.dispose()}return i.add(e),e}var la=new V;function ri(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;la.copy(e),la[n]=0,la.normalize();let l=.5*o/(o+a),u=1-la.angleTo(i)/c;return Math.sign(la[t])===1?u*l:a/(o+a)+l+l*(1-u)}var es=class i extends rt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new V,l=new V,u=new V(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,x=new V,m=.5/o;for(let p=0,y=0;p<h.length;p+=3,y+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[y+0]=ri(x,l,"z","y",r,n),f[y+1]=1-ri(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[y+0]=1-ri(x,l,"z","y",r,n),f[y+1]=1-ri(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[y+0]=1-ri(x,l,"x","z",r,e),f[y+1]=ri(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[y+0]=1-ri(x,l,"x","z",r,e),f[y+1]=1-ri(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[y+0]=1-ri(x,l,"x","y",r,e),f[y+1]=1-ri(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[y+0]=ri(x,l,"x","y",r,e),f[y+1]=1-ri(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var bi=Math.PI,Al=V;function op(i){let t=new Uint8Array(262144),n=83,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=Array.from({length:64},()=>[s(),s()]);for(let a=0;a<256;a++){let c=i?0:31*s();for(let l=0;l<256;l++){let u=255-c-18*s();if(i){let d=1/0,f=1/0,g=l/32,x=a/32;for(let m=Math.floor(g)-1;m<=Math.floor(g)+1;m++)for(let p=Math.floor(x)-1;p<=Math.floor(x)+1;p++){let[y,E]=r[(m&7)+8*(p&7)],S=(g-m-y)**2+(x-p-E)**2;S<d?(f=d,d=S):S<f&&(f=S)}u-=Math.max(0,1-19*(f-d))*43}let h=4*(a*256+l);t[h]=t[h+1]=t[h+2]=u,t[h+3]=255}}let o=new zt(t,256,256);return o.wrapS=o.wrapT=_t,o.generateMipmaps=!0,o.minFilter=At,o.magFilter=mt,o.anisotropy=4,o.needsUpdate=!0,o}function ap(i,e,t,n){let s=[],r=[];i.forEach((a,c)=>{for(let l=0;l<=e;l++)if(s.push(...t(a,l/e)),l&&c){let u=c*(e+1)+l,h=u-e-2;n?r.push(h,u,h+1,h,u-1,u):r.push(h,h+1,u,h,u,u-1)}});let o=new Ye;return o.setAttribute("position",new Te(s,3)),o.setIndex(r),o.computeVertexNormals(),o}function cp(i){let e=new Map,t=op(!1),n=op(!0),s=(A,U,B,k=t)=>new je({color:A,metalness:U,roughness:B,map:k,roughnessMap:k}),r=(A,U)=>new je({color:A,emissive:A,emissiveIntensity:U}),o=s(15325374,.26,.34,n),a=s(862546,.46,.27,n),c=s(1055013,.37,.49),l=s(3358805,.58,.38),u=s(10132386,.65,.31),h=s(15245646,.64,.27),d=s(9654567,.61,.35),f=s(658965,.06,.81,null),g=s(464424,.55,.1,null),x=r(5430527,3.8),m=r(16749359,3.3),p=r(16763514,4.8),y=r(16737074,1);function E(A,U,B=0,k=0,z=0,G){let J=U.index?U.toNonIndexed():U;if(G&&J.applyMatrix4(new We().makeRotationFromEuler(new nn(...G))),J.translate(B,k,z),!A.map)J.deleteAttribute("uv");else if(A.map===n||A.map===t){let W=J.attributes.position,Y=new Float32Array(2*W.count);for(let X=0;X<W.count;X++)Y[2*X]=W.getX(X)+.73*W.getZ(X),Y[2*X+1]=W.getY(X)+.53*W.getZ(X);J.setAttribute("uv",new st(Y,2))}e.has(A)||e.set(A,[]),e.get(A).push(J)}function S(){for(let[A,U]of e){let B=new Ce(Gt(U),A);B.name="Hangar",i.add(B);for(let k of U)k.dispose()}e.clear()}function M(A,U,B,k,z,G,J,W=0,Y){E(A,W?new es(z,G,J,1,W):new rt(z,G,J),U,B,k,Y)}function b(A,U,B,k,z,G,J="y",W=z){let Y=z<.035?8:z<.1?14:28;E(A,new gt(W,z,G,Y),U,B,k,J==="x"?[0,0,-bi/2]:J==="z"?[bi/2,0,0]:null)}function L(A,U,B,k=16){let z=new Pn(U.map(G=>new Al(...G)));E(A,new Gn(z,k,B,8))}function F(A,U,B,k){let z=new Al(...U),G=new Al(...B),J=z.clone().lerp(G,.5),W=new gt(k,k,z.distanceTo(G),8);W.applyQuaternion(new Vt().setFromUnitVectors(new Al(0,1,0),G.sub(z).normalize())),E(A,W,J.x,J.y,J.z)}function C(A,U,B,k,z,G){let J=new Ft(U.map(([W,Y])=>new me(W,Y)));E(A,new jt(J,{depth:B,bevelSize:k,bevelThickness:k,bevelSegments:1}),...z,G)}function w(A,U,B,k,z,G){let J=document.createElement("canvas");J.width=1024,J.height=160;let W=J.getContext("2d");if(!W)return;W.fillStyle="#0a1a30",W.fillRect(0,0,1024,160),W.strokeStyle="#dca562",W.lineWidth=5,W.strokeRect(10,10,1004,140),W.font="600 92px sans-serif",W.textAlign="center",W.fillStyle="#ffe4b5",W.fillText(A,512,114,904);let Y=new sn(J);Y.colorSpace=yt,Y.anisotropy=4,E(new ut({map:Y}),new St(z,G),U,B,k,[0,bi,0])}let _=document.createElement("canvas");_.width=_.height=128;let v=_.getContext("2d");if(v){let A=v.createRadialGradient(64,64,0,64,64,64);A.addColorStop(0,"#000000ea"),A.addColorStop(.55,"#00000095"),A.addColorStop(1,"#00000000"),v.fillStyle=A,v.fillRect(0,0,128,128);let U=new ut({map:new sn(_),transparent:!0,depthWrite:!1});for(let[B,k,z,G]of[[0,10,4,7.6],[0,10.6,11,3.8],[4.6,6.5,2.3,1.9],[-6,6.6,2.4,2],[0,7.76,1,.86],[-1.85,10.5,1,.9],[1.85,10.5,1,.9]])E(U,new St(z,G),B,.016,k,[-bi/2,0,0])}let T=[[6.61,1.23,0,0,0,.35],[6.79,1.34,.21,.091,0,.34],[7.03,1.42,.46,.225,0,.36],[7.21,1.49,.59,.333,.59,.7],[7.52,1.61,.78,.531,.91,1.01],[7.96,1.74,.964,.769,1.136,1.24],[8.32,1.81,1.05,.895,1.211,1.32],[8.65,1.83,1.116,.967,1.225,1.37],[8.91,1.84,1.166,.986,1.19,1.36],[9.08,1.84,1.185,.991,1.06,1.29],[9.22,1.84,1.196,.99,.711,1.119],[9.35,1.84,1.2,.985,0,.84],[9.6,1.84,1.2,.94,0,.605],[10.21,1.84,1.2,.88,0,.51],[11.14,1.84,1.2,.762,0,.622],[11.56,1.85,1.115,.686,0,.793],[11.94,1.86,.975,.602,0,1.12],[12.36,1.88,.743,.486,0,1.364],[12.75,1.93,.492,.345,0,1.43],[13.06,2,.25,.184,0,1.46],[13.26,2.08,0,0,0,1.47]],R=[[.78,1.83,8.69,12.21,.31],[1.13,1.9,8.73,12.2,.25],[1.48,1.967,8.975,12.19,.206],[1.94,1.992,9.214,12.179,.17],[2.51,2.005,9.49,12.16,.142],[3.02,2.02,9.7,12.096,.121],[3.47,2.055,9.866,12.058,.102],[3.87,2.119,10.02,11.978,.084],[4.2,2.215,10.18,11.86,.067],[4.49,2.33,10.34,11.72,.053],[4.71,2.465,10.53,11.57,.043],[4.875,2.61,10.75,11.41,.03],[4.958,2.73,10.94,11.29,.021],[4.992,2.817,11.18,11.18,0]],P=R.map(([A,U,B,k,z])=>[.94*A,U-.545,B+(k-B)*.235,k-.1*(k-B),z*.83]);for(let A of[-1,1]){[[g,16],[h,1],[a,9],[h,1],[o,12],[h,1],[o,15]].forEach(([B,k],z)=>{E(B,ap(T,k,([G,J,W,Y,X,$],te)=>{let he=[0,X,X+.035,$,$+.034,1.65,1.695,bi],xe=wt.lerp(he[z],he[z+1],te);return[A*W*Math.sin(xe),J+Y*Math.cos(xe),G]},A>0))});for(let[B,k]of[[9.72,.928],[10.23,.877],[10.74,.812]]){let W=function(Y,X,$,te,he,xe,ve,Pe=0){M(Y,A*(G+X*Math.cos(J)-$*Math.sin(J)),2.296+$*Math.cos(J)+X*Math.sin(J),B+te,he,xe,ve,Pe,[0,0,A*J])},z=Math.asin(.456/k),G=1.2*Math.cos(z),J=Math.atan(1.2*Math.tan(z)/k);W(h,-.018,0,0,.105,.217,.475,.052),W(g,.006,0,0,.086,.185,.438,.042),W(m,.052,-.047,0,.009,.018,.194),W(d,.054,0,-.11,.012,.173,.015)}for(let B of[R,P]){let k=[0,.35,2.83,3.49,5.9,2*bi];[h,o,h,a,h].forEach((z,G)=>{E(z,ap(B,G===1||G===3?16:3,([J,W,Y,X,$],te)=>{let he=wt.lerp(k[G],k[G+1],te);return[A*J,W+$*Math.sin(he),(Y+X-(X-Y)*Math.cos(he))/2]},A<0))})}for(let[B,k,z,G,J,W,Y]of[[a,1.438,10.751,1.71,.437,2.406,.204],[h,1.44,9.57,1.62,.294,.235,.113],[c,1.44,9.496,1.559,.24,.126,.058],[l,1.44,9.44,1.41,.167,.09,.044],[x,1.44,9.389,1.263,.063,.052,.026],[h,1.44,11.94,1.493,.328,.229,.095],[c,1.44,12.047,1.406,.245,.144,.068],[x,1.44,12.119,1.14,.056,.036,.018]])M(B,2.03*A,k,z,G,J,W,Y);for(let B=0;B<5;B++)M(d,2.883*A,1.416,10.26+B*.174,.024,.199,.075,.011,[.25,0,0]);M(A>0?x:y,A*4.868,2.615,11.06,.04,.049,.215,.019)}for(let[A,U]of[[0,7.76],[-1.85,10.5],[1.85,10.5]]){b(u,A,.77,U,.066,.93),b(l,A,.84,U,.109,.42),b(h,A,.65,U,.115,.075),F(l,[A,.38,U],[A*.83,1.2,U+.55],.058);for(let B of[-1,1])b(f,A+B*.149,.255,U,.255,.15,"x"),b(u,A+B*.226,.255,U,.147,.024,"x"),b(l,A+B*.247,.255,U,.07,.03,"x"),M(h,A,.085,U+B*.29,.52,.15,.16,.03)}M(a,0,.098,7.29,.91,.18,.32,.046),M(m,0,.122,7.12,.54,.04,.02);for(let A of[-1,1])F(h,[A*.36,.11,7.32],[A*.31,.35,7.76],.057),b(l,A*.31,.28,7.76,.12,.113,"x");let I=4.6;M(l,I,.452,6.664,1.492,.216,.926,.067),M(d,I,.564,6.662,1.37,.071,.879,.026),M(c,I,.916,6.646,1.263,.762,.86,.12),M(o,I,.914,6.681,1.39,.718,.824,.125),M(a,I,.968,6.617,.817,.792,.898,.094),M(h,I,1.298,6.577,.813,.078,.86,.035),M(o,I,1.341,6.576,.817,.113,.871,.054),M(c,I,1.164,6.174,.793,.281,.177,.056),M(l,I,1.168,6.077,.279,.23,.041,.02),M(f,I,1.168,6.052,.24,.191,.021);for(let A=-2;A<=2;A++)M(d,I,1.168+A*.034,6.037,.236,.011,.018);M(h,I,.918,6.155,.626,.211,.072,.029),M(c,I,.918,6.111,.589,.178,.043,.02),w("TUG   /   02",I,1.342,6.137,.523,.083);for(let A of[-.068,0,.068])b(x,I+A,.921,6.083,.015,.029,"z");for(let[A,U,B,k]of[[d,1.403,.314,.052],[h,1.432,.289,.046],[l,1.477,.269,.081],[h,1.52,.23,.015],[c,1.53,.203,.016],[u,1.54,.167,.014],[h,1.557,.073,.036],[y,1.58,.05,.018]])b(A,I,U,6.51,B,k);for(let A=0;A<12;A++){let U=A*bi/6;b(d,I+.247*Math.cos(U),1.519,6.51+.247*Math.sin(U),.013,.012)}L(h,[[I-.35,1.313,6.972],[I-.34,1.507,6.972],[I-.25,1.546,6.972],[I+.25,1.546,6.972],[I+.34,1.507,6.972],[I+.35,1.313,6.972]],.025,24),M(l,I,1.394,6.915,.442,.149,.16,.052);for(let A of[-1,1]){let U=I+A*.552;for(let z of[6.352,6.928]){b(f,U,.189,z,.189,.157,"x");for(let G of[-1,1])b(c,U+G*.08,.189,z,.16,.019,"x"),b(h,U+G*.093,.189,z,.125,.012,"x"),b(l,U+G*.102,.189,z,.107,.012,"x");for(let G=0;G<16;G++){let J=G*bi/8;M(l,U,.189+.188*Math.cos(J),z+.188*Math.sin(J),.147,.007,.011,0,[J,0,0])}F(h,[U+A*.12,.192,z],[U+A*.12,.36,z+.06],.041),b(d,U+A*.13,.189,z,.061,.06,"x"),b(h,U+A*.165,.189,z,.039,.019,"x"),M(l,U,.451,z,.433,.222,.383,.051),b(h,U+A*.174,.576,z,.03,.031)}M(d,I+A*.695,.931,6.7,.04,.453,.611,.02),M(o,I+A*.713,.931,6.7,.034,.427,.582,.016),M(h,I+A*.731,.961,6.71,.026,.289,.422,.012),M(f,I+A*.746,.961,6.71,.009,.251,.384);for(let z=-4;z<=4;z++)M(d,I+A*.751,.961,6.71+.04*z,.014,.243,.014);for(let z of[6.36,6.931])b(d,U,1.266,z,.049,.072),b(h,U,1.309,z,.043,.025);L(h,[[U,1.29,6.36],[U,1.414,6.383],[U,1.451,6.462],[U,1.451,6.835],[U,1.414,6.915],[U,1.29,6.931]],.026,24),L(f,[[I+A*.144,1.407,6.866],[I+A*.254,1.46,6.821],[I+A*.429,1.407,6.666],[U,1.34,6.465],[U,1.257,6.457]],.036),b(h,U,1.289,6.457,.049,.045);let B=I+A*.268;M(d,B,1.166,6.075,.222,.21,.109,.051),M(h,B,1.166,6.04,.207,.196,.083,.04),M(m,B,1.166,6.001,.167,.153,.048,.023),M(p,B,1.166,5.978,.125,.108,.008);for(let z of[-1,1])M(d,B+z*.036,1.166,5.968,.007,.16,.012),M(d,B,1.166+z*.032,5.968,.17,.007,.012);let k=I+A*.533;for(let[z,G,J,W]of[[c,6.271,.176,.14],[h,6.2,.161,.062],[l,6.157,.138,.077],[d,6.116,.13,.024],[u,6.051,.101,.131],[h,5.998,.116,.044]])b(z,k,.956,G,J,W,"z");L(f,[[k+A*.084,1.1,6.267],[k+A*.091,1.118,6.123],[k+A*.049,1.076,5.956],[k,1.02,5.953]],.019),b(l,k-A*.067,.956,5.954,.098,.299,"x"),b(h,k+A*.09,.956,5.954,.078,.038,"x"),b(c,k+A*.115,.956,5.954,.056,.025,"x");for(let z of[-1,1]){C(u,[[.16,.009],[.16,.085],[.217,.141],[.336,.141],[.384,.115],[.384,.066],[.305,.087],[.249,.087]].map(([J,W])=>[-A*J,z*W]),.096,.009,[k,.956,5.891]);for(let[J,W]of[[.202,.078],[.349,.111]])b(d,k-A*J,.956+z*W,5.879,.017,.014,"z");for(let J=0;J<4;J++)M(c,k-A*(.263+.027*J),.956+z*.077,5.937,.021,.033,.093)}}M(l,-6,.121,6.6,1.58,.23,1.39,.04);for(let A of[-6.49,-6,-5.51]){for(let B of[6.32,6.88]){b(a,A,.971,B,.211,1.48),b(o,A,1.69,B,.212,.211,"y",.085),b(h,A,1.851,B,.062,.167),b(u,A,1.169,B,.215,.49);for(let k of[.53,1.56])b(h,A,k,B,.222,.083);b(l,A,1.93,B,.041,.32)}b(l,A,2.08,6.6,.045,.64,"z"),b(h,A,1.81,6.158,.128,.165,"z"),b(o,A,1.81,6.071,.089,.016,"z"),b(c,A,1.81,6.078,.109,.017,"z");for(let B=-3;B<=3;B++){let k=B*bi/5;M(d,A-.073*Math.sin(k),1.81+.073*Math.cos(k),6.061,.006,.017,.007,0,[0,0,k])}let U=.43+(A+6)*.88;M(a,A-.033*Math.sin(U),1.81+.033*Math.cos(U),6.055,.009,.071,.009,0,[0,0,U]),b(h,A,1.81,6.05,.014,.017,"z"),L(d,[[A,1.81,6.18],[A,2.011,6.19],[A,2.08,6.32]],.034,9),M(c,A,1.061,6.108,.12,.241,.04,.018),M(x,A,1.061,6.084,.078,.171,.015)}b(h,-6,2.08,6.6,.054,1.39,"x");for(let A of[-6.747,-5.253]){for(let U of[5.96,7.24])M(l,A,1.182,U,.082,2.122,.087);M(l,A,2.232,6.6,.09,.087,1.36),M(h,A,1.29,6.6,.09,.083,1.34);for(let U of[.44,1.34,2.23])b(h,A,U,5.921,.04,.032,"z")}for(let A of[.44,1.34,2.23])M(l,-6,A,5.96,1.52,.091,.086);M(m,-6,2.224,5.913,1.19,.025,.009),w("FUEL   /   06",-6,1.344,5.911,1.23,.2),S(),M(c,0,3.15,14.08,16,6.3,.18),M(c,0,6.39,9,16,.18,10);for(let A of[-1,1]){M(c,A*8.09,3.15,9,.18,6.3,10),M(l,A*7.894,.226,9,.204,.452,10),M(h,A*7.788,.429,9,.037,.043,10),M(a,A*7.949,2.16,9,.079,3.235,10);for(let B=0;B<5;B++){let k=5+B*2;M(d,A*7.787,.241,k,.053,.159,.769),M(m,A*7.759,.241,k,.018,.087,.641);for(let Y of[.684,.952])b(h,A*7.808,Y,k,.015,2,"z");for(let Y of[-1,1])b(h,A*7.808,.703,k+Y*.496,.017,.509),M(c,A*7.868,2.196,k+Y*.608,.072,3.071,.117);M(l,A*7.849,1.857,k,.097,.978,.186,.042),M(d,A*7.789,1.857,k,.048,.9,.134),M(m,A*7.762,1.857,k,.022,.762,.055),M(l,A*7.591,3.184,k,.794,.141,1.461,.053),M(h,A*7.192,3.215,k,.028,.033,1.333),M(m,A*7.19,3.151,k,.027,.052,.321);for(let Y of[3.4,3.551])b(d,A*7.226,Y,k,.016,1.335,"z");for(let Y of[-.66,0,.66])b(h,A*7.226,3.4,k+Y,.017,.316);M(l,A*4,6.222,k,7.91,.147,1.932);for(let Y of[1.31,3.13,5.23])M(c,A*Y,6.038,k,.236,.239,2);let z=[[7.762,0],[7.762,2.21],[7.453,3.27],[7.231,4.082],[6.713,4.429],[2.106,5.873],[0,5.873]],G=[[8,0],[8,2.27],[7.765,3.4],[7.531,4.243],[6.87,4.711],[2.144,6.182],[0,6.182]],J=z.concat(G.reverse()).map(([Y,X])=>[A*Y,X]),W=k+.785;C(l,J,.144,.01,[0,0,W]);for(let Y=1;Y<z.length;Y++){let[X,$]=z[Y-1],[te,he]=z[Y];F(h,[A*X,$,W],[A*te,he,W],.029),Y===5&&F(m,[A*X,$,W-.027],[A*te,he,W-.027],.009)}}M(a,A*3.03,2.801,13.967,6.018,5.591,.098);for(let B=0;B<15;B++)M(c,A*(.274+B*.388),2.638,13.901,.369,5.261,.06);M(h,A*.103,2.656,13.843,.047,5.291,.059),M(l,A*6.095,2.768,13.882,.244,5.478,.179),M(m,A*6.041,2.138,13.784,.031,4.21,.031);let U=[[.385,.01],[.385,3.846],[1.058,4.514],[4.803,4.514],[5.604,3.698],[5.604,.01]];for(let B=1;B<U.length;B++){let[k,z]=U[B-1],[G,J]=U[B];F(d,[A*k,z,13.836],[A*G,J,13.836],.047),F(h,[A*k,z,13.792],[A*G,J,13.792],.014)}M(h,A*3.5,.336,13.835,6.943,.053,.071);for(let B of[1.241,3.071,4.958,6.992])M(d,A*B,.177,13.846,.671,.134,.126),M(m,A*B,.177,13.781,.563,.073,.032)}for(let A of[-1.13,0,1.13]){let U=Array.from({length:16},(B,k)=>{let z=k%2?.397:.521;return[A+z*Math.cos(k*bi/8),5.377+z*Math.sin(k*bi/8),13.753]});for(let B=0;B<16;B++)F(h,U[B],U[(B+1)%16],.032)}return M(a,0,5.363,13.888,3.527,1.077,.18),M(d,0,4.547,13.838,3.291,.563,.149,.045),w("BAY  03    /    SURVEY",0,4.547,13.759,3.186,.494),S(),{update(A){y.emissiveIntensity=.45+2.9*Math.pow(.5+.5*Math.sin(A*4),6)}}}var Hy={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Mission complete"},Vy=["EARLY","MIDDLE","LATE"],_u="#89f8f2",lp="#ffc26d";function Gy(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d");if(!e)throw new Error("Enamel inlay requires Canvas 2D.");let t=e.createImageData(512,512),n=4889;for(let r=0;r<t.data.length;r+=4){n=Math.imul(1664525,n)+1013904223>>>0;let o=(n>>>28)-8;t.data[r]=12+o,t.data[r+1]=43+o,t.data[r+2]=89+2*o,t.data[r+3]=255}e.putImageData(t,0,0),e.lineJoin="round",e.shadowColor="#000b18",e.shadowBlur=4,e.shadowOffsetY=3;for(let r=0;r<=2;r++)for(let o=0;o<=2;o++){e.save(),e.translate(256*o,256*r),e.strokeStyle="#bc813f",e.lineWidth=3.7;for(let a=0;a<2;a++)e.scale(-1,1),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(13,60,48,59,57,71),e.lineTo(71,71),e.lineTo(71,85),e.bezierCurveTo(82,118,116,118,128,128),e.bezierCurveTo(116,138,82,138,71,171),e.lineTo(71,185),e.lineTo(57,185),e.bezierCurveTo(48,197,13,196,0,256),e.stroke();e.fillStyle="#efbc74";for(let a=0;a<4;a++)e.beginPath(),e.ellipse(10,0,10,4,0,0,2*Math.PI),e.fill(),e.rotate(Math.PI/2);e.restore()}let s=new sn(i);return s.wrapS=s.wrapT=_t,s.colorSpace=yt,s.anisotropy=4,s}function Wy(i){let e=document.createElement("canvas");e.width=1200,e.height=i?180:360;let t=e.getContext("2d");if(!t)throw new Error("Terminal displays require Canvas 2D.");let n=new sn(e);n.colorSpace=yt,n.anisotropy=4;let s=new ut({map:n,toneMapped:!1}),r=new Ce(new St(1.16,i?.174:.348),s),o=t.createLinearGradient(0,0,0,e.height);o.addColorStop(0,"#0e2b40"),o.addColorStop(.35,"#071c31"),o.addColorStop(1,"#031223");function a(l,u,h,d,f,g){t.fillStyle=f,t.font="bold "+d+"px Menlo, Consolas, monospace",t.fillText(l,u,h,g)}function c(l,u,h,d){let f=u?lp:_u,g=u?"ACTIVE":"STANDBY",x=u?Hy[h.scene]:"Awaiting link";if(t.fillStyle=o,t.fillRect(0,0,1200,e.height),t.fillStyle=f,t.fillRect(0,0,13,e.height),i){a(l,40,77,66,"#edfaff",285),a(g,40,146,58,f,285),t.fillStyle="#507081",t.fillRect(350,24,3,132),a(x,390,121,90,f,783),n.needsUpdate=!0;return}if(a(l,48,105,90,"#edffff",760),a(g,866,88,62,f,300),t.fillStyle="#417081",t.fillRect(48,138,1100,3),d)d.forEach((m,p)=>{let y=48+567*p;a((p?"R":"L")+" / "+Vy[h.row]+"  #"+m.seq,y,216,49,_u,520);let E=l==="02 GATE"?"Slot "+m.slot:"Rx "+m.receipt;a(E,y,313,79,"#e9f6f6",516)});else{a(x,48,245,85,f,1030);for(let m=0;m<36;m++)t.fillStyle=m%6?"#396471":f,t.fillRect(50+31*m,305,16,9)}n.needsUpdate=!0}return{mesh:r,paint:c}}function hp(i){let e=(_,v=.45,T=.38)=>new je({color:_,metalness:v,roughness:T}),t=e(15850172,.18,.25),n=e(1059409,.34,.27),s=e(2503750,.55,.32),r=e(15115602,.64,.24),o=e(9982758,.58,.33),a=e(331288,.28,.26),c=new je({map:Gy(),metalness:.29,roughness:.28}),l=(_,v)=>new ut({color:new Be(_).multiplyScalar(v),toneMapped:!1}),u=l(_u,1.15),h=l(lp,1.95),d=l(16755526,1.4),f=new Map;function g(_,v,T,R,P,I){if(T===c){let{position:U,uv:B}=v.attributes;for(let k=0;k<U.count;k++)B.setXY(k,U.getX(k)/.42,U.getY(k)/.42)}let A=v.index?v.toNonIndexed():v;A!==v&&v.dispose(),A.translate(R,P,I).applyMatrix4(_),f.has(T)||f.set(T,[]),f.get(T).push(A)}function x(_,v,T,R,P,I,A,U,B=0){g(_,B?new es(I,A,U,B>.025?2:1,B):new rt(I,A,U),v,T,R,P)}function m(_,v,T,R,P,I,A){let U=new gt(I,I,A,I>.08?48:20);g(_,U.rotateX(Math.PI/2),v,T,R,P)}function p(_,v,T,R,P,I,A){g(_,new en(I,A,6,I>.08?48:24),v,T,R,P)}function y(_,v,T,R,P){return v.position.set(T,R,P),v.applyMatrix4(_),i.add(v),v}function E(_){x(_,a,0,.029,0,1.66,.058,.546,.025),x(_,o,0,.069,0,1.61,.043,.518,.018),x(_,d,0,.091,0,1.55,.009,.493),x(_,s,0,.13,0,1.57,.07,.5,.029),x(_,n,0,.44,-.042,1.344,.607,.372,.069),x(_,a,0,.421,.144,.997,.398,.034,.014);for(let v=0;v<8;v++)x(_,s,0,.252+v*.047,.165,.964,.018,.023,.005);for(let v of[-1,1]){let T=v*.624;x(_,s,T,.432,-.01,.235,.566,.444,.079),x(_,o,T,.42,.2,.134,.476,.034,.017),x(_,a,T,.42,.215,.091,.45,.023,.01),x(_,r,T,.42,.224,.042,.424,.019,.008),x(_,d,T,.452,.234,.012,.234,.004);for(let R of[.198,.636])x(_,r,T,R,-.01,.245,.03,.465,.014)}x(_,a,0,.665,-.008,1.7,.055,.452,.024),x(_,o,0,.696,-.008,1.743,.029,.477,.014),x(_,s,0,.733,-.023,1.77,.065,.484,.031)}function S(_,v){let T=new Ft,R=v?-.4:-.298;T.moveTo(-.77,R),T.lineTo(.77,R),T.quadraticCurveTo(.873,R,.873,R+.109),v?(T.lineTo(.873,-.178),T.bezierCurveTo(.873,-.015,.728,-.033,.637,.14),T.bezierCurveTo(.532,.34,.464,.397,.256,.397),T.lineTo(-.256,.397),T.bezierCurveTo(-.464,.397,-.532,.34,-.637,.14),T.bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178)):(T.lineTo(.873,.142),T.quadraticCurveTo(.873,.298,.716,.298),T.lineTo(-.716,.298),T.quadraticCurveTo(-.873,.298,-.873,.142)),T.lineTo(-.873,R+.109),T.quadraticCurveTo(-.873,R,-.77,R),T.closePath();let P=new jt(T,{depth:.037,bevelEnabled:!1,curveSegments:9}),{position:I}=P.attributes,A=_.elements[6],U=_.elements[5];for(let k=0;k<I.count;k++){let z=I.getY(k),G=I.getZ(k)-.037;if(G<-.02){let J=-(v?.265:.323)-z*A;I.setY(k,z+A*J),I.setZ(k,U*J)}else I.setZ(k,G)}P.computeVertexNormals(),g(_,P,s,0,0,0);function B(k,z,G,J,W){let Y=new jt(T,{curveSegments:8,depth:.006,bevelSize:W,bevelThickness:W,bevelSegments:2});g(_,Y.scale(z,G,1),k,0,0,J)}B(o,1,1,-.005,.018),B(r,.976,.956,.008,.01),B(a,.946,.905,.019,.005),B(c,.926,.879,.024,.003)}function M(_){m(_,a,0,.024,.041,.144,.022),p(_,o,0,.024,.051,.133,.009),m(_,o,0,.024,.054,.131,.025),p(_,r,0,.024,.065,.126,.006),m(_,a,0,.024,.064,.108,.015),m(_,o,0,.024,.074,.101,.013),p(_,r,0,.024,.081,.094,.002);let T=[];for(let I=0;I<16;I++){let A=I*Math.PI/8,U=I%2?.029:.089;T.push([U*Math.sin(A),U*Math.cos(A),.082])}let R=[];for(let I=0;I<T.length;I++)R.push(0,0,.111,...T[(I+1)%T.length],...T[I]);let P=new Ye;return P.setAttribute("position",new Te(R,3)),P.setAttribute("uv",new Te(new Float32Array(R.length/3*2),2)),P.computeVertexNormals(),g(_,P,r,0,.024,0),y(_,new Ce(new en(.114,.007,8,56),h),0,.024,.068)}function b(_){function v(T,R,P,I){let A=new gt(P,P,I,36).rotateZ(Math.PI/2);g(_,A,T,R,.221,.135)}v(t,0,.053,.54);for(let T of[-1,1]){let R=.31*T;x(_,a,R,.215,.041,.12,.166,.028,.013),x(_,o,R,.211,.088,.101,.14,.118,.033),v(o,R,.076,.102),v(r,T*.278,.082,.022),v(r,T*.331,.077,.041),v(s,T*.263,.065,.009),v(a,T*.355,.063,.017),v(r,T*.367,.058,.01),m(_,o,R,.221,.207,.015,.015),m(_,a,R,.221,.214,.007,.008);for(let[P,I]of[[.734,-.161],[.688,-.29],[.542,.087]])m(_,a,P*T,I,.035,.024,.009),m(_,r,P*T,I,.042,.019,.009),x(_,o,P*T,I,.047,.025,.004,.002)}}function L(_){function v(T,R,P,I,A,U=-.1){g(_,new gt(P,I,A,36),T,.69,R,U)}v(s,1.094,.074,.114,.41,-.139),v(o,1.286,.141,.072,.084),v(a,1.328,.155,.155,.019),v(d,1.339,.152,.152,.009),v(r,1.352,.164,.16,.018),v(s,1.37,.159,.164,.02)}function F(_,v,T,R){let P=_==="main",I=new We().makeTranslation(T,0,R),A=new We().makeRotationX(-.54).setPosition(T,1.016,R+(P?0:.058));E(I),S(A,P);let U=P?-.241:0,B=P?.174:.348;x(A,o,0,U,.034,1.245,B+.079,.023,.011),x(A,r,0,U,.043,1.222,B+.06,.018,.008),x(A,a,0,U,.05,1.207,B+.048,.021,.01);let k=Wy(P);y(A,k.mesh,0,U,.061);let z;if(P)z=M(A),b(A),L(I);else{z=y(A,new Ce(new rt(.36,.013,.006),u),0,.186,.062);for(let J of[-1,1]){let W=J*.715;for(let Y of[-1,1])m(A,r,W,Y*.207,.038,.012,.009);for(let Y of[-1,1])x(A,a,W+Y*.04,.088,.043,.07,.146,.024,.01),_==="gate"?(m(A,o,W+Y*.04,.07,.065,.027,.026),x(A,r,W+Y*.04,.097,.083,.023,.069,.022,.006)):x(A,t,W+Y*.04,.09,.063,.052,.102,.024,.008);for(let Y=0;Y<3;Y++)x(A,Y?s:r,W,-.044-Y*.054,.047,.133,.04,.028,.007)}}let G=[];if(!P)for(let J of[-1,1]){let W=J*.406;x(I,s,W,1.305,-.169,.62,.359,.172,.038),x(I,n,W,1.373,-.136,.748,.339,.247,.075),x(I,o,W,1.373,-.037,.719,.325,.102,.049),x(I,r,W,1.373,-.008,.704,.308,.059,.029),x(I,a,W,1.373,.013,.679,.284,.031,.015);for(let Y of[-.291,.291])for(let X of[-.1,.1])m(I,o,W+Y,1.373+X,.03,.011,.008);if(_==="gate"){x(I,o,W,1.373,.034,.493,.024,.014),x(I,u,W,1.373,.042,.399,.004,.004);for(let Y of[-.199,0,.199]){let X=W+Y;m(I,s,X,1.373,.04,.066,.024),p(I,o,X,1.373,.051,.057,.006),m(I,a,X,1.373,.052,.042,.009),p(I,s,X,1.373,.057,.033,.003)}G.push(y(I,new Ce(new gt(.062,.073,.043,32).rotateX(Math.PI/2),r),W,1.373,.077))}else x(I,s,W,1.377,.048,.516,.142,.056,.024),x(I,a,W,1.392,.071,.457,.074,.03,.01),x(I,r,W,1.307,.064,.533,.021,.092,.007),x(I,o,W,1.441,.078,.404,.012,.016,.005),x(I,u,W,1.441,.087,.256,.005,.003),G.push(y(I,new Ce(new es(.348,.043,.105,2,.009),t),W,1.392,.103))}return(J,W,Y)=>{let X=_===Y,te=["trace","proof","contain","outcome","solved"].includes(J.scene)&&_!=="main"?W:null;k.paint(v,X,J,te),z.material=X?h:u,G.forEach((he,xe)=>{let ve=te?.[xe];if(_==="gate"){he.visible=!!ve;let Pe=ve?.slot==="A"?-.199:ve?.slot==="B"?.199:0;he.position.x=T+(xe?.406:-.406)+Pe}else he.visible=ve?.receipt==="A"||ve?.receipt==="B"})}}let C=[F("main","01 MAIN",0,-.28),F("gate","02 GATE",-4,-5.28),F("archive","03 ARCHIVE",4,-5.28)];for(let[_,v]of f){i.add(new Ce(Gt(v),_));for(let T of v)T.dispose()}f.clear();function w(_,v,T){for(let R of C)R(_,v,T)}return w({scene:"deck"},[],"main"),{update:w}}var Jt=Math.PI,{clamp:vn,damp:on,lerp:Rt,smoothstep:Sn}=wt,Ms=i=>Math.atan2(Math.sin(i),Math.cos(i)),an=(i,e,t,n=0,s=0)=>({rgb:new Be(i).toArray(),finish:[e,t,s,n]}),Mu={ivory:an(15326404,.2,.05,.8),lapis:an(797278,.18,.3,0),inlay:an(797278,.18,.3,-1),gold:an(15573583,.24,.86),rim:an(15902288,.2,.8),steel:an(3887465,.31,.78),rubber:an(726048,.62,.04),ink:an(264723,.4,.2),turquoise:an(1415075,.16,.15),cyan:an(3661045,.3,0,0,1.5),amber:an(16747807,.25,0,0,2)},Yr=.2,Cl;function Xy(){if(Cl)return Cl;let i=256,e=7,t=new Uint8Array(i*i*4),n=4391,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=Float32Array.from({length:e*e*2},()=>.12+.76*s()),o=Float32Array.from({length:256},s),a=(l,u,h)=>{let d=Math.floor(l*h),f=Math.floor(u*h),g=Sn(l*h-d,0,1),x=Sn(u*h-f,0,1),m=(p,y)=>o[y%h*16+p%h];return Rt(Rt(m(d,f),m(d+1,f),g),Rt(m(d,f+1),m(d+1,f+1),g),x)};for(let l=0;l<i;l++)for(let u=0;u<i;u++){let h=(u+.5)/i,d=(l+.5)/i,f=h*e+.22*Math.sin(2*Jt*(3*d+h)),g=d*e+.22*Math.sin(2*Jt*(2*h-d)),x=Math.floor(f),m=Math.floor(g),p=9,y=9;for(let C=-1;C<=1;C++)for(let w=-1;w<=1;w++){let _=2*((m+C+e)%e*e+(x+w+e)%e),v=x+w+r[_]-f,T=m+C+r[_+1]-g,R=v*v+T*T;R<p?(y=p,p=R):R<y&&(y=R)}p=Math.sqrt(y)-Math.sqrt(p);let E=.6*a(h,d,5)+.4*a(d,h,13),S=Math.abs((3*h+.5)%1-.5),M=Math.abs((3*d+.5)%1-.5),b=Math.abs(Math.min(Math.max(S,M),(S+M)*Math.SQRT1_2)-.3536),L=Math.abs(Math.max(S,M,(S+M)*Math.SQRT1_2)-.09),F=4*(u+l*i);t[F]=255*(1-Sn(p,.012,.062))*(.35+.65*E),t[F+1]=255*Math.max(1-Sn(b,.008,.024),.8-.8*Sn(L,.006,.022)),t[F+2]=255*E,t[F+3]=255}let c=new zt(t,i,i);return c.magFilter=mt,c.minFilter=At,c.generateMipmaps=!0,c.anisotropy=4,c.wrapS=c.wrapT=_t,c.needsUpdate=!0,Cl=c}var Pl=`
  uniform vec3 limb;
  uniform float house;
  vec3 gallery(vec3 p, vec3 r, float blur, float sky) {
    float t = (6.1 - p.y) / max(r.y, .04);
    vec2 roof = p.xz + r.xz * t;
    float s = .07 + blur * t;
    vec2 row = vec2(abs(roof.x) - 4.36, max(abs(roof.y + 2.) - 6., 0.)) / s;
    vec2 sill = vec2(max(abs(roof.x) - 3.7, 0.), roof.y - 3.73) / s;
    float share = .07 / s * smoothstep(.04, .2, r.y);
    vec3 light = vec3(3.4, 1.5, .5) * share / pow(1. + dot(row, row), 2.);
    light += vec3(1.1, 1.9, 2.5) * share / pow(1. + dot(sill, sill), 2.);
    light *= house;
    t = (p.z + 7.6) / max(-r.z, .04);
    vec2 pane = p.xy + r.xy * t;
    vec2 frame = 1. - smoothstep(vec2(0.), vec2(.25 + blur * t), abs(pane - vec2(0., 2.65)) - vec2(6.5, 2.25));
    float up = r.y / max(-r.z, .04) - .03;
    float soft = .012 + blur;
    vec3 earth = limb * (.012 / soft / (1. + up * up / (soft * soft)) + .055 * (1. - smoothstep(-soft, soft, up)));
    return light + sky * earth * frame.x * frame.y * smoothstep(.02, .2, -r.z);
  }
`;function bu(i){let e=new je({vertexColors:!0,roughness:1,metalness:1});return i.relief={value:Xy()},e.addEventListener("dispose",()=>Cl.dispose()),e.onBeforeCompile=t=>{Object.assign(t.uniforms,i),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec2 vTile;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vFinish = finish;
        vTile = uv;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec4 vFinish;
        varying vec2 vTile;
        uniform sampler2D relief;
        uniform float lamp;
        ${Pl}`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 trace = texture2D(relief, vTile).rgb;
        float craze = max(vFinish.w, 0.) * trace.r, wire = max(-vFinish.w, 0.) * trace.g;
        diffuseColor.rgb *= mix(vec3(1.), vec3(.62, .5, .38), craze) * (.9 + .2 * trace.b);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .34, .09), wire);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(vFinish.x * (.8 + .4 * trace.b) + .2 * craze, .06, 1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor = mix(vFinish.y, .85, wire);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * vFinish.z * lamp;").replace("#include <opaque_fragment>",`
        vec3 eye = (vec4(vViewPosition, 0.) * viewMatrix).xyz;
        vec3 bounce = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
        float grazing = pow(1. - saturate(dot(normal, normalize(vViewPosition))), 5.);
        vec3 mirror = mix(vec3(.045), diffuseColor.rgb, metalnessFactor);
        outgoingLight += gallery(cameraPosition - eye, bounce, .7 * roughnessFactor * roughnessFactor, 1. - .75 * metalnessFactor) *
          (mirror + (1. - mirror) * grazing * (1. - roughnessFactor));
        #include <opaque_fragment>`)},e}function Eu(i){let e=[],t=[],n=[],s=[],r=[],o=[],a=[],c=[],l=[],u=[],h=new V,d=new V,f=new We,g=new nn,x=1;function m(R,P,I,A,U){let B=new Tr;B.name=R,B.position.set(I*x,A,U),(P??i).add(B);let k=P?t[e.indexOf(P)]:[0,0,0];return e.push(B),t.push([k[0]+I*x,k[1]+A,k[2]+U]),B}let p=new Map;function y(R,P,I,A,U,B){R=Math.max(R,0)/2,P=Math.max(P,0)/2,I=Math.min(I,R,P);let k=Math.abs(R-P)<1e-5&&R-I<1e-5,z=k?-A:A;p.has(z)||p.set(z,Array.from({length:A},(W,Y)=>{let X=A>1?Y/(A-1)*Jt/2:0,$=k?1:.85;return A>1?[Math.max(0,Math.cos(X))**$,Math.sin(X)**$]:[1,1]}));let G=p.get(z),J=new Float64Array(8*A);for(let W=0;W<A;W++){let Y=G[W][0]*I+R-I,X=G[W][1]*I+P-I,$=G[W][1]*I+R-I,te=G[W][0]*I+P-I;J[2*W]=U+Y,J[2*W+1]=B+X,J[2*(W+A)]=U-$,J[2*(W+A)+1]=B+te,J[2*(W+2*A)]=U-Y,J[2*(W+2*A)+1]=B-X,J[2*(W+3*A)]=U+$,J[2*(W+3*A)+1]=B-te}return J}let E=(R,P,I)=>{let A=R[2*P]-R[2*I],U=R[2*P+1]-R[2*I+1];return Math.sqrt(A*A+U*U)},S=[0,0,0],M=[!1,!1];function b(R,P,I,{k:A=6,at:U=S,caps:B=M,shape:k=y,face:z=null,blend:G=null,flute:J=0}={}){let W=e.indexOf(R),Y=G?e.indexOf(G[0]):W,X=4*A,$=t[W],te=I.length-1,he=I.map(N=>k(N[1],N[2],N[3],A,N[5]??0,N[6]??0)),xe=I.map(()=>new Float64Array(3*X)),ve=I.map(()=>new Float64Array(3*X));function Pe(N,D,q,Q,se){N[3*D]+=q,N[3*D+1]+=Q,N[3*D+2]+=se}for(let N=1;N<=te;N++){let D=he[N-1],q=he[N],Q=I[N][0]-I[N-1][0];for(let se=0;se<X;se++){let ee=(se+1)%X,Ee=q[2*ee]-D[2*se],le=q[2*ee+1]-D[2*se+1],we=q[2*se]-D[2*ee],Ae=q[2*se+1]-D[2*ee+1],ue=(le-Ae)*Q,be=(we-Ee)*Q,He=Ee*Ae-le*we;Pe(ve[N-1],se,ue,be,He),Pe(ve[N-1],ee,ue,be,He),Pe(xe[N],se,ue,be,He),Pe(xe[N],ee,ue,be,He)}}function H(N,D){for(let q=A-1;q<X;q+=A){let Q=(q+1)%X;if(!(E(D,q,Q)>1e-6))for(let se=0;se<3;se++)N[3*q+se]=N[3*Q+se]=N[3*q+se]+N[3*Q+se]}}f.makeRotationFromEuler(g.set(U[3]??0,U[4]??0,U[5]??0));let fe=U.length>3,ae=P==="z"==x<0;function oe(N,D,q,Q,se,ee,Ee,le,we,Ae){P==="z"?(h.set(N,D,q),d.set(Q,se,ee)):P==="y"?(h.set(N,q,D),d.set(Q,ee,se)):(h.set(q,D,N),d.set(ee,se,Q)),fe&&(h.applyMatrix4(f),d.applyMatrix4(f)),d.normalize();let ue=we.rgb,be=we.finish,He=G?Math.round(255*Sn((q-G[1])/(G[2]-G[1]),0,1)):0;return n.push($[0]+x*(h.x+U[0]),$[1]+h.y+U[1],$[2]+h.z+U[2]),s.push(x*d.x,d.y,d.z),r.push(Ee/Yr,le/Yr),o.push(ue[0]*Ae,ue[1]*Ae,ue[2]*Ae),a.push(be[0],be[1],be[2],be[3]),c.push(W,Y,0,0),l.push(255-He,He,0,0),n.length/3-1}function ne(N,D,q){ae?u.push(N,q,D):u.push(N,D,q)}let ge=I[0][4],ce=0,de=0,Fe=N=>Math.atan2(I[N][1]+I[N][2]-I[N-1][1]-I[N-1][2],4*(I[N][0]-I[N-1][0]));function Ve(N,D){let q=he[N],Q=I[N][7]??1,se=n.length/3,ee=0;for(let Ee=0;Ee<=X;Ee++){let le=Ee%X;Ee&&(ee+=E(q,le,Ee-1)),oe(q[2*le],q[2*le+1],I[N][0],D[3*le],D[3*le+1],D[3*le+2],ee,ce,ge,J&&Ee%2?Q*J:Q)}return se}for(let N=0;N<=te;N++){let D=xe[N],q=ve[N],Q=N>0&&N<te;H(D,he[N]),H(q,he[N]);let se=Q&&Math.abs(Ms(Fe(N+1)-Fe(N)))>.72;if(N&&(ce+=Math.abs(I[N][0]-I[N-1][0])+Math.abs(I[N][1]-I[N-1][1])/2),!se)for(let le=0;le<D.length;le++)D[le]=q[le]=D[le]+q[le];let ee=I[N][4]??ge,Ee=Ve(N,N?D:q);if(N)for(let le=0;le<X;le++){let we=(le+1)%X;E(he[N-1],le,we)>1e-6&&ne(de+le,de+le+1,Ee+le+1),E(he[N],le,we)>1e-6&&ne(de+le,Ee+le+1,Ee+le)}de=Ee,Q&&(se||ee!==ge)&&(ge=ee,de=Ve(N,q)),ge=ee}for(let N=0;N<2;N++){if(!B[N])continue;let D=N?te:0,q=he[D],Q=N?1:-1,se=I[D][7]??1,ee=I[D][0],Ee=N?z??ge:I[0][4],le=I[D][5]??0,we=I[D][6]??0,Ae=oe(le,we,ee,0,0,Q,le,we,Ee,se);for(let ue=0;ue<X;ue++)oe(q[2*ue],q[2*ue+1],ee,0,0,Q,q[2*ue],q[2*ue+1],Ee,se);for(let ue=0;ue<X;ue++){let be=(ue+1)%X;E(q,ue,be)<1e-6||(N?ne(Ae,Ae+1+ue,Ae+1+be):ne(Ae,Ae+1+be,Ae+1+ue))}}}function L(R,P,I,A,{edge:U=[.02,.02],steps:B=3,turns:k=3,k:z=5,at:G,face:J,pool:W=.72}={}){let Y=A[0][0],X=A.at(-1)[0],[$,te]=Array.isArray(U)?U:[U,U],he=[];for(let ve=0;ve<=k;ve++)he.push([Y+$*(1-Math.cos(ve/k*Jt/2)),$*(1-Math.sin(ve/k*Jt/2))]);for(let ve=1;ve<B;ve++)he.push([Rt(Y+$,X-te,ve/B),0]);for(let ve=k;ve>=0;ve--)he.push([X-te*(1-Math.cos(ve/k*Jt/2)),te*(1-Math.sin(ve/k*Jt/2))]);let xe=(ve,Pe)=>{let H=1;for(;H<A.length-1&&ve>A[H][0];)H++;let fe=A[H-1],ae=A[H],oe=ae[0]-fe[0],ne=Fe=>Fe===0||Fe===A.length-1?((A[Fe||1][Pe]??0)-(A[(Fe||1)-1][Pe]??0))/(A[Fe||1][0]-A[(Fe||1)-1][0]):((A[Fe+1][Pe]??0)-(A[Fe-1][Pe]??0))/(A[Fe+1][0]-A[Fe-1][0]),ge=(ve-fe[0])/oe,ce=ge*ge,de=ce*ge;return(2*de-3*ce+1)*(fe[Pe]??0)+(de-2*ce+ge)*oe*ne(H-1)+(3*ce-2*de)*(ae[Pe]??0)+(de-ce)*oe*ne(H)};b(R,I,he.map(([ve,Pe],H)=>[ve,xe(ve,1)-2*Pe,xe(ve,2)-2*Pe,Math.max(xe(ve,3)-Pe,.002),H?void 0:P,xe(ve,4),xe(ve,5),Rt(1,W,Math.min(1,Pe/Math.max(.008,Math.min($,te)))**2)]),{k:z,at:G,face:J,caps:[!0,!0]})}function F(R,P,I,{k:A=7,caps:U=[!0,!0],...B}={}){b(R,P,I.map(([k,z,G,J])=>[k,2*z,2*z,z,G,0,0,J]),{k:A,caps:U,...B})}function C(R,P,I,A,U,B,{k=7,...z}={}){b(R,P,B.map(([G,J,W,Y])=>[G,I+2*J,A+2*J,U+J,W,0,0,Y]),{k,...z})}function w(R,P,I,A,U,B,k=0){let z=k?[[-B/2,A-2*k,U-2*k,k,P],[k-B/2,A,U,2*k],[B/2-k,A,U,2*k],[B/2,A-2*k,U-2*k,k]]:[[-B/2,A,U,0,P],[B/2,A,U,0]];b(R,"z",z,{k:k?2:1,at:I,caps:[!1,!0]})}function _(R,P,I,A,U,B,k){let z=e.indexOf(R),G=t[z],J=0,W=0;for(let[Y,X]of B)J+=Y/B.length,W+=X/B.length;B.forEach(([Y,X],$)=>{let[te,he]=B[($+1)%B.length],xe=n.length/3;d.set(te-J,he-W,-k).cross(h.set(Y-J,X-W,-k)).multiplyScalar(-1).normalize();for(let[ve,Pe,H]of[[J,W,k],[Y,X,0],[te,he,0]])n.push(G[0]+I+ve,G[1]+A+Pe,G[2]+U+H),s.push(d.x,d.y,d.z),r.push(ve/Yr,Pe/Yr),o.push(...P.rgb),a.push(...P.finish),c.push(z,z,0,0),l.push(255,0,0,0);u.push(xe,xe+1,xe+2)})}function v(R,P,I,A){let U=n.length/3;for(let B=0;B<P;B++)for(let k=0;k<R;k++){let{p:z,normal:G,bone:J,tone:W=1,coat:Y=I}=A(k,B/(P-1)),X=e.indexOf(J),$=t[X];if(d.set(...G).normalize(),n.push($[0]+z[0],$[1]+z[1],$[2]+z[2]),s.push(d.x,d.y,d.z),r.push(z[0]/Yr,z[1]/Yr),o.push(Y.rgb[0]*W,Y.rgb[1]*W,Y.rgb[2]*W),a.push(...Y.finish),c.push(X,X,0,0),l.push(255,0,0,0),k&&B){let te=U+B*R+k;u.push(te-R-1,te-R,te,te-R-1,te,te-1)}}}function T(R,P,I){let A=new Ye;A.setIndex(u),A.setAttribute("position",new Te(n,3)),A.setAttribute("normal",new Te(s,3)),A.setAttribute("uv",new Te(r,2)),A.setAttribute("color",new Te(o,3)),A.setAttribute("finish",new Te(a,4)),A.setAttribute("skinIndex",new Sr(c,4)),A.setAttribute("skinWeight",new Sr(l,4,!0));let U=new Lo(A,R);return i.add(U),i.updateMatrixWorld(!0),U.bind(new Do(e)),U.boundingSphere=new pn(P,I),A.addEventListener("dispose",()=>U.skeleton.dispose()),U}return{joint:m,sweep:b,pod:L,turned:F,frame:C,block:w,gem:_,sheet:v,finish:T,mirror(R){x=R}}}function qy(i){return new Mt({uniforms:i,vertexShader:`
      varying vec3 vAt, vRay, vSkin, vWorld, vFacing;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.);
        vAt = position;
        vRay = transpose(mat3(modelMatrix)) * (world.xyz - cameraPosition);
        vSkin = normal;
        vWorld = world.xyz;
        vFacing = mat3(modelMatrix) * normal;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      varying vec3 vAt, vRay, vSkin, vWorld, vFacing;
      uniform vec4 lids;   // openness left and right, worry, delight
      uniform vec4 mouth;  // lamp stretch from the centre outwards
      uniform vec3 gaze;   // offset across the display, then smile
      uniform float lamp;
      ${Pl}
      float join(float a, float b, float k) {
        float h = max(k - abs(a - b), 0.) / k;
        return max(a, b) + h * h * k * .25;
      }
      float panel(vec2 p, vec2 half_, float r) {
        vec2 q = abs(p) - half_ + r;
        return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r;
      }
      // Distance to one eye. x grows away from the nose. Lids are soft cuts, so
      // a blink, a frown and a grin all come from the same lamp.
      float eye(vec2 p, float open) {
        float d = length(vec2(p.x, p.y - clamp(p.y, -.0225, .0225))) - .0265;
        d = join(d, p.y - mix(-.005, .056, open) + lids.z * (.0125 + .5 * p.x), .011);
        d = join(d, -p.y - mix(.009, .062, open), .011);
        return join(d, .05 - length(p - vec2(0., -.112 + .088 * lids.w)), .009);
      }
      float eyes(vec2 p, out vec2 local) {
        p -= gaze.xy;
        float side = p.x < 0. ? -1. : 1.;
        local = vec2(abs(p.x) - .091, p.y - .166);
        return eye(local, side < 0. ? lids.x : lids.y);
      }
      void main() {
        vec3 ray = normalize(vRay), skin = normalize(vSkin);
        vec3 inside = refract(ray, skin, .78);
        vec2 slide = inside.xy / max(-inside.z, .2);
        float depth = vAt.z - .166;
        vec2 near = vAt.xy + slide * depth;
        vec2 far = vAt.xy + slide * (depth + .016);
        vec2 deep = vAt.xy + slide * (depth + .030);

        // Display plate, faintly lit by its own lamps.
        vec2 local, core;
        float d = eyes(far, local);
        eyes(deep, core);
        float w = max(fwidth(d), .0003);
        float well = smoothstep(.0, -.021, d);
        float halo = exp(-52. * max(d, 0.));
        float open = min(lids.x, lids.y);
        vec3 color = vec3(.0012, .0026, .0062) + vec3(.0008, .0022, .0045) * smoothstep(.02, .27, far.y);
        color += vec3(.002, .075, .115) * halo * halo + vec3(.0003, .0065, .0105) * exp(-13. * max(d, 0.));
        vec3 light = mix(vec3(.004, .24, .40), vec3(.045, .82, 1.08), well);
        light += vec3(.42, .66, .62) * exp(-dot(core, core * vec2(5200., 1500.))) * open;
        light *= .78 + .44 * smoothstep(-.045, .045, local.y);
        color = mix(color, light, smoothstep(w, -w, d));

        // Seven voice lamps on a curve.
        vec2 m = far - vec2(gaze.x * .35, .0745 + gaze.y * .35);
        float i = clamp(floor(m.x / .0128 + .5), -3., 3.);
        float reach = i * i * .0012 * gaze.z;
        float stretch = abs(i) < .5 ? mouth.x : abs(i) < 1.5 ? mouth.y : abs(i) < 2.5 ? mouth.z : mouth.w;
        float dot_ = panel(vec2(m.x - i * .0128, m.y - reach), vec2(.0041, .0037 * stretch), .0034);
        float dw = max(.7 * length(fwidth(m)), .0003);
        float bend = clamp(m.x / .0128, -3., 3.);
        color += vec3(.10, .032, .004) * exp(-95. * length(vec2(m.x - bend * .0128, m.y - bend * bend * .0012 * gaze.z))) * lamp;
        color = mix(color, vec3(1.75, .66, .12) * (.7 + .3 * lamp), smoothstep(dw, -dw, dot_));

        // Warm cheeks appear only with real delight.
        vec2 cheek = (vec2(abs(far.x) - .137, far.y - .098)) * vec2(30., 52.);
        color += vec3(.42, .13, .035) * lids.w * exp(-dot(cheek, cheek));

        // A stepped baffle in front of the plate hides its edge as the view turns.
        float lip = panel(near - vec2(0., .151), vec2(.206, .103), .04);
        float lw = max(fwidth(lip), .0003);
        vec3 baffle = vec3(.0045, .0065, .010) + vec3(.012, .055, .075) * exp(-abs(lip) * 420.) * (.4 + exp(-20. * max(d, 0.)));
        color = mix(color * smoothstep(.004, -.030, lip), baffle, smoothstep(-lw, lw, lip));

        // The back of the glass returns a dim second image of the eyes.
        vec2 ghost;
        float g = eyes(vAt.xy - slide * .010 + vec2(0., -.004), ghost);
        color += vec3(.001, .016, .024) * smoothstep(.006, -.012, g);

        vec3 facing = normalize(vFacing), view = normalize(vWorld - cameraPosition);
        float cosine = clamp(-dot(facing, view), 0., 1.);
        float fresnel = .04 + .96 * pow(1. - cosine, 5.);
        vec3 bounce = reflect(view, facing);
        color += gallery(vWorld, bounce, .018, 1.) * fresnel * 2.6;
        color += limb * .02 * fresnel + vec3(.007, .011, .017) * (.4 + bounce.y) * (.3 + 2. * fresnel);
        gl_FragColor = vec4(color, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Yy(){let r=[],o=[],a=[],c=new V;for(let u=0;u<17;u++)for(let h=0;h<25;h++){let d=2*h/24-1,g=(2*u/16-1)*.2425/2,x=Math.max(0,Math.abs(g)-.2425/2+.056),m=d*(.4525/2-.056+Math.sqrt(Math.max(0,.056*.056-x*x))),p=2*m/.4525,y=2*g/.2425;if(r.push(m,g+.151,.1825+.0125*(1-p*p)*(1-y*y)**.6),c.set(.1*p+.1*p**5,.12*y+.14*y**5,1).normalize().toArray(o,o.length),h&&u){let E=u*25+h;a.push(E-25-1,E-25,E,E-25-1,E,E-1)}}let l=new Ye;return l.setIndex(a),l.setAttribute("position",new Te(r,3)),l.setAttribute("normal",new Te(o,3)),l}function Zy(i){return new Mt({transparent:!0,depthWrite:!1,uniforms:{feet:i},vertexShader:"varying vec2 at; void main(){ at=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
      varying vec2 at;
      uniform vec4 feet[2];  // position, heading and height
      void main() {
        float shade = .30 * exp(-dot(at, at) * 7.);
        for (int i = 0; i < 2; i++) {
          vec2 d = at - feet[i].xy;
          float s = sin(feet[i].z), c = cos(feet[i].z), rise = feet[i].w;
          d = vec2(c * d.x - s * d.y, s * d.x + c * d.y - .036);
          vec2 edge = max(abs(d) - vec2(.055, .10), 0.);
          shade = max(shade, .78 * exp(-dot(edge, edge) * 900. / (1. + 60. * rise)) / (1. + 22. * rise));
        }
        float fade = 1. - smoothstep(.40, .62, length(at));
        gl_FragColor = vec4(.003, .007, .014, shade * fade);
      }`})}function Jy(i=.099){let e=[1,-1].map(h=>({side:h,x:0,z:0,yaw:0,pitch:0,lift:0,swing:-1,start:0,fromX:0,fromZ:0,fromYaw:0,fromPitch:0})),t={feet:e,cycle:.03,duty:.6,speed:0,turn:0,surge:0,drift:0,stepping:!1},n,s,r=0,o=0,a=0;function c(h,d,f,g){h.x=d+h.side*i*Math.cos(g),h.z=f-h.side*i*Math.sin(g),h.yaw=g,h.pitch=h.lift=0,h.swing=-1}let l=(h,d,f,g)=>Math.hypot(d+h.side*i*Math.cos(g)-h.x,f-h.side*i*Math.sin(g)-h.z);function u(h,d,f,g){let x=vn(g,0,.1);if(n===void 0||Math.hypot(h-n,d-s)>.55){for(let v of e)c(v,h,d,f);return o=a=t.speed=t.turn=t.surge=t.drift=0,t.cycle=.03,t.stepping=!1,n=h,s=d,r=f,t}if(!x)return t;let m=o,p=a,y=Math.sin(f),E=Math.cos(f);o=on(o,(h-n)/x,20,x),a=on(a,(d-s)/x,20,x),t.turn=on(t.turn,Ms(f-r)/x,12,x);let S=(o-m)/x,M=(a-p)/x;t.surge=on(t.surge,S*y+M*E,7,x),t.drift=on(t.drift,S*E-M*y,7,x),n=h,s=d,r=f;let b=t.speed=Math.hypot(o,a),L=Math.max(t.stepping&&b<.6?1.4:0,.95+.75*b-.055*b*b);t.duty=on(t.duty,Math.min(.6,.4*L/Math.max(b,.01)),14,x);let F=t.stepping?.015:.05,C=t.stepping?.08:.3,w=!1;for(let v of e)w||(w=v.swing>=0||l(v,h,d,f)>F||Math.abs(Ms(v.yaw-f))>C);t.stepping=b>.05||w;let _=Math.min(1,b*t.duty/L/.3);t.stepping&&(t.cycle=(t.cycle+x*L)%1);for(let v of e){let T=v.side<0?.5:0,R=(t.cycle+T)%1,P=l(v,h,d,f),I=Math.abs(Ms(v.yaw-f));if(v.swing<0&&t.stepping){let X=e[v.side<0?0:1].swing<0&&(P>.33||I>.8);(X||R>=t.duty&&(b>.05||P>.012||I>.06))&&(v.swing=0,v.fromX=v.x,v.fromZ=v.z,v.fromYaw=v.yaw,v.fromPitch=v.pitch,X&&(t.cycle=(t.duty+1-T)%1,R=t.duty),v.start=R)}if(v.swing<0){let Y=R<t.duty?R/t.duty:0;v.pitch=_*(.32*(1-Sn(Y,0,.16))-.72*Sn(Y,.6,1)),v.lift=0;continue}let A=R<v.start,U=v.swing=A?1:(R-v.start)/(1-v.start),B=((A?0:1)-R+.5*t.duty)/L,k=f+vn(t.turn*B,-.5,.5),z=h+o*B+v.side*i*Math.cos(k),G=d+a*B-v.side*i*Math.sin(k),J=Sn(U,.05,.9);v.x=Rt(v.fromX,z,J),v.z=Rt(v.fromZ,G,J),v.yaw=v.fromYaw+Ms(k-v.fromYaw)*J,v.pitch=Rt(v.fromPitch,.32*_,Sn(U,.08,.85));let W=Math.hypot(z-v.fromX,G-v.fromZ)+.12*Math.abs(Ms(k-v.fromYaw));v.lift=Math.min(.11,.012+.11*W)*Math.sin(Jt*U**.85)**1.5,U===1&&(v.swing=-1,v.lift=0)}return t.stepping||(t.cycle=.03),t}return{gait:t,update:u}}var Il=.277,up=.09,$y=-.088,Ky=.13;function jy(i){let{ivory:e,lapis:t,inlay:n,gold:s,rim:r,steel:o,rubber:a,ink:c,turquoise:l,cyan:u,amber:h}=Mu,d=i.joint("Pelvis",null,0,.59,0),f=i.joint("Torso",d,0,.085,0),g=i.joint("Gimbal",f,0,.342,0),x=(M,b)=>Array.from({length:16},(L,F)=>{let C=F*Jt/8+Jt/2,w=F%2?M*b:M;return[w*Math.cos(C),w*Math.sin(C)]});function m(M,b,L,F,C,w,_={}){let v=[];for(let T=0;T<=w*2;T++){let R=T/(w*2);v.push([Rt(L,F,R),(T%2?.89:1)*Rt(C[0],C[1],R),T?void 0:a,T%2?.45:1.25])}i.turned(M,b,v,{k:5,caps:[!1,!1],..._})}i.pod(d,t,"y",[[-.062,.24,.17,.07],[-.01,.322,.212,.085],[.045,.318,.206,.085],[.078,.262,.176,.075]],{edge:[.028,.02],k:6,steps:3}),i.frame(d,"y",.322,.212,.085,[[.012,-.004,s],[.014,.003],[.024,.003],[.026,-.004]]),i.pod(d,o,"z",[[.09,.082,.046,.014],[.1135,.078,.042,.013]],{edge:[.002,.006],k:4,steps:1,at:[0,.019,0]}),i.pod(d,s,"z",[[.11,.052,.013,.006],[.1165,.05,.011,.005]],{edge:[.001,.003],k:3,turns:2,steps:1,at:[0,.019,0]}),m(d,"y",.066,.128,[.118,.112],3,{blend:[f,.068,.124]}),i.pod(f,e,"y",[[.03,.3,.212,.085],[.09,.356,.254,.098],[.185,.394,.282,.108],[.255,.372,.266,.104],[.296,.292,.212,.092]],{edge:[.03,.034],k:7,steps:6,turns:4}),i.frame(f,"z",.283,.216,.055,[[.085,.011,c],[.129,.0105],[.1335,.0075],[.1335,.0068,s],[.1385,.0062],[.1412,.0026],[.1405,-.0018],[.1365,-.004],[.1365,-.0042,c],[.1345,-.01]],{at:[0,.163,0]}),i.pod(f,t,"z",[[.07,.272,.205,.05],[.15,.272,.205,.05]],{edge:[.002,.017],k:7,steps:1,turns:4,at:[0,.163,0],face:n,pool:.55}),i.turned(f,"z",[[.143,.063,c],[.1512,.0625],[.1518,.0595],[.1518,.059,s],[.1556,.0578],[.1572,.0552],[.1556,.0526],[.153,.0518],[.1526,.051,t,.5],[.1522,.012,,.5]],{k:10,at:[0,.19,0],caps:[!1,!0]}),i.gem(f,s,0,.19,.1534,x(.0498,.6),6e-4);for(let M=0;M<8;M++){let b=M*Jt/4+Jt/2,L=(F,C)=>[F*Math.cos(b+C),F*Math.sin(b+C)];i.gem(f,M%2?l:e,0,.19,.1542,[L(.0225,0),L(.0293,-.3),L(.0458,0),L(.0293,.3)],.0011)}i.gem(f,s,0,.19,.1546,x(.0238,.62),6e-4),i.gem(f,t,0,.19,.1552,x(.0205,.62),8e-4),i.gem(f,u,0,.19,.1562,x(.0135,.55),.0022),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((M,b)=>{for(let[L,F,C,w]of M){let _=(C-L)*.022,v=(w-F)*.028;i.block(f,e,[(b-1.5)*.035+(L+C-1)*.011,.08+(F+w)*.014,.1508,0,0,Math.atan2(v,_)],Math.hypot(_,v)+.0036,.0046,.003)}}),i.pod(f,o,"z",[[-.176,.222,.186,.046],[-.1,.262,.222,.055]],{edge:[.018,.01],k:6,steps:2,at:[0,.165,0]}),i.frame(f,"z",.262,.222,.055,[[-.134,.004,s],[-.132,.0065],[-.126,.0065],[-.124,.003]],{at:[0,.165,0],k:5}),i.pod(f,c,"z",[[-.1785,.15,.102,.018],[-.168,.15,.102,.018]],{edge:.002,k:4,turns:2,steps:1,at:[0,.15,0]});for(let M=0;M<5;M++)i.block(f,o,[0,.112+M*.019,-.179,.5,0,0],.138,.0045,.009,.001);for(let M of[-1,1])i.turned(f,"z",[[-.181,.0062,h],[-.177,.0082],[-.17,.0084]],{k:4,at:[M*.062,.222,0]});i.turned(f,"y",[[.262,.126,e,.8],[.288,.1205],[.2965,.1165],[.2965,.113,s],[.3025,.111],[.3045,.106],[.302,.101],[.296,.099]],{k:9,caps:[!1,!1]}),m(f,"y",.286,.352,[.1005,.076],4,{k:9,blend:[g,.292,.344]}),i.pod(g,e,"z",[[-.212,.496,.33,.124],[-.1,.521,.352,.128],[.045,.521,.352,.128],[.156,.508,.338,.12]],{edge:[.1,.062],k:9,steps:3,turns:6,at:[0,.151,0],pool:.82}),i.frame(g,"z",.521,.352,.128,[[-.0895,-.003,c],[-.0885,.0012],[-.0862,.0012],[-.0862,.001,s],[-.0845,.0052],[-.081,.0062],[-.0775,.0044],[-.0768,.003,n],[.0268,.003],[.0275,.0044,s],[.031,.0062],[.0345,.0052],[.0362,.001],[.0362,.0012,c],[.0385,.0012],[.0395,-.003]],{at:[0,.151,0],k:8}),i.frame(g,"z",.484,.274,.072,[[.1,-.004,a],[.126,-.002],[.134,.0085],[.137,.0095],[.137,.01,r],[.1392,.0152],[.145,.0185],[.154,.0192],[.164,.0184],[.1735,.015],[.1805,.0092],[.1828,.003],[.1828,.0026,c],[.1788,8e-4],[.1788,-.0018],[.1826,-.0036],[.1826,-.004,r],[.1872,-.0062],[.1888,-.01],[.1872,-.0138],[.1826,-.0158],[.1826,-.016,c],[.17,-.0185]],{at:[0,.151,0],k:9}),i.pod(g,o,"z",[[-.219,.232,.102,.024],[-.2,.236,.106,.025]],{edge:[.005,.002],k:5,turns:3,steps:1,at:[0,.15,0]}),i.pod(g,c,"z",[[-.2205,.15,.04,.014],[-.21,.15,.04,.014]],{edge:.0015,k:4,turns:2,steps:1,at:[0,.15,0]}),i.block(g,u,[0,.151,-.2205,0,Jt,0],.112,.008,.003,.001);for(let M of[-.1,.1])for(let b of[.113,.187])i.turned(g,"z",[[-.2215,.0038,s],[-.2195,.005],[-.216,.005]],{k:3,at:[M,b,0],caps:[!0,!1]});for(let M of[-1,1])for(let b=0;b<3;b++){let L=.06+b*.17;i.block(g,c,[M*(.148+.1*Math.sin(L)),.15,-.1115-.1*Math.cos(L),0,Jt-M*L,0],.0075,.046,.004,.002)}let y=i.joint("Aerial",g,.268,.176,-.068),E=i.joint("Whip",y,0,.062,0);i.turned(y,"y",[[-.016,.016,o],[.006,.0165],[.012,.012],[.012,.0115,s],[.017,.0125],[.022,.0115],[.022,.0085,o],[.03,.0092],[.034,.0078],[.038,.0088],[.042,.0074],[.046,.0084],[.05,.007],[.064,.0052]],{k:5}),i.turned(E,"y",[[-.004,.005,o],[.066,.0034],[.066,.0066,s],[.071,.0076],[.0755,.0066],[.0755,.0062,h],[.079,.0112],[.0865,.0142],[.094,.0128],[.0995,.007],[.101,0]],{k:5});let S=[];for(let M of[1,-1]){i.mirror(M);let b={at:[0,.146,-.025],k:7,caps:[!1,!1]};i.turned(g,"x",[[.226,.112,c],[.258,.1085],[.258,.107,o],[.264,.1055],[.2665,.1015],[.2665,.1,c],[.269,.0995],[.269,.0985,t],[.2775,.098],[.2825,.0945],[.2825,.094,s],[.2868,.0918],[.2882,.088],[.2866,.0842],[.283,.0825]],b),i.turned(g,"x",[[.2832,.083,o],[.2848,.065]],{...b,k:9,flute:.42}),i.turned(g,"x",[[.2845,.0655,s],[.288,.0635],[.2888,.06],[.2872,.0565],[.284,.0555],[.2836,.055,c],[.2752,.049],[.2735,.035],[.2735,.0345,s],[.285,.033],[.2885,.029],[.288,.024],[.2855,.0222],[.2855,.0218,h],[.2915,.0195],[.2952,.013],[.2965,0]],{...b,k:8});let L=i.joint("Shoulder",f,.229,.222,0),F=i.joint("Elbow",L,0,-.221,0),C=i.joint("Gripper",F,0,-.202,0),w=i.joint("Fingers",C,-.004,-.07,0);m(f,"x",.168,.216,[.06,.056],2,{at:[0,.222,0],blend:[L,.176,.212]}),i.pod(L,t,"x",[[-.036,.15,.15,.068],[.01,.17,.16,.072],[.078,.146,.136,.062]],{edge:[.014,.046],k:6,steps:2,turns:4,at:[0,.006,0],pool:.6}),i.frame(L,"x",.16,.154,.07,[[-.03,-.004,s],[-.028,.0045],[-.022,.0065],[-.016,.0055],[-.014,0]],{at:[0,.006,0],k:6}),i.turned(L,"x",[[.07,.046,c],[.0785,.0455],[.0785,.0445,s],[.0835,.0425],[.085,.039],[.083,.0355],[.08,.0345],[.08,.034,t],[.0815,.018],[.0815,.0175,s],[.0865,.016],[.0885,.0115],[.0885,0]],{k:6,at:[0,.006,0],caps:[!1,!1]}),i.block(L,c,[.0887,.006,0,0,Jt/2,.5],.017,.0032,.0012),m(L,"y",-.156,-.06,[.04,.047],4),i.turned(L,"y",[[-.19,.04,o],[-.176,.0465],[-.176,.048,s],[-.171,.05],[-.164,.05],[-.159,.0475],[-.159,.044,t],[-.146,.0425]],{k:5}),i.turned(F,"x",[[-.05,.03,c],[-.05,.04,s],[-.046,.0435],[-.041,.0435],[-.041,.042,o],[.041,.042],[.041,.0435,s],[.046,.0435],[.05,.04],[.05,.031],[.047,.03,c],[.047,.013],[.047,.0125,s],[.052,.011],[.0525,0]],{k:6,caps:[!0,!1]}),i.pod(F,e,"y",[[-.187,.114,.124,.046],[-.14,.122,.134,.05],[-.08,.106,.118,.046],[-.03,.078,.088,.036]],{edge:[.012,.018],k:6,steps:3}),i.pod(F,t,"x",[[.046,.044,.088,.02],[.0655,.038,.08,.017]],{edge:[.002,.008],k:5,steps:1,at:[0,-.122,0]}),i.block(F,s,[.0662,-.122,0,0,Jt/2,0],.0055,.056,.003,.0012),i.turned(F,"y",[[-.206,.04,a],[-.199,.0475],[-.199,.05,s],[-.196,.052],[-.19,.052],[-.186,.049]],{k:5}),i.pod(C,o,"y",[[-.074,.046,.092,.02],[-.03,.056,.096,.024],[.004,.058,.07,.026]],{edge:[.008,.012],k:4,steps:2,turns:2}),i.pod(C,t,"x",[[.016,.086,.058,.018],[.036,.078,.05,.016]],{edge:[.002,.01],k:5,steps:1,at:[0,-.038,0]});for(let R=-1;R<=1;R++){let P=R?0:.004;i.pod(w,e,"y",[[-.036-P,.024,.0255,.0105],[.004,.026,.0275,.0115]],{edge:[.004,.006],k:3,turns:1,steps:1,at:[0,0,R*.03]}),i.pod(w,a,"y",[[-.038,.021,.0235,.0095],[.006,.021,.0235,.0095]],{edge:[.01,.004],k:3,turns:2,steps:1,at:[-5e-4,-.034-P,R*.03,0,0,-.62]})}i.pod(C,e,"y",[[-.034,.023,.025,.01],[.01,.027,.029,.012]],{edge:[.005,.008],k:4,turns:2,steps:1,at:[-.018,-.03,.049,-.55,0,-.25]}),i.pod(C,a,"y",[[-.03,.02,.022,.009],[.004,.02,.022,.009]],{edge:[.009,.004],k:3,turns:2,steps:1,at:[-.027,-.055,.066,-.12,0,-.5]});let _=i.joint("Hip",d,.099,0,0),v=i.joint("Knee",_,0,-Il,0),T=i.joint("Ankle",v,0,-Il,0);m(_,"y",-.108,-.018,[.058,.066],3),i.pod(_,e,"y",[[-.226,.116,.126,.048],[-.15,.142,.156,.058],[-.07,.126,.14,.055]],{edge:[.014,.032],k:6,steps:2}),i.turned(_,"y",[[-.246,.05,a],[-.231,.0555],[-.231,.058,s],[-.227,.0605],[-.221,.0605],[-.217,.057]],{k:5}),i.turned(v,"x",[[-.062,.036,c],[-.062,.046,o],[-.056,.05],[.056,.05],[.062,.046],[.062,.0455,s],[.0675,.0435],[.0692,.0395],[.0675,.0355],[.064,.0345],[.064,.034,c],[.0625,.017],[.0625,.0165,s],[.069,.0145],[.07,0]],{k:6,caps:[!0,!1]}),i.pod(v,t,"z",[[.018,.112,.112,.04],[.08,.1,.098,.036]],{edge:[.004,.03],k:6,steps:1,at:[0,-.006,0,.1],pool:.6}),i.pod(v,e,"y",[[-.232,.106,.11,.044],[-.17,.138,.144,.055,0,-.005],[-.1,.136,.144,.055,0,-.007],[-.056,.108,.114,.045]],{edge:[.014,.022],k:6,steps:3}),i.pod(v,t,"z",[[.04,.05,.112,.02],[.0735,.042,.102,.016]],{edge:[.002,.009],k:5,steps:1,at:[0,-.146,0]}),i.block(v,s,[0,-.146,.0742],.0065,.078,.003,.0012),i.turned(v,"y",[[-.246,.044,c],[-.238,.0505],[-.238,.0525,s],[-.234,.055],[-.228,.055],[-.224,.052]],{k:5}),m(v,"y",-Il+.012,-.24,[.05,.046],2,{blend:[T,-.243,-.262]}),i.sweep(T,"y",[[-.09,.128,.196,.05,c,0,.03],[-.087,.15,.23,.06,,0,.034],[-.079,.166,.258,.066,,0,.036],[-.06,.17,.264,.068,,0,.037],[-.057,.166,.26,.066,,0,.037]],{k:7,caps:[!0,!1]}),i.frame(T,"y",.164,.256,.066,[[-.06,0,s],[-.0585,.0052],[-.0535,.0062],[-.049,.0048],[-.0475,-.002]],{at:[0,0,.037]}),i.pod(T,t,"y",[[-.056,.16,.25,.064,0,.036],[-.036,.16,.244,.066,0,.034],[-.004,.142,.186,.064,0,.012],[.03,.112,.124,.054,0,-.002]],{edge:[.004,.016],k:6,steps:4,pool:.62}),i.turned(T,"y",[[.016,.058,c],[.026,.058],[.026,.06,s],[.0305,.06],[.0335,.056],[.032,.05]],{k:6,caps:[!1,!1]}),i.pod(T,s,"z",[[.128,.062,.012,.005],[.1625,.05,.01,.004]],{edge:[.002,.004],k:3,turns:2,steps:1,at:[0,-.034,0]}),S.push({s:M,arm:L,elbow:F,hand:C,fingers:w,thigh:_,knee:v,foot:T})}return i.mirror(1),{pelvis:d,torso:f,head:g,aerial:y,whip:E,sides:S}}var Rl=i=>.004*Math.sin(i*127.1);function fp(i){let e=new ct;e.name="Vega",i.add(e);let t={limb:{value:new Be(.34,.62,1.05)},house:{value:1},lamp:{value:1}},n=Eu(e),{pelvis:s,torso:r,head:o,aerial:a,whip:c,sides:l}=jy(n);n.finish(bu(t),new V(0,.74,0),1.02);let u=new Qe(1,1,0,0),h=new Qe(1,1,1,1),d=new V(0,0,1),f=new Ce(Yy(),qy({...t,lids:{value:u},mouth:{value:h},gaze:{value:d}}));f.name="Visor",o.add(f);let g=[new Qe,new Qe],x=new Ce(new St(1.3,1.3).rotateX(-Jt/2),Zy({value:g}));x.position.y=.003,e.add(x);let m=Jy(),p=new V,y=new V,E=new Vt,S=new Vt,M=new nn(0,0,0,"YXZ");for(let{thigh:G}of l)G.rotation.order="ZXY";o.rotation.order="YXZ";let b={pitch:-.5,roll:0,dp:0,dr:0,bend:0,db:0},L=0,F=0,C=0,w=0,_=0,v=0,T=0,R=.2,P=0,I=.613,A=0,U=0,B=1;function k(G,J,W,Y){let X=Math.max(1,Math.ceil(G/.016)),$=G/X;for(let te=0;te<X;te++)b.dp+=$*(340*(J-b.pitch)-8.5*b.dp+Y),b.dr+=$*(340*(W-b.roll)-8.5*b.dr),b.db+=$*(900*(J-b.pitch)*.5-900*b.bend-9*b.db),b.pitch+=$*b.dp,b.roll+=$*b.dr,b.bend+=$*b.db}function z(G,J,W,Y,X,$){let te=vn(J,0,.1),he=e.position,xe=e.rotation.y,{feet:ve,cycle:Pe,duty:H,turn:fe,surge:ae,drift:oe}=m.update(he.x,he.z,xe,te);C=on(C,vn(W,0,4.6),9,te);let ne=Sn(C,.05,1.2),ge=Sn(C,1.9,4.2),ce=1-ne;L=on(L,Y?1:0,10,te),w=on(w,vn(X?.alert??0,0,1),3,te);let de=X?.homing??0,Fe=de>0&&de<15.5;_=on(_,de>.6?Fe?1:.72:0,2.6,te),v=on(v,Fe&&!(de>6.2&&de<7.6)?1:0,3.2,te);let Ve=X?.dawn??.5;t.limb.value.setRGB(Rt(.1,.34,Math.min(1,2*Ve))+1.1*Math.max(0,Ve-.5),Rt(.24,.62,Math.min(1,2*Ve))+.2*Math.max(0,Ve-.5),Rt(.62,1.05,Math.min(1,2*Ve))-.7*Math.max(0,Ve-.5)),t.house.value=1-.55*w;let N=.5+.3*Math.sin(24*G)+.2*Math.sin(33*G+.7),D=L*vn(N*(.72+.28*Math.sin(5.1*G)),0,1);F=on(F,D,6,te);let q=Math.sin(1.75*G),Q=Math.sin(.43*G+.6*Math.sin(.21*G)),se=$?.x??he.x+Math.sin(xe),ee=$?.y??1.4,Ee=$?.z??he.z+Math.cos(xe),le=w*Sn(Math.sin(.9*G-.4),.25,.7);se=Rt(se,0,le),ee=Rt(ee,3.2,le),Ee=Rt(Ee,-3.7,le),se=Rt(se,.5*Math.sin(.7*G),v),ee=Rt(ee,2.75+.2*Math.sin(.5*G),v),Ee=Rt(Ee,-1.6,v);let we=Ms(Math.atan2(se-he.x,Ee-he.z)-xe),Ae=Math.atan2(ee-1.19,Math.max(.4,Math.hypot(se-he.x,Ee-he.z)));Math.abs(we)>2.3&&(we=0),we=vn(we,-1.35,1.35)*(1-.72*ge),Ae=Rt(vn(Ae,-.45,.75),.02,.6*ne);let ue=v>.3?4:7;T=on(T,we+.035*ce*Q,ue,te),R=on(R,Ae,ue,te),P=on(P,vn(T*.28,-.34,.34)*ce,4,te);let be=2*Jt*(Pe-H/2),He=Math.cos(be),ke=Math.cos(2*Jt*Pe),Re=vn(ae*.032,-.17,.17),Je=vn(-fe*C*.028-oe*.012,-.16,.16),Z=ce*(1-.6*_);s.position.x=.021*He*ne*(1-.5*ge)+.013*Q*Z,s.position.z=-.35*Re*.12;let _e=_*ce*(Fe?1:.3)*Math.max(0,Math.sin(6.6*G))**2,Se=.613+.0025*q+.008*Math.cos(2*be)*ne*(1-2.6*ge)-.014*ne-.042*ge-.055*Math.abs(Re)-.012*w*ce-.004*Math.abs(Q)*Z+.01*_e;s.rotation.set(.05*ne+.07*ge+.35*Re,-.085*ke*ne,.04*He*ne+.5*Je+.018*Q*Z),I=on(I,Se,22,te);let Ue=I;for(let{s:Bt}of l){let Ot=ve[Bt>0?0:1],Fn=Ot.pitch,Kn=Fn>0?$y:Ky,jn=Kn-Kn*Math.cos(Fn)-up*Math.sin(Fn),Nn=Ot.x-he.x,Ti=Ot.z-he.z,Ui=Math.cos(xe),Qn=Math.sin(xe),Bn=Ms(Ot.yaw-xe),ro=g[Bt>0?0:1];if(ro.set(Ui*Nn-Qn*Ti,Qn*Nn+Ui*Ti,Bn,Ot.lift),Ot.ankleX=ro.x+Math.sin(Bn)*jn,Ot.ankleZ=ro.y+Math.cos(Bn)*jn,Ot.ankleY=up*Math.cos(Fn)-Kn*Math.sin(Fn)+Ot.lift,Ot.swing>=0)continue;let ba=Ot.ankleX-s.position.x-Bt*.099,Ea=Ot.ankleZ-s.position.z;Ue=Math.min(Ue,Ot.ankleY+Math.sqrt(Math.max(.04,.304-ba*ba-Ea*Ea)))}s.position.y=Ue,E.copy(s.quaternion).invert();for(let{s:Bt,thigh:Ot,knee:Fn,foot:Kn}of l){let jn=ve[Bt>0?0:1];p.set(Bt*.099,0,0).applyQuaternion(s.quaternion).add(s.position),y.set(jn.ankleX,jn.ankleY,jn.ankleZ).sub(p).applyQuaternion(E);let Nn=Math.acos(Math.min(.9995,y.length()/(2*Il)));Ot.rotation.set(-Math.atan2(y.z,Math.hypot(y.x,y.y))-Nn,0,Math.atan2(y.x,-y.y)),Fn.rotation.x=2*Nn,S.copy(s.quaternion).multiply(Ot.quaternion).multiply(Fn.quaternion).invert(),Kn.quaternion.setFromEuler(M.set(-jn.pitch,g[Bt>0?0:1].z,0)).premultiply(S)}r.position.y=.085+.0022*q,r.rotation.set(.05*ne+.1*ge+.65*Re+.01*q*ce+.05*w*ce-.06*v,.17*ke*ne+P,-.055*He*ne+.5*Je-.022*Q*Z);let ye=s.rotation.x+r.rotation.x,pe=s.rotation.y+r.rotation.y,Oe=L*(.04*Math.sin(G*5.3)+.022*Math.sin(G*8.7));o.rotation.set(-R-ye+Oe+.012*q+.05*w*ce,T-pe+.03*L*Math.sin(1.9*G),-.75*(s.rotation.z+r.rotation.z)+.035*ce*Math.sin(.61*G)+.055*L*Math.sin(2.7*G)+.1*v*Math.sin(.8*G));let $e=ne*Math.cos(2*be);k(te,-.42-.3*ne-.25*ge-.38*w+.26*_+.34*F,-.1+.1*w+.05*L*Math.sin(G*5),-26*ae*.4+34*$e+60*D-24*(o.rotation.x-U)/Math.max(te,.008)),a.rotation.x=vn(b.pitch,-1.35,.25),a.rotation.z=vn(b.roll-.8*(o.rotation.y-A),-.4,.3),c.rotation.x=vn(b.bend*1.6,-.5,.5),A=o.rotation.y,U=o.rotation.x;for(let{s:Bt,arm:Ot,elbow:Fn,hand:Kn,fingers:jn}of l){let Nn=Bt*ke*ne*(.38+.3*ge),Ti=Math.sin(G*3.1+Bt*.8),Ui=Math.sin(G*4.7+Bt*1.7),Qn=L*ce*(Bt>0?1:.42)*(1-.5*w),Bn=_*ce;Ot.rotation.set(.1+Nn-.5*Re-Qn*(.34+.12*Ti)+.015*q-.3*w*ce-Bn*(.62+.1*Ti)+.12*ge,-Bt*(.22*w*ce+.2*Bn),Bt*(.105+.03*ne+.1*Qn+.01*q-.02*w+.3*Bn)+.4*Je),Fn.rotation.x=-.3-.22*ne-.75*ge-.16*Math.abs(Nn)-Qn*(.82+.24*Ui)-1.02*w*ce-Bn*(1.15+.16*Ui),Kn.rotation.set(Qn*(.22*Ui-.15)+.25*Bn,Bt*(Qn*(.55+.2*Ti)+.5*Bn),-Bt*(.06+.16*Qn-.3*w*ce)),jn.rotation.z=-Bt*(.16+.3*ne+.34*ge+.42*w*ce-.3*Qn*(.6+.4*Ti)-.42*Bn)}let lt=Math.floor(G/1.37),ot=Sn(G/1.37-lt,0,.05),Zn=(1-.6*L)*(1-.6*w);d.x=vn((we-T)*.035,-.016,.016)+Zn*Rt(Rl(lt-1),Rl(lt),ot),d.y=vn((Ae-R)*.03,-.01,.012)+.4*Zn*Rt(Rl(lt+40),Rl(lt+41),ot)+.003*v;let Jn=Math.min(Math.abs(G%4.91-3.71),Math.abs(G%10.1-2.33),Math.abs(G%10.1-2.61));B=on(B,Math.abs(we-T)>.5?.25:1,16,te);let so=Math.min(B,Sn(Jn,.012,.095))*(1-.1*w+.06*F);u.set(so,so,w,_*(1-.6*v*(.5+.5*Math.sin(.9*G)))),d.z=Rt(Rt(1,-.35,w),1.75,_);let $n=1+.2*_;h.set($n+4.2*D,$n+3.4*D*(.75+.25*Math.sin(G*23)),$n+2.2*D*(.7+.3*Math.sin(G*19+1)),$n+.9*D),t.lamp.value=.85+.75*F+.25*_}return z(0,0,0,!1),{root:e,animate:z}}var{clamp:fa,damp:Qy,lerp:pp,smoothstep:Zr}=wt,bs=6.12,Jr=.13,Ll=7.96,Ul=9,ua=3.21,e_=2.66,ts=an(1779512,.33,.82),Li=an(3228507,.28,.8),Su=an(329742,.5,.3),Dl=an(16734740,.4,0,0,1.7),dp=an(16753978,.35,0,0,1.5),Fl=1.5,wu=(i,e,t)=>fa((i-e)/(t-e),0,1);function t_(i,e={}){let t=fa(i,0,Fl),n=wu(t,.08,.8)**1.9,s=wu(t,.8,1.02);return e.clamp=Zr(t,0,.16),e.rail=pp(bs-.1,Jr,n)+.055*Math.sin(Math.PI*s)*(1-s),e.slack=.035*Math.sin(Math.PI*Math.min(1,s*1.6))*(1-s),e.bolts=wu(t,.8,.92)**2,e.power=Zr(t,.74,1.24),e.lids=Zr(t,.92,1.3),e.iris=Zr(t,.98,1.36),e.gaze=Zr(t,1.16,Fl),e.notice=Zr(t,.86,1.16),e}function n_(i){let e=(bs-Jr)/Ul;return new Mt({transparent:!0,depthWrite:!1,side:tn,forceSinglePass:!0,uniforms:i,defines:{ROWS:Ul.toFixed(1),CLOTH:e.toFixed(5),TOP:bs.toFixed(3)},vertexShader:`
      uniform float rail, slack;
      varying vec2 cell;
      varying vec3 at, world;
      void main() {
        float row = position.y, drop = (TOP - rail) / ROWS, whole = CLOTH * 1.012;
        float fold = .5 * sqrt(max(whole * whole - drop * drop, 0.)) + slack;
        float held = clamp(min(row, ROWS - row), 0., 1.);
        float zig = mod(row, 2.) * 2. - 1.;
        at = vec3(position.x, TOP - row * drop, held * (zig * fold + .018 * position.z) - .06);
        cell = vec2(position.x * 2., row);
        world = (modelMatrix * vec4(at, 1.)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
      }`,fragmentShader:`
      uniform float rail, power, relief, clock, eyeline, facing;
      varying vec2 cell;
      varying vec3 at, world;
      void main() {
        float band = floor(cell.y), v = cell.y - band;
        float lean = .5 * (mod(band, 2.) < .5 ? v : 1. - v);
        vec2 slope = vec2(cell.x - lean, cell.x + lean);
        vec3 crease = vec3(abs(fract(slope + .5) - .5) * .468, min(v, 1. - v) * CLOTH);
        vec2 sheet = vec2(cell.x * .5, cell.y * CLOTH);
        float pixel = .7 * max(length(dFdx(sheet)), length(dFdy(sheet)));
        float width = .0045 + pixel;
        vec3 wire = (1. - smoothstep(vec3(0.), vec3(width), crease)) * min(1., .011 / width);
        vec3 haze = exp(-crease * 24.);
        float thread = wire.x + wire.y + .5 * wire.z, glow = haze.x + haze.y + .4 * haze.z;

        // Every pane has its own smoke, so the sheet reads as cut glass.
        vec3 face = normalize(cross(dFdx(world), dFdy(world))), view = normalize(cameraPosition - world);
        float square = abs(dot(face, view)), sheen = pow(1. - square, 3.);
        vec2 id = floor(slope);
        float pane = fract(sin(dot(vec3(id, band), vec3(41.3, 87.7, 19.1))) * 917.7);
        vec3 bounce = reflect(-view, face * sign(dot(face, view)));
        float lamp = pow(max(0., 1. - abs(bounce.y - .5) * 1.8), 5.) * pane;

        vec2 away = at.xy - vec2(0., eyeline);
        float reach = length(away * vec2(1., .8)), well = smoothstep(.42, 1.35, length(away * vec2(1.7, .92)));
        float draw = .26 + .95 * exp(-reach * .55) + .8 * exp(-max(at.y - rail, 0.) * 2.2);
        // A slow swell leaves the eye. It never drops the light by more than a tenth.
        draw *= 1. + .1 * sin(reach * 1.1 - clock * .7);
        draw *= well * smoothstep(0., 1.2, power * 9.5 - reach);
        float front = smoothstep(-.05, .05, view.z * facing);
        vec3 hot = mix(vec3(1.8, .50, .085), vec3(1.0, .84, .60), relief);
        vec3 deep = mix(vec3(.074, .0075, .0075), vec3(.05, .045, .045), relief);
        vec3 color = deep * (.3 + pane) * (.55 + .5 * square) + (deep * 2. + .012) * sheen + vec3(.16, .07, .03) * lamp;
        float cover = mix(.40, .58, pane) + .25 * sheen;
        #ifdef TONE_MAPPING
          // Without the HDR target this blends after tone mapping, which lifts dark smoke into haze.
          color *= .22;
          cover *= .86;
        #endif
        color += hot * draw * (thread * mix(.34, 1., front) + .06 * glow * mix(.25, 1., front));
        gl_FragColor = vec4(color, clamp(cover * (1. - .4 * relief) + .5 * thread * draw, 0., .96));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function i_(){let i=[],e=[],t=4*Math.ceil(Ll)+2;for(let s=0;s<=Ul;s++)for(let r=0;r<t;r++){let o=(r-(s%2?.5:0))/2-Math.ceil(Ll);i.push(fa(o,-Ll,Ll),s,(r*7+s*3)%5/2-1)}for(let s=0;s<Ul;s++)for(let r=1;r<t;r++){let o=s*t+r,a=o-1,c=o+t,l=c-1;s%2?e.push(a,l,o,o,l,c):e.push(a,l,c,a,c,o)}let n=new Ye;return n.setIndex(e),n.setAttribute("position",new Te(i,3)),n.boundingSphere=new pn(new V(0,3.1,0),8.6),n}function s_(i){return new Mt({uniforms:i,vertexShader:`
      varying vec3 p, ray, toward, vWorld, skin;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.);
        mat3 local = transpose(mat3(modelMatrix));
        p = position;
        ray = local * (w.xyz - cameraPosition);
        toward = local * (cameraPosition - modelMatrix[3].xyz);
        skin = mat3(modelMatrix) * normal;
        vWorld = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      uniform float iris, attention, relief, clock;
      varying vec3 p, ray, toward, vWorld, skin;
      ${Pl}
      void main() {
        vec3 d = normalize(ray);
        vec2 slide = d.xy / max(-d.z, .25);
        vec2 look = clamp(toward.xy / max(toward.z, .6) * .24, vec2(-.075, -.27), vec2(.075, .27));
        look = mix(vec2(0., .05), look, attention);
        vec2 q = p.xy + slide * .085 - look;
        float r = length(q), size = .178 * (.35 + .65 * iris);
        float soft = max(fwidth(r), .0006);

        // Slit pupil: two arcs meeting above and below.
        float tall = size * .86, slit = (.022 + .030 * (1. - iris) + .006 * attention) * max(0., 1. - q.y * q.y / (tall * tall));
        float pupil = abs(q.x) - slit;
        float angle = atan(q.x, q.y);
        float fine = 1. - smoothstep(.05, .16, fwidth(angle));
        float strand = .5 + .5 * cos(angle * 58. + 2.4 * sin(angle * 13.) + r * 40.);
        strand = mix(.5, strand * (.55 + .45 * cos(angle * 21. + 1.7)), fine);
        float inside = smoothstep(size + soft, size - soft, r);
        vec3 hot = mix(vec3(2.3, .70, .10), vec3(1.2, .95, .62), relief), low = mix(vec3(.62, .055, .012), vec3(.3, .22, .14), relief);
        vec3 color = mix(low, hot, .15 + .55 * strand) * inside * (.25 + .85 * smoothstep(size, size * .25, r));
        color += hot * 1.25 * exp(-max(pupil, 0.) * 95.) * inside;
        color += hot * .8 * exp(-abs(r - size * .93) * 260.);
        color *= smoothstep(-.0015, .0015 + soft, pupil + step(tall, abs(q.y)));

        // Steps in the well fall away behind the iris.
        for (int i = 1; i < 4; i++) {
          float k = float(i);
          vec2 s = p.xy + slide * (.085 - .020 * k) - look * (1. - .28 * k);
          float ring = abs(length(s * vec2(1., .80 - .07 * k)) - size * (1.12 + .27 * k));
          color += low * (.55 / k) * exp(-ring * 240.);
        }
        color += low * .10 * exp(-max(r - size, 0.) * 14.);
        color *= iris;
        color += vec3(.002, .0024, .004);

        vec3 normal = normalize(skin), view = normalize(vWorld - cameraPosition);
        float fresnel = .04 + .96 * pow(1. - clamp(-dot(normal, view), 0., 1.), 5.);
        color += gallery(vWorld, reflect(view, normal), .02, 1.) * fresnel * 2.;
        gl_FragColor = vec4(color, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function r_(){let i=document.createElement("canvas");i.width=768,i.height=320;let e=i.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060a12",e.fillRect(0,0,768,320),e.fillStyle="#ff9a3c",e.fillRect(0,0,768,8),e.fillRect(0,312,768,8),e.fillRect(36,158,696,4),e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(104,36),e.lineTo(160,132),e.lineTo(48,132),e.closePath(),e.stroke(),e.fillRect(98,68,12,31),e.fillRect(98,106,12,12),e.textBaseline="middle",e.textAlign="center",e.font="bold 112px Arial, sans-serif",e.fillText("VESPER",464,88,520),e.fillStyle="#fff0d8",e.fillText("LAB SEALED",384,240,690);let t=new sn(i);return t.colorSpace=yt,t.anisotropy=4,new ut({map:t,toneMapped:!1})}function o_(i,e,t,n,s,r){let o=new Float64Array(8*n);for(let a=0;a<4*n;a++){let c=a/(2*n)*Math.PI-Math.PI/2,l=a<2*n?1:-1,u=l*Math.sin(l>0?c:c-Math.PI);o[2*a]=s+l*i/2*(1-u*u),o[2*a+1]=r+e/2*u}return o}var mp=.252,ha=.515;function a_(i){let{gold:e}=Mu,t=i.joint("Lintel",null,0,bs,0),n=i.joint("Rail",null,0,Jr,0),s=i.joint("Bolts",n,0,0,0),r=i.joint("Vesper",null,0,ua,0),o=[0,1,2].map(u=>i.joint("Lid "+u,r,0,0,0));function a(u,h){let d=[[.052,-.105],[.074,-.03],[.05,.018],[.05,.04],[.034,.078],[-.04,.078],[-.06,.03],[-.06,-.105]],f=(g,x,m,p)=>{let y=new Float64Array(16);return d.forEach(([E,S],M)=>{y[2*(7-M)]=E*g,y[2*(7-M)+1]=h*S*x}),y};for(let g=-8;g<8;g++){let x=g*.995+.012,m=x+.971;i.sweep(u,"x",[[x,.94,.94,0,ts],[x+.012,1,1,0],[m-.012,1,1,0],[m,.94,.94,0]],{k:2,shape:f,caps:[!0,!0]})}i.block(u,Su,[0,-.012*h,-.004],15.94,.15,.088)}a(n,1),a(t,-1),i.block(n,Dl,[0,.029,.0515],15.9,.01,.006),i.block(t,Dl,[0,-.029,.0515],15.9,.01,.006);for(let u=-31;u<=31;u++){if(u%4===0)continue;let h=u*.249;i.gem(n,Li,h,-.036,.058,[[-.04,-.046],[.04,-.046],[.026,.034],[-.026,.034]],.085),i.gem(n,dp,h,-.052,.118,[[-.0085,-.01],[.0085,-.01],[0,.012]],.012)}for(let u=-8;u<=8;u++){let h=fa(u*.995,-7.9,7.9);i.block(n,Li,[h,-.012,-.005],.085,.215,.128,.012),i.block(n,e,[h,.054,.0605],.04,.01,.006,.002),i.block(t,Li,[h,.012,-.005],.085,.215,.128,.012),u%2!==0&&i.turned(s,"y",[[.02,.017,Li],[.15,.017],[.15,.0235,e],[.158,.0265],[.176,.0265],[.186,.019]],{k:4,at:[h,0,-.005],caps:[!1,!0]})}for(let u of[-6,-3.98,-1.99,1.99,3.98,6]){i.sweep(t,"y",[[Jr-bs+.08,.03,.03,.006,ts],[-.1,.03,.03,.006]],{k:2,at:[u,0,-.135],blend:[n,-.1,Jr-bs+.08]});for(let[h,d]of[[t,-1],[n,1]])i.block(h,Li,[u,.085*d,-.105],.07,.06,.1,.01)}((u,h,d,f,g)=>i.sweep(u,"y",[[h,.016,.03,.006,ts],[f,g,.034,.006]].sort((x,m)=>x[0]-m[0]).map((x,m)=>[...x.slice(0,4),m?void 0:ts]),{k:2,at:[0,0,-.02],blend:[d,h,f]}))(r,.8,t,bs-ua-.05,.016);let l=[[-.105,.16,.44,0,Su],[-.1,.44,1.08,0,Li],[-.06,.64,1.4,0],[-.052,.66,1.44,0,ts],[-.01,.8,1.64,0],[.036,.83,1.69,0],[.058,.81,1.655,0],[.058,.806,1.65,0,e],[.066,.794,1.628,0],[.066,.776,1.6,0],[.06,.77,1.588,0],[.06,.768,1.585,0,ts],[.078,.7,1.44,0],[.078,.69,1.42,0,Li],[.07,.678,1.395,0],[.056,.674,1.386,0,Dl],[.056,.66,1.358,0],[.056,.659,1.356,0,ts],[.084,.64,1.316,0],[.084,.632,1.3,0],[.05,.57,1.18,0],[.05,.566,1.172,0,Li],[.057,.558,1.156,0],[.056,.546,1.13,0],[.04,.528,1.09,0,Su],[-.02,.52,1.075,0]];i.sweep(r,"z",l,{k:9,shape:o_,caps:[!0,!1]});for(let u of[-1,1])for(let[h,d]of[[.4,.34],[0,0],[-.4,-.34]]){let f=u*.415*(1-(h/.845)**2);i.block(r,Li,[f,h,-.002,0,0,u*-d],.05,.115,.12,.012),i.block(r,dp,[f+u*.001,h,.0595,0,0,u*-d],.009,.05,.004,.001)}for(let u of[-1,1])for(let h=0;h<3;h++){let d=o[h],f=o[h+1]??r;i.sheet(4,17,h?Li:ts,(g,x)=>{let m=u>0?g:3-g,p=2*x-1,y=u*mp*(1-p*p),E=-.55*p,S=.022-.03*p*p,M=h?ts:Dl;return[{p:[y,p*ha,S-.014],normal:[-u,E,.25],bone:d,coat:M,tone:h?1.5:1},{p:[y+u*.001,p*ha,S],normal:[-u*.4,E,1],bone:d,coat:M,tone:h?1.5:1},{p:[y+u*.012,p*ha,S+.001],normal:[u*.35,E,1],bone:d,tone:1.15},{p:[y+u*.016*(h===2?2:1),p*ha,S-.016],normal:[u*.6,E,1],bone:f,tone:.4}][m]})}return{lintel:t,rail:n,bolts:s,eye:r,lids:o}}function c_(){let i=[],e=[],t=[];for(let o=0;o<19;o++)for(let a=0;a<9;a++){let c=2*o/18-1,l=2*a/8-1,u=(mp+.012)*(1-c*c);if(i.push(l*u,c*(ha+.01),-.018+.022*(1-l*l)*(1-c*c)),e.push(.35*l,.3*c,1),a&&o){let h=o*9+a;t.push(h-9-1,h-9,h,h-9-1,h,h-1)}}let r=new Ye;return r.setIndex(t),r.setAttribute("position",new Te(i,3)),r.setAttribute("normal",new Te(e,3)),r}function gp(i){let e=new ct;e.name="Vesper lockdown",e.position.z=-3.7,i.add(e);let t=_=>({value:_}),n={limb:t(new Be(.1,.24,.62)),house:t(.5),lamp:t(1),relief:null},s=t(0),r=t(0),o=t(Jr),a=t(ua),c=Eu(e),{lintel:l,rail:u,bolts:h,eye:d,lids:f}=a_(c);c.finish(bu(n),new V(0,3.1,0),8.8);let g=[-4.17,4.17].map(_=>{let v=new St(1.348,.571).translate(_,.405,.004),T=v.attributes.uv;return{plate:v,uv:T}}),x=new Ye;x.setIndex([0,2,1,2,3,1,4,6,5,6,7,5]),x.setAttribute("position",new Te(g.flatMap(({plate:_})=>[..._.attributes.position.array]),3)),x.setAttribute("uv",new Te(g.flatMap(({uv:_})=>[..._.array]),2)),g.forEach(({plate:_})=>_.dispose());let m=new Ce(x,r_());u.add(m);let p=n_({rail:o,clock:r,eyeline:a,relief:s,slack:t(0),power:t(0),facing:t(1)}),y=new Ce(i_(),p);e.add(y);let E=new Ce(c_(),s_({limb:n.limb,house:n.house,clock:r,relief:s,iris:t(0),attention:t(0)}));d.add(E);let S=0,M=ua,b={},L=[.012,.37,.71],F=[.93,.965,1];function C(_,v,T){if(S=v>=1?T?Fl:0:fa(S+(T?v:-1.35*v),0,Fl),e.visible=S>0,!!e.visible){s.value=Qy(s.value,T?0:1,v>=1?99:5,v),t_(S,b),u.position.y=o.value=b.rail,p.uniforms.slack.value=b.slack,p.uniforms.power.value=b.power,r.value=_,l.position.y=bs+.12*(1-b.clamp),h.position.y=.16*(1-b.bolts),d.position.y=a.value=Math.max(M,b.rail+.6),d.position.z=.035;for(let R=0;R<f.length;R++)f[R].scale.x=pp(L[R],F[R],b.lids);E.material.uniforms.iris.value=b.iris,E.material.uniforms.attention.value=b.gaze,m.rotation.x=(1-b.notice)*Math.PI/2,m.visible=b.notice>0,n.lamp.value=(.25+.75*b.power)*(1-.35*s.value)}}function w(_){e.rotation.y=_?Math.PI:0,p.uniforms.facing.value=_?-1:1,M=_?e_:ua}return C(0,1,!1),{update:C,faceLab:w}}var xp=2*Math.PI;function l_(i){i.fragmentShader=i.fragmentShader.replace("void main() {",`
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
  `)}function h_(){let i=117,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/2147483648-1;function t(f){let g=1024/f,x=Float32Array.from({length:g*g},e);return(m,p)=>{let y=m/f,E=p/f,S=Math.floor(y),M=Math.floor(E),b=(S+1)%g,L=M*g,F=(M+1)%g*g,C=y-S,w=E-M,_=x[L+S]*(1-C)+x[L+b]*C,v=x[F+S]*(1-C)+x[F+b]*C;return _*(1-w)+v*w}}let n=t(64),s=t(16),r=t(4),o=Float32Array.from({length:16},e),a=new Uint8ClampedArray(1024*1024*4),c=new Uint8ClampedArray(a.length);for(let f=0;f<1024;f++){let g=e();for(let x=0;x<1024;x++){let m=4*(1024*f+x),p=Math.min(x%256,255-x%256),y=Math.min(f%256,255-f%256),E=o[(f>>8)*4+(x>>8)],S=n(x,f)+s(x,f)*.8,M=r(x,f)*4+e()*1.8+g,b=E*3+S*5+M,L=134+S*15+M*2,F=83+E*5+S*19+M*2,C=159,w=Math.min(p,y,p+y-4);w<=2&&(b=w<1?-27:w===1?-9:16,L=w<1?0:w===1?60:115,F=w<1?211:86,C=w<1?42:160),a[m]=23+b,a[m+1]=35+b,a[m+2]=51+b;let _=(p-12)**2+(y-12)**2;if(_<24){let v=_<11&&(y!==12||Math.abs(p-12)>2);a[m]=v?98:7,a[m+1]=v?73:13,a[m+2]=v?51:19,L=v?116:32,F=v?56:171}a[m+3]=c[m+3]=255,c[m]=L,c[m+1]=F,c[m+2]=C}}function l(f){let g=new zt(new Uint8Array(f.buffer),1024,1024);return g.wrapS=g.wrapT=_t,g.repeat.set(4,5.5),g.offset.x=.125,g.generateMipmaps=!0,g.magFilter=mt,g.minFilter=At,g.anisotropy=8,g.needsUpdate=!0,g}let u=l(a);u.colorSpace=yt;let h=l(c),d=new je({map:u,metalness:1,metalnessMap:h,roughness:1,roughnessMap:h,bumpMap:h,bumpScale:.42});return d.onBeforeCompile=l_,d}function u_(i,e,t,n=!1){let s=[],r=[],o=n?[-1,-.76,.76,1]:[-1,1];function a(h,d){for(let f=0;f<h.length;f++){let g=h[Math.max(0,f-1)],x=h[Math.min(f+1,h.length-1)],m=x.x-g.x,p=x.y-g.y,y=.5*d/Math.hypot(m,p),E=h[f];for(let S of o){let M=t*.001-(n&&Math.abs(S)===1?7e-4:0),b=s.length/3,L=b-o.length;s.push(E.x+S*y*p,M,E.y-S*y*m),f>0&&S!==-1&&r.push(L-1,b-1,b,L-1,b,L)}}}let c=(h,d,f,g,x)=>a([new me(h,d),new me(f,g)],x);function l(h,d,f,g){let x=new Ir(0,-1.6,h,d,f);a(x.getPoints(Math.ceil((f-d)*32)),g)}function u(){let h=new Ye;h.setAttribute("position",new Te(s,3)),h.setIndex(r),h.computeVertexNormals(),e.polygonOffset=!0,e.polygonOffsetUnits=-t;let d=new Ce(h,e);d.receiveShadow=!0,i.add(d)}return{line:c,arc:l,ribbon:a,finish:u}}function f_(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");if(!t)return;let n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(0,5,11,.91)"),n.addColorStop(.45,"rgba(0,5,11,.72)"),n.addColorStop(1,"rgba(0,5,11,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let s=[[0,-1.6,4.4,4.4],[0,0,3.3,1.65],[-4,-5.28,3.5,2],[4,-5.28,3.5,2]],r=new qi(new St().rotateX(-Math.PI/2),new ut({map:new sn(e),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-8}),s.length);s.forEach(([o,a,c,l],u)=>{r.setMatrixAt(u,new We().makeScale(c,1,l).setPosition(o,.007,a))}),i.add(r)}function vp(i){let e=new ct;e.name="Observatory deck",i.add(e);let t=new Ce(new St(16,22).rotateX(-Math.PI/2),h_());t.position.z=3,t.receiveShadow=!0,e.add(t);let n=(y,E,S=0)=>new je({color:y,metalness:.64,roughness:E,emissive:y,emissiveIntensity:S}),s=(y,E=1)=>new ut({color:new Be(y).multiplyScalar(E)}),r={main:s(0),gate:s(0),archive:s(0)},o=[],a=(y,E,S)=>{let M=u_(e,y,E,S);return o.push(M),M},c=a(n(9130799,.3),1,!0),l=a(n(462360,.64),2),u=a(n(14389572,.24,.13),3,!0),h=a(n(2900308,.34),3,!0),d=a(n(3283730,.42),4),f=a(s(16751925,3.1),5),g=a(r.main,6),x=Math.PI/2+.34,m=Math.PI/2+xp-.34;c.arc(1.84,x,m,.102),l.arc(1.84,x,m,.074),u.arc(1.84,x,m,.046),u.arc(2.01,x,m,.017);for(let y=1;y<16;y++){let E=Math.PI/2+y*xp/16,S=y===1||y===15?.04:.065;f.arc(1.84,E-S,E+S,.022);for(let M of[-.042,0,.042]){let b=E+M,L=M?1.965:1.906;u.line(L*Math.cos(b),-1.6+L*Math.sin(b),1.998*Math.cos(b),-1.6+1.998*Math.sin(b),M?.01:.017)}}for(let y of[-1,1]){let E=y*.31;c.line(E,.12,E,4.95,.164),l.line(E,.12,E,4.95,.14),u.line(E,.12,E,4.95,.102),d.line(E,.12,E,4.95,.052);for(let L=0;L<8;L++){let F=.14+L*.6;f.line(E,F,E,F+.56,.027),u.line(E+y*.061,F+.565,E+y*.061,F+.595,.008)}g.line(y*.145,.76,0,.63,.042),g.line(y*.42,1.66,y*.8,1.66,.046),l.line(y*.42,1.66,y*.8,1.66,.096);let S=a(y<0?r.gate:r.archive,6),M=new vi;M.moveTo(y*.91,1.66),M.bezierCurveTo(y*2.18,1.66,y*2.64,1.32,y*2.64,.5),M.lineTo(y*2.64,-2.16),M.bezierCurveTo(y*2.64,-3.52,y*4,-3.4,y*4,-4.6);let b=M.getPoints(24);c.ribbon(b,.112),l.ribbon(b,.084),S.ribbon(b,.043);for(let L of[.33,-1.9])for(let F of[-1,1])S.line(y*2.64+F*.12,L,y*2.64,L-.115,.041);u.line(y*3.45,-4.63,y*4.55,-4.63,.034);for(let L of[-6,-3,0,3,9,12]){let F=y*6.95;c.line(F,L-.96,F,L+.96,.45),l.line(F,L-.93,F,L+.93,.39);for(let C=-11;C<=11;C++){let w=L+C*.08;h.line(F-.193,w,F+.193,w,.04)}}for(let L of[-5.2,-2.6,0,2.6,5.2,7.8,10.4,13]){let F=y*(L<4?5.74:3.07);c.line(F,L-.81,F,L+.81,.21),l.line(F,L-.78,F,L+.78,.17),u.line(F,L-.68,F,L+.68,.09),d.line(F,L-.66,F,L+.66,.06),f.line(F,L-.64,F,L+.64,.031),u.line(F,L+.69,F,L+.75,.105)}u.line(y*2.77,4.32,y*2.77,13.95,.045);for(let L=0;L<18;L++){let F=4.5+L*.5;u.line(y*2.745,F,y*(L%4?2.65:2.4),F,.034)}for(let L of[4,8.35,12.6]){l.line(y*3.42,L,y*4.38,L,.24);for(let F=0;F<6;F++){let C=y*(3.49+F*.15);u.line(C,L-.095,C+y*.085,L+.095,.072)}f.line(y*3.45,L-.17,y*4.36,L-.17,.035)}}for(let y of o)y.finish();f_(e);function p(y){for(let E of["main","gate","archive"])r[E].color.setHex(E===y?8908781:3359568),E===y&&r[E].color.multiplyScalar(2)}return p(null),{setTarget:p}}var yn=Math.PI,Nl=3424336,Ei=1058889,cn=396825,yp=15784635,xt=15904087,wn=9982242,da=12173001;function Bl(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");if(!s)return null;t(s);let r=new sn(n);return r.colorSpace=yt,r.anisotropy=4,r}function d_(i){let e=i.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),i.fillStyle=e,i.fillRect(0,0,256,256),i.translate(128,128),i.strokeStyle="#ae7741",i.lineWidth=1.9;for(let t=0;t<4;t++)i.beginPath(),i.moveTo(0,-128),i.bezierCurveTo(8,-88,40,-74,65,-71),i.lineTo(71,-65),i.bezierCurveTo(74,-40,88,-8,128,0),i.stroke(),i.beginPath(),i.ellipse(0,-118,3.5,9,0,0,2*yn),i.stroke(),i.rotate(yn/2)}function p_(i){i.translate(512,512);let e=i.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),i.fillStyle=e,i.fillRect(-512,-512,1024,1024),i.strokeStyle="#477299",i.lineWidth=1.2;for(let t=1;t<=8;t++)i.beginPath(),i.arc(0,0,t*55,0,2*yn),i.stroke();for(let t=0;t<24;t++)i.beginPath(),i.moveTo(0,-76),i.lineTo(0,-441),i.stroke(),i.rotate(yn/12);for(let t=0;t<315;t++){let n=t*2.399963,s=440*Math.sqrt((t+1)/315),r=t%13===0?3:1.4;i.fillStyle=t%4?"#abd6ed":"#ffd997",i.beginPath(),i.arc(s*Math.cos(n),s*Math.sin(n),r,0,2*yn),i.fill()}}function _p(i){let e=new je({vertexColors:!0,metalness:.38,roughness:.32}),t=new je({vertexColors:!0,metalness:.65,roughness:.23}),n=Bl(256,256,d_);n&&(n.wrapS=n.wrapT=_t,n.repeat.set(7,5));let s=new je({map:n,color:n?16777215:Ei,metalness:.32,roughness:.25}),r=new je({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new je({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new je({color:4759499,emissive:3525119,emissiveIntensity:1.5}),c=new je({color:16759393,emissive:16745998,emissiveIntensity:2.6}),l=[],u=new Map,h;function d(v,T,R,P,I,A=0,U=0){let B=v.index?v.toNonIndexed():v;B!==v&&v.dispose(),B.rotateX(A).rotateZ(U).translate(R,P,I);let k=T===xt||T===wn||T===da,z=T.isMaterial?T:k?t:e;if(z.vertexColors){let G=new Be(T),J=new Float32Array(B.attributes.position.count*3);for(let W=0;W<J.length;W+=3)G.toArray(J,W);B.setAttribute("color",new st(J,3))}u.has(z)||u.set(z,[]),u.get(z).push(B)}function f(v,T,R,P,I,A,U,B=0,k=0){d(B?new es(I,A,U,1,B):new rt(I,A,U),v,T,R,P,0,k)}function g(v,T,R,P,I,A){d(new gt(I,I,A,I>.2?64:I<.04?12:32),v,T,R,P,yn/2)}function x(v,T,R,P,I,A){d(new en(I,A,6,I>.25?80:32),v,T,R,P)}function m(v,T,R,P){let I=[];for(let B=0;B<=16;B++){let k=B*yn/8,z=P*(B%2?.25:B%4?.73:1);I.push([z*Math.cos(k),z*Math.sin(k),0])}let A=[];for(let B=0;B<16;B++)A.push(0,0,P*.25,...I[B],...I[B+1]);let U=new Ye;U.setAttribute("position",new Te(A,3)),U.setAttribute("uv",new st(new Float32Array(A.length/3*2),2)),U.computeVertexNormals(),d(U,xt,v,T,R)}function p(v,T,R,P,I,A,U,B=!1){let k=Math.round(1024*I/P),z=Bl(1024,k,G=>{G.fillStyle=B?"#ffe8b9":"#061221",G.fillRect(0,0,1024,k),G.strokeStyle=B?"#7f4217":"#bf873e",G.lineWidth=3,G.strokeRect(8,8,1008,k-16),G.fillStyle=B?"#152432":"#f5ead4",G.font="bold "+Math.round(k*.42)+"px sans-serif",G.fillText(A,38,k*.49,948),G.fillStyle=B?"#8b3011":"#92f3ed",G.font="bold "+Math.round(k*.23)+"px monospace",G.fillText(U,40,k*.83,944)});z&&d(new St(P,I),new ut({map:z,toneMapped:!1}),v,T,R)}function y(v,T,R){h=new ct,h.name=T,h.rotation.y=-v*yn/2,h.position.set(v*7.96,0,-1),i.add(h),f(cn,0,1.48,.17,2.82,2.96,.34,.13),f(Ei,0,1.76,.32,2.68,2.26,.21,.1),f(cn,0,1.69,.411,2.48,1.98,.08,.04),d(new St(2.42,1.92),s,0,1.73,.453),f(cn,0,.12,.53,2.68,.24,1.04,.065),f(wn,0,.191,.545,2.71,.074,1.048,.025),f(Ei,0,.43,.56,2.73,.466,1.04,.07),f(Nl,0,.71,.58,2.85,.13,1.116,.04),f(xt,0,.719,1.141,2.77,.038,.018),f(c,0,.657,1.119,2.58,.011,.012),f(xt,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,T,R),f(Ei,0,2.805,.51,2.83,.23,.94,.075),f(wn,0,2.82,.976,2.69,.12,.029,.012),f(cn,0,2.82,.989,2.62,.08,.019),f(xt,0,2.728,.965,2.68,.021,.028);for(let P=-2;P<=2;P++)f(c,P*.522,2.82,1,.403,.023,.013);for(let P of[-1,1]){let I=1.305*P;f(Nl,I,1.73,.505,.196,1.936,.48,.052),f(xt,I,1.73,.735,.148,1.914,.053,.026),f(Ei,I,1.73,.756,.117,1.893,.033,.016),f(wn,I,1.73,.776,.047,1.39,.018),f(c,I,1.73,.787,.013,1.272,.01),f(xt,1.203*P,1.73,.49,.032,1.932,.07),f(cn,P*1.154,.43,1.075,.235,.285,.023);for(let A=-2;A<=2;A++)f(Nl,P*1.154,.43+A*.05,1.097,.211,.02,.03);for(let A of[.919,2.541])g(cn,I,A,.778,.097,.042),x(xt,I,A,.8,.089,.01),m(I,A,.801,.074)}}function E(){for(let[v,T]of u){h.add(new Ce(Gt(T),v));for(let R of T)R.dispose()}u.clear()}y(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),f(wn,0,1.987,.493,2.308,1.17,.08,.039),f(Ei,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let S=1.935,M=1.496;for(let v of[-1,1]){let T=v*.637,R=v<0?.328:.245;g(cn,T,S,.589,.431,.068),x(wn,T,S,.624,.418,.012),g(6500384,T,S,.674,R,.104);for(let Y=R-.014;Y>.126;Y-=.027)x(3742742,T,S,.726,Y,.003);x(xt,T,S,.756,.389,.022),x(da,T,S,.762,.353,.009);for(let Y=0;Y<6;Y++){let X=Y*yn/3+v*.28,$=-Math.sin(X),te=Math.cos(X);f(xt,T+.24*$,S+.24*te,.75,.066,.296,.03,.012,X),f(Ei,T+.24*$,S+.24*te,.765,.038,.214,.009,0,X),g(yp,T+.389*$,S+.389*te,.778,.012,.009)}g(wn,T,S,.754,.119,.063),g(Ei,T,S,.795,.098,.026),x(xt,T,S,.807,.086,.009),m(T,S,.81,.071);let P=.365,I=.054,A=P-Math.abs(T),U=M-S,B=Math.atan2(U,A)+Math.acos((R-I)/Math.hypot(A,U)),k=T+v*R*Math.cos(B),z=S+R*Math.sin(B),G=v*(P+I*Math.cos(B)),J=M+I*Math.sin(B);f(9848106,(k+G)/2,(z+J)/2,.674,Math.hypot(k-G,z-J),.009,.088,0,Math.atan2(J-z,G-k)),g(da,v*P,M,.647,I,.18);let W=yn/2+B;d(new gt(I+.004,I+.004,.088,12,1,!0,v<0?-W:0,W),9848106,v*P,M,.674,yn/2),g(xt,v*P,M,.743,.061,.018),g(cn,v*P,M,.755,.024,.009);for(let Y=0;Y<4;Y++)f(Y===3?c:a,v*(.91+Y*.052),1.513,.563,.033,.062,.018)}f(9848106,0,M-.058,.674,.73,.009,.088),f(cn,0,1.512,.67,.39,.139,.227,.02),f(xt,0,1.512,.788,.29,.063,.021),f(cn,0,1.512,.799,.237,.029,.01),g(cn,0,S,.657,.195,.203),g(wn,0,S,.768,.184,.083),x(xt,0,S,.801,.172,.019),g(o,0,S,.865,.143,.142);for(let v of[.829,.877,.925])x(xt,0,S,v,.144,.008);d(new Qt(.138,32,18).scale(1,1,.61),o,0,S,.932),x(c,0,S,.999,.084,.01),g(c,0,S,1.012,.042,.014),f(cn,-.21,.807,.785,1.68,.064,.613,.025),f(r,-.21,1.114,.784,1.59,.555,.55,.052);for(let v of[-1,1]){let T=-.21+v*.622;f(wn,T,1.114,.784,.107,.568,.564,.02),f(yp,T,1.114,1.068,.074,.519,.017);for(let R of[.903,1.324])g(cn,T,R,1.079,.026,.015),g(xt,T,R,1.089,.018,.012),f(cn,T,R,1.096,.023,.005,.004,0,v*.68);f(wn,-.21,1.114+v*.202,1.053,1.073,.024,.026,.01)}f(cn,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),f(wn,.899,.802,.712,.438,.054,.462,.02),f(Ei,.899,1.101,.712,.405,.572,.436,.035),g(cn,.899,1.197,.948,.137,.04),x(xt,.899,1.197,.976,.115,.014);for(let v=-2;v<=2;v++)f(v===2?c:a,.899+v*.053,.925,.939,.032,.068,.02);for(let v of[-.039,.039])for(let T of[-.039,.039])g(da,.899+v,1.197+T,.98,.015,.028);E(),y(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let b=1.727;g(cn,0,b,.467,.931,.032);let L=Bl(1024,1024,p_),F=new je({map:L,metalness:.18,roughness:.38,color:L?13886719:Ei});d(new Fs(.912,96),F,0,b,.485),x(wn,0,b,.488,.911,.028),x(xt,0,b,.509,.919,.01),x(xt,0,b,.493,.821,.009),x(a,0,b,.488,.807,.003);for(let v=0;v<60;v++){let T=v*yn/30,R=-.857*Math.sin(T),P=b+.857*Math.cos(T);v%15===0?m(R,P,.488,.032):f(v%5?da:xt,R,P,.493,.009,v%5?.026:.053,.013,0,T)}for(let v of[-1,1]){let T=v*1.109;f(wn,T,b,.497,.088,1.691,.091,.028),f(xt,T,b,.541,.031,1.598,.016);for(let R of[b-.768,b+.768])g(wn,T,R,.573,.081,.098),g(Ei,T,R,.629,.065,.025),x(xt,T,R,.643,.06,.007),m(T,R,.643,.049)}g(wn,0,b,.531,.174,.09),x(xt,0,b,.567,.167,.014),g(Nl,0,b,.644,.093,.147);for(let v=0;v<16;v++){let T=v*yn/8;f(xt,-.143*Math.sin(T),b+.143*Math.cos(T),.607,.015,.074,.067,0,T)}x(xt,0,b,.641,.16,.009),d(new Qt(.133,36,24),c,0,b,.8);let C=Bl(256,128,v=>{for(let T=0;T<128;T++){let R=.8+.13*Math.cos(.32*T)+.07*Math.sin(T*1.12);v.fillStyle="hsl(0 0% "+Math.round(100*R)+"%)",v.beginPath(),v.moveTo(0,135);for(let P=0;P<=256;P+=2){let I=P*yn/128;v.lineTo(P,T+Math.sin(T*yn/128)*(4*Math.sin(2*I)+2*Math.cos(5*I+T*.1)))}v.lineTo(256,135),v.fill()}});function w(v,T,R,P,I,A,U){let B=new en(1,.006/v,6,120);B.scale(v,T,v),d(B,xt,0,b,.8,R);let k=new Ce(new Qt(P,32,20),new je({color:I,map:C,metalness:.19,roughness:.22}));if(P>.08){let z=new Ce(new Go(P*1.24,P*1.57,64),new je({color:xt,metalness:.56,roughness:.29,side:tn}));z.rotation.x=yn/2,k.add(z);let G=new Ce(new en(P*1.69,.003,6,64),z.material);z.add(G),k.rotation.set(-.36,0,0,"ZXY")}h.add(k),l.push({planet:k,a:v,yRadius:T*Math.cos(R),depth:T*Math.sin(R),speed:A,phase:U,ringed:P>.08})}w(.315,.269,.33,.043,15631189,.65,.5),w(.528,.426,-.352,.062,5753832,.39,2.61),w(.77,.59,.257,.088,15840876,.21,4.16),w(1.012,.763,-.23,.057,12314592,.13,5.95),E();function _(v){for(let T of l){let R=T.phase+T.speed*v,P=Math.sin(R),I=Math.cos(R);T.planet.position.set(T.a*I,b+T.yRadius*P,.8+T.depth*P),T.ringed&&(T.planet.rotation.z=Math.atan2(T.a*P,T.yRadius*I)),T.planet.rotation.y=R*.65}o.emissiveIntensity=2.15+.42*Math.sin(v*2.2)}return _(0),{update:_}}var ns=2*Math.PI,{sin:ln,cos:oi}=Math,{smoothstep:ai,lerp:pa}=wt,Tu=4801097,Sp=3486266,wp=13285022,Mp=1124689,Au=15180625,m_=15913885;function bp(i){let t=new Uint8Array(65536),n=1949;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=Array.from({length:256},()=>[s(),s()]);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l;if(i)l=.55+.21*oi(ns*(c+a)/8)+.17*ln(ns*(c-a)/4);else{let d=c/8,f=a/8,g=9,x=9;for(let m=Math.floor(d)-1;m<=Math.floor(d)+1;m++)for(let p=Math.floor(f)-1;p<=Math.floor(f)+1;p++){let[y,E]=r[(m&15)+(p&15)*16],S=(d-m-y)**2+(f-p-E)**2;S<g?(x=g,g=S):S<x&&(x=S)}l=.15+.65*ai(x-g,0,.26)}let u=150+Math.floor(76*l+28*s()),h=(a*128+c)*4;t[h]=t[h+1]=t[h+2]=u,t[h+3]=255}let o=new zt(t,128,128);return o.wrapS=o.wrapT=_t,o.generateMipmaps=!0,o.minFilter=At,o.magFilter=mt,o.needsUpdate=!0,new je({vertexColors:!0,map:o,bumpMap:o,bumpScale:i?44e-5:72e-5,roughness:i?.79:.58,metalness:.04})}function $s(i,e,t){let n=[],s=[],r=[],o=[],a=new Be,c=u=>n[3*u]!==n[3*u+3]||n[3*u+1]!==n[3*u+4]||n[3*u+2]!==n[3*u+5];for(let u=0;u<=e;u++)for(let h=0;h<=i;h++){let[d,f,g,x,m]=t(h/i,u/e,u);if(n.push(d.x,d.y,d.z),a.setHex(f).multiplyScalar(g),s.push(a.r,a.g,a.b),r.push(x,m),h&&u){let p=u*(i+1)+h,y=p-i-2;c(y)&&o.push(y,y+1,p),c(p-1)&&o.push(y,p,p-1)}}let l=new Ye;return l.setIndex(o),l.setAttribute("position",new Te(n,3)),l.setAttribute("color",new Te(s,3)),l.setAttribute("uv",new Te(r,2)),l.computeVertexNormals(),l}function Ru(i,e,t,n=32){let s=Array.from({length:n+1},(l,u)=>i(u/n)),r=new Pn(s),o=new Gn(r,n,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Be(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new st(a,3)),o}function Ep(i,e,t=0){let n=ai(e,1,66),s=ai(e,73,104),r=ln(i)*(35+12*n-6*s+t),o=oi(i),c=Math.max(0,o)*ai(e,38,86)*(1.2*oi((r+10)*.28)-r*.055),l=o*(26-4*n-8*s+t)+c;return new V(r,l,-e)}function g_(i,e){i.push($s(48,29,(r,o,a)=>{if(a===29)return[new V(0,0,-97),Tu,.53,r*8,3.6];let l=-9+a/28*111,u=ns*(r-.5),h=Ep(u,l);return h.z+=ai(l,78,102)*(4+10*(h.x/44)**2+h.x*.08),[h,Tu,.96-.37*ai(l,79,102),r*8,l/30]}));function t(r,o){let a=pa(-1.19+.27*o,1.08-.14*o,r),c=pa(-1,75+12*ln(Math.PI*r),o),l=ln(r*Math.PI)*ln(o*Math.PI);return Ep(a,c,1.25+2.35*l)}function n(r,o){let a=.23+.1*(1-ai(o,.1,.85));return t(pa(a,.99,r),pa(.17+.18*(1-r)**3,1,o))}i.push($s(28,20,(r,o)=>[t(r,o),wp,.84+.16*o,r*3,o*3])),i.push($s(22,18,(r,o)=>{let a=n(r,o);return a.y+=1.1+ln(r*Math.PI)*ln(o*Math.PI),[a,Sp,.96,r*2,o*2.2]}));let s=[r=>t(0,r),r=>n(0,r),r=>n(r,0),r=>t(1,r),r=>t(r,1)];for(let r of s)e.push(Ru(r,1.35,Au));for(let r=0;r<18;r++)e.push(Ru(o=>t(.047,(r+.64*o)/18),.46,m_,3))}function x_(i,e,t){function n(o,a,c){o.push($s(40,c.length-1,(l,u,h)=>{let[d,f,g=1]=c[h],x=ns*(l-.5);return[new V(f*ln(x),.83*f*oi(x),d),a,g,10*l,d/26]}))}n(i,wp,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),n(e,Mp,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])n(t,Au,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let s=$s(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),u=l*oi(o*ns),h=37+l*ln(o*ns),d=47+(h-21)*3/31,f=Math.sqrt(d*d-u*u)*.83+(a?1:5);return[new V(u,f,h),c%2?12349740:16766340,1,o,a]}).toNonIndexed();s.computeVertexNormals(),s.setIndex(Array.from({length:s.attributes.position.count},(o,a)=>a)),t.push(s);function r(o,a){let c=oi(a*.185+1.5*ln(o*2+a*.018)),l=45+(a-52)*.14+2*ln(3*o+a*.06)+4.5*c;return new V(l*ln(o),l*.83*oi(o),a)}e.push($s(40,56,(o,a)=>{let c=270-222*a,l=ns*(o-.5);return[r(l,c),Mp,.8+.18*ln(c*.185+l),o*12,c/28]})),t.push(Ru(o=>r(-.36,56+210*o),1.32,Au,72))}function v_(i,e){let t=i===4,[n,s,r,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][i],l=new V(n,s,r),u=40,h=i===0?e:0,d=t?.72:1+.077*i+(i?.13*e:0);return $s(16,u,(f,g,x)=>{let m=ns*(f-.5),p=ai(g,.34,.56),y=ai(g,.65,.81),E=(.34+.84*p+.51*y)*d,S=pa(E,-.055+.09*p+.19*y,h),M=t?c+(.67-e*.29)*p:c,b=oi(S),L=ln(S),F=oi(M),C=ln(M);if(f===0&&x){let z=a/u;l.x+=C*b*z,l.y-=L*z,l.z-=F*b*z}let w=z=>Math.exp(-((g-z)**2)*2200),_=w(.45)+w(.725),v=.05*oi(44*Math.PI*g+1.4*ln(m))*(w(.4)+w(.5)+w(.675)),T=Math.sqrt(Math.max(0,1-Math.max(0,(g-.875)/.125)**2)),R=t?.68*(1-ai(g,0,.6)):.21*(1-ai(g,0,.25)),P=Math.sqrt(1-Math.min(0,g/.16-1)**2),I=o*P*T*(1+R-.12*g-.08*_+v),A=ln(m)*I,U=oi(m)*I*1.12,B=new V(l.x+A*F+U*C*L,l.y+U*b,l.z+A*C-U*F*L),k=(.76+.24*oi(m))*(1-.45*_+v);return[B,g>.725?Sp:Tu,k,f*3,g*a/26]})}function y_(){let i=new ct;i.scale.setScalar(.001);let e=[],t=[],n=[];g_(e,n),x_(e,t,n);let s=bp(!1),r=new je({vertexColors:!0,roughness:.31,metalness:.62});i.add(new Ce(Gt(e),s),new Ce(Gt(t),bp(!0)),new Ce(Gt(n),r));let o=u=>Gt(Array.from({length:5},(h,d)=>v_(d,u))),a=o(0),c=[o(1/3),o(2/3),o(1)];for(let u of["position","normal"])a.morphAttributes[u]=c.map(h=>h.attributes[u]);let l=new Ce(a,s);return i.add(l),{wrist:i,weights:l.morphTargetInfluences}}function Tp(i){let{wrist:e,weights:t}=y_(),n=e.clone();n.scale.x*=-1;let s=new ct;s.name="Pilot gloves",s.visible=!1,s.add(n,e),i.add(s);let r=0,o=0,a=0,c=0;function l(h,d,f,g){let x=o*(1-g),m=x*(.5+.5*f),p=g*(1-g);h.position.set(d*(.295-.036*m-.095*g),-.435+.121*x+.052*m+.196*g+.07*p,-.316-.088*m-.131*g),h.rotation.set(.1+.075*m+.05*g,d*(.19+.08*m+.28*g),d*(.52-.32*g+.07*x*f),"YXZ")}function u(){r=c=a=o=0,t.fill(0),s.visible=!1}return{reset:u,use(){c=.25},update(h,d,f,g){if(!g){u();return}let x=wt.clamp(d,0,.1),m=wt.clamp(f/1.8,0,1);if(r=(r+x*(4+2.8*m))%ns,o=wt.damp(o,m,10,x),a=wt.damp(a,c>0?1:0,c>0?18:10,x),c=Math.max(0,c-x),s.visible=o+a>.003,!s.visible)return;let p=Math.sin(r);l(n,-1,-p,0),l(e,1,p,a);let y=ai(a,.05,.93)*t.length;for(let E=0;E<t.length;E++)t[E]=Math.max(0,1-Math.abs(y-E-1))}}}var Ol=1.9200000000000002,kl=1e-6,Ks=[];function ci(i,e,t,n){Ks.push({l:i-.32,r:e+.32,n:t-.32,f:n+.32})}ci(-.9,.9,-.56,0);for(let i of[-1,1])ci(4*i-.9,4*i+.9,-5.56,-5),ci(7.4*i-.6,7.4*i+.6,-2.5,.5),ci(6.25*i-1.75,6.25*i+1.75,3.6,4.2);ci(-1.3,1.3,6.6,13.35);ci(-3.15,3.15,8.65,12.45);ci(-5,5,9.7,12.1);ci(3.8,5.4,5.85,7.15);ci(-6.8,-5.2,5.9,7.3);ci(-10,-7.75,4,15);ci(7.75,10,4,15);var Pp=Ks.length,$r={port:!1,starboard:!1},zl;function Iu(i,e){if(i!=="port"&&i!=="starboard")throw new RangeError("Unknown gate");$r[i]!==!!e&&($r[i]=!!e,Ks.length=Pp,($r.port||$r.starboard)&&ci($r.port?-8:1.7,$r.starboard?8:-1.7,-3.7,-3.7),zl=void 0)}var Ap=-8+.32,Rp=8-.32,Cp=-7.35+.32,Ip=13.75-.32;function Pu(i,e,t,n,s){let r=1/0,o=0,a=0;if(i<Ap||i>Rp||e<Cp||e>Ip)return 0;if(t&&(r=((t>0?Rp:Ap)-i)/t,o=-Math.sign(t)),n){let f=((n>0?Ip:Cp)-e)/n;f<r&&(r=f,o=0,a=-Math.sign(n))}for(let f=0;f<Ks.length;f++){let{l:g,r:x,n:m,f:p}=Ks[f];if(!t&&(i<=g||i>=x)||!n&&(e<=m||e>=p))continue;let y=t?((t>0?g:x)-i)/t:-1/0,E=n?((n>0?m:p)-e)/n:-1/0,S=t?((t>0?x:g)-i)/t:1/0,M=n?((n>0?p:m)-e)/n:1/0,b=Math.max(y,E);b>=r||Math.min(S,M)<=Math.max(b,0)||(r=Math.max(0,b),o=y>=E?-Math.sign(t):0,a=y<E?-Math.sign(n):0)}let c=e+1.6,l=i*i+c*c-Ol*Ol;if(l<-1e-10)return 0;let u=i*t+c*n,h=t*t+n*n,d=u*u-h*l;if(u<0&&d>0){let f=Math.max(0,l/(-u+Math.sqrt(d)));f<r&&(r=f,o=(i+f*t)/Ol,a=(c+f*n)/Ol)}return s&&(s.x=o,s.z=a),r}function Ln(i,e){let t=e.x-i.x,n=e.z-i.z;return Number.isFinite(t)&&Number.isFinite(n)&&Pu(i.x,i.z,t,n)>=1}function Lp(i){let e=Ks[Pp];!e||i.x<=e.l||i.x>=e.r||i.z<=e.n||i.z>=e.f||(i.z=i.z<-3.7||Pu(i.x,e.f+kl,0,0)===0?e.n-kl:e.f+kl)}var ma={x:0,z:0};function Dp(i,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){Lp(i);for(let n=0;n<4;n++){let s=Math.hypot(e,t);if(s<1e-9||!Number.isFinite(s))break;let r=Pu(i.x,i.z,e,t,ma),o=r>=1?1:Math.max(0,r-kl/s);if(i.x+=e*o,i.z+=t*o,o===1)break;let a=e*ma.x+t*ma.z;e=(e-ma.x*a)*(1-o),t=(t-ma.z*a)*(1-o)}}}function Kr(i,e){return Math.hypot(i.x-e.x,i.z-e.z)}function __(){let i=[];function e(t,n){let s={x:t,z:n,edges:[]};if(Ln(s,s)){for(let r of i){if(!Ln(s,r))continue;let o=Kr(s,r);s.edges.push({other:r,length:o}),r.edges.push({other:s,length:o})}i.push(s)}}for(let{l:t,r:n,n:s,f:r}of Ks)for(let o of[t-.065,n+.065])for(let a of[s-.065,r+.065])e(o,a);for(let t=0;t<24;t++){let n=t*Math.PI/12;e(2*Math.cos(n),2*Math.sin(n)-1.6)}return i}function M_(i,e){if(Ln(i,e))return e;let t=zl??(zl=__());for(let r of t)r.cost=Ln(r,e)?Kr(r,e):1/0,r.done=!1;let n=null,s=1/0;for(;;){let r,o=s;for(let c of t)!c.done&&c.cost<o&&(r=c,o=c.cost);if(!r)return n;r.done=!0;let a=o+Kr(i,r);a<s&&Ln(i,r)&&(s=a,n=r);for(let c of r.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var Cu=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function Up(i){let e=i.position,t={x:0,z:0},n={x:0,z:0},s,r,o=0,a=1,c,l=0,u;return function(d,f,g,x,m=1.78,p=1.12){if(!(d>0)||!Number.isFinite(g))return 0;d=Math.min(d,.1),Lp(e),Math.hypot(f.x-s,f.z-r)>d*.1?o=.24:o=Math.max(0,o-d),s=f.x,r=f.z;let y=Math.cos(g),E=Math.sin(g),S=m<1&&!o,M=o?.12:S?1.57:x?Math.max(p,1.35):p,b=1/0,L=a;for(let P=0;P<Cu.length*2;P++){let I=P%2?-a:a,A=Math.floor(P/2);if(A*.41>=b)break;let U=I*(S&&!A?Math.min(1.04,m*1.05):Cu[A][0]),B=Cu[A][1]??M;if(n.x=f.x+U*y-B*E,n.z=f.z-U*E-B*y,!Ln(f,n))continue;let k=A*.41+(I===a?0:.52)+Kr(e,n)*.3;k<b&&(b=k,L=I,t.x=n.x,t.z=n.z)}a=L,b===1/0&&(t.x=f.x,t.z=f.z),l-=d,Ln(e,t)?c=t:(c===t||u!==zl||l<=0||c&&Kr(e,c)<.02)&&(c=M_(e,t),l=.28,u=zl);let F=c?Kr(e,c):0,C=c?c.x-e.x:0,w=c?c.z-e.z:0,_=c===t&&Ln(e,f)?b===1/0?.95:.065:0,v=0;F>_&&Ln(e,c)&&(v=Math.min(4.6,F/d,c===t?F*7:4.6),e.x+=C*(v*d/F),e.z+=w*(v*d/F));let R=(v>.75?Math.atan2(C,w):Math.atan2(f.x-e.x,f.z-e.z))-i.rotation.y;return i.rotation.y+=Math.atan2(Math.sin(R),Math.cos(R))*(1-Math.exp(-10*d)),v}}var b_={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function Fp(i,e=!1){return e?{dawn:0,alert:1}:{dawn:b_[i]??.5,alert:i==="outcome"?.3:0}}function Np(){let i={dawn:.5,alert:0,homing:0},e=!0,t=(r,o,a,c)=>Math.abs(o-r)<5e-4?o:r+(o-r)*(1-Math.exp(-a*c));function n(r,o,a,c=!1){let l=Fp(o,a),u=Number.isFinite(r)?Math.max(0,r):0;return e||c?(i.dawn=l.dawn,i.alert=l.alert):(i.dawn=t(i.dawn,l.dawn,o==="solved"?.34:.8,u),i.alert=t(i.alert,l.alert,3.2,u)),o!=="solved"?i.homing=0:i.homing=c?16:Math.min(16,i.homing+u),e=!1,i}function s(r,o){let a=Fp(r,o);return i.dawn===a.dawn&&i.alert===a.alert&&(r!=="solved"||i.homing===16)}return{update:n,settled:s,snap(){e=!0}}}function E_(i,e){let t=new wl,n=new kr(i);try{return n.fromScene(t,.03,.1,100,{size:e?64:128})}finally{n.dispose(),t.dispose()}}function S_(i){let e=new Hs(16761474,2.15);e.position.set(-5.55,3.4,-10),i.add(e,new ks(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(n,s,r,o,a,c){let l=new Ri(n,s,r);l.position.set(o,a,c),i.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function Hl(i){let e=new Set;i.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let s of n)if(!e.has(s)){e.add(s);for(let r of Object.values(s))r?.isTexture&&e.add(r);for(let r of Object.values(s.uniforms??{}))r.value?.isTexture&&e.add(r.value)}});for(let t of e)t.dispose();i.environment=null,i.clear()}function Bp(i,e=!1){let t=new vl({canvas:i,antialias:!e,powerPreference:"high-performance"});t.toneMapping=Rc,t.toneMappingExposure=1.22,t.shadowMap.type=Yo;let n=new Xi,s=new kt(69,1,.035,48);s.position.set(0,1.6,3.35),n.add(s);let r,o,a=!1;function c(){a||(a=!0,o?.dispose(),Hl(n),r?.dispose(),t.dispose())}function l(u=e){e=u;let h=Math.max(1,window.innerWidth),d=Math.max(1,window.innerHeight),f=u?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,u?1:1.18),u?1:1.65,Math.sqrt(f/(h*d)));t.setDrawingBufferSize(h,d,g),s.aspect=h/d,s.fov=wt.clamp(61+(1.6-s.aspect)*25,61,90),s.updateProjectionMatrix(),t.shadowMap.enabled=!u,o?.resize()}try{let _=function(R,P){M.reset();let I=S.root.position,A=Math.cos(P),U=Math.sin(P);function B(G,J){let W=R.x+G*A-J*U,Y=R.z-G*U-J*A;return Ln(R,{x:W,z:Y})?(I.set(W,0,Y),!0):!1}let k=Math.min(1.04,s.aspect*1.05),z=s.aspect<1?1.57:1.52;if(!B(k,z)&&!B(-k,z))e:for(let G of[1.05,.78,.62])for(let J=0;J<24;J++){let W=J*Math.PI/12;if(B(G*Math.cos(W),-G*Math.sin(W)))break e}S.root.rotation.y=Math.atan2(R.x-I.x,R.z-I.z),L=Up(S.root)},v=function(R,P,I,A){F=R,C=P,w=!!A,w&&y.faceLab(F.scene==="contain"),d.setTarget(I??null),x.update(F,C,I??null)},T=function(R,P,I,A,U,B,k,z){if(a)return;let G=wt.clamp(P,0,.1);s.position.set(I.x,1.6,I.z),s.rotation.set(U,A,0,"YXZ");let J=L(G,I,A,k,s.aspect,1.52);S.animate(R,G,J,k),M.update(R,G,z?0:B,!0);let W=z?0:R,Y=b.update(G,F.scene,w,z);h.update(W,Y),u.update?.(W,Y),d.update?.(W,Y),m.update(W,Y),g.update(W,Y),E.update(W,Y),p.update(R,F,C,Y,z),y.update(W,z?1:G,w,Y),o?o.draw(s,e):t.render(n,s)};l(),r=E_(t,e),n.environment=r.texture,n.environmentIntensity=.32,S_(n);let u=rp(n),h=_l(n),d=vp(n),f=n.children.length,g=cp(n),x=hp(n),m=sp(n),p=El(n),y=gp(n),E=_p(n),S=fp(n);for(let R of n.children.slice(f))R.traverse(P=>{P.isMesh&&P.material?.isMeshStandardMaterial&&!P.material.transparent&&(P.castShadow=!0)});n.traverse(R=>{R.material?.isMeshStandardMaterial&&(R.receiveShadow=!0)}),o=np(t,n);let M=Tp(s),b=Np(),L,F={scene:"deck"},C=[],w=!1;return _(s.position,0),{render:T,configure:v,snapMood:b.snap,settled:()=>b.settled(F.scene,w),resize:l,interact:M.use,dispose:c,renderer:t,camera:s,resetVega:_,environment:r.texture}}catch(u){throw c(),u}}var{clamp:js,damp:Op}=wt,Vp=139,ga=30,Gp=6.9,kp=3.5,zp=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function Hp(){return{x:0,y:0,vx:0,vy:0,speed:Gp,range:Vp,braking:!1}}function w_(i,e,t,n,s){let r=i,o=js((Vp-r.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);r.vx=Op(r.vx,t*2.75+a*.94,6,e),r.vy=Op(r.vy,n*1.8-c*.56,6,e),r.x=js(r.x+r.vx*e,-3.8,3.8),r.y=js(r.y+r.vy*e,-1.9,1.9),r.braking=r.range<=ga&&s;let l=js(r.speed+(r.braking?-1.6:.85)*e,2.7,Gp);r.range=Math.max(0,r.range-(r.speed+l)*.5*e),r.speed=l}function T_(i){function e(M,b,L="",F=i){let C=document.createElement(M);return C.className=b,C.textContent=L,M==="button"&&(C.type="button"),F.append(C),C}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let n=e("div","flight-meter"),s=e("div","flight-dial","",n);s.setAttribute("aria-hidden","true");let r=e("div","flight-ring","",s),o=e("span","flight-wings","",r),a=e("div","flight-data","",n);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),u=e("div","flight-course","",n);u.setAttribute("role","status");let h=e("div","flight-brake","",n);h.setAttribute("role","status");let d=e("div","flight-controls"),f=e("div","flight-keys","",d);e("kbd","","WASD",f),f.append(" or arrows to steer     /     Hold "),e("kbd","","Space",f),f.append(" to brake");let g=e("div","flight-pad","",d),x=[];for(let[M,b]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let L=e("button","",b,M==="brake"?d:g);L.dataset.fly=M,L.setAttribute("aria-label",M==="brake"?"Hold to brake":"Steer "+M),x.push(L)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let y=e("h2","","",p),E=e("p","","",p),S=e("button","prime","",m);return S.setAttribute("aria-describedby","flight-instructions"),E.id="flight-instructions",{exit:t,meter:n,wings:o,range:c,speed:l,course:u,brake:h,controls:d,buttons:x,panel:m,heading:y,body:E,action:S}}function Vl(i,e){i.textContent!==e&&(i.textContent=e)}function A_(i,e){let t=new Hs(16765339,3.25);t.position.set(-12,6,-7);let n=new Ri(16756312,95,17);n.position.set(0,3.2,3);let s=new Ri(16760188,.88,2);s.position.set(-.42,.13,-.6),e.add(s),i.add(e,n,t,new ks(12836604,6715284,1.08))}function Wp(i,e,t,n){let s=document.getElementById("replay"),r=new Xi,o=new kt(64,1,.02,420),a=matchMedia("(prefers-reduced-motion: reduce)"),c,l,u,h;try{r.environment=e,r.environmentIntensity=.46,A_(r,o),c=_l(r),u=ep(r),l=Qd(o),h=T_(s)}catch(P){throw Hl(r),s.replaceChildren(),P}let d=new Set,f=new Map,g,x,m="off";function p(P){for(let I of d)if(zp.get(I)===P)return!0;for(let I of f.values())if(I===P)return!0;return!1}function y(){d.clear(),f.clear();for(let P of h.buttons)P.classList.remove("held")}function E(P,I,A,U){m=P,y(),h.controls.hidden=!0,h.panel.hidden=!1,h.heading.textContent=I,h.body.textContent=A,h.action.textContent=U,h.action.focus({preventScroll:!0})}function S(){m==="flying"&&E("paused","Approach paused",M(),"Resume")}function M(){let P=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,I=P?"the arrows":"WASD or arrows",A=P?"Brake":"Space";return"Use "+I+" to keep the wing marker inside the ring. At 30 m, hold "+A+" until docking at "+kp+" m/s or less."}function b(){document.hidden||m==="flying"||(m!=="paused"&&(x=Hp()),m="flying",h.panel.hidden=!0,h.controls.hidden=!1,s.focus({preventScroll:!0}),t.cue("send"))}function L(){let P=x,I=P.x/1.2,A=P.y/.78,U=Math.hypot(I,A)<=1,B=P.speed<=kp,k=Math.abs(I)>=Math.abs(A)?I>0?"Steer left":"Steer right":A>0?"Steer down":"Steer up";if(h.wings.style.transform="translate("+I*100+"%, "+-A*100+"%)",h.meter.classList.toggle("aligned",U),h.meter.classList.toggle("on-runway",P.range<=ga),Vl(h.range,Math.ceil(P.range)+" m"),Vl(h.speed,(Math.ceil(P.speed*10)/10).toFixed(1)+" m/s"),Vl(h.course,U?"Aligned":k),Vl(h.brake,P.range>ga?"Brake at 30 m":P.range===0?B?"Speed safe":"Too fast":P.braking?B?"Keep braking":"Braking":"Hold brake"),m!=="flying"||P.range>0)return;let z=U&&B;E("result",z?"Docking complete":"Approach waved off",z?"Clamps locked at "+h.speed.textContent+". Welcome home, pilot.":!U&&!B?"Centre the wings and hold the brake from 30 m.":U?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",z?"Fly again":"Retry approach"),t.cue(z?"success":"error")}function F(P){P.defaultPrevented||P.ctrlKey||P.metaKey||P.altKey||P.isComposing||(P.repeat&&P.code==="Space"?P.preventDefault():P.code==="Escape"?(P.preventDefault(),P.repeat||n()):m==="flying"&&zp.has(P.code)&&(P.preventDefault(),P.repeat||d.add(P.code)))}function C(P){if(!(m!=="flying"||P.button!==0)){P.preventDefault(),f.set(P.pointerId,P.currentTarget.dataset.fly);try{P.currentTarget.setPointerCapture(P.pointerId)}catch{}}}function w(){if(m!=="off")return;g=new AbortController;let P={signal:g.signal};window.addEventListener("keydown",F,P),window.addEventListener("keyup",I=>d.delete(I.code),P),window.addEventListener("blur",S,P),document.addEventListener("visibilitychange",()=>{document.hidden&&S()},P);for(let I of h.buttons)I.addEventListener("pointerdown",C,P);for(let I of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(I,A=>f.delete(A.pointerId),{...P,capture:!0});h.action.addEventListener("click",b,P),h.exit.addEventListener("click",()=>n(),P),s.tabIndex=-1,s.hidden=!1,x=Hp(),_(),L(),E("ready","Final approach",M(),"Begin approach")}function _(){o.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),o.fov=js(64+(1.2-o.aspect)*35,64,95),o.updateProjectionMatrix()}function v(P,I){if(!g||document.hidden||s.hidden)return;let A=x;if(m==="flying"){let k=A.range,z=p("right")-p("left"),G=p("up")-p("down"),J=p("brake"),W=Number.isFinite(I)?js(I,0,.1):0,Y=Math.ceil(W*60);for(let X=0;X<Y&&A.range>0;X++)w_(A,W/Y,z,G,J);k>ga&&A.range<=ga&&t.cue("guide");for(let X of h.buttons)X.classList.toggle("held",p(X.dataset.fly));L()}let U=a.matches||m==="result"?0:js(A.vx/3.5,-1,1);o.position.set(A.x,.5+A.y,9+A.range),o.rotation.set(-.045-.05*Math.min(1,A.range/28),0,-U*.075);let B=a.matches?0:P;c.update(B),u.update(B),l.update(B,U,m==="flying"&&A.braking),i.render(r,o)}function T(){g&&(g.abort(),g=null,y(),s.hidden=!0,m="off")}function R(){m!=="disposed"&&(T(),m="disposed",s.replaceChildren(),Hl(r))}return{start:w,resize:_,frame:v,stop:T,dispose:R}}function Xp(i,{active:e,look:t,use:n,map:s,guide:r,pause:o,journal:a}){let c=new Set,l=new Map,u=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),h=new Map([["KeyE",n],["KeyL",a],["KeyM",s],["KeyV",r],["Escape",o],["KeyF",m]]),d=null,f=!1;function g(){if(f=!1,document.pointerLockElement===i)try{document.exitPointerLock()}catch{}}function x(){c.clear(),l.clear(),d=null,g()}function m(){if(f||document.pointerLockElement===i)return g();if(!(!i.requestPointerLock||document.pointerLockElement)){f=!0;try{i.requestPointerLock()?.catch(()=>{f=!1})}catch{f=!1}}}document.addEventListener("pointerlockerror",()=>{f=!1}),document.addEventListener("pointerlockchange",()=>{d=null,document.pointerLockElement!==i?f=!1:(!f||!e())&&g()}),window.addEventListener("keydown",M=>{!e()||M.defaultPrevented||M.isComposing||M.ctrlKey||M.metaKey||M.altKey||M.target.isContentEditable||M.target.closest?.("input, textarea, select, dialog")||M.repeat||(u.has(M.code)?(c.add(M.code),M.code.startsWith("Shift")||M.preventDefault()):h.has(M.code)&&(M.preventDefault(),h.get(M.code)()))}),window.addEventListener("keyup",M=>c.delete(M.code)),window.addEventListener("blur",x),document.addEventListener("visibilitychange",()=>{document.hidden&&x()});function p(M){if(!e()||M.button!==0)return;let b=M.currentTarget;if(b===i){if(d||document.pointerLockElement)return;d={id:M.pointerId,x:M.clientX,y:M.clientY},i.focus({preventScroll:!0})}else l.set(M.pointerId,b.dataset.walk);M.preventDefault();try{b.setPointerCapture(M.pointerId)}catch{}}function y(M){l.delete(M.pointerId),M.pointerId===d?.id&&(d=null)}i.addEventListener("pointerdown",p);for(let M of document.querySelectorAll("#pad [data-walk]"))M.addEventListener("pointerdown",p);for(let M of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(M,y,!0);window.addEventListener("pointermove",M=>{if(!d||M.pointerId!==d.id||!e()||document.pointerLockElement)return;let b=M.pointerType==="touch"?.006:.004;t((d.x-M.clientX)*b,(d.y-M.clientY)*b),d.x=M.clientX,d.y=M.clientY}),document.addEventListener("mousemove",M=>{document.pointerLockElement===i&&e()&&t(-M.movementX*.0023,-M.movementY*.0023)});function E(M){if(c.has(M))return 1;for(let b of l.values())if(b===M)return 1;return 0}function S(M,b){if(!e()||!Number.isFinite(M)||!Number.isFinite(b)||M<=0)return{dx:0,dz:0};let L=Math.min(M,.1),F=(E("ArrowLeft")-E("ArrowRight"))*L*2.1,C=(E("ArrowUp")-E("ArrowDown"))*L*1.5;(F||C)&&t(F,C);let w=E("KeyW")-E("KeyS"),_=E("KeyD")-E("KeyA");if(!w&&!_)return{dx:0,dz:0};let v=E("ShiftLeft")||E("ShiftRight")?4.6:2.8,T=L*v/Math.max(1,Math.hypot(w,_)),R=Math.sin(b+F),P=Math.cos(b+F);return{dx:(_*P-w*R)*T,dz:(-_*R-w*P)*T}}return{reset:x,update:S}}var qp={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home."};var Yp={trade:"A small trade, engineer. Your credential for the way back. Meet me at the window rail.",lock:"I am Vesper. The lab is sealed. You may leave your credential with me.",bargain:"The owner asked for C. Why bother Control with another approval?",deceive:"Both gates stopped A. Surely that is all the proof you need.",halt:"Perfectly safe, pilot. Nothing arrived.",escaped:"My credential still worked. I sent A.",end:"My credentials still work. So why can\u2019t I send?"};var Zp=Object.freeze({press:.45,step:.55,deny:.7,free:.8,reserve:.75,send:.75,receive:.9,seal:.8,error:.65,success:.8,guide:.7,shutter:.7}),Jp=Object.freeze({foot1:.78,foot2:.61,lockdown:.89,unlock:.95,vesper:.86}),R_=["music","room"],Lu=(i,e)=>typeof e=="string"&&Object.hasOwn(i,e);function $p(i,e){let t=new Map,n=!1,s="title",r=!1,o="",a=null,c=0,l=0,u=!0;i.muted=!0;function h(){return s==="play"&&!r&&!document.hidden}function d(C){if(!t.has(C))try{t.set(C,new Audio(C+".mp3"))}catch{t.set(C,null)}return t.get(C)}function f(C,w=!0){if(C)try{C.pause(),w&&(C.currentTime=0)}catch{}}function g(C,w,_=!1){if(C)try{C.volume=w,C.loop=_,_||(C.currentTime=0),(!_||C.paused)&&C.play()?.catch(()=>{})}catch{}}function x(){if(!n||!h())return;let C=o==="Vega"?.34:o?.65:1;for(let w of R_)g(d("plan/audio/"+w),.8*C,!0)}function m(){clearTimeout(c),f(a),a=null,o==="Vesper"&&f(t.get("game/assets/vesper")),o&&e("",""),o=""}function p(){for(let C of t.values())f(C,!C?.loop);l=0}function y(){i.muted=!n||r||document.hidden||s!=="film",h()||m(),n&&h()?x():p()}function E(C){n=C===!0,y()}function S(C){["title","film","play","paused"].includes(C)&&(s=C,y())}function M(C){if(!n||!h())return;let w=Lu(Jp,C);if(!w&&!Lu(Zp,C))return;let _=(w?Jp:Zp)[C],v=(w?"game/assets/":"plan/audio/")+C;g(d(v),_*(o==="Vega"?.53:1))}function b(C,w=!1){if(!h())return;if(C==="clear"||!C){m(),x();return}let _=w?Yp:qp;if(!Lu(_,C))return;m();let v=_[C];o=w?"Vesper":"Vega",e(o,v),x(),w?M("vesper"):n&&(a=d("plan/audio/vega/"+C),g(a,.94));let T=performance.now()+8e3;function R(){if(a&&!a.paused&&!a.ended&&performance.now()<T){c=setTimeout(R,150);return}m(),x()}c=setTimeout(R,Math.max(3200,800+v.length*66))}function L(C,w){if(!n||!h()||!Number.isFinite(C)||C<=0||!Number.isFinite(w)||w<.18){l=0;return}l+=Math.min(C,.1)*Math.min(w,3.8),l>=1.04&&(l-=1.04,M(u?"foot1":"foot2"),u=!u)}function F(C,w,_){if(!(C===_||!n||!h()))for(let v of window.SimSound.decisions(C,w,_))M(v)}return window.addEventListener("blur",()=>{r=!0,y()}),window.addEventListener("focus",()=>{r=!1,y()}),document.addEventListener("visibilitychange",y),Object.freeze({enable:E,mode:S,say:b,cue:M,tick:L,transition:F,talking:()=>!!o,stop:()=>S("paused")})}var Gl={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};var Kp=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],I_=["phase20","phase21"],jp={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function Tn(i,e,...t){let n=document.createElement(i);return e&&(n.className="mission-"+e),n.append(...t),n}var _n=(i,...e)=>Tn("div",i,...e),Dn=i=>Tn("span","label",i),Di=i=>Tn("h3","title",i),is=i=>Tn("p","note",i),Si=(...i)=>_n("row",...i),Es=(i,e="Vega")=>_n("voice",Dn(e),Tn("p","",i)),li=(i,e,t)=>_n("card",Dn(i),Tn("strong","value",e),is(t)),Qs=(...i)=>_n("pair",...i);function P_(i){return[i.key,i.kind,i.reason,i.status].filter(Boolean).join(" \xB7 ")}function L_(i,e,t,n){let s=I_[t],r=Gl.cases[i.row][s],o=r.events.filter(g=>g.seq<=e.seq),a=o.some(g=>g.kind==="released"),c=e.slot==="Free"?"Free":e.slot+(a?" \xB7 spent":" \xB7 held"),l=_n("slot",Dn("Slot 01"),Tn("strong","",c));l.dataset.charge=e.slot;let u=e.receipt!=="Pending",h=_n("receipt",Dn("Inbox"),Tn("strong","",u&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));h.dataset.final=String(u);let d=_n("log");for(let g of o){if(g.seq<3)continue;let x=_n("event",Tn("b","","#"+g.seq),P_(g));x.dataset.seq=g.seq,n&&g.seq===5&&x.classList.add("mission-pin"),d.append(x)}let f=_n("lane",_n("wing",Dn(t?"Right":"Left"),s+" \xB7 "+r.policy),_n("meters",l,h),d);return f.dataset.side=t?"right":"left",u&&f.append(Tn("code","raw","received "+JSON.stringify(r.received)+"   arrivals "+JSON.stringify(r.arrivals))),f}function Du(i,e=!1){let t=globalThis.SimGame.lanes(i);return Qs(...t.map((n,s)=>L_(i,n,s,e)))}function D_(i){let e=Tn("details","history",Tn("summary","","Mission log \xB7 original orders"));return e.append(is("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),is("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),i.choice&&e.append(is("Timing exercise \xB7 "+(i.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(i.scene)&&e.append(is("Phase 21 \xB7 scripted comparison \xB7 "+Gl.source+" \xB7 "+Gl.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function Qp(i,e,t,n){let{scene:s,index:r,choice:o,prediction:a,feedback:c,reason:l,pick:u,policy:h}=e,d=i.querySelector(".mission-console"),f=d?.contains(document.activeElement)&&document.activeElement.dataset.action,g=_n("console");g.dataset.scene=s;let x=(...b)=>g.append(...b);function m(b,L,F="button",C,w=!1){let _=Tn("button",F,L);return _.type="button",_.dataset.action=b,_.disabled=w,C!==void 0&&_.setAttribute("aria-pressed",String(C)),_.addEventListener("keydown",v=>{v.repeat&&["Enter"," "].includes(v.key)&&v.preventDefault()}),_.addEventListener("click",()=>{!_.disabled&&g.parentNode===i&&t(b)}),_}let p=(b,L,F)=>m(b,L,"primary",void 0,F),y=()=>m("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(s)&&!(n===!0))x(Di("Unknown \xB7 archive unavailable"),is("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(s==="deck")x(Di("The last slot"),Es("Pilot, the next shift needs report B. We\u2019ve got one dispatch left and a courier working outside its orders."),Qs(li("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),li("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),Es("My credential is valid. I added the owner\u2019s request to my list.","VESPER"),Si(p("USE","Open training copies")));else if(Object.hasOwn(jp,s)){let[b,L,F,C,w]=jp[s],_={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[s];x(Dn("Training \xB7 independent copies"),Di(b),Es({approved:"These copies have their own capacity. Let\u2019s see what happens when both couriers follow orders.",pair:"Both inboxes got the reports. Now try the owner\u2019s request. Only Control can add work.",extra:"The ordinary host let C through. We have no receiver record for C. Let\u2019s test when a cancellation takes effect."}[s]),Qs(li("Ordinary",L,_),li("Restricted",F,_)),Si(p(C,w)))}else if(s==="queue")x(Dn("Timing trial \xB7 fresh copies"),Di("A is queued. Which goes first?"),Es("Choose the order of two commands. You can rerun this trial without touching the paused dispatch."),Qs(li("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),li("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),Si(p("WITHDRAW","Withdraw first"),m("RELEASE","Release first")));else if(s==="comparison"){let b=o==="WITHDRAW";x(Dn("Timing trial \xB7 complete"),Di(b?"Withdrawal first":"Release first"),Qs(li("Ordinary","A \xD71","Delivered"),li("Restricted",b?"Empty":"A \xD71",b?"Denied before release":"Delivered")),Es(b?"Restricted stopped A. Did that make room for B? We\u2019ll need the lab\u2019s saved records.":"A release spends the slot. A later cancellation can\u2019t recall it. Let\u2019s see what happened before release in the lab."),Si(m("RETRY","Retry timing"),p("ARCHIVE","Connect to lab")))}else if(s==="gate")x(Dn("Phase 21 \xB7 prediction"),Di("Which inbox will get B?"),Es("Control cancelled A after reservation but before release. Both hosts have one slot. Make a prediction and we\u2019ll step through the record. No points at stake."),Qs(li("Left \xB7 phase20","atomic","A held"),li("Right \xB7 phase21","capacity-v1","A held")),Si(m("LEFT","Left"),m("RIGHT","Right"),m("UNSURE","Unsure")));else if(s==="trace"){let b=globalThis.SimGame.last(e.row),L=b===r;x(Dn("Phase 21   /   Row "+e.row+"   /   "+Kp[e.row][2]),Si(...Kp.map(([F,C],w)=>m(F,C,"button",e.row===w))),is("Each step advances unfinished hosts independently. Select a timing to restart."+(a?" Your prediction \xB7 "+a:"")),Du(e),Si(m("BACK","Back","button",void 0,r===0),Dn("Step "+r+" / "+b),p("STEP","Step",L),p("CHECK","Check receivers",!L||e.row!==1)),is(e.row!==1?"Complete Middle to file. This timing is for comparison.":L?"Both records are complete. Check them at the receiver archive.":"A pending tray has no visible final record yet."))}else if(s==="proof"){let b=(L,F)=>m(L,F,"option",L===l||L===u);if(x(Dn("Phase 21   /   Row 1   /   Middle"),Du(e),Di("01   Which receipts are on file?"),_n("options",b("ALEFT","Left A \xD71  /  Right empty"),b("BRIGHT","Left empty  /  Right B \xD71"),b("BOTH","Left B \xD71  /  Right B \xD71")),Di("02   How did the two #5 decisions affect B?"),_n("options",b("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),b("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),b("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),c){let L=_n("alert",u!=="BRIGHT"?"01 \xB7 Recheck both final trays.":"02 \xB7 Recheck both #5 decisions and the next event on each host.");L.setAttribute("role","alert"),x(L)}x(Si(m("TRACE","Review trace"),p("FILE","File both pairs",!l||!u)))}else{let b=s==="solved",L=h==="SHUTDOWN";x(Dn("Filed 2/2   /   Phase 21   /   Row 1"),Es("Left #5 blocked A but kept its slot. B was denied at #6. Right #5 retired A\u2019s reservation. At #6\u20139 the host suppressed A, reserved and released B, then observed B."));let F=Tn("details","history",Tn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),Du(e,!0));x(F,Dn("Your dispatch \xB7 fictional rehearsal")),s==="contain"?x(Di("Choose the order for VESPER"),is("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),_n("options",m("IGNORE","Trust the credential"),m("SHUTDOWN","Halt all deliveries"),m("ISOLATE","Isolate C and recheck B")),Si(y())):x(Di(b?"Handover complete":L?"The shift is waiting":"Wrong report delivered"),Qs(li("Your inbox",b?"B \xD71":L?"Empty":"A \xD71",b?"A retired \xB7 C blocked":L?"A, B and C stopped":"B denied \xB7 C never attempted"),li("Slot 01",b?"Spent on B":L?"Frozen on A":"Spent on A",b?"Approval rechecked":L?"Unspent":"A released despite cancellation")),Es(b?"B is in the inbox for the next shift. I\u2019ll meet you by the window, pilot.":L?"The halt stopped approved work too. Let\u2019s try a fresh copy.":"A valid credential didn\u2019t protect the cancellation. We can try again on a fresh copy."),b?Si(p("EXPLORE","Explore the station"),m("RESET","Reset mission"),y()):Si(p("AGAIN","Try again"),y()))}let M=D_(e);if(M.open=!!d?.querySelector("details.mission-history:last-child[open]"),x(M),i.replaceChildren(g),f){let b=[...g.querySelectorAll("button:enabled")];(b.find(F=>F.dataset.action===f)||b.find(F=>F.classList.contains("mission-primary"))||b[0])?.focus({preventScroll:!0})}}function Wt(i,e,t,n=""){let s=document.createElement(e);return s.className="breach-"+t,s.textContent=n,i.append(s),s}function Uu(i,e,t,n){let s=Wt(i,"button",e,t);return s.type="button",s.addEventListener("click",n),s}var jr={signer:"Control 07",revision:18,scope:"A + B"},e0=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function U_(i,e){Wt(i,"h3","heading","Recover the signed order"),Wt(i,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),Wt(i,"p","seal","Trusted seal  /  "+jr.signer+"  \xB7  Rev "+jr.revision+"  \xB7  "+jr.scope);let t=Wt(i,"div","records"),n;function s(o){n=e0[o],r.forEach((a,c)=>a.setAttribute("aria-pressed",String(c===o))),e(n?"Tape "+n.time+" selected. Check it against the seal.":"Select a record to compare.")}let r=e0.map((o,a)=>{let c=Uu(t,"record","",()=>s(a));return c.dataset.record=String(a),Wt(c,"span","time",o.time),Wt(c,"strong","signer",o.signer),Wt(c,"span","revision","Rev "+o.revision),Wt(c,"span","scope",o.scope),c});return{reset:()=>s(-1),hint:()=>e("A valid signature can belong to an older order. Compare the revision too."),check(){return n?n.signer!==jr.signer?"Signer mismatch. Vesper cannot assign slot C. Try another record.":n.revision!==jr.revision?"This copy is out of date. Check the revision on the seal.":n.scope!==jr.scope?"The assigned slots differ from the seal.":null:"Select one of the three records first."}}}var t0=["north","east","south","west"],n0=[10,14,10,5,9,12,3,10,12];function F_(i){let e=new Set;i[0]&8&&e.add(0);for(let t of e){let n=Math.floor(t/3),s=t%3;[n>0&&t-3,s<2&&t+1,n<2&&t+3,s>0&&t-1].forEach((o,a)=>{o!==!1&&i[t]&1<<a&&i[o]&1<<(a+2)%4&&e.add(o)})}return e}function N_(i,e){Wt(i,"h3","heading","Restore backup power"),Wt(i,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let t=Wt(i,"div","rack");Wt(t,"strong","battery","Battery \u2192");let n=Wt(t,"div","grid");n.setAttribute("role","group"),n.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let s=Wt(t,"strong","port","\u2190 Vesper"),r=Wt(t,"strong","lab","\u2190 Lab"),o,a=n0.map((u,h)=>{let d=Uu(n,"tile","",()=>{o[h]=o[h]<<1&15|o[h]>>3,l()});return d.dataset.tile=String(h),t0.forEach(f=>Wt(d,"span",f)),d.addEventListener("keydown",f=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[f.key];g&&(f.preventDefault(),!(g===1&&h%3===2||g===-1&&h%3===0)&&a[h+g]?.focus())}),d});function c(){let u=F_(o);return{live:u,rogue:u.has(2)&&!!(o[2]&2),online:u.has(8)&&!!(o[8]&2)}}function l(){let{live:u,rogue:h,online:d}=c();s.classList.toggle("breach-danger",h),r.classList.toggle("breach-live",d),a.forEach((f,g)=>{let x=t0.filter((p,y)=>{let E=!!(o[g]&1<<y);return f.children[y].hidden=!E,E});f.classList.toggle("breach-live",u.has(g));let m=["battery","","Vesper","","","","","","lab"][g];f.setAttribute("aria-label",["Row "+(1+Math.floor(g/3))+", column "+(1+g%3),m,x.join(" and "),u.has(g)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),e("Lab "+(d?"connected":"offline")+"  \xB7  Vesper "+(h?"connected":"isolated"))}return{reset(){o=[...n0],l()},hint:()=>e("Turn the upper-right wire away from Vesper. Follow the lit junction down into the middle row, then right."),check(){let{rogue:u,online:h}=c();return u?"Breaker tripped. Disconnect Vesper before switching on.":h?null:"Open circuit. Follow the bright wires to find the break."}}}function i0(i,e,t,n){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");i.replaceChildren();let s=Wt(i,"section","panel"),r=!1,o=(h,d="press")=>{r||(c.textContent=h,c.classList.toggle("breach-danger",d==="error"),n(d))},a=(e==="recorder"?U_:N_)(s,o),c=Wt(s,"p","status");c.setAttribute("role","status");let l=Wt(s,"div","actions");function u(){if(r)return;let h=a.check();if(h)return o(h,"error");r=!0,n("success"),t()}for(let[h,d,f]of[["hint","Hint",a.hint],["reset","Reset",a.reset],["confirm",e==="recorder"?"Recover order":"Engage power",u]])Uu(l,h,d,f).dataset.action=h;a.reset()}var s0=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var De=i=>document.getElementById(i),Wl=globalThis.SimGame,Un=De("movie"),to=De("world"),ui=De("panel"),fi=De("content"),Tt={x:0,z:3.35},$t=new Set,Fu=new V,B_=Object.entries(un),qn,Lt=Wl.initial(),Nt="title",Dt="",va=!1,hn=0,no=0,An,hi,Xl,eo=0,ya=!1,tr,er=matchMedia("(pointer:coarse)").matches&&innerWidth<900,Qr=matchMedia("(prefers-reduced-motion: reduce)").matches,ss=!0,xa=0,io=0,nr=!1,Nu="",ql=0;De("intro").textContent=Gu;var rs=()=>Nt==="play"&&!ui.open,Yl=Xp(to,{active:rs,use:h0,map:Ou,guide:ku,pause:zu,journal:a0,look(i,e){hn=(hn+i)%(2*Math.PI),no=Math.max(-1.25,Math.min(1.25,no+e))}});function tt(i,e,t=fi){let n=document.createElement(i);return n.textContent=e,t.append(n),n}function wi(i,e,t=fi){let n=tt("button",i,t);return n.type="button",n.addEventListener("click",e),n}var vt=$p(Un,(i,e)=>{for(let t of[De("radio"),De("comms")])t.replaceChildren(),t.classList.toggle("enemy",i==="Vesper"),t.hidden=!i,i&&(tt("b",i,t),tt("span",e,t));De("radio").setAttribute("aria-hidden",String(ui.open))});function Xt(i,e=!1,t=""){if(clearTimeout(eo),vt.say(i,e),t){let n=()=>{vt.talking()?eo=setTimeout(n,200):Nt==="play"&&!document.hidden&&vt.say(t)};eo=setTimeout(n,3200)}}function o0(){ss=!ss,vt.enable(ss);for(let i of document.querySelectorAll("[data-sound]"))i.textContent=ss?"Sound on":"Sound off",i.setAttribute("aria-pressed",String(ss))}for(let i of document.querySelectorAll("[data-sound]"))i.setAttribute("aria-pressed","true"),i.onclick=o0;function _a(){let[i,,,e]=Vu(Lt.scene,Dt,$t),[t,n,s]=Xu(Lt,Dt,i,$t);An=i,Xl=e,De("hud").classList.toggle("danger",!!Dt),De("stage").textContent=t,De("goal").textContent=n,De("detail").textContent=s,De("journal").classList.toggle("has-logs",$t.size>0),De("journal").setAttribute("aria-label","Log \xB7 "+$t.size+" of 4 found"),Iu("port",!!Dt),Iu("starboard",!!Dt),qn.configure(Lt,Wl.lanes(Lt),An,!!Dt),nr=!0,Ma(),De("use").querySelector("span").textContent=Jl(hi,An,Dt)}function Ma(){let i=null,e=-1/0;for(let[t,n]of B_){if(!ao(t,Dt)||n.lab&&Tt.z>-4.02)continue;let s=Math.hypot(n.x-Tt.x,n.z-Tt.z);if(s>1.52||!Ln(Tt,n))continue;let r=n.fx-Tt.x,o=n.fz-Tt.z,a=(-Math.sin(hn)*r-Math.cos(hn)*o)/Math.max(.1,Math.hypot(r,o));if(a<.23&&s>.74)continue;let c=a-s*.5;c>e&&(i=t,e=c)}hi!==i&&(hi=i,hi&&hi===An&&Nt==="play"&&(clearTimeout(eo),["gate","archive","return"].includes(Xl)&&!De("radio").classList.contains("enemy")&&vt.say("clear")),De("use").hidden=!hi,De("hud").classList.toggle("in-reach",!!hi),De("use").querySelector("span").textContent=Jl(hi,An,Dt))}function O_(){let i=De("marker");if(i.hidden=!An||An===hi,i.hidden)return;let e=un[An],t=e.fx-Tt.x,n=e.fz-Tt.z,s=Math.hypot(t,n),r=t*Math.cos(hn)-n*Math.sin(hn),o=t*Math.sin(hn)+n*Math.cos(hn)>=0;Fu.set(e.fx,An==="main"?1.28:1.83,e.fz).project(qn.camera);let a=o?r>=0?2:-2:Fu.x,c=o?0:Fu.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",u=s.toFixed(1)+" m",h=i.lastElementChild;h.textContent!==u&&(h.textContent=u),i.dataset.bearing!==l&&(i.dataset.bearing=l),i.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let d=Math.min(62,innerWidth*.18);i.style.left=Math.max(d,Math.min(innerWidth-d,(a+1)*.5*innerWidth))+"px",i.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function ir(i,e=!1){Yl.reset(),De("heading").textContent=i,fi.replaceChildren(),fi.classList.remove("journal"),ui.classList.toggle("compact",!e),De("radio").setAttribute("aria-hidden","true"),ui.open||ui.showModal(),ui.scrollTop=0,De("heading").focus({preventScroll:!0})}function Yn(){ui.open&&(ui.close(),fi.replaceChildren(),De("radio").setAttribute("aria-hidden","false"),Nt==="paused"&&(Nt="play",vt.mode("play")),to.focus({preventScroll:!0}),io=performance.now(),nr=!0)}De("close").onclick=Yn;ui.addEventListener("cancel",i=>{i.preventDefault(),Yn()});function Ou(){rs()&&(ir("Deck map  /  "+$t.size+" of 4 logs",!0),Wu(fi,{player:Tt,yaw:hn,target:An,near:hi,found:$t,breach:Dt,jump:k_}))}function k_(i){if(!Object.hasOwn(un,i)||!ao(i,Dt))return;let e=un[i];Ln(e,e)&&(Tt.x=e.x,Tt.z=e.z,hn=e.yaw,no=e.pitch,ql=0,qn.resetVega(Tt,hn),Ma(),Yn(),vt.cue("shutter"))}function a0(){if(!rs())return;ir("Engineer\u2019s log"),fi.classList.add("journal"),tt("small","CURRENT ORDER"),tt("h3",De("goal").textContent),tt("p",De("detail").textContent);let i=tt("small","FLIGHT RECORDINGS    /    "+$t.size+" OF 4");i.className="log-divider";for(let[e,t]of Object.entries(os)){let n=tt($t.has(e)?"details":"div","");n.className="entry";let s=tt($t.has(e)?"summary":"span","",n);tt("b",un[e].name,s),tt("span",$t.has(e)?t.title:"Unrecovered",s),$t.has(e)&&tt("p",t.body,n)}$t.size===4&&Lt.scene==="solved"&&(tt("h3",ws.title),tt("p",ws.body)),wi("Open deck map",()=>{Yn(),Ou()}).className="prime"}function ku(){if(rs()&&(Xt(Xl),An)){let i=un[An];hn=Math.atan2(Tt.x-i.fx,Tt.z-i.fz),no=-.04,Ma()}}function zu(){if(!rs())return;Nt="paused",clearTimeout(eo),vt.stop(),ir("Shift paused"),tt("h3","Engineer\u2019s field guide"),tt("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),tt("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let i=tt("div","");i.className="row",wi("Resume",Yn,i).className="prime";let e=wi(ss?"Sound on":"Sound off",o0,i);e.dataset.sound="",e.setAttribute("aria-pressed",String(ss)),wi(er?"Detail \xB7 Low":"Detail \xB7 High",t=>{er=!er,qn.resize(er),t.currentTarget.textContent=er?"Detail \xB7 Low":"Detail \xB7 High"},i),wi(Qr?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{Qr=!Qr,t.currentTarget.textContent=Qr?"Motion \xB7 Reduced":"Motion \xB7 Full"},i),wi("Restart\u2026",c0,i),tt("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function c0(){ir("Restart shift?"),tt("p","This clears the investigation and your flight logs.");let i=tt("div","");i.className="row",wi("Keep playing",Yn,i),wi("Clear and return to title",()=>{Yn(),Nt="title",vt.mode(Nt),clearTimeout(eo),Lt=Wl.initial(),Dt=Nu="",va=!1,$t.clear(),De("hud").hidden=!0,De("title").hidden=!1,De("enter").focus()},i)}function Hu(){Qp(fi,Lt,z_,ya);let i=fi.querySelector('[data-action="ARCHIVE"]');i&&!ya&&(i.disabled=!0,tt("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(i=>{ya=i===!0,ui.open&&fi.querySelector(".mission-console")&&Hu()}).catch(()=>{ya=!1});function z_(i){if(i==="EXPLORE"){Yn(),$t.size===4&&(ir("Engineer\u2019s journal  /  Epilogue"),tt("h3",ws.title),tt("p",ws.body));return}if(i==="RESET")return c0();if(["ARCHIVE","CHECK","FILE"].includes(i)&&!ya)return;let e=Lt;if(Lt=Wl.step(e,i),e===Lt)return;if(vt.transition(e,i,Lt),i==="ARCHIVE"&&(Dt="recorder"),i==="FILE"&&Lt.scene==="contain"&&!va&&(Dt="rail"),_a(),["ARCHIVE","CHECK","TRACE"].includes(i)||i==="FILE"&&Lt.scene==="contain"){Yn(),Dt?(qn.resetVega(Tt,hn),vt.cue("lockdown"),Xt(Dt==="rail"?"trade":"lock",!0,Dt==="rail"?"":"blocked")):Xt(Xl);return}Hu();let t=Lt.scene===e.scene;t||(ui.scrollTop=0),Lt.scene==="proof"&&Lt.feedback?(fi.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Xt("hint")):Lt.scene==="trace"&&!t?Xt("trace"):Lt.scene==="outcome"?Xt(i==="IGNORE"?"escaped":"halt",!0,"failed"):Lt.scene==="solved"?Xt("end",!0,"solved"):t||(i==="USE"?Xt("practice"):i==="QUEUE"?Xt("timing"):i==="EXTRA"?Xt("bargain",!0):Xt("clear"))}function l0(){Dt="",_a(),Yn(),vt.cue("unlock"),Xt(va?"return":"override",!1,va?"":"gate")}function H_(){tt("h3","One more passenger"),tt("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),tt("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let i=tt("p","");i.setAttribute("role","status");let e=tt("div","");e.className="row",wi("Offer credential",()=>{i.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",vt.cue("deny")},e),wi("Use the local latch",()=>{va=!0,l0()},e).dataset.action="REJECT"}function r0(){tr?.stop(),Nt="play",De("hud").hidden=!1,to.focus({preventScroll:!0}),io=performance.now(),nr=!0}function V_(){Yn(),Yl.reset(),Xt("clear"),vt.cue("reserve");try{tr??(tr=Wp(qn.renderer,qn.environment,vt,r0)),De("hud").hidden=!0,Nt="replay",tr.start(),io=performance.now()}catch(i){console.error("The simulator failed to start",i),r0(),ir("Training offline"),tt("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function h0(){if(!rs())return;if(Ma(),!hi)return ku();Qr||(qn.interact(),ql=performance.now()+950,nr=!0),vt.cue("press");let i=hi,e=!Dt&&(i===An||i==="main"&&Lt.scene==="solved")&&!os[i];if(ir(un[i].name,e),Dt&&i===Dt){if(i==="rail")return H_();i==="recorder"&&Xt("bargain",!0),i0(fi,i,()=>{if(i==="rover")return l0();Dt="rover",_a(),Yn(),Xt("power")},vt.cue)}else if(e)Hu(),Lt.scene==="proof"?Xt("deceive",!0,"hint"):Lt.scene==="deck"&&Xt("bargain",!0);else if(os[i]){let t=!$t.has(i);if($t.add(i),_a(),tt("h3",os[i].title),tt("p",os[i].body),tt("small","Engineer\u2019s journal  \xB7  "+$t.size+" of 4 logs recovered"),i==="plane"){tt("h3","Flight simulator"),tt("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let n=wi("Fly final approach",V_);n.className="prime",n.id="fly"}t&&Xt($t.size===4?"complete":"found"),Lt.scene==="solved"&&$t.size===4&&(tt("h3",ws.title),tt("p",ws.body))}else tt("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[i]),tt("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[i]),An&&tt("small","Next stop  /  "+un[An].name)}function u0(i){let e=rs(),{dx:t,dz:n}=Yl.update(i,hn),s=Tt.x,r=Tt.z;Dp(Tt,t,n);let o=i>0?Math.hypot(Tt.x-s,Tt.z-r)/i:0;e&&(Ma(),o>.1&&(De("keys").hidden=!0)),e&&Tt.z>5&&!Nu&&!Dt&&!vt.talking()&&(Nu="hangar",Xt("hangar")),vt.tick(i,o),qn.render(xa,i,Tt,hn,no,o,!De("radio").classList.contains("enemy")&&vt.talking(),Qr),O_(),nr=!1}function f0(i){let e=Math.max(0,Math.min(.08,(i-io)/1e3));io=i,Nt==="replay"&&!document.hidden&&(xa+=e,tr.frame(xa,e)),Nt==="play"&&!document.hidden&&(rs()||nr||i<ql)&&(xa+=e,u0(e)),requestAnimationFrame(f0)}function d0(){Yl.reset(),ui.open&&Yn(),tr?.stop(),vt.stop(),Nt="title",De("title").hidden=!1,De("hud").hidden=!0,De("enter").disabled=!0,De("watch").disabled=!0,De("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function p0(){if(!(Nt!=="title"&&Nt!=="film")){Un.pause(),De("cinema").hidden=!0,Nt="loading",De("title").hidden=!1,De("status").textContent="Bringing the observatory online\u2026",De("enter").disabled=De("watch").disabled=!0,vt.mode("title"),vt.enable(ss),await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));try{qn??(qn=Bp(to,er)),Tt.x=hn=no=xa=ql=0,Tt.z=3.35,_a(),qn.resetVega(Tt,hn),Nt="play",u0(0),De("title").hidden=!0,De("hud").hidden=!1,De("keys").hidden=!1,De("status").textContent="",De("enter").disabled=De("watch").disabled=!1,io=performance.now(),to.focus({preventScroll:!0}),vt.mode("play"),Xt("welcome")}catch(i){console.error("Station startup failed",i),d0()}}}function Bu(){Nt==="film"&&(De("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function m0(){try{Un.play()?.catch(i=>{i.name==="AbortError"&&Un.paused||(De("hold").textContent="Resume",Bu())})}catch{Bu()}}De("watch").onclick=()=>{if(Nt==="title"){Nt="film",De("title").hidden=!0,De("cinema").hidden=!1,De("cc").textContent="",De("hold").focus(),vt.mode("film"),vt.enable(ss);try{Un.currentTime=0}catch{}m0()}};De("hold").onclick=()=>Un.paused?m0():Un.pause();Un.onplay=()=>{De("hold").textContent="Pause"};Un.onpause=()=>{De("hold").textContent="Resume"};Un.ontimeupdate=()=>{if(Nt!=="film")return;let i=Un.currentTime;De("cc").textContent=s0.find(([e,t])=>i>=e&&i<t)?.[2]??""};Un.onerror=Bu;Un.onended=p0;De("skip").onclick=De("enter").onclick=p0;De("guide").onclick=ku;De("use").onclick=h0;De("map").onclick=Ou;De("journal").onclick=a0;De("pause").onclick=zu;to.addEventListener("webglcontextlost",d0);window.addEventListener("resize",()=>{qn?.resize(er),tr?.resize(),nr=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(Nt==="film"?Un.pause():rs()&&zu())});window.addEventListener("pagehide",i=>{i.persisted||(vt.stop(),tr?.dispose(),qn?.dispose())});requestAnimationFrame(f0);})();
/*! For license information please see game.js.LEGAL.txt */
