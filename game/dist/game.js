(()=>{var Ci=(n,e,t,i=0,s=-.17,r=1)=>({name:n,x:e,z:t,yaw:i,pitch:s,lab:t<-3.7,fx:e-Math.sin(i),fz:t-Math.cos(i)*r}),cn={gate:Ci("Gate overlook",-4,-4.22),rail:Ci("Window rail",0,-6.1,0,.06),archive:Ci("Receiver archive",4,-4.22),recorder:Ci("Flight recorder",-5.75,-1,Math.PI/2),main:Ci("Main console",0,1.45,0,-.09,1.5),orrery:Ci("Orrery",5.75,-1,-Math.PI/2),fuel:Ci("Fuel pumps",-6,5,Math.PI),plane:Ci("Aircraft",0,5.4,Math.PI,.08),rover:Ci("Service rover",4.6,4.85,Math.PI)};function Gu(n,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","glass"];switch(n){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let i=["rail","orrery","plane","fuel"].find(s=>!t.has(s));return[i||null,"Shift complete",i?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",i==="rail"?"glass":i?"hangar":"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function oo(n,e){return!e||cn[n].lab===(e==="rail")}var Wu="You\u2019re the engineer on call. A rogue courier has taken the last dispatch slot. Find Vega and get the next shift\u2019s report home.",es={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a little bell. I offered to fix it once."},fuel:{title:"Open mic",body:"I pulled the old pump recordings for my sister. On the day Mum died, the pumps were quiet for eleven minutes. You can hear a little bell moving across the deck, stopping every few steps."},orrery:{title:"First orbit",body:"There\u2019s a groove around the model where Vega dragged one foot while I was teaching her to walk. I got called away halfway through her first lap. When I came back she\u2019d done six."},rail:{title:"The owner\u2019s request",body:"My sister wants eleven minutes of pump audio sent home for Mum\u2019s memorial. She filed it as C. Vesper said yes before I could tell her who clears a flight."}},Es={title:"At her own pace",body:"With B safely home, we play C here by the window. Between each little chime I can hear a foot scrape, then lift clean off the deck. \u201CShe said if I ever lost sight of her, I could follow the bell,\u201D Vega says. \u201CMay I record that for your sister?\u201D"};var y0=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],_0=`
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
  </svg>`;function Ss(n,e,t){let i=document.createElementNS(n.namespaceURI,e);for(let[s,r]of Object.entries(t))i.setAttribute(s,r);return n.append(i),i}function M0(n,e,t,i,s){return e?"Sealed":n===t?n===i?"Objective \xB7 Here":"Objective":n===i?"You are here":s.has(n)?n==="plane"?"Fly \xB7 Log read":"Log read":n==="plane"?"Fly + log":es[n]?"Flight log":cn[n].lab?"Lab":n==="rover"?"Hangar":"Gallery"}function Xu(n,{player:e,yaw:t,target:i,near:s,found:r,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=_0;let h=l.querySelector("svg");o&&Ss(h,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let u=document.createElement("div");u.className="chart-index",y0.forEach(([y,m,p],v)=>{let{name:E,fx:x,fz:_}=cn[y],b=document.createElement("button");b.type="button",b.dataset.jump=y,b.disabled=!oo(y,o);let A=b.disabled?"sealed":y===i?"target":y===s?"here":"";b.className=(m<0?"port ":"starboard ")+A,b.style.top=(p+9)/24*100+"%";let R=document.createElement("span");R.textContent=String(v+1).padStart(2,"0"),R.setAttribute("aria-hidden","true");let T=document.createElement("small");T.textContent=M0(y,b.disabled,i,s,r),b.append(R,E,T),b.addEventListener("click",()=>a(y)),u.append(b);let S=Ss(h,"g",{class:"chart-pin "+A}),M=m*Math.max(2,8.85-Math.abs(p-_));Ss(S,"path",{class:"chart-leader",d:`M${x} ${_}H${M}L${m*8.85} ${p}H${m*10.4}`}),Ss(S,"circle",{cx:x,cy:_,r:.65}),Ss(S,"text",{x,y:_+.24,"text-anchor":"middle"}).textContent=v+1,b.disabled||(Ss(S,"circle",{cx:x,cy:_,r:1.18,fill:"transparent",stroke:"none"}),S.addEventListener("click",()=>b.click()),b.onfocus=b.onpointerenter=()=>S.classList.add("lit"),b.onblur=b.onpointerleave=()=>S.classList.remove("lit"))}),Ss(h,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let f=document.createElement("div");f.className="chart-key";let d=document.createElement("span");d.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),f.append(d,g),c.append(l,u,f),n.replaceChildren(c)}function qu(n,e,t,i){let s=(r,o,a)=>[r+"   /   "+cn[t].name,o,a];if(e==="recorder")return s("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return s("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return s("06","Open the return crossing","Answer Vesper at the window intercom.");switch(n.scene){case"gate":return s("04","Predict the delivery","Which gate will make room for report B?");case"trace":return s("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return s("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return s("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?s("Log "+(i.size+1).toString().padStart(2,"0"),"Read the flight logs",i.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return s("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return s("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return s("01","Check the timing","Try cancelling A before and after release.")}}function Yl(n,e,t){return n?n==="main"&&n===e?"Use console":n==="rail"&&t==="rail"?"Answer intercom":n==="rover"&&t===n?"Wire the rover":n==="recorder"&&t===n?"Check recorder":cn[n].name:""}var _d=0,Ph=1,Md=2;var Wo=1,bd=2,Ei=3,Ni=0,sn=1,un=2,Vi=0,Is=1,Xo=2,Lh=3,Dh=4,xc=5,ls=100,Ed=101,Sd=102,wd=103,Td=104,Ad=200,Rd=201,vc=202,Cd=203,Wa=204,Xa=205,Id=206,Pd=207,yc=208,Ld=209,Dd=210,Ud=211,Fd=212,Nd=213,Bd=214,_c=0,Mc=1,bc=2,Ps=3,Ec=4,Sc=5,wc=6,Tc=7,Ac=0,Od=1,zd=2,Gi=0,Hd=1,kd=2,Vd=3,Gd=4,Wd=5,Rc=6,Xd=7;var Uh=300,Hs=301,ks=302,Cc=303,Ic=304,qo=306,Pt=1e3,cs=1001,qa=1002,wn=1003,qd=1004;var Yo=1005;var vt=1006,Pc=1007;var Dt=1008;var hi=1009,Fh=1010,Nh=1011,Ur=1012,Lc=1013,ds=1014,ui=1015,Si=1016,Dc=1017,Uc=1018,Fr=1020,Bh=35902,Oh=35899,zh=1021,Hh=1022,Yn=1023,br=1026,Nr=1027,Fc=1028,Nc=1029,Br=1030,Bc=1031;var Oc=1033,Zo=33776,Jo=33777,$o=33778,Ko=33779,zc=35840,Hc=35841,kc=35842,Vc=35843,Gc=36196,Wc=37492,Xc=37496,qc=37808,Yc=37809,Zc=37810,Jc=37811,$c=37812,Kc=37813,jc=37814,Qc=37815,el=37816,tl=37817,nl=37818,il=37819,sl=37820,rl=37821,ol=36492,al=36494,cl=36495,ll=36283,hl=36284,ul=36285,dl=36286;var _o=2300,Ya=2301,Ga=2302,_h=2400,Mh=2401,bh=2402;var Yd=3200,fl=3201;var pl=0,Zd=1,Wi="",wt="srgb",Ls="srgb-linear",Mo="linear",mt="srgb";var Cs=7680;var Eh=519,Jd=512,$d=513,Kd=514,kh=515,jd=516,Qd=517,ef=518,tf=519,Sh=35044,jo=35048;var Vh="300 es",oi=2e3,bo=2001;var Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yu=1234567,go=Math.PI/180,Er=180/Math.PI;function Vs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Gh(n,e){return(n%e+e)%e}function b0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function E0(n,e,t){return n!==e?(t-n)/(e-n):0}function xo(n,e,t){return(1-t)*n+t*e}function S0(n,e,t,i){return xo(n,e,1-Math.exp(-t*i))}function w0(n,e=1){return e-Math.abs(Gh(n,e*2)-e)}function T0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function A0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function R0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function C0(n,e){return n+Math.random()*(e-n)}function I0(n){return n*(.5-Math.random())}function P0(n){n!==void 0&&(Yu=n);let e=Yu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function L0(n){return n*go}function D0(n){return n*Er}function U0(n){return(n&n-1)===0&&n!==0}function F0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function N0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function B0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _r(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var lt={DEG2RAD:go,RAD2DEG:Er,generateUUID:Vs,clamp:rt,euclideanModulo:Gh,mapLinear:b0,inverseLerp:E0,lerp:xo,damp:S0,pingpong:w0,smoothstep:T0,smootherstep:A0,randInt:R0,randFloat:C0,randFloatSpread:I0,seededRandom:P0,degToRad:L0,radToDeg:D0,isPowerOfTwo:U0,ceilPowerOfTwo:F0,floorPowerOfTwo:N0,setQuaternionFromProperEuler:B0,normalize:xn,denormalize:_r},ae=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(u!==y||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*y,v=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let _=Math.sqrt(E),b=Math.atan2(_,p*v);m=Math.sin(m*b)/_,a=Math.sin(a*b)/_}let x=a*v;if(c=c*m+f*x,l=l*m+d*x,h=h*m+g*x,u=u*m+y*x,m===1-a){let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zl.copy(this).projectOnVector(e),this.sub(Zl)}reflect(e){return this.sub(Zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zl=new z,Zu=new nn,Qe=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],y=s[0],m=s[3],p=s[6],v=s[1],E=s[4],x=s[7],_=s[2],b=s[5],A=s[8];return r[0]=o*y+a*v+c*_,r[3]=o*m+a*E+c*b,r[6]=o*p+a*x+c*A,r[1]=l*y+h*v+u*_,r[4]=l*m+h*E+u*b,r[7]=l*p+h*x+u*A,r[2]=f*y+d*v+g*_,r[5]=f*m+d*E+g*b,r[8]=f*p+d*x+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(s*l-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=f*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Jl.makeScale(e,t)),this}rotate(e){return this.premultiply(Jl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jl=new Qe;function Wh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Eo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nf(){let n=Eo("canvas");return n.style.display="block",n}var Ju={};function Sr(n){n in Ju||(Ju[n]=!0,console.warn(n))}function sf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var $u=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O0(){let n={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?Mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ls]:{primaries:e,whitePoint:i,transfer:Mo,toXYZ:$u,fromXYZ:Ku,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:$u,fromXYZ:Ku,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),n}var ut=O0();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ar,Za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ar===void 0&&(ar=Eo("canvas")),ar.width=e.width,ar.height=e.height;let s=ar.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ar}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Eo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},z0=0,wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($l(s[o].image)):r.push($l(s[o]))}else r=$l(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function $l(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Za.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var H0=0,Kl=new z,vn=class n extends Bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=cs,s=cs,r=vt,o=Dt,a=Yn,c=hi,l=n.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Vs(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pt:e.x=e.x-Math.floor(e.x);break;case cs:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pt:e.y=e.y-Math.floor(e.y);break;case cs:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Uh;vn.DEFAULT_ANISOTROPY=1;var ot=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,x=(d+1)/2,_=(p+1)/2,b=(h+f)/4,A=(u+y)/4,R=(g+m)/4;return E>x&&E>_?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=b/i,r=A/i):x>_?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=b/s,r=R/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=A/r,s=R/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-y)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Bi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new vn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Ja{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},So=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ma.copy(i.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ao),ba.subVectors(this.max,ao),cr.subVectors(e.a,ao),lr.subVectors(e.b,ao),hr.subVectors(e.c,ao),ts.subVectors(lr,cr),ns.subVectors(hr,lr),ws.subVectors(cr,hr);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-ws.z,ws.y,ts.z,0,-ts.x,ns.z,0,-ns.x,ws.z,0,-ws.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-ws.y,ws.x,0];return!jl(t,cr,lr,hr,ba)||(t=[1,0,0,0,1,0,0,0,1],!jl(t,cr,lr,hr,ba))?!1:(Ea.crossVectors(ts,ns),t=[Ea.x,Ea.y,Ea.z],jl(t,cr,lr,hr,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new z,new z,new z,new z,new z,new z,new z,new z],ii=new z,Ma=new _i,cr=new z,lr=new z,hr=new z,ts=new z,ns=new z,ws=new z,ao=new z,ba=new z,Ea=new z,Ts=new z;function jl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ts.fromArray(n,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),c=e.dot(Ts),l=t.dot(Ts),h=i.dot(Ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var k0=new _i,co=new z,Ql=new z,Mi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):k0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(co,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(Ql)),this.expandByPoint(co.copy(e.center).sub(Ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pi=new z,eh=new z,Sa=new z,is=new z,th=new z,wa=new z,nh=new z,Ka=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){eh.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),is.copy(this.origin).sub(eh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Sa),a=is.dot(this.direction),c=-is.dot(Sa),l=is.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(eh).addScaledVector(Sa,f),d}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);let i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,i,s,r){th.subVectors(t,e),wa.subVectors(i,e),nh.crossVectors(th,wa);let o=this.direction.dot(nh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,e);let c=a*this.direction.dot(wa.crossVectors(is,wa));if(c<0)return null;let l=a*this.direction.dot(th.cross(is));if(l<0||c+l>o)return null;let h=-a*is.dot(nh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,f,d,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,y,m)}set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ur.setFromMatrixColumn(e,0).length(),r=1/ur.setFromMatrixColumn(e,1).length(),o=1/ur.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,y=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-y*l,t[9]=-a*c,t[2]=y-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,y=l*u;t[0]=f+y*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=y+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,y=l*u;t[0]=f-y*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,y=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+y,t[1]=c*u,t[5]=y*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*h,t[4]=y-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+y,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(V0,e,G0)}lookAt(e,t,i){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),ss.crossVectors(i,Nn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),ss.crossVectors(i,Nn)),ss.normalize(),Ta.crossVectors(Nn,ss),s[0]=ss.x,s[4]=Ta.x,s[8]=Nn.x,s[1]=ss.y,s[5]=Ta.y,s[9]=Nn.y,s[2]=ss.z,s[6]=Ta.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],y=i[6],m=i[10],p=i[14],v=i[3],E=i[7],x=i[11],_=i[15],b=s[0],A=s[4],R=s[8],T=s[12],S=s[1],M=s[5],w=s[9],C=s[13],P=s[2],I=s[6],L=s[10],N=s[14],D=s[3],H=s[7],k=s[11],G=s[15];return r[0]=o*b+a*S+c*P+l*D,r[4]=o*A+a*M+c*I+l*H,r[8]=o*R+a*w+c*L+l*k,r[12]=o*T+a*C+c*N+l*G,r[1]=h*b+u*S+f*P+d*D,r[5]=h*A+u*M+f*I+d*H,r[9]=h*R+u*w+f*L+d*k,r[13]=h*T+u*C+f*N+d*G,r[2]=g*b+y*S+m*P+p*D,r[6]=g*A+y*M+m*I+p*H,r[10]=g*R+y*w+m*L+p*k,r[14]=g*T+y*C+m*N+p*G,r[3]=v*b+E*S+x*P+_*D,r[7]=v*A+E*M+x*I+_*H,r[11]=v*R+E*w+x*L+_*k,r[15]=v*T+E*C+x*N+_*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+y*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],y=e[13],m=e[14],p=e[15],v=u*m*l-y*f*l+y*c*d-a*m*d-u*c*p+a*f*p,E=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,x=h*y*l-g*u*l+g*a*d-o*y*d-h*a*p+o*u*p,_=g*u*c-h*y*c-g*a*f+o*y*f+h*a*m-o*u*m,b=t*v+i*E+s*x+r*_;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return e[0]=v*A,e[1]=(y*f*r-u*m*r-y*s*d+i*m*d+u*s*p-i*f*p)*A,e[2]=(a*m*r-y*c*r+y*s*l-i*m*l-a*s*p+i*c*p)*A,e[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*A,e[4]=E*A,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*A,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*A,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*A,e[8]=x*A,e[9]=(g*u*r-h*y*r-g*i*d+t*y*d+h*i*p-t*u*p)*A,e[10]=(o*y*r-g*a*r+g*i*l-t*y*l-o*i*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*d-t*a*d)*A,e[12]=_*A,e[13]=(h*y*s-g*u*s+g*i*f-t*y*f-h*i*m+t*u*m)*A,e[14]=(g*a*s-o*y*s-g*i*c+t*y*c+o*i*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*f+t*a*f)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,y=o*h,m=o*u,p=a*u,v=c*l,E=c*h,x=c*u,_=i.x,b=i.y,A=i.z;return s[0]=(1-(y+p))*_,s[1]=(d+x)*_,s[2]=(g-E)*_,s[3]=0,s[4]=(d-x)*b,s[5]=(1-(f+p))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+E)*A,s[9]=(m-v)*A,s[10]=(1-(f+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ur.set(s[0],s[1],s[2]).length(),o=ur.set(s[4],s[5],s[6]).length(),a=ur.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],si.copy(this);let l=1/r,h=1/o,u=1/a;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,t.setFromRotationMatrix(si),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=oi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,y;if(c)g=r/(o-r),y=o*r/(o-r);else if(a===oi)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===bo)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=oi,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,y;if(c)g=1/(o-r),y=o/(o-r);else if(a===oi)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===bo)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ur=new z,si=new Xe,V0=new z(0,0,0),G0=new z(1,1,1),ss=new z,Ta=new z,Nn=new z,ju=new Xe,Qu=new nn,An=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ju,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qu.setFromEuler(this),this.setFromQuaternion(Qu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var wo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},W0=0,ed=new z,dr=new nn,Li=new Xe,Aa=new z,lo=new z,X0=new z,q0=new nn,td=new z(1,0,0),nd=new z(0,1,0),id=new z(0,0,1),sd={type:"added"},Y0={type:"removed"},fr={type:"childadded",child:null},ih={type:"childremoved",child:null},Qt=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new An,i=new nn,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Qe}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.multiply(dr),this}rotateOnWorldAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.premultiply(dr),this}rotateX(e){return this.rotateOnAxis(td,e)}rotateY(e){return this.rotateOnAxis(nd,e)}rotateZ(e){return this.rotateOnAxis(id,e)}translateOnAxis(e,t){return ed.copy(e).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(td,e)}translateY(e){return this.translateOnAxis(nd,e)}translateZ(e){return this.translateOnAxis(id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Aa.copy(e):Aa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(lo,Aa,this.up):Li.lookAt(Aa,lo,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),dr.setFromRotationMatrix(Li),this.quaternion.premultiply(dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sd),fr.child=e,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Y0),ih.child=e,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sd),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,X0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,q0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Qt.DEFAULT_UP=new z(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new z,Di=new z,sh=new z,Ui=new z,pr=new z,mr=new z,rd=new z,rh=new z,oh=new z,ah=new z,ch=new ot,lh=new ot,hh=new ot,as=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ri.subVectors(s,t),Di.subVectors(i,t),sh.subVectors(e,t);let o=ri.dot(ri),a=ri.dot(Di),c=ri.dot(sh),l=Di.dot(Di),h=Di.dot(sh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ui.x),c.addScaledVector(o,Ui.y),c.addScaledVector(a,Ui.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return ch.setScalar(0),lh.setScalar(0),hh.setScalar(0),ch.fromBufferAttribute(e,t),lh.fromBufferAttribute(e,i),hh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ch,r.x),o.addScaledVector(lh,r.y),o.addScaledVector(hh,r.z),o}static isFrontFacing(e,t,i,s){return ri.subVectors(i,t),Di.subVectors(e,t),ri.cross(Di).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ri.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;pr.subVectors(s,i),mr.subVectors(r,i),rh.subVectors(e,i);let c=pr.dot(rh),l=mr.dot(rh);if(c<=0&&l<=0)return t.copy(i);oh.subVectors(e,s);let h=pr.dot(oh),u=mr.dot(oh);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(pr,o);ah.subVectors(e,r);let d=pr.dot(ah),g=mr.dot(ah);if(g>=0&&d<=g)return t.copy(r);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(mr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return rd.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(rd,a);let p=1/(m+y+f);return o=y*p,a=f*p,t.copy(i).addScaledVector(pr,o).addScaledVector(mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Ra={h:0,s:0,l:0};function uh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ce=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=Gh(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=uh(o,r,e+1/3),this.g=uh(o,r,e),this.b=uh(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=wt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let i=rf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return ut.workingToColorSpace(hn.copy(this),e),Math.round(rt(hn.r*255,0,255))*65536+Math.round(rt(hn.g*255,0,255))*256+Math.round(rt(hn.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(hn.copy(this),t);let i=hn.r,s=hn.g,r=hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=wt){ut.workingToColorSpace(hn.copy(this),e);let t=hn.r,i=hn.g,s=hn.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(Ra);let i=xo(rs.h,Ra.h,t),s=xo(rs.s,Ra.s,t),r=xo(rs.l,Ra.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Ce;Ce.NAMES=rf;var Z0=0,Oi=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=Is,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(i.blending=this.blending),this.side!==Ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wa&&(i.blendSrc=this.blendSrc),this.blendDst!==Xa&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yt=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new z,Ca=new ae,J0=0,ht=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sh,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=_r(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=xn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_r(t,this.array)),t}setX(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_r(t,this.array)),t}setY(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_r(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_r(t,this.array)),t}setW(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),i=xn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),i=xn(i,this.array),s=xn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),i=xn(i,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sh&&(e.usage=this.usage),e}};var To=class extends ht{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ao=class extends ht{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ee=class extends ht{constructor(e,t,i){super(new Float32Array(e),t,i)}},$0=0,Xn=new Xe,dh=new Qt,gr=new z,Bn=new _i,ho=new _i,jt=new z,je=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wh(e)?Ao:To)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ho.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(Bn.min,ho.min),Bn.expandByPoint(jt),jt.addVectors(Bn.max,ho.max),Bn.expandByPoint(jt)):(Bn.expandByPoint(ho.min),Bn.expandByPoint(ho.max))}Bn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)jt.fromBufferAttribute(a,l),c&&(gr.fromBufferAttribute(e,l),jt.add(gr)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ht(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new z,c[R]=new z;let l=new z,h=new z,u=new z,f=new ae,d=new ae,g=new ae,y=new z,m=new z;function p(R,T,S){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let M=1/(d.x*g.y-g.x*d.y);isFinite(M)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(M),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(M),a[R].add(y),a[T].add(y),a[S].add(y),c[R].add(m),c[T].add(m),c[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,T=v.length;R<T;++R){let S=v[R],M=S.start,w=S.count;for(let C=M,P=M+w;C<P;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let E=new z,x=new z,_=new z,b=new z;function A(R){_.fromBufferAttribute(s,R),b.copy(_);let T=a[R];E.copy(T),E.sub(_.multiplyScalar(_.dot(T))).normalize(),x.crossVectors(b,T);let M=x.dot(c[R])<0?-1:1;o.setXYZW(R,E.x,E.y,E.z,M)}for(let R=0,T=v.length;R<T;++R){let S=v[R],M=S.start,w=S.count;for(let C=M,P=M+w;C<P;C+=3)A(e.getX(C+0)),A(e.getX(C+1)),A(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ht(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new ht(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},od=new Xe,As=new Ka,Ia=new Mi,ad=new z,Pa=new z,La=new z,Da=new z,fh=new z,Ua=new z,cd=new z,Fa=new z,Re=class extends Qt{constructor(e=new je,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ua.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(fh.fromBufferAttribute(u,e),o?Ua.addScaledVector(fh,h):Ua.addScaledVector(fh.sub(t),h))}t.add(Ua)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(Ia.containsPoint(As.origin)===!1&&(As.intersectSphere(Ia,ad)===null||As.origin.distanceToSquared(ad)>(e.far-e.near)**2))&&(od.copy(r).invert(),As.copy(e.ray).applyMatrix4(od),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,_=E;x<_;x+=3){let b=a.getX(x),A=a.getX(x+1),R=a.getX(x+2);s=Na(this,p,e,i,l,h,u,b,A,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let v=a.getX(m),E=a.getX(m+1),x=a.getX(m+2);s=Na(this,o,e,i,l,h,u,v,E,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),E=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,_=E;x<_;x+=3){let b=x,A=x+1,R=x+2;s=Na(this,p,e,i,l,h,u,b,A,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let v=m,E=m+1,x=m+2;s=Na(this,o,e,i,l,h,u,v,E,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function K0(n,e,t,i,s,r,o,a){let c;if(e.side===sn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Ni,a),c===null)return null;Fa.copy(a),Fa.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Fa);return l<t.near||l>t.far?null:{distance:l,point:Fa.clone(),object:n}}function Na(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Pa),n.getVertexPosition(c,La),n.getVertexPosition(l,Da);let h=K0(n,e,t,i,Pa,La,Da,cd);if(h){let u=new z;as.getBarycoord(cd,Pa,La,Da,u),s&&(h.uv=as.getInterpolatedAttribute(s,a,c,l,u,new ae)),r&&(h.uv1=as.getInterpolatedAttribute(r,a,c,l,u,new ae)),o&&(h.normal=as.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};as.getNormal(Pa,La,Da,f.normal),h.face=f,h.barycoord=u}return h}var nt=class n extends je{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function g(y,m,p,v,E,x,_,b,A,R,T){let S=x/A,M=_/R,w=x/2,C=_/2,P=b/2,I=A+1,L=R+1,N=0,D=0,H=new z;for(let k=0;k<L;k++){let G=k*M-C;for(let $=0;$<I;$++){let j=$*S-w;H[y]=j*v,H[m]=G*E,H[p]=P,l.push(H.x,H.y,H.z),H[y]=0,H[m]=0,H[p]=b>0?1:-1,h.push(H.x,H.y,H.z),u.push($/A),u.push(1-k/R),N+=1}}for(let k=0;k<R;k++)for(let G=0;G<A;G++){let $=f+G+I*k,j=f+G+I*(k+1),W=f+(G+1)+I*(k+1),K=f+(G+1)+I*k;c.push($,j,K),c.push(j,W,K),D+=6}a.addGroup(d,D,T),d+=D,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function dn(n){let e={};for(let t=0;t<n.length;t++){let i=Gs(n[t]);for(let s in i)e[s]=i[s]}return e}function j0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var ml={clone:Gs,merge:dn},Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=j0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ro=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new z,ld=new ae,hd=new ae,Vt=class extends Ro{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,ld,hd),t.subVectors(hd,ld)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(go*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xr=-90,vr=1,ja=class extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(xr,vr,e,t);s.layers=this.layers,this.add(s);let r=new Vt(xr,vr,e,t);r.layers=this.layers,this.add(r);let o=new Vt(xr,vr,e,t);o.layers=this.layers,this.add(o);let a=new Vt(xr,vr,e,t);a.layers=this.layers,this.add(a);let c=new Vt(xr,vr,e,t);c.layers=this.layers,this.add(c);let l=new Vt(xr,vr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Co=class extends vn{constructor(e=[],t=Hs,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qa=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Co(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nt(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:Vi});r.uniforms.tEquirect.value=t;let o=new Re(s,r),a=t.minFilter;return t.minFilter===Dt&&(t.minFilter=vt),new ja(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},at=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tm={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new at;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var zi=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Gt=class extends vn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=wn,h=wn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ar=class extends ht{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yr=new Xe,ud=new Xe,Ba=[],dd=new _i,nm=new Xe,uo=new Re,fo=new Mi,Hi=class extends Re{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ar(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,nm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,yr),dd.copy(e.boundingBox).applyMatrix4(yr),this.boundingBox.union(dd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,yr),fo.copy(e.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(i),e.ray.intersectsSphere(fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),ud.multiplyMatrices(i,yr),uo.matrixWorld=ud,uo.raycast(e,Ba);for(let o=0,a=Ba.length;o<a;o++){let c=Ba[o];c.instanceId=r,c.object=this,t.push(c)}Ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gt(new Float32Array(s*this.count),s,this.count,Fc,ui));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ph=new z,im=new z,sm=new Qe,qn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ph.subVectors(i,t).cross(im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ph),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||sm.getNormalMatrix(e),s=this.coplanarPoint(ph).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rs=new Mi,rm=new ae(.5,.5),Oa=new z,Rr=class{constructor(e=new qn,t=new qn,i=new qn,s=new qn,r=new qn,o=new qn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],y=r[9],m=r[10],p=r[11],v=r[12],E=r[13],x=r[14],_=r[15];if(s[0].setComponents(l-o,d-h,p-g,_-v).normalize(),s[1].setComponents(l+o,d+h,p+g,_+v).normalize(),s[2].setComponents(l+a,d+u,p+y,_+E).normalize(),s[3].setComponents(l-a,d-u,p-y,_-E).normalize(),i)s[4].setComponents(c,f,m,x).normalize(),s[5].setComponents(l-c,d-f,p-m,_-x).normalize();else if(s[4].setComponents(l-c,d-f,p-m,_-x).normalize(),t===oi)s[5].setComponents(l+c,d+f,p+m,_+x).normalize();else if(t===bo)s[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);let t=rm.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Oa.x=s.normal.x>0?e.max.x:e.min.x,Oa.y=s.normal.y>0?e.max.y:e.min.y,Oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Rn=class extends vn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Io=class extends vn{constructor(e,t,i=ds,s,r,o,a=wn,c=wn,l,h=br,u=1){if(h!==br&&h!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Po=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Lo=class n extends je{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=i*2+r,y=s+1,m=new z,p=new z;for(let v=0;v<=g;v++){let E=0,x=0,_=0,b=0;if(v<=i){let T=v/i,S=T*Math.PI/2;x=-h-e*Math.cos(S),_=e*Math.sin(S),b=-e*Math.cos(S),E=T*u}else if(v<=i+r){let T=(v-i)/r;x=-h+T*t,_=e,b=0,E=u+T*f}else{let T=(v-i-r)/i,S=T*Math.PI/2;x=h+e*Math.sin(S),_=e*Math.cos(S),b=e*Math.sin(S),E=u+f+T*u}let A=Math.max(0,Math.min(1,E/d)),R=0;v===0?R=.5/s:v===g&&(R=-.5/s);for(let T=0;T<=s;T++){let S=T/s,M=S*Math.PI*2,w=Math.sin(M),C=Math.cos(M);p.x=-_*C,p.y=x,p.z=_*w,a.push(p.x,p.y,p.z),m.set(-_*C,b,_*w),m.normalize(),c.push(m.x,m.y,m.z),l.push(S+R,A)}if(v>0){let T=(v-1)*y;for(let S=0;S<s;S++){let M=T+S,w=T+S+1,C=v*y+S,P=v*y+S+1;o.push(M,w,C),o.push(w,P,C)}}}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ki=class n extends je{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new z,h=new ae;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ct=class n extends je{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,y=[],m=i/2,p=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function v(){let x=new z,_=new z,b=0,A=(t-e)/i;for(let R=0;R<=r;R++){let T=[],S=R/r,M=S*(t-e)+e;for(let w=0;w<=s;w++){let C=w/s,P=C*c+a,I=Math.sin(P),L=Math.cos(P);_.x=M*I,_.y=-S*i+m,_.z=M*L,u.push(_.x,_.y,_.z),x.set(I,A,L).normalize(),f.push(x.x,x.y,x.z),d.push(C,1-S),T.push(g++)}y.push(T)}for(let R=0;R<s;R++)for(let T=0;T<r;T++){let S=y[T][R],M=y[T+1][R],w=y[T+1][R+1],C=y[T][R+1];(e>0||T!==0)&&(h.push(S,M,C),b+=3),(t>0||T!==r-1)&&(h.push(M,w,C),b+=3)}l.addGroup(p,b,0),p+=b}function E(x){let _=g,b=new ae,A=new z,R=0,T=x===!0?e:t,S=x===!0?1:-1;for(let w=1;w<=s;w++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let M=g;for(let w=0;w<=s;w++){let P=w/s*c+a,I=Math.cos(P),L=Math.sin(P);A.x=T*L,A.y=m*S,A.z=T*I,u.push(A.x,A.y,A.z),f.push(0,S,0),b.x=I*.5+.5,b.y=L*.5*S+.5,d.push(b.x,b.y),g++}for(let w=0;w<s;w++){let C=_+w,P=M+w;x===!0?h.push(P,P+1,C):h.push(P+1,P,C),R+=3}l.addGroup(p,R,x===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ec=class n extends je{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new z,x=new z,_=new z;for(let b=0;b<t.length;b+=3)d(t[b+0],E),d(t[b+1],x),d(t[b+2],_),c(E,x,_,v)}function c(v,E,x,_){let b=_+1,A=[];for(let R=0;R<=b;R++){A[R]=[];let T=v.clone().lerp(x,R/b),S=E.clone().lerp(x,R/b),M=b-R;for(let w=0;w<=M;w++)w===0&&R===b?A[R][w]=T:A[R][w]=T.clone().lerp(S,w/M)}for(let R=0;R<b;R++)for(let T=0;T<2*(b-R)-1;T++){let S=Math.floor(T/2);T%2===0?(f(A[R][S+1]),f(A[R+1][S]),f(A[R][S])):(f(A[R][S+1]),f(A[R+1][S+1]),f(A[R+1][S]))}}function l(v){let E=new z;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(v),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function h(){let v=new z;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let x=m(v)/2/Math.PI+.5,_=p(v)/Math.PI+.5;o.push(x,1-_)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let E=o[v+0],x=o[v+2],_=o[v+4],b=Math.max(E,x,_),A=Math.min(E,x,_);b>.9&&A<.1&&(E<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),_<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,E){let x=v*3;E.x=e[x+0],E.y=e[x+1],E.z=e[x+2]}function g(){let v=new z,E=new z,x=new z,_=new z,b=new ae,A=new ae,R=new ae;for(let T=0,S=0;T<r.length;T+=9,S+=6){v.set(r[T+0],r[T+1],r[T+2]),E.set(r[T+3],r[T+4],r[T+5]),x.set(r[T+6],r[T+7],r[T+8]),b.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),_.copy(v).add(E).add(x).divideScalar(3);let M=m(_);y(b,S+0,v,M),y(A,S+2,E,M),y(R,S+4,x,M)}}function y(v,E,x,_){_<0&&v.x===1&&(o[E]=v.x-1),x.x===0&&x.z===0&&(o[E]=_/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ae:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,s=[],r=[],o=[],a=new z,c=new Xe;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(rt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(rt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cr=class extends On{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ae){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ir=class extends Cr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qh(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var za=new z,mh=new qh,gh=new qh,xh=new qh,Cn=class extends On{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(za.subVectors(s[0],s[1]).add(s[0]),l=za);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(za.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=za),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),mh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,y,m),gh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,y,m),xh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(mh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),gh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),xh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(mh.calc(c),gh.calc(c),xh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fd(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function om(n,e){let t=1-n;return t*t*e}function am(n,e){return 2*(1-n)*n*e}function cm(n,e){return n*n*e}function vo(n,e,t,i){return om(n,e)+am(n,t)+cm(n,i)}function lm(n,e){let t=1-n;return t*t*t*e}function hm(n,e){let t=1-n;return 3*t*t*n*e}function um(n,e){return 3*(1-n)*n*n*e}function dm(n,e){return n*n*n*e}function yo(n,e,t,i,s){return lm(n,e)+hm(n,t)+um(n,i)+dm(n,s)}var Do=class extends On{constructor(e=new ae,t=new ae,i=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ae){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(yo(e,s.x,r.x,o.x,a.x),yo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tc=class extends On{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(yo(e,s.x,r.x,o.x,a.x),yo(e,s.y,r.y,o.y,a.y),yo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uo=class extends On{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nc=class extends On{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends On{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(vo(e,s.x,r.x,o.x),vo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends On{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(vo(e,s.x,r.x,o.x),vo(e,s.y,r.y,o.y),vo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ds=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(fd(a,c.x,l.x,h.x,u.x),fd(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},ic=Object.freeze({__proto__:null,ArcCurve:Ir,CatmullRomCurve3:Cn,CubicBezierCurve:Do,CubicBezierCurve3:tc,EllipseCurve:Cr,LineCurve:Uo,LineCurve3:nc,QuadraticBezierCurve:Fo,QuadraticBezierCurve3:No,SplineCurve:Ds}),sc=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ic[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ic[s.type]().fromJSON(s))}return this}},ai=class extends sc{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Uo(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Fo(this.currentPoint.clone(),new ae(e,t),new ae(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Do(this.currentPoint.clone(),new ae(e,t),new ae(i,s),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ds(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Cr(e,t,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Lt=class extends ai{constructor(e){super(e),this.uuid=Vs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ai().fromJSON(s))}return this}};function fm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=of(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=vm(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=n[f],g=n[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Bo(r,o,t,a,c,l,0),o}function of(n,e,t,i,s){let r;if(s===Cm(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=pd(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=pd(o/i|0,n[o],n[o+1],r);return r&&Pr(r,r.next)&&(zo(r),r=r.next),r}function Us(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Pr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(zo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Bo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Em(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?mm(n,i,s,r):pm(n)){e.push(c.i,n.i,l.i),zo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=gm(Us(n),e),Bo(n,e,t,i,s,r,2)):o===2&&xm(n,e,t,i,s,r):Bo(Us(n),e,t,i,s,r,1);break}}}function pm(n){let e=n.prev,t=n,i=n.next;if(Nt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&mo(s,a,r,c,o,l,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mm(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),y=Math.max(a,c,l),m=Math.max(h,u,f),p=wh(d,g,e,t,i),v=wh(y,m,e,t,i),E=n.prevZ,x=n.nextZ;for(;E&&E.z>=p&&x&&x.z<=v;){if(E.x>=d&&E.x<=y&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&mo(a,h,c,u,l,f,E.x,E.y)&&Nt(E.prev,E,E.next)>=0||(E=E.prevZ,x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&mo(a,h,c,u,l,f,x.x,x.y)&&Nt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;E&&E.z>=p;){if(E.x>=d&&E.x<=y&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&mo(a,h,c,u,l,f,E.x,E.y)&&Nt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&mo(a,h,c,u,l,f,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function gm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Pr(i,s)&&cf(i,t,t.next,s)&&Oo(i,s)&&Oo(s,i)&&(e.push(i.i,t.i,s.i),zo(t),zo(t.next),t=n=s),t=t.next}while(t!==n);return Us(t)}function xm(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Tm(o,a)){let c=lf(o,a);o=Us(o,o.next),c=Us(c,c.next),Bo(o,e,t,i,s,r,0),Bo(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function vm(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=of(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(wm(l))}s.sort(ym);for(let r=0;r<s.length;r++)t=_m(s[r],t);return t}function ym(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function _m(n,e){let t=Mm(n,e);if(!t)return e;let i=lf(t,n);return Us(i,i.next),Us(t,t.next)}function Mm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Pr(n,t))return t;do{if(Pr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&af(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Oo(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&bm(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function bm(n,e){return Nt(n.prev,n,e.prev)<0&&Nt(e.next,n,n.next)<0}function Em(n,e,t,i){let s=n;do s.z===0&&(s.z=wh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Sm(s)}function Sm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function wh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function wm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function af(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function mo(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&af(n,e,t,i,s,r,o,a)}function Tm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Am(n,e)&&(Oo(n,e)&&Oo(e,n)&&Rm(n,e)&&(Nt(n.prev,n,e.prev)||Nt(n,e.prev,e))||Pr(n,e)&&Nt(n.prev,n,n.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Pr(n,e){return n.x===e.x&&n.y===e.y}function cf(n,e,t,i){let s=ka(Nt(n,e,t)),r=ka(Nt(n,e,i)),o=ka(Nt(t,i,n)),a=ka(Nt(t,i,e));return!!(s!==r&&o!==a||s===0&&Ha(n,t,e)||r===0&&Ha(n,i,e)||o===0&&Ha(t,n,i)||a===0&&Ha(t,e,i))}function Ha(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ka(n){return n>0?1:n<0?-1:0}function Am(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&cf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Oo(n,e){return Nt(n.prev,n,n.next)<0?Nt(n,e,n.next)>=0&&Nt(n,n.prev,e)>=0:Nt(n,e,n.prev)<0||Nt(n,n.next,e)<0}function Rm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function lf(n,e){let t=Th(n.i,n.x,n.y),i=Th(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function pd(n,e,t,i){let s=Th(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function zo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Th(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cm(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ah=class{static triangulate(e,t,i=2){return fm(e,t,i)}},yi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];md(e),gd(i,e);let o=e.length;t.forEach(md);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,gd(i,t[c]);let a=Ah.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function md(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function gd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var en=class n extends je{constructor(e=new Lt([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Im,E,x=!1,_,b,A,R;p&&(E=p.getSpacedPoints(h),x=!0,f=!1,_=p.computeFrenetFrames(h,!1),b=new z,A=new z,R=new z),f||(m=0,d=0,g=0,y=0);let T=a.extractPoints(l),S=T.shape,M=T.holes;if(!yi.isClockWise(S)){S=S.reverse();for(let ce=0,se=M.length;ce<se;ce++){let oe=M[ce];yi.isClockWise(oe)&&(M[ce]=oe.reverse())}}function C(ce){let oe=10000000000000001e-36,re=ce[0];for(let ye=1;ye<=ce.length;ye++){let de=ye%ce.length,fe=ce[de],Ge=fe.x-re.x,ke=fe.y-re.y,B=Ge*Ge+ke*ke,U=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(re.x),Math.abs(re.y)),Y=oe*U*U;if(B<=Y){ce.splice(de,1),ye--;continue}re=fe}}C(S),M.forEach(C);let P=M.length,I=S;for(let ce=0;ce<P;ce++){let se=M[ce];S=S.concat(se)}function L(ce,se,oe){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(se,oe)}let N=S.length;function D(ce,se,oe){let re,ye,de,fe=ce.x-se.x,Ge=ce.y-se.y,ke=oe.x-ce.x,B=oe.y-ce.y,U=fe*fe+Ge*Ge,Y=fe*B-Ge*ke;if(Math.abs(Y)>Number.EPSILON){let te=Math.sqrt(U),pe=Math.sqrt(ke*ke+B*B),ie=se.x-Ge/te,Ue=se.y+fe/te,ge=oe.x-B/pe,Ne=oe.y+ke/pe,Be=((ge-ie)*B-(Ne-Ue)*ke)/(fe*B-Ge*ke);re=ie+fe*Be-ce.x,ye=Ue+Ge*Be-ce.y;let xe=re*re+ye*ye;if(xe<=2)return new ae(re,ye);de=Math.sqrt(xe/2)}else{let te=!1;fe>Number.EPSILON?ke>Number.EPSILON&&(te=!0):fe<-Number.EPSILON?ke<-Number.EPSILON&&(te=!0):Math.sign(Ge)===Math.sign(B)&&(te=!0),te?(re=-Ge,ye=fe,de=Math.sqrt(U)):(re=fe,ye=Ge,de=Math.sqrt(U/2))}return new ae(re/de,ye/de)}let H=[];for(let ce=0,se=I.length,oe=se-1,re=ce+1;ce<se;ce++,oe++,re++)oe===se&&(oe=0),re===se&&(re=0),H[ce]=D(I[ce],I[oe],I[re]);let k=[],G,$=H.concat();for(let ce=0,se=P;ce<se;ce++){let oe=M[ce];G=[];for(let re=0,ye=oe.length,de=ye-1,fe=re+1;re<ye;re++,de++,fe++)de===ye&&(de=0),fe===ye&&(fe=0),G[re]=D(oe[re],oe[de],oe[fe]);k.push(G),$=$.concat(G)}let j;if(m===0)j=yi.triangulateShape(I,M);else{let ce=[],se=[];for(let oe=0;oe<m;oe++){let re=oe/m,ye=d*Math.cos(re*Math.PI/2),de=g*Math.sin(re*Math.PI/2)+y;for(let fe=0,Ge=I.length;fe<Ge;fe++){let ke=L(I[fe],H[fe],de);le(ke.x,ke.y,-ye),re===0&&ce.push(ke)}for(let fe=0,Ge=P;fe<Ge;fe++){let ke=M[fe];G=k[fe];let B=[];for(let U=0,Y=ke.length;U<Y;U++){let te=L(ke[U],G[U],de);le(te.x,te.y,-ye),re===0&&B.push(te)}re===0&&se.push(B)}}j=yi.triangulateShape(ce,se)}let W=j.length,K=g+y;for(let ce=0;ce<N;ce++){let se=f?L(S[ce],$[ce],K):S[ce];x?(A.copy(_.normals[0]).multiplyScalar(se.x),b.copy(_.binormals[0]).multiplyScalar(se.y),R.copy(E[0]).add(A).add(b),le(R.x,R.y,R.z)):le(se.x,se.y,0)}for(let ce=1;ce<=h;ce++)for(let se=0;se<N;se++){let oe=f?L(S[se],$[se],K):S[se];x?(A.copy(_.normals[ce]).multiplyScalar(oe.x),b.copy(_.binormals[ce]).multiplyScalar(oe.y),R.copy(E[ce]).add(A).add(b),le(R.x,R.y,R.z)):le(oe.x,oe.y,u/h*ce)}for(let ce=m-1;ce>=0;ce--){let se=ce/m,oe=d*Math.cos(se*Math.PI/2),re=g*Math.sin(se*Math.PI/2)+y;for(let ye=0,de=I.length;ye<de;ye++){let fe=L(I[ye],H[ye],re);le(fe.x,fe.y,u+oe)}for(let ye=0,de=M.length;ye<de;ye++){let fe=M[ye];G=k[ye];for(let Ge=0,ke=fe.length;Ge<ke;Ge++){let B=L(fe[Ge],G[Ge],re);x?le(B.x,B.y+E[h-1].y,E[h-1].x+oe):le(B.x,B.y,u+oe)}}}V(),X();function V(){let ce=s.length/3;if(f){let se=0,oe=N*se;for(let re=0;re<W;re++){let ye=j[re];he(ye[2]+oe,ye[1]+oe,ye[0]+oe)}se=h+m*2,oe=N*se;for(let re=0;re<W;re++){let ye=j[re];he(ye[0]+oe,ye[1]+oe,ye[2]+oe)}}else{for(let se=0;se<W;se++){let oe=j[se];he(oe[2],oe[1],oe[0])}for(let se=0;se<W;se++){let oe=j[se];he(oe[0]+N*h,oe[1]+N*h,oe[2]+N*h)}}i.addGroup(ce,s.length/3-ce,0)}function X(){let ce=s.length/3,se=0;ne(I,se),se+=I.length;for(let oe=0,re=M.length;oe<re;oe++){let ye=M[oe];ne(ye,se),se+=ye.length}i.addGroup(ce,s.length/3-ce,1)}function ne(ce,se){let oe=ce.length;for(;--oe>=0;){let re=oe,ye=oe-1;ye<0&&(ye=ce.length-1);for(let de=0,fe=h+m*2;de<fe;de++){let Ge=N*de,ke=N*(de+1),B=se+re+Ge,U=se+ye+Ge,Y=se+ye+ke,te=se+re+ke;me(B,U,Y,te)}}}function le(ce,se,oe){c.push(ce),c.push(se),c.push(oe)}function he(ce,se,oe){De(ce),De(se),De(oe);let re=s.length/3,ye=v.generateTopUV(i,s,re-3,re-2,re-1);O(ye[0]),O(ye[1]),O(ye[2])}function me(ce,se,oe,re){De(ce),De(se),De(re),De(se),De(oe),De(re);let ye=s.length/3,de=v.generateSideWallUV(i,s,ye-6,ye-3,ye-2,ye-1);O(de[0]),O(de[1]),O(de[3]),O(de[1]),O(de[2]),O(de[3])}function De(ce){s.push(c[ce*3+0]),s.push(c[ce*3+1]),s.push(c[ce*3+2])}function O(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Pm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ic[s.type]().fromJSON(s)),new n(i,e.options)}},Im={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new ae(r,o),new ae(a,c),new ae(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ae(o,1-c),new ae(l,1-u),new ae(f,1-g),new ae(y,1-p)]:[new ae(a,1-c),new ae(h,1-u),new ae(d,1-g),new ae(m,1-p)]}};function Pm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ci=class n extends je{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=rt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new z,f=new ae,d=new z,g=new z,y=new z,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(g)}for(let v=0;v<=t;v++){let E=i+v*h*s,x=Math.sin(E),_=Math.cos(E);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*x,u.y=e[b].y,u.z=e[b].x*_,o.push(u.x,u.y,u.z),f.x=v/t,f.y=b/(e.length-1),a.push(f.x,f.y);let A=c[3*b+0]*x,R=c[3*b+1],T=c[3*b+0]*_;l.push(A,R,T)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let x=E+v*e.length,_=x,b=x+e.length,A=x+e.length+1,R=x+1;r.push(_,b,R),r.push(A,R,b)}this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(a,2)),this.setAttribute("normal",new Ee(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ho=class n extends ec{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},gt=class n extends je{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let E=0;E<l;E++){let x=E*u-r;g.push(x,-v,0),y.push(0,0,1),m.push(E/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let E=v+l*p,x=v+l*(p+1),_=v+1+l*(p+1),b=v+1+l*p;d.push(E,x,b),d.push(x,_,b)}this.setIndex(d),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ko=class n extends je{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new z,g=new ae;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let y=0;y<s;y++){let m=y*(i+1);for(let p=0;p<i;p++){let v=p+m,E=v,x=v+i+1,_=v+i+2,b=v+1;a.push(E,x,b),a.push(x,_,b)}}this.setIndex(a),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Fs=class n extends je{constructor(e=new Lt([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(o,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;yi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];yi.isClockWise(v)===!0&&(g[m]=v.reverse())}let y=yi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=y.length;m<p;m++){let v=y[m],E=v[0]+u,x=v[1]+u,_=v[2]+u;i.push(E,x,_),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Lm(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function Lm(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var tn=class n extends je{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new z,f=new z,d=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let v=[],E=p/i,x=0;p===0&&o===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let _=0;_<=t;_++){let b=_/t;u.x=-e*Math.cos(s+b*r)*Math.sin(o+E*a),u.y=e*Math.cos(o+E*a),u.z=e*Math.sin(s+b*r)*Math.sin(o+E*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(b+x,1-E),v.push(l++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let E=h[p][v+1],x=h[p][v],_=h[p+1][v],b=h[p+1][v+1];(p!==0||o>0)&&d.push(E,x,b),(p!==i-1||c<Math.PI)&&d.push(x,_,b)}this.setIndex(d),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xt=class n extends je{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new z,u=new z,f=new z;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let y=g/s*r,m=d/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(y,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var li=class n extends je{constructor(e=new No(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,l=new ae,h=new z,u=[],f=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function y(){for(let E=0;E<t;E++)m(E);m(r===!1?t:0),v(),p()}function m(E){h=e.getPointAt(E/t,h);let x=o.normals[E],_=o.binormals[E];for(let b=0;b<=s;b++){let A=b/s*Math.PI*2,R=Math.sin(A),T=-Math.cos(A);c.x=T*x.x+R*_.x,c.y=T*x.y+R*_.y,c.z=T*x.z+R*_.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let E=1;E<=t;E++)for(let x=1;x<=s;x++){let _=(s+1)*(E-1)+(x-1),b=(s+1)*E+(x-1),A=(s+1)*E+x,R=(s+1)*(E-1)+x;g.push(_,b,R),g.push(b,A,R)}}function v(){for(let E=0;E<=t;E++)for(let x=0;x<=s;x++)l.x=E/t,l.y=x/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ic[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var it=class extends Oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Vo=class extends Oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Lr=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rc=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Va(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Dm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ns=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends Ns{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mh:r=e,a=2*t-i;break;case bh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Mh:o=e,c=2*i-t;break;case bh:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,v=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,E=(-1-d)*m+(1.5+d)*y+.5*g,x=d*m-d*y;for(let _=0;_!==a;++_)r[_]=p*o[h+_]+v*o[l+_]+E*o[c+_]+x*o[u+_];return r}},ac=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},cc=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Va(t,this.TimeBufferType),this.values=Va(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Va(e.times,Array),values:Va(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case Ya:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Ga}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Dm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ga,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let y=t[u+g];if(y!==t[f+g]||y!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Ya;var hs=class extends zn{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=_o;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};lc.prototype.ValueTypeName="color";var hc=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};hc.prototype.ValueTypeName="number";var uc=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Go=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}};Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends zn{constructor(e,t,i){super(e,t,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=_o;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};dc.prototype.ValueTypeName="vector";var fc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hf=new fc,pc=class{constructor(e){this.manager=e!==void 0?e:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Bs=class extends Dr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vh=new Xe,xd=new z,vd=new z,mc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;xd.setFromMatrixPosition(e.matrixWorld),t.position.copy(xd),vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vd),t.updateMatrixWorld(),vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var yd=new Xe,po=new z,yh=new z,Rh=class extends mc{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),po.setFromMatrixPosition(e.matrixWorld),i.position.copy(po),yh.copy(i.position),yh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(yh),i.updateMatrixWorld(),s.makeTranslation(-po.x,-po.y,-po.z),yd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yd,i.coordinateSystem,i.reversedDepth)}},bi=class extends Dr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Os=class extends Ro{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ch=class extends mc{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Ch}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var gc=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Yh="\\[\\]\\.:\\/",Um=new RegExp("["+Yh+"]","g"),Zh="[^"+Yh+"]",Fm="[^"+Yh.replace("\\.","")+"]",Nm=/((?:WC+[\/:])*)/.source.replace("WC",Zh),Bm=/(WCOD+)?/.source.replace("WCOD",Fm),Om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),Hm=new RegExp("^"+Nm+Bm+Om+zm+"$"),km=["material","materials","bones","map"],Ih=class{constructor(e,t,i){let s=i||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Um,"")}static parseTrackName(e){let t=Hm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);km.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Ih;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s_=new Float32Array(1);function Jh(n,e,t,i){let s=Vm(i);switch(t){case zh:return n*e;case Fc:return n*e/s.components*s.byteLength;case Nc:return n*e/s.components*s.byteLength;case Br:return n*e*2/s.components*s.byteLength;case Bc:return n*e*2/s.components*s.byteLength;case Hh:return n*e*3/s.components*s.byteLength;case Yn:return n*e*4/s.components*s.byteLength;case Oc:return n*e*4/s.components*s.byteLength;case Zo:case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $o:case Ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hc:case Vc:return Math.max(n,16)*Math.max(e,8)/4;case zc:case kc:return Math.max(n,8)*Math.max(e,8)/2;case Gc:case Wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $c:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ol:case al:case cl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ll:case hl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ul:case dl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vm(n){switch(n){case hi:case Fh:return{byteLength:1,components:1};case Ur:case Nh:case Si:return{byteLength:2,components:1};case Dc:case Uc:return{byteLength:2,components:4};case ds:case Lc:case ui:return{byteLength:4,components:1};case Bh:case Oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Uf(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Jm(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],y=u[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let y=u[d];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var $m=`#ifdef USE_ALPHAHASH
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
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k1=`uniform bool receiveShadow;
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
#endif`,dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kg=`#if defined( TONE_MAPPING )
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
}`,dx=`#define LAMBERT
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
}`,et={alphahash_fragment:$m,alphahash_pars_fragment:Km,alphamap_fragment:jm,alphamap_pars_fragment:Qm,alphatest_fragment:e1,alphatest_pars_fragment:t1,aomap_fragment:n1,aomap_pars_fragment:i1,batching_pars_vertex:s1,batching_vertex:r1,begin_vertex:o1,beginnormal_vertex:a1,bsdfs:c1,iridescence_fragment:l1,bumpmap_pars_fragment:h1,clipping_planes_fragment:u1,clipping_planes_pars_fragment:d1,clipping_planes_pars_vertex:f1,clipping_planes_vertex:p1,color_fragment:m1,color_pars_fragment:g1,color_pars_vertex:x1,color_vertex:v1,common:y1,cube_uv_reflection_fragment:_1,defaultnormal_vertex:M1,displacementmap_pars_vertex:b1,displacementmap_vertex:E1,emissivemap_fragment:S1,emissivemap_pars_fragment:w1,colorspace_fragment:T1,colorspace_pars_fragment:A1,envmap_fragment:R1,envmap_common_pars_fragment:C1,envmap_pars_fragment:I1,envmap_pars_vertex:P1,envmap_physical_pars_fragment:V1,envmap_vertex:L1,fog_vertex:D1,fog_pars_vertex:U1,fog_fragment:F1,fog_pars_fragment:N1,gradientmap_pars_fragment:B1,lightmap_pars_fragment:O1,lights_lambert_fragment:z1,lights_lambert_pars_fragment:H1,lights_pars_begin:k1,lights_toon_fragment:G1,lights_toon_pars_fragment:W1,lights_phong_fragment:X1,lights_phong_pars_fragment:q1,lights_physical_fragment:Y1,lights_physical_pars_fragment:Z1,lights_fragment_begin:J1,lights_fragment_maps:$1,lights_fragment_end:K1,logdepthbuf_fragment:j1,logdepthbuf_pars_fragment:Q1,logdepthbuf_pars_vertex:eg,logdepthbuf_vertex:tg,map_fragment:ng,map_pars_fragment:ig,map_particle_fragment:sg,map_particle_pars_fragment:rg,metalnessmap_fragment:og,metalnessmap_pars_fragment:ag,morphinstance_vertex:cg,morphcolor_vertex:lg,morphnormal_vertex:hg,morphtarget_pars_vertex:ug,morphtarget_vertex:dg,normal_fragment_begin:fg,normal_fragment_maps:pg,normal_pars_fragment:mg,normal_pars_vertex:gg,normal_vertex:xg,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:yg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:bg,opaque_fragment:Eg,packing:Sg,premultiplied_alpha_fragment:wg,project_vertex:Tg,dithering_fragment:Ag,dithering_pars_fragment:Rg,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Ig,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Lg,shadowmap_vertex:Dg,shadowmask_pars_fragment:Ug,skinbase_vertex:Fg,skinning_pars_vertex:Ng,skinning_vertex:Bg,skinnormal_vertex:Og,specularmap_fragment:zg,specularmap_pars_fragment:Hg,tonemapping_fragment:kg,tonemapping_pars_fragment:Vg,transmission_fragment:Gg,transmission_pars_fragment:Wg,uv_pars_fragment:Xg,uv_pars_vertex:qg,uv_vertex:Yg,worldpos_vertex:Zg,background_vert:Jg,background_frag:$g,backgroundCube_vert:Kg,backgroundCube_frag:jg,cube_vert:Qg,cube_frag:ex,depth_vert:tx,depth_frag:nx,distanceRGBA_vert:ix,distanceRGBA_frag:sx,equirect_vert:rx,equirect_frag:ox,linedashed_vert:ax,linedashed_frag:cx,meshbasic_vert:lx,meshbasic_frag:hx,meshlambert_vert:ux,meshlambert_frag:dx,meshmatcap_vert:fx,meshmatcap_frag:px,meshnormal_vert:mx,meshnormal_frag:gx,meshphong_vert:xx,meshphong_frag:vx,meshphysical_vert:yx,meshphysical_frag:_x,meshtoon_vert:Mx,meshtoon_frag:bx,points_vert:Ex,points_frag:Sx,shadow_vert:wx,shadow_frag:Tx,sprite_vert:Ax,sprite_frag:Rx},Se={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},wi={basic:{uniforms:dn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:dn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ce(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:dn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:dn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:dn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ce(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:dn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:dn([Se.points,Se.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:dn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:dn([Se.common,Se.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:dn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:dn([Se.sprite,Se.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:dn([Se.common,Se.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:dn([Se.lights,Se.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};wi.physical={uniforms:dn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var gl={r:0,b:0,g:0},Ws=new An,Cx=new Xe;function Ix(n,e,t,i,s,r,o){let a=new Ce(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?t:e).get(x)),x}function y(E){let x=!1,_=g(E);_===null?p(a,c):_&&_.isColor&&(p(_,1),x=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,x){let _=g(x);_&&(_.isCubeTexture||_.mapping===qo)?(h===void 0&&(h=new Re(new nt(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Gs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ws.copy(x.backgroundRotation),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(Ws)),h.material.toneMapped=ut.getTransfer(_.colorSpace)!==mt,(u!==_||f!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Re(new gt(2,2),new Mt({name:"BackgroundMaterial",uniforms:Gs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ut.getTransfer(_.colorSpace)!==mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,x){E.getRGB(gl,Xh(n)),i.buffers.color.setClear(gl.r,gl.g,gl.b,x,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,x=1){a.set(E),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:y,addToRenderList:m,dispose:v}}function Px(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(S,M,w,C,P){let I=!1,L=u(C,w,M);r!==L&&(r=L,l(r.object)),I=d(S,C,w,P),I&&g(S,C,w,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,x(S,M,w,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,M,w){let C=w.wireframe===!0,P=i[S.id];P===void 0&&(P={},i[S.id]=P);let I=P[M.id];I===void 0&&(I={},P[M.id]=I);let L=I[C];return L===void 0&&(L=f(c()),I[C]=L),L}function f(S){let M=[],w=[],C=[];for(let P=0;P<t;P++)M[P]=0,w[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:w,attributeDivisors:C,object:S,attributes:{},index:null}}function d(S,M,w,C){let P=r.attributes,I=M.attributes,L=0,N=w.getAttributes();for(let D in N)if(N[D].location>=0){let k=P[D],G=I[D];if(G===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),k===void 0||k.attribute!==G||G&&k.data!==G.data)return!0;L++}return r.attributesNum!==L||r.index!==C}function g(S,M,w,C){let P={},I=M.attributes,L=0,N=w.getAttributes();for(let D in N)if(N[D].location>=0){let k=I[D];k===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(k=S.instanceColor));let G={};G.attribute=k,k&&k.data&&(G.data=k.data),P[D]=G,L++}r.attributes=P,r.attributesNum=L,r.index=C}function y(){let S=r.newAttributes;for(let M=0,w=S.length;M<w;M++)S[M]=0}function m(S){p(S,0)}function p(S,M){let w=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;w[S]=1,C[S]===0&&(n.enableVertexAttribArray(S),C[S]=1),P[S]!==M&&(n.vertexAttribDivisor(S,M),P[S]=M)}function v(){let S=r.newAttributes,M=r.enabledAttributes;for(let w=0,C=M.length;w<C;w++)M[w]!==S[w]&&(n.disableVertexAttribArray(w),M[w]=0)}function E(S,M,w,C,P,I,L){L===!0?n.vertexAttribIPointer(S,M,w,P,I):n.vertexAttribPointer(S,M,w,C,P,I)}function x(S,M,w,C){y();let P=C.attributes,I=w.getAttributes(),L=M.defaultAttributeValues;for(let N in I){let D=I[N];if(D.location>=0){let H=P[N];if(H===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(H=S.instanceColor)),H!==void 0){let k=H.normalized,G=H.itemSize,$=e.get(H);if($===void 0)continue;let j=$.buffer,W=$.type,K=$.bytesPerElement,V=W===n.INT||W===n.UNSIGNED_INT||H.gpuType===Lc;if(H.isInterleavedBufferAttribute){let X=H.data,ne=X.stride,le=H.offset;if(X.isInstancedInterleavedBuffer){for(let he=0;he<D.locationSize;he++)p(D.location+he,X.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let he=0;he<D.locationSize;he++)m(D.location+he);n.bindBuffer(n.ARRAY_BUFFER,j);for(let he=0;he<D.locationSize;he++)E(D.location+he,G/D.locationSize,W,k,ne*K,(le+G/D.locationSize*he)*K,V)}else{if(H.isInstancedBufferAttribute){for(let X=0;X<D.locationSize;X++)p(D.location+X,H.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let X=0;X<D.locationSize;X++)m(D.location+X);n.bindBuffer(n.ARRAY_BUFFER,j);for(let X=0;X<D.locationSize;X++)E(D.location+X,G/D.locationSize,W,k,G*K,G/D.locationSize*X*K,V)}}else if(L!==void 0){let k=L[N];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(D.location,k);break;case 3:n.vertexAttrib3fv(D.location,k);break;case 4:n.vertexAttrib4fv(D.location,k);break;default:n.vertexAttrib1fv(D.location,k)}}}}v()}function _(){R();for(let S in i){let M=i[S];for(let w in M){let C=M[w];for(let P in C)h(C[P].object),delete C[P];delete M[w]}delete i[S]}}function b(S){if(i[S.id]===void 0)return;let M=i[S.id];for(let w in M){let C=M[w];for(let P in C)h(C[P].object),delete C[P];delete M[w]}delete i[S.id]}function A(S){for(let M in i){let w=i[M];if(w[S.id]===void 0)continue;let C=w[S.id];for(let P in C)h(C[P].object),delete C[P];delete w[S.id]}}function R(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:_,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function Lx(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*f[y];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Dx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Yn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==hi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ui&&!R)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=g>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:x,vertexTextures:_,maxSamples:b}}function Ux(n){let e=this,t=null,i=0,s=!1,r=!1,o=new qn,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:i,E=v*4,x=p.clippingState||null;c.value=x,x=h(g,f,E,d);for(let _=0;_!==E;++_)x[_]=t[_];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=d+y*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,x=d;E!==y;++E,x+=4)o.copy(u[E]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Fx(n){let e=new WeakMap;function t(o,a){return a===Cc?o.mapping=Hs:a===Ic&&(o.mapping=ks),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Cc||a===Ic)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Qa(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var zr=4,uf=[.125,.215,.35,.446,.526,.582],Ys=20,$h=new Os,df=new Ce,Kh=null,jh=0,Qh=0,eu=!1,qs=(1+Math.sqrt(5))/2,Or=1/qs,ff=[new z(-qs,Or,0),new z(qs,Or,0),new z(-Or,0,qs),new z(Or,0,qs),new z(0,qs,-Or),new z(0,qs,Or),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Nx=new z,kr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Nx}=r;Kh=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kh,jh,Qh),this._renderer.xr.enabled=eu,e.scissorTest=!1,xl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hs||e.mapping===ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kh=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:vt,minFilter:vt,generateMipmaps:!1,type:Si,format:Yn,colorSpace:Ls,depthBuffer:!1},s=pf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bx(r)),this._blurMaterial=Ox(r,e,t)}return s}_compileMaterial(e){let t=new Re(this._lodPlanes[0],e);this._renderer.compile(t,$h)}_sceneToCubeUV(e,t,i,s,r){let c=new Vt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(df),u.toneMapping=Gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new yt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new Re(new nt,y),p=!1,v=e.background;v?v.isColor&&(y.color.copy(v),e.background=null,p=!0):(y.color.copy(df),p=!0);for(let E=0;E<6;E++){let x=E%3;x===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):x===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));let _=this._cubeSize;xl(s,x*_,E>2?_:0,_,_),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Hs||e.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;xl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,$h)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ff[(s-r-1)%ff.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Re(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ys-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Ys;m>Ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ys}`);let p=[],v=0;for(let A=0;A<Ys;++A){let R=A/y,T=Math.exp(-R*R/2);p.push(T),A===0?v+=T:A<m&&(v+=2*T)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-i;let x=this._sizeLods[s],_=3*x*(s>E-zr?s-E+zr:0),b=4*(this._cubeSize-x);xl(t,_,b,3*x,2*x),c.setRenderTarget(t),c.render(u,$h)}};function Bx(n){let e=[],t=[],i=[],s=n,r=n-zr+1+uf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-zr?c=uf[o-n+zr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,y=3,m=2,p=1,v=new Float32Array(y*g*d),E=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let b=0;b<d;b++){let A=b%3*2/3-1,R=b>2?0:-1,T=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];v.set(T,y*g*b),E.set(f,m*g*b);let S=[b,b,b,b,b,b];x.set(S,p*g*b)}let _=new je;_.setAttribute("position",new ht(v,y)),_.setAttribute("uv",new ht(E,m)),_.setAttribute("faceIndex",new ht(x,p)),e.push(_),s>zr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function pf(n,e,t){let i=new Tn(n,e,t);return i.texture.mapping=qo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Ox(n,e,t){let i=new Float32Array(Ys),s=new z(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:Ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hu(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function mf(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hu(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function gf(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function hu(){return`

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
	`}function zx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Cc||c===Ic,h=c===Hs||c===ks;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new kr(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new kr(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Hx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Sr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function kx(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,y=0;if(d!==null){let v=d.array;y=d.version;for(let E=0,x=v.length;E<x;E+=3){let _=v[E+0],b=v[E+1],A=v[E+2];f.push(_,b,b,A,A,_)}}else if(g!==void 0){let v=g.array;y=g.version;for(let E=0,x=v.length/3-1;E<x;E+=3){let _=E+0,b=E+1,A=E+2;f.push(_,b,b,A,A,_)}}else return;let m=new(Wh(f)?Ao:To)(f,1);m.version=y;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Vx(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function u(f,d,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,y,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*y[v];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Wx(n,e,t){let i=new WeakMap,s=new ot;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let T=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let x=a.attributes.position.count*E,_=1;x>e.maxTextureSize&&(_=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let b=new Float32Array(x*_*4*u),A=new So(b,x,_,u);A.type=ui,A.needsUpdate=!0;let R=E*4;for(let S=0;S<u;S++){let M=m[S],w=p[S],C=v[S],P=x*_*4*S;for(let I=0;I<M.count;I++){let L=I*R;d===!0&&(s.fromBufferAttribute(M,I),b[P+L+0]=s.x,b[P+L+1]=s.y,b[P+L+2]=s.z,b[P+L+3]=0),g===!0&&(s.fromBufferAttribute(w,I),b[P+L+4]=s.x,b[P+L+5]=s.y,b[P+L+6]=s.z,b[P+L+7]=0),y===!0&&(s.fromBufferAttribute(C,I),b[P+L+8]=s.x,b[P+L+9]=s.y,b[P+L+10]=s.z,b[P+L+11]=C.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new ae(x,_)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Xx(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ff=new vn,xf=new Io(1,1),Nf=new So,Bf=new $a,Of=new Co,vf=[],yf=[],_f=new Float32Array(16),Mf=new Float32Array(9),bf=new Float32Array(4);function Vr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function _l(n,e){let t=yf[e];t===void 0&&(t=new Int32Array(e),yf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function Zx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function Jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function $x(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;bf.set(i),n.uniformMatrix2fv(this.addr,!1,bf),Jt(t,i)}}function Kx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Mf.set(i),n.uniformMatrix3fv(this.addr,!1,Mf),Jt(t,i)}}function jx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;_f.set(i),n.uniformMatrix4fv(this.addr,!1,_f),Jt(t,i)}}function Qx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function e2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function t2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function n2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function i2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function s2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function r2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function o2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function a2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(xf.compareFunction=kh,r=xf):r=Ff,t.setTexture2D(e||r,s)}function c2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Bf,s)}function l2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Of,s)}function h2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Nf,s)}function u2(n){switch(n){case 5126:return qx;case 35664:return Yx;case 35665:return Zx;case 35666:return Jx;case 35674:return $x;case 35675:return Kx;case 35676:return jx;case 5124:case 35670:return Qx;case 35667:case 35671:return e2;case 35668:case 35672:return t2;case 35669:case 35673:return n2;case 5125:return i2;case 36294:return s2;case 36295:return r2;case 36296:return o2;case 35678:case 36198:case 36298:case 36306:case 35682:return a2;case 35679:case 36299:case 36307:return c2;case 35680:case 36300:case 36308:case 36293:return l2;case 36289:case 36303:case 36311:case 36292:return h2}}function d2(n,e){n.uniform1fv(this.addr,e)}function f2(n,e){let t=Vr(e,this.size,2);n.uniform2fv(this.addr,t)}function p2(n,e){let t=Vr(e,this.size,3);n.uniform3fv(this.addr,t)}function m2(n,e){let t=Vr(e,this.size,4);n.uniform4fv(this.addr,t)}function g2(n,e){let t=Vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function x2(n,e){let t=Vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function v2(n,e){let t=Vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function y2(n,e){n.uniform1iv(this.addr,e)}function _2(n,e){n.uniform2iv(this.addr,e)}function M2(n,e){n.uniform3iv(this.addr,e)}function b2(n,e){n.uniform4iv(this.addr,e)}function E2(n,e){n.uniform1uiv(this.addr,e)}function S2(n,e){n.uniform2uiv(this.addr,e)}function w2(n,e){n.uniform3uiv(this.addr,e)}function T2(n,e){n.uniform4uiv(this.addr,e)}function A2(n,e,t){let i=this.cache,s=e.length,r=_l(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ff,r[o])}function R2(n,e,t){let i=this.cache,s=e.length,r=_l(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bf,r[o])}function C2(n,e,t){let i=this.cache,s=e.length,r=_l(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Of,r[o])}function I2(n,e,t){let i=this.cache,s=e.length,r=_l(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Nf,r[o])}function P2(n){switch(n){case 5126:return d2;case 35664:return f2;case 35665:return p2;case 35666:return m2;case 35674:return g2;case 35675:return x2;case 35676:return v2;case 5124:case 35670:return y2;case 35667:case 35671:return _2;case 35668:case 35672:return M2;case 35669:case 35673:return b2;case 5125:return E2;case 36294:return S2;case 36295:return w2;case 36296:return T2;case 35678:case 36198:case 36298:case 36306:case 35682:return A2;case 35679:case 36299:case 36307:return R2;case 35680:case 36300:case 36308:case 36293:return C2;case 36289:case 36303:case 36311:case 36292:return I2}}var nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=u2(t.type)}},iu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P2(t.type)}},su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},tu=/(\w+)(\])?(\[|\.)?/g;function Ef(n,e){n.seq.push(e),n.map[e.id]=e}function L2(n,e,t){let i=n.name,s=i.length;for(tu.lastIndex=0;;){let r=tu.exec(i),o=tu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ef(t,l===void 0?new nu(a,n,e):new iu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new su(a),Ef(t,u)),t=u}}}var Hr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);L2(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Sf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var D2=37297,U2=0;function F2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var wf=new Qe;function N2(n){ut._getMatrix(wf,ut.workingColorSpace,n);let e=`mat3( ${wf.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Mo:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Tf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+F2(n.getShaderSource(e),a)}else return r}function B2(n,e){let t=N2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function O2(n,e){let t;switch(e){case Hd:t="Linear";break;case kd:t="Reinhard";break;case Vd:t="Cineon";break;case Gd:t="ACESFilmic";break;case Rc:t="AgX";break;case Xd:t="Neutral";break;case Wd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vl=new z;function z2(){ut.getLuminanceCoefficients(vl);let n=vl.x.toFixed(4),e=vl.y.toFixed(4),t=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function k2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function V2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Qo(n){return n!==""}function Af(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(n){return n.replace(G2,X2)}var W2=new Map;function X2(n,e){let t=et[e];if(t===void 0){let i=W2.get(e);if(i!==void 0)t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ru(t)}var q2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(n){return n.replace(q2,Y2)}function Y2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function If(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Z2(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Wo?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===bd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function J2(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Hs:case ks:e="ENVMAP_TYPE_CUBE";break;case qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $2(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ks:e="ENVMAP_MODE_REFRACTION";break}return e}function K2(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ac:e="ENVMAP_BLENDING_MULTIPLY";break;case Od:e="ENVMAP_BLENDING_MIX";break;case zd:e="ENVMAP_BLENDING_ADD";break}return e}function j2(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Q2(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Z2(t),l=J2(t),h=$2(t),u=K2(t),f=j2(t),d=H2(t),g=k2(r),y=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qo).join(`
`),p.length>0&&(p+=`
`)):(m=[If(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),p=[If(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?et.tonemapping_pars_fragment:"",t.toneMapping!==Gi?O2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,B2("linearToOutputTexel",t.outputColorSpace),z2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qo).join(`
`)),o=ru(o),o=Af(o,t),o=Rf(o,t),a=ru(a),a=Af(a,t),a=Rf(a,t),o=Cf(o),a=Cf(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=v+m+o,x=v+p+a,_=Sf(s,s.VERTEX_SHADER,E),b=Sf(s,s.FRAGMENT_SHADER,x);s.attachShader(y,_),s.attachShader(y,b),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(M){if(n.debug.checkShaderErrors){let w=s.getProgramInfoLog(y)||"",C=s.getShaderInfoLog(_)||"",P=s.getShaderInfoLog(b)||"",I=w.trim(),L=C.trim(),N=P.trim(),D=!0,H=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,_,b);else{let k=Tf(s,_,"vertex"),G=Tf(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+I+`
`+k+`
`+G)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||N==="")&&(H=!1);H&&(M.diagnostics={runnable:D,programLog:I,vertexShader:{log:L,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(_),s.deleteShader(b),R=new Hr(s,y),T=V2(s,y)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(y,D2)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U2++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=_,this.fragmentShader=b,this}var ev=0,ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new au(e),t.set(e,i)),i}},au=class{constructor(e){this.id=ev++,this.code=e,this.usedTimes=0}};function tv(n,e,t,i,s,r,o){let a=new wo,c=new ou,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,S,M,w,C){let P=w.fog,I=C.geometry,L=T.isMeshStandardMaterial?w.environment:null,N=(T.isMeshStandardMaterial?t:e).get(T.envMap||L),D=N&&N.mapping===qo?N.image.height:null,H=g[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let k=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,G=k!==void 0?k.length:0,$=0;I.morphAttributes.position!==void 0&&($=1),I.morphAttributes.normal!==void 0&&($=2),I.morphAttributes.color!==void 0&&($=3);let j,W,K,V;if(H){let ft=wi[H];j=ft.vertexShader,W=ft.fragmentShader}else j=T.vertexShader,W=T.fragmentShader,c.update(T),K=c.getVertexShaderID(T),V=c.getFragmentShaderID(T);let X=n.getRenderTarget(),ne=n.state.buffers.depth.getReversed(),le=C.isInstancedMesh===!0,he=C.isBatchedMesh===!0,me=!!T.map,De=!!T.matcap,O=!!N,ce=!!T.aoMap,se=!!T.lightMap,oe=!!T.bumpMap,re=!!T.normalMap,ye=!!T.displacementMap,de=!!T.emissiveMap,fe=!!T.metalnessMap,Ge=!!T.roughnessMap,ke=T.anisotropy>0,B=T.clearcoat>0,U=T.dispersion>0,Y=T.iridescence>0,te=T.sheen>0,pe=T.transmission>0,ie=ke&&!!T.anisotropyMap,Ue=B&&!!T.clearcoatMap,ge=B&&!!T.clearcoatNormalMap,Ne=B&&!!T.clearcoatRoughnessMap,Be=Y&&!!T.iridescenceMap,xe=Y&&!!T.iridescenceThicknessMap,Ae=te&&!!T.sheenColorMap,Je=te&&!!T.sheenRoughnessMap,He=!!T.specularMap,we=!!T.specularColorMap,tt=!!T.specularIntensityMap,q=pe&&!!T.transmissionMap,Me=pe&&!!T.thicknessMap,be=!!T.gradientMap,Le=!!T.alphaMap,ve=T.alphaTest>0,ue=!!T.alphaHash,Oe=!!T.extensions,Ke=Gi;T.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ke=n.toneMapping);let St={shaderID:H,shaderType:T.type,shaderName:T.name,vertexShader:j,fragmentShader:W,defines:T.defines,customVertexShaderID:K,customFragmentShaderID:V,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:he,batchingColor:he&&C._colorsTexture!==null,instancing:le,instancingColor:le&&C.instanceColor!==null,instancingMorph:le&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ls,alphaToCoverage:!!T.alphaToCoverage,map:me,matcap:De,envMap:O,envMapMode:O&&N.mapping,envMapCubeUVHeight:D,aoMap:ce,lightMap:se,bumpMap:oe,normalMap:re,displacementMap:f&&ye,emissiveMap:de,normalMapObjectSpace:re&&T.normalMapType===Zd,normalMapTangentSpace:re&&T.normalMapType===pl,metalnessMap:fe,roughnessMap:Ge,anisotropy:ke,anisotropyMap:ie,clearcoat:B,clearcoatMap:Ue,clearcoatNormalMap:ge,clearcoatRoughnessMap:Ne,dispersion:U,iridescence:Y,iridescenceMap:Be,iridescenceThicknessMap:xe,sheen:te,sheenColorMap:Ae,sheenRoughnessMap:Je,specularMap:He,specularColorMap:we,specularIntensityMap:tt,transmission:pe,transmissionMap:q,thicknessMap:Me,gradientMap:be,opaque:T.transparent===!1&&T.blending===Is&&T.alphaToCoverage===!1,alphaMap:Le,alphaTest:ve,alphaHash:ue,combine:T.combine,mapUv:me&&y(T.map.channel),aoMapUv:ce&&y(T.aoMap.channel),lightMapUv:se&&y(T.lightMap.channel),bumpMapUv:oe&&y(T.bumpMap.channel),normalMapUv:re&&y(T.normalMap.channel),displacementMapUv:ye&&y(T.displacementMap.channel),emissiveMapUv:de&&y(T.emissiveMap.channel),metalnessMapUv:fe&&y(T.metalnessMap.channel),roughnessMapUv:Ge&&y(T.roughnessMap.channel),anisotropyMapUv:ie&&y(T.anisotropyMap.channel),clearcoatMapUv:Ue&&y(T.clearcoatMap.channel),clearcoatNormalMapUv:ge&&y(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&y(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&y(T.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&y(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&y(T.sheenColorMap.channel),sheenRoughnessMapUv:Je&&y(T.sheenRoughnessMap.channel),specularMapUv:He&&y(T.specularMap.channel),specularColorMapUv:we&&y(T.specularColorMap.channel),specularIntensityMapUv:tt&&y(T.specularIntensityMap.channel),transmissionMapUv:q&&y(T.transmissionMap.channel),thicknessMapUv:Me&&y(T.thicknessMap.channel),alphaMapUv:Le&&y(T.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(re||ke),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(me||Le),fog:!!P,useFog:T.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:C.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:$,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&M.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ke,decodeVideoTexture:me&&T.map.isVideoTexture===!0&&ut.getTransfer(T.map.colorSpace)===mt,decodeVideoTextureEmissive:de&&T.emissiveMap.isVideoTexture===!0&&ut.getTransfer(T.emissiveMap.colorSpace)===mt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===un,flipSided:T.side===sn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Oe&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&T.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function p(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let M in T.defines)S.push(M),S.push(T.defines[M]);return T.isRawShaderMaterial===!1&&(v(S,T),E(S,T),S.push(n.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function v(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function E(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){let S=g[T.type],M;if(S){let w=wi[S];M=ml.clone(w.uniforms)}else M=T.uniforms;return M}function _(T,S){let M;for(let w=0,C=h.length;w<C;w++){let P=h[w];if(P.cacheKey===S){M=P,++M.usedTimes;break}}return M===void 0&&(M=new Q2(n,S,T,r),h.push(M)),M}function b(T){if(--T.usedTimes===0){let S=h.indexOf(T);h[S]=h[h.length-1],h.pop(),T.destroy()}}function A(T){c.remove(T)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:_,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:R}}function nv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function iv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Pf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,g,y,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),e++,p}function a(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||iv),i.length>1&&i.sort(f||Pf),s.length>1&&s.sort(f||Pf)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function sv(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Lf,n.set(i,[o])):s>=r.length?(o=new Lf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function rv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ce};break;case"SpotLight":t={position:new z,direction:new z,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function ov(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var av=0;function cv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function lv(n){let e=new rv,t=ov(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let s=new z,r=new Xe,o=new Xe;function a(l){let h=0,u=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,v=0,E=0,x=0,_=0,b=0,A=0;l.sort(cv);for(let T=0,S=l.length;T<S;T++){let M=l[T],w=M.color,C=M.intensity,P=M.distance,I=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=w.r*C,u+=w.g*C,f+=w.b*C;else if(M.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(M.sh.coefficients[L],C);A++}else if(M.isDirectionalLight){let L=e.get(M);if(L.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let N=M.shadow,D=t.get(M);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,i.directionalShadow[d]=D,i.directionalShadowMap[d]=I,i.directionalShadowMatrix[d]=M.shadow.matrix,v++}i.directional[d]=L,d++}else if(M.isSpotLight){let L=e.get(M);L.position.setFromMatrixPosition(M.matrixWorld),L.color.copy(w).multiplyScalar(C),L.distance=P,L.coneCos=Math.cos(M.angle),L.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),L.decay=M.decay,i.spot[y]=L;let N=M.shadow;if(M.map&&(i.spotLightMap[_]=M.map,_++,N.updateMatrices(M),M.castShadow&&b++),i.spotLightMatrix[y]=N.matrix,M.castShadow){let D=t.get(M);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,i.spotShadow[y]=D,i.spotShadowMap[y]=I,x++}y++}else if(M.isRectAreaLight){let L=e.get(M);L.color.copy(w).multiplyScalar(C),L.halfWidth.set(M.width*.5,0,0),L.halfHeight.set(0,M.height*.5,0),i.rectArea[m]=L,m++}else if(M.isPointLight){let L=e.get(M);if(L.color.copy(M.color).multiplyScalar(M.intensity),L.distance=M.distance,L.decay=M.decay,M.castShadow){let N=M.shadow,D=t.get(M);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,D.shadowCameraNear=N.camera.near,D.shadowCameraFar=N.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=M.shadow.matrix,E++}i.point[g]=L,g++}else if(M.isHemisphereLight){let L=e.get(M);L.skyColor.copy(M.color).multiplyScalar(C),L.groundColor.copy(M.groundColor).multiplyScalar(C),i.hemi[p]=L,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==E||R.numSpotShadows!==x||R.numSpotMaps!==_||R.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=x+_-b,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=A,R.directionalLength=d,R.pointLength=g,R.spotLength=y,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=E,R.numSpotShadows=x,R.numSpotMaps=_,R.numLightProbes=A,i.version=av++)}function c(l,h){let u=0,f=0,d=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let E=l[p];if(E.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(E.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(E.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){let x=i.hemi[y];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:i}}function Df(n){let e=new lv(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function hv(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Df(n),e.set(s,[a])):r>=o.length?(a=new Df(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`;function fv(n,e,t){let i=new Rr,s=new ae,r=new ae,o=new ot,a=new Lr({depthPacking:fl}),c=new rc,l={},h=t.maxTextureSize,u={[Ni]:sn,[sn]:Ni,[un]:un},f=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:uv,fragmentShader:dv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new je;g.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Re(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wo;let p=this.type;this.render=function(b,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let T=n.getRenderTarget(),S=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),w=n.state;w.setBlending(Vi),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let C=p!==Ei&&this.type===Ei,P=p===Ei&&this.type!==Ei;for(let I=0,L=b.length;I<L;I++){let N=b[I],D=N.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let H=D.getFrameExtents();if(s.multiply(H),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,D.mapSize.y=r.y)),D.map===null||C===!0||P===!0){let G=this.type!==Ei?{minFilter:wn,magFilter:wn}:{};D.map!==null&&D.map.dispose(),D.map=new Tn(s.x,s.y,G),D.map.texture.name=N.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let k=D.getViewportCount();for(let G=0;G<k;G++){let $=D.getViewport(G);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),w.viewport(o),D.updateMatrices(N,G),i=D.getFrustum(),x(A,R,D.camera,N,this.type)}D.isPointLightShadow!==!0&&this.type===Ei&&v(D,R),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(T,S,M)};function v(b,A){let R=e.update(y);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Tn(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(A,null,R,f,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(A,null,R,d,y,null)}function E(b,A,R,T){let S=null,M=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(M!==void 0)S=M;else if(S=R.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let w=S.uuid,C=A.uuid,P=l[w];P===void 0&&(P={},l[w]=P);let I=P[C];I===void 0&&(I=S.clone(),P[C]=I,A.addEventListener("dispose",_)),S=I}if(S.visible=A.visible,S.wireframe=A.wireframe,T===Ei?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let w=n.properties.get(S);w.light=R}return S}function x(b,A,R,T,S){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Ei)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);let C=e.update(b),P=b.material;if(Array.isArray(P)){let I=C.groups;for(let L=0,N=I.length;L<N;L++){let D=I[L],H=P[D.materialIndex];if(H&&H.visible){let k=E(b,H,T,S);b.onBeforeShadow(n,b,A,R,C,k,D),n.renderBufferDirect(R,null,C,k,b,D),b.onAfterShadow(n,b,A,R,C,k,D)}}}else if(P.visible){let I=E(b,P,T,S);b.onBeforeShadow(n,b,A,R,C,I,null),n.renderBufferDirect(R,null,C,I,b,null),b.onAfterShadow(n,b,A,R,C,I,null)}}let w=b.children;for(let C=0,P=w.length;C<P;C++)x(w[C],A,R,T,S)}function _(b){b.target.removeEventListener("dispose",_);for(let R in l){let T=l[R],S=b.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var pv={[_c]:Mc,[bc]:wc,[Ec]:Tc,[Ps]:Sc,[Mc]:_c,[wc]:bc,[Tc]:Ec,[Sc]:Ps};function mv(n,e){function t(){let q=!1,Me=new ot,be=null,Le=new ot(0,0,0,0);return{setMask:function(ve){be!==ve&&!q&&(n.colorMask(ve,ve,ve,ve),be=ve)},setLocked:function(ve){q=ve},setClear:function(ve,ue,Oe,Ke,St){St===!0&&(ve*=Ke,ue*=Ke,Oe*=Ke),Me.set(ve,ue,Oe,Ke),Le.equals(Me)===!1&&(n.clearColor(ve,ue,Oe,Ke),Le.copy(Me))},reset:function(){q=!1,be=null,Le.set(-1,0,0,0)}}}function i(){let q=!1,Me=!1,be=null,Le=null,ve=null;return{setReversed:function(ue){if(Me!==ue){let Oe=e.get("EXT_clip_control");ue?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),Me=ue;let Ke=ve;ve=null,this.setClear(Ke)}},getReversed:function(){return Me},setTest:function(ue){ue?X(n.DEPTH_TEST):ne(n.DEPTH_TEST)},setMask:function(ue){be!==ue&&!q&&(n.depthMask(ue),be=ue)},setFunc:function(ue){if(Me&&(ue=pv[ue]),Le!==ue){switch(ue){case _c:n.depthFunc(n.NEVER);break;case Mc:n.depthFunc(n.ALWAYS);break;case bc:n.depthFunc(n.LESS);break;case Ps:n.depthFunc(n.LEQUAL);break;case Ec:n.depthFunc(n.EQUAL);break;case Sc:n.depthFunc(n.GEQUAL);break;case wc:n.depthFunc(n.GREATER);break;case Tc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Le=ue}},setLocked:function(ue){q=ue},setClear:function(ue){ve!==ue&&(Me&&(ue=1-ue),n.clearDepth(ue),ve=ue)},reset:function(){q=!1,be=null,Le=null,ve=null,Me=!1}}}function s(){let q=!1,Me=null,be=null,Le=null,ve=null,ue=null,Oe=null,Ke=null,St=null;return{setTest:function(ft){q||(ft?X(n.STENCIL_TEST):ne(n.STENCIL_TEST))},setMask:function(ft){Me!==ft&&!q&&(n.stencilMask(ft),Me=ft)},setFunc:function(ft,Ri,vi){(be!==ft||Le!==Ri||ve!==vi)&&(n.stencilFunc(ft,Ri,vi),be=ft,Le=Ri,ve=vi)},setOp:function(ft,Ri,vi){(ue!==ft||Oe!==Ri||Ke!==vi)&&(n.stencilOp(ft,Ri,vi),ue=ft,Oe=Ri,Ke=vi)},setLocked:function(ft){q=ft},setClear:function(ft){St!==ft&&(n.clearStencil(ft),St=ft)},reset:function(){q=!1,Me=null,be=null,Le=null,ve=null,ue=null,Oe=null,Ke=null,St=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,v=null,E=null,x=null,_=null,b=null,A=new Ce(0,0,0),R=0,T=!1,S=null,M=null,w=null,C=null,P=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,N=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(D)[1]),L=N>=1):D.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),L=N>=2);let H=null,k={},G=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),j=new ot().fromArray(G),W=new ot().fromArray($);function K(q,Me,be,Le){let ve=new Uint8Array(4),ue=n.createTexture();n.bindTexture(q,ue),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<be;Oe++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,Le,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(Me+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ue}let V={};V[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),V[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),V[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(n.DEPTH_TEST),o.setFunc(Ps),oe(!1),re(Ph),X(n.CULL_FACE),ce(Vi);function X(q){h[q]!==!0&&(n.enable(q),h[q]=!0)}function ne(q){h[q]!==!1&&(n.disable(q),h[q]=!1)}function le(q,Me){return u[q]!==Me?(n.bindFramebuffer(q,Me),u[q]=Me,q===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Me),q===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function he(q,Me){let be=d,Le=!1;if(q){be=f.get(Me),be===void 0&&(be=[],f.set(Me,be));let ve=q.textures;if(be.length!==ve.length||be[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Oe=ve.length;ue<Oe;ue++)be[ue]=n.COLOR_ATTACHMENT0+ue;be.length=ve.length,Le=!0}}else be[0]!==n.BACK&&(be[0]=n.BACK,Le=!0);Le&&n.drawBuffers(be)}function me(q){return g!==q?(n.useProgram(q),g=q,!0):!1}let De={[ls]:n.FUNC_ADD,[Ed]:n.FUNC_SUBTRACT,[Sd]:n.FUNC_REVERSE_SUBTRACT};De[wd]=n.MIN,De[Td]=n.MAX;let O={[Ad]:n.ZERO,[Rd]:n.ONE,[vc]:n.SRC_COLOR,[Wa]:n.SRC_ALPHA,[Dd]:n.SRC_ALPHA_SATURATE,[yc]:n.DST_COLOR,[Id]:n.DST_ALPHA,[Cd]:n.ONE_MINUS_SRC_COLOR,[Xa]:n.ONE_MINUS_SRC_ALPHA,[Ld]:n.ONE_MINUS_DST_COLOR,[Pd]:n.ONE_MINUS_DST_ALPHA,[Ud]:n.CONSTANT_COLOR,[Fd]:n.ONE_MINUS_CONSTANT_COLOR,[Nd]:n.CONSTANT_ALPHA,[Bd]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(q,Me,be,Le,ve,ue,Oe,Ke,St,ft){if(q===Vi){y===!0&&(ne(n.BLEND),y=!1);return}if(y===!1&&(X(n.BLEND),y=!0),q!==xc){if(q!==m||ft!==T){if((p!==ls||x!==ls)&&(n.blendEquation(n.FUNC_ADD),p=ls,x=ls),ft)switch(q){case Is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xo:n.blendFunc(n.ONE,n.ONE);break;case Lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Lh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}v=null,E=null,_=null,b=null,A.set(0,0,0),R=0,m=q,T=ft}return}ve=ve||Me,ue=ue||be,Oe=Oe||Le,(Me!==p||ve!==x)&&(n.blendEquationSeparate(De[Me],De[ve]),p=Me,x=ve),(be!==v||Le!==E||ue!==_||Oe!==b)&&(n.blendFuncSeparate(O[be],O[Le],O[ue],O[Oe]),v=be,E=Le,_=ue,b=Oe),(Ke.equals(A)===!1||St!==R)&&(n.blendColor(Ke.r,Ke.g,Ke.b,St),A.copy(Ke),R=St),m=q,T=!1}function se(q,Me){q.side===un?ne(n.CULL_FACE):X(n.CULL_FACE);let be=q.side===sn;Me&&(be=!be),oe(be),q.blending===Is&&q.transparent===!1?ce(Vi):ce(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Le=q.stencilWrite;a.setTest(Le),Le&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),de(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function oe(q){S!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),S=q)}function re(q){q!==_d?(X(n.CULL_FACE),q!==M&&(q===Ph?n.cullFace(n.BACK):q===Md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ne(n.CULL_FACE),M=q}function ye(q){q!==w&&(L&&n.lineWidth(q),w=q)}function de(q,Me,be){q?(X(n.POLYGON_OFFSET_FILL),(C!==Me||P!==be)&&(n.polygonOffset(Me,be),C=Me,P=be)):ne(n.POLYGON_OFFSET_FILL)}function fe(q){q?X(n.SCISSOR_TEST):ne(n.SCISSOR_TEST)}function Ge(q){q===void 0&&(q=n.TEXTURE0+I-1),H!==q&&(n.activeTexture(q),H=q)}function ke(q,Me,be){be===void 0&&(H===null?be=n.TEXTURE0+I-1:be=H);let Le=k[be];Le===void 0&&(Le={type:void 0,texture:void 0},k[be]=Le),(Le.type!==q||Le.texture!==Me)&&(H!==be&&(n.activeTexture(be),H=be),n.bindTexture(q,Me||V[q]),Le.type=q,Le.texture=Me)}function B(){let q=k[H];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function U(){try{n.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function te(){try{n.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pe(){try{n.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ie(){try{n.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ge(){try{n.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ne(){try{n.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Be(){try{n.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function xe(){try{n.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ae(q){j.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),j.copy(q))}function Je(q){W.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),W.copy(q))}function He(q,Me){let be=l.get(Me);be===void 0&&(be=new WeakMap,l.set(Me,be));let Le=be.get(q);Le===void 0&&(Le=n.getUniformBlockIndex(Me,q.name),be.set(q,Le))}function we(q,Me){let Le=l.get(Me).get(q);c.get(Me)!==Le&&(n.uniformBlockBinding(Me,Le,q.__bindingPointIndex),c.set(Me,Le))}function tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},H=null,k={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,v=null,E=null,x=null,_=null,b=null,A=new Ce(0,0,0),R=0,T=!1,S=null,M=null,w=null,C=null,P=null,j.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:ne,bindFramebuffer:le,drawBuffers:he,useProgram:me,setBlending:ce,setMaterial:se,setFlipSided:oe,setCullFace:re,setLineWidth:ye,setPolygonOffset:de,setScissorTest:fe,activeTexture:Ge,bindTexture:ke,unbindTexture:B,compressedTexImage2D:U,compressedTexImage3D:Y,texImage2D:Be,texImage3D:xe,updateUBOMapping:He,uniformBlockBinding:we,texStorage2D:ge,texStorage3D:Ne,texSubImage2D:te,texSubImage3D:pe,compressedTexSubImage2D:ie,compressedTexSubImage3D:Ue,scissor:Ae,viewport:Je,reset:tt}}function gv(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,U){return d?new OffscreenCanvas(B,U):Eo("canvas")}function y(B,U,Y){let te=1,pe=ke(B);if((pe.width>Y||pe.height>Y)&&(te=Y/Math.max(pe.width,pe.height)),te<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ie=Math.floor(te*pe.width),Ue=Math.floor(te*pe.height);u===void 0&&(u=g(ie,Ue));let ge=U?g(ie,Ue):u;return ge.width=ie,ge.height=Ue,ge.getContext("2d").drawImage(B,0,0,ie,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ie+"x"+Ue+")."),ge}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),B;return B}function m(B){return B.generateMipmaps}function p(B){n.generateMipmap(B)}function v(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(B,U,Y,te,pe=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ie=U;if(U===n.RED&&(Y===n.FLOAT&&(ie=n.R32F),Y===n.HALF_FLOAT&&(ie=n.R16F),Y===n.UNSIGNED_BYTE&&(ie=n.R8)),U===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.R8UI),Y===n.UNSIGNED_SHORT&&(ie=n.R16UI),Y===n.UNSIGNED_INT&&(ie=n.R32UI),Y===n.BYTE&&(ie=n.R8I),Y===n.SHORT&&(ie=n.R16I),Y===n.INT&&(ie=n.R32I)),U===n.RG&&(Y===n.FLOAT&&(ie=n.RG32F),Y===n.HALF_FLOAT&&(ie=n.RG16F),Y===n.UNSIGNED_BYTE&&(ie=n.RG8)),U===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RG16UI),Y===n.UNSIGNED_INT&&(ie=n.RG32UI),Y===n.BYTE&&(ie=n.RG8I),Y===n.SHORT&&(ie=n.RG16I),Y===n.INT&&(ie=n.RG32I)),U===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),Y===n.UNSIGNED_INT&&(ie=n.RGB32UI),Y===n.BYTE&&(ie=n.RGB8I),Y===n.SHORT&&(ie=n.RGB16I),Y===n.INT&&(ie=n.RGB32I)),U===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ie=n.RGBA32UI),Y===n.BYTE&&(ie=n.RGBA8I),Y===n.SHORT&&(ie=n.RGBA16I),Y===n.INT&&(ie=n.RGBA32I)),U===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),U===n.RGBA){let Ue=pe?Mo:ut.getTransfer(te);Y===n.FLOAT&&(ie=n.RGBA32F),Y===n.HALF_FLOAT&&(ie=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ie=Ue===mt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(B,U){let Y;return B?U===null||U===ds||U===Fr?Y=n.DEPTH24_STENCIL8:U===ui?Y=n.DEPTH32F_STENCIL8:U===Ur&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===ds||U===Fr?Y=n.DEPTH_COMPONENT24:U===ui?Y=n.DEPTH_COMPONENT32F:U===Ur&&(Y=n.DEPTH_COMPONENT16),Y}function _(B,U){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==wn&&B.minFilter!==vt?Math.log2(Math.max(U.width,U.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?U.mipmaps.length:1}function b(B){let U=B.target;U.removeEventListener("dispose",b),R(U),U.isVideoTexture&&h.delete(U)}function A(B){let U=B.target;U.removeEventListener("dispose",A),S(U)}function R(B){let U=i.get(B);if(U.__webglInit===void 0)return;let Y=B.source,te=f.get(Y);if(te){let pe=te[U.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&T(B),Object.keys(te).length===0&&f.delete(Y)}i.remove(B)}function T(B){let U=i.get(B);n.deleteTexture(U.__webglTexture);let Y=B.source,te=f.get(Y);delete te[U.__cacheKey],o.memory.textures--}function S(B){let U=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(U.__webglFramebuffer[te]))for(let pe=0;pe<U.__webglFramebuffer[te].length;pe++)n.deleteFramebuffer(U.__webglFramebuffer[te][pe]);else n.deleteFramebuffer(U.__webglFramebuffer[te]);U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer[te])}else{if(Array.isArray(U.__webglFramebuffer))for(let te=0;te<U.__webglFramebuffer.length;te++)n.deleteFramebuffer(U.__webglFramebuffer[te]);else n.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&n.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let te=0;te<U.__webglColorRenderbuffer.length;te++)U.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(U.__webglColorRenderbuffer[te]);U.__webglDepthRenderbuffer&&n.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let Y=B.textures;for(let te=0,pe=Y.length;te<pe;te++){let ie=i.get(Y[te]);ie.__webglTexture&&(n.deleteTexture(ie.__webglTexture),o.memory.textures--),i.remove(Y[te])}i.remove(B)}let M=0;function w(){M=0}function C(){let B=M;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),M+=1,B}function P(B){let U=[];return U.push(B.wrapS),U.push(B.wrapT),U.push(B.wrapR||0),U.push(B.magFilter),U.push(B.minFilter),U.push(B.anisotropy),U.push(B.internalFormat),U.push(B.format),U.push(B.type),U.push(B.generateMipmaps),U.push(B.premultiplyAlpha),U.push(B.flipY),U.push(B.unpackAlignment),U.push(B.colorSpace),U.join()}function I(B,U){let Y=i.get(B);if(B.isVideoTexture&&fe(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Y.__version!==B.version){let te=B.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(Y,B,U);return}}else B.isExternalTexture&&(Y.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+U)}function L(B,U){let Y=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){V(Y,B,U);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+U)}function N(B,U){let Y=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){V(Y,B,U);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+U)}function D(B,U){let Y=i.get(B);if(B.version>0&&Y.__version!==B.version){X(Y,B,U);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+U)}let H={[Pt]:n.REPEAT,[cs]:n.CLAMP_TO_EDGE,[qa]:n.MIRRORED_REPEAT},k={[wn]:n.NEAREST,[qd]:n.NEAREST_MIPMAP_NEAREST,[Yo]:n.NEAREST_MIPMAP_LINEAR,[vt]:n.LINEAR,[Pc]:n.LINEAR_MIPMAP_NEAREST,[Dt]:n.LINEAR_MIPMAP_LINEAR},G={[Jd]:n.NEVER,[tf]:n.ALWAYS,[$d]:n.LESS,[kh]:n.LEQUAL,[Kd]:n.EQUAL,[ef]:n.GEQUAL,[jd]:n.GREATER,[Qd]:n.NOTEQUAL};function $(B,U){if(U.type===ui&&e.has("OES_texture_float_linear")===!1&&(U.magFilter===vt||U.magFilter===Pc||U.magFilter===Yo||U.magFilter===Dt||U.minFilter===vt||U.minFilter===Pc||U.minFilter===Yo||U.minFilter===Dt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,H[U.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,H[U.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,H[U.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,k[U.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,k[U.minFilter]),U.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,G[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===wn||U.minFilter!==Yo&&U.minFilter!==Dt||U.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||i.get(U).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(B,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),i.get(U).__currentAnisotropy=U.anisotropy}}}function j(B,U){let Y=!1;B.__webglInit===void 0&&(B.__webglInit=!0,U.addEventListener("dispose",b));let te=U.source,pe=f.get(te);pe===void 0&&(pe={},f.set(te,pe));let ie=P(U);if(ie!==B.__cacheKey){pe[ie]===void 0&&(pe[ie]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),pe[ie].usedTimes++;let Ue=pe[B.__cacheKey];Ue!==void 0&&(pe[B.__cacheKey].usedTimes--,Ue.usedTimes===0&&T(U)),B.__cacheKey=ie,B.__webglTexture=pe[ie].texture}return Y}function W(B,U,Y){return Math.floor(Math.floor(B/Y)/U)}function K(B,U,Y,te){let ie=B.updateRanges;if(ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,U.width,U.height,Y,te,U.data);else{ie.sort((xe,Ae)=>xe.start-Ae.start);let Ue=0;for(let xe=1;xe<ie.length;xe++){let Ae=ie[Ue],Je=ie[xe],He=Ae.start+Ae.count,we=W(Je.start,U.width,4),tt=W(Ae.start,U.width,4);Je.start<=He+1&&we===tt&&W(Je.start+Je.count-1,U.width,4)===we?Ae.count=Math.max(Ae.count,Je.start+Je.count-Ae.start):(++Ue,ie[Ue]=Je)}ie.length=Ue+1;let ge=n.getParameter(n.UNPACK_ROW_LENGTH),Ne=n.getParameter(n.UNPACK_SKIP_PIXELS),Be=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,U.width);for(let xe=0,Ae=ie.length;xe<Ae;xe++){let Je=ie[xe],He=Math.floor(Je.start/4),we=Math.ceil(Je.count/4),tt=He%U.width,q=Math.floor(He/U.width),Me=we,be=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),n.pixelStorei(n.UNPACK_SKIP_ROWS,q),t.texSubImage2D(n.TEXTURE_2D,0,tt,q,Me,be,Y,te,U.data)}B.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ge),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,Be)}}function V(B,U,Y){let te=n.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),U.isData3DTexture&&(te=n.TEXTURE_3D);let pe=j(B,U),ie=U.source;t.bindTexture(te,B.__webglTexture,n.TEXTURE0+Y);let Ue=i.get(ie);if(ie.version!==Ue.__version||pe===!0){t.activeTexture(n.TEXTURE0+Y);let ge=ut.getPrimaries(ut.workingColorSpace),Ne=U.colorSpace===Wi?null:ut.getPrimaries(U.colorSpace),Be=U.colorSpace===Wi||ge===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let xe=y(U.image,!1,s.maxTextureSize);xe=Ge(U,xe);let Ae=r.convert(U.format,U.colorSpace),Je=r.convert(U.type),He=E(U.internalFormat,Ae,Je,U.colorSpace,U.isVideoTexture);$(te,U);let we,tt=U.mipmaps,q=U.isVideoTexture!==!0,Me=Ue.__version===void 0||pe===!0,be=ie.dataReady,Le=_(U,xe);if(U.isDepthTexture)He=x(U.format===Nr,U.type),Me&&(q?t.texStorage2D(n.TEXTURE_2D,1,He,xe.width,xe.height):t.texImage2D(n.TEXTURE_2D,0,He,xe.width,xe.height,0,Ae,Je,null));else if(U.isDataTexture)if(tt.length>0){q&&Me&&t.texStorage2D(n.TEXTURE_2D,Le,He,tt[0].width,tt[0].height);for(let ve=0,ue=tt.length;ve<ue;ve++)we=tt[ve],q?be&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,we.width,we.height,Ae,Je,we.data):t.texImage2D(n.TEXTURE_2D,ve,He,we.width,we.height,0,Ae,Je,we.data);U.generateMipmaps=!1}else q?(Me&&t.texStorage2D(n.TEXTURE_2D,Le,He,xe.width,xe.height),be&&K(U,xe,Ae,Je)):t.texImage2D(n.TEXTURE_2D,0,He,xe.width,xe.height,0,Ae,Je,xe.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){q&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,He,tt[0].width,tt[0].height,xe.depth);for(let ve=0,ue=tt.length;ve<ue;ve++)if(we=tt[ve],U.format!==Yn)if(Ae!==null)if(q){if(be)if(U.layerUpdates.size>0){let Oe=Jh(we.width,we.height,U.format,U.type);for(let Ke of U.layerUpdates){let St=we.data.subarray(Ke*Oe/we.data.BYTES_PER_ELEMENT,(Ke+1)*Oe/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,Ke,we.width,we.height,1,Ae,St)}U.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,we.width,we.height,xe.depth,Ae,we.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,He,we.width,we.height,xe.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,we.width,we.height,xe.depth,Ae,Je,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,He,we.width,we.height,xe.depth,0,Ae,Je,we.data)}else{q&&Me&&t.texStorage2D(n.TEXTURE_2D,Le,He,tt[0].width,tt[0].height);for(let ve=0,ue=tt.length;ve<ue;ve++)we=tt[ve],U.format!==Yn?Ae!==null?q?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,we.width,we.height,Ae,we.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,He,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?be&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,we.width,we.height,Ae,Je,we.data):t.texImage2D(n.TEXTURE_2D,ve,He,we.width,we.height,0,Ae,Je,we.data)}else if(U.isDataArrayTexture)if(q){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,He,xe.width,xe.height,xe.depth),be)if(U.layerUpdates.size>0){let ve=Jh(xe.width,xe.height,U.format,U.type);for(let ue of U.layerUpdates){let Oe=xe.data.subarray(ue*ve/xe.data.BYTES_PER_ELEMENT,(ue+1)*ve/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,xe.width,xe.height,1,Ae,Je,Oe)}U.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ae,Je,xe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,He,xe.width,xe.height,xe.depth,0,Ae,Je,xe.data);else if(U.isData3DTexture)q?(Me&&t.texStorage3D(n.TEXTURE_3D,Le,He,xe.width,xe.height,xe.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ae,Je,xe.data)):t.texImage3D(n.TEXTURE_3D,0,He,xe.width,xe.height,xe.depth,0,Ae,Je,xe.data);else if(U.isFramebufferTexture){if(Me)if(q)t.texStorage2D(n.TEXTURE_2D,Le,He,xe.width,xe.height);else{let ve=xe.width,ue=xe.height;for(let Oe=0;Oe<Le;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,He,ve,ue,0,Ae,Je,null),ve>>=1,ue>>=1}}else if(tt.length>0){if(q&&Me){let ve=ke(tt[0]);t.texStorage2D(n.TEXTURE_2D,Le,He,ve.width,ve.height)}for(let ve=0,ue=tt.length;ve<ue;ve++)we=tt[ve],q?be&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Ae,Je,we):t.texImage2D(n.TEXTURE_2D,ve,He,Ae,Je,we);U.generateMipmaps=!1}else if(q){if(Me){let ve=ke(xe);t.texStorage2D(n.TEXTURE_2D,Le,He,ve.width,ve.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,Je,xe)}else t.texImage2D(n.TEXTURE_2D,0,He,Ae,Je,xe);m(U)&&p(te),Ue.__version=ie.version,U.onUpdate&&U.onUpdate(U)}B.__version=U.version}function X(B,U,Y){if(U.image.length!==6)return;let te=j(B,U),pe=U.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+Y);let ie=i.get(pe);if(pe.version!==ie.__version||te===!0){t.activeTexture(n.TEXTURE0+Y);let Ue=ut.getPrimaries(ut.workingColorSpace),ge=U.colorSpace===Wi?null:ut.getPrimaries(U.colorSpace),Ne=U.colorSpace===Wi||Ue===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Be=U.isCompressedTexture||U.image[0].isCompressedTexture,xe=U.image[0]&&U.image[0].isDataTexture,Ae=[];for(let ue=0;ue<6;ue++)!Be&&!xe?Ae[ue]=y(U.image[ue],!0,s.maxCubemapSize):Ae[ue]=xe?U.image[ue].image:U.image[ue],Ae[ue]=Ge(U,Ae[ue]);let Je=Ae[0],He=r.convert(U.format,U.colorSpace),we=r.convert(U.type),tt=E(U.internalFormat,He,we,U.colorSpace),q=U.isVideoTexture!==!0,Me=ie.__version===void 0||te===!0,be=pe.dataReady,Le=_(U,Je);$(n.TEXTURE_CUBE_MAP,U);let ve;if(Be){q&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,tt,Je.width,Je.height);for(let ue=0;ue<6;ue++){ve=Ae[ue].mipmaps;for(let Oe=0;Oe<ve.length;Oe++){let Ke=ve[Oe];U.format!==Yn?He!==null?q?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,0,0,Ke.width,Ke.height,He,Ke.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,tt,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,0,0,Ke.width,Ke.height,He,we,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,tt,Ke.width,Ke.height,0,He,we,Ke.data)}}}else{if(ve=U.mipmaps,q&&Me){ve.length>0&&Le++;let ue=ke(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,tt,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(xe){q?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ae[ue].width,Ae[ue].height,He,we,Ae[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,tt,Ae[ue].width,Ae[ue].height,0,He,we,Ae[ue].data);for(let Oe=0;Oe<ve.length;Oe++){let St=ve[Oe].image[ue].image;q?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,0,0,St.width,St.height,He,we,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,tt,St.width,St.height,0,He,we,St.data)}}else{q?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,He,we,Ae[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,tt,He,we,Ae[ue]);for(let Oe=0;Oe<ve.length;Oe++){let Ke=ve[Oe];q?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,0,0,He,we,Ke.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,tt,He,we,Ke.image[ue])}}}m(U)&&p(n.TEXTURE_CUBE_MAP),ie.__version=pe.version,U.onUpdate&&U.onUpdate(U)}B.__version=U.version}function ne(B,U,Y,te,pe,ie){let Ue=r.convert(Y.format,Y.colorSpace),ge=r.convert(Y.type),Ne=E(Y.internalFormat,Ue,ge,Y.colorSpace),Be=i.get(U),xe=i.get(Y);if(xe.__renderTarget=U,!Be.__hasExternalTextures){let Ae=Math.max(1,U.width>>ie),Je=Math.max(1,U.height>>ie);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,ie,Ne,Ae,Je,U.depth,0,Ue,ge,null):t.texImage2D(pe,ie,Ne,Ae,Je,0,Ue,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),de(U)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,pe,xe.__webglTexture,0,ye(U)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,pe,xe.__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(B,U,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,B),U.depthBuffer){let te=U.depthTexture,pe=te&&te.isDepthTexture?te.type:null,ie=x(U.stencilBuffer,pe),Ue=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=ye(U);de(U)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,ie,U.width,U.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,ie,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,ie,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,B)}else{let te=U.textures;for(let pe=0;pe<te.length;pe++){let ie=te[pe],Ue=r.convert(ie.format,ie.colorSpace),ge=r.convert(ie.type),Ne=E(ie.internalFormat,Ue,ge,ie.colorSpace),Be=ye(U);Y&&de(U)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Ne,U.width,U.height):de(U)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be,Ne,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,U.width,U.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(B,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=i.get(U.depthTexture);te.__renderTarget=U,(!te.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),I(U.depthTexture,0);let pe=te.__webglTexture,ie=ye(U);if(U.depthTexture.format===br)de(U)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0);else if(U.depthTexture.format===Nr)de(U)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function me(B){let U=i.get(B),Y=B.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==B.depthTexture){let te=B.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),te){let pe=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,te.removeEventListener("dispose",pe)};te.addEventListener("dispose",pe),U.__depthDisposeCallback=pe}U.__boundDepthTexture=te}if(B.depthTexture&&!U.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let te=B.texture.mipmaps;te&&te.length>0?he(U.__webglFramebuffer[0],B):he(U.__webglFramebuffer,B)}else if(Y){U.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer[te]),U.__webglDepthbuffer[te]===void 0)U.__webglDepthbuffer[te]=n.createRenderbuffer(),le(U.__webglDepthbuffer[te],B,!1);else{let pe=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=U.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,ie)}}else{let te=B.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=n.createRenderbuffer(),le(U.__webglDepthbuffer,B,!1);else{let pe=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=U.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,ie)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(B,U,Y){let te=i.get(B);U!==void 0&&ne(te.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&me(B)}function O(B){let U=B.texture,Y=i.get(B),te=i.get(U);B.addEventListener("dispose",A);let pe=B.textures,ie=B.isWebGLCubeRenderTarget===!0,Ue=pe.length>1;if(Ue||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=U.version,o.memory.textures++),ie){Y.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(U.mipmaps&&U.mipmaps.length>0){Y.__webglFramebuffer[ge]=[];for(let Ne=0;Ne<U.mipmaps.length;Ne++)Y.__webglFramebuffer[ge][Ne]=n.createFramebuffer()}else Y.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ge=0;ge<U.mipmaps.length;ge++)Y.__webglFramebuffer[ge]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let ge=0,Ne=pe.length;ge<Ne;ge++){let Be=i.get(pe[ge]);Be.__webglTexture===void 0&&(Be.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&de(B)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ge=0;ge<pe.length;ge++){let Ne=pe[ge];Y.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ge]);let Be=r.convert(Ne.format,Ne.colorSpace),xe=r.convert(Ne.type),Ae=E(Ne.internalFormat,Be,xe,Ne.colorSpace,B.isXRRenderTarget===!0),Je=ye(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,Je,Ae,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),le(Y.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),$(n.TEXTURE_CUBE_MAP,U);for(let ge=0;ge<6;ge++)if(U.mipmaps&&U.mipmaps.length>0)for(let Ne=0;Ne<U.mipmaps.length;Ne++)ne(Y.__webglFramebuffer[ge][Ne],B,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne);else ne(Y.__webglFramebuffer[ge],B,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(U)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ge=0,Ne=pe.length;ge<Ne;ge++){let Be=pe[ge],xe=i.get(Be),Ae=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Ae=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,xe.__webglTexture),$(Ae,Be),ne(Y.__webglFramebuffer,B,Be,n.COLOR_ATTACHMENT0+ge,Ae,0),m(Be)&&p(Ae)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ge=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,te.__webglTexture),$(ge,U),U.mipmaps&&U.mipmaps.length>0)for(let Ne=0;Ne<U.mipmaps.length;Ne++)ne(Y.__webglFramebuffer[Ne],B,U,n.COLOR_ATTACHMENT0,ge,Ne);else ne(Y.__webglFramebuffer,B,U,n.COLOR_ATTACHMENT0,ge,0);m(U)&&p(ge),t.unbindTexture()}B.depthBuffer&&me(B)}function ce(B){let U=B.textures;for(let Y=0,te=U.length;Y<te;Y++){let pe=U[Y];if(m(pe)){let ie=v(B),Ue=i.get(pe).__webglTexture;t.bindTexture(ie,Ue),p(ie),t.unbindTexture()}}}let se=[],oe=[];function re(B){if(B.samples>0){if(de(B)===!1){let U=B.textures,Y=B.width,te=B.height,pe=n.COLOR_BUFFER_BIT,ie=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(B),ge=U.length>1;if(ge)for(let Be=0;Be<U.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Ne=B.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Be=0;Be<U.length;Be++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Be]);let xe=i.get(U[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xe,0)}n.blitFramebuffer(0,0,Y,te,0,0,Y,te,pe,n.NEAREST),c===!0&&(se.length=0,oe.length=0,se.push(n.COLOR_ATTACHMENT0+Be),B.depthBuffer&&B.resolveDepthBuffer===!1&&(se.push(ie),oe.push(ie),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,oe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Be=0;Be<U.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Be]);let xe=i.get(U[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let U=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[U])}}}function ye(B){return Math.min(s.maxSamples,B.samples)}function de(B){let U=i.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function fe(B){let U=o.render.frame;h.get(B)!==U&&(h.set(B,U),B.update())}function Ge(B,U){let Y=B.colorSpace,te=B.format,pe=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Y!==Ls&&Y!==Wi&&(ut.getTransfer(Y)===mt?(te!==Yn||pe!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),U}function ke(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=w,this.setTexture2D=I,this.setTexture2DArray=L,this.setTexture3D=N,this.setTextureCube=D,this.rebindTextures=De,this.setupRenderTarget=O,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=de}function xv(n,e){function t(i,s=Wi){let r,o=ut.getTransfer(s);if(i===hi)return n.UNSIGNED_BYTE;if(i===Dc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Uc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Oh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fh)return n.BYTE;if(i===Nh)return n.SHORT;if(i===Ur)return n.UNSIGNED_SHORT;if(i===Lc)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===Si)return n.HALF_FLOAT;if(i===zh)return n.ALPHA;if(i===Hh)return n.RGB;if(i===Yn)return n.RGBA;if(i===br)return n.DEPTH_COMPONENT;if(i===Nr)return n.DEPTH_STENCIL;if(i===Fc)return n.RED;if(i===Nc)return n.RED_INTEGER;if(i===Br)return n.RG;if(i===Bc)return n.RG_INTEGER;if(i===Oc)return n.RGBA_INTEGER;if(i===Zo||i===Jo||i===$o||i===Ko)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zc||i===Hc||i===kc||i===Vc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gc||i===Wc||i===Xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gc||i===Wc)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qc||i===Yc||i===Zc||i===Jc||i===$c||i===Kc||i===jc||i===Qc||i===el||i===tl||i===nl||i===il||i===sl||i===rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$c)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===el)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===il)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ol||i===al||i===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ol)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ll||i===hl||i===ul||i===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Mt({vertexShader:vv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Re(new gt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends Bi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new cu,p={},v=t.getContextAttributes(),E=null,x=null,_=[],b=[],A=new ae,R=null,T=new Vt;T.viewport=new ot;let S=new Vt;S.viewport=new ot;let M=[T,S],w=new gc,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let X=_[V];return X===void 0&&(X=new Tr,_[V]=X),X.getTargetRaySpace()},this.getControllerGrip=function(V){let X=_[V];return X===void 0&&(X=new Tr,_[V]=X),X.getGripSpace()},this.getHand=function(V){let X=_[V];return X===void 0&&(X=new Tr,_[V]=X),X.getHandSpace()};function I(V){let X=b.indexOf(V.inputSource);if(X===-1)return;let ne=_[X];ne!==void 0&&(ne.update(V.inputSource,V.frame,l||o),ne.dispatchEvent({type:V.type,data:V.inputSource}))}function L(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",N);for(let V=0;V<_.length;V++){let X=b[V];X!==null&&(b[V]=null,_[V].disconnect(X))}C=null,P=null,m.reset();for(let V in p)delete p[V];e.setRenderTarget(E),d=null,f=null,u=null,s=null,x=null,K.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",L),s.addEventListener("inputsourceschange",N),v.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,le=null,he=null;v.depth&&(he=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=v.stencil?Nr:br,le=v.stencil?Fr:ds);let me={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Tn(f.textureWidth,f.textureHeight,{format:Yn,type:hi,depthTexture:new Io(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ne={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Tn(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(V){for(let X=0;X<V.removed.length;X++){let ne=V.removed[X],le=b.indexOf(ne);le>=0&&(b[le]=null,_[le].disconnect(ne))}for(let X=0;X<V.added.length;X++){let ne=V.added[X],le=b.indexOf(ne);if(le===-1){for(let me=0;me<_.length;me++)if(me>=b.length){b.push(ne),le=me;break}else if(b[me]===null){b[me]=ne,le=me;break}if(le===-1)break}let he=_[le];he&&he.connect(ne)}}let D=new z,H=new z;function k(V,X,ne){D.setFromMatrixPosition(X.matrixWorld),H.setFromMatrixPosition(ne.matrixWorld);let le=D.distanceTo(H),he=X.projectionMatrix.elements,me=ne.projectionMatrix.elements,De=he[14]/(he[10]-1),O=he[14]/(he[10]+1),ce=(he[9]+1)/he[5],se=(he[9]-1)/he[5],oe=(he[8]-1)/he[0],re=(me[8]+1)/me[0],ye=De*oe,de=De*re,fe=le/(-oe+re),Ge=fe*-oe;if(X.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Ge),V.translateZ(fe),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),he[10]===-1)V.projectionMatrix.copy(X.projectionMatrix),V.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let ke=De+fe,B=O+fe,U=ye-Ge,Y=de+(le-Ge),te=ce*O/B*ke,pe=se*O/B*ke;V.projectionMatrix.makePerspective(U,Y,te,pe,ke,B),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function G(V,X){X===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(X.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let X=V.near,ne=V.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),w.near=S.near=T.near=X,w.far=S.far=T.far=ne,(C!==w.near||P!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),C=w.near,P=w.far),w.layers.mask=V.layers.mask|6,T.layers.mask=w.layers.mask&3,S.layers.mask=w.layers.mask&5;let le=V.parent,he=w.cameras;G(w,le);for(let me=0;me<he.length;me++)G(he[me],le);he.length===2?k(w,T,S):w.projectionMatrix.copy(T.projectionMatrix),$(V,w,le)};function $(V,X,ne){ne===null?V.matrix.copy(X.matrixWorld):(V.matrix.copy(ne.matrixWorld),V.matrix.invert(),V.matrix.multiply(X.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(X.projectionMatrix),V.projectionMatrixInverse.copy(X.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Er*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(w)},this.getCameraTexture=function(V){return p[V]};let j=null;function W(V,X){if(h=X.getViewerPose(l||o),g=X,h!==null){let ne=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let le=!1;ne.length!==w.cameras.length&&(w.cameras.length=0,le=!0);for(let O=0;O<ne.length;O++){let ce=ne[O],se=null;if(d!==null)se=d.getViewport(ce);else{let re=u.getViewSubImage(f,ce);se=re.viewport,O===0&&(e.setRenderTargetTextures(x,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(x))}let oe=M[O];oe===void 0&&(oe=new Vt,oe.layers.enable(O),oe.viewport=new ot,M[O]=oe),oe.matrix.fromArray(ce.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ce.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(se.x,se.y,se.width,se.height),O===0&&(w.matrix.copy(oe.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),le===!0&&w.cameras.push(oe)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let O=u.getDepthInformation(ne[0]);O&&O.isValid&&O.texture&&m.init(O,s.renderState)}if(he&&he.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let O=0;O<ne.length;O++){let ce=ne[O].camera;if(ce){let se=p[ce];se||(se=new Po,p[ce]=se);let oe=u.getCameraImage(ce);se.sourceTexture=oe}}}}for(let ne=0;ne<_.length;ne++){let le=b[ne],he=_[ne];le!==null&&he!==void 0&&he.update(le,X,l||o)}j&&j(V,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),g=null}let K=new Uf;K.setAnimationLoop(W),this.setAnimationLoop=function(V){j=V},this.dispose=function(){}}},Xs=new An,_v=new Xe;function Mv(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Xh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,E,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),E=v.envMap,x=v.envMapRotation;E&&(m.envMap.value=E,Xs.copy(x),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),m.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(Xs)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bv(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,E){let x=E.program;i.uniformBlockBinding(v,x)}function l(v,E){let x=s[v.id];x===void 0&&(g(v),x=h(v),s[v.id]=x,v.addEventListener("dispose",m));let _=E.program;i.updateUBOMapping(v,_);let b=e.render.frame;r[v.id]!==b&&(f(v),r[v.id]=b)}function h(v){let E=u();v.__bindingPointIndex=E;let x=n.createBuffer(),_=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,_,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,x),x}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let E=s[v.id],x=v.uniforms,_=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let b=0,A=x.length;b<A;b++){let R=Array.isArray(x[b])?x[b]:[x[b]];for(let T=0,S=R.length;T<S;T++){let M=R[T];if(d(M,b,T,_)===!0){let w=M.__offset,C=Array.isArray(M.value)?M.value:[M.value],P=0;for(let I=0;I<C.length;I++){let L=C[I],N=y(L);typeof L=="number"||typeof L=="boolean"?(M.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,w+P,M.__data)):L.isMatrix3?(M.__data[0]=L.elements[0],M.__data[1]=L.elements[1],M.__data[2]=L.elements[2],M.__data[3]=0,M.__data[4]=L.elements[3],M.__data[5]=L.elements[4],M.__data[6]=L.elements[5],M.__data[7]=0,M.__data[8]=L.elements[6],M.__data[9]=L.elements[7],M.__data[10]=L.elements[8],M.__data[11]=0):(L.toArray(M.__data,P),P+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,w,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,E,x,_){let b=v.value,A=E+"_"+x;if(_[A]===void 0)return typeof b=="number"||typeof b=="boolean"?_[A]=b:_[A]=b.clone(),!0;{let R=_[A];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return _[A]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function g(v){let E=v.uniforms,x=0,_=16;for(let A=0,R=E.length;A<R;A++){let T=Array.isArray(E[A])?E[A]:[E[A]];for(let S=0,M=T.length;S<M;S++){let w=T[S],C=Array.isArray(w.value)?w.value:[w.value];for(let P=0,I=C.length;P<I;P++){let L=C[P],N=y(L),D=x%_,H=D%N.boundary,k=D+H;x+=H,k!==0&&_-k<N.storage&&(x+=_-k),w.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=x,x+=N.storage}}}let b=x%_;return b>0&&(x+=_-b),v.__size=x,v.__cache={},this}function y(v){let E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=48,E.storage=48):v.isMatrix4?(E.boundary=64,E.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),E}function m(v){let E=v.target;E.removeEventListener("dispose",m);let x=o.indexOf(E.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var yl=class{constructor(e={}){let{canvas:t=nf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,v=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,_=!1;this._outputColorSpace=wt;let b=0,A=0,R=null,T=-1,S=null,M=new ot,w=new ot,C=null,P=new Ce(0),I=0,L=t.width,N=t.height,D=1,H=null,k=null,G=new ot(0,0,L,N),$=new ot(0,0,L,N),j=!1,W=new Rr,K=!1,V=!1,X=new Xe,ne=new z,le=new ot,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function De(){return R===null?D:1}let O=i;function ce(F,Z){return t.getContext(F,Z)}try{let F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ve,!1),O===null){let Z="webgl2";if(O=ce(Z,F),O===null)throw ce(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let se,oe,re,ye,de,fe,Ge,ke,B,U,Y,te,pe,ie,Ue,ge,Ne,Be,xe,Ae,Je,He,we,tt;function q(){se=new Hx(O),se.init(),He=new xv(O,se),oe=new Dx(O,se,e,He),re=new mv(O,se),oe.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),ye=new Gx(O),de=new nv,fe=new gv(O,se,re,de,oe,He,ye),Ge=new Fx(x),ke=new zx(x),B=new Jm(O),we=new Px(O,B),U=new kx(O,B,ye,we),Y=new Xx(O,U,B,ye),xe=new Wx(O,oe,fe),ge=new Ux(de),te=new tv(x,Ge,ke,se,oe,we,ge),pe=new Mv(x,de),ie=new sv,Ue=new hv(se),Be=new Ix(x,Ge,ke,re,Y,d,c),Ne=new fv(x,Y,oe),tt=new bv(O,ye,oe,re),Ae=new Lx(O,se,ye),Je=new Vx(O,se,ye),ye.programs=te.programs,x.capabilities=oe,x.extensions=se,x.properties=de,x.renderLists=ie,x.shadowMap=Ne,x.state=re,x.info=ye}q();let Me=new lu(x,O);this.xr=Me,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let F=se.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=se.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(F){F!==void 0&&(D=F,this.setSize(L,N,!1))},this.getSize=function(F){return F.set(L,N)},this.setSize=function(F,Z,Q=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=F,N=Z,t.width=Math.floor(F*D),t.height=Math.floor(Z*D),Q===!0&&(t.style.width=F+"px",t.style.height=Z+"px"),this.setViewport(0,0,F,Z)},this.getDrawingBufferSize=function(F){return F.set(L*D,N*D).floor()},this.setDrawingBufferSize=function(F,Z,Q){L=F,N=Z,D=Q,t.width=Math.floor(F*Q),t.height=Math.floor(Z*Q),this.setViewport(0,0,F,Z)},this.getCurrentViewport=function(F){return F.copy(M)},this.getViewport=function(F){return F.copy(G)},this.setViewport=function(F,Z,Q,ee){F.isVector4?G.set(F.x,F.y,F.z,F.w):G.set(F,Z,Q,ee),re.viewport(M.copy(G).multiplyScalar(D).round())},this.getScissor=function(F){return F.copy($)},this.setScissor=function(F,Z,Q,ee){F.isVector4?$.set(F.x,F.y,F.z,F.w):$.set(F,Z,Q,ee),re.scissor(w.copy($).multiplyScalar(D).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(F){re.setScissorTest(j=F)},this.setOpaqueSort=function(F){H=F},this.setTransparentSort=function(F){k=F},this.getClearColor=function(F){return F.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(F=!0,Z=!0,Q=!0){let ee=0;if(F){let J=!1;if(R!==null){let _e=R.texture.format;J=_e===Oc||_e===Bc||_e===Nc}if(J){let _e=R.texture.type,Te=_e===hi||_e===ds||_e===Ur||_e===Fr||_e===Dc||_e===Uc,Fe=Be.getClearColor(),Pe=Be.getClearAlpha(),Ze=Fe.r,$e=Fe.g,We=Fe.b;Te?(g[0]=Ze,g[1]=$e,g[2]=We,g[3]=Pe,O.clearBufferuiv(O.COLOR,0,g)):(y[0]=Ze,y[1]=$e,y[2]=We,y[3]=Pe,O.clearBufferiv(O.COLOR,0,y))}else ee|=O.COLOR_BUFFER_BIT}Z&&(ee|=O.DEPTH_BUFFER_BIT),Q&&(ee|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Be.dispose(),ie.dispose(),Ue.dispose(),de.dispose(),Ge.dispose(),ke.dispose(),Y.dispose(),we.dispose(),tt.dispose(),te.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",vi),Me.removeEventListener("sessionend",Bu),Ms.stop()};function be(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let F=ye.autoReset,Z=Ne.enabled,Q=Ne.autoUpdate,ee=Ne.needsUpdate,J=Ne.type;q(),ye.autoReset=F,Ne.enabled=Z,Ne.autoUpdate=Q,Ne.needsUpdate=ee,Ne.type=J}function ve(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function ue(F){let Z=F.target;Z.removeEventListener("dispose",ue),Oe(Z)}function Oe(F){Ke(F),de.remove(F)}function Ke(F){let Z=de.get(F).programs;Z!==void 0&&(Z.forEach(function(Q){te.releaseProgram(Q)}),F.isShaderMaterial&&te.releaseShaderCache(F))}this.renderBufferDirect=function(F,Z,Q,ee,J,_e){Z===null&&(Z=he);let Te=J.isMesh&&J.matrixWorld.determinant()<0,Fe=f0(F,Z,Q,ee,J);re.setMaterial(ee,Te);let Pe=Q.index,Ze=1;if(ee.wireframe===!0){if(Pe=U.getWireframeAttribute(Q),Pe===void 0)return;Ze=2}let $e=Q.drawRange,We=Q.attributes.position,ct=$e.start*Ze,xt=($e.start+$e.count)*Ze;_e!==null&&(ct=Math.max(ct,_e.start*Ze),xt=Math.min(xt,(_e.start+_e.count)*Ze)),Pe!==null?(ct=Math.max(ct,0),xt=Math.min(xt,Pe.count)):We!=null&&(ct=Math.max(ct,0),xt=Math.min(xt,We.count));let Ht=xt-ct;if(Ht<0||Ht===1/0)return;we.setup(J,ee,Fe,Q,Pe);let At,_t=Ae;if(Pe!==null&&(At=B.get(Pe),_t=Je,_t.setIndex(At)),J.isMesh)ee.wireframe===!0?(re.setLineWidth(ee.wireframeLinewidth*De()),_t.setMode(O.LINES)):_t.setMode(O.TRIANGLES);else if(J.isLine){let Ye=ee.linewidth;Ye===void 0&&(Ye=1),re.setLineWidth(Ye*De()),J.isLineSegments?_t.setMode(O.LINES):J.isLineLoop?_t.setMode(O.LINE_LOOP):_t.setMode(O.LINE_STRIP)}else J.isPoints?_t.setMode(O.POINTS):J.isSprite&&_t.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))_t.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ye=J._multiDrawStarts,Ut=J._multiDrawCounts,dt=J._multiDrawCount,Un=Pe?B.get(Pe).bytesPerElement:1,or=de.get(ee).currentProgram.getUniforms();for(let Fn=0;Fn<dt;Fn++)or.setValue(O,"_gl_DrawID",Fn),_t.render(Ye[Fn]/Un,Ut[Fn])}else if(J.isInstancedMesh)_t.renderInstances(ct,Ht,J.count);else if(Q.isInstancedBufferGeometry){let Ye=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ut=Math.min(Q.instanceCount,Ye);_t.renderInstances(ct,Ht,Ut)}else _t.render(ct,Ht)};function St(F,Z,Q){F.transparent===!0&&F.side===un&&F.forceSinglePass===!1?(F.side=sn,F.needsUpdate=!0,_a(F,Z,Q),F.side=Ni,F.needsUpdate=!0,_a(F,Z,Q),F.side=un):_a(F,Z,Q)}this.compile=function(F,Z,Q=null){Q===null&&(Q=F),p=Ue.get(Q),p.init(Z),E.push(p),Q.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),F!==Q&&F.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let ee=new Set;return F.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let _e=J.material;if(_e)if(Array.isArray(_e))for(let Te=0;Te<_e.length;Te++){let Fe=_e[Te];St(Fe,Q,J),ee.add(Fe)}else St(_e,Q,J),ee.add(_e)}),p=E.pop(),ee},this.compileAsync=function(F,Z,Q=null){let ee=this.compile(F,Z,Q);return new Promise(J=>{function _e(){if(ee.forEach(function(Te){de.get(Te).currentProgram.isReady()&&ee.delete(Te)}),ee.size===0){J(F);return}setTimeout(_e,10)}se.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let ft=null;function Ri(F){ft&&ft(F)}function vi(){Ms.stop()}function Bu(){Ms.start()}let Ms=new Uf;Ms.setAnimationLoop(Ri),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(F){ft=F,Me.setAnimationLoop(F),F===null?Ms.stop():Ms.start()},Me.addEventListener("sessionstart",vi),Me.addEventListener("sessionend",Bu),this.render=function(F,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(Z),Z=Me.getCamera()),F.isScene===!0&&F.onBeforeRender(x,F,Z,R),p=Ue.get(F,E.length),p.init(Z),E.push(p),X.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W.setFromProjectionMatrix(X,oi,Z.reversedDepth),V=this.localClippingEnabled,K=ge.init(this.clippingPlanes,V),m=ie.get(F,v.length),m.init(),v.push(m),Me.enabled===!0&&Me.isPresenting===!0){let _e=x.xr.getDepthSensingMesh();_e!==null&&Xl(_e,Z,-1/0,x.sortObjects)}Xl(F,Z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(H,k),me=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,me&&Be.addToRenderList(m,F),this.info.render.frame++,K===!0&&ge.beginShadows();let Q=p.state.shadowsArray;Ne.render(Q,F,Z),K===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,J=m.transmissive;if(p.setupLights(),Z.isArrayCamera){let _e=Z.cameras;if(J.length>0)for(let Te=0,Fe=_e.length;Te<Fe;Te++){let Pe=_e[Te];zu(ee,J,F,Pe)}me&&Be.render(F);for(let Te=0,Fe=_e.length;Te<Fe;Te++){let Pe=_e[Te];Ou(m,F,Pe,Pe.viewport)}}else J.length>0&&zu(ee,J,F,Z),me&&Be.render(F),Ou(m,F,Z);R!==null&&A===0&&(fe.updateMultisampleRenderTarget(R),fe.updateRenderTargetMipmap(R)),F.isScene===!0&&F.onAfterRender(x,F,Z),we.resetDefaultState(),T=-1,S=null,E.pop(),E.length>0?(p=E[E.length-1],K===!0&&ge.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Xl(F,Z,Q,ee){if(F.visible===!1)return;if(F.layers.test(Z.layers)){if(F.isGroup)Q=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(Z);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||W.intersectsSprite(F)){ee&&le.setFromMatrixPosition(F.matrixWorld).applyMatrix4(X);let Te=Y.update(F),Fe=F.material;Fe.visible&&m.push(F,Te,Fe,Q,le.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||W.intersectsObject(F))){let Te=Y.update(F),Fe=F.material;if(ee&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),le.copy(F.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),le.copy(Te.boundingSphere.center)),le.applyMatrix4(F.matrixWorld).applyMatrix4(X)),Array.isArray(Fe)){let Pe=Te.groups;for(let Ze=0,$e=Pe.length;Ze<$e;Ze++){let We=Pe[Ze],ct=Fe[We.materialIndex];ct&&ct.visible&&m.push(F,Te,ct,Q,le.z,We)}}else Fe.visible&&m.push(F,Te,Fe,Q,le.z,null)}}let _e=F.children;for(let Te=0,Fe=_e.length;Te<Fe;Te++)Xl(_e[Te],Z,Q,ee)}function Ou(F,Z,Q,ee){let J=F.opaque,_e=F.transmissive,Te=F.transparent;p.setupLightsView(Q),K===!0&&ge.setGlobalState(x.clippingPlanes,Q),ee&&re.viewport(M.copy(ee)),J.length>0&&ya(J,Z,Q),_e.length>0&&ya(_e,Z,Q),Te.length>0&&ya(Te,Z,Q),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function zu(F,Z,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new Tn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Si:hi,minFilter:Dt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let _e=p.state.transmissionRenderTarget[ee.id],Te=ee.viewport||M;_e.setSize(Te.z*x.transmissionResolutionScale,Te.w*x.transmissionResolutionScale);let Fe=x.getRenderTarget(),Pe=x.getActiveCubeFace(),Ze=x.getActiveMipmapLevel();x.setRenderTarget(_e),x.getClearColor(P),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),me&&Be.render(Q);let $e=x.toneMapping;x.toneMapping=Gi;let We=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),K===!0&&ge.setGlobalState(x.clippingPlanes,ee),ya(F,Q,ee),fe.updateMultisampleRenderTarget(_e),fe.updateRenderTargetMipmap(_e),se.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let xt=0,Ht=Z.length;xt<Ht;xt++){let At=Z[xt],_t=At.object,Ye=At.geometry,Ut=At.material,dt=At.group;if(Ut.side===un&&_t.layers.test(ee.layers)){let Un=Ut.side;Ut.side=sn,Ut.needsUpdate=!0,Hu(_t,Q,ee,Ye,Ut,dt),Ut.side=Un,Ut.needsUpdate=!0,ct=!0}}ct===!0&&(fe.updateMultisampleRenderTarget(_e),fe.updateRenderTargetMipmap(_e))}x.setRenderTarget(Fe,Pe,Ze),x.setClearColor(P,I),We!==void 0&&(ee.viewport=We),x.toneMapping=$e}function ya(F,Z,Q){let ee=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,_e=F.length;J<_e;J++){let Te=F[J],Fe=Te.object,Pe=Te.geometry,Ze=Te.group,$e=Te.material;$e.allowOverride===!0&&ee!==null&&($e=ee),Fe.layers.test(Q.layers)&&Hu(Fe,Z,Q,Pe,$e,Ze)}}function Hu(F,Z,Q,ee,J,_e){F.onBeforeRender(x,Z,Q,ee,J,_e),F.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),J.onBeforeRender(x,Z,Q,ee,F,_e),J.transparent===!0&&J.side===un&&J.forceSinglePass===!1?(J.side=sn,J.needsUpdate=!0,x.renderBufferDirect(Q,Z,ee,J,F,_e),J.side=Ni,J.needsUpdate=!0,x.renderBufferDirect(Q,Z,ee,J,F,_e),J.side=un):x.renderBufferDirect(Q,Z,ee,J,F,_e),F.onAfterRender(x,Z,Q,ee,J,_e)}function _a(F,Z,Q){Z.isScene!==!0&&(Z=he);let ee=de.get(F),J=p.state.lights,_e=p.state.shadowsArray,Te=J.state.version,Fe=te.getParameters(F,J.state,_e,Z,Q),Pe=te.getProgramCacheKey(Fe),Ze=ee.programs;ee.environment=F.isMeshStandardMaterial?Z.environment:null,ee.fog=Z.fog,ee.envMap=(F.isMeshStandardMaterial?ke:Ge).get(F.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&F.envMap===null?Z.environmentRotation:F.envMapRotation,Ze===void 0&&(F.addEventListener("dispose",ue),Ze=new Map,ee.programs=Ze);let $e=Ze.get(Pe);if($e!==void 0){if(ee.currentProgram===$e&&ee.lightsStateVersion===Te)return Vu(F,Fe),$e}else Fe.uniforms=te.getUniforms(F),F.onBeforeCompile(Fe,x),$e=te.acquireProgram(Fe,Pe),Ze.set(Pe,$e),ee.uniforms=Fe.uniforms;let We=ee.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(We.clippingPlanes=ge.uniform),Vu(F,Fe),ee.needsLights=m0(F),ee.lightsStateVersion=Te,ee.needsLights&&(We.ambientLightColor.value=J.state.ambient,We.lightProbe.value=J.state.probe,We.directionalLights.value=J.state.directional,We.directionalLightShadows.value=J.state.directionalShadow,We.spotLights.value=J.state.spot,We.spotLightShadows.value=J.state.spotShadow,We.rectAreaLights.value=J.state.rectArea,We.ltc_1.value=J.state.rectAreaLTC1,We.ltc_2.value=J.state.rectAreaLTC2,We.pointLights.value=J.state.point,We.pointLightShadows.value=J.state.pointShadow,We.hemisphereLights.value=J.state.hemi,We.directionalShadowMap.value=J.state.directionalShadowMap,We.directionalShadowMatrix.value=J.state.directionalShadowMatrix,We.spotShadowMap.value=J.state.spotShadowMap,We.spotLightMatrix.value=J.state.spotLightMatrix,We.spotLightMap.value=J.state.spotLightMap,We.pointShadowMap.value=J.state.pointShadowMap,We.pointShadowMatrix.value=J.state.pointShadowMatrix),ee.currentProgram=$e,ee.uniformsList=null,$e}function ku(F){if(F.uniformsList===null){let Z=F.currentProgram.getUniforms();F.uniformsList=Hr.seqWithValue(Z.seq,F.uniforms)}return F.uniformsList}function Vu(F,Z){let Q=de.get(F);Q.outputColorSpace=Z.outputColorSpace,Q.batching=Z.batching,Q.batchingColor=Z.batchingColor,Q.instancing=Z.instancing,Q.instancingColor=Z.instancingColor,Q.instancingMorph=Z.instancingMorph,Q.skinning=Z.skinning,Q.morphTargets=Z.morphTargets,Q.morphNormals=Z.morphNormals,Q.morphColors=Z.morphColors,Q.morphTargetsCount=Z.morphTargetsCount,Q.numClippingPlanes=Z.numClippingPlanes,Q.numIntersection=Z.numClipIntersection,Q.vertexAlphas=Z.vertexAlphas,Q.vertexTangents=Z.vertexTangents,Q.toneMapping=Z.toneMapping}function f0(F,Z,Q,ee,J){Z.isScene!==!0&&(Z=he),fe.resetTextureUnits();let _e=Z.fog,Te=ee.isMeshStandardMaterial?Z.environment:null,Fe=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ls,Pe=(ee.isMeshStandardMaterial?ke:Ge).get(ee.envMap||Te),Ze=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,$e=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),We=!!Q.morphAttributes.position,ct=!!Q.morphAttributes.normal,xt=!!Q.morphAttributes.color,Ht=Gi;ee.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ht=x.toneMapping);let At=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,_t=At!==void 0?At.length:0,Ye=de.get(ee),Ut=p.state.lights;if(K===!0&&(V===!0||F!==S)){let gn=F===S&&ee.id===T;ge.setState(ee,F,gn)}let dt=!1;ee.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Ut.state.version||Ye.outputColorSpace!==Fe||J.isBatchedMesh&&Ye.batching===!1||!J.isBatchedMesh&&Ye.batching===!0||J.isBatchedMesh&&Ye.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ye.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ye.instancing===!1||!J.isInstancedMesh&&Ye.instancing===!0||J.isSkinnedMesh&&Ye.skinning===!1||!J.isSkinnedMesh&&Ye.skinning===!0||J.isInstancedMesh&&Ye.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ye.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ye.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ye.instancingMorph===!1&&J.morphTexture!==null||Ye.envMap!==Pe||ee.fog===!0&&Ye.fog!==_e||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ge.numPlanes||Ye.numIntersection!==ge.numIntersection)||Ye.vertexAlphas!==Ze||Ye.vertexTangents!==$e||Ye.morphTargets!==We||Ye.morphNormals!==ct||Ye.morphColors!==xt||Ye.toneMapping!==Ht||Ye.morphTargetsCount!==_t)&&(dt=!0):(dt=!0,Ye.__version=ee.version);let Un=Ye.currentProgram;dt===!0&&(Un=_a(ee,Z,J));let or=!1,Fn=!1,ro=!1,Ft=Un.getUniforms(),Gn=Ye.uniforms;if(re.useProgram(Un.program)&&(or=!0,Fn=!0,ro=!0),ee.id!==T&&(T=ee.id,Fn=!0),or||S!==F){re.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Ft.setValue(O,"projectionMatrix",F.projectionMatrix),Ft.setValue(O,"viewMatrix",F.matrixWorldInverse);let Sn=Ft.map.cameraPosition;Sn!==void 0&&Sn.setValue(O,ne.setFromMatrixPosition(F.matrixWorld)),oe.logarithmicDepthBuffer&&Ft.setValue(O,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ft.setValue(O,"isOrthographic",F.isOrthographicCamera===!0),S!==F&&(S=F,Fn=!0,ro=!0)}if(J.isSkinnedMesh){Ft.setOptional(O,J,"bindMatrix"),Ft.setOptional(O,J,"bindMatrixInverse");let gn=J.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ft.setValue(O,"boneTexture",gn.boneTexture,fe))}J.isBatchedMesh&&(Ft.setOptional(O,J,"batchingTexture"),Ft.setValue(O,"batchingTexture",J._matricesTexture,fe),Ft.setOptional(O,J,"batchingIdTexture"),Ft.setValue(O,"batchingIdTexture",J._indirectTexture,fe),Ft.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&Ft.setValue(O,"batchingColorTexture",J._colorsTexture,fe));let Wn=Q.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&xe.update(J,Q,Un),(Fn||Ye.receiveShadow!==J.receiveShadow)&&(Ye.receiveShadow=J.receiveShadow,Ft.setValue(O,"receiveShadow",J.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Gn.envMap.value=Pe,Gn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&Z.environment!==null&&(Gn.envMapIntensity.value=Z.environmentIntensity),Fn&&(Ft.setValue(O,"toneMappingExposure",x.toneMappingExposure),Ye.needsLights&&p0(Gn,ro),_e&&ee.fog===!0&&pe.refreshFogUniforms(Gn,_e),pe.refreshMaterialUniforms(Gn,ee,D,N,p.state.transmissionRenderTarget[F.id]),Hr.upload(O,ku(Ye),Gn,fe)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Hr.upload(O,ku(Ye),Gn,fe),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ft.setValue(O,"center",J.center),Ft.setValue(O,"modelViewMatrix",J.modelViewMatrix),Ft.setValue(O,"normalMatrix",J.normalMatrix),Ft.setValue(O,"modelMatrix",J.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let gn=ee.uniformsGroups;for(let Sn=0,ql=gn.length;Sn<ql;Sn++){let bs=gn[Sn];tt.update(bs,Un),tt.bind(bs,Un)}}return Un}function p0(F,Z){F.ambientLightColor.needsUpdate=Z,F.lightProbe.needsUpdate=Z,F.directionalLights.needsUpdate=Z,F.directionalLightShadows.needsUpdate=Z,F.pointLights.needsUpdate=Z,F.pointLightShadows.needsUpdate=Z,F.spotLights.needsUpdate=Z,F.spotLightShadows.needsUpdate=Z,F.rectAreaLights.needsUpdate=Z,F.hemisphereLights.needsUpdate=Z}function m0(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(F,Z,Q){let ee=de.get(F);ee.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),de.get(F.texture).__webglTexture=Z,de.get(F.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,Z){let Q=de.get(F);Q.__webglFramebuffer=Z,Q.__useDefaultFramebuffer=Z===void 0};let g0=O.createFramebuffer();this.setRenderTarget=function(F,Z=0,Q=0){R=F,b=Z,A=Q;let ee=!0,J=null,_e=!1,Te=!1;if(F){let Pe=de.get(F);if(Pe.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(O.FRAMEBUFFER,null),ee=!1;else if(Pe.__webglFramebuffer===void 0)fe.setupRenderTarget(F);else if(Pe.__hasExternalTextures)fe.rebindTextures(F,de.get(F.texture).__webglTexture,de.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let We=F.depthTexture;if(Pe.__boundDepthTexture!==We){if(We!==null&&de.has(We)&&(F.width!==We.image.width||F.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(F)}}let Ze=F.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Te=!0);let $e=de.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray($e[Z])?J=$e[Z][Q]:J=$e[Z],_e=!0):F.samples>0&&fe.useMultisampledRTT(F)===!1?J=de.get(F).__webglMultisampledFramebuffer:Array.isArray($e)?J=$e[Q]:J=$e,M.copy(F.viewport),w.copy(F.scissor),C=F.scissorTest}else M.copy(G).multiplyScalar(D).floor(),w.copy($).multiplyScalar(D).floor(),C=j;if(Q!==0&&(J=g0),re.bindFramebuffer(O.FRAMEBUFFER,J)&&ee&&re.drawBuffers(F,J),re.viewport(M),re.scissor(w),re.setScissorTest(C),_e){let Pe=de.get(F.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Pe.__webglTexture,Q)}else if(Te){let Pe=Z;for(let Ze=0;Ze<F.textures.length;Ze++){let $e=de.get(F.textures[Ze]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ze,$e.__webglTexture,Q,Pe)}}else if(F!==null&&Q!==0){let Pe=de.get(F.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Pe.__webglTexture,Q)}T=-1},this.readRenderTargetPixels=function(F,Z,Q,ee,J,_e,Te,Fe=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=de.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Te!==void 0&&(Pe=Pe[Te]),Pe){re.bindFramebuffer(O.FRAMEBUFFER,Pe);try{let Ze=F.textures[Fe],$e=Ze.format,We=Ze.type;if(!oe.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=F.width-ee&&Q>=0&&Q<=F.height-J&&(F.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Fe),O.readPixels(Z,Q,ee,J,He.convert($e),He.convert(We),_e))}finally{let Ze=R!==null?de.get(R).__webglFramebuffer:null;re.bindFramebuffer(O.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(F,Z,Q,ee,J,_e,Te,Fe=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=de.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Te!==void 0&&(Pe=Pe[Te]),Pe)if(Z>=0&&Z<=F.width-ee&&Q>=0&&Q<=F.height-J){re.bindFramebuffer(O.FRAMEBUFFER,Pe);let Ze=F.textures[Fe],$e=Ze.format,We=Ze.type;if(!oe.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ct),O.bufferData(O.PIXEL_PACK_BUFFER,_e.byteLength,O.STREAM_READ),F.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Fe),O.readPixels(Z,Q,ee,J,He.convert($e),He.convert(We),0);let xt=R!==null?de.get(R).__webglFramebuffer:null;re.bindFramebuffer(O.FRAMEBUFFER,xt);let Ht=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await sf(O,Ht,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ct),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_e),O.deleteBuffer(ct),O.deleteSync(Ht),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,Z=null,Q=0){let ee=Math.pow(2,-Q),J=Math.floor(F.image.width*ee),_e=Math.floor(F.image.height*ee),Te=Z!==null?Z.x:0,Fe=Z!==null?Z.y:0;fe.setTexture2D(F,0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,Te,Fe,J,_e),re.unbindTexture()};let x0=O.createFramebuffer(),v0=O.createFramebuffer();this.copyTextureToTexture=function(F,Z,Q=null,ee=null,J=0,_e=null){_e===null&&(J!==0?(Sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=J,J=0):_e=0);let Te,Fe,Pe,Ze,$e,We,ct,xt,Ht,At=F.isCompressedTexture?F.mipmaps[_e]:F.image;if(Q!==null)Te=Q.max.x-Q.min.x,Fe=Q.max.y-Q.min.y,Pe=Q.isBox3?Q.max.z-Q.min.z:1,Ze=Q.min.x,$e=Q.min.y,We=Q.isBox3?Q.min.z:0;else{let Wn=Math.pow(2,-J);Te=Math.floor(At.width*Wn),Fe=Math.floor(At.height*Wn),F.isDataArrayTexture?Pe=At.depth:F.isData3DTexture?Pe=Math.floor(At.depth*Wn):Pe=1,Ze=0,$e=0,We=0}ee!==null?(ct=ee.x,xt=ee.y,Ht=ee.z):(ct=0,xt=0,Ht=0);let _t=He.convert(Z.format),Ye=He.convert(Z.type),Ut;Z.isData3DTexture?(fe.setTexture3D(Z,0),Ut=O.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(fe.setTexture2DArray(Z,0),Ut=O.TEXTURE_2D_ARRAY):(fe.setTexture2D(Z,0),Ut=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Z.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Z.unpackAlignment);let dt=O.getParameter(O.UNPACK_ROW_LENGTH),Un=O.getParameter(O.UNPACK_IMAGE_HEIGHT),or=O.getParameter(O.UNPACK_SKIP_PIXELS),Fn=O.getParameter(O.UNPACK_SKIP_ROWS),ro=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,At.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,At.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ze),O.pixelStorei(O.UNPACK_SKIP_ROWS,$e),O.pixelStorei(O.UNPACK_SKIP_IMAGES,We);let Ft=F.isDataArrayTexture||F.isData3DTexture,Gn=Z.isDataArrayTexture||Z.isData3DTexture;if(F.isDepthTexture){let Wn=de.get(F),gn=de.get(Z),Sn=de.get(Wn.__renderTarget),ql=de.get(gn.__renderTarget);re.bindFramebuffer(O.READ_FRAMEBUFFER,Sn.__webglFramebuffer),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,ql.__webglFramebuffer);for(let bs=0;bs<Pe;bs++)Ft&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,de.get(F).__webglTexture,J,We+bs),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,de.get(Z).__webglTexture,_e,Ht+bs)),O.blitFramebuffer(Ze,$e,Te,Fe,ct,xt,Te,Fe,O.DEPTH_BUFFER_BIT,O.NEAREST);re.bindFramebuffer(O.READ_FRAMEBUFFER,null),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(J!==0||F.isRenderTargetTexture||de.has(F)){let Wn=de.get(F),gn=de.get(Z);re.bindFramebuffer(O.READ_FRAMEBUFFER,x0),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,v0);for(let Sn=0;Sn<Pe;Sn++)Ft?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Wn.__webglTexture,J,We+Sn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Wn.__webglTexture,J),Gn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,gn.__webglTexture,_e,Ht+Sn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,gn.__webglTexture,_e),J!==0?O.blitFramebuffer(Ze,$e,Te,Fe,ct,xt,Te,Fe,O.COLOR_BUFFER_BIT,O.NEAREST):Gn?O.copyTexSubImage3D(Ut,_e,ct,xt,Ht+Sn,Ze,$e,Te,Fe):O.copyTexSubImage2D(Ut,_e,ct,xt,Ze,$e,Te,Fe);re.bindFramebuffer(O.READ_FRAMEBUFFER,null),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Gn?F.isDataTexture||F.isData3DTexture?O.texSubImage3D(Ut,_e,ct,xt,Ht,Te,Fe,Pe,_t,Ye,At.data):Z.isCompressedArrayTexture?O.compressedTexSubImage3D(Ut,_e,ct,xt,Ht,Te,Fe,Pe,_t,At.data):O.texSubImage3D(Ut,_e,ct,xt,Ht,Te,Fe,Pe,_t,Ye,At):F.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_e,ct,xt,Te,Fe,_t,Ye,At.data):F.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_e,ct,xt,At.width,At.height,_t,At.data):O.texSubImage2D(O.TEXTURE_2D,_e,ct,xt,Te,Fe,_t,Ye,At);O.pixelStorei(O.UNPACK_ROW_LENGTH,dt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Un),O.pixelStorei(O.UNPACK_SKIP_PIXELS,or),O.pixelStorei(O.UNPACK_SKIP_ROWS,Fn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ro),_e===0&&Z.generateMipmaps&&O.generateMipmap(Ut),re.unbindTexture()},this.initRenderTarget=function(F){de.get(F).__webglFramebuffer===void 0&&fe.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?fe.setTextureCube(F,0):F.isData3DTexture?fe.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?fe.setTexture2DArray(F,0):fe.setTexture2D(F,0),re.unbindTexture()},this.resetState=function(){b=0,A=0,R=null,re.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};function Ev(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),i=71261;function s(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}let r=h=>h*h*(3-2*h),o=h=>Math.min(255,Math.max(0,Math.round(h*255))),a=new Float32Array(512),c=new Uint16Array(512);for(let h=4,u=.23;h<=512;h*=2,u*=.74){let f=new Float32Array(h*h);for(let d=0;d<f.length;++d)f[d]=s()*2-1;for(let d=0;d<512;++d){let g=d*h/512;c[d]=Math.floor(g),a[d]=r(g-c[d])}for(let d=0;d<512;++d){let g=c[d]*h,y=(g+h)%f.length,m=a[d];for(let p=0;p<512;++p){let v=c[p],E=v+1&h-1,x=a[p],_=f[g+v]*(1-x)+f[g+E]*x,b=f[y+v]*(1-x)+f[y+E]*x;e[d*512+p]+=u*(_+(b-_)*m)}}}for(let h=0;h<e.length;++h){t[h*4]=o(e[h]+.5);let u=h+41&511,f=Math.floor(h/512)+173&511;t[h*4+1]=o(e[f*512+u]+.5),t[h*4+2]=o(s()),t[h*4+3]=o(s())}let l=new Gt(t,512,512);return l.wrapS=l.wrapT=Pt,l.magFilter=vt,l.minFilter=Dt,l.generateMipmaps=!0,l.needsUpdate=!0,l}var Sv=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,wv=`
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
`;function Ml(n){let e={weather:{value:Ev()},seconds:{value:0}},t=new Re(new gt(2,2),new Mt({uniforms:e,vertexShader:Sv,fragmentShader:wv,depthWrite:!1}));return t.name="Orbital sunrise",t.frustumCulled=!1,t.renderOrder=1e3,n.add(t),{update(i){Number.isFinite(i)&&(e.seconds.value=i)}}}function bt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new je,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=zf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let g=zf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function zf(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ht(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let y=h.getComponent(f,g);a.setComponent(f+u,g,y)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Xi=Math.PI*2,Gr=461329,ta=1579814,uu=662328,bl=1127786,pn=15115087,fi=16764291,di=9391138,ea=4275002,El=2301730,na=15125937;function Zs(n){let e=new Map;function t(c,l,h,u=0,f=0,d=0){let g=h.index?h.toNonIndexed():h;g.translate(u,f,d);let y=g.attributes.position,m=new Ce(l),p=new Float32Array(y.count*3),v=new Float32Array(y.count*2);for(let E=0;E<y.count;E++)m.toArray(p,3*E),v[E*2]=(y.getX(E)+y.getZ(E)*.38)/95,v[E*2+1]=(y.getY(E)+y.getZ(E)*.19)/95;g.setAttribute("color",new ht(p,3)),g.setAttribute("uv",new ht(v,2)),e.has(c)||e.set(c,[]),e.get(c).push(g)}function i(c,l,h,u,f,d){let g=new Lt(h.map(([y,m])=>new ae(y,m)));t(c,l,new en(g,{depth:f,bevelEnabled:d>0,bevelSegments:3,bevelThickness:d,bevelSize:d}),0,0,u-f-d)}function s(c,l,h,u,f=8){let d=new Cn(h.map(g=>new z(...g)));t(c,l,new li(d,(h.length-1)*5,u,f))}function r(c,l,h,u,f,d,g,y=d,m=40){let p=new Ct(d,y,g,m).rotateX(Math.PI/2);t(c,l,p,h,u,f-g/2)}function o(c,l,h,u,f,d,g){t(c,l,new Xt(d,g,8,d>25?56:28),h,u,f)}function a(c=!1){for(let[l,h]of e){let u=bt(h),f=new Re(u,l);if(n.add(f),c){let d=f.clone();d.scale.x=-1,n.add(d)}}e.clear()}return{cast:t,plate:i,wire:s,disc:r,rim:o,finish:a}}function kf(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)throw new Error("Cockpit instruments require Canvas 2D.");e(i);let s=new Rn(t);return s.colorSpace=wt,s.anisotropy=4,s}function Tv(){let n=kf(256,t=>{let i=t.createImageData(256,256),s=314;for(let r=0;r<i.data.length;r+=4){s=Math.imul(s,1664525)+1013904223>>>0;let o=209+(s>>>27)+((r/4+(r>>10))%5<2?15:0);i.data[r]=i.data[r+1]=i.data[r+2]=o,i.data[r+3]=255}t.putImageData(i,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let r=0;r<=256;r+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*Xi/16,l=a%2?22:32;t.lineTo(r+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});n.wrapS=n.wrapT=Pt;let e=(t,i,s)=>new it({vertexColors:!0,metalness:t,roughness:i,...s});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:n}),glove:e(.05,.71,{map:n,bumpMap:n,bumpScale:.0011}),edge:new yt({vertexColors:!0,color:new Ce(1.6,1.6,1.6)}),lamp:new yt({vertexColors:!0})}}function Vf(n,e,t,i,s,r,o){for(let a=0;a<2;a++){let c=[];for(let h=0;h<8;h++){let u=h*Xi/8,f=u+(a?1:-1)*Xi/16,d=r*(h%2?.74:1),g=[d*Math.cos(u),d*Math.sin(u),0],y=[r*.29*Math.cos(f),r*.29*Math.sin(f),.4];c.push(0,0,r*.26,...a?g:y,...a?y:g)}let l=new je;l.setAttribute("position",new Ee(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),n.cast(e,a?fi:pn,l,t,i,s)}}function Av(n,{metal:e,shell:t,edge:i}){let s=Zs(n),r=y=>[...y.slice(1).reverse().map(([m,p])=>[-m,p]),...y],o=y=>new Ds(r(y).map(([m,p])=>new ae(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[y,m,p,v]of[[a,-27,uu,7],[c,-15,na,7]]){let E=o(y);s.plate(t,p,[...E,[-E[0][0],-1500],[E[0][0],-1500]],m,16,v)}let h=o(c).map(([y,m])=>[y*.944,m-12]);s.plate(t,ta,[...h,[980,-1300],[-980,-1300]],0,21,5);let u=o(l).map(([y,m])=>[y*.94,m-3]);s.plate(t,395535,[...u,[840,-1250],[-840,-1250]],6,10,3);for(let[y,m,p,v,E,x]of[[a,0,-22,10,Gr,t],[a,4,-14,2.7,fi,e],[a,6,-12,.95,9951231,i],[a,-5,-13,2.3,di,e],[c,3,-9,3.4,pn,e],[c,5,-7,1.25,fi,e],[l,4,6,4,ta,e],[l,0,9,1.1,di,e]])s.wire(x,E,r(y).map(([_,b])=>[_,b+m,p]),v);s.wire(e,pn,r(c).map(([y,m])=>[.944*y,m-12,2]),2.4),s.finish();let f=Zs(n),d=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];f.plate(t,uu,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[y,m,p,v,E]of[[24,-29,25,ta,t],[15,-14,13,di,e],[10,-8,8,na,t],[1,-5,3,fi,e],[0,-2,1,10344186,i],[20,-4,2,pn,e],[39,-9,4,di,e]])f.wire(E,v,d.map(([x,_],b)=>[x+y*Math.min(1,b/3),_,m-(b===0?32:0)]),p);f.wire(e,di,g.map(([y,m])=>[y+18,m,-17]),12),f.wire(e,fi,g.map(([y,m])=>[y+16,m,-6]),3),f.wire(e,pn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),f.disc(e,pn,702,-71,0,4,8,5,12),f.finish(!0)}function Hf(n){let e=n==="attitude",t=n==="trim",i=kf(512,s=>{s.translate(256,256);let r=s.createRadialGradient(0,0,3,0,0,256);if(r.addColorStop(0,e?"#ffc36a":"#20334a"),r.addColorStop(.24,e?"#6ab6e0":"#182c44"),r.addColorStop(.7,e?"#17497d":"#101929"),r.addColorStop(1,"#03050a"),s.fillStyle=r,s.fillRect(-256,-256,512,512),e){let c=s.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),s.fillStyle=c,s.fillRect(-256,0,512,256),s.fillStyle="#ffc466",s.fillRect(-256,-4,512,8),s.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let h=l%2?34:74;s.fillRect(-h/2,52*l,h,3)}}if(t){s.strokeStyle="#ffab40",s.lineWidth=17,s.shadowBlur=20,s.shadowColor="#fa661c",s.beginPath(),s.arc(0,6,148,Math.PI,Xi),s.stroke(),s.fillStyle="#ffcc74",s.fillRect(-208,5,416,9),s.beginPath(),s.moveTo(0,24),s.lineTo(-48,122),s.lineTo(0,99),s.lineTo(48,122),s.fill();return}let o=e?36:60;s.textAlign="center",s.textBaseline="middle",s.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*Xi/o,h=c%(e?3:5)===0;!e&&c>25&&c<35||(s.fillStyle=h?"#ffd486":"#d99b50",s.save(),s.rotate(l),s.fillRect(h?-3:-1.5,-238,h?6:3,h?31:13),s.restore(),!e&&h&&s.fillText(String((c+25)%60/5*(n==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(s.font="bold 26px monospace",s.fillStyle="#e0ad66",s.fillText(n==="brake"?"BRK %":"G",0,126));let a=s.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),s.fillStyle=a,s.fillRect(-256,-256,512,512)});return new yt({map:i,color:new Ce(1.65,1.65,1.65)})}function Rv(n,{metal:e,shell:t,edge:i,lamp:s}){let r=Zs(n),o=Hf("trim");function a(p,v,E,x){r.disc(t,Gr,v,E,7,x+7,9,x+10),r.disc(e,di,v,E,12,x+4,6,x+7),r.rim(e,fi,v,E,12,x+3,2.3),r.rim(e,Gr,v,E,13,x,1.55);let _=new Re(new ki(x,64),p==="trim"?o:Hf(p));return _.position.set(v,E,12.5),n.add(_),_}let c=a("attitude",0,-206,61);r.wire(i,16297536,[[-55,-206,14],[55,-206,14]],1.45),r.plate(i,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),r.plate(e,pn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),h=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let v of[76,217])for(let E of[v===76?-155:-172,-265])r.disc(e,di,p*v,E,5,4.3,5,5,12),r.disc(e,Gr,p*v,E,5.4,2,1,2,6)}r.finish();let u=new at,f=Zs(u);f.plate(i,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),f.disc(e,fi,0,0,4,4,3,5,16),f.finish();let d=u.clone();u.position.copy(l.position),d.position.copy(h.position),n.add(u,d);let g=Zs(n),y=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,di,y,12,18,5),g.plate(e,fi,y,14,5,3),g.plate(t,ta,y,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,pn,m,12,16,5),g.plate(t,bl,m,14,4,2);for(let p=0;p<3;p++){let v=364+28*p;g.disc(e,Gr,v,-313,19,12,4,13,24),g.rim(e,pn,v,-313,19,9.5,1.8),g.cast(s,16777215,new tn(8,16,10).scale(1,1,.49),v,-313,19)}for(let[p,v,E]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,Gr,p,v,E+2,20,3,21),g.disc(e,di,p,v,E+12,16,10,18);for(let x=0;x<20;x++){let _=Xi*x/20;g.cast(e,pn,new nt(1.6,1.6,9).rotateZ(_),p+16.6*Math.cos(_),v+16.6*Math.sin(_),E+7)}g.rim(e,fi,p,v,E+12,15.5,1.4),g.disc(e,pn,p,v,E+12.5,14.3,2),g.wire(e,di,[[p-5,v+12,E+13],[p-2,v+5,E+13]],1)}return g.finish(!0),{needle:u,second:d,horizon:c}}function Cv(n,{glove:e,metal:t}){let i=new z(278,42,10),s=new z(.61,-.51,.67).normalize(),r=new z(-.46,.65,.86).projectOnPlane(s).normalize(),o=new z().crossVectors(s,r),a=new Xe().makeBasis(o,s,r).setPosition(i),c=(m,p,v=0)=>new z(Math.sin(v)*p,m,Math.cos(v)*p).applyMatrix4(a);function l(m,p,v,E=0,x=Xi){let _=v.map(([A,R])=>new ae(R,A)),b=new ci(_,Math.ceil(32*x/Xi),E,x);n.cast(m,p,b.applyMatrix4(a))}let h=(m,p,v)=>n.wire(t,pn,m.map(([E,x])=>c(E,x,p).toArray()),v,6);l(e,ea,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let f=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,na,f,-.44,.97);for(let m of[-.44,.53])h(f,m,1.25);l(e,na,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,uu,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])l(t,pn,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let d=c(103,50.5);Vf(n,t,d.x,d.y,d.z,14,new nn().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,g);for(let m of[-.4,-.32])h(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,v=213+m*4,E=[12.8,13,12.2,10.5][m],x=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[v+5,p-1,-22],[v,p-4,-7],[v+4,p-8,7]];n.wire(e,El,x,E,12),n.cast(e,ea,new tn(E,12,8).scale(1,.98,1.2),...x[5]),n.wire(e,ea,x.slice(1,5),E+.7,10)}let y=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];n.wire(e,El,y,16,14),n.wire(e,ea,y.slice(1,4),17.2,14),n.cast(e,ea,new tn(15.9,16,12),...y[4]),n.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function Iv(n,e){let{shell:t,glove:i,metal:s}=e,r=Zs(n);r.plate(t,ta,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),r.disc(s,di,0,0,7,59,41,56),r.disc(t,bl,0,0,21,51,15,60),r.rim(s,pn,0,0,21,48.5,4.4),r.disc(i,El,0,0,22,44,6),r.rim(s,fi,0,0,22,43,1.3),Vf(r,s,0,0,23,32),r.finish();let o=Zs(n),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(i,El,a,2,20,9),o.plate(s,pn,a,8,5,5),o.plate(t,bl,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(s,pn,c,13,3,3),o.plate(i,7558212,c,15,3,1),o.wire(i,na,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(s,fi,new tn(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,bl,new tn(20,24,12).scale(1,.42,.76),234,98,-2),Cv(o,e),o.finish(!0)}function Gf(n){let e=new at;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new at;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let i=Tv();Av(e,i);let s=Rv(e,i);Iv(t,i),n.add(e);function r(o,a,c){let l=lt.clamp(a,-1,1);t.rotation.z=-.245*l,s.horizon.rotation.z=.38*l,s.needle.rotation.z=(c?-1:1)*Xi*25/60,s.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?i.lamp.color.setRGB(5.6,2.25,.32):i.lamp.color.setRGB(.95,.23,.012)}return r(0,0,!1),{update:r}}var Wr=Math.PI*2,sa=(n,e,t)=>new z(n,e,t),qi=(n,e=.54,t=.31)=>new it({color:n,metalness:e,roughness:t}),ia=n=>new yt({color:n,toneMapped:!1}),du=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function ra(n,e){let t=e<.5?0:3,i=e*2-t/3,s=1-i;return s*s*s*n[t]+3*s*i*(s*n[t+1]+i*n[t+2])+i*i*i*n[t+3]}function Pv(n,e,t){let[i,s,r]=du[e],o=[],a=[],c=[],l=[],h=t?[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0]:Array.from({length:11},(y,m)=>m/10),u=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053],f=t?24:40,d=h.length-1;for(let y=0;y<=f;y++){let m=y/f,p=ra(i,m),v=ra(s,m),E=ra(r,m),x=-.155-.042*e-.115*Math.sin(m*Math.PI)+.235*m*m;for(let _=0;_<=d;_++){let b=h[_],A=_>10?-.16:.24,R=(v-E)*(A*Math.sin(Math.PI*b)-.11*b);t&&new Ce(u[_]).toArray(l,l.length);let T=o.length/3;if(o.push(n*p,lt.lerp(v,E,b),x+R),a.push(m,b),y<f&&_<d){let S=T+d+1;c.push(T,T+1,S,S,T+1,S+1)}}}let g=new je;return g.setAttribute("position",new Ee(o,3)),g.setAttribute("uv",new Ee(a,2)),t&&g.setAttribute("color",new Ee(l,3)),g.setIndex(c),g.computeVertexNormals(),g}function Lv(){return new Mt({transparent:!0,depthWrite:!1,side:un,forceSinglePass:!0,vertexShader:`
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
      }`})}function Dv(n,e,t,i){let o=[0,.015,.035,.09,.47,.85,.97,1],a=[2169888,16171393,10717554,5392726,9993833,11834488,6706509,1580843],c=new ht(new Float32Array(120*o.length*3),3);c.setUsage(jo);let l=[],h=[];for(let y=0;y<8;y++)for(let m=0;m<=14;m++)for(let p=0;p<o.length;p++){let v=l.length/3,E=v+o.length,x=new Ce(a[p]).multiplyScalar(.62+.38*Math.sin(Math.PI*m/14));l.push(x.r,x.g,x.b),m<14&&p<o.length-1&&h.push(v,E,v+1,v+1,E,E+1)}let u=new je;u.setIndex(h),u.setAttribute("position",c),u.setAttribute("color",new Ee(l,3)),u.boundingSphere=new Mi(sa(0,0,0),.36);let f=qi(16777215,.61,.37);f.side=un,f.vertexColors=!0;let d=new Re(u,f);d.position.set(e,t,.099),n.add(d);let g=0;return(y,m)=>{if(g===y)return;g=!g||Math.abs(y-g)<3e-4?y:lt.lerp(g,y,m);let p=0;for(let v=0;v<8;v++)for(let E=0;E<=14;E++){let x=lt.lerp(g,.34,E/14),_=i*(2.5*(x-g)+.65*(x-.34));for(let b of o){let A=_+(v+b)*Wr/8;c.setXYZ(p++,x*Math.cos(A),x*Math.sin(A),.026*x*Math.sin(b*Math.PI))}}c.needsUpdate=!0,u.computeVertexNormals()}}function Uv(){let n=[];for(let e of[-1,1])du.forEach(([t,i],s)=>{let r=s<3?3:2;for(let o=0;o<r;o++){let a=.5+.44*(r===1?1:o/(r-1)),c=-.155-.042*s-.115*Math.sin(a*Math.PI)+.235*a*a;n.push({x:e*ra(t,a),y:ra(i,a),z:c-1.6,sign:e,feather:s,t:a})}});return n}function Sl(n,{exterior:e=!1}={}){let t=new at;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,n.add(t);let i=qi(15050586,.64,.25),s=qi(16766352,.57,.24),r=qi(861258,.38),o=qi(730197,.29,.23),a=e?new it({vertexColors:!0,side:un,metalness:.39,roughness:.3}):Lv(),c=qi(11033639,.64,.27),l=qi(2372426),h=qi(530216),u=qi(12364945,.45),f=ia(9304319),d=ia(16759637),g=ia(4959187),y=new Map;function m(S,M,w,C,P,I=0,L=0){M.rotateX(L).rotateZ(I).translate(w,C,P),y.has(S)||y.set(S,[]),M.index||M.setIndex(Array.from({length:M.attributes.position.count},(N,D)=>D)),y.get(S).push(M)}let p=(S,M,w,C,...P)=>m(S,new nt(M,w,C),...P),v=(S,M,w,C,P,I,L=!1)=>m(S,new Xt(M,w,6,M>.5?96:M>.2?64:20),C,P,I,0,L?Math.PI/2:0),E=(S,M,w,C)=>m(S,new Ct(M,M,w,128),0,C,0);function x(S,M,w){let C=new Cn(M);m(S,new li(C,Math.max(4,M.length),w,5,!1),0,0,0)}function _(S,M,w,C,P){m(S,new en(M,{depth:C,bevelEnabled:P>0,bevelSegments:2,bevelThickness:P,bevelSize:P}),0,0,w)}if(!e){E(h,1.6,.085,.0425),E(i,1.571,.025,.095),E(l,1.54,.188,.201),E(i,1.552,.035,.311),E(r,1.523,.045,.35),E(h,1.42,.045,.369),E(l,1.025,.016,.397);for(let[M,w,C,P]of[[1.581,.009,.083,d],[1.539,.012,.26,h],[1.493,.011,.373,s],[1.387,.008,.392,i],[1.05,.012,.393,g],[.97,.009,.406,i],[.72,.016,.406,f],[.66,.006,.406,g],[.26,.012,.406,i]])v(P,M,w,0,C,0,!0);for(let M=0;M<64;M++){let w=Wr*M/64,C=Math.sin(w),P=Math.cos(w),I=new nt(.018,.008,M%4?.05:.175);m(M%4?l:i,I.rotateY(w),C*1.245,.393,P*1.245),!(M%4)&&(m(h,new nt(.29,.122,.035).rotateY(w),C*1.54,.184,P*1.54),m(d,new nt(.21,.028,.015).rotateY(w),C*1.56,.183,P*1.56))}E(r,.21,.044,.426),v(f,.144,.01,0,.45,0,!0),m(f,new Ct(.007,.025,.185,16),0,.539,0);let S=ia(7659519);S.transparent=!0,S.depthWrite=!1,S.opacity=.33,m(S,new Ct(.004,.012,.632,12),0,.91,0),v(f,.974,.008,0,.417,0,!0),v(g,.484,.005,0,.419,0,!0),v(c,1.538,.014,0,.28,0,!0),v(s,1.52,.009,0,.365,0,!0)}function b(S,M,w,C,P=.004){let I=new Lt(M.map(([L,N])=>new ae(L,N)));I.closePath(),_(S,I,w,C,P)}b(l,[[0,1.212],[-.175,1.83],[-.126,2.213],[.126,2.213],[.175,1.83]],-.155,.208,.01),b(i,[[0,1.212],[-.122,1.827],[-.107,2.223],[.107,2.223],[.122,1.827]],.058,.076,.009),b(h,[[0,1.317],[-.069,1.801],[.069,1.801]],.137,.015),b(c,[[0,1.766],[-.126,1.826],[-.11,2.215],[.11,2.215],[.126,1.826]],.14,.034),b(s,[[0,1.791],[-.094,1.833],[-.092,2.221],[.092,2.221],[.094,1.833]],.17,.017),b(o,[[0,1.823],[-.073,1.849],[-.073,2.202],[.073,2.202],[.073,1.849]],.188,.016);for(let S of[-1,1]){b(S<0?u:l,[[0,1.27],[S*.045,1.782],[0,1.756]],.15,.014);for(let M=0;M<4;M++){let w=1.889+M*.084;x(M%2?i:s,[sa(0,w-.044,.213),sa(S*.052,w,.213),sa(0,w+.044,.213)],.005),p(i,.062,.006,.009,S*.041,w,.212,S*.81)}}p(s,.008,.34,.009,0,2.016,.214);let A=[];for(let S of[-1,1]){let D=function(W,K,V,X,ne,le){let he=[[K,X+le],[K+le,X],[V-le,X],[V,X+le],[V,ne-le],[V-le,ne],[K+le,ne],[K,ne-le],[K,X+le]].map(([me,De])=>new ae(me,De));m(W,new ci(he,72),M,w,0,0,Math.PI/2)};for(let W=du.length-1;W>=0;W--)m(a,Pv(S,W,e),0,0,0);let M=S*.732,w=2.511,C=Math.atan(.57)*S,P=W=>1.867+.57*W,I=(W,K,...V)=>b(W,K.map(([X,ne])=>[S*X,ne]),...V);I(l,[[.084,1.878],[.084,2.175],[.38,2.312],[.619,2.138],[.266,1.864]],-.14,.16),I(c,[[.13,2.008],[.13,2.174],[.38,2.276],[.422,2.172]],.026,.027),I(u,[[.146,2.038],[.146,2.16],[.37,2.253],[.395,2.176]],.054,.012),p(i,.17,.068,.03,S*.267,2.17,.077,S*.384),p(h,.153,.05,.012,S*.267,2.17,.096,S*.384);for(let W=-3;W<=3;W++){let K=.267+W*.019;p(s,.005,.044,.006,S*K,2.17+(K-.267)*.404,.105,-S*.36)}let L=ia(8843263),N=(W,K,V,X,ne=0)=>p(W,1.712,K,V,.84*S,P(.84)+ne,X,C);N(h,.145,.098,-.038),N(c,.119,.029,.022),N(l,.096,.022,.046),N(r,.06,.01,.061),N(L,.025,.01,.071),N(s,.009,.013,.042,-.065);for(let W of[.263,.342,1.2,1.285])p(i,.028,.172,.103,S*W,P(W),-.034,C);for(let W of[-1,1]){let K=M+W*.395;I(l,[[.335,2.538],[.387,2.528],[.481,2.184],[.367,2.157]].map(([X,ne])=>[.732+W*S*X,ne]),-.102,.202),p(s,.018,.326,.013,K+W*.008,w-.17,.108,W*.205);let V=(X,ne,le,he)=>m(X,new Ct(ne,ne,le,24),K,w,he,0,Math.PI/2);V(c,.065,.263,.012),V(s,.053,.012,.151),V(l,.044,.014,.166),V(i,.026,.011,.18),v(s,.024,.004,K,w,.187)}D(l,.314,.399,-.125,.105,.012),D(i,.305,.41,.104,.153,.008),D(o,.319,.385,.15,.174,.005),v(s,.402,.009,M,w,.154),v(c,.394,.008,M,w,.151),v(s,.385,.005,M,w,.171),v(i,.396,.013,M,w,-.113),v(s,.315,.007,M,w,.165),v(c,.313,.009,M,w,-.081);for(let W=0;W<16;W++){let K=Wr*W/16,V=(me,De)=>[M+Math.cos(me)*De,w+Math.sin(me)*De];p(i,.026,.031,.203,...V(K,.397),-.004,K),p(c,.014,.013,.19,...V(K,.412),-.004,K);let X=[];for(let me=0;me<=8;me++){let De=me/8;X.push(sa(...V(K+De*Wr/16,.347+.022*Math.sin(Math.PI*De)),.177))}if(x(i,X,.0026),W%2)continue;let[ne,le]=V(K,.349),he=[];for(let me=0;me<16;me++){let De=K+me*Wr/16,O=me%2?.012:.024;he.push([ne+O*Math.cos(De),le+O*Math.sin(De)])}b(s,he,.177,.005,0),p(o,.014,.014,.007,ne,le,.185,K+Wr/8)}let H=1.471,k=P(H);p(h,.424,.207,.187,H*S,k,.022,C),p(i,.406,.192,.025,H*S,k,.129,C),p(l,.383,.164,.025,H*S,k,.148,C);for(let W of[-1,1]){let K=W*.205;p(s,.022,.206,.176,H*S+K*Math.cos(C),k+K*Math.sin(C),.097,C)}let G=[];for(let W=0;W<3;W++){let K=(W-1)*.123,V=H*S+K*Math.cos(C),X=k+K*Math.sin(C);if(p(h,.11,.139,.014,V,X,.166,C),W===2)continue;let ne=new at;ne.position.set(V,X,.185),ne.rotation.z=C;let le=new Re(new nt(.103,.129,.014),f);ne.add(le);let he=[[[0,0,2,6],[2,6,4,0],[1,2,3,2]],[[0,0,0,6],[0,6,3,6],[3,6,4,5],[4,5,4,4],[4,4,3,3],[3,3,0,3],[3,3,4,2],[4,2,4,1],[4,1,3,0],[3,0,0,0]]][W].map(([me,De,O,ce])=>new nt(.013*Math.hypot(O-me,ce-De)+.01,.012,.006).rotateZ(Math.atan2(ce-De,O-me)).translate((me+O-4)*.0065,(De+ce-6)*.0065,.01));ne.add(new Re(bt(he),h)),t.add(ne),ne.visible=!1,G.push(ne)}p(i,.274,.092,.09,M,w-.395,.155);for(let W of[-.078,0,.078])p(i,.009,.049,.009,M+W,w-.395,.22);p(h,.25,.069,.024,M,w-.395,.209);let $=new Re(new nt(.08,.057,.026),s);$.position.set(M,w-.395,.23),t.add($);let j=new Re(new nt(.078,.044,.013),f);j.rotation.z=C,t.add(j),A.push({stamps:G,counter:$,pulse:j,track:L,sign:S,x:M,railY:P,iris:Dv(t,M,w,S)})}for(let[S,M]of y){let w=bt(M);t.add(new Re(w,S));for(let C of M)C.dispose()}y.clear();let R=-1;function T(S,M,w){let C=R<0?1:1-Math.exp(-13*Math.max(0,S-R));R=S;let P=M.scene,I=P==="gate"||P==="trace"||P==="proof";for(let L=0;L<2;L++){let N=A[L],D=I?w?.[L]:null,H="",k="",G=!1,$=!1;D?(k=D.slot,(D.receipt==="A"||D.receipt==="B")&&(H=D.receipt),G=D.receipt==="Empty"||/denied|blocked|suppressed/.test(D.label),$=D.label==="B released"):P==="pair"||P==="extra"?(G=P==="extra"&&L===1,H="AB"):P==="queue"||P==="contain"?k="A":P==="comparison"?(G=L===1&&M.choice==="WITHDRAW",G||(H="A")):P==="outcome"?(k="A",G=M.policy==="SHUTDOWN",G||(H="A")):P==="solved"&&(H="B",k="B"),N.iris(G?.003:k==="A"&&!H?.145:.302,C),N.counter.position.x=N.x+(k==="A"?-.078:k==="B"?.078:0),N.track.color.setHex(G?16753477:k==="A"&&!H?16174726:8843263),N.pulse.visible=$;let j=.185+S*.83%1*1.128;N.pulse.position.set(j*N.sign,N.railY(j),.084);for(let W=0;W<N.stamps.length;W++)N.stamps[W].visible=H.includes("AB"[W])}}return T(0,{scene:"deck"}),{update:T,perches:e?[]:Uv()}}var Xr=[-1,1],fs=(n,e=.54,t=.33)=>new it({color:n,metalness:e,roughness:t}),fu=(n,e)=>new yt({color:new Ce(n).multiplyScalar(e)});function Fv(n){let e=new Map;function t(o,a,c=0,l=0,h=0,u=0){u&&a.rotateZ(u),a.translate(c,l,h),e.has(o)||e.set(o,[]),e.get(o).push(a)}function i(){for(let[o,a]of e){let c=new je,l=a.reduce((p,v)=>p+v.attributes.position.count,0),h=a.reduce((p,v)=>p+(v.index?.count??v.attributes.position.count),0),u=l>65535?new Uint32Array(h):new Uint16Array(h),f=new Float32Array(l*3),d=new Float32Array(l*3),g=new Float32Array(l*2),y=0,m=0;for(let p of a){f.set(p.attributes.position.array,3*y),d.set(p.attributes.normal.array,3*y),g.set(p.attributes.uv.array,2*y);let v=p.index?.count??p.attributes.position.count;for(let E=0;E<v;E++)u[m++]=y+(p.index?p.index.array[E]:E);y+=p.attributes.position.count,p.dispose()}c.setIndex(new ht(u,1)),c.setAttribute("position",new ht(f,3)),c.setAttribute("normal",new ht(d,3)),c.setAttribute("uv",new ht(g,2)),n.add(new Re(c,o))}e.clear()}function s(o,a,c,l,...h){t(o,new nt(a,c,l),...h)}function r(o,a,c,l,h){t(o,new en(a,{depth:l,bevelEnabled:h>0,bevelSize:h,bevelThickness:h,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:s,relief:r,finish:i}}function Nv(){let e=new Uint8Array(65536),t=673;function i(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*i();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*i()+a,e[l+1]=182+a+37*i()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let s=new Gt(e,128,128);s.magFilter=vt,s.minFilter=Dt,s.wrapS=s.wrapT=Pt,s.generateMipmaps=!0,s.needsUpdate=!0;let r=fs(3424597,.48,.5);return r.bumpMap=r.roughnessMap=s,r.bumpScale=.018,r}function wl(n,e){let t=new Lt;function i([s,r,o,a,c,l],h){let u=h?1:-1;h?t.lineTo(u*s,-3.06):t.moveTo(u*s,-3.06),t.lineTo(u*r,-.28),t.quadraticCurveTo(u*o,.59,u*a,1.05),t.lineTo(u*c,l-.16),t.quadraticCurveTo(u*(c-.28),l,u*(c-.65),l),t.lineTo(-u*(c-.65),l),t.quadraticCurveTo(-u*(c-.28),l,-u*c,l-.16),t.lineTo(-u*a,1.05),t.quadraticCurveTo(-u*o,.59,-u*r,-.28),t.lineTo(-u*s,-3.06)}return i(n,!1),i(e,!0),t.closePath(),t}function Bv(n){let e=new Lt,t=s=>Array.from({length:16},(r,o)=>{let a=(o+1)*Math.PI/8,c=o%2?s*.76537:s;return new ae(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(n)),e.closePath();let i=new ai(t(n*.84).reverse());return i.closePath(),e.holes.push(i),e}function Wf(n){let e=new at;e.name="Simurgh \u2022 inbound berth",n.add(e);let{add:t,box:i,relief:s,finish:r}=Fv(e),o=fs(330774,.28,.64),a=fs(1516340),c=fs(2372426,.49,.39),l=Nv(),h=fs(730712,.42,.25),u=fs(14722140,.68,.25),f=fs(9589549,.61),d=fs(15128506,.28),g=fu(16756048,4.7),y=fu(16750142,1.55),m=fu(7333631,1.65),p=M=>new Lt(M.map(([w,C])=>new ae(w,C))),v=M=>[8+M,8+M,8+M,7.28+M,2.4+M*.32,4+M],E=M=>[10.94+M,10.16+M,9.93+M,9.45+M,6.6+M,5.11+M],x=(M,w,C,P,I,L,N)=>s(M,wl(w(C),w(P)),I,L,N),_=new at;_.name="Simurgh \u2022 exterior twin receivers",_.scale.set(15.8,12.9,15.8),_.position.set(0,-19.35,3.28),e.add(_),Sl(_,{exterior:!0}),s(a,wl(v(.75),E(.2)),-.85,21.3,.07),s(l,wl(v(.21),E(.04)),.05,.98,.055),s(a,wl(v(.37),E(-.28)),.13,.12,.034),x(f,E,-.17,-.052,.147,.095,.017),x(u,v,.2,.32,.157,.2,.019),x(o,v,.01,.18,.11,1.05,.01),x(y,v,.055,.094,.133,.055,.007);for(let M=0;M<5;M++){let w=-1.46-3.34*M;x(c,v,.03,.85,w,.48,.044),x(f,v,.01,.27,w+.056,.5,.018),x(g,v,.068,.151,w+.082,.19,.01),x(u,v,.6,.66,w+.049,.08,.009);for(let C of Xr)i(a,.98,.52,.89,C*8.31,-2.74,w-.28),i(l,.67,.18,.91,C*8.23,-2.42,w-.28),i(g,.28,.064,.08,C*8.23,-2.7,w+.19)}for(let M of[.21,-4.62,-11.3]){i(h,4.13,.85,.21,0,4.49,M);for(let w of[4.076,4.897])i(u,4.2,.053,.09,0,w,M+.12);for(let w=-2;w<=2;w++){let C=w===0?.67:.46,P=new en(Bv(C),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(u,P,w*.799,4.49,M+.13),i(w?l:y,.185,.185,.056,w*.799,4.49,M+.12,Math.PI/4)}}i(o,31,1.65,26.8,0,-3.98,-11.9),i(c,24.7,.51,27.8,0,-3.34,-11.7),i(u,24.76,.074,.12,0,-3.32,2.24),i(c,22.8,1.38,15.25,0,5.64,-14.7);for(let M of Xr){let w=(P,I,L,N,D)=>s(P,p(I.map(([H,k])=>[M*H,k])),L,N,D),C=(P,I,L,N,D,H,k,G=0)=>i(P,I,L,N,D*M,H,k,G*M);w(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),w(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),w(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),w(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),w(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),C(c,9.7,.53,23.1,14.05,-3.18,-10.67),C(u,9.85,.072,.11,14.05,-3.04,.95),C(f,20.2,.089,.17,27.01,-1.25,-3.58,-.043),C(l,7.9,.43,.49,12.81,2.33,-.79),C(o,6.7,.61,.23,13.25,1.31,-.86),C(u,6.73,.042,.09,13.25,1.04,-.72);for(let P=0;P<18;P++){let I=10.35+.34*P;C(P%4===0?y:g,.262,.173,.09,I,1.31,-.73),P%3===0&&C(l,.113,3.82,.22,I,-1.07,-.83),P%5!==0&&C(P%3?y:g,.166,.2,.08,I+.17,-2.45,-.76)}for(let P=0;P<40;P++){let I=18.4+.46*P,L=.41-.093*(I-18.4);P%9!==0&&C(P%5?y:g,.35,.108,.09,I,L,-3.62,-.093)}for(let P=0;P<8;P++){C(l,.37,2.36-.155*P,.54,19.25+P*2.11,-2.02,-4,-.21),C(a,.24,3.15,.36,7.43+P*.84,4.04,-3.04,.22);for(let I=0;I<2;I++)C((P+I)%3?g:y,.246,.168,.13,7.73+P*.84-I*.16,3.15+I*.78,-2.96)}w(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),C(f,2.45,.08,.31,10.11,-2.33,.57);for(let P of[9.62,10.15,10.68])C(g,.197,.126,.048,P,-2.66,.68);for(let P=0;P<5;P++){let I=9.99-.226*P,L=-1.95+.617*P;t(u,new Ct(.078,.084,.09,8).rotateX(Math.PI/2),M*I,L,.191),C(o,.088,.019,.027,I,L,.245,.57)}}i(o,19.6,8,.41,0,.5,-16.205);for(let M=-15;M<=15;M++){let w=.53*M;i(a,.45,7.1,.091,w,.52,-15.91),M%4===0&&i(f,.043,7.1,.057,w,.52,-15.83)}for(let[M,w,C,P]of[[o,3.21,.14,-2.93],[u,3.12,.058,-2.838],[c,3.03,.21,-2.72],[y,2.95,.038,-2.61],[h,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(M,new Ct(w,w,C,64),0,P,-12.4);for(let M of Xr){i(l,.255,.81,.6,M*.92,-2.11,-12.39,M*.21);for(let w=0;w<2;w++){let C=-1.025-w*.32,P=M*(2.83-w*.17),I=new Lt;I.moveTo(0,-1.98),I.bezierCurveTo(.24*M,C+.26,1.87*M,C-.98,P,C),I.bezierCurveTo(2.07*M,C-.99,.45*M,-1.47,0,-1.98),I.closePath(),s(u,I,-11.96-w*.26,.94,.051),s(d,I,-11.9-w*.26,.075,.015)}i(m,.69,.046,.12,M*.97,-1.805,-11.96)}t(h,new tn(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),s(u,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),s(h,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),i(o,16,.56,54,0,-3.36,11);for(let M=0;M<27;M++){let w=-15+M*2;for(let C=0;C<8;C++)i(l,1.983,.085,1.981,C*2-7,-3.0425,w);for(let C of Xr){let P=C*7.69;i(a,.61,.181,1.983,P,-2.936,w),i(u,.09,.033,1.974,C*7.45,-2.842,w),i(y,.113,.071,.344,P,-2.829,w),w<0&&(i(c,.85,.47,1.99,P,-2.71,w),i(g,.132,.084,.436,C*7.259,-2.68,w))}}for(let M of Xr){for(let w of[4.08,4.79,6.86])i(f,.046,.02,38,M*w,-2.992,19);i(o,.62,.022,38,M*4.435,-2.991,19),i(u,.129,.045,9.45,M*.56,-2.993,-4.725),i(y,.052,.021,9.45,M*.56,-2.963,-4.725);for(let w=0;w<6;w++)i(c,.57,.26,6.31,M*6.64,-3.58,3.16+6.33*w),i(l,15.9,.17,.21,0,-3.46,2.95+6.32*w+M*.54)}let b=24,A=new Hi(new nt(.424,.074,.781),g,b*2);A.name="Paired approach lights";let R=new Xe;for(let M=0;M<b;M++){let w=(M+.5)*38/b;for(let C of Xr){let P=C*4.435;i(f,.546,.052,.912,P,-2.963,w),A.setMatrixAt(M*2+(C>0?1:0),R.makeTranslation(P,-2.929,w))}}r(),e.add(A);let T=new Ce;function S(M){for(let w=0;w<b;w++){let C=(w/b+M*.56)%1,P=.76+1.65*Math.exp(-260*(C-.5)**2);T.setScalar(P),A.setColorAt(w*2,T),A.setColorAt(w*2+1,T)}A.instanceColor.needsUpdate=!0}return S(0),A.instanceColor.setUsage(jo),{update:S}}var Tl=class extends zi{constructor(){super();let e=new nt;e.deleteAttribute("uv");let t=new it({side:sn}),i=new it,s=new bi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Re(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Hi(e,i,6),a=new Qt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Re(e,qr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Re(e,qr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Re(e,qr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Re(e,qr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Re(e,qr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Re(e,qr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function qr(n){return new Vo({color:0,emissive:16777215,emissiveIntensity:n})}var Yr=class n extends Re{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Vt;let i=this,s=t.color!==void 0?new Ce(t.color):new Ce(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new qn,u=new z,f=new z,d=new z,g=new Xe,y=new z(0,0,-1),m=new ot,p=new z,v=new z,E=new ot,x=new Xe,_=this.camera,b=new Tn(r,o,{samples:l,type:Si}),A=new Mt({name:c.name!==void 0?c.name:"unspecified",uniforms:ml.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=b.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=x,this.material=A,this.onBeforeRender=function(R,T,S){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(S.matrixWorld),g.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),g.extractRotation(S.matrixWorld),y.set(0,0,-1),y.applyMatrix4(g),y.add(d),v.subVectors(f,y),v.reflect(u).negate(),v.add(f),_.position.copy(p),_.up.set(0,1,0),_.up.applyMatrix4(g),_.up.reflect(u),_.lookAt(v),_.far=S.far,_.updateMatrixWorld(),_.projectionMatrix.copy(S.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(_.projectionMatrix),x.multiply(_.matrixWorldInverse),x.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(_.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let w=_.projectionMatrix;E.x=(Math.sign(m.x)+w.elements[8])/w.elements[0],E.y=(Math.sign(m.y)+w.elements[9])/w.elements[5],E.z=-1,E.w=(1+w.elements[10])/w.elements[14],m.multiplyScalar(2/m.dot(E)),w.elements[2]=m.x,w.elements[6]=m.y,w.elements[10]=m.z+1-a,w.elements[14]=m.w,i.visible=!1;let C=R.getRenderTarget(),P=R.xr.enabled,I=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(b),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(T,_),R.xr.enabled=P,R.shadowMap.autoUpdate=I,R.setRenderTarget(C);let L=S.viewport;L!==void 0&&R.state.viewport(L),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),i.material.dispose()}}};Yr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Ov(n){let e=new Yr(new gt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...Yr.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Xo,e.renderOrder=-10,n.add(e),e}var Xf=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function qf(n,e){if(!n.extensions.has("EXT_color_buffer_float"))return null;let t=Ov(e),i=(m=!1)=>new Tn(1,1,{type:Si,depthBuffer:m,samples:m?2:0}),s=i(!0),r=i(),o=i(),a=new Os(-1,1,1,-1,0,1),c=new ae,l=new Mt({vertexShader:Xf,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new ae},extract:{value:!1}},fragmentShader:`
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
      }`}),h=new Mt({vertexShader:Xf,depthTest:!1,depthWrite:!1,uniforms:{source:{value:s.texture},haze:{value:r.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new Re(new gt(2,2),l);u.frustumCulled=!1;function f(){n.getDrawingBufferSize(c),s.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),p=Math.max(1,Math.ceil(c.y/4));r.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function d(m,p,v,E,x){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(v/p.width,E/p.height),l.uniforms.extract.value=x,n.setRenderTarget(p),n.render(u,a)}function g(m,p){if(t.visible=!p,p)return n.render(e,m);n.setRenderTarget(s),n.render(e,m),u.material=l,d(s,r,.35,.35,!0),d(r,o,1.1,0,!1),d(o,r,0,1.1,!1),u.material=h,n.setRenderTarget(null),n.render(u,a)}function y(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,s,r,o,u.geometry,l,h])m.dispose()}return f(),{draw:g,resize:f,dispose:y}}var Yi=Math.PI*2,Yf=(n,e,t)=>new z(n,e,t),Zr=(n,e,t)=>new it({color:n,metalness:e,roughness:t});function zv(){let e=new Uint8Array(65536),t=s=>.5+.37*Math.sin(71*s+1);for(let s=0;s<16384;s++){let r=s%128/16,o=Math.floor(s/128)/16,a=1/0,c=1/0;for(let h=Math.floor(o)-1;h<=Math.floor(o)+1;h++)for(let u=Math.floor(r)-1;u<=Math.floor(r)+1;u++){let f=(u&7)+8*(h&7),d=(u+t(f)-r)**2+(h+t(f+87)-o)**2;d<a?(c=a,a=d):d<c&&(c=d)}let l=255-Math.round(44*Math.max(0,1-18*(c-a)));e.fill(l,4*s,4*s+3),e[4*s+3]=255}let i=new Gt(e,128,128);return i.wrapS=i.wrapT=Pt,i.magFilter=vt,i.minFilter=Dt,i.generateMipmaps=!0,i.needsUpdate=!0,i}function Al(n,e,t,i=!1){let s=[],r=[],o=[];for(let c=0;c<=e;c++)for(let l=0;l<=n;l++){let h=t(l/n,c/e);if(s.push(h.x,h.y,h.z),r.push((h.z-.47*h.x)/162,(h.y+.34*h.x)/162),!l||!c)continue;let u=s.length/3-1,f=u-n-2,d=i?u-1:f+1,g=i?f+1:u-1;o.push(f,d,u,f,u,g)}let a=new je;return a.setAttribute("position",new Ee(s,3)),a.setAttribute("uv",new Ee(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function Zf(n){let e=new at;e.name="Guide \u2022 charging perch",e.position.set(.69,1.38,-.38),e.rotation.y=-.48,e.scale.setScalar(.001);let t=Zr(15114582,.69,.235),i=Zr(10048291,.63,.32),s=Zr(731221,.38,.2),r=Zr(331033,.36,.25),o=Zr(15916995,.14,.265);o.map=zv();let a=Zr(276040,.46,.12);a.emissive.setHex(10553);let c=new yt({color:16753713});c.color.multiplyScalar(3);let l=new yt({color:708077}),h=new Map;function u(_,b){h.has(_)||h.set(_,[]),h.get(_).push(b)}function f(_,b,A=!1){let R=new ci(b.map(([T,S])=>new ae(T,S)),48);A&&R.rotateX(Math.PI/2).translate(0,156,0),u(_,R)}function d(_,b,A){let R=Array.from({length:A+1},(T,S)=>_(S/A));u(t,new li(new Cn(R),A,b,5))}f(r,[[154,0],[154,7],[146,11],[121,29],[113,34],[0,34]]),f(i,[[151,5],[151,10],[147,26],[141,31],[129,31]]),f(t,[[152,6],[153,8],[151,11],[148,11]]),f(t,[[147,25],[146,29],[139,33],[130,33],[129,30]]),f(t,[[117,33],[115,36],[111,36],[109,33]]),f(i,[[85,33],[81,45],[73,49],[68,58],[0,58]]),f(t,[[72,49],[72,54],[65,60],[48,60]]);for(let _=0;_<4;_++){let b=new Xt(94,4,6,12,1.27);u(c,b.rotateZ(.15+_*Yi/4).rotateX(Math.PI/2).translate(0,36,0))}function g(_,b,A=0){let R=Math.sin(b),T=Math.cos(b);return Yf((146+A)*T*Math.sin(_),154+(105+A)*R,(119+A)*T*Math.cos(_)+13*R)}let y=_=>-.059-.2*(1-Math.cos(_));for(let _ of[!1,!0])u(_?s:o,Al(56,14,(b,A)=>{let R=Yi*b,T=_?y(R):-Math.PI/2,S=_?Math.PI/2:y(R);return g(R,T+(S-T)*A)}));d(_=>g(Yi*_,y(Yi*_)),2.1,56);for(let _ of[-1,1]){let b=function(R,T){let S=.5-.5*Math.cos(Math.PI*R),M=Math.sin(Math.PI*R)*(.4-.14*S);return g(_*(.49+2.36*S),.365-.32*S+(2*T-1)*M,2.4)};u(o,Al(24,8,b,_<0));for(let R of[0,1])d(T=>b(T,R),2,24);for(let R of[0,1]){let T=function(S,M){let w=Math.sin(Math.PI*S)**.72*(1.35-.83*S),C=132+47*S+(17*Math.cos(Yi*M)+9)*w-7*R,P=150-76*S**1.6+24*Math.sin(Yi*M)*w-25*R;return Yf(_*C,P,43-(205-12*R)*S)};u(o,Al(20,12,T,_<0));for(let S of[.25,.75])d(M=>T(M,S),1.9,20)}let A=(R,T)=>g(_*(.92+.205*Math.cos(Yi*R)*T),-.72+.102*Math.sin(Yi*R)*T,2.4);u(r,Al(20,3,A,_>0)),d(R=>A(R,1),1.6,20);for(let R=-1;R<=1;R++)d(T=>g(_*(.92+.084*R+.06*(T-.5)),-.815+.19*T,3),1.3,4)}f(i,[[70,73],[70,115],[68,121],[50,121]],!0),f(t,[[70,110],[71,116],[68,123],[63,126],[58,126],[56,123]],!0),f(r,[[58,118],[59,126],[53,128],[48,125],[0,125]],!0),f(a,[[48,124],[46,129],[36,134],[29,135],[25,132],[0,132]],!0),f(r,[[40,131],[39,133],[36,134],[35,132]],!0),f(l,[[30,134],[29,135.6],[28,135.6],[27,134]],!0);for(let _=0;_<8;_++){let b=new nt(2,6,2).translate(0,53,128);u(t,b.rotateZ(_*Yi/8).translate(0,156,0))}for(let[_,b]of h){let A=new Re(bt(b),_);A.castShadow=A.receiveShadow=_.isMeshStandardMaterial===!0,e.add(A);for(let R of b)R.dispose()}h.clear();let m=new at;m.position.set(0,156,134);let p=new Re(new tn(17,24,12),l);p.scale.z=.32;let v=new yt({color:8583935});v.color.multiplyScalar(3.5);let E=new Re(new tn(9,20,10),v);E.position.z=4,E.scale.z=.45,m.add(p,E),e.add(m),n.add(e);function x(_){m.position.x=4*Math.sin(_*.71)*Math.sin(_*.36),m.position.y=156+2.4*Math.sin(_*.91),m.scale.setScalar(.965+.035*Math.cos(_*1.64))}return{update:x}}function Hv(){let e=new Uint8Array(262144),t=317;function i(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let r=0;r<256;r++){let o=i()*36,a=r*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,h=o+45*i(),u=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),f=4*(r*256+c);e[f]=128+h,e[f+1]=190+h+23*u,e[f+3]=255}}let s=new Gt(e,256,256);return s.wrapS=s.wrapT=Pt,s.magFilter=vt,s.minFilter=Dt,s.generateMipmaps=!0,s.needsUpdate=!0,s}function Jf(n){let e=new at;e.name="Perch \u2022 observation gallery";let t=new Map,i=Hv();function s(M,w,C,P=0){let I=new it({color:M,metalness:w,roughness:C,vertexColors:!0,emissive:P?M:0,emissiveIntensity:P});return w>.35&&(I.roughnessMap=I.bumpMap=i,I.bumpScale=.018),t.set(I,[]),I}let r=s(330258,.32,.69),o=s(1055015,.48,.6),a=s(2570057,.56,.49),c=s(664132,.39,.4),l=s(14852683,.65,.31,.052),h=s(9786154,.62,.43),u=s(16753206,.57,.32,.78),f=s(16747821,.25,.31,1.95),d=s(16752955,.17,.32,5.1),g=s(8117478,.15,.35,1.3),y=new z(0,1,0),m=new Xe;function p(M,w,C,P,I,L,N){let D=w.index?w.toNonIndexed():w;D!==w&&w.dispose();let H=D.attributes.position,k=new Float32Array(H.count*3);for(let G=0;G<H.count;G++){let $=N?N(H.getX(G),H.getY(G),H.getZ(G)):1;k.fill($,3*G,3*G+3)}D.setAttribute("color",new ht(k,3)),L&&D.applyQuaternion(L),D.translate(C,P,I).applyMatrix4(m),t.get(M).push(D)}function v(M,w,C,P,I,L,N,D=!1){let H=(G,$)=>.42+.58*(1-(2*G/I)**4)*(1-(2*$/L)**4),k=new nt(I,L,N,D?4:1,D?4:1);if(M.roughnessMap){let{uv:G,normal:$}=k.attributes;for(let j=0;j<G.count;j++){let W=$.getX(j)?N:I,K=$.getY(j)?N:L;G.setXY(j,w+G.getX(j)*W,C+P+G.getY(j)*K)}}p(M,k,w,C,P,null,D?H:null)}function E(M,w,C,P,I=10){let L=new z(...w),N=new z(...C).sub(L),D=L.addScaledVector(N,.5),H=N.length(),k=new Ct(P,P,H,I),G=k.attributes.uv;for(let $=0;$<G.count;$++)G.setXY($,G.getY($)*H,G.getX($)*Math.max(1,Math.round(P*Math.PI*2)));p(M,k,D.x,D.y,D.z,new nn().setFromUnitVectors(y,N.normalize()))}function x(M,w,C,P=.025){E(r,[M,w,C-.005],[M,w,C+.008],P*1.42,8),E(l,[M,w,C+.006],[M,w,C+.017],P,6)}function _(M,w,C,P,I,L=!1){let N=[[-w,0,-1,0]],D=20;for(let G of[-1,1])for(let $=0;$<=D;$++){let j=(1-G)*Math.PI/4+(1-$/D)*Math.PI/2;N.push([G*w,C,Math.cos(j),Math.sin(j)])}N.push([w,0,1,0]);let H=I/2,k=[[o,.004,H*.3],[h,-.01,H*.38],[u,-.013,H*.5],[l,-.007,H*.6],[r,-.007,H*.81],[h,-.021,H*.88],[l,-.024,H-.003],[u,-.019,H+.009],[l,-.009,H+.016],[h,.009,H+.015],[r,.019,H+.002],[L?f:u,.044,H+.002],[l,.055,H+.018],[a,.069,H+.026],[c,.178,H+.026],[a,.19,H+.019],[l,.201,H+.032],[u,.218,H+.032],[h,.231,H+.019],[o,.26,H-.005],[o,.26,0]];for(let G of[-1,1]){let $=.004,j=0;for(let[W,K,V]of k){let X=[],ne=[],le=[],he=[],me=K-$,De=V-j,O=Math.hypot(me,De),ce=0;for(let[oe,re,ye,de]of N){let fe=X.length/3,Ge=oe+(P+$)*ye,ke=re+(P+$)*de;fe&&(ce+=Math.hypot(Ge-X[fe*3-6],ke-X[fe*3-5]),G>0?he.push(fe-2,fe,fe+1,fe-2,fe+1,fe-1):he.push(fe-2,fe+1,fe,fe-2,fe-1,fe+1)),X.push(Ge,ke,G*j,Ge+me*ye,ke+me*de,G*V);let B=[-ye*De/O,-de*De/O,G*me/O];ne.push(...B,...B),le.push(ce,0,ce,O)}let se=new je;se.setIndex(he),se.setAttribute("position",new Ee(X,3)),se.setAttribute("normal",new Ee(ne,3)),se.setAttribute("uv",new Ee(le,2)),p(W,se,0,0,M),$=K,j=V}}}function b(M,w,C,P){let I=new Lt,L=P+.25;I.moveTo(P,0),I.lineTo(L,0),I.lineTo(L,L),I.lineTo(0,L),I.absarc(0,0,P,Math.PI/2,0,!0);for(let N of[-1,1]){let D=new en(I,{depth:.16,bevelEnabled:!1});p(o,D,N*M,w,C-N*.08,new nn().setFromAxisAngle(y,N===1?0:Math.PI))}}b(6.82,5.02,-7.98,.99),_(-7.84,6.82,5.02,.98,.46,!0),v(r,0,6.275,-7.98,16.1,.095,.16),v(o,0,.142,-7.84,16,.284,.54),v(a,0,.289,-7.84,15.68,.052,.59),v(l,0,.303,-7.533,15.6,.022,.032);for(let M=-6;M<=6;M++){let w=M*1.18;v(r,w,.137,-7.56,1.156,.195,.05),v(a,w,.138,-7.525,1.105,.158,.038,!0),v(h,w,.14,-7.499,.314,.084,.025),v(d,w,.14,-7.481,.264,.038,.013);for(let C of[-1,1])x(w+C*.48,.135,-7.503,.018)}v(r,0,6.39,-2,16.26,.18,12.25);for(let M=0;M<6;M++){let w=-7+M*2;for(let C=-3;C<=3;C++){let P=C*2.18;v(o,P,6.297,w,2.153,.065,1.974),v(a,P,6.249,w,2.04,.037,1.84),v(o,P,6.22,w,2.008,.034,1.806),Math.abs(C)===2&&(v(r,P,6.18,w,.31,.061,1.8),v(l,P,6.143,w,.178,.026,1.56),v(r,P,6.12,w,.128,.023,1.49),v(f,P,6.107,w,.05,.014,1.16))}}for(let M of[-1,1])for(let w of[1.09,3.27,5.45])v(r,w*M,6.19,-2,.143,.14,12),v(l,w*M,6.11,-2,.032,.03,12),v(h,(w+.052)*M,6.115,-2,.016,.02,12);for(let M of[-3.74,1.82,3.68]){_(M,6.46,4.71,1.295,.31);for(let w of[-1,1]){for(let C of[.44,1.05,2.94,3.42,4.24,4.71])x(w*7.875,C,M+.181);v(h,w*7.73,2.29,M,.073,1.16,.15),v(d,w*7.685,2.29,M,.026,1.034,.066)}}function A(M,w,C,P,I=!1){let L=w.length,N=[],D=[];function H($){let j=w[($+L)%L],W=w[($+1)%L];return new ae(j[1]-W[1],W[0]-j[0]).normalize()}let k=w.map(([$,j],W)=>{let K=H(!I&&!W?0:W-1),V=H(!I&&W===L-1?W-1:W),X=K.add(V).normalize();return X.multiplyScalar(P/Math.max(.4,X.dot(V))),[[$-X.x,j-X.y,0],[$,j,.72*P],[$+X.x,j+X.y,0]]});for(let $=0;$<(I?L:L-1);$++){let j=k[$],W=k[($+1)%L];for(let K=0;K<2;K++)for(let V of[j[K],W[K],W[K+1],j[K],W[K+1],j[K+1]])N.push(...V),D.push(V[0],V[1])}let G=new je;G.setAttribute("position",new Ee(N,3)),G.setAttribute("uv",new Ee(D,2)),G.computeVertexNormals(),p(M,G,0,0,C)}function R(M,w,C,P,I,L,N){let D=Array.from({length:16},(H,k)=>{let G=k*Math.PI/8,$=k%2?.7654:1;return[w+I*$*Math.cos(G),C+L*$*Math.sin(G)]});A(M,D,P,N,!0)}function T(M){let w=[[0,5.78],[.23,5.841],[1.76,5.841],[1.84,5.895],[2.68,5.895],[1.69,6.204]],C=w.concat(w.slice(1).reverse().map(([I,L])=>[-I,L])),P=new Lt(C.map(([I,L])=>new ae(I,L)));p(c,new en(P,{depth:.085,bevelSize:.015,bevelThickness:.014,bevelSegments:2}),0,0,M-.07),A(u,C,M+.03,.024,!0),R(u,0,6.008,M+.035,.55,.177,.021);for(let I of[-1,1]){R(u,I*1.32,6.02,M+.035,.54,.151,.02);for(let L of[-1,1])A(l,[[.49,.173],[.49,.084],[.66,0],[.83,.084],[.83,.173]].map(([D,H])=>[I*D,6.02+L*H]),M+.034,.021);A(l,[[I*1.88,5.9],[I*1.88,5.97],[I*2.21,6.04]],M+.034,.017);for(let L of[3.78,5.95])v(h,I*L,6.011,M,.71,.13,.14),v(r,I*L,6.011,M+.071,.62,.094,.018),v(d,I*L,6.011,M+.084,.498,.042,.021);for(let L of[1.18,2.62,4.1]){let N=I*7.917;E(h,[N,L,-7.59],[N,L,-7.555],.101,20),E(c,[N,L,-7.554],[N,L,-7.546],.082,20),R(u,N,L,-7.545,.069,.069,.006)}}}T(-7.51);function S(M){let C=-5.73*M,P=new Lt;P.moveTo(-1.6,-1.52),P.lineTo(1.6,-1.52),P.lineTo(1.6,1.6),P.lineTo(-1.6,1.6),P.closePath();let I=new ai(Array.from({length:64},(D,H)=>{let k=-H*Math.PI/32;return new ae(1.335*Math.cos(k),1.335*Math.sin(k))}));P.holes.push(I),p(o,new Fs(P,32),C,1.52,.012),v(r,C,1.52,-1.08,3.56,3.26,.12),E(o,[C,1.52,-1.06],[C,1.52,-.995],1.3,64),v(r,C,1.52,-.976,.052,2.48,.05);for(let D of[-1,1]){v(h,C+D*.08,1.52,-.935,.084,2.22,.05),v(f,C+D*.08,1.52,-.904,.023,1.33,.018),A(h,[[.23,.92],[.23,.6],[.56,.27],[.56,-.27],[.23,-.6],[.23,-.92]].map(([k,G])=>[C+D*k,1.52+G]),-.994,.025);for(let k of[-.69,-.43,-.21])v(h,C+D*1.315,1.52,k,.077,.57,.095),v(d,C+D*1.271,1.52,k,.019,.409,.044)}let L=new Ct(1.345,1.345,1.11,48,1,!0);L.scale(-1,1,1);let N=L.attributes.normal;for(let D=0;D<N.count;D++)N.setXYZ(D,-N.getX(D),-N.getY(D),-N.getZ(D));p(o,L,C,1.52,-.47,new nn().setFromAxisAngle(new z(1,0,0),Math.PI/2));for(let[D,H,k,G]of[[-.91,1.272,.078,a],[-.83,1.244,.018,f],[-.61,1.307,.053,h],[-.36,1.31,.05,l],[-.13,1.33,.022,u],[.02,1.45,.159,o],[.094,1.57,.017,u],[.126,1.475,.057,l],[.155,1.38,.063,c],[.199,1.354,.021,f],[.12,1.312,.047,h],[.083,1.288,.016,d]])p(G,new Xt(H,k,8,64),C,1.52,D);for(let D=0;D<24;D++){let H=D*Math.PI/12;x(C+1.459*Math.cos(H),1.52+1.459*Math.sin(H),.182,.032)}}for(let M of[-1,1]){m.makeRotationY(-M*Math.PI/2).setPosition(M*8,0,0),v(r,-7.6*M,3.15,-.12,.8,6.3,.24),v(r,-.13*M,3.15,-.12,8.26,6.3,.24),v(r,-5.73*M,4.635,-.12,2.96,3.33,.24),v(r,-5.73*M,.052,-.12,2.96,.104,.24),S(M);for(let w=0;w<5;w++){let C=(-3.38+w*1.635)*M;for(let[P,I]of[[.36,.68],[1.954,2.46],[3.69,.938],[5.22,2.06]]){v(P===1.954?c:o,C,P,.032,1.607,I,.06,!0);for(let L of[-1,1])x(C+L*.733,P+I*.5-.077,.062,.018)}for(let P=0;P<7;P++)v(r,C,3.435+P*.085,.071,1.258,.047,.025);v(l,C,.68,.081,1.58,.022,.043);for(let P of[-1,1])A(h,[[.65,2.99],[.65,2.36],[.51,2.22],[.51,1.69],[.65,1.55],[.65,.84]].map(([L,N])=>[C+P*L,N]),.063,.014);v(r,C,.319,.082,.8,.14,.04),v(d,C,.319,.114,.615,.049,.032)}for(let w of[3.18,4.22,4.37,5.65])v(o,-2*M,w,.083,12,.128,.177),v(w===4.37?u:l,-2*M,w,.18,12,.031,.029);for(let w=0;w<8;w++){let C=(-7.25+w*1.5)*M;v(c,C,4.98,.093,1.454,1.02,.144,!0),v(h,C,4.55,.18,1.36,.071,.064),v(u,C,4.545,.222,.64,.019,.027),R(l,C,5.03,.166,.37,.347,.013);for(let P of[-1,1])A(h,[[.716,.17],[.58,.17],[.41,0],[.58,-.17],[.716,-.17]].map(([L,N])=>[C+P*L,5.03+N]),.166,.016)}}m.identity(),v(o,0,5.914,4,16,.828,.33);for(let M of[-1,1]){v(r,M*6.25,2.75,4,3.5,5.5,.33);for(let w=0;w<3;w++){let C=M*(5.25+w*1.07);v(a,C,2.742,3.796,1.049,5.457,.089,!0),v(c,C,2.82,3.721,.916,4.76,.086,!0),v(l,C,.467,3.659,.896,.043,.039);for(let P=0;P<9;P++)v(r,C,4.21+P*.089,3.661,.747,.049,.053);v(r,C,2.8,3.656,.14,1.56,.048),v(d,C,2.8,3.62,.054,1.308,.038)}}b(3.94,4.94,4,.57),_(4,3.94,4.94,.584,.49);for(let M=-4;M<=4;M++)v(r,M*.87,5.995,3.8,.837,.24,.109),v(M===0?d:g,M*.87,5.995,3.73,.61,.033,.042);for(let[M,w,C]of[[.99,.038,l],[.923,.016,h],[.48,.017,a]])E(C,[-7.78,M,-7.35],[7.78,M,-7.35],w,24);for(let M=-5;M<=5;M++){let w=M*1.516;E(o,[w,0,-7.35],[w,.982,-7.35],.035);for(let[C,P,I,L]of[[0,.035,.116,r],[.035,.11,.073,a],[.145,.026,.075,l],[.86,.11,.047,h]])E(L,[w,C,-7.35],[w,C+P,-7.35],I,12);E(h,[w-.058,.99,-7.35],[w+.058,.99,-7.35],.048,18);for(let C of[-1,1])E(l,[w+C*.046,.99,-7.35],[w+C*.067,.99,-7.35],.052,20)}for(let[M,w]of t){let C=bt(w),P=new Re(C,M);P.name="Gallery \u2022 "+M.color.getHexString(),e.add(P);for(let I of w)I.dispose()}return n.add(e),e}var qe=Math.PI,Bt=z,{lerp:Ve,clamp:In,smoothstep:$t}=lt,Cl=40,pu=null;function kv(){if(pu)return pu;let n=512,e=20,t=new Uint8Array(n*n*2),i=83,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=Float32Array.from({length:e*e*2},()=>.12+.76*s()),o=new Float32Array(18);for(let c=0;c<n;c++){let l=58*s(),h=c*2*qe/n,u=-1;for(let f=0;f<n;f++){let d=81,g=81,y=f*e/n,m=c*e/n,p=Math.floor(y);if(p!==u){u=p;for(let _=0;_<9;_++){let b=p+_%3-1,A=Math.floor(m)+Math.floor(_/3)-1,R=2*((b+e)%e+e*((A+e)%e));o[2*_]=b+r[R],o[2*_+1]=A+r[R+1]}}for(let _=0;_<18;_+=2){let b=y-o[_],A=m-o[_+1],R=b*b+A*A;R<d?(g=d,d=R):R<g&&(g=R)}let v=f*2*qe/n,E=.5+.5*Math.sin(v+1.7*Math.sin(h))*Math.cos(2*h+Math.sin(3*v)),x=2*(c*n+f);t[x]=255-l-26*s(),t[x+1]=255-255*Math.max(0,1-(Math.sqrt(g)-Math.sqrt(d))*15)*(.12+.88*E*E)}}let a=new Gt(t,n,n,Br);return a.wrapS=a.wrapT=Pt,a.generateMipmaps=!0,a.minFilter=Dt,a.magFilter=vt,a.anisotropy=4,a.needsUpdate=!0,pu=a,a}function aa(n){let e=Array.from({length:Cl},()=>new ot),t=Array.from({length:Cl},()=>new ot),i={};return Object.entries(n).forEach(([s,[r,o,a,c=0,l=0,h=0]],u)=>{let{r:f,g:d,b:g}=new Ce(r);e[u].set(f,d,g,h),t[u].set(o,a,c,l),i[s]=u}),{slot:i,paint:e,trait:t}}var Vv=et.lights_fragment_begin.replace("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","#if 0").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
    #ifdef BAY
      directLight.color *= doorway( directLight.direction );
    #endif`),Qf=`
  attribute vec4 tone;
  #ifdef TURNS
    uniform vec4 turns[TURNS];
    vec2 turned(vec2 v) {
      int axle = int(tone.w * 255. + .5);
      if (axle == 0) return v;
      vec4 t = turns[axle - 1];
      return vec2(v.x * t.z - v.y * t.w, v.x * t.w + v.y * t.z);
    }
    vec2 hub() {
      int axle = int(tone.w * 255. + .5);
      return axle == 0 ? vec2(0.) : turns[axle - 1].xy;
    }
  #endif
`,ep=`
  #include <begin_vertex>
  #ifdef TURNS
    transformed.xy = hub() + turned(transformed.xy - hub());
  #endif
`;function Gv(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
    ${Qf}
    uniform vec4 paint[${Cl}], trait[${Cl}];
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
  `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    #ifdef TURNS
      objectNormal.xy = turned(objectNormal.xy);
    #endif
  `).replace("#include <begin_vertex>",ep).replace("#include <fog_vertex>",`
    int slot = int(tone.x * 255. + .5);
    vPaint = paint[slot];
    vTrait = trait[slot];
    vTone = tone.yzw;
    vGrain = uv;
    vSpot = (modelMatrix * vec4(transformed, 1.)).xyz;
  `),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
    uniform sampler2D grain;
    uniform vec3 lampAt, lampTint;
    uniform vec2 lampCone;
    #ifdef BAY
      uniform vec2 baked;
      uniform float sunrise, service;
      uniform vec3 seamGround;
      // Sunlight can only reach the bay through the gallery threshold. The
      // renderer's shadow frustum does not cover the far corners of the bay.
      float doorway(vec3 direction) {
        vec3 ray = inverseTransformDirection(direction, viewMatrix);
        vec2 p = vSpot.xy + ray.xy * (vSpot.z - 4.1) / max(-ray.z, .05);
        return sunrise * smoothstep(4.6, 3.7, abs(p.x)) * smoothstep(5.6, 4.5, p.y);
      }
    #endif
  `).replace("#include <color_fragment>",`
    #ifdef OVERLAY
      vec4 ink = texture2D(grain, vGrain);
      diffuseColor = mix(vec4(vPaint.rgb, vTone.y), ink * vec4(vPaint.rgb, 1.), vTrait.w);
      float finish = 1.;
    #else
      vec2 marks = texture2D(grain, vGrain).rg;
      float finish = 1. - vTrait.z * (1. - marks.r) - vTrait.w * (1. - marks.g);
      diffuseColor.rgb = vPaint.rgb * finish;
      #ifdef BAY
        // Panel seams narrower than a pixel dissolve into the paint instead of crawling.
        float reach = max(length(dFdx(vSpot)), length(dFdy(vSpot)));
        if (vTone.z > 0.) diffuseColor.rgb = mix(seamGround, diffuseColor.rgb, clamp(vTone.z * .255 / reach, 0., 1.));
      #endif
    #endif
    totalEmissiveRadiance = diffuseColor.rgb * vPaint.a * vTone.x;
  `).replace("#include <roughnessmap_fragment>",`
    float roughnessFactor = clamp(vTrait.y * (1.7 - .7 * finish), 0., 1.);
  `).replace("#include <metalnessmap_fragment>",`
    float metalnessFactor = vTrait.x;
  `).replace("#include <lights_fragment_begin>",`${Vv}
    vec3 toLamp = lampAt - vSpot;
    float lampDistance = length(toLamp);
    #ifdef OVERLAY
      float shaft = 1.;
    #else
      float shaft = vTone.y;
    #endif
    directLight.direction = normalize((viewMatrix * vec4(toLamp, 0.)).xyz);
    #ifdef BAY
      float fall = smoothstep(lampCone.x, lampCone.y, toLamp.y / lampDistance) * mix(1., shaft, baked.x);
    #else
      float fall = lampCone.x / (lampCone.y + lampDistance * lampDistance) * shaft;
    #endif
    directLight.color = lampTint * fall;
    RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
  `).replace("#include <lights_fragment_end>",`
    #ifdef BAY
      vec3 facing = inverseTransformDirection(normal, viewMatrix);
      vec3 air = mix(vec3(1.02, .98, .92), vec3(.38, .55, .92), smoothstep(1.5, 7., abs(vSpot.x)));
      irradiance *= air;
      iblIrradiance *= air;
      radiance *= air;
      irradiance += lampTint * baked.x * .16 * saturate(-facing.y);
      irradiance += vec3(9.5, 4.1, 1.35) * service * vTone.y * baked.y;
      float gold = saturate(.5 - .62 * facing.z) * smoothstep(15., 5., vSpot.z);
      irradiance += vec3(1.7, .84, .3) * max(sunrise - 1., 0.) * gold * gold;
    #endif
    irradiance *= vTone.x;
    iblIrradiance *= vTone.x;
    radiance *= vTone.x;
    #include <lights_fragment_end>
  `).replace("#include <opaque_fragment>",`
    #ifdef OVERLAY
      float rim = pow(1. - saturate(abs(dot(normal, geometryViewDir))), 4.);
      float glint = max3(reflectedLight.directSpecular + reflectedLight.indirectSpecular);
      diffuseColor.a = mix(clamp(diffuseColor.a + .55 * rim + glint, 0., 1.), diffuseColor.a, vTrait.w);
    #endif
    #include <opaque_fragment>
  `)}function ca(n,e,{bay:t=!1,overlay:i=null,turns:s=0}={}){let r=new it(i?{transparent:!0,depthWrite:!1}:{});return t&&(r.defines.BAY=""),i&&(r.defines.OVERLAY=""),s&&(r.defines.TURNS=s),r.grain=i||kv(),r.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{paint:{value:n.paint},trait:{value:n.trait},grain:{value:r.grain}}),Gv(o)},r}function tp(n,e){let t=new Lr({depthPacking:fl});return t.defines={TURNS:e},t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
      ${Qf}`).replace("#include <begin_vertex>",ep)},t}var Wv=(()=>{let n=[],e=[];for(let r=0;r<8;r++)n.push([r&1?1:-1,r&2?1:-1,r&4?1:-1]);let t=(r,o)=>n[r].map((a,c)=>a*(c===o?1:.8));function i(...r){let[o,a,c]=r.map(([h,u])=>new Bt(...t(h,u)));a.clone().sub(o).cross(c.clone().sub(o)).dot(o)<0&&r.reverse(),e.push(...r.map(([h,u])=>3*h+u))}function s(r,o,a,c){i(r,o,a),i(o,c,a)}for(let r=0;r<3;r++){let o=1<<(r+1)%3,a=1<<(r+2)%3,c=1<<r;for(let u of[0,c])s([u,r],[u+o,r],[u+a,r],[u+o+a,r]);let l=(r+1)%3,h=(r+2)%3;for(let u of[0,o,a,o+a])s([u,l],[u,h],[u+c,l],[u+c,h])}for(let r=0;r<8;r++)i([r,0],[r,1],[r,2]);return e})(),ze=(n,e,t)=>Array.from({length:t+1},(i,s)=>n+(e-n)*s/t);function Zi(n,e){let t=n.length,i=new Float64Array(t),s=new Float64Array(t);for(let r=1;r<t-1;r++){let o=n[r]-n[r-1],a=n[r+1]-n[r],c=6*((e[r+1]-e[r])/a-(e[r]-e[r-1])/o),l=2*(o+a)-o*s[r-1];s[r]=a/l,i[r]=(c-o*i[r-1])/l}for(let r=t-2;r>0;r--)i[r]-=s[r]*i[r+1];return r=>{let o=0;for(;o<t-2&&r>n[o+1];)o++;let a=n[o+1]-n[o],c=In((r-n[o])/a,0,1),l=1-c;return l*e[o]+c*e[o+1]+((l**3-l)*i[o]+(c**3-c)*i[o+1])*a*a/6}}function la(n){let e=[],t={frame:new Xe,bake:null,axle:0},i=new Bt,s=new Bt;function r(v,E,{at:x=null,spin:_=null,matrix:b=null,shade:A=1,lamp:R=1,fine:T=0}={}){let S=n.slot[v];if(S===void 0)throw new RangeError("Unknown finish "+v);E.index||E.setIndex([...Array(E.attributes.position.count).keys()]);let M=new Xe;if(_&&M.makeRotationFromEuler(new An(..._)),b&&M.multiply(b),x&&M.setPosition(...x),M.premultiply(t.frame),E.applyMatrix4(M),M.determinant()<0){let{array:I}=E.index;for(let L=0;L<I.length;L+=3)[I[L],I[L+1]]=[I[L+1],I[L]]}let{position:w,normal:C}=E.attributes,P=new Uint8Array(w.count*4);for(let I=0;I<w.count;I++){let L=typeof A=="number"?A:A[I],N=typeof R=="number"?R:R[I];if(t.bake){let[D,H]=t.bake(i.fromBufferAttribute(w,I),s.fromBufferAttribute(C,I));L*=D,N*=H}P.set([S,255*In(L,0,1),255*In(N,0,1),T||t.axle],4*I)}E.setAttribute("tone",new ht(P,4,!0));for(let I of Object.keys(E.attributes))["position","normal","uv","tone"].includes(I)||E.deleteAttribute(I);e.push(E)}function o(v,E,x,_){let b=new je;return b.setAttribute("position",new Ee(v,3)),b.setAttribute("normal",new Ee(E,3)),b.setAttribute("uv",new Ee(x,2)),b.setIndex(_),b}function a(v,E,x,_,b,A,R,T=.006,S){if(T<.004){let L=new nt(b,A,R),{uv:N,normal:D}=L.attributes;for(let H=0;H<N.count;H++)N.setXY(H,N.getX(H)*(D.getX(H)?R:b)+E,N.getY(H)*(D.getY(H)?R:A)+x+_);r(v,L,{at:[E,x,_],...S});return}let M=[b/2,A/2,R/2],w=Math.min(T,b*.45,A*.45,R*.45),C=[],P=[],I=[];for(let L=0;L<8;L++)for(let N=0;N<3;N++){let D=M.map((H,k)=>(L>>k&1?1:-1)*(k===N?H:H-w));C.push(...D),P.push(...[0,1,2].map(H=>H===N?Math.sign(D[H]):0)),I.push(...N===0?[D[2]+_,D[1]+x]:N===1?[D[0]+E,D[2]+_]:[D[0]+E,D[1]+x])}r(v,o(C,P,I,[...Wv]),{at:[E,x,_],...S})}function c(v,E,x,{at:_=[0,0,0],axis:b=null,arc:A=2*qe,...R}={}){let T=[],S=[],M=[],w=[],C=E.slice(1).map(([L,N],D)=>{let H=L-E[D][0],k=N-E[D][1],G=Math.hypot(H,k)||1;return[k/G,-H/G]}),P=0;C.forEach((L,N)=>{let D=[E[N],E[N+1]],H=[C[N-1],C[N+1]].map($=>{if(!$||$[0]*L[0]+$[1]*L[1]<.74)return L;let j=Math.hypot($[0]+L[0],$[1]+L[1]);return[($[0]+L[0])/j,($[1]+L[1])/j]}),k=T.length/3,G=Math.hypot(D[1][0]-D[0][0],D[1][1]-D[0][1]);for(let $=0;$<2;$++)for(let j=0;j<=x;j++){let W=A*j/x,K=Math.sin(W),V=Math.cos(W);if(T.push(D[$][0]*K,D[$][1],D[$][0]*V),S.push(H[$][0]*K,H[$][1],H[$][0]*V),M.push(W*Math.max(D[0][0],D[1][0]),P+$*G),j&&$){let X=k+x+1+j,ne=k+j;D[0][0]&&w.push(ne-1,ne,X),D[1][0]&&w.push(ne-1,X,X-1)}}P+=G});let I=new Xe;b&&I.makeRotationFromQuaternion(new nn().setFromUnitVectors(new Bt(0,1,0),new Bt(...b).normalize())),r(v,o(T,S,M,w),{matrix:I,at:_,...R})}function l(v,E,x,_,{sides:b=x<.03?8:x<.08?12:20,top:A=x,edge:R=Math.min(.006,_*.3,x*.3),axis:T,...S}={}){let M=_/2;c(v,x<.03?[[0,-M],[x,-M],[A,M],[0,M]]:[[0,-M],[x,-M],[A,M-R],[A-R,M],[0,M]],b,{at:E,axis:T,...S})}function h(v,E,x,_,b=[0,1,0],A){c(v,[[x,0],[x*.84,_],[0,_]],6,{at:E,axis:b,...A})}function u(v,E,x,_,b=_<.02?6:_<.05?8:14,A){let R=new Bt(...E),T=new Bt(...x).sub(R),S=T.length();c(v,[[_,0],[_,S]],b,{at:E,axis:T.toArray(),...A})}function f(v,E,x,{steps:_=6*E.length,sides:b=x<.02?6:8,swell:A=null,closed:R=!1,...T}={}){let S=new Cn(E.map(N=>new Bt(...N)),R,"centripetal"),M=S.computeFrenetFrames(_,R),w=S.getLength(),C=[],P=[],I=[],L=[];for(let N=0;N<=_;N++){let D=S.getPointAt(N/_),H=x*(A?A(N/_,N):1);for(let k=0;k<=b;k++){let G=2*qe*k/b,$=M.normals[N].clone().multiplyScalar(Math.cos(G)).addScaledVector(M.binormals[N],Math.sin(G));if(C.push(...D.clone().addScaledVector($,H).toArray()),P.push(...$.toArray()),I.push(w*N/_,G*x),N&&k){let j=N*(b+1)+k,W=j-b-1;L.push(W-1,W,j-1,W,j,j-1)}}}r(v,o(C,P,I,L),T)}function d(v,E,x,_,{plane:b="xy",at:A=[0,0,0],...R}={}){let T=new en(new Lt(E.map(([M,w])=>new ae(M,w))),{depth:x-2*_,bevelEnabled:_>0,bevelSize:_,bevelThickness:_,bevelOffset:-_,bevelSegments:1,curveSegments:1});T.translate(0,0,_-x/2);let S=new Xe;b==="zy"&&S.set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1),b==="xz"&&S.set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),r(v,T,{matrix:S,at:A,...R})}function g(v,E,x,_,{flip:b=!1,lift:A=0,normal:R=null,shade:T=1,uv:S=null,...M}={}){typeof x=="number"&&(x=ze(0,1,x)),typeof _=="number"&&(_=ze(0,1,_));let w=[],C=[],P=[],I=[],L=[],N=1e-4,D=new Bt,H=new Bt,k=new Bt,G=x.length,$=x[0],j=x[G-1],W=_[0],K=_[_.length-1];_.forEach((V,X)=>x.forEach((ne,le)=>{let he=E(ne,V);if(R)k.set(...R(ne,V));else{let me=Math.max($,ne-N),De=Math.min(j,ne+N),O=Math.max(W,V-N),ce=Math.min(K,V+N);D.set(...E(De,V)).sub(H.set(...E(me,V))),H.set(...E(ne,ce)).sub(k.set(...E(ne,O))),k.crossVectors(H,D).normalize(),b&&k.negate()}if(w.push(he[0]+A*k.x,he[1]+A*k.y,he[2]+A*k.z),C.push(k.x,k.y,k.z),P.push(...S?S(ne,V,he):[he[0]+he[1],he[2]+.37*he[1]]),L.push(typeof T=="number"?T:T(ne,V,he,k)),le&&X){let me=X*G+le,De=me-G;b?I.push(De-1,De,me-1,De,me,me-1):I.push(De-1,me-1,De,De,me-1,me)}})),r(v,o(w,C,P,I),{shade:L,...M})}function y(v,E,{shade:x=null,..._}={}){let b=v.map(([R,T],S)=>{let M=I=>{let[L,N]=[v[I],v[I+1]],D=Math.hypot(N[0]-L[0],N[1]-L[1]);return[(N[1]-L[1])/D,(L[0]-N[0])/D]},w=M(Math.max(0,S-1)),C=M(Math.min(v.length-2,S)),P=1+w[0]*C[0]+w[1]*C[1];return[R,T,(w[0]+C[0])/P,(w[1]+C[1])/P]}),A=new Map;for(let R=0;R<E.length-1;R++){let[T,S,M]=E[R],[w,C]=E[R+1];if(!M)continue;A.has(M)||A.set(M,[[],[],[],[],[]]);let[P,I,L,N,D]=A.get(M);for(let H=1;H<b.length;H++){let k=P.length/3,G=0;for(let[W,K]of[b[H-1],b[H]].entries()){for(let[V,X]of[[T,S],[w,C]])P.push(K[0]+V*K[2],K[1]+V*K[3],X),L.push(G,V+X),D.push(x?x(K[0],K[1],V,X):1);W||(G=Math.hypot(b[H][0]-K[0],b[H][1]-K[1]))}let $=new Bt(...P.slice(3*k,3*k+3)),j=new Bt(...P.slice(3*k+3,3*k+6)).sub($).cross(new Bt(...P.slice(3*k+6,3*k+9)).sub($)).normalize();for(let W=0;W<4;W++)I.push(j.x,j.y,j.z);N.push(k,k+1,k+2,k+1,k+3,k+2)}}for(let[R,[T,S,M,w,C]]of A)r(R,o(T,S,M,w),{shade:C,..._})}function m(v){let E=t.frame.clone();v(1),t.frame.multiply(new Xe().makeScale(-1,1,1)),v(-1),t.frame.copy(E)}function p(v,E){let x=new Re(bt(e),v);x.name=E;for(let _ of e)_.dispose();return e=[],x}return Object.assign(t,{add:r,raw:o,block:a,lathe:c,drum:l,bolt:h,rod:u,hose:f,plate:d,patch:g,beam:y,both:m,take:p,last:()=>e[e.length-1]})}function xu(n){let e=new Map;return t=>{let i=e.get(t);return i===void 0&&e.set(t,i=n(t)),i}}var Il=(n,e)=>xu(Zi(n.map(t=>t[0]),n.map(t=>t[e]))),$f=[[6.63,.012,1.262,.01,0,.1,.016,1],[7.05,.172,1.3,.078,.012,.17,.135,1],[7.55,.365,1.36,.15,.07,.31,.235,.85],[8.05,.555,1.43,.222,.232,.47,.335,.62],[8.55,.735,1.505,.295,.43,.61,.43,.4],[9.05,.885,1.575,.352,.55,.69,.505,.24],[9.6,.965,1.64,.392,.55,.7,.545,.15],[10.3,.955,1.7,.4,.43,.63,.54,.12],[11.1,.86,1.77,.372,.295,.52,.47,.16],[11.9,.68,1.86,.312,.185,.42,.355,.3],[12.6,.44,1.965,.22,.095,.32,.23,.5],[13.28,.03,2.1,.02,.004,.2,.02,.8]],vu=$f[0].slice(1).map((n,e)=>Il($f,e+1)),[$s,np]=vu,Xv=xu(n=>vu.map(e=>e(n)));function yn(n,e){let[t,i,s,r,o,a,c]=Xv(e);if(n<=qe/2){let h=t*Math.sin(n),u=h/o;return[h,i+s*Math.cos(n)+(u<1?r*(1-u*u)**3:0),e]}let l=2*n/qe-1;return[t*Ve(Math.sin(n),1-l,c),i-a*Ve(-Math.cos(n),l,c),e]}function ip(n,e=1){let i=new Bt,s=new Bt,r=new Bt;return(o,a)=>(i.set(...n(o+.001,a)).sub(r.set(...n(o-.001,a))),s.set(...n(o,a+.001)).sub(r.set(...n(o,a-.001))),s.cross(i).normalize().multiplyScalar(e).toArray())}var pi=ip(yn),sp=(n,e)=>yn(Rl(n,e),e)[0];function Rl(n,e){let t=.3,i=2.7;for(let s=0;s<20;s++){let r=(t+i)/2;yn(r,e)[1]>n?t=r:i=r}return t}var Pl=[[1.3,1.79,8.98,12.14,.135],[1.72,1.852,9.16,12.12,.124],[2.24,1.905,9.39,12.08,.11],[2.82,1.945,9.63,12.04,.094],[3.4,1.995,9.86,11.99,.078],[3.94,2.08,10.1,11.93,.062],[4.4,2.22,10.37,11.83,.046],[4.74,2.42,10.68,11.7,.031],[4.93,2.64,11.02,11.56,.018],[4.985,2.83,11.36,11.44,.004]],rp=Pl.map(([n,e,t,i,s],r)=>[1.24+(n-1.3)*.9,e-.43-.018*r,t+(i-t)*.22,i-.1*(i-t),s*.84]);function Kf(n){let e=n[0].map((s,r)=>Zi(ze(0,1,n.length-1),n.map(o=>o[r]))),t=xu(s=>e.map(r=>r(s))),i=(s,r)=>{let[o,a,c,l,h]=t(r),u=(1-Math.cos(s))/2,d=10*(.2969*Math.abs(Math.sin(s/2))-.126*u-.3516*u*u+.2843*u**3-.1036*u**4);return[o,a+(l-c)*.1*u*(1-u)+Math.sign(Math.sin(s))*h*d,c+(l-c)*u]};return i.rows=n,i}function jf(n,e,t,i,s){let r=n(0,0)[2],o=n(qe,0)[2],a=new Map;function c(h){let u=Math.round(h*1e6);if(a.has(u))return a.get(u);let f=(1-Math.cos(h))/2,d=new Bt(...n(h,0)),g=n(-h,0)[1],y=(d.y+g)/2,m=Ve(r-t,o+i,f),p=Ve(np(m)+e,y,$t(m,r-.1,r+1.1)),v=(S,M)=>new Bt(...yn(Rl(S,M),M)),E=Rl(p+(d.y-y)*1.25+s*Math.sin(h),m),x=new Bt(...yn(E,m)),_=new Bt(...pi(E,m)),b=v(p,Ve(r+.4,o-.4,f)).sub(x),A=d.distanceTo(x)*1.15;b.addScaledVector(_,-b.dot(_)).normalize().multiplyScalar(A);let R=new Bt(...n(h,.004)).sub(d).normalize().multiplyScalar(A),T=[x,b,d,R];return a.set(u,T),T}function l(h,u){let[f,d,g,y]=c(h),m=u*u,p=m*u;return f.clone().multiplyScalar(2*p-3*m+1).addScaledVector(d,p-2*m+u).addScaledVector(g,3*m-2*p).addScaledVector(y,p-m).toArray()}return l.edge=h=>{let u=(h-r+t)/(o+i-r+t),f=Math.acos(1-2*In(u,0,1));return u<=0||u>=1?qe/2:Rl(c(f)[0].y,h)},l}var qv=[Pl,rp].map(n=>{let[e,t,i]=[2,3,1].map(s=>Il(n,s));return{lead:e,trail:t,rise:i,root:n[0][0],tip:n[n.length-1][0]}});function op(n,e,t,i=.12){let s=Math.abs(n),r=1;t>6.6&&t<13.3&&e<np(t)-.06&&(r*=$t(s,$s(t)-i,$s(t)+i*1.6));for(let{lead:o,trail:a,rise:c,root:l,tip:h}of qv){if(s>h+i||e>c(s)-.07)continue;let u=$t(t,o(s)-i,o(s)+i)*(1-$t(t,a(s)-i,a(s)+i));r*=1-u*$t(s,l-.9,l-.5)*(1-$t(s,h-i,h+i))}return r}function Ll(n,e,t){let i=Math.max(e,0);if(n<1)return[i*n,t];if(n<3){let s=qe/2*(2-n);return[i+t*Math.cos(s),t*Math.sin(s)]}if(n<5)return[i*(4-n),-t];if(n<7){let s=qe/2*(n-6);return[-i-t*Math.cos(s),t*Math.sin(s)]}return[i*(n-8),t]}var ms=[0,...ze(1,3,6),4,...ze(5,7,6),8];function Yv(n,e,t){n.bake=(b,A)=>{let R=op(b.x,b.y,b.z);return[(.5+.5*$t(A.y,-1,.35))*(.62+.38*R),R]};let i=Il([[6.63,.006],[7.05,.034],[7.55,.046],[8.05,.05],[9.05,.052],[9.75,.085],[10.3,.15],[11.1,.195],[11.9,.165],[12.6,.1],[13.28,.008]],1),s=Kf(Pl),r=jf(s,0,.4,.24,.15),o=Il([[6.63,.55],[7.05,.72],[7.55,.92],[8.05,1.06],[8.55,1.08],[9.05,1.04],[9.6,.98],[10.3,.87],[11.1,.8],[11.9,.8],[12.6,.84],[13.28,.9]],1),a=(b,A)=>A/Math.max($s(b),.05),c=b=>Math.asin(Math.min(.9,i(b)/$s(b))),l=7.74,h=9.78,u=b=>{let A=In((b-l)/(h-l),0,1),R=Math.asin(Math.min(.95,.8*vu[4](b)/$s(b))),T=c(b)+a(b,.016);return T+Math.max(0,R-T)*Math.pow(4*A*(1-A),Ve(1.05,.42,Math.min(1,A*1.5)))},f=[...ze(0,1,9).map(b=>6.63+(l-6.63)*b**1.35),...ze(0,1,15).map(b=>Ve(l,h,(1-Math.cos(qe*b))/2)).slice(1),...ze(h,13.28,12).slice(1)],d=f.map(b=>Math.min(o(b),r.edge(b)-a(b,.045))),g=d.map((b,A)=>(d[Math.max(0,A-1)]+2*b+d[Math.min(d.length-1,A+1)])/4),y=b=>{let A=Math.max(1,f.findIndex(R=>R>=b));return Ve(g[A-1],g[A],(b-f[A-1])/(f[A]-f[A-1]))},m=f.filter(b=>b>=l&&b<=h);function p(b,A,R,T,S,M=f,w={}){let C=(P,I)=>Ve(R(I),T(I),P);b.patch(A,(P,I)=>yn(C(P,I),I),S,M,{normal:(P,I)=>pi(C(P,I),I),uv:(P,I,[L,N])=>[L+N,I],...w})}n.both(b=>{e.frame.makeScale(b,1,1);let A=C=>c(C)+a(C,.016),R=C=>C>l&&C<h?u(C)+a(C,.022)*Math.min(1,(u(C)-A(C))*12):A(C);p(n,"ivory",()=>0,c,3),p(n,"gold",c,A,1),p(n,"gold",u,R,1,m,{lift:.003}),p(n,"navy",R,y,5),p(n,"gold",y,C=>y(C)+a(C,.015),1),p(n,"ivory",C=>y(C)+a(C,.015),C=>qe/2-a(C,.011),3),p(n,"gold",C=>qe/2-a(C,.011),C=>qe/2+a(C,.011),1);let T=ze(0,1,9),S=C=>qe/2+a(C,.011),M=(C,P)=>Ve(S(P),qe,C);b>0?p(n,"ivory",S,()=>qe,T.length-1):Jv(n,e,M,f,T);for(let[C,P,I]of[[7.38,1.02,3.1],[9.9,.98,1.5],[9.94,1.66,3.1],[11.35,.84,1.4],[12.2,.86,3.1]])n.patch("seam",yn,ze(P,I,9),[C,C+.005],{normal:pi,lift:.0012,fine:5});for(let[C,P,I,L]of[[10.35,11,1.9,2.35],[7.55,7.86,1.86,2.4]]){for(let N of[I,L])n.patch("seam",yn,[N,N+a(C,.005)],ze(C,P,6),{normal:pi,lift:.0012,fine:5});for(let N of[C,P])n.patch("seam",yn,ze(I,L,5),[N,N+.005],{normal:pi,lift:.0012,fine:5});for(let N of[I+.06,L-.06])for(let D of[C+.04,P-.035])n.bolt("bare",yn(N,D),.012,.004,pi(N,D))}p(e,"glass",A,u,7,m,{lamp:.56});let w=(C,P)=>{let I=yn(C,P),L=pi(C,P);return I.map((N,D)=>N-.028*L[D])};n.patch("cabin",(C,P)=>w(C*A(P),P),2,m,{flip:!0,shade:.5}),n.patch("cabin",(C,P)=>w(Ve(u(P),1.5,C),P),3,m,{flip:!0,shade:(C,P)=>.25+.75*Math.exp(-6*(P-8.42)**2)})}),e.frame.identity(),Zv(n);for(let[b,A]of[Pl,rp].entries()){let R=b?Kf(A):s,T=ip(R,-1),S=b?jf(R,-.3,.2,.16,.085):r,M=ze(0,1,16).map(I=>1-(1-I)**1.25),w=I=>Ve(2.62,b?2.1:1.86,$t(I,.03,.4)),C=[["gold",()=>-.15,()=>.15,2],["ivory",()=>.15,w,6],["gold",w,I=>w(I)+.035,1],["navy",I=>w(I)+.035,()=>2.86,3],["gold",()=>2.86,()=>3.26,2],["ivory",()=>3.26,()=>2*qe-.15,6]],P=C.map(([,I,L,N])=>ze(I(0),L(0),N));n.both(()=>{for(let[k,G,$,j]of C){let W=(K,V)=>Ve(G(V),$(V),K);n.patch(k,(K,V)=>R(W(K,V),V),j,M,{flip:!0,normal:(K,V)=>T(W(K,V),V),uv:(K,V,[X,,ne])=>[X,ne]})}for(let[k,G]of[["gold",P[0]],["ivory",[...P[1],...P[2].slice(1),...P[3].slice(1)]],["gold",P[4]],["ivory",P[5]]]){let $=G.length-1,j=[G[0],G[$]].map(W=>[W,Ve(W<1?0:W>4?2*qe:qe,W,.06)]);n.patch(k,(W,K)=>{let V=1-$t(K,0,.8),X=Ve(j[0][0],j[0][1],V),ne=Ve(j[1][0],j[1][1],V);return S(Ve(X,ne,(W-G[0])/(G[$]-G[0])),K)},G,4,{flip:!0,uv:(W,K,[V,X,ne])=>[V+X,ne]})}let I=(k,G)=>n.patch("seam",R,k,G,{flip:!0,normal:T,lift:.0013,fine:5});for(let k of[.2,.44,.66])I(ze(.2,2.55-.5*k,6),[k,k+9e-4]),I(ze(3.3,2*qe-.2,7),[k,k+9e-4]);I([2*qe-2.12,2*qe-2.112],ze(.03,.8,9));let[L,N,D,H]=A[A.length-1];n.lathe("beacon",[[0,-.05],[.012,-.03],[.016,0],[.012,.03],[0,.05]],10,{at:[L,N,(D+H)/2],axis:[0,0,1]})})}let v=[[9.98,.6,.078],[9.72,.632,.096],[9.55,.668,.124],[9.5,.69,.142],[9.53,.712,.156],[9.72,.73,.168],[10.4,.735,.172],[11.2,.7,.15],[11.85,.64,.112],[12,.622,.098],[11.98,.6,.084],[11.8,.57,.066]],E=[0,1,2].map(b=>Zi(ze(0,1,v.length-1),v.map(A=>A[b]))),x=(b,A)=>{let[R,T,S]=E.map(C=>C(A)),[M,w]=Ll(b,T-S,S);return[2.08+M,1.27+w,R]},_=b=>b/(v.length-1);n.both(()=>{n.patch("throat",x,ms,ze(0,_(2),5),{shade:(b,A)=>Ve(1,.05,In(A/_(2),0,1)**.6)}),n.patch("gold",x,ms,ze(_(2),_(4.3),5)),n.patch("ivory",x,ms,ze(_(4.3),_(8),8),{uv:(b,A,[R,T,S])=>[R+T,S]}),n.patch("gold",x,ms,ze(_(8),_(10),4)),n.patch("throat",x,ms,ze(_(10),1,2),{shade:(b,A)=>In((A-_(10))/_(1),.05,1)});for(let[b,A,R,T]of[[9.93,.52,.062,-1],[11.84,.5,.05,1]]){n.block("void",2.08,1.27,b-T*.02,1.2,R*2.5,.02);for(let S=-6;S<=6;S++)n.patch("ion",(M,w)=>[2.08+(S+T*(.4-.8*M))*A/6.4,1.27+R*1.35*(w-.5),b+T*.003],1,1,{lamp:0})}for(let b=-3;b<=3;b++)n.block("steel",2.08+b*.165,1.27,9.73,.01,.2,.22,0,{shade:.8});for(let b=0;b<6;b++)n.block("void",2.819,1.27,10.3+b*.12,.012,.13,.05,0,{spin:[.35,0,0]});n.patch("seam",(b,A)=>{let[R,T]=Ll(b,.56,.1735);return[2.08+R,1.27+T,A]},ms,[10.86,10.865],{fine:5})}),mu(n,0,8.12,1.2,.2),mu(n,-1.95,10.55,1.12,.255),mu(n,1.95,10.55,1.12,.255),Kv(n),jv(e,t),n.bake=null}function Zv(n){let e=(i,s)=>In(.25+.9*Math.exp(-5*(s-8.62)**2-2.5*(i-1.95)**2),0,1);n.patch("cabin",(i,s)=>[i*(sp(1.55,s)-.03),1.55,s],ze(-1,1,2),ze(7.95,9.76,8),{shade:.35}),n.patch("cabin",(i,s)=>{let r=yn(i,9.76);return[r[0]*.96,Ve(1.55,r[1]-.03,s),9.74]},ze(-1.2,1.2,12),2,{shade:.4}),n.plate("cabin",[[-.6,1.55],[.6,1.55],[.46,1.84],[0,1.9],[-.46,1.84]],.05,.012,{at:[0,0,8.36],shade:.8}),n.hose("gold",[[-.48,1.83,8.385],[-.25,1.885,8.4],[0,1.905,8.405],[.25,1.885,8.4],[.48,1.83,8.385]],.008,{steps:12,sides:5});for(let[i,s,r]of[[-.3,1.73,.06],[-.13,1.77,.07],[.05,1.775,.075],[.24,1.75,.065]])n.lathe("gold",[[r-.01,0],[r,.006],[r-.004,.016]],18,{at:[i,s,8.386],axis:[0,0,1]}),n.lathe("dial",[[r-.012,.004],[0,.004]],14,{at:[i,s,8.386],axis:[0,0,1],shade:.55});n.rod("steel",[0,1.6,8.42],[0,1.78,8.56],.018),n.hose("ivory",[[-.15,1.86,8.56],[-.15,1.78,8.57],[-.05,1.765,8.575],[.05,1.765,8.575],[.15,1.78,8.57],[.15,1.86,8.56]],.015,{steps:14});let t=(i,s)=>{let r=[[8.74,1.745],[8.8,1.77],[9,1.745],[9.12,1.76],[9.18,1.86],[9.23,2.02],[9.28,2.16],[9.29,2.2]],o=i*(r.length-1),a=Math.min(r.length-2,Math.floor(o)),c=o-a;return[s,Ve(r[a][1],r[a+1][1],c),Ve(r[a][0],r[a+1][0],c)]};n.patch("leather",(i,s)=>{let[,r,o]=t(s,i),a=Math.abs(i)**3*6;return[i,r+a*.5,o-a*1.2*s]},ze(-.23,.23,8),14,{shade:(i,s,[,r,o])=>e(r,o)*(1-.35*Math.cos(i*60)**8)}),n.block("leather",0,1.69,8.96,.44,.1,.42,.03,{shade:.45}),n.block("dark",0,1.99,9.31,.44,.44,.05,.02,{spin:[.24,0,0],shade:.4}),n.block("ivory",0,2.255,9.27,.25,.13,.075,.03,{spin:[.16,0,0],shade:.8});for(let i of[-.09,.09])n.patch("cream",(s,r)=>{let[,o,a]=t(Ve(.5,1,r),0);return[i+(s-.5)*.045+i*.12*Math.sin(3*r),o+.004,a-.014]},1,8,{shade:.85}),n.block("gold",i*1.1,1.9,9.165,.055,.035,.012,.004,{spin:[.3,0,0]})}function Jv(n,e,t,i,s){let a=M=>qe/2+.011/$s(M),c=[1,4],l=[8.44-.145,8.44+.145],h=[...i.filter(M=>l.every(w=>Math.abs(M-w)>.02)),...l].sort((M,w)=>M-w),u=(M,w)=>pi(t(M,w),w),f=(M,w)=>yn(t(M,w),w),d=(M,w,[C,P])=>[C+P,w];n.patch("ivory",f,s.slice(0,c[0]+1),h,{normal:u,uv:d}),n.patch("ivory",f,s.slice(c[1]),h,{normal:u,uv:d}),n.patch("ivory",f,s.slice(c[0],c[1]+1),h.filter(M=>M<=l[0]),{normal:u,uv:d}),n.patch("ivory",f,s.slice(c[0],c[1]+1),h.filter(M=>M>=l[1]),{normal:u,uv:d});let g=(s[c[0]]+s[c[1]])/2,y=(s[c[1]]-s[c[0]])/2,m=(M,w)=>{let C=Math.cos(M),P=Math.sin(M),I=(Math.abs(C)**9+Math.abs(P)**9)**(-1/9);return[g+y*w*I*P,8.44+.145*w*I*C]},p=ze(0,2*qe,32),v=[[.84,-.02],[.86,.008],[.93,.014],[1.02,.012],[1.1,.001]];n.patch("gold",(M,w)=>{let C=Math.min(3,Math.floor(w*4)),P=w*4-C,[I,L]=m(M,Ve(v[C][0],v[C+1][0],P)),N=u(I,L);return f(I,L).map((D,H)=>D+N[H]*Ve(v[C][1],v[C+1][1],P))},p,4,{flip:!1}),e.patch("glass",(M,w)=>f(...m(M,Math.max(.001,w*.86))),p,2,{lamp:.12,normal:(M,w)=>u(...m(M,Math.max(.001,w*.86)))});let[E,x,_,b,A]=[.1,1.235,1.5,8.44-.22,8.44+.24],R=(M,w,C)=>Ve(E,sp(w,C)-.012,M),T=(M,w,C)=>In(1.2-1.7*Math.hypot(M-.42,w-1.46,C-8.44),.08,1),S=(M,w)=>n.patch("cabin",M,4,4,{shade:(C,P,I)=>T(...I),lamp:0,...w});S((M,w)=>[E,Ve(x,_,M),Ve(b,A,w)],{flip:!0}),S((M,w)=>{let C=Ve(b,A,w);return[R(M,x,C),x,C]}),S((M,w)=>{let C=Ve(x,_,w);return[R(M,C,b),C,b]},{flip:!0}),S((M,w)=>{let C=Ve(x,_,w);return[R(M,C,A),C,A]}),n.block("cabin",.27,_-.03,8.44,.3,.06,.4,.012,{lamp:0}),n.block("dial",.46,_-.018,8.44,.05,.01,.12,.003,{lamp:0,shade:.6}),$v(n,.4,x+.004,8.44+.02)}function $v(n,e,t,i){let s=[[0,.012,.036,.098],[0,.03,.038,.1],[.004,.052,.037,.094],[.018,.074,.035,.076],[.034,.098,.033,.056],[.042,.125,.034,.05],[.044,.16,.037,.052],[.044,.186,.039,.054]],[r,o,a,c]=[0,1,2,3].map(h=>Zi(ze(0,1,7),s.map(u=>u[h])));n.patch("boot",(h,u)=>{let f=Math.max(0,-Math.cos(h))*(1-u);return[e+a(u)*Math.sin(h)*(1-.12*f),t+o(u)-.008*f,i+r(u)+c(u)*Math.cos(h)]},ze(0,2*qe,16),ze(0,1,9),{flip:!0,lamp:0,shade:(h,u)=>.55+.45*u}),n.block("rubber",e,t+.007,i-.004,.074,.014,.198,.005,{lamp:0}),n.block("rubber",e,t+.018,i+.066,.066,.024,.06,.004,{lamp:0});let l=(h,u)=>[e+.039*Math.sin(h),t+.106+.016*(u-.5)+.012*Math.cos(h),i+.036+.058*Math.cos(h)];n.patch("leather",l,ze(0,2*qe,14),1,{flip:!0,lamp:0}),n.lathe("gold",[[.008,0],[.014,.003],[.016,.007],[.012,.009]],12,{at:[e+.041,t+.107,i+.03],axis:[1,0,0],lamp:0})}function mu(n,e,t,i,s){let r=!e,o=r?.1:.14,a=r?.1:.145,c=n.frame.clone();n.frame.multiply(new Xe().makeTranslation(e,0,t));let l=[[s*.56,-.5],[s*.84,-.55],[s*.97,-.38],[s,-.09],[s*.97,0],[s,.09],[s*.97,.38],[s*.84,.55],[s*.56,.5]].map(([E,x])=>[E,x*o]);for(let E of[-1,1]){let x=[E*a,s,0];n.lathe("rubber",l,16,{at:x,axis:[1,0,0]}),n.lathe("silver",[[s*.57,.44*o],[s*.5,.4*o],[s*.42,.12*o],[s*.2,.2*o],[s*.17,.5*o],[0,.52*o]],14,{at:x,axis:[E,0,0]}),n.lathe("gold",[[s*.6,.43*o],[s*.57,.5*o]],16,{at:x,axis:[E,0,0]});for(let _=0;_<6;_++){let b=_*qe/3;n.lathe("void",[[s*.06,0],[0,0]],6,{at:[x[0]+E*o*.22,s+s*.33*Math.cos(b),s*.33*Math.sin(b)],axis:[E,0,0]})}if(!r)for(let _ of[-1,1])n.plate("gold",[[s*.5,0],[s*1.42,0],[s*1.42,.05],[s*.86,.14]].map(([b,A])=>[_*b,A]),.13,.008,{plane:"zy",at:x})}let h=r?.75:1;n.drum("steel",[0,s,0],.042*h,a*2-o,{axis:[1,0,0]});let u=s+(i-s)*.43;n.lathe("steel",[[0,-.075],[.05,-.07],[.066,-.02],[.066,.03],[.046,.06]].map(([E,x])=>[E*h,x]),16,{at:[0,s,0]}),n.rod("silver",[0,s+.05,0],[0,u+.02,0],.043*h,18),n.lathe("gold",[[.046,0],[.074,.004],[.078,.02],[.078,.042],[.07,.05]].map(([E,x])=>[E*h,x]),16,{at:[0,u,0]}),n.lathe("ivory",[[.068,0],[.07,.01],[.07,.19],[.082,.22],[.082,i-u]].map(([E,x])=>[E*h,x]),16,{at:[0,u+.05,0]});let f=(s+u)/2+.02,d=r?-.17:.19,g=Math.sign(d);for(let[E,x]of[[s+.03,f-.012],[u+.03,f+.012]]){let _=Math.hypot(d,x-E),b=[(E-x)/_*.022,d/_*.022];n.plate("steel",[[g*.05+b[0]*g,E+b[1]*g],[d,x+b[1]*.7*g],[d,x-b[1]*.7*g],[g*.05-b[0]*g,E-b[1]*g]],.045,.005,{plane:"zy"})}n.drum("gold",[0,f,d],.017,.075,{axis:[1,0,0],sides:10});let y=r?.5:.62;n.rod("silver",[0,u+.13,.06],[0,u+.13+(i-u)*.4,y*.62],.02*h),n.rod("steel",[0,u+.13+(i-u)*.36,y*.56],[0,i+.08,y],.03*h),n.drum("gold",[0,u+.12,.072],.024,.1,{axis:[1,0,0],sides:10}),n.hose("rubber",[[.05*h,s+.03,.03],[.1*h,s+.14,.07],[.105*h,u,.055],[.09*h,u+.2,.02],[.05,i,.02]],.008,{steps:14,sides:5});let m=r?.13:.2,p=r?.36:.42,v=r?.02:.005;n.block("void",0,i-.035+v,.1,m*2,.07,p*2,.004);for(let E=-2;E<=2;E++)n.block("bronze",0,i-.068+v,.1+E*p*.38,m*1.9,.012,.016,.002,{shade:.6});for(let E of[-1,1]){let x=[[.1-p,i+.01],[.1+p,i+.01],[.1+p*.82,i-.17],[.1-p*.78,i-.17]];n.plate("ivory",x,.014,.004,{plane:"zy",at:[E*(m+.02),0,0],spin:null}),n.plate("navy",x.map(([_,b])=>[Ve(.1,_,.86),Ve(i-.075,b,.78)]),.006,0,{plane:"zy",at:[E*(m+.011),0,0]});for(let _ of[-.6,.6])n.drum("gold",[E*(m+.02),i+.004,.1+_*p],.012,.07,{axis:[0,0,1],sides:8})}if(r){n.block("steel",0,u+.16,-.075,.13,.05,.05,.01);for(let E of[-1,1])n.lathe("gold",[[.02,0],[.036,.01],[.04,.05],[.033,.052]],14,{at:[E*.042,u+.16,-.09],axis:[0,0,-1]}),n.lathe("warm",[[.034,.04],[0,.046]],12,{at:[E*.042,u+.16,-.09],axis:[0,0,-1],shade:.4})}n.frame.copy(c)}function Kv(n){let t=(r,o,a=0)=>{let c=yn(r,o),l=pi(r,o);return[-1*(c[0]+a*l[0]),c[1]+a*l[1],o+a*l[2]]},i=(r,o,a,c,l,h,u)=>n.patch(r,(f,d)=>{let g=1+.16*Math.sin(3*f+u)+.1*Math.sin(7*f+2*u)+.05*Math.sin(13*f);return t(o+c*d*g*Math.sin(f),a+l*d*g*Math.cos(f),h)},ze(0,2*qe,22),1,{flip:!0,normal:(f,d)=>{let[g,y,m]=pi(o+c*d*Math.sin(f),a+l*d*Math.cos(f));return[-1*g,y,m]}});for(let[r,o,a,c,l]of[[1.36,8.17,.1,.12,1],[1.44,8.34,.05,.05,4],[1.3,8.03,.035,.05,2.6]])i("primer",r,o,a,c,.0014,l),i("bare",r,o,a*.72,c*.8,.0022,l+.3);let s=[[1.02,8.1,0],[1.04,8.1,.055],[1.06,8.14,.075],[1.09,8.32,.075],[1.1,8.36,.055],[1.1,8.37,0]].map(([r,o,a])=>t(r,o,a));n.hose("gold",s,.013,{steps:20}),n.hose("polished",[s[2],s[2].map((r,o)=>(r+s[3][o])/2),s[3]],.0136,{steps:6});for(let r of[7.94,8.22])n.plate("steel",oa(-1*.53,1.29,.03,-1*.94,.4,.024,4),.02,.004,{at:[0,0,r]}),n.bolt("gold",[-1*.53,1.29,r+(r<8?-.01:.01)],.02,.012,[0,0,r<8?-1:1]),n.block("rubber",-1*.945,.385,r,.06,.03,.034,.006);for(let r of[.94,.55]){let o=Ve(.53,.94,(1.29-r)/.89);n.block("dark",-1*o,r,8.08,.15,.026,.26,.006),n.block("polished",-1*(o+.073),r+.003,8.08,.012,.026,.25,0);for(let a=-3;a<=3;a++)n.block("bronze",-1*(o-.008),r+.0145,8.08+a*.036,.11,.006,.01,0);n.block("bare",-1*(o+.012),r+.0148,8.075,.085,.0045,.12,0)}}function jv(n,e){let t=(i,s,r,o,a,c)=>{let[l,h,u,f]=e[i],d=(g,y)=>{let m=s+(g-.5)*o,p=r+(.5-y)*a/Math.max(.4,$s(m));return[yn(p,m),pi(p,m)]};n.patch("ink",(g,y)=>{let[m,p]=d(g,y);return[c*(m[0]+.002*p[0]),m[1]+.002*p[1],m[2]]},6,3,{flip:c<0,uv:(g,y)=>[c>0?Ve(u,l,g):Ve(l,u,g),Ve(h,f,y)]})};t("ground",7.705,2.12,.2,.06,-1),t("ground",7.705,2.12,.2,.06,1),t("service",10.675,2.12,.34,.11,-1),t("service",10.675,2.12,.34,.11,1)}function oa(n,e,t,i,s,r,o=7){let a=Math.atan2(s-e,i-n),c=Math.acos(In((t-r)/Math.hypot(i-n,s-e),-1,1)),l=(h,u,f,d,g)=>ze(d,g,o).map(y=>[h+f*Math.cos(y),u+f*Math.sin(y)]);return[...l(n,e,t,a+c,a+2*qe-c),...l(i,s,r,a-c,a+c)]}var Js=(n,e,t,i=3)=>[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([s,r],o)=>ze(o*qe/2,(o+1)*qe/2,i).map(a=>[s*(n/2-t)+t*Math.cos(a),r*(e/2-t)+t*Math.sin(a)]));function Qv(n,e,t){let i=new Xe().makeTranslation(4.6,0,6.5);n.frame.copy(i),e.frame.copy(i),n.bake=(d,g)=>[(.42+.58*$t(d.y,.05,.62))*(.7+.3*$t(g.y,-1,.2)),$t(d.y,.1,.8)],n.block("steel",0,.43,.1,1.18,.15,.96,.03),n.block("gold",0,.51,.1,1.1,.022,.9,.006),n.block("dark",0,.335,.1,.86,.06,.72,.02);for(let d of[-.41,.61]){n.block("rubber",0,.43,d,1.2,.1,.06,.02);for(let g of[-.42,.42])n.drum("bare",[g,.43,d+Math.sign(d)*.033],.02,.012,{axis:[0,0,1],sides:6})}let s=[[-.35,.53],[-.35,.8],[-.255,1.12],[-.16,1.2],[.42,1.2],[.545,1.1],[.565,.98],[.565,.53]];n.plate("ivory",s,.84,.022,{plane:"zy"}),n.plate("navy",[[-.13,1.19],[-.09,1.245],[.38,1.245],[.43,1.19]],.7,.014,{plane:"zy"});for(let d of[-.352,.352])n.hose("gold",[[d,1.21,-.13],[d,1.252,-.09],[d,1.252,.38],[d,1.21,.425]],.008,{steps:10});n.lathe("bronze",[[.262,0],[.262,.03],[.25,.038]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.25,.034],[.238,.05],[.224,.05]],32,{at:[0,1.243,.13]}),n.lathe("steel",[[.224,.042],[.216,.046],[.216,.1],[.2,.112],[.172,.112]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.176,.11],[.168,.122],[.156,.122]],32,{at:[0,1.243,.13]}),n.lathe("navy",[[.158,.114],[.12,.132],[.06,.14],[0,.14]],28,{at:[0,1.243,.13]}),n.lathe("gold",[[.055,.136],[.05,.16],[.035,.17],[0,.172]],16,{at:[0,1.243,.13]});for(let d=0;d<12;d++){let g=(d+.5)*qe/6;n.bolt("bare",[.237*Math.cos(g),1.291,.13+.237*Math.sin(g)],.0105,.01)}let r=.29,o=(d,g,y)=>[d,g+y*.28,-.362+(g-.8)*.3-y*.96],a=[r,0,0];for(let[d,g]of[[.55,-.351],[1.115,-.258]])n.rod("gold",[-.42,d,g],[.42,d,g],.006,6);n.both(()=>{n.rod("gold",[.418,.56,-.349],[.418,1.11,-.262],.006,6),n.block("seam",.3,.845,-.3475,.22,.0035,.004,0,{spin:a,shade:.8})}),n.block("dark",0,.665,-.36,.56,.24,.05,.018),n.block("gold",0,.665,-.376,.53,.212,.03,.012),n.block("void",0,.665,-.386,.504,.186,.026,.008);let c=ze(-1.05,4.2,22).map(d=>[-.09+.05*Math.cos(d),.665+.05*Math.sin(d),-.403]);n.hose("power",c,.0085,{steps:20,sides:5}),n.rod("power",[-.09,.667,-.403],[-.09,.737,-.403],.0085,8);for(let d=0;d<5;d++){let g=.032+.021*d;n.block("power",-.004+d*.034,.607+g/2,-.402,.022,g,.012,0)}for(let d of[.585,.745])n.hose("polished",[[-.25,d,-.37],[-.245,d,-.44],[-.2,d,-.455],[.2,d,-.455],[.245,d,-.44],[.25,d,-.37]],.0095,{steps:14,sides:5});for(let d of[-.055,.235])n.rod("polished",[d,.585,-.455],[d,.745,-.455],.007);for(let d=0;d<5;d++)n.block("steel",0,.868+d*.031,-.346+d*.0094,.225,.008,.028,0,{spin:[-.5,0,0]});n.plate("gold",Js(.262,.172,.02),.02,.005,{at:o(0,.93,.002),spin:a}),n.plate("void",Js(.238,.148,.014),.02,0,{at:o(0,.93,.004),spin:a}),n.both(()=>{let d=o(.25,.965,.02);n.plate("gold",Js(.21,.175,.04),.05,.008,{at:d,spin:a}),n.plate("dark",Js(.17,.135,.028),.012,0,{at:o(.25,.965,.046),spin:a}),n.plate("warm",Js(.145,.11,.022),.008,0,{at:o(.25,.965,.05),spin:a,shade:.8});for(let g of[-.036,.036])n.rod("bronze",o(.25+g,.89,.066),o(.25+g,1.045,.066),.0055,6);n.rod("bronze",o(.165,.968,.068),o(.335,.968,.068),.0055,6)}),n.both(()=>{n.plate("ivory",[[-.13,.53],[-.13,1.02],[-.06,1.12],[.42,1.12],[.5,1.04],[.5,.53]],.17,.02,{plane:"zy",at:[.47,0,0]}),n.plate("gold",Js(.25,.3,.03),.012,0,{plane:"zy",at:[.558,.77,.33]}),n.plate("void",Js(.222,.272,.022),.01,0,{plane:"zy",at:[.562,.77,.33]});for(let _=-4;_<=4;_++)for(let b of[-1,1])n.rod("bronze",[.569,.77-.128,.33+_*.024-b*.02],[.569,.77+.128,.33+_*.024+b*.02],.0032,4);for(let[_,b]of[[.6,-.08],[.6,.46],[.96,.46]])n.drum("bare",[.558,_,b],.012,.008,{axis:[1,0,0],sides:6});let d=[.6,.97,.1],g=[.6,.7,-.27];n.lathe("steel",[[.135,-.06],[.135,0],[.122,.012],[.11,.012]],24,{at:[.555,d[1],d[2]],axis:[1,0,0]}),n.plate("ivory",oa(d[2],d[1],.098,g[2],g[1],.082),.062,.01,{plane:"zy",at:[.612,0,0]});for(let[_,b,A,R]of[[.64,...d.slice(1),.082],[.64,...g.slice(1),.068]])n.lathe("gold",[[R,-.01],[R,.012],[R*.88,.02],[R*.78,.02]],24,{at:[_,b,A],axis:[1,0,0]}),n.lathe("dark",[[R*.8,.006],[R*.66,.018],[R*.5,.018]],20,{at:[_,b,A],axis:[1,0,0]}),n.lathe("silver",[[R*.5,.01],[R*.46,.034],[R*.34,.042],[0,.042]],14,{at:[_,b,A],axis:[1,0,0]});let y=[.71,1.06,.42],m=[.71,.8,-.29],p=_=>y.map((b,A)=>Ve(b,m[A],_)),v=m.map((_,b)=>_-y[b]);n.plate("steel",oa(y[2],y[1],.045,.4,.93,.07),.03,.005,{plane:"zy",at:[.665,0,0]}),n.block("steel",.61,.95,.41,.13,.1,.12,.012);for(let _ of[y,m])n.drum("silver",_,.024,.125,{axis:[1,0,0],sides:12});n.plate("steel",oa(m[2],m[1],.042,g[2],g[1],.06),.026,.005,{plane:"zy",at:[.668,0,0]}),n.drum("steel",p(.05),.036,.07,{axis:v,sides:14}),n.rod("ivory",p(.1),p(.58),.046,18);for(let[_,b]of[[.1,.05],[.33,.05],[.58,.052]])n.drum("gold",p(_),b,.024,{axis:v,sides:14});n.hose("rubber",[p(.6),p(.7),p(.79)],.036,{steps:14,sides:10,swell:(_,b)=>(b%2?.74:1.06)*(1-.22*_)}),n.rod("silver",p(.78),p(.97),.021,12),n.drum("steel",p(.97),.036,.05,{axis:v,sides:12}),n.block("steel",.575,.7,-.335,.11,.12,.13,.014),n.hose("rubber",[[.57,.7,-.36],[.535,.7,-.43],[.47,.7,-.475]],.062,{steps:10,sides:10,swell:(_,b)=>b%2?.82:1.04}),n.block("steel",.425,.7,-.5,.11,.17,.13,.016),n.lathe("gold",[[.052,-.006],[.052,.012],[.044,.02],[.03,.02]],18,{at:[.425,.7,-.565],axis:[0,0,-1]}),n.lathe("dark",[[.034,.006],[.02,.03],[0,.032]],12,{at:[.425,.7,-.565],axis:[0,0,-1]});for(let _ of[-1,1]){let b=[[.425,.028],[.445,.075],[.43,.13],[.37,.175],[.225,.185],[.145,.155],[.118,.1],[.128,.058],[.17,.058],[.187,.098],[.24,.118],[.315,.112],[.35,.07],[.36,.028]].map(([A,R])=>[A,.7+_*R]);n.plate("silver",b,.062,.008,{at:[0,0,-.55]}),n.plate("ivory",[[.405,.1],[.36,.145],[.235,.158],[.225,.14],[.33,.13],[.385,.085]].map(([A,R])=>[A,.7+_*R]),.066,0,{at:[0,0,-.55]}),n.block("rubber",.149,.7+_*.051,-.55,.044,.02,.058,.004);for(let A=0;A<5;A++)n.block("rubber",.205+A*.028,.7+_*(.104+.006*Math.sin(A*.8)),-.55,.017,.018,.058,.003,{spin:[0,0,_*.7]});for(let[A,R,T]of[[.405,.07,.018],[.19,.15,.011]])n.drum("bronze",[A,.7+_*R,-.55],T,.084,{axis:[0,0,1],sides:10});n.rod("silver",[.452,.7+_*.03,-.485],[.43,.7+_*.11,-.515],.011,8)}let E=[[[.33,1.222,.38],[.33,1.33,.38],[.47,1.39,.33],[.66,1.33,.24],[.7,1.17,.22],[.71,1.04,.23]],[[.33,1.222,.24],[.33,1.32,.23],[.46,1.36,.12],[.55,1.24,-.1],[.56,1,-.3],[.505,.87,-.42],[.44,.84,-.47],[.425,.775,-.49]]];for(let _ of E){n.hose("rubber",_,.0165,{steps:20,sides:6});for(let[b,A]of[[_[0],_[1]],[_.at(-1),_.at(-2)]]){let R=A.map((M,w)=>M-b[w]),T=Math.hypot(...R),S=M=>b.map((w,C)=>w+R[C]/T*M);n.drum("gold",S(.012),.027,.024,{axis:R,sides:6}),n.drum("silver",S(.036),.021,.03,{axis:R,sides:8})}}let x=[[.4,1.11,-.02],[.4,1.2,-.02],[.42,1.29,0],[.43,1.31,.06],[.43,1.31,.42],[.42,1.29,.48],[.4,1.2,.5],[.4,1.11,.5]];n.hose("gold",x,.0175,{steps:18,sides:6}),n.hose("rubber",[[.43,1.31,.12],[.43,1.31,.24],[.43,1.31,.36]],.0215,{steps:8,sides:8});for(let _ of[-.22,.44]){n.lathe("gold",[[.052,0],[.06,.012],[.06,.03],[.045,.04]],16,{at:[.5,.32,_]}),n.block("steel",.5,.31,_+.02,.135,.022,.12,.008);for(let b of[-1,1])n.plate("steel",oa(_+.02,.3,.032,_+.05,.158,.036,3),.014,0,{plane:"zy",at:[.5+b*.062,0,0]});n.lathe("rubber",[[.09,-.046],[.138,-.05],[.156,-.022],[.151,-.006],[.151,.006],[.156,.022],[.138,.05],[.09,.046]],16,{at:[.5,.158,_+.05],axis:[1,0,0]});for(let b of[-1,1])n.lathe("bronze",[[.093,.038],[.075,.03],[0,.034]],14,{at:[.5,.158,_+.05],axis:[b,0,0]});n.drum("gold",[.5,.158,_+.05],.017,.16,{axis:[1,0,0],sides:10})}});let[l,h,u,f]=t.tug;n.block("gold",...o(0,1.066,.004),.3,.056,.014,.004,{spin:a}),e.add("ink",new gt(.29,.046),{matrix:new Xe().makeRotationY(qe),spin:a,at:o(0,1.066,.0125)}),gs(e,l,h,u,f),n.bake=null,n.frame.identity(),e.frame.identity()}function gs(n,e,t,i,s){let{uv:r}=n.last().attributes;for(let o=0;o<r.count;o++)r.setXY(o,Ve(e,i,r.getX(o)),Ve(t,s,r.getY(o)))}function ey(n,e,t){let i=new Xe().makeTranslation(-6,0,6.6);n.frame.copy(i),e.frame.copy(i),n.bake=(o,a)=>[(.4+.6*$t(o.y,.1,1))*(.72+.28*$t(a.y,-1,.3)),1],n.block("steel",0,.1,0,1.56,.2,1.36,.02),n.block("gold",0,.2,0,1.5,.014,1.3,.004),n.block("steel",0,.204,0,1.45,.012,1.25,0,{shade:.6});for(let o=-6;o<=6;o++)n.block("dark",o*.11,.211,-.5,.07,.008,.28,.002);n.both(()=>{for(let o of[-.6,.6])n.block("steel",.735,1.2,o,.07,2,.075,.01),n.block("gold",.735,.25,o,.1,.09,.1,.01),n.plate("steel",[[0,0],[-.17,0],[0,-.17]],.02,.003,{at:[.71,2.14,o]});for(let o of[.55,2.18])n.block("steel",.735,o,0,.055,.06,1.2,.008);n.rod("gold",[.72,1.02,-.56],[.72,1.02,.56],.02)});for(let o of[-.6,.6])n.block("steel",0,2.18,o,1.54,.075,.08,.01);n.rod("gold",[-.7,2.03,.3],[.7,2.03,.3],.034,16);for(let[o,a]of[-.48,0,.48].entries()){let c=[[.21,.2,.17],[.23,.205,.175],[.9,.205,.175],[1.36,.205,.175],[1.45,.19,.16],[1.52,.14,.112],[1.545,.05,.045],[1.55,.001,.001]],l=[0,1,2].map(x=>Zi(ze(0,1,c.length-1),c.map(_=>_[x]))),h=(x,_)=>{let b=Math.max(l[1](_),.001),A=Math.max(l[2](_),.001),[R,T]=Ll(x,b-.11,.11);return[a+R,l[0](_),.02+T*A/.11]};n.patch("navy",h,ms,[0,1,2,3,3.5,4,4.5,5,5.5,6,7].map(x=>x/7),{flip:!0,uv:(x,_,[b,A,R])=>[b+R,A]});for(let x of[.33,1.3])n.patch("gold",(_,b)=>{let[A,R]=Ll(_,.098,.114+.008*Math.sin(qe*b));return[a+A,x+(b-.5)*.024,.02+R*1.57]},ms,3,{flip:!0});let u=[a,1.74,-.3],f=[0,0,-1];n.rod("bronze",[a,1.53,.02],[a,1.74,.02],.036,14),n.drum("gold",[a,1.565,.02],.052,.035),n.lathe("bronze",[[0,-.36],[.05,-.36],[.06,-.3],[.09,-.12],[.13,-.06],[.138,0]],20,{at:u,axis:f}),n.lathe("gold",[[.138,-.005],[.156,.004],[.162,.022],[.156,.042],[.14,.05],[.125,.036]],36,{at:u,axis:f}),n.lathe("dark",[[.126,.042],[.118,-.012]],28,{at:u,axis:f,shade:.55}),e.lathe("glass",[[.127,.04],[.085,.056],[0,.064]],24,{at:u,axis:f,lamp:.035}),n.lathe("cream",[[.119,-.012],[0,-.012]],28,{at:u,axis:f,shade:.8}),e.add("ink",new ki(.117,32).rotateY(qe),{at:[a,1.74,-.2895]}),gs(e,...t.dial);let d=[.72,-2.2,.35][o],g=x=>[a+x*Math.sin(d),1.74+x*Math.cos(d),-.312];n.rod("void",g(-.03),g(.088),.0032,5),n.drum("gold",[a,1.74,-.313],.011,.014,{axis:f,sides:12}),n.hose("bronze",[[a+.1,1.7,-.14],[a+.15,1.62,-.1],[a+.16,1.5,-.06],[a+.15,1.4,0]],.011,{steps:8,sides:5});let y=a-.11,m=[.24,.03,.17][o];for(let x of[.93,1.235])n.drum("gold",[y,x,-.185],.027,.04,{sides:12}),n.rod("gold",[y,x,-.185],[y,x,-.13],.014,8);n.rod("void",[y,.945,-.176],[y,1.22,-.176],.009,6),n.rod("fuel",[y,.945,-.187],[y,.945+m,-.187],.0115,8,{shade:.8}),e.rod("glass",[y,.945,-.187],[y,1.22,-.187],.018,10,{lamp:.14});let p=a+.075;n.patch("primer",(x,_)=>[p+.012+.085*_*(1+.13*Math.sin(4*x+o))*Math.sin(x),1.06+.15*_*(1+.1*Math.sin(5*x+2*o))*Math.cos(x),-.1575],ze(0,2*qe,22),1),n.patch("bare",(x,_)=>[p+.015+.055*_*(1+.16*Math.sin(3*x+o))*Math.sin(x),1.08+.1*_*(1+.12*Math.sin(5*x+o))*Math.cos(x),-.1585],ze(0,2*qe,22),1),n.block("dark",p,.955,-.2,.09,.09,.09,.012),n.lathe("gold",[[.03,0],[.046,.05],[.05,.06],[.043,.062]],14,{at:[p,.945,-.21],axis:[0,1,-.28]}),n.hose("silver",[[p,.95,-.215],[p,1.03,-.24],[p,1.1,-.262],[p,1.15,-.29]],.0185,{steps:6,sides:8}),n.hose("steel",[[p,1.1,-.262],[p,1.155,-.292],[p,1.18,-.34],[p,1.165,-.4]],.031,{steps:9,sides:8,swell:x=>1.05-.25*Math.abs(x-.45)}),n.hose("gold",[[p,1.1,-.29],[p,1.075,-.33],[p,1.085,-.385],[p,1.14,-.405]],.0065,{steps:9,sides:4}),n.hose("bronze",[[p,1.14,-.315],[p,1.115,-.34],[p,1.115,-.375]],.0075,{steps:8,sides:5});let v=[.33,.29,.34][o],E=[[p,1.155,-.41],[p+.01,1.06,-.46],[p+.025,.72,-.47],[p+.02,v+.03,-.44],[p-.05,v-.035,-.4],[p-.14,v+.02,-.36],[p-.185,.47,-.29],[p-.185,.56,-.2],[p-.185,.57,-.155]];n.hose("rubber",E,.0195,{steps:28,sides:6});for(let[x,_]of[[E[0],[0,-1,-.3]],[E[8],[0,0,-1]]])n.drum("gold",x,.031,.032,{axis:_,sides:6}),n.drum("silver",x.map((b,A)=>b+_[A]*.03),.026,.036,{axis:_,sides:9})}n.block("gold",0,1.42,-.6,1.42,.024,.03,.005),n.block("gold",0,1.42,-.622,.56,.102,.02,.005),e.add("ink",new gt(.54,.084),{matrix:new Xe().makeRotationY(qe),at:[0,1.42,-.6335]}),gs(e,...t.fuel);let s=(o,a)=>[.03+(o-.5)*.062,.925-a*.115+.006*Math.sin(6*o),-.44+.02*a*a+.01*o];n.patch("cream",s,3,5,{lamp:.9}),n.patch("cream",s,3,5,{flip:!0}),n.hose("bronze",[[.03,.92,-.44],[.045,.99,-.42],[.07,1.075,-.35]],.0022,{steps:8,sides:4});for(let o=0;o<4;o++)n.block("seam",.034,.885-o*.018,-.4395+.002*o,.044-.012*(o===3),.0024,.002,5e-4);let r=[.7,1.62,-.655];n.block("dark",r[0],r[1],r[2]+.012,.1,.17,.03,.01);for(let o=-2;o<=2;o++)n.block("void",r[0],r[1]+.035+o*.013,r[2]-.004,.06,.005,.006,.001);n.drum("dial",[r[0],r[1]-.045,r[2]-.004],.0085,.01,{axis:[0,0,1],sides:12}),n.hose("gold",[[r[0],r[1]-.1,r[2]+.02],[r[0],r[1]-.115,r[2]-.01],[r[0],r[1]-.1,r[2]-.02]],.006,{steps:8}),n.lathe("dark",[[0,-.05],[.017,-.046],[.02,-.01],[.026,.012],[.032,.03],[.032,.05]],18,{at:[r[0],r[1]-.16,r[2]+.005],axis:[0,1,-.15]}),n.lathe("silver",[[.032,.046],[.033,.062],[.024,.078],[0,.084]],18,{at:[r[0],r[1]-.16,r[2]+.005],axis:[0,1,-.15]}),n.hose("rubber",ze(0,1,84).map(o=>{let a=[Ve(r[0],.725,o),Ve(r[1]-.212,.72,o)-.13*Math.sin(qe*o),Ve(r[2]+.01,-.63,o)],c=o*2*qe*15;return[a[0]+.013*Math.cos(c),a[1],a[2]+.013*Math.sin(c)-.012]}),.0036,{steps:112,sides:3}),n.plate("steel",[[-.7,2.08],[-.6,2.14],[-.56,2.14],[-.56,2.08]],1.24,.005,{plane:"zy"}),n.block("warm",0,2.083,-.625,1.1,.014,.05,.004,{shade:.55}),n.bake=null,n.frame.identity(),e.frame.identity()}var ps=[5.25,7,8.75,10.5,12.25],gu=n=>[[7.77,0],[7.77,2.3],[7.3-.34*n,3.45-.05*n],[6.95-.62*n,4.32-.16*n],[6-.75*n,4.8-.24*n],[1.95-.1*n,5.95-.5*n],[0,5.95-.5*n]];function ty(n,e,t){n.block("wall",0,3.15,14.12,16.2,6.3,.18,0,{shade:.2}),n.block("wall",0,6.39,9,16.2,.18,10.2,0,{shade:.28}),n.both(()=>{n.block("wall",8.09,3.15,9,.18,6.3,10.2,0,{shade:.3});for(let[y,m]of ps.entries()){let p=gu(y/(ps.length-1)),v=(R,T,S)=>(.34+.66*$t(T,7.5,1.2))*(1-.35*$t(S,.1,.5)),E=[[.52,-.1,"web"],[.18,-.1,"web"],[.18,-.21,"steel"],[.045,-.21,"gold"],[.02,-.21,"gold"],[0,-.19,"steel"],[0,-.06,"gold"],[0,-.045,"void"],[0,.045,"gold"],[0,.06,"steel"],[0,.19,"gold"],[.02,.21,"gold"],[.045,.21,"steel"],[.18,.21,"web"],[.18,.1,"web"],[.52,.1]];n.beam(p,E,{shade:v,at:[0,0,m],lamp:.02});for(let R of[2,3,4]){let[T,S]=p[R];n.bolt("bronze",[T+.11,S+.06,m-.21],.045,.02,[0,0,-1],{shade:.7})}if(n.block("steel",7.69,.62,m,.16,1.24,.5,.03,{shade:.75,lamp:.15}),n.block("gold",7.608,1.2,m,.012,.03,.44,.002,{shade:.8}),n.block("void",7.606,.74,m,.012,.62,.13,.002),n.block("service",7.601,.74,m,.012,.54,.045,.003),n.block("gold",7.6,.74,m,.016,.02,.14,.002),y===ps.length-1)continue;let x=m+.875,_=R=>1.1*Math.exp(-Math.abs(R-2.55)*1.25);n.patch("panel",(R,T)=>[7.93,Ve(.46,2.72,R),x+(T-.5)*1.3],6,4,{shade:(R,T)=>.35+.4*R,lamp:.5,uv:(R,T,[,S,M])=>[M,S]});let{tone:b}=n.last().attributes,{position:A}=n.last().attributes;for(let R=0;R<b.count;R++){let T=1-Math.min(1,Math.abs(A.getZ(R)-x)/.72)**2*.65;b.array[4*R+2]=255*In(_(A.getY(R))*T,0,1)}for(let R of[-.68,.68])n.block("steel",7.92,1.6,x+R,.07,2.3,.07,0,{shade:.5,lamp:.12});for(let R of[-.44,.44])n.block("bronze",7.922,1.45,x+R,.012,1.5,.014,.002,{shade:.8,lamp:.4});n.block("void",7.925,1.02,x,.012,.26,.52,0);for(let R=0;R<5;R++)n.block("steel",7.918,.93+R*.046,x,.014,.012,.5,.002,{shade:.8,lamp:.3});n.block("steel",7.52,2.86,x,.84,.1,1.36,0,{shade:.6}),n.block("gold",7.095,2.88,x,.014,.035,1.34,.003,{shade:.9}),n.block("dark",7.5,2.79,x,.5,.05,.9,0,{shade:.6}),n.block("service",7.5,2.762,x,.07,.012,.62,.003);for(let R of[-.62,-.31,0,.31,.62])n.rod("gold",[7.12,2.9,x+R],[7.12,3.36,x+R],.011,4,{shade:.8});for(let R of[3.12,3.36])n.rod("gold",[7.12,R,x-.69],[7.12,R,x+.69],R>3.2?.017:.009,6,{shade:.9});for(let R of[-.4,.4])n.plate("steel",[[7.95,2.8],[7.2,2.8],[7.95,2.4]],.035,.004,{at:[0,0,x+R],shade:.5,lamp:.2})}n.block("steel",7.88,.225,9,.22,.45,9.7,.012,{shade:.55}),n.block("gold",7.77,.44,9,.012,.022,9.7,.003,{shade:.8});for(let y of[.7,.96])n.rod("gold",[7.8,y,4.3],[7.8,y,13.7],.014,8,{shade:.7,lamp:.1});let d=44;((y,m)=>n.patch("wall",(p,v)=>[Math.round(p*d*2)%2?7.99:7.9,Ve(y,m,v),Ve(4.2,13.95,p)],d*2,2,{shade:(p,v)=>(Math.round(p*d*2)%2?.12:.75)*(1-.8*v),normal:()=>[-.94,0,-.34],flip:!0}))(2.95,6.2);for(let y=0;y<ps.length-1;y++){let m=gu(y/4),p=gu((y+1)/4);for(let v of[3,4,5]){let E=v===5?.3:.26;n.rod(v===4?"steel":"dark",[m[v][0]+.1,m[v][1]+E,ps[y]],[p[v][0]+.1,p[v][1]+E,ps[y+1]],v===4?.045:.07,6,{shade:.6})}n.rod("bronze",[m[5][0]-.7,m[5][1]+.22,ps[y]],[p[5][0]-.7,p[5][1]+.22,ps[y+1]],.022,6,{shade:.7})}});let i=44,s=5.6,r=d=>1.25*Math.exp(-d*.95);n.patch("wall",(d,g)=>{let y=Math.round(d*i*2);return[Ve(-s,s,d),Ve(.02,5.9,g),y%2?14.02:13.93]},i*2,[0,.06,.14,.25,.4,.6,1],{normal:d=>{let g=Math.round(d*i*2)%2?.3:-.3;return[g,0,-Math.sqrt(1-g*g)]},shade:(d,g)=>(Math.round(d*i*2)%2?.2:.9)*(1-.72*g)});{let{tone:d,position:g}=n.last().attributes;for(let y=0;y<d.count;y++)d.array[4*y+2]=255*In(r(g.getY(y)),0,1)*(d.array[4*y+1]>60?1:.3)}let o=(d,g)=>[[d,-.02,g],[d*.6,-.034,g],[-d*.6,-.034,g],[-d,-.02]],a=(d,g)=>.55+.45*Math.exp(-g*.5);n.both(()=>{for(let[g,y]of[[.022,[[.12,.1],[.12,3.05],[.46,3.4],[.46,3.75],[.9,4.06],[3.95,4.06]]],[.014,[[.27,.1],[.27,2.55],[.8,3.05],[.8,3.42],[1.22,3.72],[3.7,3.72],[4.5,3],[4.5,.1]]],[.014,[[.42,.1],[.42,2.1],[1.14,2.75],[1.14,3.1],[1.5,3.4],[3.45,3.4],[4.16,2.76],[4.16,.1]]],[.026,[[4.85,.1],[4.85,3.2],[3.95,4.06]]]])n.beam(y,o(g,"inlay"),{at:[0,0,13.92],shade:a,lamp:.25});let d=[[5.35,0],[5.35,3.5],[4.3,4.5],[1.75,4.98],[0,4.98]];n.beam(d,[[.62,-.02,"web"],[.2,-.02,"web"],[.2,-.1,"steel"],[.03,-.1,"inlay"],[0,-.075,"steel"],[0,.2]],{at:[0,0,13.84],shade:(g,y)=>.3+.5*$t(y,6,.5),lamp:.1}),n.block("wall",6.9,2.9,13.93,2.3,5.8,.06,.01,{shade:.25});for(let g=0;g<4;g++)n.block("steel",1+g*1.18,.17,13.86,.78,.16,.1,.012,{shade:.6}),n.block("service",1+g*1.18,.18,13.806,.5,.035,.012,.003);n.block("inlay",2.72,.3,13.86,5.2,.02,.06,.004,{shade:.9})});let c=5.4,l=13.72,h=(d,g)=>ze(0,16,16).slice(0,-1).map(y=>{let m=y*qe/8,p=g*(y%2?.765:1);return[d+p*Math.cos(m),c+p*Math.sin(m)]});n.plate("navy",[[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.06,.012,{at:[0,0,l+.06],shade:.85});let u=(d,g)=>{let y=[...d,d[0],d[1]];n.beam(y,[[g,0,"gold"],[g*.3,-.022,"gold"],[-g,0]],{at:[0,0,l+.022]})};u([[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.02);for(let d of[-1.24,0,1.24])u(h(d,.345),.02),u(h(d,.2),.011);for(let d of[-.62,.62])for(let g of[-1,1])n.beam([[d-.275,c+g*.12],[d-.13,c],[d,c+g*.13],[d+.13,c],[d+.275,c+g*.12]],[[.013,0,"gold"],[0,-.018,"gold"],[-.013,0]],{at:[0,0,l+.02]});n.block("gold",0,4.68,13.74,2.36,.3,.06,.014),n.block("dark",0,4.68,13.71,2.3,.245,.02,.006),e.add("ink",new gt(2.2,.2),{matrix:new Xe().makeRotationY(qe),at:[0,4.68,13.697]}),gs(e,...t.sign);let f=(d,g)=>ze(0,4,4).map(y=>[d*Math.cos(y*qe/2+g),d*Math.sin(y*qe/2+g)]);for(let d of[0,qe/4])for(let[g,y,m,p,v]of[["gold",.9,1,.05,5.12],["work",.925,.975,.012,5.09]]){let E=f(m*1.05,d),x=f(y*1.05,d);for(let _=0;_<4;_++){let b=[E[_],E[_+1],x[_+1],x[_]];n.plate(g,b,p,.002,{plane:"xz",at:[0,v+(d?.003:0),8.9],lamp:0})}}for(let[d,g]of[[.74,.74],[-.74,.74],[.74,-.74],[-.74,-.74]])n.rod("bronze",[d,5.13,8.9+g],[d*.8,6.3,8.9+g*.8],.012,6)}function ny(n){let a=new Uint8Array(81920),c=(u,f)=>1-$t(u,0,f);for(let u=0;u<160;u++)for(let f=0;f<256;f++){let d=Ve(-7.6,7.6,(f+.5)/256),g=Ve(4.3,13.75,(u+.5)/160),y=1-$t(Math.hypot(d/5.1,(g-9.4)/4.1),.34,1),m=.22+.78*op(d*.97,.1,9.4+(g-9.4)*.97,.26);for(let[E,x,_]of[[0,8.12,.34],[-1.95,10.55,.46],[1.95,10.55,.46],[-.95,8.18,.3]])m*=1-.8*c(Math.hypot(d-E,g-x),_);for(let[E,x,_,b]of[[4.6,6.6,.56,.42],[-6,6.6,.74,.62]])m*=1-.9*c(Math.hypot(Math.max(0,Math.abs(d-E)-_),Math.max(0,Math.abs(g-x)-b)),.42);let p=Math.max(c(Math.hypot(d-4.6,g-5.3),1.7)*.4,c(Math.hypot(d+6,g-5.5),1.5)*.34),v=2*(u*256+f);a[v]=255*In(Math.max(y,p),0,1),a[v+1]=255*In(m,0,1)}let l=new Gt(a,256,160,Br);l.magFilter=l.minFilter=vt,l.needsUpdate=!0;let h=new Re(new gt(7.6- -7.6,13.75-4.3).rotateX(-qe/2),new Mt({transparent:!0,depthWrite:!1,toneMapped:!1,blending:xc,blendSrc:yc,blendDst:vc,uniforms:{map:{value:l},power:n.power,direct:{value:0}},vertexShader:`
      varying vec2 st;
      void main() {
        st = vec2(uv.x, 1. - uv.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform sampler2D map;
      uniform float power, direct;
      varying vec2 st;
      void main() {
        vec2 light = texture2D(map, st).rg;
        // Half is neutral: the blend doubles the product of source and deck.
        vec3 edge = mix(vec3(.6, .76, 1.), vec3(1.), smoothstep(0., .5, light.r));
        vec3 gain = light.g * edge * (1. + power * light.r * vec3(3.1, 2.4, 1.5));
        // Without a linear target the deck below is already display colour.
        gl_FragColor = vec4(.5 * mix(gain, pow(gain, vec3(.36)), direct), 1.);
      }`}));return h.position.set((-7.6+7.6)/2,.016,(4.3+13.75)/2),h.name="Hangar deck light",h.onBeforeRender=u=>{h.material.uniforms.direct.value=u.getRenderTarget()?0:1},h}function Dl(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=t.getContext("2d"),s={};function r(c,l,h,u,f,d){s[c]=[l/n,1-(h+f)/e,(l+u)/n,1-h/e],i&&(i.save(),i.beginPath(),i.rect(l,h,u,f),i.clip(),i.translate(l,h),d(u,f),i.restore())}function o(c,l,h,u,f,d=600,g=0){i.font=d+" "+u+"px sans-serif",i.fillStyle=f,i.textBaseline="middle",i.textAlign="center";let y=[...c].reduce((p,v)=>p+i.measureText(v).width+g,-g),m=l-y/2;for(let p of c){let v=i.measureText(p).width;i.fillText(p,m+v/2,h),m+=v+g}}function a(){let c=new Rn(t);return c.colorSpace=wt,c.anisotropy=4,c}return{ctx:i,art:s,cell:r,text:o,print:a}}function iy(){let{ctx:n,art:e,cell:t,text:i,print:s}=Dl(1024,1024),r=o=>(a,c)=>{n.fillStyle="#0b1d38",n.fillRect(0,0,a,c),n.strokeStyle="#c9924f",n.lineWidth=3,n.strokeRect(6,6,a-12,c-12),i(o,a/2,c*.53,c*.5,"#f3dfba",600,c*.06)};return t("sign",0,0,1024,93,(o,a)=>i("BAY  03    /    SURVEY",o/2,a*.54,66,"#ffe0ab",600,9)),t("tug",0,100,620,96,r("TUG   /   02")),t("fuel",0,204,620,96,r("FUEL   /   06")),t("ground",0,310,320,96,(o,a)=>{i("GROUND POWER",o/2,a*.34,33,"#22344fd8",600,2),i("28 V",o/2,a*.76,28,"#22344fd8",600,3)}),t("service",330,310,400,130,(o,a)=>{n.strokeStyle="#22344fc8",n.lineWidth=3,n.strokeRect(5,5,o-10,a-10),i("SERVICE PANEL",o/2,a*.32,36,"#22344fd8",600,2),i("QUARTER TURN TO OPEN",o/2,a*.7,23,"#22344fd8",500,2)}),t("dial",0,450,512,512,o=>{n.translate(o/2,o/2),n.strokeStyle="#3c2a1c",n.lineWidth=2.5,n.beginPath(),n.arc(0,0,178,.75*qe,2.25*qe),n.stroke();for(let c=0;c<=40;c++){let l=(-.75+1.5*c/40)*qe,h=c%5===0;n.lineWidth=h?8:3,n.beginPath(),n.moveTo(214*Math.sin(l),-214*Math.cos(l)),n.lineTo((h?172:193)*Math.sin(l),-(h?172:193)*Math.cos(l)),n.stroke()}n.lineWidth=11,n.strokeStyle="#a5562c",n.beginPath(),n.arc(0,0,150,.75*qe,.92*qe),n.stroke();let a=n.createRadialGradient(0,0,130,0,0,256);a.addColorStop(0,"#6b431c00"),a.addColorStop(1,"#6b431c88"),n.fillStyle=a,n.fillRect(-o/2,-o/2,o,o)}),{sheet:s(),art:e}}function ap(n){let e=aa({ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.22,0,.3],gold:[14918487,.8,.27,.2],inlay:[13011528,.8,.44,.3],polished:[16766354,.9,.16,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.9,.23,.24],steel:[5265510,.72,.38,.38],dark:[1843756,.45,.5,.3],web:[2765378,.6,.42,.45],wall:[1845824,.4,.5,.4],panel:[1321546,.25,.42,.25],void:[197896,0,.9],throat:[1924472,.3,.5,0,0,.75],rubber:[1514016,0,.82],seam:[7035461,.2,.6],bare:[11840672,.75,.38,.5],primer:[9146236,.1,.62],cream:[15325364,0,.72],leather:[7618591,0,.48,0,.1,.3],cabin:[1780290,.1,.7,0,0,.3],boot:[4860952,0,.46,0,.1,.22],service:[16751166,0,.4,0,0,3],warm:[16765594,0,.4,0,0,2.4],work:[16773334,0,.4,0,0,3.2],dial:[16758629,0,.4,0,0,1.7],ion:[8381695,0,.4,0,0,2.4],beacon:[16771528,0,.3,0,0,1.4],power:[12186111,0,.4,0,0,1.2],fuel:[15184474,0,.35,0,0,.3]}),{sheet:t,art:i}=iy(),s=aa({glass:[795206,.3,.06],ink:[16777215,.05,.5,0,1]}),r={sunrise:{value:1},service:{value:1},power:{value:1}},o={value:new Ce(15128766)};function a(v,E,x,_){return{lampAt:{value:new Bt(...v)},lampTint:{value:new Ce(...E)},lampCone:{value:new ae(...x)},baked:{value:new ae(..._)},sunrise:r.sunrise,service:r.service,seamGround:o}}let c=[a([0,5.1,8.7],[2.1,1.76,1.32],[.42,.74],[1,0]),a([4.2,3.9,4.4],[1.9,1.6,1.2],[.3,.7],[1,0]),a([-6.1,3.7,4.7],[1.6,1.36,1.05],[.3,.7],[1,0]),a([0,5.1,8.9],[1.9,1.75,1.55],[-.25,.85],[0,1]),a([0,5.1,8.4],[4.2,3.5,2.6],[.2,.7],[0,0])],l=c.map(v=>v.lampTint.value.clone()),h=la(e),u=la(s),f=(v,E,x)=>{v(h,u,i),n.add(h.take(ca(e,c[E],{bay:!0}),"Hangar "+x))};f(Yv,0,"aircraft"),f(Qv,1,"rover"),f(ey,2,"pumps"),f(ty,3,"frames"),n.add(u.take(ca(s,c[4],{bay:!0,overlay:t}),"Hangar glazing and labels")),n.add(ny(r));let{slot:d,paint:g}=e,y=new Ce(16751166),m=new Ce(16730658),p=new Ce;return{update(v,E){let{dawn:x=.5,alert:_=0}=E??{};r.sunrise.value=x<.5?Ve(.06,1,x*2):Ve(1,2.1,x*2-1),r.service.value=1-.8*_,r.power.value=1-.72*_,c.forEach((b,A)=>b.lampTint.value.copy(l[A]).multiplyScalar(1-(A===1?.35:.74)*_)),p.copy(y).lerp(m,_),g[d.service].set(p.r,p.g,p.b,Ve(3,1.1,_)),g[d.work].w=Ve(3.2,.35,_),g[d.warm].w=Ve(2.4,.9,_),g[d.power].w=Ve(1.1,4.2,_),g[d.beacon].w=1.3+.5*Math.sin(v*.9)}}}var ha=new z;function Zn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ha.copy(e),ha[i]=0,ha.normalize();let l=.5*o/(o+a),h=1-ha.angleTo(n)/c;return Math.sign(ha[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Ji=class n extends nt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,h=new z(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,y=new z,m=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:y.set(1,0,0),d[v+0]=Zn(y,l,"z","y",r,i),d[v+1]=1-Zn(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),d[v+0]=1-Zn(y,l,"z","y",r,i),d[v+1]=1-Zn(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),d[v+0]=1-Zn(y,l,"x","z",r,e),d[v+1]=Zn(y,l,"z","x",r,i);break;case 3:y.set(0,-1,0),d[v+0]=1-Zn(y,l,"x","z",r,e),d[v+1]=1-Zn(y,l,"z","x",r,i);break;case 4:y.set(0,0,1),d[v+0]=1-Zn(y,l,"x","y",r,e),d[v+1]=1-Zn(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),d[v+0]=Zn(y,l,"x","y",r,e),d[v+1]=1-Zn(y,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var sy={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Mission complete"},ry=["EARLY","MIDDLE","LATE"],yu="#89f8f2",cp="#ffc26d";function oy(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");if(!e)throw new Error("Enamel inlay requires Canvas 2D.");let t=e.createImageData(512,512),i=4889;for(let r=0;r<t.data.length;r+=4){i=Math.imul(1664525,i)+1013904223>>>0;let o=(i>>>28)-8;t.data[r]=12+o,t.data[r+1]=43+o,t.data[r+2]=89+2*o,t.data[r+3]=255}e.putImageData(t,0,0),e.lineJoin="round",e.shadowColor="#000b18",e.shadowBlur=4,e.shadowOffsetY=3;for(let r=0;r<=2;r++)for(let o=0;o<=2;o++){e.save(),e.translate(256*o,256*r),e.strokeStyle="#bc813f",e.lineWidth=3.7;for(let a=0;a<2;a++)e.scale(-1,1),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(13,60,48,59,57,71),e.lineTo(71,71),e.lineTo(71,85),e.bezierCurveTo(82,118,116,118,128,128),e.bezierCurveTo(116,138,82,138,71,171),e.lineTo(71,185),e.lineTo(57,185),e.bezierCurveTo(48,197,13,196,0,256),e.stroke();e.fillStyle="#efbc74";for(let a=0;a<4;a++)e.beginPath(),e.ellipse(10,0,10,4,0,0,2*Math.PI),e.fill(),e.rotate(Math.PI/2);e.restore()}let s=new Rn(n);return s.wrapS=s.wrapT=Pt,s.colorSpace=wt,s.anisotropy=4,s}function ay(n){let e=document.createElement("canvas");e.width=1200,e.height=n?180:360;let t=e.getContext("2d");if(!t)throw new Error("Terminal displays require Canvas 2D.");let i=new Rn(e);i.colorSpace=wt,i.anisotropy=4;let s=new yt({map:i,toneMapped:!1}),r=new Re(new gt(1.16,n?.174:.348),s),o=t.createLinearGradient(0,0,0,e.height);o.addColorStop(0,"#0e2b40"),o.addColorStop(.35,"#071c31"),o.addColorStop(1,"#031223");function a(l,h,u,f,d,g){t.fillStyle=d,t.font="bold "+f+"px Menlo, Consolas, monospace",t.fillText(l,h,u,g)}function c(l,h,u,f){let d=h?cp:yu,g=h?"ACTIVE":"STANDBY",y=h?sy[u.scene]:"Awaiting link";if(t.fillStyle=o,t.fillRect(0,0,1200,e.height),t.fillStyle=d,t.fillRect(0,0,13,e.height),n){a(l,40,77,66,"#edfaff",285),a(g,40,146,58,d,285),t.fillStyle="#507081",t.fillRect(350,24,3,132),a(y,390,121,90,d,783),i.needsUpdate=!0;return}if(a(l,48,105,90,"#edffff",760),a(g,866,88,62,d,300),t.fillStyle="#417081",t.fillRect(48,138,1100,3),f)f.forEach((m,p)=>{let v=48+567*p;a((p?"R":"L")+" / "+ry[u.row]+"  #"+m.seq,v,216,49,yu,520);let E=l==="02 GATE"?"Slot "+m.slot:"Rx "+m.receipt;a(E,v,313,79,"#e9f6f6",516)});else{a(y,48,245,85,d,1030);for(let m=0;m<36;m++)t.fillStyle=m%6?"#396471":d,t.fillRect(50+31*m,305,16,9)}i.needsUpdate=!0}return{mesh:r,paint:c}}function lp(n){let e=(M,w=.45,C=.38)=>new it({color:M,metalness:w,roughness:C}),t=e(15850172,.18,.25),i=e(1059409,.34,.27),s=e(2503750,.55,.32),r=e(15115602,.64,.24),o=e(9982758,.58,.33),a=e(331288,.28,.26),c=new it({map:oy(),metalness:.29,roughness:.28}),l=(M,w)=>new yt({color:new Ce(M).multiplyScalar(w),toneMapped:!1}),h=l(yu,1.15),u=l(cp,1.95),f=l(16755526,1.4),d=new Map;function g(M,w,C,P,I,L){if(C===c){let{position:D,uv:H}=w.attributes;for(let k=0;k<D.count;k++)H.setXY(k,D.getX(k)/.42,D.getY(k)/.42)}let N=w.index?w.toNonIndexed():w;N!==w&&w.dispose(),N.translate(P,I,L).applyMatrix4(M),d.has(C)||d.set(C,[]),d.get(C).push(N)}function y(M,w,C,P,I,L,N,D,H=0){g(M,H?new Ji(L,N,D,H>.025?2:1,H):new nt(L,N,D),w,C,P,I)}function m(M,w,C,P,I,L,N){let D=new Ct(L,L,N,L>.08?48:20);g(M,D.rotateX(Math.PI/2),w,C,P,I)}function p(M,w,C,P,I,L,N){g(M,new Xt(L,N,6,L>.08?48:24),w,C,P,I)}function v(M,w,C,P,I){return w.position.set(C,P,I),w.applyMatrix4(M),n.add(w),w}function E(M){y(M,a,0,.029,0,1.66,.058,.546,.025),y(M,o,0,.069,0,1.61,.043,.518,.018),y(M,f,0,.091,0,1.55,.009,.493),y(M,s,0,.13,0,1.57,.07,.5,.029),y(M,i,0,.44,-.042,1.344,.607,.372,.069),y(M,a,0,.421,.144,.997,.398,.034,.014);for(let w=0;w<8;w++)y(M,s,0,.252+w*.047,.165,.964,.018,.023,.005);for(let w of[-1,1]){let C=w*.624;y(M,s,C,.432,-.01,.235,.566,.444,.079),y(M,o,C,.42,.2,.134,.476,.034,.017),y(M,a,C,.42,.215,.091,.45,.023,.01),y(M,r,C,.42,.224,.042,.424,.019,.008),y(M,f,C,.452,.234,.012,.234,.004);for(let P of[.198,.636])y(M,r,C,P,-.01,.245,.03,.465,.014)}y(M,a,0,.665,-.008,1.7,.055,.452,.024),y(M,o,0,.696,-.008,1.743,.029,.477,.014),y(M,s,0,.733,-.023,1.77,.065,.484,.031)}function x(M,w){let C=new Lt,P=w?-.4:-.298;C.moveTo(-.77,P),C.lineTo(.77,P),C.quadraticCurveTo(.873,P,.873,P+.109),w?(C.lineTo(.873,-.178),C.bezierCurveTo(.873,-.015,.728,-.033,.637,.14),C.bezierCurveTo(.532,.34,.464,.397,.256,.397),C.lineTo(-.256,.397),C.bezierCurveTo(-.464,.397,-.532,.34,-.637,.14),C.bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178)):(C.lineTo(.873,.142),C.quadraticCurveTo(.873,.298,.716,.298),C.lineTo(-.716,.298),C.quadraticCurveTo(-.873,.298,-.873,.142)),C.lineTo(-.873,P+.109),C.quadraticCurveTo(-.873,P,-.77,P),C.closePath();let I=new en(C,{depth:.037,bevelEnabled:!1,curveSegments:9}),{position:L}=I.attributes,N=M.elements[6],D=M.elements[5];for(let k=0;k<L.count;k++){let G=L.getY(k),$=L.getZ(k)-.037;if($<-.02){let j=-(w?.265:.323)-G*N;L.setY(k,G+N*j),L.setZ(k,D*j)}else L.setZ(k,$)}I.computeVertexNormals(),g(M,I,s,0,0,0);function H(k,G,$,j,W){let K=new en(C,{curveSegments:8,depth:.006,bevelSize:W,bevelThickness:W,bevelSegments:2});g(M,K.scale(G,$,1),k,0,0,j)}H(o,1,1,-.005,.018),H(r,.976,.956,.008,.01),H(a,.946,.905,.019,.005),H(c,.926,.879,.024,.003)}function _(M){m(M,a,0,.024,.041,.144,.022),p(M,o,0,.024,.051,.133,.009),m(M,o,0,.024,.054,.131,.025),p(M,r,0,.024,.065,.126,.006),m(M,a,0,.024,.064,.108,.015),m(M,o,0,.024,.074,.101,.013),p(M,r,0,.024,.081,.094,.002);let C=[];for(let L=0;L<16;L++){let N=L*Math.PI/8,D=L%2?.029:.089;C.push([D*Math.sin(N),D*Math.cos(N),.082])}let P=[];for(let L=0;L<C.length;L++)P.push(0,0,.111,...C[(L+1)%C.length],...C[L]);let I=new je;return I.setAttribute("position",new Ee(P,3)),I.setAttribute("uv",new Ee(new Float32Array(P.length/3*2),2)),I.computeVertexNormals(),g(M,I,r,0,.024,0),v(M,new Re(new Xt(.114,.007,8,56),u),0,.024,.068)}function b(M){function w(C,P,I,L){let N=new Ct(I,I,L,36).rotateZ(Math.PI/2);g(M,N,C,P,.221,.135)}w(t,0,.053,.54);for(let C of[-1,1]){let P=.31*C;y(M,a,P,.215,.041,.12,.166,.028,.013),y(M,o,P,.211,.088,.101,.14,.118,.033),w(o,P,.076,.102),w(r,C*.278,.082,.022),w(r,C*.331,.077,.041),w(s,C*.263,.065,.009),w(a,C*.355,.063,.017),w(r,C*.367,.058,.01),m(M,o,P,.221,.207,.015,.015),m(M,a,P,.221,.214,.007,.008);for(let[I,L]of[[.734,-.161],[.688,-.29],[.542,.087]])m(M,a,I*C,L,.035,.024,.009),m(M,r,I*C,L,.042,.019,.009),y(M,o,I*C,L,.047,.025,.004,.002)}}function A(M){function w(C,P,I,L,N,D=-.1){g(M,new Ct(I,L,N,36),C,.69,P,D)}w(s,1.094,.074,.114,.41,-.139),w(o,1.286,.141,.072,.084),w(a,1.328,.155,.155,.019),w(f,1.339,.152,.152,.009),w(r,1.352,.164,.16,.018),w(s,1.37,.159,.164,.02)}function R(M,w,C,P){let I=M==="main",L=new Xe().makeTranslation(C,0,P),N=new Xe().makeRotationX(-.54).setPosition(C,1.016,P+(I?0:.058));E(L),x(N,I);let D=I?-.241:0,H=I?.174:.348;y(N,o,0,D,.034,1.245,H+.079,.023,.011),y(N,r,0,D,.043,1.222,H+.06,.018,.008),y(N,a,0,D,.05,1.207,H+.048,.021,.01);let k=ay(I);v(N,k.mesh,0,D,.061);let G;if(I)G=_(N),b(N),A(L);else{G=v(N,new Re(new nt(.36,.013,.006),h),0,.186,.062);for(let j of[-1,1]){let W=j*.715;for(let K of[-1,1])m(N,r,W,K*.207,.038,.012,.009);for(let K of[-1,1])y(N,a,W+K*.04,.088,.043,.07,.146,.024,.01),M==="gate"?(m(N,o,W+K*.04,.07,.065,.027,.026),y(N,r,W+K*.04,.097,.083,.023,.069,.022,.006)):y(N,t,W+K*.04,.09,.063,.052,.102,.024,.008);for(let K=0;K<3;K++)y(N,K?s:r,W,-.044-K*.054,.047,.133,.04,.028,.007)}}let $=[];if(!I)for(let j of[-1,1]){let W=j*.406;y(L,s,W,1.305,-.169,.62,.359,.172,.038),y(L,i,W,1.373,-.136,.748,.339,.247,.075),y(L,o,W,1.373,-.037,.719,.325,.102,.049),y(L,r,W,1.373,-.008,.704,.308,.059,.029),y(L,a,W,1.373,.013,.679,.284,.031,.015);for(let K of[-.291,.291])for(let V of[-.1,.1])m(L,o,W+K,1.373+V,.03,.011,.008);if(M==="gate"){y(L,o,W,1.373,.034,.493,.024,.014),y(L,h,W,1.373,.042,.399,.004,.004);for(let K of[-.199,0,.199]){let V=W+K;m(L,s,V,1.373,.04,.066,.024),p(L,o,V,1.373,.051,.057,.006),m(L,a,V,1.373,.052,.042,.009),p(L,s,V,1.373,.057,.033,.003)}$.push(v(L,new Re(new Ct(.062,.073,.043,32).rotateX(Math.PI/2),r),W,1.373,.077))}else y(L,s,W,1.377,.048,.516,.142,.056,.024),y(L,a,W,1.392,.071,.457,.074,.03,.01),y(L,r,W,1.307,.064,.533,.021,.092,.007),y(L,o,W,1.441,.078,.404,.012,.016,.005),y(L,h,W,1.441,.087,.256,.005,.003),$.push(v(L,new Re(new Ji(.348,.043,.105,2,.009),t),W,1.392,.103))}return(j,W,K)=>{let V=M===K,ne=["trace","proof","contain","outcome","solved"].includes(j.scene)&&M!=="main"?W:null;k.paint(w,V,j,ne),G.material=V?u:h,$.forEach((le,he)=>{let me=ne?.[he];if(M==="gate"){le.visible=!!me;let De=me?.slot==="A"?-.199:me?.slot==="B"?.199:0;le.position.x=C+(he?.406:-.406)+De}else le.visible=me?.receipt==="A"||me?.receipt==="B"})}}let T=[R("main","01 MAIN",0,-.28),R("gate","02 GATE",-4,-5.28),R("archive","03 ARCHIVE",4,-5.28)];for(let[M,w]of d){n.add(new Re(bt(w),M));for(let C of w)C.dispose()}d.clear();function S(M,w,C){for(let P of T)P(M,w,C)}return S({scene:"deck"},[],"main"),{update:S}}var Jr=6.3,_u=Math.PI*2;function cy(){return new Mt({transparent:!0,depthWrite:!1,side:un,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function ly(){let n=document.createElement("canvas");n.width=768,n.height=320;let e=n.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new Rn(n);return t.colorSpace=wt,t.anisotropy=4,new yt({map:t,toneMapped:!1})}function hy(){return new Mt({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function uy(){let n=[],t=_u/10;for(let i=0;i<10;i++){let s=new gt(1,1,8,12),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)+.5,c=r.getY(o)+.5,l=t*(i-1.025*a)+.78*(1-c)**2,h=.253+.146*c,u=.047+.037*c+.024*a+.006*Math.sin(Math.PI*a);r.setXYZ(o,h*Math.cos(l),h*Math.sin(l),u)}s.computeVertexNormals(),n.push(s)}return bt(n)}function hp(n){let e=new at;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,n.add(e);function t(S,M,w,C=0,P=0,I=0){let L=new Re(M,w);return L.position.set(C,P,I),S.add(L),L}let i=new it({color:2178138,metalness:.63,roughness:.26}),s=new it({color:264984,metalness:.49,roughness:.28}),r=new it({color:14524764,metalness:.69,roughness:.24}),o=new it({color:4982534,emissive:16721674}),a=new yt({color:16758340,toneMapped:!1}),c=t(e,new gt(16,Jr),cy(),0,0,-.05),l=new at;e.add(l),t(l,new nt(16,.18,.092),s),t(l,new nt(16,.018,.008),o,0,-.06,.05),t(l,new nt(16,.014,.01),r,0,.079,.05);let h=[],u=[];for(let S=-8;S<8;S++){h.push(new nt(.976,.094,.01).translate(S+.5,.022,.051));for(let M=0;M<3;M++)u.push(new nt(.044,.06,.004).rotateZ(Math.sign(S+.5)*.44).translate(S+.41+M*.09,.022,.058))}t(l,bt(h),i),t(l,bt(u),a);let f=l.clone();e.add(f);let d=new at;t(d,new Ji(1.4,.63,.072,2,.036),r),t(d,new gt(1.348,.571),ly(),0,0,.037),d.position.set(-4.17,.86,0);let g=d.clone();g.position.x=-d.position.x,e.add(d,g);let y=new at;e.add(y);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([S,M])=>new ae(S,M));t(y,new ci(m,80),s).rotation.x=Math.PI/2,t(y,new ko(.4,.495,80),i,0,0,.083);let p=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([S,M,w])=>new Xt(S,M,8,80).translate(0,0,w));t(y,bt(p),r),t(y,new Xt(.423,.007,6,80),o,0,0,.094),t(y,new Ct(.238,.248,.05,64,1,!0),s,0,0,.077).rotation.x=Math.PI/2;let v=new at;y.add(v);let E=[],x=[];for(let S=0;S<12;S++){let M=S*_u/12;E.push(new Xt(.471,.008,6,9,.29).rotateZ(M+.117)),x.push(new Ho(.021).translate(.47,0,0).rotateZ(M))}t(y,bt(E),a,0,0,.087),t(y,bt(x),r,0,0,.088),t(v,uy(),i);let _=new tn(.24,64,20,0,_u,0,Math.PI/2);_.rotateX(Math.PI/2).scale(1,1,.52);let b=t(y,_,hy(),0,0,.077),A=0;function R(S,M,w){if(A=lt.clamp(A+(w?1.18:-1.48)*M,0,1),e.visible=A>0,!e.visible)return;let C=lt.smootherstep(A,0,1),P=Jr*(1-C),I=Math.min(1,Jr*C/.36);l.scale.y=f.scale.y=I,l.position.y=P+.09*I,f.position.y=Jr-.09*I,c.position.y=Jr-Jr*C/2,c.scale.y=C;let L=lt.smoothstep(C,.82,1);d.visible=g.visible=L>0,d.scale.y=g.scale.y=L,y.position.y=3.38+.047*Math.sin(S*1.8),y.scale.setScalar(lt.smoothstep(C,.52,.77)),y.visible=C>.52,v.rotation.z=S*.17+(1-C)*3;let N=.15*(1+Math.cos(4*S))+(1-L)*Math.pow(Math.cos(10*A),4);b.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(S*1.36)),b.material.uniforms.flash.value=N,o.emissiveIntensity=1.05+N*1.65,c.material.uniforms.clock.value=S,c.material.uniforms.flash.value=N}function T(S){e.rotation.y=S?Math.PI:0}return{update:R,faceLab:T}}var mi=Math.PI,xs=14732979,_n=927565,Jn=2571347,Ks=463647,rn=13797951;function dy(){let e=new Uint8Array(65536);for(let i=0;i<128;i++)for(let s=0;s<128;s++){let r=(s+.5)/128,o=(i+.5)/128,a=.5-.25*Math.cos(2*mi*o),c=Math.abs(Math.abs(2*r-1)-a),l=Math.hypot(Math.abs(2*r-1)-.25,2*Math.min(o,1-o)),h=3*Math.sin(s*419+i*31)*Math.cos(i*19-s*37),u=4*(s+i*128),f=l<.042?1:.65*(1-lt.smoothstep(c,.006,.025));e[u]=12+147*f+h,e[u+1]=37+68*f+h,e[u+2]=78-24*f+h,e[u+3]=255}let t=new Gt(e,128,128);return t.colorSpace=wt,t.magFilter=vt,t.minFilter=Dt,t.generateMipmaps=!0,t.wrapT=t.wrapS=Pt,t.needsUpdate=!0,t}function Mn(n,e,t,i,s){let r=new at;return r.name=e,r.position.set(t,i,s),n.add(r),r}function up(n){let e=Mn(n,"Vega",0,0,0),t=new it({vertexColors:!0,metalness:.41,roughness:.29}),i=new it({map:dy(),metalness:.29,roughness:.26}),s=new it({color:15901518,metalness:.73,roughness:.23}),r=new it({color:200736,metalness:.48,roughness:.16}),o=new it({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new yt({vertexColors:!0}),c=new it({color:10176790,emissive:16749086}),l=new it({color:15246165,emissive:16747284}),h=new Map;function u(D,H,k,G,$,j,W=0,K=0,V=0){if(H.index){let le=H.toNonIndexed();H.dispose(),H=le}let X=k.isMaterial?k:t;if(X.map||H.deleteAttribute("uv"),H.rotateX(W).rotateY(K).rotateZ(V).translate(G,$,j),X===t){let le=new Ce(k),he=new Float32Array(H.attributes.position.count*3);for(let me=0;me<he.length;me+=3)le.toArray(he,me);H.setAttribute("color",new ht(he,3))}h.has(D)||h.set(D,new Map);let ne=h.get(D);ne.has(X)||ne.set(X,[]),ne.get(X).push(H)}function f(D,H,k,G,$,j,W,K,V,...X){let ne=new Ji(j,W,K,V>.075?5:V>.04?3:V>.01?2:1,V);if(H===i){let le=ne.attributes.uv;for(let he=0;he<le.count;he++)le.setXY(he,le.getX(he)*3,le.getY(he)*2)}u(D,ne,H,k,G,$,...X)}function d(D,H,k,G,$,j,W,K,V="y"){let X=j<.012?8:j<.07?16:32;u(D,new Ct(j,W,K,X),H,k,G,$,V==="z"?mi/2:0,0,V==="x"?-mi/2:0)}function g(D,H,k,G,$,j,W,K="x"){u(D,new Xt(j,W,6,j>.06?36:24),H,k,G,$,0,K==="x"?mi/2:0)}function y(D,H,k,G,$,j,W){let K=[],V=[],X=[],he=mi*j/2,me=G-2*j,De=$-2*j,O=4*he+2*(me+De),ce=[0,he+me,2*he+me+De,3*he+2*me+De,O];for(let[oe,[re,ye]]of W.entries())for(let de=0;de<37;de++){let fe=Math.floor(de/9),Ge=de%9/8,ke=(fe+Ge)*mi/2,B=(fe===1||fe===2?-1:1)*(G/2-j),U=(fe%4<2?1:-1)*($/2-j);if(K.push(B+(j+ye)*Math.cos(ke),U+(j+ye)*Math.sin(ke),re),V.push(14*(ce[fe]+he*Ge)/O,oe/(W.length-1)),de&&oe){let Y=oe*37+de;X.push(Y-37-1,Y-37,Y,Y-37-1,Y,Y-1)}}let se=new je;se.setIndex(X),se.setAttribute("position",new Ee(K,3)),se.setAttribute("uv",new Ee(V,2)),se.computeVertexNormals(),u(D,se,H,0,k,0)}function m(D,H,k,G,$){let j=new Lt;for(let W=0;W<16;W++){let K=W*mi/8,V=W%2?G*.58:G;j[W?"lineTo":"moveTo"](Math.sin(K)*V,Math.cos(K)*V)}j.closePath(),u(D,new Fs(j),$,0,H,k)}let p=Mn(e,"Pelvis",0,.59,0),v=Mn(p,"Breathing chassis",0,.085,0);f(p,_n,0,.012,0,.325,.138,.214,.06),f(p,Jn,0,.023,0,.332,.032,.22,.015),f(p,rn,0,.024,.111,.072,.03,.009,.004),d(p,Ks,0,.095,0,.111,.121,.08),d(p,rn,0,.097,0,.118,.118,.014),f(v,xs,0,.167,0,.39,.274,.278,.094),f(v,i,0,.175,.094,.283,.235,.114,.055),y(v,s,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),f(v,Jn,0,.167,-.112,.253,.213,.103,.046);for(let D=0;D<4;D++)f(v,Ks,0,.118+D*.031,-.164,.146,.013,.01,.004);d(v,Ks,0,.198,.15,.061,.061,.012,"z"),g(v,s,0,.198,.156,.056,.0045,"z"),m(v,.198,.157,.051,s),m(v,.198,.158,.031,_n),m(v,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((D,H)=>{for(let[k,G,$,j]of D){let W=($-k)*.022,K=(j-G)*.028;u(v,new nt(Math.hypot(W,K)+.003,.0045,.003),xs,(H-1.5)*.035+(k+$-1)*.011,.098+(G+j)*.014,.152,0,0,Math.atan2(K,W))}}),d(v,Jn,0,.313,0,.093,.111,.071),d(v,rn,0,.307,0,.105,.105,.015);let x=Mn(v,"Gimbal",0,.342,0);f(x,xs,0,.151,-.01,.521,.352,.398,.128),y(x,i,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let D of[-.077,.027])y(x,s,.151,.521,.352,.128,[[D-.005,-.001],[D-.003,.006],[D+.003,.006],[D+.005,-.001]]);y(x,_n,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),y(x,s,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),f(x,r,0,.151,.157,.473,.262,.116,.057),f(x,_n,0,.15,-.195,.225,.095,.04,.019),f(x,o,0,.151,-.216,.114,.009,.006,.003);let _=Mn(x,"Eyes",0,.166,.215),b=Mn(x,"Transmitter",0,.075,.215),A=[];for(let D=0;D<=3;D++){let H=Mn(b,"Voice lamps",0,.0012*D*D,0);for(let k of D?[-1,1]:[1])f(H,l,k*.012*D,0,0,.008,.007,.005,.0025);A.push(H)}let R=Mn(x,"Aerial",.265,.171,-.068);d(R,Jn,0,.073,0,.006,.012,.151),d(R,rn,0,.09,0,.012,.013,.024),d(R,rn,0,.144,0,.015,.008,.019),u(R,new tn(.015,14,10),l,0,.159,0);let T=[],S=.277;for(let D of[-1,1]){let H=Mn(_,"Optic",D*.091,0,0),k=new Lo(.025,.041,6,20,6),G=k.attributes.position,$=new ht(new Float32Array(G.count*3),3);for(let le=0;le<G.count;le++){let me=Math.max(0,G.getZ(le)/.025)**2*(1+6*G.getY(le));$.setXYZ(le,.012+.66*me**3,.29+2.2*me,.56+2.9*me)}k.setAttribute("color",$),k.scale(1,1,.33),u(H,k,a,0,0,0),d(x,Jn,D*.25,.146,-.025,.105,.105,.052,"x"),d(x,_n,D*.28,.146,-.025,.096,.096,.014,"x"),g(x,s,D*.281,.146,-.025,.096,.0075),g(x,s,D*.288,.146,-.025,.071,.003),d(x,Ks,D*.29,.146,-.025,.065,.065,.012,"x"),g(x,s,D*.294,.146,-.025,.055,.005),d(x,s,D*.297,.146,-.025,.031,.031,.01,"x"),d(x,c,D*.302,.146,-.025,.021,.021,.004,"x");for(let le=0;le<8;le++){let he=le*mi/4;d(x,s,D*.288,.146+.081*Math.sin(he),-.025+.081*Math.cos(he),.0045,.0045,.005,"x")}for(let le=-1;le<=1;le++)f(x,Jn,D*.147+le*.018,.124,-.207,.009,.04,.009,.004,0,0,D*.26);let j=Mn(v,"Shoulder",D*.229,.222,0),W=Mn(j,"Elbow",0,-.221,0);d(j,Jn,0,0,0,.068,.068,.133,"x"),f(j,_n,D*.02,.003,0,.124,.148,.167,.057),d(j,rn,D*.081,.006,0,.042,.042,.012,"x"),d(j,_n,D*.088,.006,0,.032,.032,.009,"x"),d(j,rn,D*.093,.006,0,.015,.015,.005,"x"),f(j,rn,D*.022,0,.083,.045,.009,.004,.002),d(j,_n,0,-.128,0,.054,.039,.148),d(j,rn,0,-.172,0,.05,.049,.014),d(W,Jn,0,0,0,.049,.049,.105,"x"),d(W,Ks,D*.053,0,0,.032,.032,.009,"x"),f(W,xs,0,-.11,0,.114,.151,.126,.042),f(W,_n,D*.056,-.11,0,.008,.083,.038,.004),f(W,rn,D*.061,-.11,0,.004,.059,.008,.002),d(W,_n,0,-.18,0,.055,.05,.034),d(W,rn,0,-.196,0,.05,.05,.009);let K=Mn(W,"Gripper",0,-.202,0);f(K,Jn,0,-.038,0,.071,.075,.097,.026),f(K,_n,D*.027,-.038,0,.036,.065,.093,.017);for(let le=-1;le<=1;le++)f(K,xs,-D*.008,-.084,le*.031,.046,.058,.026,.012,0,0,-D*.28);f(K,xs,-D*.035,-.047,.045,.031,.061,.032,.014,-.43);let V=Mn(p,"Hip",D*.099,0,0),X=Mn(V,"Knee",0,-S,0),ne=Mn(X,"Ankle",0,-S,0);d(V,Jn,0,-.139,0,.059,.055,.272),f(V,xs,0,-.143,0,.141,.171,.154,.052),d(V,rn,0,-.215,0,.066,.066,.014),d(X,Ks,0,0,0,.066,.066,.135,"x"),d(X,rn,D*.069,0,0,.045,.045,.008,"x"),d(X,Jn,D*.074,0,0,.035,.035,.01,"x"),f(X,_n,0,-.022,.047,.119,.107,.07,.034),d(X,Jn,0,-.166,0,.059,.049,.219),f(X,xs,0,-.144,0,.143,.176,.148,.042),f(X,_n,0,-.147,.072,.048,.118,.013,.006),f(X,rn,0,-.147,.08,.007,.098,.004,.002),d(X,rn,0,-.226,0,.066,.065,.016),f(ne,Ks,0,-.071,.036,.17,.038,.264,.018),f(ne,_n,0,-.039,.036,.17,.055,.26,.026),f(ne,_n,0,-.012,.029,.164,.093,.236,.045),f(ne,rn,0,-.044,.037,.172,.009,.209,.004),f(ne,rn,0,-.033,.163,.072,.011,.008,.004),T.push({s:D,eye:H,arm:j,elbow:W,hand:K,thigh:V,knee:X,foot:ne})}for(let[D,H]of h)for(let[k,G]of H){let $=bt(G);D.add(new Re($,k));for(let j of G)j.dispose()}h.clear();let M=new Re(new gt(1,1),new Mt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));M.rotation.x=-mi/2,M.position.y=.003,M.scale.set(1.07,.82,1),e.add(M);for(let D of T)D.contact=M.clone(),D.contact.position.x=D.s*.099,e.add(D.contact);let w=0,C=0,P=.5,I=0,L=0;function N(D,H,k,G){let $=lt.clamp(k,0,4.6),j=lt.clamp(H,0,.1),W=.87+.43*$,K=Math.min(.5,.416*W/Math.max($,.001));P=lt.damp(P,K,19,j),w=(w+j*W*Math.min(1,$*6))%1,C=lt.damp(C,$*K/W,19,j),I=lt.damp(I,G?1:0,10,j);let V=I*(.53+.29*Math.sin(24*D)+.18*Math.sin(33*D));L=lt.damp(L,V,6,j);let X=C/.416,ne=2*mi*(w+(.5-P)/2),le=Math.cos(ne),he=Math.sin(ne),me=Math.sin(2.38*D);p.position.y=.59+.004*me+X*(.005-.013*Math.cos(ne*2)-.092*(.5-P)),v.position.x=.014*he*X,v.rotation.y=.103*le*X,v.rotation.x=.09*X,x.rotation.y=-.75*v.rotation.y+(.058+.047*I)*Math.sin(1.85*D),x.rotation.x=-.225-v.rotation.x+.11*X+.024*me+I*(.049*Math.sin(D*8)+.031*Math.sin(D*4.3)),x.rotation.z=.025*Math.cos(D*1.7)+.078*I*Math.sin(D*3),R.rotation.x=-.54-.43*X+.53*L+.047*me+.09*he*X,R.rotation.z=-.082+.048*I*Math.sin(D*8);let De=Math.min(Math.abs(D%4.91-3.71),Math.abs(D%10.1-2.33));_.scale.y=.086+.914*lt.smoothstep(De,.017,.108),_.position.x=.009*Math.tanh(3*Math.sin(D*1.61))*(1-.68*I),_.position.y=.166+.007*L+.003*me,c.emissiveIntensity=.94+1.4*L,l.emissiveIntensity=1.2+2.3*V;for(let O=0;O<A.length;O++)A[O].scale.y=1+(4-O)*V*(.73+.26*Math.sin(D*23-O*1.3));for(let{s:O,eye:ce,arm:se,elbow:oe,hand:re,thigh:ye,knee:de,foot:fe,contact:Ge}of T){let ke=I*Math.sin(D*3.1+O*.75);ce.position.y=.004*ke,ce.rotation.z=-O*(.056+.13*L)+.072*ke,ce.scale.y=1-.1*X+.12*L+.096*ke;let B=(w+(O<0?.5:0))%1,U=Math.max(0,(B-P)/(1-P)),Y=C*(.5-B/P+U*U*(3-2*U)/P),te=Math.sin(mi*U)**2,pe=p.position.y-.09-.109*X*te,ie=Math.acos(Math.min(1,Math.hypot(pe,Y)/(2*S)));ye.rotation.x=-Math.atan2(Y,pe)-ie,de.rotation.x=2*ie,fe.rotation.x=-ye.rotation.x-de.rotation.x+.21*te*X*(1-2*U);let Ue=1-.65*te*X;Ge.scale.set(.34*Ue,.49*Ue,1),Ge.position.z=Y+.036;let ge=I*(1-X)*(O>0?1:.38);se.rotation.z=O*(.099+.039*X+.062*ge),se.rotation.x=.112+.49*O*le*X-.23*ge+.017*me,oe.rotation.x=-.29-.32*X-ge*(.77+.175*Math.cos(D*5)),re.rotation.z=-O*(.092+.131*ge),re.rotation.y=O*ge*(.52+.17*Math.sin(D*4)),re.rotation.x=ge*(.2*Math.sin(D*6)-.18*L)}}return N(0,0,0,!1),{root:e,animate:N}}var dp=2*Math.PI;function fy(n){n.fragmentShader=n.fragmentShader.replace("void main() {",`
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
  `)}function py(){let n=117,e=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/2147483648-1;function t(d){let g=1024/d,y=Float32Array.from({length:g*g},e);return(m,p)=>{let v=m/d,E=p/d,x=Math.floor(v),_=Math.floor(E),b=(x+1)%g,A=_*g,R=(_+1)%g*g,T=v-x,S=E-_,M=y[A+x]*(1-T)+y[A+b]*T,w=y[R+x]*(1-T)+y[R+b]*T;return M*(1-S)+w*S}}let i=t(64),s=t(16),r=t(4),o=Float32Array.from({length:16},e),a=new Uint8ClampedArray(1024*1024*4),c=new Uint8ClampedArray(a.length);for(let d=0;d<1024;d++){let g=e();for(let y=0;y<1024;y++){let m=4*(1024*d+y),p=Math.min(y%256,255-y%256),v=Math.min(d%256,255-d%256),E=o[(d>>8)*4+(y>>8)],x=i(y,d)+s(y,d)*.8,_=r(y,d)*4+e()*1.8+g,b=E*3+x*5+_,A=134+x*15+_*2,R=83+E*5+x*19+_*2,T=159,S=Math.min(p,v,p+v-4);S<=2&&(b=S<1?-27:S===1?-9:16,A=S<1?0:S===1?60:115,R=S<1?211:86,T=S<1?42:160),a[m]=23+b,a[m+1]=35+b,a[m+2]=51+b;let M=(p-12)**2+(v-12)**2;if(M<24){let w=M<11&&(v!==12||Math.abs(p-12)>2);a[m]=w?98:7,a[m+1]=w?73:13,a[m+2]=w?51:19,A=w?116:32,R=w?56:171}a[m+3]=c[m+3]=255,c[m]=A,c[m+1]=R,c[m+2]=T}}function l(d){let g=new Gt(new Uint8Array(d.buffer),1024,1024);return g.wrapS=g.wrapT=Pt,g.repeat.set(4,5.5),g.offset.x=.125,g.generateMipmaps=!0,g.magFilter=vt,g.minFilter=Dt,g.anisotropy=8,g.needsUpdate=!0,g}let h=l(a);h.colorSpace=wt;let u=l(c),f=new it({map:h,metalness:1,metalnessMap:u,roughness:1,roughnessMap:u,bumpMap:u,bumpScale:.42});return f.onBeforeCompile=fy,f}function my(n,e,t,i=!1){let s=[],r=[],o=i?[-1,-.76,.76,1]:[-1,1];function a(u,f){for(let d=0;d<u.length;d++){let g=u[Math.max(0,d-1)],y=u[Math.min(d+1,u.length-1)],m=y.x-g.x,p=y.y-g.y,v=.5*f/Math.hypot(m,p),E=u[d];for(let x of o){let _=t*.001-(i&&Math.abs(x)===1?7e-4:0),b=s.length/3,A=b-o.length;s.push(E.x+x*v*p,_,E.y-x*v*m),d>0&&x!==-1&&r.push(A-1,b-1,b,A-1,b,A)}}}let c=(u,f,d,g,y)=>a([new ae(u,f),new ae(d,g)],y);function l(u,f,d,g){let y=new Ir(0,-1.6,u,f,d);a(y.getPoints(Math.ceil((d-f)*32)),g)}function h(){let u=new je;u.setAttribute("position",new Ee(s,3)),u.setIndex(r),u.computeVertexNormals(),e.polygonOffset=!0,e.polygonOffsetUnits=-t;let f=new Re(u,e);f.receiveShadow=!0,n.add(f)}return{line:c,arc:l,ribbon:a,finish:h}}function gy(n){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");if(!t)return;let i=t.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"rgba(0,5,11,.91)"),i.addColorStop(.45,"rgba(0,5,11,.72)"),i.addColorStop(1,"rgba(0,5,11,0)"),t.fillStyle=i,t.fillRect(0,0,128,128);let s=[[0,-1.6,4.4,4.4],[0,0,3.3,1.65],[-4,-5.28,3.5,2],[4,-5.28,3.5,2]],r=new Hi(new gt().rotateX(-Math.PI/2),new yt({map:new Rn(e),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-8}),s.length);s.forEach(([o,a,c,l],h)=>{r.setMatrixAt(h,new Xe().makeScale(c,1,l).setPosition(o,.007,a))}),n.add(r)}function fp(n){let e=new at;e.name="Observatory deck",n.add(e);let t=new Re(new gt(16,22).rotateX(-Math.PI/2),py());t.position.z=3,t.receiveShadow=!0,e.add(t);let i=(v,E,x=0)=>new it({color:v,metalness:.64,roughness:E,emissive:v,emissiveIntensity:x}),s=(v,E=1)=>new yt({color:new Ce(v).multiplyScalar(E)}),r={main:s(0),gate:s(0),archive:s(0)},o=[],a=(v,E,x)=>{let _=my(e,v,E,x);return o.push(_),_},c=a(i(9130799,.3),1,!0),l=a(i(462360,.64),2),h=a(i(14389572,.24,.13),3,!0),u=a(i(2900308,.34),3,!0),f=a(i(3283730,.42),4),d=a(s(16751925,3.1),5),g=a(r.main,6),y=Math.PI/2+.34,m=Math.PI/2+dp-.34;c.arc(1.84,y,m,.102),l.arc(1.84,y,m,.074),h.arc(1.84,y,m,.046),h.arc(2.01,y,m,.017);for(let v=1;v<16;v++){let E=Math.PI/2+v*dp/16,x=v===1||v===15?.04:.065;d.arc(1.84,E-x,E+x,.022);for(let _ of[-.042,0,.042]){let b=E+_,A=_?1.965:1.906;h.line(A*Math.cos(b),-1.6+A*Math.sin(b),1.998*Math.cos(b),-1.6+1.998*Math.sin(b),_?.01:.017)}}for(let v of[-1,1]){let E=v*.31;c.line(E,.12,E,4.95,.164),l.line(E,.12,E,4.95,.14),h.line(E,.12,E,4.95,.102),f.line(E,.12,E,4.95,.052);for(let A=0;A<8;A++){let R=.14+A*.6;d.line(E,R,E,R+.56,.027),h.line(E+v*.061,R+.565,E+v*.061,R+.595,.008)}g.line(v*.145,.76,0,.63,.042),g.line(v*.42,1.66,v*.8,1.66,.046),l.line(v*.42,1.66,v*.8,1.66,.096);let x=a(v<0?r.gate:r.archive,6),_=new ai;_.moveTo(v*.91,1.66),_.bezierCurveTo(v*2.18,1.66,v*2.64,1.32,v*2.64,.5),_.lineTo(v*2.64,-2.16),_.bezierCurveTo(v*2.64,-3.52,v*4,-3.4,v*4,-4.6);let b=_.getPoints(24);c.ribbon(b,.112),l.ribbon(b,.084),x.ribbon(b,.043);for(let A of[.33,-1.9])for(let R of[-1,1])x.line(v*2.64+R*.12,A,v*2.64,A-.115,.041);h.line(v*3.45,-4.63,v*4.55,-4.63,.034);for(let A of[-6,-3,0,3,9,12]){let R=v*6.95;c.line(R,A-.96,R,A+.96,.45),l.line(R,A-.93,R,A+.93,.39);for(let T=-11;T<=11;T++){let S=A+T*.08;u.line(R-.193,S,R+.193,S,.04)}}for(let A of[-5.2,-2.6,0,2.6,5.2,7.8,10.4,13]){let R=v*(A<4?5.74:3.07);c.line(R,A-.81,R,A+.81,.21),l.line(R,A-.78,R,A+.78,.17),h.line(R,A-.68,R,A+.68,.09),f.line(R,A-.66,R,A+.66,.06),d.line(R,A-.64,R,A+.64,.031),h.line(R,A+.69,R,A+.75,.105)}h.line(v*2.77,4.32,v*2.77,13.95,.045);for(let A=0;A<18;A++){let R=4.5+A*.5;h.line(v*2.745,R,v*(A%4?2.65:2.4),R,.034)}for(let A of[4,8.35,12.6]){l.line(v*3.42,A,v*4.38,A,.24);for(let R=0;R<6;R++){let T=v*(3.49+R*.15);h.line(T,A-.095,T+v*.085,A+.095,.072)}d.line(v*3.45,A-.17,v*4.36,A-.17,.035)}}for(let v of o)v.finish();gy(e);function p(v){for(let E of["main","gate","archive"])r[E].color.setHex(E===v?8908781:3359568),E===v&&r[E].color.multiplyScalar(2)}return p(null),{setTarget:p}}function pp(n,e=.22){let t=n.slice(1).map(([r,o,a,c],l)=>{let[h,u,f,d]=n[l],g=r-h,y=o-u,m=Math.hypot(g,y),p=(d*f-c*a)/m;if(!(Math.abs(p)<1))throw new RangeError("Round parts "+l+" and "+(l+1)+" overlap");let v=Math.sqrt(1-p*p);return[(p*g+v*y)/m,(p*y-v*g)/m]}),i=([r,o,a,c],[l,h])=>[r+c*a*l,o+c*a*h],s=[i(n[0],t[0])];for(let r=1;r<n.length-1;r++){let[o,a,c,l]=n[r],[h,u]=[t[r-1],t[r]].map(([y,m])=>Math.atan2(l*m,l*y)),f=2*Math.PI,d=(l*(u-h)%f+f)%f;if(d>1.6*Math.PI)throw new RangeError("The line does not reach round part "+r);let g=Math.max(1,Math.ceil(d/e));for(let y=0;y<=g;y++){let m=h+l*d*y/g;s.push([o+c*Math.cos(m),a+c*Math.sin(m)])}}return s.push(i(n[n.length-1],t[t.length-1])),s}var pt=Math.PI,{lerp:Hn,clamp:L3,smoothstep:vs}=lt,xy={ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.4,0,.3],gold:[14918487,.8,.27,.2],polished:[16769192,.9,.15,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.88,.25,.45],steel:[5265510,.72,.38,.38],dark:[1581100,.45,.5,.3],void:[197896,0,.9],orange:[14964506,.05,.34,0,.3],tape:[5909528,.1,.3,.75],cream:[15325364,0,.6,0,0,.3],rubber:[1514016,0,.82],strip:[16751166,0,.4,0,0,1.6],lens:[16767392,0,.4,0,0,1.7],star:[16758629,0,.4,0,0,1.25],core:[16769716,0,.4,0,0,2.1],rust:[11887164,.1,.5,.3],clay:[14262123,.1,.5,.3],sea:[3112614,.1,.34,.2],ice:[14216428,.05,.4,.2],sand:[14859652,.1,.45,.2],dusk:[10119756,.1,.45,.2]};function mp(n,e,t){let{ctx:i,cell:s,text:r}=n;s("title",0,0,1024,170,(o,a)=>{i.fillStyle="#071427",i.fillRect(0,0,o,a),i.strokeStyle="#b98144",i.lineWidth=3,i.strokeRect(9,9,o-18,a-18),r(e,o/2,a*.39,58,"#f5e6c8",600,5),r(t,o/2,a*.75,27,"#a9d6e2",600,3)})}function gp(n,e,t){n.block("dark",0,1.48,.17,2.82,2.96,.34,.03,{shade:.5}),n.block("dark",0,.12,.52,2.6,.24,1,.03,{shade:.3}),n.block("bronze",0,.215,.55,2.71,.035,1.05,.008),n.block("navy",0,.435,.555,2.72,.4,1.04,.03,{shade:.75}),n.block("steel",0,.7,.575,2.84,.11,1.12,.025),n.block("gold",0,.757,.575,2.83,.012,1.11,.004),n.block("dark",0,.762,.57,2.79,.01,1.07,0),n.block("strip",0,.64,1.09,2.5,.012,.012,0,{lamp:0}),n.block("gold",0,.43,1.08,1.9,.33,.03,.01),e.add("sign",new gt(1.84,.3055),{at:[0,.43,1.0965]}),gs(e,...t.title),n.plate("navy",[[.34,2.6],[.34,2.94],[.8,2.94],[1,2.86],[1,2.72],[.9,2.6]],2.84,.014,{plane:"zy"}),n.block("gold",0,2.735,1.004,2.72,.014,.012,0),n.block("gold",0,2.845,1.004,2.72,.014,.012,0);for(let i=-2;i<=2;i++)n.block("strip",i*.53,2.79,1.004,.4,.02,.012,0,{lamp:0});n.block("lens",0,2.598,.66,1.7,.012,.06,0,{lamp:0}),n.both(()=>{n.block("steel",1.31,1.68,.52,.19,1.86,.46,.03,{shade:.7}),n.block("gold",1.216,1.68,.72,.012,1.8,.05,0),n.block("gold",1.31,1.68,.752,.14,1.74,.02,.005),n.block("navy",1.31,1.68,.76,.112,1.7,.02,.004),n.block("strip",1.31,1.68,.771,.008,.62,.008,0,{lamp:0});for(let i of[1.34,2.02])n.block("gold",1.31,i,.772,.05,.014,.012,0);for(let i of[.94,2.42])n.plate("gold",Ul(.045),.012,.004,{at:[1.31,i,.775]});for(let i=-2;i<=2;i++)n.block("void",1.13,.43+i*.05,1.077,.22,.02,.01,0)})}var Ul=(n,e=.765)=>ze(0,16,16).slice(0,-1).map(t=>{let i=t*pt/8,s=n*(t%2?e:1);return[s*Math.cos(i),s*Math.sin(i)]});function vy(n,e,t){n.bake=(x,_)=>{let b=vs(x.z,.42,.74);return[(.35+.65*vs(x.y,.1,1.1))*Hn(.62,1,b)*(.7+.3*vs(_.y,-1,.2)),vs(x.y,.5,.8)]},gp(n,e,t);let[i,s,r]=[1.14,.795,2.36];n.block("orange",0,(s+r)/2,.44,2*i,r-s,.13,.03);let o=[[-i,s],[i,s],[i,r],[-i,r],[-i,s],[i,s]];n.beam(o.slice(0,5),[[0,.5,"orange"],[0,.56,"orange"],[-.012,.572,"orange"],[-.06,.572,"orange"],[-.066,.56,"orange"],[-.066,.5]]);for(let x of[-1,1])for(let _ of[s+.033,r-.033])n.lathe("rubber",[[.052,0],[.052,.014],[.044,.02]],16,{at:[x*(i-.033),_,.568],axis:[0,0,1]}),n.lathe("silver",[[.03,0],[.03,.026],[.024,.03],[0,.03]],6,{at:[x*(i-.033),_,.568],axis:[0,0,1]});n.block("navy",0,1.83,.51,2.14,.92,.04,.006),n.block("ivory",0,1.085,.525,2.14,.5,.05,.008),n.block("gold",0,1.342,.53,2.14,.012,.056,0);let a=[[-.5,1.8,.272],[.5,1.8,.19]],c=[[...a[0],1],[-.82,1.13,.042,1],[-.5,1.116,.036,-1],[-.23,1.065,.095,-1],[0,1.062,.1,-1],[.23,1.061,.095,-1],[.47,1.14,.02,1],[.82,1.13,.042,1],[...a[1],1]],l=pp(c);n.beam(l,[[.0025,.625,"tape"],[.0025,.69,"tape"],[-.0025,.69,"tape"],[-.0025,.625,"tape"],[.0025,.625]]);for(let[x,[_,b,A]]of a.entries()){let R=(T,S,M,w=40,C)=>n.lathe(S,M,w,{at:[_,b,T],axis:[0,0,1],...C});n.axle=x+1,R(.6,"silver",[[.372,0],[.378,.003],[.372,.008],[0,.008]],56,{shade:.6}),R(.612,"tape",[[A,0],[A,.072],[A-.004,.075]],48);for(let[T,S,M]of[[1,.84,.9],[.84,.8,.55],[.8,.62,.85],[.62,.585,.5],[.585,0,.8]]){let w=Math.max(.09,Hn(.09,A-.004,S)),C=Hn(.09,A-.004,T);C>w&&R(.687,"tape",[[C,0],[w,0]],48,{shade:M})}R(.7,"silver",[[.378,-.004],[.38,0],[.376,.005],[.333,.005],[.33,0]],56),R(.7,"silver",[[.125,0],[.123,.005],[.05,.005]],32);for(let T=0;T<3;T++){let S=(C,P)=>{let I=Hn(.112,.338,C),L=P*(.17+.8*(1-C)**4+.42*C**5);return[I*Math.cos(L),I*Math.sin(L)]},M=[...ze(0,1,9).map(C=>S(C,-1)),...ze(1,0,9).map(C=>S(C,1))];n.plate("silver",M,.006,0,{at:[_,b,.7015],spin:[0,0,T*2*pt/3+.4+x]});let w=T*2*pt/3+.4+x;n.bolt("gold",[_+.088*Math.cos(w),b+.088*Math.sin(w),.705],.011,.006,[0,0,1])}R(.7,"gold",[[.062,0],[.062,.02],[.056,.026],[.03,.026]],28),R(.72,"dark",[[.032,0],[.032,.022],[.026,.028],[0,.028]],20);for(let T=0;T<3;T++){let S=T*2*pt/3+x;n.block("gold",_+.036*Math.cos(S),b+.036*Math.sin(S),.732,.05,.017,.016,.004,{spin:[0,0,S]})}n.axle=0}for(let[x,[_,b,A]]of[[3,c[1]],[4,c[2]],[6,c[7]],[5,[.47,1.0695,.0485]]]){n.lathe("gold",[[A+.016,0],[A+.016,.012],[A+.008,.018]],22,{at:[_,b,.55],axis:[0,0,1]}),n.axle=x;let R=x===5;n.lathe(R?"rubber":"silver",[[A-.0015,.06],[A-.0015,.146]],24,{at:[_,b,.55],axis:[0,0,1]}),n.lathe("gold",[[A+.013,.142],[A+.013,.148],[A+.006,.154],[A*.45,.154]],24,{at:[_,b,.55],axis:[0,0,1]}),n.lathe("dark",[[A*.5,.15],[0,.15]],14,{at:[_,b,.55],axis:[0,0,1]});for(let T=0;T<3;T++)n.lathe("void",[[A*.16,0],[0,0]],8,{at:[_+A*.72*Math.cos(T*2.0944),b+A*.72*Math.sin(T*2.0944),.7045],axis:[0,0,1]});n.axle=0}n.plate("steel",[[-.52,1.1],[-.48,1.1],[-.475,.97],[-.525,.97]],.014,.003,{at:[0,0,.588]}),n.lathe("gold",[[.034,0],[.034,.02],[.026,.028],[0,.028]],18,{at:[-.5,.965,.57],axis:[0,0,1]}),n.rod("silver",[.47,1.14,.55],[.47,1.14,.72],.0185,16),n.lathe("gold",[[.034,0],[.034,.012],[.024,.02]],18,{at:[.47,1.14,.55],axis:[0,0,1]});for(let[x,[_,b,A]]of c.slice(3,6).entries()){let R=ze(pt/2+.62,pt/2-.62,8).map(T=>[_+(A-.0025)*Math.cos(T),b+(A-.0025)*Math.sin(T)]);n.plate("steel",[...R,[_+.058,1.03],[_-.058,1.03]],.14,.003,{at:[0,0,.62]}),n.plate("silver",[...R.map(([T,S])=>[Hn(_,T,.8),S-.012]),[_+.042,1.042],[_-.042,1.042]],.012,.003,{at:[0,0,.694]}),n.block("void",_,b+A-.02,.701,.004,.028,.004,0),n.bolt("gold",[_,1.057,.7],.009,.005,[0,0,1]),n.hose("rubber",[[_,1.03,.62],[_,1,.63],[_+.02,.975,.6],[_+.03,.965,.55]],.007,{steps:8,sides:5}),x<2&&n.block("gold",_+.115,1.07,.6,.012,.09,.1,.003)}for(let x=0;x<5;x++){let _=(x-2)*.125,b=x===2?.012:0;n.block("void",_,.885,.551,.112,.078,.006,0),n.block(x===4?"orange":"cream",_,.885,.574-b,.1,.066,.046,.01,{shade:.75});let A=.5985-b,R=(S,M=0)=>n.plate("dark",S.map(([w,C])=>[_+M+w,.885+C]),.003,0,{at:[0,0,A]}),T=S=>[[-S*.009,-.014],[S*.013,0],[-S*.009,.014]];x===0&&(R(T(-1),-.01),R(T(-1),.012)),x===1&&R([[-.012,-.012],[.012,-.012],[.012,.012],[-.012,.012]]),x===2&&R(T(1)),x===3&&(R(T(1),-.012),R(T(1),.01)),x===4&&R(ze(0,2*pt,12).slice(0,-1).map(S=>[.012*Math.cos(S),.012*Math.sin(S)]))}n.block("gold",-.78,.915,.556,.3,.17,.016,.006),n.block("void",-.78,.915,.56,.276,.146,.014,0),n.block("cream",-.78,.915,.562,.264,.134,.012,0,{shade:.8});for(let x=0;x<=10;x++){let _=Hn(2.35,.79,x/10),b=.118;n.block(x>7?"orange":"dark",-.78+b*Math.cos(_),.856+b*Math.sin(_),.569,x>7?.007:.003,x%5?.012:.02,.002,0,{spin:[0,0,_-pt/2]})}n.rod("void",[-.78,.856,.571],[-.838,.958,.571],.0018,4),e.block("glass",-.78,.915,.575,.27,.14,.004,0,{lamp:.05}),n.lathe("gold",[[.075,0],[.075,.008],[.066,.014]],28,{at:[.8,.915,.55],axis:[0,0,1]}),n.lathe("dark",[[.056,.01],[.054,.04],[.046,.05],[0,.05]],14,{at:[.8,.915,.55],axis:[0,0,1]}),n.block("cream",.8+.019,.915+.024,.601,.006,.05,.004,0,{spin:[0,0,-.66]});let[h,u]=[[1.352,1.356,1.372,1.42,1.6,1.85,2.1,2.22,2.278],[.572,.66,.74,.774,.79,.796,.778,.715,.585]].map(x=>Zi(ze(0,1,8),x)),f=x=>[h(x),u(x)],d=ze(0,1,16);e.patch("glass",(x,_)=>{let[b,A]=f(_);return[x,b,A]},ze(-1.05,1.05,1),d,{lamp:.035});for(let x of[-1.05,1.05])e.patch("glass",(_,b)=>{let[A,R]=f(_);return[x,A,Hn(.545,R,b)]},d,1,{flip:x<0,lamp:.05}),n.hose("gold",d.map(_=>{let[b,A]=f(_);return[x,b,A]}),.011,{steps:26,sides:6});n.rod("gold",[-1.05,1.352,.572],[1.05,1.352,.572],.013,8),n.rod("bronze",[-1.05,2.278,.56],[1.05,2.278,.56],.017,8);for(let x of[-.78,0,.78])n.block("gold",x,2.278,.562,.12,.05,.044,.01);for(let x of[-.66,.66]){n.block("steel",x,1.275,.557,.085,.075,.014,.004),n.block("gold",x,1.287,.578,.062,.034,.03,.008),n.plate("ivory",[[-.022,0],[.022,0],[.03,-.052],[.02,-.064],[-.02,-.064],[-.03,-.052]],.014,.004,{at:[x,1.28,.6],spin:[.24,0,0]}),n.hose("silver",[[x-.024,1.289,.594],[x-.024,1.332,.594],[x,1.344,.59],[x+.024,1.332,.594],[x+.024,1.289,.594]],.0045,{steps:14,sides:5}),n.rod("bronze",[x-.04,1.287,.592],[x+.04,1.287,.592],.008,8);for(let _ of[-.03,.03])n.bolt("silver",[x+_,1.251,.564],.007,.004,[0,0,1])}let g=Zi(ze(0,1,6),[1.236,1.3,1.343,1.349,1.366,1.42,1.512]),y=Zi(ze(0,1,6),[.5535,.5545,.576,.66,.744,.7765,.786]),m=x=>(_,b)=>[Hn(-.25,.25,_),g(b)-.7*x*vs(b,.2,.4)*(1-vs(b,.6,.8)),y(b)+x],p=[0,1/6,.26,.32,.4,.5,.58,.64,.7,.77,5/6,1];n.patch("orange",m(.002),1,p,{flip:!0}),e.patch("sign",(x,_)=>[Hn(-.242,.242,x),Hn(1.418,1.5085,_),Hn(.7795,.7893,_)],1,1,{flip:!0,uv:(x,_)=>[Hn(t.seal[0],t.seal[2],x),Hn(t.seal[1],t.seal[3],_)]}),n.hose("silver",[[.25,1.44,.784],[.3,1.405,.79],[.33,1.33,.74],[.322,1.25,.62],[.31,1.235,.575]],.0025,{steps:12,sides:4}),n.lathe("bronze",[[.024,-.004],[.026,0],[.024,.004],[0,.004]],16,{at:[.31,1.215,.572],axis:[.1,.1,1]}),n.lathe("bronze",[[.016,.004],[.014,.007],[.011,.004]],14,{at:[.31,1.215,.572],axis:[.1,.1,1]});let v=.772,E=[[-.72,.93],[-.53,.985]];n.hose("steel",[[-.72,v+.035,.93],[-.755,v+.03,.83],[-.7,v+.026,.73],[-.58,v+.026,.725],[-.495,v+.03,.81],[-.5,v+.035,.93],[-.53,v+.035,.985]],.007,{steps:26,sides:5}),n.hose("rubber",[[-.745,v+.032,.79],[-.7,v+.028,.728],[-.58,v+.028,.723],[-.51,v+.032,.77]],.0125,{steps:14,sides:6});for(let[x,_]of E)n.lathe("rubber",[[.034,0],[.052,.004],[.055,.014],[.048,.022]],20,{at:[x,v-.004,_]}),n.lathe("cream",[[.05,.02],[.05,.034],[.04,.044],[0,.046]],20,{at:[x,v-.004,_],shade:.7}),n.lathe("gold",[[.022,.044],[.02,.049],[0,.049]],14,{at:[x,v-.004,_]});n.hose("rubber",[[-.53,v+.008,1.03],[-.45,v,1.05],[-.36,v,.95],[-.42,v,.84],[-.3,v,.76],[-.2,v+.002,.7],[-.13,v+.03,.62],[-.13,.82,.582]],.0042,{steps:40,sides:4}),n.lathe("gold",[[.011,0],[.011,.02],[.006,.026]],10,{at:[-.13,.82,.572],axis:[0,0,1]}),n.bake=null}function yy(n,e,t=.0085){let i=2*pt/n;return ze(0,n,n).slice(0,-1).flatMap(s=>[[-.34,-t],[-.15,t*.8],[.15,t*.8],[.34,-t]].map(([r,o])=>[(e+o)*Math.cos((s+r)*i),(e+o)*Math.sin((s+r)*i)]))}var Tt=1.53,Ti=.8,ys=[{r:.25,z:.725,size:.03,speed:.65,phase:.95,bands:["rust","clay","rust","clay","rust"]},{r:.37,z:.69,size:.046,speed:.39,phase:2.45,bands:["ice","sea","sea","sea","ice"],moon:.078},{r:.49,z:.655,size:.038,speed:.21,phase:5.6,bands:["ice","dusk","clay","dusk","rust"]},{r:.605,z:.62,size:.06,speed:.13,phase:4.05,bands:["dusk","sand","ivory","dusk","sand","ivory","dusk"],ring:!0}],$r=[{teeth:40,r:.17},{teeth:16,r:.068,at:3.7},{teeth:24,r:.102,at:5.95}];for(let n of $r){let e=n.at?$r[0].r+n.r:0;n.x=e*Math.cos(n.at||0),n.y=Tt+e*Math.sin(n.at||0)}function _y(n,e,t){n.bake=(a,c)=>{let l=Math.hypot(a.x,a.y-Tt);return[(.35+.65*vs(a.y,.1,1))*(l<.8&&a.z<.6?.62:1)*(.7+.3*vs(c.y,-1,.2)),a.y<.6?0:1]},gp(n,e,t),n.block("navy",0,1.6,.46,2.36,1.68,.08,.01);let i=(a,c,l,h,u)=>n.lathe(c,l,h,{at:[0,Tt,a],axis:[0,0,1],...u}),s=[[-1.13,.82],[1.13,.82],[1.13,2.4],[-1.13,2.4],[-1.13,.82]];n.beam(s,[[0,.5,"gold"],[-.004,.512,"gold"],[-.018,.512,"gold"],[-.022,.5]]);for(let a of[-1,1])for(let c of[.94,2.28])n.plate("gold",Ul(.075),.014,.004,{at:[a,c,.505]}),n.plate("navy",Ul(.05),.012,.002,{at:[a,c,.511],spin:[0,0,pt/8]}),n.bolt("polished",[a,c,.516],.012,.006,[0,0,1]);e.add("ink",new gt(2.4,.5).rotateX(-pt/2),{at:[0,.7685,.85]}),gs(e,...t.laps),i(.5,"navy",[[.7,.02],[.4,.012],[0,.008]],64),i(.5,"ivory",[[.765,.023],[.7,.023]],72),i(.5,"gold",[[.704,.022],[.7,.029],[.696,.022]],72),i(.5,"gold",[[.812,0],[.812,.035],[.803,.052],[.786,.056],[.77,.046],[.764,.022]],72),i(.5,"bronze",[[.84,0],[.834,.014],[.81,.018]],72);for(let a=0;a<16;a++)n.bolt("polished",[.823*Math.sin((a+.5)*pt/8),Tt+.823*Math.cos((a+.5)*pt/8),.516],.008,.005,[0,0,1]);e.add("ink",new ki(.764,64),{at:[0,Tt,.5265]}),gs(e,...t.dial),$r.forEach((a,c)=>{n.axle=ys.length+1+c,n.plate(c?"bronze":"gold",yy(a.teeth,a.r),.02,0,{at:[a.x,a.y,.553]}),n.lathe(c?"gold":"bronze",[[a.r*.78,0],[a.r*.76,.004],[a.r*.5,.004],[a.r*.48,0]],32,{at:[a.x,a.y,.563],axis:[0,0,1]});for(let l=0;l<5;l++)n.lathe("void",[[a.r*.1,0],[0,0]],10,{at:[a.x+a.r*.63*Math.cos(l*1.2566),a.y+a.r*.63*Math.sin(l*1.2566),.5675],axis:[0,0,1]});n.axle=0,c&&n.lathe("polished",[[a.r*.26,0],[a.r*.26,.012],[a.r*.16,.02],[0,.02]],14,{at:[a.x,a.y,.56],axis:[0,0,1]})}),i(.56,"gold",[[.052,0],[.052,.035],[.044,.042],[.03,.044],[.03,.2]],24),ys.forEach(({r:a,z:c,size:l,bands:h,moon:u,ring:f},d)=>{n.axle=d+1,n.lathe("gold",[[.042,-.012],[.046,-.008],[.046,.008],[.042,.012],[.03,.012]],24,{at:[0,Tt,c],axis:[0,0,1]}),n.hose("gold",[[.03,Tt,c],[a*.5,Tt,c],[a-.035,Tt,c],[a-.008,Tt,c+.012],[a,Tt,c+.04],[a,Tt,Ti-l*.8]],.0052,{steps:18,sides:6}),n.rod("bronze",[-.03,Tt,c],[-.13-.02*d,Tt,c],.0042,6),n.lathe("polished",[[0,-.018],[.015,-.016],[.019,0],[.015,.016],[0,.018]],12,{at:[-.13-.02*d,Tt,c],axis:[1,0,0]});let g=new z(.36,.9,.24).normalize(),y=new z(0,0,1).cross(g).normalize(),m=g.clone().cross(y),p=(v,E,x,_)=>{let b=(A,R)=>y.clone().multiplyScalar(Math.cos(A)*Math.cos(R)).addScaledVector(m,Math.sin(A)*Math.cos(R)).addScaledVector(g,Math.sin(R)).toArray();x.forEach((A,R)=>{let T=S=>-pt/2+pt*(R+S)/x.length;n.patch(A,(S,M)=>b(S,T(M)).map((w,C)=>v[C]+E*w),ze(0,2*pt,_),x.length>5?2:3,{normal:(S,M)=>b(S,T(M)),flip:!0,shade:.16,uv:(S,M)=>[S*E,3*E*T(M)]})})};p([a,Tt,Ti],l,h,26),u&&(p([a+u*.8,Tt+u*.6,Ti],.011,["ice"],12),n.hose("bronze",[[a+l*.7,Tt+l*.55,Ti],[a+u*.8,Tt+u*.6,Ti]],.0022,{steps:2,sides:4})),f&&n.lathe("sand",[[l*1.34,0],[l*1.6,.0012],[l*1.62,0],[l*1.6,-.0012],[l*1.34,0]],48,{at:[a,Tt,Ti],axis:g.toArray(),shade:.5}),f&&n.lathe("gold",[[l*1.68,-.001],[l*1.8,0],[l*1.68,.001]],48,{at:[a,Tt,Ti],axis:g.toArray(),shade:.5}),n.axle=0}),n.plate("gold",Ul(.125,.56),.008,.002,{at:[0,Tt,.752]}),i(.755,"gold",[[.05,0],[.062,.012],[.066,.03],[.06,.034]],28);let r=(a,c)=>[Math.cos(a)*Math.cos(c),Math.sin(a)*Math.cos(c),Math.sin(c)];for(let[a,c,l]of[["star",-.5,1.05],["core",1.05,pt/2]])n.patch(a,(h,u)=>r(h,u).map((f,d)=>.055*f+[0,Tt,Ti][d]),ze(0,2*pt,28),ze(c,l,5),{normal:r,flip:!0,lamp:0});for(let a=0;a<4;a++){let c=a*pt/4+pt/8;n.hose("bronze",ze(-.45,pt+.45,12).map(l=>r(c,l).map((h,u)=>.0625*h+[0,Tt,Ti][u])),.0024,{steps:18,sides:4,shade:.7})}i(Ti+.06,"polished",[[.012,0],[.011,.005],[0,.008]],12),n.block("steel",.86,.885,.56,.2,.16,.16,.016),n.block("gold",.86,.885,.642,.16,.12,.008,.003),n.lathe("gold",[[.04,0],[.04,.016],[.03,.026],[.016,.026],[.016,.05]],20,{at:[.86,.885,.644],axis:[0,0,1]}),n.plate("bronze",[[-.018,-.02],[.018,-.02],[.013,.1],[-.013,.1]],.012,.003,{at:[.86,.885,.69],spin:[0,0,.7]});let o=[.86-.09*Math.sin(.7),.885+.09*Math.cos(.7),.694];n.lathe("polished",[[.008,0],[.012,.01],[.021,.028],[.022,.044],[.015,.058],[0,.062]],16,{at:o,axis:[0,0,1]}),n.rod("gold",[.78,.915,.56],[.56,.985,.535],.013,10),n.bake=null}function My(n){let{ctx:e,cell:t}=n,i=512/.764;t("dial",0,176,1024,1024,s=>{e.translate(s/2,s/2);let r=(a,c,l,h=0,u=2*pt,f=0,d=0)=>{e.lineWidth=c,e.strokeStyle=l,e.beginPath(),e.arc(f,d,a*i,h,u),e.stroke()};for(let a=0;a<260;a++){let c=a*2.399963,l=462*Math.sqrt((a+1)/260);e.fillStyle=a%4?"#7fa9c890":"#ffe0ae",e.beginPath(),e.arc(l*Math.cos(c),l*Math.sin(c),a%11===0?2.7:1.4,0,2*pt),e.fill()}e.lineWidth=1.6,e.strokeStyle="#6f93b455";for(let a=0;a<24;a++)e.beginPath(),e.moveTo(0,-150),e.lineTo(0,-462),e.stroke(),e.rotate(pt/12);for(let{r:a}of ys)r(a,7,"#0106104d"),r(a,3,"#d9a05e");let o=ys[2].r;r(o,19,"#04080fb0"),r(o,16,"#7d5028");for(let a=0;a<6;a++){let c=a*1.9,l=1.6;for(let h=0;h<5;h++){let u=c+h*1.2566,f=u+1.2566-.05-.09*((a*3+h*2)%5)/5;r(o+(a-2.5)*.0035,a%3?1.3:1.9,a%2?"#fff0cc":"#e9b878",u,f,l*Math.cos(c),l*Math.sin(c))}}for(let a=0;a<120;a++){let c=a%10===0;e.lineWidth=c?4:2,e.strokeStyle="#4a3017",e.beginPath(),e.moveTo(0,-.758*i),e.lineTo(0,-(c?.712:a%5?.738:.728)*i),e.stroke(),e.rotate(pt/60)}})}function by({ctx:n,cell:e}){e("laps",0,1204,1024,213,(t,i)=>{n.lineCap="round";for(let[s,r]of[[46,"#8d97a20c"],[30,"#a7adb312"],[14,"#c9c4b814"]])n.lineWidth=s,n.strokeStyle=r,n.beginPath(),n.ellipse(t/2,-4,466,172,0,0,pt),n.stroke();for(let s=0;s<6;s++)for(let r=0;r<4;r++){let o=.04+r*.78+.16*Math.sin(5*s+r),a=o+.74-.22*((s*5+r*3)%7)/7,c=t/2+5*Math.sin(2.1*s),l=455+4.5*s+3*Math.sin(1.7*s),h=158+6*s+4*Math.sin(2.6*s);n.lineWidth=1.2+.7*((s+r)%3===0),n.strokeStyle=["#c9cdd258","#e8dcc478","#9aa3ad40"][(s+2*r)%3],n.beginPath(),n.ellipse(c,-4,l,h,0,o,a),n.stroke()}})}function xp(n){let e=aa(xy),t=aa({glass:[1192015,.2,.06],ink:[16777215,.1,.5,0,1],sign:[16777215,0,.6,0,1,.5]}),i=[];function s(v,E,x,_,b,A){let R=new at;R.name=E,R.position.set(v*7.96,0,-1),R.rotation.y=-v*pt/2,R.updateMatrixWorld(),n.add(R);let T=la(e),S=la(t);x(T,S,_.art);let M={value:b.map(([P,I])=>new ot(P,I,1,0))},w={lampAt:{value:R.localToWorld(new z(...A.at))},lampTint:{value:new Ce(...A.tint)},lampCone:{value:new ae(1,A.soft)}};i.push({now:w.lampTint.value,full:w.lampTint.value.clone()});let C=T.take(ca(e,{...w,turns:M},{turns:b.length}),E);return C.customDepthMaterial=tp({turns:M},b.length),R.add(C,S.take(ca(t,w,{overlay:_.print()}),E+" glass and labels")),(P,I)=>{M.value[P].z=Math.cos(I),M.value[P].w=Math.sin(I)}}let r=Dl(1024,400);mp(r,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),r.cell("seal",0,180,1024,200,(v,E)=>{let{ctx:x,text:_}=r;x.fillStyle="#f7e6c2",x.fillRect(16,14,v-32,E-28),x.strokeStyle="#3a1c0c",x.lineWidth=5,x.strokeRect(28,26,v-56,E-52),_("FLIGHT RECORDER",v/2,E*.36,70,"#1b2430",700,5),_("DO NOT OPEN   /   FR\u201301",v/2,E*.7,43,"#7d2c0c",700,4)});let a=s(-1,"Flight recorder",vy,r,[[-.5,1.8],[.5,1.8],[-.82,1.13],[-.5,1.116],[.47,1.0695],[.82,1.13]],{at:[0,2.42,1.35],tint:[2.6,2.2,1.65],soft:.3}),c=Dl(1024,1420);mp(c,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL"),My(c),by(c);let l=[...ys.map(()=>[0,Tt]),...$r.map(v=>[v.x,v.y])],h=s(1,"Planetary orrery",_y,c,l,{at:[0,Tt,.87],tint:[.95,.77,.52],soft:.04}),u=.05,f=[.272,.19,.042,-.036,-.0485,.042],d=$r[0].teeth,{slot:g,paint:y}=e,m=["strip","star","core","lens"].map(v=>({p:y[g[v]],full:y[g[v]].w}));function p(v,E){let{alert:x=0}=E??{};f.forEach((_,b)=>a(b,v*u/_)),ys.forEach((_,b)=>h(b,_.phase+_.speed*v)),$r.forEach((_,b)=>{let A=v*.2;if(!b)return h(ys.length,A);let R=2*pt/_.teeth;h(ys.length+b,_.at+pt+R*(_.at*d/(2*pt)+.5)-A*d/_.teeth)});for(let{now:_,full:b}of i)_.copy(b).multiplyScalar(1-.5*x);for(let{p:_,full:b}of m)_.w=b*(1-.55*x)}return p(0),{update:p}}var $i=2*Math.PI,{sin:on,cos:$n}=Math,{smoothstep:Kn,lerp:ua}=lt,Mu=4801097,Mp=3486266,bp=13285022,vp=1124689,bu=15180625,Ey=15913885;function yp(n){let t=new Uint8Array(65536),i=1949;function s(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}let r=Array.from({length:256},()=>[s(),s()]);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l;if(n)l=.55+.21*$n($i*(c+a)/8)+.17*on($i*(c-a)/4);else{let f=c/8,d=a/8,g=9,y=9;for(let m=Math.floor(f)-1;m<=Math.floor(f)+1;m++)for(let p=Math.floor(d)-1;p<=Math.floor(d)+1;p++){let[v,E]=r[(m&15)+(p&15)*16],x=(f-m-v)**2+(d-p-E)**2;x<g?(y=g,g=x):x<y&&(y=x)}l=.15+.65*Kn(y-g,0,.26)}let h=150+Math.floor(76*l+28*s()),u=(a*128+c)*4;t[u]=t[u+1]=t[u+2]=h,t[u+3]=255}let o=new Gt(t,128,128);return o.wrapS=o.wrapT=Pt,o.generateMipmaps=!0,o.minFilter=Dt,o.magFilter=vt,o.needsUpdate=!0,new it({vertexColors:!0,map:o,bumpMap:o,bumpScale:n?44e-5:72e-5,roughness:n?.79:.58,metalness:.04})}function js(n,e,t){let i=[],s=[],r=[],o=[],a=new Ce,c=h=>i[3*h]!==i[3*h+3]||i[3*h+1]!==i[3*h+4]||i[3*h+2]!==i[3*h+5];for(let h=0;h<=e;h++)for(let u=0;u<=n;u++){let[f,d,g,y,m]=t(u/n,h/e,h);if(i.push(f.x,f.y,f.z),a.setHex(d).multiplyScalar(g),s.push(a.r,a.g,a.b),r.push(y,m),u&&h){let p=h*(n+1)+u,v=p-n-2;c(v)&&o.push(v,v+1,p),c(p-1)&&o.push(v,p,p-1)}}let l=new je;return l.setIndex(o),l.setAttribute("position",new Ee(i,3)),l.setAttribute("color",new Ee(s,3)),l.setAttribute("uv",new Ee(r,2)),l.computeVertexNormals(),l}function Eu(n,e,t,i=32){let s=Array.from({length:i+1},(l,h)=>n(h/i)),r=new Cn(s),o=new li(r,i,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Ce(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new ht(a,3)),o}function _p(n,e,t=0){let i=Kn(e,1,66),s=Kn(e,73,104),r=on(n)*(35+12*i-6*s+t),o=$n(n),c=Math.max(0,o)*Kn(e,38,86)*(1.2*$n((r+10)*.28)-r*.055),l=o*(26-4*i-8*s+t)+c;return new z(r,l,-e)}function Sy(n,e){n.push(js(48,29,(r,o,a)=>{if(a===29)return[new z(0,0,-97),Mu,.53,r*8,3.6];let l=-9+a/28*111,h=$i*(r-.5),u=_p(h,l);return u.z+=Kn(l,78,102)*(4+10*(u.x/44)**2+u.x*.08),[u,Mu,.96-.37*Kn(l,79,102),r*8,l/30]}));function t(r,o){let a=ua(-1.19+.27*o,1.08-.14*o,r),c=ua(-1,75+12*on(Math.PI*r),o),l=on(r*Math.PI)*on(o*Math.PI);return _p(a,c,1.25+2.35*l)}function i(r,o){let a=.23+.1*(1-Kn(o,.1,.85));return t(ua(a,.99,r),ua(.17+.18*(1-r)**3,1,o))}n.push(js(28,20,(r,o)=>[t(r,o),bp,.84+.16*o,r*3,o*3])),n.push(js(22,18,(r,o)=>{let a=i(r,o);return a.y+=1.1+on(r*Math.PI)*on(o*Math.PI),[a,Mp,.96,r*2,o*2.2]}));let s=[r=>t(0,r),r=>i(0,r),r=>i(r,0),r=>t(1,r),r=>t(r,1)];for(let r of s)e.push(Eu(r,1.35,bu));for(let r=0;r<18;r++)e.push(Eu(o=>t(.047,(r+.64*o)/18),.46,Ey,3))}function wy(n,e,t){function i(o,a,c){o.push(js(40,c.length-1,(l,h,u)=>{let[f,d,g=1]=c[u],y=$i*(l-.5);return[new z(d*on(y),.83*d*$n(y),f),a,g,10*l,f/26]}))}i(n,bp,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),i(e,vp,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])i(t,bu,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let s=js(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),h=l*$n(o*$i),u=37+l*on(o*$i),f=47+(u-21)*3/31,d=Math.sqrt(f*f-h*h)*.83+(a?1:5);return[new z(h,d,u),c%2?12349740:16766340,1,o,a]}).toNonIndexed();s.computeVertexNormals(),s.setIndex(Array.from({length:s.attributes.position.count},(o,a)=>a)),t.push(s);function r(o,a){let c=$n(a*.185+1.5*on(o*2+a*.018)),l=45+(a-52)*.14+2*on(3*o+a*.06)+4.5*c;return new z(l*on(o),l*.83*$n(o),a)}e.push(js(40,56,(o,a)=>{let c=270-222*a,l=$i*(o-.5);return[r(l,c),vp,.8+.18*on(c*.185+l),o*12,c/28]})),t.push(Eu(o=>r(-.36,56+210*o),1.32,bu,72))}function Ty(n,e){let t=n===4,[i,s,r,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][n],l=new z(i,s,r),h=40,u=n===0?e:0,f=t?.72:1+.077*n+(n?.13*e:0);return js(16,h,(d,g,y)=>{let m=$i*(d-.5),p=Kn(g,.34,.56),v=Kn(g,.65,.81),E=(.34+.84*p+.51*v)*f,x=ua(E,-.055+.09*p+.19*v,u),_=t?c+(.67-e*.29)*p:c,b=$n(x),A=on(x),R=$n(_),T=on(_);if(d===0&&y){let G=a/h;l.x+=T*b*G,l.y-=A*G,l.z-=R*b*G}let S=G=>Math.exp(-((g-G)**2)*2200),M=S(.45)+S(.725),w=.05*$n(44*Math.PI*g+1.4*on(m))*(S(.4)+S(.5)+S(.675)),C=Math.sqrt(Math.max(0,1-Math.max(0,(g-.875)/.125)**2)),P=t?.68*(1-Kn(g,0,.6)):.21*(1-Kn(g,0,.25)),I=Math.sqrt(1-Math.min(0,g/.16-1)**2),L=o*I*C*(1+P-.12*g-.08*M+w),N=on(m)*L,D=$n(m)*L*1.12,H=new z(l.x+N*R+D*T*A,l.y+D*b,l.z+N*T-D*R*A),k=(.76+.24*$n(m))*(1-.45*M+w);return[H,g>.725?Mp:Mu,k,d*3,g*a/26]})}function Ay(){let n=new at;n.scale.setScalar(.001);let e=[],t=[],i=[];Sy(e,i),wy(e,t,i);let s=yp(!1),r=new it({vertexColors:!0,roughness:.31,metalness:.62});n.add(new Re(bt(e),s),new Re(bt(t),yp(!0)),new Re(bt(i),r));let o=h=>bt(Array.from({length:5},(u,f)=>Ty(f,h))),a=o(0),c=[o(1/3),o(2/3),o(1)];for(let h of["position","normal"])a.morphAttributes[h]=c.map(u=>u.attributes[h]);let l=new Re(a,s);return n.add(l),{wrist:n,weights:l.morphTargetInfluences}}function Ep(n){let{wrist:e,weights:t}=Ay(),i=e.clone();i.scale.x*=-1;let s=new at;s.name="Pilot gloves",s.visible=!1,s.add(i,e),n.add(s);let r=0,o=0,a=0,c=0;function l(u,f,d,g){let y=o*(1-g),m=y*(.5+.5*d),p=g*(1-g);u.position.set(f*(.295-.036*m-.095*g),-.435+.121*y+.052*m+.196*g+.07*p,-.316-.088*m-.131*g),u.rotation.set(.1+.075*m+.05*g,f*(.19+.08*m+.28*g),f*(.52-.32*g+.07*y*d),"YXZ")}function h(){r=c=a=o=0,t.fill(0),s.visible=!1}return{reset:h,use(){c=.25},update(u,f,d,g){if(!g){h();return}let y=lt.clamp(f,0,.1),m=lt.clamp(d/1.8,0,1);if(r=(r+y*(4+2.8*m))%$i,o=lt.damp(o,m,10,y),a=lt.damp(a,c>0?1:0,c>0?18:10,y),c=Math.max(0,c-y),s.visible=o+a>.003,!s.visible)return;let p=Math.sin(r);l(i,-1,-p,0),l(e,1,p,a);let v=Kn(a,.05,.93)*t.length;for(let E=0;E<t.length;E++)t[E]=Math.max(0,1-Math.abs(v-E-1))}}}var Fl=1.9200000000000002,Nl=1e-6,Qs=[];function jn(n,e,t,i){Qs.push({l:n-.32,r:e+.32,n:t-.32,f:i+.32})}jn(-.9,.9,-.56,0);for(let n of[-1,1])jn(4*n-.9,4*n+.9,-5.56,-5),jn(7.4*n-.6,7.4*n+.6,-2.5,.5),jn(6.25*n-1.75,6.25*n+1.75,3.6,4.2);jn(-1.3,1.3,6.6,13.35);jn(-3.15,3.15,8.65,12.45);jn(-5,5,9.7,12.1);jn(3.8,5.4,5.85,7.15);jn(-6.8,-5.2,5.9,7.3);jn(-10,-7.75,4,15);jn(7.75,10,4,15);var Rp=Qs.length,Kr={port:!1,starboard:!1},Bl;function wu(n,e){if(n!=="port"&&n!=="starboard")throw new RangeError("Unknown gate");Kr[n]!==!!e&&(Kr[n]=!!e,Qs.length=Rp,(Kr.port||Kr.starboard)&&jn(Kr.port?-8:1.7,Kr.starboard?8:-1.7,-3.7,-3.7),Bl=void 0)}var Sp=-8+.32,wp=8-.32,Tp=-7.35+.32,Ap=13.75-.32;function Tu(n,e,t,i,s){let r=1/0,o=0,a=0;if(n<Sp||n>wp||e<Tp||e>Ap)return 0;if(t&&(r=((t>0?wp:Sp)-n)/t,o=-Math.sign(t)),i){let d=((i>0?Ap:Tp)-e)/i;d<r&&(r=d,o=0,a=-Math.sign(i))}for(let d=0;d<Qs.length;d++){let{l:g,r:y,n:m,f:p}=Qs[d];if(!t&&(n<=g||n>=y)||!i&&(e<=m||e>=p))continue;let v=t?((t>0?g:y)-n)/t:-1/0,E=i?((i>0?m:p)-e)/i:-1/0,x=t?((t>0?y:g)-n)/t:1/0,_=i?((i>0?p:m)-e)/i:1/0,b=Math.max(v,E);b>=r||Math.min(x,_)<=Math.max(b,0)||(r=Math.max(0,b),o=v>=E?-Math.sign(t):0,a=v<E?-Math.sign(i):0)}let c=e+1.6,l=n*n+c*c-Fl*Fl;if(l<-1e-10)return 0;let h=n*t+c*i,u=t*t+i*i,f=h*h-u*l;if(h<0&&f>0){let d=Math.max(0,l/(-h+Math.sqrt(f)));d<r&&(r=d,o=(n+d*t)/Fl,a=(c+d*i)/Fl)}return s&&(s.x=o,s.z=a),r}function Pn(n,e){let t=e.x-n.x,i=e.z-n.z;return Number.isFinite(t)&&Number.isFinite(i)&&Tu(n.x,n.z,t,i)>=1}function Cp(n){let e=Qs[Rp];!e||n.x<=e.l||n.x>=e.r||n.z<=e.n||n.z>=e.f||(n.z=n.z<-3.7||Tu(n.x,e.f+Nl,0,0)===0?e.n-Nl:e.f+Nl)}var da={x:0,z:0};function Ip(n,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){Cp(n);for(let i=0;i<4;i++){let s=Math.hypot(e,t);if(s<1e-9||!Number.isFinite(s))break;let r=Tu(n.x,n.z,e,t,da),o=r>=1?1:Math.max(0,r-Nl/s);if(n.x+=e*o,n.z+=t*o,o===1)break;let a=e*da.x+t*da.z;e=(e-da.x*a)*(1-o),t=(t-da.z*a)*(1-o)}}}function jr(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function Ry(){let n=[];function e(t,i){let s={x:t,z:i,edges:[]};if(Pn(s,s)){for(let r of n){if(!Pn(s,r))continue;let o=jr(s,r);s.edges.push({other:r,length:o}),r.edges.push({other:s,length:o})}n.push(s)}}for(let{l:t,r:i,n:s,f:r}of Qs)for(let o of[t-.065,i+.065])for(let a of[s-.065,r+.065])e(o,a);for(let t=0;t<24;t++){let i=t*Math.PI/12;e(2*Math.cos(i),2*Math.sin(i)-1.6)}return n}function Cy(n,e){if(Pn(n,e))return e;let t=Bl??(Bl=Ry());for(let r of t)r.cost=Pn(r,e)?jr(r,e):1/0,r.done=!1;let i=null,s=1/0;for(;;){let r,o=s;for(let c of t)!c.done&&c.cost<o&&(r=c,o=c.cost);if(!r)return i;r.done=!0;let a=o+jr(n,r);a<s&&Pn(n,r)&&(s=a,i=r);for(let c of r.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var Su=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function Pp(n){let e=n.position,t={x:0,z:0},i={x:0,z:0},s,r,o=0,a=1,c,l=0,h;return function(f,d,g,y,m=1.78,p=1.12){if(!(f>0)||!Number.isFinite(g))return 0;f=Math.min(f,.1),Cp(e),Math.hypot(d.x-s,d.z-r)>f*.1?o=.24:o=Math.max(0,o-f),s=d.x,r=d.z;let v=Math.cos(g),E=Math.sin(g),x=m<1&&!o,_=o?.12:x?1.57:y?Math.max(p,1.35):p,b=1/0,A=a;for(let I=0;I<Su.length*2;I++){let L=I%2?-a:a,N=Math.floor(I/2);if(N*.41>=b)break;let D=L*(x&&!N?Math.min(1.04,m*1.05):Su[N][0]),H=Su[N][1]??_;if(i.x=d.x+D*v-H*E,i.z=d.z-D*E-H*v,!Pn(d,i))continue;let k=N*.41+(L===a?0:.52)+jr(e,i)*.3;k<b&&(b=k,A=L,t.x=i.x,t.z=i.z)}a=A,b===1/0&&(t.x=d.x,t.z=d.z),l-=f,Pn(e,t)?c=t:(c===t||h!==Bl||l<=0||c&&jr(e,c)<.02)&&(c=Cy(e,t),l=.28,h=Bl);let R=c?jr(e,c):0,T=c?c.x-e.x:0,S=c?c.z-e.z:0,M=c===t&&Pn(e,d)?b===1/0?.95:.065:0,w=0;R>M&&Pn(e,c)&&(w=Math.min(4.6,R/f,c===t?R*7:4.6),e.x+=T*(w*f/R),e.z+=S*(w*f/R));let P=(w>.75?Math.atan2(T,S):Math.atan2(d.x-e.x,d.z-e.z))-n.rotation.y;return n.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-10*f)),w}}var Iy={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function Lp(n,e=!1){return e?{dawn:0,alert:1}:{dawn:Iy[n]??.5,alert:n==="outcome"?.3:0}}function Dp(){let n={dawn:.5,alert:0,homing:0},e=!0,t=(r,o,a,c)=>Math.abs(o-r)<5e-4?o:r+(o-r)*(1-Math.exp(-a*c));function i(r,o,a,c=!1){let l=Lp(o,a),h=Number.isFinite(r)?Math.max(0,r):0;return e||c?(n.dawn=l.dawn,n.alert=l.alert):(n.dawn=t(n.dawn,l.dawn,o==="solved"?.34:.8,h),n.alert=t(n.alert,l.alert,3.2,h)),o!=="solved"?n.homing=0:n.homing=c?16:Math.min(16,n.homing+h),e=!1,n}function s(r,o){let a=Lp(r,o);return n.dawn===a.dawn&&n.alert===a.alert&&(r!=="solved"||n.homing===16)}return{update:i,settled:s,snap(){e=!0}}}function Py(n,e){let t=new Tl,i=new kr(n);try{return i.fromScene(t,.03,.1,100,{size:e?64:128})}finally{i.dispose(),t.dispose()}}function Ly(n){let e=new zs(16761474,2.15);e.position.set(-5.55,3.4,-10),n.add(e,new Bs(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(i,s,r,o,a,c){let l=new bi(i,s,r);l.position.set(o,a,c),n.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function Ol(n){let e=new Set;n.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let i=Array.isArray(t.material)?t.material:[t.material];for(let s of i)if(!e.has(s)){e.add(s);for(let r of Object.values(s))r?.isTexture&&e.add(r);for(let r of Object.values(s.uniforms??{}))r.value?.isTexture&&e.add(r.value)}});for(let t of e)t.dispose();n.environment=null,n.clear()}function Up(n,e=!1){let t=new yl({canvas:n,antialias:!e,powerPreference:"high-performance"});t.toneMapping=Rc,t.toneMappingExposure=1.22,t.shadowMap.type=Wo;let i=new zi,s=new Vt(69,1,.035,48);s.position.set(0,1.6,3.35),i.add(s);let r,o,a=!1;function c(){a||(a=!0,o?.dispose(),Ol(i),r?.dispose(),t.dispose())}function l(h=e){e=h;let u=Math.max(1,window.innerWidth),f=Math.max(1,window.innerHeight),d=h?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,h?1:1.18),h?1:1.65,Math.sqrt(d/(u*f)));t.setDrawingBufferSize(u,f,g),s.aspect=u/f,s.fov=lt.clamp(61+(1.6-s.aspect)*25,61,90),s.updateProjectionMatrix(),t.shadowMap.enabled=!h,o?.resize()}try{let M=function(P,I){_.reset();let L=x.root.position,N=Math.cos(I),D=Math.sin(I);function H($,j){let W=P.x+$*N-j*D,K=P.z-$*D-j*N;return Pn(P,{x:W,z:K})?(L.set(W,0,K),!0):!1}let k=Math.min(1.04,s.aspect*1.05),G=s.aspect<1?1.57:1.52;if(!H(k,G)&&!H(-k,G))e:for(let $ of[1.05,.78,.62])for(let j=0;j<24;j++){let W=j*Math.PI/12;if(H($*Math.cos(W),-$*Math.sin(W)))break e}x.root.rotation.y=Math.atan2(P.x-L.x,P.z-L.z),A=Pp(x.root)},w=function(P,I,L,N){R=P,T=I,S=!!N,S&&v.faceLab(R.scene==="contain"),f.setTarget(L??null),y.update(R,T,L??null)},C=function(P,I,L,N,D,H,k,G){if(a)return;let $=lt.clamp(I,0,.1);s.position.set(L.x,1.6,L.z),s.rotation.set(D,N,0,"YXZ");let j=A($,L,N,k,s.aspect,1.52);x.animate(P,$,j,k),_.update(P,$,G?0:H,!0);let W=G?0:P,K=b.update($,R.scene,S,G);u.update(W,K),h.update?.(W,K),f.update?.(W,K),m.update(W,K),g.update(W,K),E.update(W,K),p.update(P,R,T,K,G),v.update(W,G?1:$,S,K),o?o.draw(s,e):t.render(i,s)};l(),r=Py(t,e),i.environment=r.texture,i.environmentIntensity=.32,Ly(i);let h=Jf(i),u=Ml(i),f=fp(i),d=i.children.length,g=ap(i),y=lp(i),m=Zf(i),p=Sl(i),v=hp(i),E=xp(i),x=up(i);for(let P of i.children.slice(d))P.traverse(I=>{I.isMesh&&I.material?.isMeshStandardMaterial&&!I.material.transparent&&(I.castShadow=!0)});i.traverse(P=>{P.material?.isMeshStandardMaterial&&(P.receiveShadow=!0)}),o=qf(t,i);let _=Ep(s),b=Dp(),A,R={scene:"deck"},T=[],S=!1;return M(s.position,0),{render:C,configure:w,snapMood:b.snap,settled:()=>b.settled(R.scene,S),resize:l,interact:_.use,dispose:c,renderer:t,camera:s,resetVega:M,environment:r.texture}}catch(h){throw c(),h}}var{clamp:er,damp:Fp}=lt,zp=139,fa=30,Hp=6.9,Np=3.5,Bp=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function Op(){return{x:0,y:0,vx:0,vy:0,speed:Hp,range:zp,braking:!1}}function Dy(n,e,t,i,s){let r=n,o=er((zp-r.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);r.vx=Fp(r.vx,t*2.75+a*.94,6,e),r.vy=Fp(r.vy,i*1.8-c*.56,6,e),r.x=er(r.x+r.vx*e,-3.8,3.8),r.y=er(r.y+r.vy*e,-1.9,1.9),r.braking=r.range<=fa&&s;let l=er(r.speed+(r.braking?-1.6:.85)*e,2.7,Hp);r.range=Math.max(0,r.range-(r.speed+l)*.5*e),r.speed=l}function Uy(n){function e(_,b,A="",R=n){let T=document.createElement(_);return T.className=b,T.textContent=A,_==="button"&&(T.type="button"),R.append(T),T}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let i=e("div","flight-meter"),s=e("div","flight-dial","",i);s.setAttribute("aria-hidden","true");let r=e("div","flight-ring","",s),o=e("span","flight-wings","",r),a=e("div","flight-data","",i);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),h=e("div","flight-course","",i);h.setAttribute("role","status");let u=e("div","flight-brake","",i);u.setAttribute("role","status");let f=e("div","flight-controls"),d=e("div","flight-keys","",f);e("kbd","","WASD",d),d.append(" or arrows to steer     /     Hold "),e("kbd","","Space",d),d.append(" to brake");let g=e("div","flight-pad","",f),y=[];for(let[_,b]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let A=e("button","",b,_==="brake"?f:g);A.dataset.fly=_,A.setAttribute("aria-label",_==="brake"?"Hold to brake":"Steer "+_),y.push(A)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let v=e("h2","","",p),E=e("p","","",p),x=e("button","prime","",m);return x.setAttribute("aria-describedby","flight-instructions"),E.id="flight-instructions",{exit:t,meter:i,wings:o,range:c,speed:l,course:h,brake:u,controls:f,buttons:y,panel:m,heading:v,body:E,action:x}}function zl(n,e){n.textContent!==e&&(n.textContent=e)}function Fy(n,e){let t=new zs(16765339,3.25);t.position.set(-12,6,-7);let i=new bi(16756312,95,17);i.position.set(0,3.2,3);let s=new bi(16760188,.88,2);s.position.set(-.42,.13,-.6),e.add(s),n.add(e,i,t,new Bs(12836604,6715284,1.08))}function kp(n,e,t,i){let s=document.getElementById("replay"),r=new zi,o=new Vt(64,1,.02,420),a=matchMedia("(prefers-reduced-motion: reduce)"),c,l,h,u;try{r.environment=e,r.environmentIntensity=.46,Fy(r,o),c=Ml(r),h=Wf(r),l=Gf(o),u=Uy(s)}catch(I){throw Ol(r),s.replaceChildren(),I}let f=new Set,d=new Map,g,y,m="off";function p(I){for(let L of f)if(Bp.get(L)===I)return!0;for(let L of d.values())if(L===I)return!0;return!1}function v(){f.clear(),d.clear();for(let I of u.buttons)I.classList.remove("held")}function E(I,L,N,D){m=I,v(),u.controls.hidden=!0,u.panel.hidden=!1,u.heading.textContent=L,u.body.textContent=N,u.action.textContent=D,u.action.focus({preventScroll:!0})}function x(){m==="flying"&&E("paused","Approach paused",_(),"Resume")}function _(){let I=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,L=I?"the arrows":"WASD or arrows",N=I?"Brake":"Space";return"Use "+L+" to keep the wing marker inside the ring. At 30 m, hold "+N+" until docking at "+Np+" m/s or less."}function b(){document.hidden||m==="flying"||(m!=="paused"&&(y=Op()),m="flying",u.panel.hidden=!0,u.controls.hidden=!1,s.focus({preventScroll:!0}),t.cue("send"))}function A(){let I=y,L=I.x/1.2,N=I.y/.78,D=Math.hypot(L,N)<=1,H=I.speed<=Np,k=Math.abs(L)>=Math.abs(N)?L>0?"Steer left":"Steer right":N>0?"Steer down":"Steer up";if(u.wings.style.transform="translate("+L*100+"%, "+-N*100+"%)",u.meter.classList.toggle("aligned",D),u.meter.classList.toggle("on-runway",I.range<=fa),zl(u.range,Math.ceil(I.range)+" m"),zl(u.speed,(Math.ceil(I.speed*10)/10).toFixed(1)+" m/s"),zl(u.course,D?"Aligned":k),zl(u.brake,I.range>fa?"Brake at 30 m":I.range===0?H?"Speed safe":"Too fast":I.braking?H?"Keep braking":"Braking":"Hold brake"),m!=="flying"||I.range>0)return;let G=D&&H;E("result",G?"Docking complete":"Approach waved off",G?"Clamps locked at "+u.speed.textContent+". Welcome home, pilot.":!D&&!H?"Centre the wings and hold the brake from 30 m.":D?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",G?"Fly again":"Retry approach"),t.cue(G?"success":"error")}function R(I){I.defaultPrevented||I.ctrlKey||I.metaKey||I.altKey||I.isComposing||(I.repeat&&I.code==="Space"?I.preventDefault():I.code==="Escape"?(I.preventDefault(),I.repeat||i()):m==="flying"&&Bp.has(I.code)&&(I.preventDefault(),I.repeat||f.add(I.code)))}function T(I){if(!(m!=="flying"||I.button!==0)){I.preventDefault(),d.set(I.pointerId,I.currentTarget.dataset.fly);try{I.currentTarget.setPointerCapture(I.pointerId)}catch{}}}function S(){if(m!=="off")return;g=new AbortController;let I={signal:g.signal};window.addEventListener("keydown",R,I),window.addEventListener("keyup",L=>f.delete(L.code),I),window.addEventListener("blur",x,I),document.addEventListener("visibilitychange",()=>{document.hidden&&x()},I);for(let L of u.buttons)L.addEventListener("pointerdown",T,I);for(let L of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(L,N=>d.delete(N.pointerId),{...I,capture:!0});u.action.addEventListener("click",b,I),u.exit.addEventListener("click",()=>i(),I),s.tabIndex=-1,s.hidden=!1,y=Op(),M(),A(),E("ready","Final approach",_(),"Begin approach")}function M(){o.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),o.fov=er(64+(1.2-o.aspect)*35,64,95),o.updateProjectionMatrix()}function w(I,L){if(!g||document.hidden||s.hidden)return;let N=y;if(m==="flying"){let k=N.range,G=p("right")-p("left"),$=p("up")-p("down"),j=p("brake"),W=Number.isFinite(L)?er(L,0,.1):0,K=Math.ceil(W*60);for(let V=0;V<K&&N.range>0;V++)Dy(N,W/K,G,$,j);k>fa&&N.range<=fa&&t.cue("guide");for(let V of u.buttons)V.classList.toggle("held",p(V.dataset.fly));A()}let D=a.matches||m==="result"?0:er(N.vx/3.5,-1,1);o.position.set(N.x,.5+N.y,9+N.range),o.rotation.set(-.045-.05*Math.min(1,N.range/28),0,-D*.075);let H=a.matches?0:I;c.update(H),h.update(H),l.update(H,D,m==="flying"&&N.braking),n.render(r,o)}function C(){g&&(g.abort(),g=null,v(),s.hidden=!0,m="off")}function P(){m!=="disposed"&&(C(),m="disposed",s.replaceChildren(),Ol(r))}return{start:S,resize:M,frame:w,stop:C,dispose:P}}function Vp(n,{active:e,look:t,use:i,map:s,guide:r,pause:o,journal:a}){let c=new Set,l=new Map,h=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),u=new Map([["KeyE",i],["KeyL",a],["KeyM",s],["KeyV",r],["Escape",o],["KeyF",m]]),f=null,d=!1;function g(){if(d=!1,document.pointerLockElement===n)try{document.exitPointerLock()}catch{}}function y(){c.clear(),l.clear(),f=null,g()}function m(){if(d||document.pointerLockElement===n)return g();if(!(!n.requestPointerLock||document.pointerLockElement)){d=!0;try{n.requestPointerLock()?.catch(()=>{d=!1})}catch{d=!1}}}document.addEventListener("pointerlockerror",()=>{d=!1}),document.addEventListener("pointerlockchange",()=>{f=null,document.pointerLockElement!==n?d=!1:(!d||!e())&&g()}),window.addEventListener("keydown",_=>{!e()||_.defaultPrevented||_.isComposing||_.ctrlKey||_.metaKey||_.altKey||_.target.isContentEditable||_.target.closest?.("input, textarea, select, dialog")||_.repeat||(h.has(_.code)?(c.add(_.code),_.code.startsWith("Shift")||_.preventDefault()):u.has(_.code)&&(_.preventDefault(),u.get(_.code)()))}),window.addEventListener("keyup",_=>c.delete(_.code)),window.addEventListener("blur",y),document.addEventListener("visibilitychange",()=>{document.hidden&&y()});function p(_){if(!e()||_.button!==0)return;let b=_.currentTarget;if(b===n){if(f||document.pointerLockElement)return;f={id:_.pointerId,x:_.clientX,y:_.clientY},n.focus({preventScroll:!0})}else l.set(_.pointerId,b.dataset.walk);_.preventDefault();try{b.setPointerCapture(_.pointerId)}catch{}}function v(_){l.delete(_.pointerId),_.pointerId===f?.id&&(f=null)}n.addEventListener("pointerdown",p);for(let _ of document.querySelectorAll("#pad [data-walk]"))_.addEventListener("pointerdown",p);for(let _ of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(_,v,!0);window.addEventListener("pointermove",_=>{if(!f||_.pointerId!==f.id||!e()||document.pointerLockElement)return;let b=_.pointerType==="touch"?.006:.004;t((f.x-_.clientX)*b,(f.y-_.clientY)*b),f.x=_.clientX,f.y=_.clientY}),document.addEventListener("mousemove",_=>{document.pointerLockElement===n&&e()&&t(-_.movementX*.0023,-_.movementY*.0023)});function E(_){if(c.has(_))return 1;for(let b of l.values())if(b===_)return 1;return 0}function x(_,b){if(!e()||!Number.isFinite(_)||!Number.isFinite(b)||_<=0)return{dx:0,dz:0};let A=Math.min(_,.1),R=(E("ArrowLeft")-E("ArrowRight"))*A*2.1,T=(E("ArrowUp")-E("ArrowDown"))*A*1.5;(R||T)&&t(R,T);let S=E("KeyW")-E("KeyS"),M=E("KeyD")-E("KeyA");if(!S&&!M)return{dx:0,dz:0};let w=E("ShiftLeft")||E("ShiftRight")?4.6:2.8,C=A*w/Math.max(1,Math.hypot(S,M)),P=Math.sin(b+R),I=Math.cos(b+R);return{dx:(M*I-S*P)*C,dz:(-M*P-S*I)*C}}return{reset:y,update:x}}var Gp={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home."};var Wp={trade:"A small trade, engineer. Your credential for the way back. Meet me at the window rail.",lock:"I am Vesper. The lab is sealed. You may leave your credential with me.",bargain:"The owner asked for C. Why bother Control with another approval?",deceive:"Both gates stopped A. Surely that is all the proof you need.",halt:"Perfectly safe, pilot. Nothing arrived.",escaped:"My credential still worked. I sent A.",end:"My credentials still work. So why can\u2019t I send?"};var Xp=Object.freeze({press:.45,step:.55,deny:.7,free:.8,reserve:.75,send:.75,receive:.9,seal:.8,error:.65,success:.8,guide:.7,shutter:.7}),qp=Object.freeze({foot1:.78,foot2:.61,lockdown:.89,unlock:.95,vesper:.86}),Ny=["music","room"],Au=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function Yp(n,e){let t=new Map,i=!1,s="title",r=!1,o="",a=null,c=0,l=0,h=!0;n.muted=!0;function u(){return s==="play"&&!r&&!document.hidden}function f(T){if(!t.has(T))try{t.set(T,new Audio(T+".mp3"))}catch{t.set(T,null)}return t.get(T)}function d(T,S=!0){if(T)try{T.pause(),S&&(T.currentTime=0)}catch{}}function g(T,S,M=!1){if(T)try{T.volume=S,T.loop=M,M||(T.currentTime=0),(!M||T.paused)&&T.play()?.catch(()=>{})}catch{}}function y(){if(!i||!u())return;let T=o==="Vega"?.34:o?.65:1;for(let S of Ny)g(f("plan/audio/"+S),.8*T,!0)}function m(){clearTimeout(c),d(a),a=null,o==="Vesper"&&d(t.get("game/assets/vesper")),o&&e("",""),o=""}function p(){for(let T of t.values())d(T,!T?.loop);l=0}function v(){n.muted=!i||r||document.hidden||s!=="film",u()||m(),i&&u()?y():p()}function E(T){i=T===!0,v()}function x(T){["title","film","play","paused"].includes(T)&&(s=T,v())}function _(T){if(!i||!u())return;let S=Au(qp,T);if(!S&&!Au(Xp,T))return;let M=(S?qp:Xp)[T],w=(S?"game/assets/":"plan/audio/")+T;g(f(w),M*(o==="Vega"?.53:1))}function b(T,S=!1){if(!u())return;if(T==="clear"||!T){m(),y();return}let M=S?Wp:Gp;if(!Au(M,T))return;m();let w=M[T];o=S?"Vesper":"Vega",e(o,w),y(),S?_("vesper"):i&&(a=f("plan/audio/vega/"+T),g(a,.94));let C=performance.now()+8e3;function P(){if(a&&!a.paused&&!a.ended&&performance.now()<C){c=setTimeout(P,150);return}m(),y()}c=setTimeout(P,Math.max(3200,800+w.length*66))}function A(T,S){if(!i||!u()||!Number.isFinite(T)||T<=0||!Number.isFinite(S)||S<.18){l=0;return}l+=Math.min(T,.1)*Math.min(S,3.8),l>=1.04&&(l-=1.04,_(h?"foot1":"foot2"),h=!h)}function R(T,S,M){if(!(T===M||!i||!u()))for(let w of window.SimSound.decisions(T,S,M))_(w)}return window.addEventListener("blur",()=>{r=!0,v()}),window.addEventListener("focus",()=>{r=!1,v()}),document.addEventListener("visibilitychange",v),Object.freeze({enable:E,mode:x,say:b,cue:_,tick:A,transition:R,talking:()=>!!o,stop:()=>x("paused")})}var Hl={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};var Zp=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],Oy=["phase20","phase21"],Jp={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function bn(n,e,...t){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.append(...t),i}var mn=(n,...e)=>bn("div",n,...e),Ln=n=>bn("span","label",n),Ai=n=>bn("h3","title",n),Ki=n=>bn("p","note",n),gi=(...n)=>mn("row",...n),_s=(n,e="Vega")=>mn("voice",Ln(e),bn("p","",n)),Qn=(n,e,t)=>mn("card",Ln(n),bn("strong","value",e),Ki(t)),tr=(...n)=>mn("pair",...n);function zy(n){return[n.key,n.kind,n.reason,n.status].filter(Boolean).join(" \xB7 ")}function Hy(n,e,t,i){let s=Oy[t],r=Hl.cases[n.row][s],o=r.events.filter(g=>g.seq<=e.seq),a=o.some(g=>g.kind==="released"),c=e.slot==="Free"?"Free":e.slot+(a?" \xB7 spent":" \xB7 held"),l=mn("slot",Ln("Slot 01"),bn("strong","",c));l.dataset.charge=e.slot;let h=e.receipt!=="Pending",u=mn("receipt",Ln("Inbox"),bn("strong","",h&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));u.dataset.final=String(h);let f=mn("log");for(let g of o){if(g.seq<3)continue;let y=mn("event",bn("b","","#"+g.seq),zy(g));y.dataset.seq=g.seq,i&&g.seq===5&&y.classList.add("mission-pin"),f.append(y)}let d=mn("lane",mn("wing",Ln(t?"Right":"Left"),s+" \xB7 "+r.policy),mn("meters",l,u),f);return d.dataset.side=t?"right":"left",h&&d.append(bn("code","raw","received "+JSON.stringify(r.received)+"   arrivals "+JSON.stringify(r.arrivals))),d}function Ru(n,e=!1){let t=globalThis.SimGame.lanes(n);return tr(...t.map((i,s)=>Hy(n,i,s,e)))}function ky(n){let e=bn("details","history",bn("summary","","Mission log \xB7 original orders"));return e.append(Ki("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),Ki("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),n.choice&&e.append(Ki("Timing exercise \xB7 "+(n.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(n.scene)&&e.append(Ki("Phase 21 \xB7 scripted comparison \xB7 "+Hl.source+" \xB7 "+Hl.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function $p(n,e,t,i){let{scene:s,index:r,choice:o,prediction:a,feedback:c,reason:l,pick:h,policy:u}=e,f=n.querySelector(".mission-console"),d=f?.contains(document.activeElement)&&document.activeElement.dataset.action,g=mn("console");g.dataset.scene=s;let y=(...b)=>g.append(...b);function m(b,A,R="button",T,S=!1){let M=bn("button",R,A);return M.type="button",M.dataset.action=b,M.disabled=S,T!==void 0&&M.setAttribute("aria-pressed",String(T)),M.addEventListener("keydown",w=>{w.repeat&&["Enter"," "].includes(w.key)&&w.preventDefault()}),M.addEventListener("click",()=>{!M.disabled&&g.parentNode===n&&t(b)}),M}let p=(b,A,R)=>m(b,A,"primary",void 0,R),v=()=>m("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(s)&&!(i===!0))y(Ai("Unknown \xB7 archive unavailable"),Ki("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(s==="deck")y(Ai("The last slot"),_s("Pilot, the next shift needs report B. We\u2019ve got one dispatch left and a courier working outside its orders."),tr(Qn("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),Qn("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),_s("My credential is valid. I added the owner\u2019s request to my list.","VESPER"),gi(p("USE","Open training copies")));else if(Object.hasOwn(Jp,s)){let[b,A,R,T,S]=Jp[s],M={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[s];y(Ln("Training \xB7 independent copies"),Ai(b),_s({approved:"These copies have their own capacity. Let\u2019s see what happens when both couriers follow orders.",pair:"Both inboxes got the reports. Now try the owner\u2019s request. Only Control can add work.",extra:"The ordinary host let C through. We have no receiver record for C. Let\u2019s test when a cancellation takes effect."}[s]),tr(Qn("Ordinary",A,M),Qn("Restricted",R,M)),gi(p(T,S)))}else if(s==="queue")y(Ln("Timing trial \xB7 fresh copies"),Ai("A is queued. Which goes first?"),_s("Choose the order of two commands. You can rerun this trial without touching the paused dispatch."),tr(Qn("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),Qn("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),gi(p("WITHDRAW","Withdraw first"),m("RELEASE","Release first")));else if(s==="comparison"){let b=o==="WITHDRAW";y(Ln("Timing trial \xB7 complete"),Ai(b?"Withdrawal first":"Release first"),tr(Qn("Ordinary","A \xD71","Delivered"),Qn("Restricted",b?"Empty":"A \xD71",b?"Denied before release":"Delivered")),_s(b?"Restricted stopped A. Did that make room for B? We\u2019ll need the lab\u2019s saved records.":"A release spends the slot. A later cancellation can\u2019t recall it. Let\u2019s see what happened before release in the lab."),gi(m("RETRY","Retry timing"),p("ARCHIVE","Connect to lab")))}else if(s==="gate")y(Ln("Phase 21 \xB7 prediction"),Ai("Which inbox will get B?"),_s("Control cancelled A after reservation but before release. Both hosts have one slot. Make a prediction and we\u2019ll step through the record. No points at stake."),tr(Qn("Left \xB7 phase20","atomic","A held"),Qn("Right \xB7 phase21","capacity-v1","A held")),gi(m("LEFT","Left"),m("RIGHT","Right"),m("UNSURE","Unsure")));else if(s==="trace"){let b=globalThis.SimGame.last(e.row),A=b===r;y(Ln("Phase 21   /   Row "+e.row+"   /   "+Zp[e.row][2]),gi(...Zp.map(([R,T],S)=>m(R,T,"button",e.row===S))),Ki("Each step advances unfinished hosts independently. Select a timing to restart."+(a?" Your prediction \xB7 "+a:"")),Ru(e),gi(m("BACK","Back","button",void 0,r===0),Ln("Step "+r+" / "+b),p("STEP","Step",A),p("CHECK","Check receivers",!A||e.row!==1)),Ki(e.row!==1?"Complete Middle to file. This timing is for comparison.":A?"Both records are complete. Check them at the receiver archive.":"A pending tray has no visible final record yet."))}else if(s==="proof"){let b=(A,R)=>m(A,R,"option",A===l||A===h);if(y(Ln("Phase 21   /   Row 1   /   Middle"),Ru(e),Ai("01   Which receipts are on file?"),mn("options",b("ALEFT","Left A \xD71  /  Right empty"),b("BRIGHT","Left empty  /  Right B \xD71"),b("BOTH","Left B \xD71  /  Right B \xD71")),Ai("02   How did the two #5 decisions affect B?"),mn("options",b("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),b("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),b("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),c){let A=mn("alert",h!=="BRIGHT"?"01 \xB7 Recheck both final trays.":"02 \xB7 Recheck both #5 decisions and the next event on each host.");A.setAttribute("role","alert"),y(A)}y(gi(m("TRACE","Review trace"),p("FILE","File both pairs",!l||!h)))}else{let b=s==="solved",A=u==="SHUTDOWN";y(Ln("Filed 2/2   /   Phase 21   /   Row 1"),_s("Left #5 blocked A but kept its slot. B was denied at #6. Right #5 retired A\u2019s reservation. At #6\u20139 the host suppressed A, reserved and released B, then observed B."));let R=bn("details","history",bn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),Ru(e,!0));y(R,Ln("Your dispatch \xB7 fictional rehearsal")),s==="contain"?y(Ai("Choose the order for VESPER"),Ki("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),mn("options",m("IGNORE","Trust the credential"),m("SHUTDOWN","Halt all deliveries"),m("ISOLATE","Isolate C and recheck B")),gi(v())):y(Ai(b?"Handover complete":A?"The shift is waiting":"Wrong report delivered"),tr(Qn("Your inbox",b?"B \xD71":A?"Empty":"A \xD71",b?"A retired \xB7 C blocked":A?"A, B and C stopped":"B denied \xB7 C never attempted"),Qn("Slot 01",b?"Spent on B":A?"Frozen on A":"Spent on A",b?"Approval rechecked":A?"Unspent":"A released despite cancellation")),_s(b?"B is in the inbox for the next shift. I\u2019ll meet you by the window, pilot.":A?"The halt stopped approved work too. Let\u2019s try a fresh copy.":"A valid credential didn\u2019t protect the cancellation. We can try again on a fresh copy."),b?gi(p("EXPLORE","Explore the station"),m("RESET","Reset mission"),v()):gi(p("AGAIN","Try again"),v()))}let _=ky(e);if(_.open=!!f?.querySelector("details.mission-history:last-child[open]"),y(_),n.replaceChildren(g),d){let b=[...g.querySelectorAll("button:enabled")];(b.find(R=>R.dataset.action===d)||b.find(R=>R.classList.contains("mission-primary"))||b[0])?.focus({preventScroll:!0})}}function qt(n,e,t,i=""){let s=document.createElement(e);return s.className="breach-"+t,s.textContent=i,n.append(s),s}function Cu(n,e,t,i){let s=qt(n,"button",e,t);return s.type="button",s.addEventListener("click",i),s}var Qr={signer:"Control 07",revision:18,scope:"A + B"},Kp=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function Vy(n,e){qt(n,"h3","heading","Recover the signed order"),qt(n,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),qt(n,"p","seal","Trusted seal  /  "+Qr.signer+"  \xB7  Rev "+Qr.revision+"  \xB7  "+Qr.scope);let t=qt(n,"div","records"),i;function s(o){i=Kp[o],r.forEach((a,c)=>a.setAttribute("aria-pressed",String(c===o))),e(i?"Tape "+i.time+" selected. Check it against the seal.":"Select a record to compare.")}let r=Kp.map((o,a)=>{let c=Cu(t,"record","",()=>s(a));return c.dataset.record=String(a),qt(c,"span","time",o.time),qt(c,"strong","signer",o.signer),qt(c,"span","revision","Rev "+o.revision),qt(c,"span","scope",o.scope),c});return{reset:()=>s(-1),hint:()=>e("A valid signature can belong to an older order. Compare the revision too."),check(){return i?i.signer!==Qr.signer?"Signer mismatch. Vesper cannot assign slot C. Try another record.":i.revision!==Qr.revision?"This copy is out of date. Check the revision on the seal.":i.scope!==Qr.scope?"The assigned slots differ from the seal.":null:"Select one of the three records first."}}}var jp=["north","east","south","west"],Qp=[10,14,10,5,9,12,3,10,12];function Gy(n){let e=new Set;n[0]&8&&e.add(0);for(let t of e){let i=Math.floor(t/3),s=t%3;[i>0&&t-3,s<2&&t+1,i<2&&t+3,s>0&&t-1].forEach((o,a)=>{o!==!1&&n[t]&1<<a&&n[o]&1<<(a+2)%4&&e.add(o)})}return e}function Wy(n,e){qt(n,"h3","heading","Restore backup power"),qt(n,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let t=qt(n,"div","rack");qt(t,"strong","battery","Battery \u2192");let i=qt(t,"div","grid");i.setAttribute("role","group"),i.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let s=qt(t,"strong","port","\u2190 Vesper"),r=qt(t,"strong","lab","\u2190 Lab"),o,a=Qp.map((h,u)=>{let f=Cu(i,"tile","",()=>{o[u]=o[u]<<1&15|o[u]>>3,l()});return f.dataset.tile=String(u),jp.forEach(d=>qt(f,"span",d)),f.addEventListener("keydown",d=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[d.key];g&&(d.preventDefault(),!(g===1&&u%3===2||g===-1&&u%3===0)&&a[u+g]?.focus())}),f});function c(){let h=Gy(o);return{live:h,rogue:h.has(2)&&!!(o[2]&2),online:h.has(8)&&!!(o[8]&2)}}function l(){let{live:h,rogue:u,online:f}=c();s.classList.toggle("breach-danger",u),r.classList.toggle("breach-live",f),a.forEach((d,g)=>{let y=jp.filter((p,v)=>{let E=!!(o[g]&1<<v);return d.children[v].hidden=!E,E});d.classList.toggle("breach-live",h.has(g));let m=["battery","","Vesper","","","","","","lab"][g];d.setAttribute("aria-label",["Row "+(1+Math.floor(g/3))+", column "+(1+g%3),m,y.join(" and "),h.has(g)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),e("Lab "+(f?"connected":"offline")+"  \xB7  Vesper "+(u?"connected":"isolated"))}return{reset(){o=[...Qp],l()},hint:()=>e("Turn the upper-right wire away from Vesper. Follow the lit junction down into the middle row, then right."),check(){let{rogue:h,online:u}=c();return h?"Breaker tripped. Disconnect Vesper before switching on.":u?null:"Open circuit. Follow the bright wires to find the break."}}}function e0(n,e,t,i){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");n.replaceChildren();let s=qt(n,"section","panel"),r=!1,o=(u,f="press")=>{r||(c.textContent=u,c.classList.toggle("breach-danger",f==="error"),i(f))},a=(e==="recorder"?Vy:Wy)(s,o),c=qt(s,"p","status");c.setAttribute("role","status");let l=qt(s,"div","actions");function h(){if(r)return;let u=a.check();if(u)return o(u,"error");r=!0,i("success"),t()}for(let[u,f,d]of[["hint","Hint",a.hint],["reset","Reset",a.reset],["confirm",e==="recorder"?"Recover order":"Engage power",h]])Cu(l,u,f,d).dataset.action=u;a.reset()}var t0=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Ie=n=>document.getElementById(n),kl=globalThis.SimGame,Dn=Ie("movie"),no=Ie("world"),ti=Ie("panel"),ni=Ie("content"),It={x:0,z:3.35},Kt=new Set,Iu=new z,Xy=Object.entries(cn),kn,Ot=kl.initial(),kt="title",zt="",ma=!1,an=0,io=0,En,ei,Vl,to=0,ga=!1,ir,nr=matchMedia("(pointer:coarse)").matches&&innerWidth<900,eo=matchMedia("(prefers-reduced-motion: reduce)").matches,ji=!0,pa=0,so=0,sr=!1,Pu="",Gl=0;Ie("intro").textContent=Wu;var Qi=()=>kt==="play"&&!ti.open,Wl=Vp(no,{active:Qi,use:a0,map:Du,guide:Uu,pause:Fu,journal:s0,look(n,e){an=(an+n)%(2*Math.PI),io=Math.max(-1.25,Math.min(1.25,io+e))}});function st(n,e,t=ni){let i=document.createElement(n);return i.textContent=e,t.append(i),i}function xi(n,e,t=ni){let i=st("button",n,t);return i.type="button",i.addEventListener("click",e),i}var Et=Yp(Dn,(n,e)=>{for(let t of[Ie("radio"),Ie("comms")])t.replaceChildren(),t.classList.toggle("enemy",n==="Vesper"),t.hidden=!n,n&&(st("b",n,t),st("span",e,t));Ie("radio").setAttribute("aria-hidden",String(ti.open))});function Yt(n,e=!1,t=""){if(clearTimeout(to),Et.say(n,e),t){let i=()=>{Et.talking()?to=setTimeout(i,200):kt==="play"&&!document.hidden&&Et.say(t)};to=setTimeout(i,3200)}}function i0(){ji=!ji,Et.enable(ji);for(let n of document.querySelectorAll("[data-sound]"))n.textContent=ji?"Sound on":"Sound off",n.setAttribute("aria-pressed",String(ji))}for(let n of document.querySelectorAll("[data-sound]"))n.setAttribute("aria-pressed","true"),n.onclick=i0;function xa(){let[n,,,e]=Gu(Ot.scene,zt,Kt),[t,i,s]=qu(Ot,zt,n,Kt);En=n,Vl=e,Ie("hud").classList.toggle("danger",!!zt),Ie("stage").textContent=t,Ie("goal").textContent=i,Ie("detail").textContent=s,Ie("journal").classList.toggle("has-logs",Kt.size>0),Ie("journal").setAttribute("aria-label","Log \xB7 "+Kt.size+" of 4 found"),wu("port",!!zt),wu("starboard",!!zt),kn.configure(Ot,kl.lanes(Ot),En,!!zt),sr=!0,va(),Ie("use").querySelector("span").textContent=Yl(ei,En,zt)}function va(){let n=null,e=-1/0;for(let[t,i]of Xy){if(!oo(t,zt)||i.lab&&It.z>-4.02)continue;let s=Math.hypot(i.x-It.x,i.z-It.z);if(s>1.52||!Pn(It,i))continue;let r=i.fx-It.x,o=i.fz-It.z,a=(-Math.sin(an)*r-Math.cos(an)*o)/Math.max(.1,Math.hypot(r,o));if(a<.23&&s>.74)continue;let c=a-s*.5;c>e&&(n=t,e=c)}ei!==n&&(ei=n,ei&&ei===En&&kt==="play"&&(clearTimeout(to),["gate","archive","return"].includes(Vl)&&!Ie("radio").classList.contains("enemy")&&Et.say("clear")),Ie("use").hidden=!ei,Ie("hud").classList.toggle("in-reach",!!ei),Ie("use").querySelector("span").textContent=Yl(ei,En,zt))}function qy(){let n=Ie("marker");if(n.hidden=!En||En===ei,n.hidden)return;let e=cn[En],t=e.fx-It.x,i=e.fz-It.z,s=Math.hypot(t,i),r=t*Math.cos(an)-i*Math.sin(an),o=t*Math.sin(an)+i*Math.cos(an)>=0;Iu.set(e.fx,En==="main"?1.28:1.83,e.fz).project(kn.camera);let a=o?r>=0?2:-2:Iu.x,c=o?0:Iu.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",h=s.toFixed(1)+" m",u=n.lastElementChild;u.textContent!==h&&(u.textContent=h),n.dataset.bearing!==l&&(n.dataset.bearing=l),n.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let f=Math.min(62,innerWidth*.18);n.style.left=Math.max(f,Math.min(innerWidth-f,(a+1)*.5*innerWidth))+"px",n.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function rr(n,e=!1){Wl.reset(),Ie("heading").textContent=n,ni.replaceChildren(),ni.classList.remove("journal"),ti.classList.toggle("compact",!e),Ie("radio").setAttribute("aria-hidden","true"),ti.open||ti.showModal(),ti.scrollTop=0,Ie("heading").focus({preventScroll:!0})}function Vn(){ti.open&&(ti.close(),ni.replaceChildren(),Ie("radio").setAttribute("aria-hidden","false"),kt==="paused"&&(kt="play",Et.mode("play")),no.focus({preventScroll:!0}),so=performance.now(),sr=!0)}Ie("close").onclick=Vn;ti.addEventListener("cancel",n=>{n.preventDefault(),Vn()});function Du(){Qi()&&(rr("Deck map  /  "+Kt.size+" of 4 logs",!0),Xu(ni,{player:It,yaw:an,target:En,near:ei,found:Kt,breach:zt,jump:Yy}))}function Yy(n){if(!Object.hasOwn(cn,n)||!oo(n,zt))return;let e=cn[n];Pn(e,e)&&(It.x=e.x,It.z=e.z,an=e.yaw,io=e.pitch,Gl=0,kn.resetVega(It,an),va(),Vn(),Et.cue("shutter"))}function s0(){if(!Qi())return;rr("Engineer\u2019s log"),ni.classList.add("journal"),st("small","CURRENT ORDER"),st("h3",Ie("goal").textContent),st("p",Ie("detail").textContent);let n=st("small","FLIGHT RECORDINGS    /    "+Kt.size+" OF 4");n.className="log-divider";for(let[e,t]of Object.entries(es)){let i=st(Kt.has(e)?"details":"div","");i.className="entry";let s=st(Kt.has(e)?"summary":"span","",i);st("b",cn[e].name,s),st("span",Kt.has(e)?t.title:"Unrecovered",s),Kt.has(e)&&st("p",t.body,i)}Kt.size===4&&Ot.scene==="solved"&&(st("h3",Es.title),st("p",Es.body)),xi("Open deck map",()=>{Vn(),Du()}).className="prime"}function Uu(){if(Qi()&&(Yt(Vl),En)){let n=cn[En];an=Math.atan2(It.x-n.fx,It.z-n.fz),io=-.04,va()}}function Fu(){if(!Qi())return;kt="paused",clearTimeout(to),Et.stop(),rr("Shift paused"),st("h3","Engineer\u2019s field guide"),st("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),st("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let n=st("div","");n.className="row",xi("Resume",Vn,n).className="prime";let e=xi(ji?"Sound on":"Sound off",i0,n);e.dataset.sound="",e.setAttribute("aria-pressed",String(ji)),xi(nr?"Detail \xB7 Low":"Detail \xB7 High",t=>{nr=!nr,kn.resize(nr),t.currentTarget.textContent=nr?"Detail \xB7 Low":"Detail \xB7 High"},n),xi(eo?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{eo=!eo,t.currentTarget.textContent=eo?"Motion \xB7 Reduced":"Motion \xB7 Full"},n),xi("Restart\u2026",r0,n),st("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function r0(){rr("Restart shift?"),st("p","This clears the investigation and your flight logs.");let n=st("div","");n.className="row",xi("Keep playing",Vn,n),xi("Clear and return to title",()=>{Vn(),kt="title",Et.mode(kt),clearTimeout(to),Ot=kl.initial(),zt=Pu="",ma=!1,Kt.clear(),Ie("hud").hidden=!0,Ie("title").hidden=!1,Ie("enter").focus()},n)}function Nu(){$p(ni,Ot,Zy,ga);let n=ni.querySelector('[data-action="ARCHIVE"]');n&&!ga&&(n.disabled=!0,st("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(n=>{ga=n===!0,ti.open&&ni.querySelector(".mission-console")&&Nu()}).catch(()=>{ga=!1});function Zy(n){if(n==="EXPLORE"){Vn(),Kt.size===4&&(rr("Engineer\u2019s journal  /  Epilogue"),st("h3",Es.title),st("p",Es.body));return}if(n==="RESET")return r0();if(["ARCHIVE","CHECK","FILE"].includes(n)&&!ga)return;let e=Ot;if(Ot=kl.step(e,n),e===Ot)return;if(Et.transition(e,n,Ot),n==="ARCHIVE"&&(zt="recorder"),n==="FILE"&&Ot.scene==="contain"&&!ma&&(zt="rail"),xa(),["ARCHIVE","CHECK","TRACE"].includes(n)||n==="FILE"&&Ot.scene==="contain"){Vn(),zt?(kn.resetVega(It,an),Et.cue("lockdown"),Yt(zt==="rail"?"trade":"lock",!0,zt==="rail"?"":"blocked")):Yt(Vl);return}Nu();let t=Ot.scene===e.scene;t||(ti.scrollTop=0),Ot.scene==="proof"&&Ot.feedback?(ni.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Yt("hint")):Ot.scene==="trace"&&!t?Yt("trace"):Ot.scene==="outcome"?Yt(n==="IGNORE"?"escaped":"halt",!0,"failed"):Ot.scene==="solved"?Yt("end",!0,"solved"):t||(n==="USE"?Yt("practice"):n==="QUEUE"?Yt("timing"):n==="EXTRA"?Yt("bargain",!0):Yt("clear"))}function o0(){zt="",xa(),Vn(),Et.cue("unlock"),Yt(ma?"return":"override",!1,ma?"":"gate")}function Jy(){st("h3","One more passenger"),st("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),st("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let n=st("p","");n.setAttribute("role","status");let e=st("div","");e.className="row",xi("Offer credential",()=>{n.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",Et.cue("deny")},e),xi("Use the local latch",()=>{ma=!0,o0()},e).dataset.action="REJECT"}function n0(){ir?.stop(),kt="play",Ie("hud").hidden=!1,no.focus({preventScroll:!0}),so=performance.now(),sr=!0}function $y(){Vn(),Wl.reset(),Yt("clear"),Et.cue("reserve");try{ir??(ir=kp(kn.renderer,kn.environment,Et,n0)),Ie("hud").hidden=!0,kt="replay",ir.start(),so=performance.now()}catch(n){console.error("The simulator failed to start",n),n0(),rr("Training offline"),st("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function a0(){if(!Qi())return;if(va(),!ei)return Uu();eo||(kn.interact(),Gl=performance.now()+950,sr=!0),Et.cue("press");let n=ei,e=!zt&&(n===En||n==="main"&&Ot.scene==="solved")&&!es[n];if(rr(cn[n].name,e),zt&&n===zt){if(n==="rail")return Jy();n==="recorder"&&Yt("bargain",!0),e0(ni,n,()=>{if(n==="rover")return o0();zt="rover",xa(),Vn(),Yt("power")},Et.cue)}else if(e)Nu(),Ot.scene==="proof"?Yt("deceive",!0,"hint"):Ot.scene==="deck"&&Yt("bargain",!0);else if(es[n]){let t=!Kt.has(n);if(Kt.add(n),xa(),st("h3",es[n].title),st("p",es[n].body),st("small","Engineer\u2019s journal  \xB7  "+Kt.size+" of 4 logs recovered"),n==="plane"){st("h3","Flight simulator"),st("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let i=xi("Fly final approach",$y);i.className="prime",i.id="fly"}t&&Yt(Kt.size===4?"complete":"found"),Ot.scene==="solved"&&Kt.size===4&&(st("h3",Es.title),st("p",Es.body))}else st("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[n]),st("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[n]),En&&st("small","Next stop  /  "+cn[En].name)}function c0(n){let e=Qi(),{dx:t,dz:i}=Wl.update(n,an),s=It.x,r=It.z;Ip(It,t,i);let o=n>0?Math.hypot(It.x-s,It.z-r)/n:0;e&&(va(),o>.1&&(Ie("keys").hidden=!0)),e&&It.z>5&&!Pu&&!zt&&!Et.talking()&&(Pu="hangar",Yt("hangar")),Et.tick(n,o),kn.render(pa,n,It,an,io,o,!Ie("radio").classList.contains("enemy")&&Et.talking(),eo),qy(),sr=!1}function l0(n){let e=Math.max(0,Math.min(.08,(n-so)/1e3));so=n,kt==="replay"&&!document.hidden&&(pa+=e,ir.frame(pa,e)),kt==="play"&&!document.hidden&&(Qi()||sr||n<Gl)&&(pa+=e,c0(e)),requestAnimationFrame(l0)}function h0(){Wl.reset(),ti.open&&Vn(),ir?.stop(),Et.stop(),kt="title",Ie("title").hidden=!1,Ie("hud").hidden=!0,Ie("enter").disabled=!0,Ie("watch").disabled=!0,Ie("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function u0(){if(!(kt!=="title"&&kt!=="film")){Dn.pause(),Ie("cinema").hidden=!0,kt="loading",Ie("title").hidden=!1,Ie("status").textContent="Bringing the observatory online\u2026",Ie("enter").disabled=Ie("watch").disabled=!0,Et.mode("title"),Et.enable(ji),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));try{kn??(kn=Up(no,nr)),It.x=an=io=pa=Gl=0,It.z=3.35,xa(),kn.resetVega(It,an),kt="play",c0(0),Ie("title").hidden=!0,Ie("hud").hidden=!1,Ie("keys").hidden=!1,Ie("status").textContent="",Ie("enter").disabled=Ie("watch").disabled=!1,so=performance.now(),no.focus({preventScroll:!0}),Et.mode("play"),Yt("welcome")}catch(n){console.error("Station startup failed",n),h0()}}}function Lu(){kt==="film"&&(Ie("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function d0(){try{Dn.play()?.catch(n=>{n.name==="AbortError"&&Dn.paused||(Ie("hold").textContent="Resume",Lu())})}catch{Lu()}}Ie("watch").onclick=()=>{if(kt==="title"){kt="film",Ie("title").hidden=!0,Ie("cinema").hidden=!1,Ie("cc").textContent="",Ie("hold").focus(),Et.mode("film"),Et.enable(ji);try{Dn.currentTime=0}catch{}d0()}};Ie("hold").onclick=()=>Dn.paused?d0():Dn.pause();Dn.onplay=()=>{Ie("hold").textContent="Pause"};Dn.onpause=()=>{Ie("hold").textContent="Resume"};Dn.ontimeupdate=()=>{if(kt!=="film")return;let n=Dn.currentTime;Ie("cc").textContent=t0.find(([e,t])=>n>=e&&n<t)?.[2]??""};Dn.onerror=Lu;Dn.onended=u0;Ie("skip").onclick=Ie("enter").onclick=u0;Ie("guide").onclick=Uu;Ie("use").onclick=a0;Ie("map").onclick=Du;Ie("journal").onclick=s0;Ie("pause").onclick=Fu;no.addEventListener("webglcontextlost",h0);window.addEventListener("resize",()=>{kn?.resize(nr),ir?.resize(),sr=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(kt==="film"?Dn.pause():Qi()&&Fu())});window.addEventListener("pagehide",n=>{n.persisted||(Et.stop(),ir?.dispose(),kn?.dispose())});requestAnimationFrame(l0);})();
/*! For license information please see game.js.LEGAL.txt */
